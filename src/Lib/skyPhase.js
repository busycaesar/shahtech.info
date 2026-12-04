// How long before and after sunrise or sunset counts as dawn or dusk.
const TWILIGHT_MINUTES = 45;

// "dawn", "day", "dusk" or "night" for a time of day, given today's sunrise and sunset (all in minutes after midnight).
export const getSkyPhase = ({ minuteOfDay, sunriseMinute, sunsetMinute }) => {
  if (Math.abs(minuteOfDay - sunriseMinute) <= TWILIGHT_MINUTES) return "dawn";
  if (Math.abs(minuteOfDay - sunsetMinute) <= TWILIGHT_MINUTES) return "dusk";
  if (minuteOfDay > sunriseMinute && minuteOfDay < sunsetMinute) return "day";
  return "night";
};
