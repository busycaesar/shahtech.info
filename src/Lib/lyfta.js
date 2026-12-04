import { SITE_TIME_ZONE } from "@/siteConfig";

// My gym workouts from Lyfta's personal API (free key, read-only). Runs on the server only, so the key stays secret.
const API_URL = "https://my.lyfta.app/api/v1";
// Lyfta's largest page sizes for each endpoint.
const WORKOUTS_PAGE_SIZE = 100;
const SUMMARY_PAGE_SIZE = 1000;
const DAY_MS = 24 * 60 * 60 * 1000;
const DAYS_PER_WEEK = 7;

const getApiKey = () => {
  const apiKey = process.env.LYFTA_API_KEY;
  if (!apiKey) {
    throw new Error("LYFTA_API_KEY is not set. Add it to .env or the Vercel project settings.");
  }
  return apiKey;
};

const fetchLyfta = async (path, params, apiKey) => {
  const url = `${API_URL}${path}?${new URLSearchParams(params)}`;
  const response = await fetch(url, { headers: { Authorization: `Bearer ${apiKey}` } });
  if (!response.ok) {
    throw new Error(`Lyfta returned ${response.status} for ${API_URL}${path}`);
  }
  return response.json();
};

// Every workout since January 1.
const getWorkoutsSince = async (fromDate, apiKey) => {
  const workouts = [];
  let page = 1;
  let totalPages = 1;
  do {
    const body = await fetchLyfta("/workouts", { from: fromDate, limit: String(WORKOUTS_PAGE_SIZE), page: String(page) }, apiKey);
    workouts.push(...body.workouts);
    totalPages = body.total_pages;
    page += 1;
  } while (page <= totalPages);
  return workouts;
};

// "00:36:30" → 37. Only the summary endpoint has durations.
const toMinutes = (duration) => {
  const [hours, minutes, seconds] = duration.split(":").map(Number);
  return Math.round(hours * 60 + minutes + seconds / 60);
};

const getMinutesById = async (apiKey) => {
  const body = await fetchLyfta("/workouts/summary", { limit: String(SUMMARY_PAGE_SIZE) }, apiKey);
  return new Map(
    body.workouts.filter((workout) => workout.workout_duration).map((workout) => [String(workout.id), toMinutes(workout.workout_duration)]),
  );
};

// Lyfta's workout_perform_date is UTC written without a zone ("2026-11-30 23:22:29"), the same instant as the
// feed's timeline_time "2026-11-30T23:22:29.000Z".
const toInstant = (performDate) => new Date(`${performDate.replace(" ", "T")}Z`);

// "YYYY-MM-DD" of an instant in the site's time zone.
const toLocalDate = (instant) => new Intl.DateTimeFormat("en-CA", { timeZone: SITE_TIME_ZONE }).format(instant);

// The Monday that starts a local date's week, as "YYYY-MM-DD".
const toWeekStart = (localDate) => {
  const date = new Date(`${localDate}T00:00:00Z`);
  const daysSinceMonday = (date.getUTCDay() + DAYS_PER_WEEK - 1) % DAYS_PER_WEEK;
  return new Date(date.getTime() - daysSinceMonday * DAY_MS).toISOString().slice(0, 10);
};

const previousWeekStart = (weekStart) =>
  new Date(Date.parse(`${weekStart}T00:00:00Z`) - DAYS_PER_WEEK * DAY_MS).toISOString().slice(0, 10);

// Weeks in a row (Monday to Sunday) with at least one workout, counting back from this week.
// A week without a workout yet doesn't break the streak until it's over, so then counting starts from last week.
const getWeekStreak = (localDates, today) => {
  const trainedWeeks = new Set(localDates.map(toWeekStart));
  let week = toWeekStart(today);
  if (!trainedWeeks.has(week)) {
    week = previousWeekStart(week);
  }
  let streak = 0;
  while (trainedWeeks.has(week)) {
    streak += 1;
    week = previousWeekStart(week);
  }
  return streak;
};

// The weekday with the most workouts, e.g. "Monday"; the earliest in the week wins a tie.
const getFavouriteWeekday = (localDates) => {
  const counts = new Map();
  localDates
    .map((localDate) => new Date(`${localDate}T00:00:00Z`).toLocaleDateString("en-US", { weekday: "long", timeZone: "UTC" }))
    .forEach((weekday) => counts.set(weekday, (counts.get(weekday) ?? 0) + 1));
  return [...counts].reduce((best, entry) => (entry[1] > best[1] ? entry : best))[0];
};

const describeLatest = (workout, minutesById) => ({
  title: workout.title,
  date: toLocalDate(toInstant(workout.workout_perform_date)),
  minutes: minutesById.get(String(workout.id)) ?? null,
  volumeKg: Math.round(Number(workout.total_volume || 0)),
});

// This year's gym activity: how many workouts, the total weight lifted, the week streak, my favourite gym day
// and the latest workout. today is "YYYY-MM-DD" in the site's time zone.
export const getGymStats = async (today) => {
  const apiKey = getApiKey();
  const year = Number(today.slice(0, 4));
  const [workouts, minutesById] = await Promise.all([getWorkoutsSince(`${year}-01-01`, apiKey), getMinutesById(apiKey)]);
  const newestFirst = [...workouts].sort((a, b) => b.workout_perform_date.localeCompare(a.workout_perform_date));
  const localDates = workouts.map((workout) => toLocalDate(toInstant(workout.workout_perform_date)));

  return {
    year,
    workoutCount: workouts.length,
    totalVolumeKg: Math.round(workouts.reduce((sum, workout) => sum + Number(workout.total_volume || 0), 0)),
    weekStreak: getWeekStreak(localDates, today),
    favouriteWeekday: workouts.length ? getFavouriteWeekday(localDates) : null,
    latest: newestFirst.length ? describeLatest(newestFirst[0], minutesById) : null,
  };
};
