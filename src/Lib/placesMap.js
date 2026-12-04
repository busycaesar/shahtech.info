import { LAND_ROWS } from "@/Data/landDots";

// Degrees of map shown around the outermost places, and the narrowest area shown,
// so a single place still sits on a readable piece of map.
const PADDING_DEGREES = 4;
const MIN_LONGITUDE_SPAN = 40;

const middle = (values) => (Math.min(...values) + Math.max(...values)) / 2;
const span = (values) => Math.max(...values) - Math.min(...values);

// The map area around all places, widened to the map's shape.
const getBounds = (places, aspectRatio) => {
  const latitudes = places.map((place) => place.latitude);
  const longitudes = places.map((place) => place.longitude);
  // East-west distances shrink away from the equator, so the map is stretched to keep shapes right.
  const longitudeScale = Math.cos((middle(latitudes) * Math.PI) / 180);

  let longitudeSpan = Math.max(MIN_LONGITUDE_SPAN, span(longitudes) + 2 * PADDING_DEGREES);
  let latitudeSpan = span(latitudes) + 2 * PADDING_DEGREES;
  if ((longitudeSpan * longitudeScale) / latitudeSpan < aspectRatio) {
    longitudeSpan = (latitudeSpan * aspectRatio) / longitudeScale;
  } else {
    latitudeSpan = (longitudeSpan * longitudeScale) / aspectRatio;
  }
  return {
    west: middle(longitudes) - longitudeSpan / 2,
    north: middle(latitudes) + latitudeSpan / 2,
    longitudeSpan,
    latitudeSpan,
  };
};

// Map positions in percent of the map's width and height.
const project = ({ west, north, longitudeSpan, latitudeSpan }, latitude, longitude) => ({
  x: Number((((longitude - west) / longitudeSpan) * 100).toFixed(2)),
  y: Number((((north - latitude) / latitudeSpan) * 100).toFixed(2)),
});

const isInView = ({ x, y }) => x >= 0 && x <= 100 && y >= 0 && y <= 100;

const getLandDots = (bounds) =>
  LAND_ROWS.flatMap(([latitude, longitudes]) => longitudes.map((longitude) => project(bounds, latitude, longitude))).filter(
    isInView,
  );

// Everything the places map needs: land dots and place pins, already positioned.
// Runs on the server, so the land data never ships to the browser.
export const getPlacesMap = (places, aspectRatio) => {
  if (places.length === 0) {
    throw new Error("getPlacesMap needs at least one place to centre the map on");
  }
  const bounds = getBounds(places, aspectRatio);
  return {
    aspectRatio,
    landDots: getLandDots(bounds),
    places: places.map(({ name, region, latitude, longitude }) => ({ name, region, ...project(bounds, latitude, longitude) })),
  };
};
