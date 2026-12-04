import { SITE_TIME_ZONE } from "@/siteConfig";

// "Fri, Dec 5 · 7:00 PM" in the site's time zone. Formatted on the server so the page shows the same text everywhere.
export const formatDayAndTime = (isoTime) => {
  const date = new Date(isoTime);
  const day = date.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", timeZone: SITE_TIME_ZONE });
  const time = date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZone: SITE_TIME_ZONE });
  return `${day} · ${time}`;
};
