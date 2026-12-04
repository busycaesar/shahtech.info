import { formatDayAndTime } from "@/Lib/formatDayAndTime";

// Toronto's NHL, NBA and MLB teams: the last result and the next game, from each league's free public data.
// Every team returns the same shape: { name, logo, scheduleUrl, record, last, next },
// where a game is { opponent, isHome, startTime, ourScore?, theirScore? }.

const fetchJson = async (url) => {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`${new URL(url).hostname} returned ${response.status} for ${url}`);
  }
  return response.json();
};

const toGame = ({ opponent, isHome, startTime, ourScore, theirScore }) => ({
  opponent,
  isHome,
  when: formatDayAndTime(startTime),
  ...(ourScore === undefined ? {} : { ourScore, theirScore }),
});

const lastAndNext = (games, isFinished) => {
  const finished = games.filter(isFinished);
  const upcoming = games.filter((game) => !isFinished(game));
  return { lastGame: finished.at(-1) ?? null, nextGame: upcoming[0] ?? null };
};

// NHL: regular season and playoff games only.
const NHL_COUNTED_GAME_TYPES = [2, 3];
const NHL_FINISHED_STATES = ["OFF", "FINAL"];

const getMapleLeafs = async () => {
  const { games } = await fetchJson("https://api-web.nhle.com/v1/club-schedule-season/TOR/now");
  const counted = games.filter((game) => NHL_COUNTED_GAME_TYPES.includes(game.gameType));
  const { lastGame, nextGame } = lastAndNext(counted, (game) => NHL_FINISHED_STATES.includes(game.gameState));
  const fromNhl = (game, withScore) => {
    const isHome = game.homeTeam.abbrev === "TOR";
    const [us, them] = isHome ? [game.homeTeam, game.awayTeam] : [game.awayTeam, game.homeTeam];
    return toGame({
      opponent: them.commonName.default,
      isHome,
      startTime: game.startTimeUTC,
      ...(withScore ? { ourScore: us.score, theirScore: them.score } : {}),
    });
  };
  return {
    name: "Maple Leafs",
    logo: "https://assets.nhle.com/logos/nhl/svg/TOR_dark.svg",
    scheduleUrl: "https://www.nhl.com/mapleleafs/schedule",
    last: lastGame && fromNhl(lastGame, true),
    next: nextGame && fromNhl(nextGame, false),
  };
};

const getRaptors = async () => {
  const { events } = await fetchJson("https://site.api.espn.com/apis/site/v2/sports/basketball/nba/teams/tor/schedule");
  const { lastGame, nextGame } = lastAndNext(events, (event) => event.competitions[0].status.type.completed);
  const fromEspn = (event, withScore) => {
    const competitors = event.competitions[0].competitors;
    const us = competitors.find((competitor) => competitor.team.abbreviation === "TOR");
    const them = competitors.find((competitor) => competitor !== us);
    return toGame({
      opponent: them.team.shortDisplayName,
      isHome: us.homeAway === "home",
      startTime: event.date,
      ...(withScore ? { ourScore: us.score.value, theirScore: them.score.value } : {}),
    });
  };
  return {
    name: "Raptors",
    logo: "https://a.espncdn.com/i/teamlogos/nba/500/tor.png",
    scheduleUrl: "https://www.nba.com/raptors/schedule",
    last: lastGame && fromEspn(lastGame, true),
    next: nextGame && fromEspn(nextGame, false),
  };
};

const BLUE_JAYS_ID = 141;
// Regular season and every playoff round.
const MLB_COUNTED_GAME_TYPES = "R,F,D,L,W";

// This year and next, so the off-season still finds last season's final game and next season's opener.
const getBlueJays = async (year) => {
  const params = new URLSearchParams({
    sportId: "1",
    teamId: String(BLUE_JAYS_ID),
    startDate: `${year}-01-01`,
    endDate: `${year + 1}-12-31`,
    gameType: MLB_COUNTED_GAME_TYPES,
    hydrate: "team",
  });
  const { dates } = await fetchJson(`https://statsapi.mlb.com/api/v1/schedule?${params}`);
  const games = dates.flatMap((date) => date.games);
  const { lastGame, nextGame } = lastAndNext(games, (game) => game.status.abstractGameState === "Final");
  const fromMlb = (game, withScore) => {
    const isHome = game.teams.home.team.id === BLUE_JAYS_ID;
    const [us, them] = isHome ? [game.teams.home, game.teams.away] : [game.teams.away, game.teams.home];
    return toGame({
      opponent: them.team.teamName,
      isHome,
      startTime: game.gameDate,
      ...(withScore ? { ourScore: us.score, theirScore: them.score } : {}),
    });
  };
  return {
    name: "Blue Jays",
    logo: `https://www.mlbstatic.com/team-logos/${BLUE_JAYS_ID}.svg`,
    scheduleUrl: "https://www.mlb.com/bluejays/schedule",
    last: lastGame && fromMlb(lastGame, true),
    next: nextGame && fromMlb(nextGame, false),
  };
};

// All three teams; a league whose data can't be read is logged and left out, so the others still show.
export const getTorontoSports = async (year) => {
  const results = await Promise.allSettled([getMapleLeafs(), getRaptors(), getBlueJays(year)]);
  results
    .filter((result) => result.status === "rejected")
    .forEach((result) => console.error(result.reason));
  return results.filter((result) => result.status === "fulfilled").map((result) => result.value);
};
