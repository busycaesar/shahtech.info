// Change these values here and the whole site picks them up.

export const BUSINESS_CALL_URL = "https://calendly.com/busycaesar";
export const MENTORSHIP_URL = "https://topmate.io/busycaesar";

// Always serves the current GitHub avatar, so the site follows profile photo changes.
export const PROFILE_PHOTO_URL = "https://github.com/busycaesar.png";

// Repos never picked as "recently worked on" or "most starred" projects. Pinned repos always show.
export const HIDDEN_REPOS = [
  "Public_Speaking_Portfolio",
  "Video_Editing_Skills",
  "shahtech.info",
  "Attention_Attention_Everywhere",
  "AI_900",
  "LoRA",
  "Embeddings_And_Cosine_Similarity",
];

// YouTube video IDs (the part after "watch?v=") never shown on the site. Still counted in stats.
export const HIDDEN_VIDEOS = [
  // Applied PR after 1 year course || New OINP program
  "a_naK4EgsYo",
];

// Decides which day counts as "today", e.g. for marking a talk as ongoing.
export const SITE_TIME_ZONE = "America/Toronto";

// Places I've been this year, shown as pins on the Overview map. Adding a trip = adding a line.
// Names and coordinates follow each place's Wikipedia article.
export const VISITED_PLACES_YEAR = 2026;
export const VISITED_PLACES = [
  { name: "Los Angeles", region: "California", latitude: 34.05, longitude: -118.25 },
  { name: "Las Vegas", region: "Nevada", latitude: 36.1692, longitude: -115.1406 },
  { name: "Orlando", region: "Florida", latitude: 28.5422, longitude: -81.3792 },
  { name: "Niagara Falls", region: "Ontario", latitude: 43.06, longitude: -79.1067 },
  { name: "Blue Mountain Resort", region: "Ontario", latitude: 44.5028, longitude: -80.3119 },
  { name: "Elora", region: "Ontario", latitude: 43.685, longitude: -80.4272 },
  { name: "Fergus", region: "Ontario", latitude: 43.7031, longitude: -80.3797 },
  { name: "Hamilton", region: "Ontario", latitude: 43.2428, longitude: -79.9894 },
  { name: "Barrie", region: "Ontario", latitude: 44.3711, longitude: -79.6769 },
  { name: "Niagara-on-the-Lake", region: "Ontario", latitude: 43.2553, longitude: -79.0717 },
  { name: "Torrance Barrens Conservation Reserve", region: "Ontario", latitude: 44.9517, longitude: -79.5031 },
  { name: "Algonquin Provincial Park", region: "Ontario", latitude: 45.8, longitude: -78.4 },
  { name: "Montreal", region: "Quebec", latitude: 45.5089, longitude: -73.5542 },
  { name: "Sarnia", region: "Ontario", latitude: 42.9814, longitude: -82.3178 },
  { name: "Detroit", region: "Michigan", latitude: 42.3317, longitude: -83.0458 },
  { name: "Cleveland", region: "Ohio", latitude: 41.4992, longitude: -81.6947 },
  { name: "Piscataway", region: "New Jersey", latitude: 40.5455, longitude: -74.4607 },
  { name: "Edison", region: "New Jersey", latitude: 40.5274, longitude: -74.3933 },
  { name: "Manhattan", region: "New York", latitude: 40.7127, longitude: -74.0059 },
  { name: "Queens", region: "New York", latitude: 40.7136, longitude: -73.8281 },
  { name: "Buffalo", region: "New York", latitude: 42.8864, longitude: -78.8781 },
];

// The city shown in "Right now" (local weather, sunrise and sunset). Keep it in SITE_TIME_ZONE.
// The TorontoCNTowerLive YouTube channel, whose live stream of the CN Tower shows on the Overview tab.
export const CN_TOWER_CAM_CHANNEL_ID = "UCuUtTm7v20_S-qIx5G8P_gg";

export const HOME_CITY = { name: "Toronto", latitude: 43.6532, longitude: -79.3832, timeZone: SITE_TIME_ZONE };

export const YOUTUBE_URL = "https://youtube.com/@busycaesar";
export const BLOG_URL = "https://dev.to/busycaesar";
export const FREECODECAMP_BLOG_URL = "https://www.freecodecamp.org/news/author/busycaesar/";

// Social links about software engineering and developer relations, most relevant first.
export const PROFESSIONAL_LINKS = [
  "https://linkedin.com/in/busycaesar",
  // Second on purpose: growing the X audience is a current goal.
  "https://x.com/busycaesar",
  "https://github.com/busycaesar",
  YOUTUBE_URL,
  FREECODECAMP_BLOG_URL,
  BLOG_URL,
  "https://medium.com/@busycaesar",
  "https://bsky.app/profile/busycaesar.bsky.social",
  "https://www.threads.com/@busycaesar",
];

export const STRAVA_PROFILE_URL = "https://www.strava.com/athletes/busycaesar";

// Strava's own "latest runs" widget (from strava.com → My Profile → "Share your Activities").
// It updates on Strava's side, so nothing here needs changing as new runs come in.
export const STRAVA_LATEST_RUNS_URL =
  "https://www.strava.com/athletes/172111308/latest-rides/c973b90da5a743cef0de0e2316bcd20a4e5cc388";

// Social links about personal life outside tech, shown after the professional ones.
export const PERSONAL_LINKS = [
  "https://instagram.com/busycaesar",
  STRAVA_PROFILE_URL,
];
