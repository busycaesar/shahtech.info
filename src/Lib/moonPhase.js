// The moon's phase worked out from the date alone, so no service is needed.
const SYNODIC_MONTH_DAYS = 29.530588853;
// A known new moon (Jan 6, 2000, 18:14 UTC) that every later phase is counted from.
const REFERENCE_NEW_MOON_MS = Date.UTC(2000, 0, 6, 18, 14);
const DAY_MS = 24 * 60 * 60 * 1000;

// Each phase name covers an eighth of the cycle, centred on its exact moment.
const PHASE_NAMES = [
  "New moon",
  "Waxing crescent",
  "First quarter",
  "Waxing gibbous",
  "Full moon",
  "Waning gibbous",
  "Last quarter",
  "Waning crescent",
];

// cycle: 0 = new, 0.25 = first quarter, 0.5 = full, 0.75 = last quarter.
// illumination: share of the visible disc that is lit, from 0 to 1.
export const getMoonPhase = (now = new Date()) => {
  const ageDays = ((((now.getTime() - REFERENCE_NEW_MOON_MS) / DAY_MS) % SYNODIC_MONTH_DAYS) + SYNODIC_MONTH_DAYS) % SYNODIC_MONTH_DAYS;
  const cycle = ageDays / SYNODIC_MONTH_DAYS;
  return {
    cycle: Number(cycle.toFixed(4)),
    illumination: Number(((1 - Math.cos(2 * Math.PI * cycle)) / 2).toFixed(2)),
    name: PHASE_NAMES[Math.round(cycle * PHASE_NAMES.length) % PHASE_NAMES.length],
  };
};
