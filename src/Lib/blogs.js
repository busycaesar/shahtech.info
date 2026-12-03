import { FREECODECAMP_BLOG_URL } from "@/siteConfig";

const LATEST_SHOWN = 2;
const MOST_VIEWED_SHOWN = 6;
const BLOGS_API = process.env.NEXT_PUBLIC_BLOGS_URL || "https://dev.to/api";
const FREECODECAMP_FEED_URL = `${FREECODECAMP_BLOG_URL}rss/`;
const WORDS_PER_MINUTE = 200;
// dev.to caps per_page at 1000, far above the number of posts written.
const DEV_TO_MAX_PAGE_SIZE = 1000;

const getDevToApiKey = () => {
  const apiKey = process.env.DEV_TO_API_KEY;
  if (!apiKey) {
    throw new Error("DEV_TO_API_KEY is not set. Add it to .env or the Vercel project settings.");
  }
  return apiKey;
};

const fetchDevToJson = async (url, headers = {}) => {
  const response = await fetch(url, { headers });
  if (!response.ok) {
    throw new Error(`dev.to returned ${response.status} for ${url}`);
  }
  return response.json();
};

// View counts are private on dev.to, so they come from the author's own endpoint with the API key.
const getDevToViewsById = async (apiKey) => {
  const url = `${BLOGS_API}/articles/me/published?per_page=${DEV_TO_MAX_PAGE_SIZE}`;
  const articles = await fetchDevToJson(url, { "api-key": apiKey });
  return new Map(articles.map((article) => [article.id, article.page_views_count]));
};

const getDevToBlogs = async (apiKey) => {
  const url = `${BLOGS_API}/articles?username=busycaesar&per_page=${DEV_TO_MAX_PAGE_SIZE}`;
  const [articles, viewsById] = await Promise.all([
    fetchDevToJson(url),
    getDevToViewsById(apiKey),
  ]);
  return articles.map((article) => ({
    title: article.title,
    url: article.url,
    image: article.social_image,
    publishedAt: article.published_at,
    readingMinutes: article.reading_time_minutes,
    views: viewsById.get(article.id) ?? null,
  }));
};

// The feed is machine-generated RSS with every field in CDATA, so a few patterns read it reliably.
const readTag = (item, tagName) => {
  const pattern = new RegExp(
    `<${tagName}>\\s*(?:<!\\[CDATA\\[)?([\\s\\S]*?)(?:\\]\\]>)?\\s*</${tagName}>`,
  );
  return item.match(pattern)?.[1].trim() ?? "";
};

const estimateReadingMinutes = (html) => {
  const wordCount = html.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(wordCount / WORDS_PER_MINUTE));
};

// freeCodeCamp publishes no view counts, so these posts can only show as latest, without views.
const toFreeCodeCampBlog = (item) => ({
  title: readTag(item, "title"),
  url: readTag(item, "link"),
  image: item.match(/<media:content url="([^"]+)"/)?.[1] ?? null,
  publishedAt: new Date(readTag(item, "pubDate")).toISOString(),
  readingMinutes: estimateReadingMinutes(readTag(item, "content:encoded")),
  views: null,
});

const getFreeCodeCampBlogs = async () => {
  const response = await fetch(FREECODECAMP_FEED_URL);
  if (!response.ok) {
    throw new Error(`freeCodeCamp returned ${response.status} for ${FREECODECAMP_FEED_URL}`);
  }
  const items = (await response.text()).split("<item>").slice(1);
  return items.map(toFreeCodeCampBlog);
};

// Every post from both sites. Runs on the server only, so the dev.to API key never reaches the browser.
// One source being down should not hide the posts from the other, but a missing key always fails.
export const getAllBlogs = async () => {
  const apiKey = getDevToApiKey();
  const results = await Promise.allSettled([getDevToBlogs(apiKey), getFreeCodeCampBlogs()]);
  results
    .filter((result) => result.status === "rejected")
    .forEach((result) => console.error(result.reason));

  return results
    .filter((result) => result.status === "fulfilled")
    .flatMap((result) => result.value);
};

const byNewest = (a, b) => (b.publishedAt || "").localeCompare(a.publishedAt || "");
const byMostViewed = (a, b) => b.views - a.views;

// The newest posts first, marked isLatest, then the most viewed of the rest.
export const pickBlogsToShow = (blogs) => {
  const latest = [...blogs].sort(byNewest).slice(0, LATEST_SHOWN);
  const mostViewed = blogs
    .filter((blog) => blog.views !== null && !latest.includes(blog))
    .sort(byMostViewed)
    .slice(0, MOST_VIEWED_SHOWN);
  return [
    ...latest.map((blog) => ({ ...blog, isLatest: true })),
    ...mostViewed.map((blog) => ({ ...blog, isLatest: false })),
  ];
};

export const getBlog = async (id) => {
  try {
    const response = await fetch(
      `${BLOGS_API}/articles/${id}`,
    );

    if (!response.ok) {
      throw new Error("Failed to fetch data");
    }

    const data = await response.json();
    return data;
  } catch (error) {
    return error;
  }
};
