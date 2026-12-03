// Change these values here and the whole site picks them up.

export const BUSINESS_CALL_URL = "https://calendly.com/busycaesar";
export const MENTORSHIP_URL = "https://topmate.io/busycaesar";

// Always serves the current GitHub avatar, so the site follows profile photo changes.
export const PROFILE_PHOTO_URL = "https://github.com/busycaesar.png";

export const SPEAKING_PORTFOLIO_URL = "https://github.com/busycaesar/Public_Speaking_Portfolio";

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
];

// Social links about personal life outside tech, shown after the professional ones.
export const PERSONAL_LINKS = [
  "https://instagram.com/busycaesar",
  "https://www.strava.com/athletes/busycaesar",
];
