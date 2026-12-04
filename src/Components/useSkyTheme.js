import { useEffect } from "react";
import { SITE_TIME_ZONE } from "@/siteConfig";
import { getSkyPhase } from "@/Lib/skyPhase";

const CHECK_EVERY_MS = 60 * 1000;
// ?sky=dawn (or day, dusk, night) shows that sky straight away, to preview the look at any hour.
const SKY_PREVIEW_PARAM = "sky";
const SKY_PHASES = ["dawn", "day", "dusk", "night"];
const clockParts = new Intl.DateTimeFormat("en-US", {
  timeZone: SITE_TIME_ZONE,
  hour: "numeric",
  minute: "numeric",
  hourCycle: "h23",
});

const minuteOfDayInSiteZone = () => {
  const parts = Object.fromEntries(clockParts.formatToParts(new Date()).map(({ type, value }) => [type, value]));
  return Number(parts.hour) * 60 + Number(parts.minute);
};

// Tints the site to match the sky in the home city (dawn, day, dusk, night), via data-sky on <html>.
// Without weather data (no sunrise or sunset), the site keeps its normal night look.
export default function useSkyTheme(weather) {
  useEffect(() => {
    const preview = new URLSearchParams(window.location.search).get(SKY_PREVIEW_PARAM);
    if (SKY_PHASES.includes(preview)) {
      document.documentElement.dataset.sky = preview;
      return undefined;
    }
    if (!weather) return undefined;
    const { sunriseMinute, sunsetMinute } = weather;
    const applySky = () => {
      document.documentElement.dataset.sky = getSkyPhase({ minuteOfDay: minuteOfDayInSiteZone(), sunriseMinute, sunsetMinute });
    };
    applySky();
    const timer = setInterval(applySky, CHECK_EVERY_MS);
    return () => clearInterval(timer);
  }, [weather]);
}
