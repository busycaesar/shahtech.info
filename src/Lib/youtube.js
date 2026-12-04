import { HIDDEN_VIDEOS } from "@/siteConfig";

// YouTube's "UULF" playlist of a channel holds its long videos only, without Shorts.
const LONG_VIDEOS_PLAYLIST_ID = "UULFbswaXPWYb_ZZwmOs33jFWA";
const PLAYLIST_ITEMS_URL = "https://www.googleapis.com/youtube/v3/playlistItems";
const VIDEOS_URL = "https://www.googleapis.com/youtube/v3/videos";
// YouTube's largest page size for both endpoints.
const MAX_PAGE_SIZE = 50;
const LATEST_SHOWN = 2;
const MOST_VIEWED_SHOWN = 6;

const getApiKey = () => {
  const apiKey = process.env.YOUTUBE_API_KEY;
  if (!apiKey) {
    throw new Error("YOUTUBE_API_KEY is not set. Add it to .env or the Vercel project settings.");
  }
  return apiKey;
};

// The request URL contains the key, so errors name what was asked for instead of the URL.
const fetchYouTube = async (endpoint, params, subject) => {
  const response = await fetch(`${endpoint}?${new URLSearchParams(params)}`);
  const body = await response.json();
  if (!response.ok) {
    throw new Error(`YouTube API returned ${response.status} for ${subject}: ${body.error?.message}`);
  }
  return body;
};

const getAllPlaylistItems = async (apiKey) => {
  const items = [];
  let pageToken = "";
  do {
    const body = await fetchYouTube(
      PLAYLIST_ITEMS_URL,
      {
        part: "snippet,contentDetails",
        playlistId: LONG_VIDEOS_PLAYLIST_ID,
        maxResults: String(MAX_PAGE_SIZE),
        pageToken,
        key: apiKey,
      },
      `playlist ${LONG_VIDEOS_PLAYLIST_ID}`,
    );
    items.push(...(body.items ?? []));
    pageToken = body.nextPageToken ?? "";
  } while (pageToken);
  return items;
};

// YouTube gives lengths as ISO 8601 durations, e.g. "PT1H2M30S". Rounded up, so a 30-second video is "1 min".
const toWatchMinutes = (isoDuration) => {
  const match = isoDuration.match(/^PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/);
  if (!match) {
    throw new Error(`YouTube returned an unreadable video duration: ${isoDuration}`);
  }
  const [, hours = 0, minutes = 0, seconds = 0] = match.map((part) => part ?? 0);
  return Math.max(1, Math.ceil(Number(hours) * 60 + Number(minutes) + Number(seconds) / 60));
};

// View count and length of each video, keyed by video ID.
const getDetailsById = async (videoIds, apiKey) => {
  const detailsById = new Map();
  for (let start = 0; start < videoIds.length; start += MAX_PAGE_SIZE) {
    const body = await fetchYouTube(
      VIDEOS_URL,
      {
        part: "statistics,contentDetails",
        id: videoIds.slice(start, start + MAX_PAGE_SIZE).join(","),
        key: apiKey,
      },
      `view counts and lengths of playlist ${LONG_VIDEOS_PLAYLIST_ID}`,
    );
    body.items.forEach((video) =>
      detailsById.set(video.id, {
        views: Number(video.statistics.viewCount),
        watchMinutes: toWatchMinutes(video.contentDetails.duration),
      }),
    );
  }
  return detailsById;
};

// Every long video on the channel with its view count and length. Runs on the server only, so the key stays secret.
export const getAllLongVideos = async () => {
  const apiKey = getApiKey();
  const items = await getAllPlaylistItems(apiKey);
  if (items.length === 0) {
    throw new Error(`YouTube API returned no videos for playlist ${LONG_VIDEOS_PLAYLIST_ID}`);
  }

  const detailsById = await getDetailsById(items.map((item) => item.contentDetails.videoId), apiKey);
  return items.map(({ snippet, contentDetails }) => ({
    id: contentDetails.videoId,
    title: snippet.title,
    publishedAt: contentDetails.videoPublishedAt,
    url: `https://www.youtube.com/watch?v=${contentDetails.videoId}`,
    views: detailsById.get(contentDetails.videoId)?.views ?? 0,
    watchMinutes: detailsById.get(contentDetails.videoId)?.watchMinutes ?? null,
  }));
};

const byNewest = (a, b) => (b.publishedAt || "").localeCompare(a.publishedAt || "");
const byMostViewed = (a, b) => b.views - a.views;

// The newest videos first, marked isLatest, then the most viewed of the rest. Hidden videos never show.
export const pickVideosToShow = (allVideos) => {
  const videos = allVideos.filter((video) => !HIDDEN_VIDEOS.includes(video.id));
  const latest = [...videos].sort(byNewest).slice(0, LATEST_SHOWN);
  const mostViewed = videos
    .filter((video) => !latest.includes(video))
    .sort(byMostViewed)
    .slice(0, MOST_VIEWED_SHOWN);
  return [
    ...latest.map((video) => ({ ...video, isLatest: true })),
    ...mostViewed.map((video) => ({ ...video, isLatest: false })),
  ];
};

export const youtubeThumbnail = (videoId) => `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;

// Reads the video ID from youtu.be/ID, youtube.com/live/ID and youtube.com/watch?v=ID links.
export const youtubeVideoId = (link) => {
  const url = new URL(link);
  if (url.hostname === "youtu.be") return url.pathname.slice(1);
  return url.searchParams.get("v") ?? url.pathname.split("/").filter(Boolean).pop();
};

// How many of a channel's newest uploads to check for a live stream; a running stream is near the top.
const RECENT_UPLOADS_CHECKED = 10;

// The video ID of the stream a channel is broadcasting live right now. Its "UU" playlist lists every upload,
// live streams included, newest first. Throws if the channel isn't live.
export const getLiveVideoId = async (channelId) => {
  const apiKey = getApiKey();
  const uploadsPlaylistId = `UU${channelId.slice(2)}`;
  const { items } = await fetchYouTube(
    PLAYLIST_ITEMS_URL,
    { part: "contentDetails", playlistId: uploadsPlaylistId, maxResults: String(RECENT_UPLOADS_CHECKED), key: apiKey },
    `the uploads of channel ${channelId}`,
  );
  const videoIds = items.map((item) => item.contentDetails.videoId);
  const { items: videos } = await fetchYouTube(
    VIDEOS_URL,
    { part: "snippet", id: videoIds.join(","), key: apiKey },
    `the recent uploads of channel ${channelId}`,
  );
  const live = videos.find((video) => video.snippet.liveBroadcastContent === "live");
  if (!live) {
    throw new Error(`YouTube channel ${channelId} isn't streaming live right now`);
  }
  return live.id;
};
