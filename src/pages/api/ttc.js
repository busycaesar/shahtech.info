import { getTtcStatus } from "@/Lib/ttc";

// Vercel's cache answers repeat visits for this long, so the TTC feed is asked at most every five minutes.
const CACHE_SECONDS = 5 * 60;

// GET /api/ttc → the TTC's subway lines with alerts and its other alert counts, at most five minutes old.
export default async function handler(request, response) {
  try {
    const status = await getTtcStatus();
    response.setHeader("Cache-Control", `public, s-maxage=${CACHE_SECONDS}, stale-while-revalidate=${CACHE_SECONDS}`);
    response.status(200).json(status);
  } catch (error) {
    console.error(error);
    response.status(502).json({ error: error.message });
  }
}
