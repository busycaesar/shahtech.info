import { getPlanesOverToronto } from "@/Lib/planesOverToronto";

// Vercel's cache answers repeat visits for this long, keeping the site well inside OpenSky's 400 free requests a day.
const CACHE_SECONDS = 5 * 60;

// GET /api/planes → { seenAt, planes }: aircraft over Toronto, at most five minutes old.
export default async function handler(request, response) {
  try {
    const planes = await getPlanesOverToronto();
    response.setHeader("Cache-Control", `public, s-maxage=${CACHE_SECONDS}, stale-while-revalidate=${CACHE_SECONDS}`);
    response.status(200).json(planes);
  } catch (error) {
    console.error(error);
    response.status(502).json({ error: error.message });
  }
}
