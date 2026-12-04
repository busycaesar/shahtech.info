import { HIDDEN_REPOS } from "@/siteConfig";

const USERNAME = "busycaesar";
const PINNED_SHOWN = 2;
const RECENT_SHOWN = 1;
const MOST_STARRED_SHOWN = 1;

// GitHub only exposes pinned repos through GraphQL, which needs a token.
// This public service reads them from the profile page instead.
const PINNED_URL = `https://pinned.berrysauce.dev/get/${USERNAME}`;
// 100 is GitHub's page size limit and covers every public repo in one request.
const REPOS_URL = `https://api.github.com/users/${USERNAME}/repos?sort=pushed&per_page=100`;

// GitHub's colours for the languages these repos use; any other language gets a grey dot.
const LANGUAGE_COLORS = {
  Python: "#3572A5",
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  "Jupyter Notebook": "#DA5B0B",
  HTML: "#e34c26",
  CSS: "#663399",
  Java: "#b07219",
  "C#": "#178600",
  "C++": "#f34b7d",
  Go: "#00ADD8",
  Shell: "#89e051",
};

const fromPinned = (repo) => ({
  name: repo.name,
  description: repo.description,
  language: repo.language,
  languageColor: repo.languageColor,
  stars: repo.stars,
  forks: repo.forks,
  topics: [],
  license: null,
  url: `https://github.com/${repo.author}/${repo.name}`,
});

const fromRest = (repo) => ({
  name: repo.name,
  description: repo.description,
  language: repo.language,
  languageColor: LANGUAGE_COLORS[repo.language] ?? null,
  stars: repo.stargazers_count,
  forks: repo.forks_count,
  topics: repo.topics ?? [],
  license: repo.license?.name ?? null,
  url: repo.html_url,
  pushedAt: repo.pushed_at,
  isShowcase: !repo.fork && repo.name !== USERNAME && !HIDDEN_REPOS.includes(repo.name),
});

const getPinnedRepos = async () => {
  const response = await fetch(PINNED_URL);
  if (!response.ok) {
    throw new Error(`Pinned repos service returned ${response.status} for ${PINNED_URL}`);
  }
  return (await response.json()).map(fromPinned);
};

// Every public repo, most recently pushed first. isShowcase marks the ones allowed as picks.
const getAllRepos = async () => {
  const response = await fetch(REPOS_URL);
  if (!response.ok) {
    throw new Error(`GitHub returned ${response.status} for ${REPOS_URL}`);
  }
  return (await response.json()).map(fromRest);
};

const byStarsDescending = (a, b) => b.stars - a.stars;
// A repo with no known push date (e.g. a pinned repo owned by an organisation) goes last.
const byPushedDescending = (a, b) => (b.pushedAt || "").localeCompare(a.pushedAt || "");

// The pinned service has no push date, topics or license, so they are looked up in the full repo list.
const withRestDetails = (pinnedRepo, allRepos) => {
  const restRepo = allRepos.find((repo) => repo.url === pinnedRepo.url);
  if (!restRepo) return { ...pinnedRepo, pushedAt: null };
  const { pushedAt, topics, license, forks } = restRepo;
  return { ...pinnedRepo, pushedAt, topics, license, forks };
};

// Picks top pinned repos, then the latest worked-on ones, then the most starred, never repeating
// a repo, and shows them most recently worked on first.
// One source being down should not hide the projects from the other.
export const getProjects = async () => {
  const [pinned, all] = await Promise.allSettled([getPinnedRepos(), getAllRepos()]);
  [pinned, all]
    .filter((result) => result.status === "rejected")
    .forEach((result) => console.error(result.reason));

  const allRepos = all.status === "fulfilled" ? all.value : [];
  const projects = pinned.status === "fulfilled"
    ? pinned.value.slice(0, PINNED_SHOWN).map((repo) => withRestDetails(repo, allRepos))
    : [];

  const showcase = allRepos.filter((repo) => repo.isShowcase);
  const notShownYet = (repo) => !projects.some((shown) => shown.url === repo.url);
  projects.push(...showcase.filter(notShownYet).slice(0, RECENT_SHOWN));
  projects.push(...showcase.filter(notShownYet).sort(byStarsDescending).slice(0, MOST_STARRED_SHOWN));

  return projects.sort(byPushedDescending);
};

// Weekly commit counts for the last 52 weeks, oldest first, as drawn in GitHub's repo list.
// GitHub answers 202 while it is still computing them; that is reported as "not ready" (null), not an error.
const ACTIVITY_NOT_READY = 202;

export const getCommitActivity = async (repoUrl) => {
  const activityUrl = `https://api.github.com/repos${new URL(repoUrl).pathname}/stats/participation`;
  const response = await fetch(activityUrl);
  if (response.status === ACTIVITY_NOT_READY) return null;
  if (!response.ok) {
    throw new Error(`GitHub returned ${response.status} for ${activityUrl}`);
  }
  return (await response.json()).all;
};
