// Open-Meteo's air quality service: free, no key needed.
const AIR_QUALITY_URL = "https://air-quality-api.open-meteo.com/v1/air-quality";

// The US AQI bands, each with its official colour as an emoji. Each band covers up to its maxAqi.
const AQI_BANDS = [
  { maxAqi: 50, emoji: "🟢", text: "Good" },
  { maxAqi: 100, emoji: "🟡", text: "Moderate" },
  { maxAqi: 150, emoji: "🟠", text: "Unhealthy for some" },
  { maxAqi: 200, emoji: "🔴", text: "Unhealthy" },
  { maxAqi: 300, emoji: "🟣", text: "Very unhealthy" },
  { maxAqi: Infinity, emoji: "🟤", text: "Hazardous" },
];

// A city's air quality right now, on the US AQI scale.
export const getAirQuality = async (city) => {
  const params = new URLSearchParams({
    latitude: String(city.latitude),
    longitude: String(city.longitude),
    current: "us_aqi",
  });
  const url = `${AIR_QUALITY_URL}?${params}`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Open-Meteo air quality returned ${response.status} for ${url}`);
  }
  const aqi = (await response.json()).current?.us_aqi;
  if (typeof aqi !== "number") {
    throw new Error(`Open-Meteo air quality returned no current US AQI for ${url}`);
  }
  const { emoji, text } = AQI_BANDS.find(({ maxAqi }) => aqi <= maxAqi);
  return { aqi: Math.round(aqi), emoji, text };
};
