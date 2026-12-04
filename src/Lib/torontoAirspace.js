// The patch of sky shown on the planes-over-Toronto map: about 110 km tall and 200 km wide, centred on the city,
// shaped 16:9 so it sits beside the CN Tower cam. Safe to use in the browser (no data, just maths).
export const TORONTO_AIRSPACE = { south: 43.15, north: 44.15, west: -80.61, east: -78.15 };
export const TORONTO_AIRSPACE_ASPECT_RATIO = 16 / 9;
export const CN_TOWER = { latitude: 43.6426, longitude: -79.3871 };

// A point's position on the map, in percent of the map's width and height.
export const projectOntoAirspace = ({ latitude, longitude }) => {
  const { south, north, west, east } = TORONTO_AIRSPACE;
  return {
    x: Number((((longitude - west) / (east - west)) * 100).toFixed(2)),
    y: Number((((north - latitude) / (north - south)) * 100).toFixed(2)),
  };
};
