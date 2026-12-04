// Open-Meteo: free weather data, no key needed.
const FORECAST_URL = "https://api.open-meteo.com/v1/forecast";

// Open-Meteo reports conditions as WMO weather codes; each maps to an emoji and a description.
const CONDITIONS = [
  { codes: [0], emoji: "☀️", text: "Clear" },
  { codes: [1, 2], emoji: "🌤️", text: "Partly cloudy" },
  { codes: [3], emoji: "☁️", text: "Overcast" },
  { codes: [45, 48], emoji: "🌫️", text: "Fog" },
  { codes: [51, 53, 55, 56, 57], emoji: "🌦️", text: "Drizzle" },
  { codes: [61, 63, 65, 66, 67, 80, 81, 82], emoji: "🌧️", text: "Rain" },
  { codes: [71, 73, 75, 77, 85, 86], emoji: "🌨️", text: "Snow" },
  { codes: [95, 96, 99], emoji: "⛈️", text: "Thunderstorm" },
];

const toCondition = (weatherCode) => {
  const condition = CONDITIONS.find(({ codes }) => codes.includes(weatherCode));
  if (!condition) {
    throw new Error(`Open-Meteo returned an unknown weather code: ${weatherCode}`);
  }
  return condition;
};

// How far ahead the rain-or-snow chance looks, and below which chance it reads as "unlikely".
const PRECIPITATION_LOOKAHEAD_HOURS = 12;
const PRECIPITATION_LIKELY_PERCENT = 30;

// The highest chance of rain or snow in the coming hours, and the hour it's highest.
// Open-Meteo's hourly times and its current time are both local, so they compare as text.
const getPrecipitationChance = (current, hourly) => {
  const currentHour = `${current.time.slice(0, 13)}:00`;
  const start = hourly.time.indexOf(currentHour);
  if (start === -1) {
    throw new Error(`Open-Meteo's hourly forecast has no entry for the current hour ${currentHour}`);
  }
  const chances = hourly.precipitation_probability.slice(start, start + PRECIPITATION_LOOKAHEAD_HOURS);
  const percent = Math.max(...chances);
  return {
    percent,
    isLikely: percent >= PRECIPITATION_LIKELY_PERCENT,
    around: toClockTime(hourly.time[start + chances.indexOf(percent)]),
    hours: PRECIPITATION_LOOKAHEAD_HOURS,
  };
};

// "2026-12-03T07:33" → 453, minutes after local midnight.
const toMinutesOfDay = (localDateTime) => {
  const [hours, minutes] = localDateTime.slice(11, 16).split(":").map(Number);
  return hours * 60 + minutes;
};

// "2026-12-03T07:33" → "7:33 AM". Open-Meteo already gives local times in the requested time zone.
const toClockTime = (localDateTime) => {
  const [hours, minutes] = localDateTime.slice(11, 16).split(":").map(Number);
  const suffix = hours < 12 ? "AM" : "PM";
  return `${hours % 12 || 12}:${String(minutes).padStart(2, "0")} ${suffix}`;
};

// Current weather, the chance of rain or snow in the next hours, and today's sunrise and sunset in a city
// ({ latitude, longitude, timeZone }), with times in the city's own time zone.
export const getWeather = async (city) => {
  const params = new URLSearchParams({
    latitude: String(city.latitude),
    longitude: String(city.longitude),
    current: "temperature_2m,apparent_temperature,weather_code",
    hourly: "precipitation_probability",
    daily: "sunrise,sunset",
    timezone: city.timeZone,
    // Two days, so the next 12 hours are covered late in the evening too.
    forecast_days: "2",
  });
  const url = `${FORECAST_URL}?${params}`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Open-Meteo returned ${response.status} for ${url}`);
  }
  const { current, hourly, daily } = await response.json();
  const { emoji, text } = toCondition(current.weather_code);

  return {
    emoji,
    condition: text,
    temperature: Math.round(current.temperature_2m),
    feelsLike: Math.round(current.apparent_temperature),
    precipitation: getPrecipitationChance(current, hourly),
    sunrise: toClockTime(daily.sunrise[0]),
    sunset: toClockTime(daily.sunset[0]),
    sunriseMinute: toMinutesOfDay(daily.sunrise[0]),
    sunsetMinute: toMinutesOfDay(daily.sunset[0]),
  };
};
