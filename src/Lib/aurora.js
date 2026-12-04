// NOAA's 3-day Kp forecast (free, no key). Kp measures how stirred up Earth's magnetic field is;
// the higher it is, the further south the northern lights reach.
const KP_FORECAST_URL = "https://services.swpc.noaa.gov/products/noaa-planetary-k-index-forecast.json";

// From Toronto, the aurora shows low on the northern horizon from about Kp 6, away from city lights.
const KP_VISIBLE_FROM_TORONTO = 6;
const LOOKAHEAD_HOURS = 24;
const HOUR_MS = 60 * 60 * 1000;

// The strongest Kp forecast in the next 24 hours, or null when it's too weak to see the aurora from Toronto.
export const getTorontoAuroraChance = async (now = new Date()) => {
  const response = await fetch(KP_FORECAST_URL);
  if (!response.ok) {
    throw new Error(`NOAA returned ${response.status} for ${KP_FORECAST_URL}`);
  }
  const forecast = await response.json();
  const windowEnd = now.getTime() + LOOKAHEAD_HOURS * HOUR_MS;
  // NOAA's time tags are UTC without a "Z".
  const upcoming = forecast.filter(({ time_tag: timeTag }) => {
    const time = Date.parse(`${timeTag}Z`);
    return time >= now.getTime() && time <= windowEnd;
  });
  if (upcoming.length === 0) {
    throw new Error(`NOAA's Kp forecast has no entries for the next ${LOOKAHEAD_HOURS} hours`);
  }
  const strongestKp = Math.max(...upcoming.map(({ kp }) => kp));
  return strongestKp >= KP_VISIBLE_FROM_TORONTO ? { kp: Math.round(strongestKp) } : null;
};
