// sunrisesunset.io: free sun times, golden hour included, no key needed.
const SUN_TIMES_URL = "https://api.sunrisesunset.io/json";

// "3:57:27 PM" → "3:57 PM".
const withoutSeconds = (clockTime) => clockTime.replace(/:\d{2}(?= [AP]M$)/, "");

// Today's evening golden hour in a city ({ latitude, longitude, timeZone }): when the light turns warm before sunset.
export const getEveningGoldenHour = async (city) => {
  const url = `${SUN_TIMES_URL}?lat=${city.latitude}&lng=${city.longitude}&timezone=${city.timeZone}`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`sunrisesunset.io returned ${response.status} for ${url}`);
  }
  const evening = (await response.json()).results?.golden_hour_evening;
  if (!evening?.begin || !evening?.end) {
    throw new Error(`sunrisesunset.io returned no evening golden hour for ${url}`);
  }
  return { begin: withoutSeconds(evening.begin), end: withoutSeconds(evening.end) };
};
