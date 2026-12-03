import { SITE_TIME_ZONE } from "@/siteConfig";
import { youtubeThumbnail, youtubeVideoId } from "./youtube";

// Relative "coverPhoto" paths in engagements.json point at files in the same repo.
const PORTFOLIO_FILES_URL =
  "https://raw.githubusercontent.com/busycaesar/Public_Speaking_Portfolio/refs/heads/Master/";

const ENGAGEMENTS_URL = `${PORTFOLIO_FILES_URL}engagements.json`;

export const getEngagements = async () => {
  const response = await fetch(ENGAGEMENTS_URL);
  if (!response.ok) {
    throw new Error(`Engagements ${ENGAGEMENTS_URL} returned ${response.status}`);
  }

  const text = await response.text();
  let engagements;
  try {
    engagements = JSON.parse(text);
  } catch (error) {
    throw new Error(`Engagements ${ENGAGEMENTS_URL} is not valid JSON: ${error.message}`);
  }
  if (!Array.isArray(engagements)) {
    throw new Error(`Engagements ${ENGAGEMENTS_URL} is not a JSON array`);
  }
  return engagements;
};

export const isPastTalk = (engagement) => engagement.status === "past";

// One entry per community, in the order they first appear in the talk list.
export const getPastCommunities = (engagements) => {
  const communities = new Map();
  engagements
    .filter(isPastTalk)
    .map((engagement) => engagement.userGroup)
    .filter((userGroup) => userGroup?.name && !communities.has(userGroup.name))
    .forEach((userGroup) => communities.set(userGroup.name, userGroup));
  return [...communities.values()];
};

// Today's date as YYYY-MM-DD in the site's time zone, the same format talk dates use.
export const getToday = () =>
  new Intl.DateTimeFormat("en-CA", { timeZone: SITE_TIME_ZONE }).format(new Date());

// A talk is ongoing on its date, whatever its status says.
export const isOngoingTalk = (engagement, today) => engagement.date?.slice(0, 10) === today;

// The talk's own photo, else its recording's thumbnail, else none.
export const getTalkCover = (engagement) => {
  const { coverPhoto } = engagement;
  if (coverPhoto) {
    return /^https?:\/\//.test(coverPhoto) ? coverPhoto : `${PORTFOLIO_FILES_URL}${coverPhoto}`;
  }
  const recording = engagement.afterEvent?.youtube;
  return recording ? youtubeThumbnail(youtubeVideoId(recording)) : null;
};
