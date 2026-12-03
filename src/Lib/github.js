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

const fromPinned = (repo) => ({
  name: repo.name,
  description: repo.description,
  language: repo.language,
  languageColor: repo.languageColor,
  stars: repo.stars,
  url: `https://github.com/${repo.author}/${repo.name}`,
});

const fromRest = (repo) => ({
  name: repo.name,
  description: repo.description,
  language: repo.language,
  languageColor: null,
  stars: repo.stargazers_count,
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

// The pinned service has no push date, so it is looked up in the full repo list.
const withPushedAt = (pinnedRepo, allRepos) => ({
  ...pinnedRepo,
  pushedAt: allRepos.find((repo) => repo.url === pinnedRepo.url)?.pushedAt ?? null,
});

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
    ? pinned.value.slice(0, PINNED_SHOWN).map((repo) => withPushedAt(repo, allRepos))
    : [];

  const showcase = allRepos.filter((repo) => repo.isShowcase);
  const notShownYet = (repo) => !projects.some((shown) => shown.url === repo.url);
  projects.push(...showcase.filter(notShownYet).slice(0, RECENT_SHOWN));
  projects.push(...showcase.filter(notShownYet).sort(byStarsDescending).slice(0, MOST_STARRED_SHOWN));

  return projects.sort(byPushedDescending);
};
