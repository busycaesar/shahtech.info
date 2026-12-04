import { getNearestBrewery } from "@/Lib/nearestBrewery";

// GET /api/nearest-brewery → the brewery nearest the visitor, or 404 if there is none within reach.
// Vercel adds the visitor's approximate location (from their IP address) as request headers, so nothing
// about the visitor leaves the site's server except a rounded point sent to Open Brewery DB.
// The headers don't exist on a local dev server, so there it answers 404.
const COORDINATE_DECIMALS = 2;

export default async function handler(request, response) {
  const latitude = Number(request.headers["x-vercel-ip-latitude"]);
  const longitude = Number(request.headers["x-vercel-ip-longitude"]);
  if (!request.headers["x-vercel-ip-latitude"] || Number.isNaN(latitude) || Number.isNaN(longitude)) {
    response.status(404).json({ error: "The visitor's location isn't known (no Vercel location headers)" });
    return;
  }
  try {
    const brewery = await getNearestBrewery({
      latitude: Number(latitude.toFixed(COORDINATE_DECIMALS)),
      longitude: Number(longitude.toFixed(COORDINATE_DECIMALS)),
    });
    if (!brewery) {
      response.status(404).json({ error: "No brewery close to the visitor" });
      return;
    }
    // The same visitor location gets the same answer, so browsers may keep it for an hour.
    response.setHeader("Cache-Control", "private, max-age=3600");
    response.status(200).json(brewery);
  } catch (error) {
    console.error(error);
    response.status(502).json({ error: error.message });
  }
}
