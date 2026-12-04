// Open Brewery DB (free, no key): breweries worldwide, sorted by distance from a point.
const BREWERIES_URL = "https://api.openbrewerydb.org/v1/breweries";
const EARTH_RADIUS_KM = 6371;
// Beyond this a brewery isn't "near you", and far-off answers are often wrong: some entries have their
// latitude and longitude swapped, so they look close to places they aren't.
const MAX_DISTANCE_KM = 100;

const toRadians = (degrees) => (degrees * Math.PI) / 180;

// Straight-line distance between two points on Earth.
const distanceKm = (from, to) => {
  const latitudeDelta = toRadians(to.latitude - from.latitude);
  const longitudeDelta = toRadians(to.longitude - from.longitude);
  const a =
    Math.sin(latitudeDelta / 2) ** 2 +
    Math.cos(toRadians(from.latitude)) * Math.cos(toRadians(to.latitude)) * Math.sin(longitudeDelta / 2) ** 2;
  return 2 * EARTH_RADIUS_KM * Math.asin(Math.sqrt(a));
};

// The brewery closest to a point and how far away it is, or null if none is within MAX_DISTANCE_KM.
export const getNearestBrewery = async ({ latitude, longitude }) => {
  const url = `${BREWERIES_URL}?by_dist=${latitude},${longitude}&per_page=1`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Open Brewery DB returned ${response.status} for ${url}`);
  }
  const [brewery] = await response.json();
  if (!brewery) {
    throw new Error(`Open Brewery DB found no brewery near ${latitude},${longitude}`);
  }
  const distance = distanceKm({ latitude, longitude }, { latitude: Number(brewery.latitude), longitude: Number(brewery.longitude) });
  if (distance > MAX_DISTANCE_KM) {
    return null;
  }
  return { name: brewery.name, city: brewery.city, url: brewery.website_url, distanceKm: Math.round(distance) };
};
