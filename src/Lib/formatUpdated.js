const DAY_MS = 24 * 60 * 60 * 1000;
// GitHub switches from "2 days ago" to "on Nov 3" after about a month.
const RELATIVE_LIMIT_DAYS = 30;

const UNITS = [
  { unit: "day", ms: DAY_MS },
  { unit: "hour", ms: 60 * 60 * 1000 },
  { unit: "minute", ms: 60 * 1000 },
];

const relative = new Intl.RelativeTimeFormat("en", { numeric: "auto" });

// GitHub's wording for when a repo last changed: "Updated 32 minutes ago", "Updated yesterday",
// "Updated on Nov 3" (this year) or "Updated on Nov 3, 2025".
export const formatUpdated = (isoDate, now = new Date()) => {
  const updated = new Date(isoDate);
  const elapsedMs = now - updated;

  if (elapsedMs < RELATIVE_LIMIT_DAYS * DAY_MS) {
    const { unit, ms } = UNITS.find((candidate) => elapsedMs >= candidate.ms) ?? UNITS.at(-1);
    return `Updated ${relative.format(-Math.max(1, Math.floor(elapsedMs / ms)), unit)}`;
  }

  const sameYear = updated.getFullYear() === now.getFullYear();
  const date = updated.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    ...(sameYear ? {} : { year: "numeric" }),
  });
  return `Updated on ${date}`;
};
