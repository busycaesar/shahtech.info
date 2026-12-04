import { HOME_CITY } from "@/siteConfig";
import { formatDayAndTime } from "@/Lib/formatDayAndTime";

const ISS_NORAD_ID = 25544;
const SEARCH_HOURS = 72;
// Passes lower than this are lost behind buildings and trees.
const MIN_ELEVATION_DEGREES = 20;
// The sky is dark enough to spot the ISS about half an hour after sunset and until half an hour before sunrise.
const TWILIGHT_MS = 30 * 60 * 1000;
const COMPASS_POINTS = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
const DEGREES_PER_COMPASS_POINT = 360 / COMPASS_POINTS.length;

const fetchJson = async (url) => {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`${new URL(url).hostname} returned ${response.status} for ${url}`);
  }
  return response.json();
};

// Free ISS pass predictions over a point (g7vrd.co.uk, no key).
const getPasses = () =>
  fetchJson(
    `https://api.g7vrd.co.uk/v1/satellite-passes/${ISS_NORAD_ID}/${HOME_CITY.latitude}/${HOME_CITY.longitude}.json` +
      `?minelevation=${MIN_ELEVATION_DEGREES}&hours=${SEARCH_HOURS}`,
  ).then((body) => body.passes);

// Dark periods (sunset to the next sunrise, minus twilight) over the next few days, in UTC milliseconds.
const getDarkPeriods = async () => {
  const params = new URLSearchParams({
    latitude: String(HOME_CITY.latitude),
    longitude: String(HOME_CITY.longitude),
    daily: "sunrise,sunset",
    timezone: "GMT",
    past_days: "1",
    forecast_days: String(SEARCH_HOURS / 24 + 1),
  });
  const { daily } = await fetchJson(`https://api.open-meteo.com/v1/forecast?${params}`);
  return daily.sunset.slice(0, -1).map((sunset, index) => ({
    start: Date.parse(`${sunset}Z`) + TWILIGHT_MS,
    end: Date.parse(`${daily.sunrise[index + 1]}Z`) - TWILIGHT_MS,
  }));
};

const toCompassPoint = (azimuth) => COMPASS_POINTS[Math.round(azimuth / DEGREES_PER_COMPASS_POINT) % COMPASS_POINTS.length];

// The next time the ISS passes high over the home city, preferring one after dark (when it can be seen);
// null if it doesn't pass high over the city in the next 3 days.
export const getNextIssFlyover = async () => {
  const [passes, darkPeriods] = await Promise.all([getPasses(), getDarkPeriods()]);
  const isDark = ({ tca }) => darkPeriods.some(({ start, end }) => Date.parse(tca) >= start && Date.parse(tca) <= end);
  const pass = passes.find(isDark) ?? passes[0];
  if (!pass) {
    return null;
  }
  return {
    isVisible: isDark(pass),
    when: formatDayAndTime(pass.start),
    minutes: Math.round((Date.parse(pass.end) - Date.parse(pass.start)) / 60000),
    maxElevation: Math.round(pass.max_elevation),
    from: toCompassPoint(pass.aos_azimuth),
    to: toCompassPoint(pass.los_azimuth),
  };
};
