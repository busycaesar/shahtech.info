const ENGAGEMENTS_URL =
  "https://raw.githubusercontent.com/busycaesar/Public_Speaking_Portfolio/refs/heads/Master/engagements.json";

export const getEngagements = async () => {
  const response = await fetch(ENGAGEMENTS_URL);
  if (!response.ok) {
    throw new Error(`Engagements ${ENGAGEMENTS_URL} returned ${response.status}`);
  }

  const engagements = await response.json();
  if (!Array.isArray(engagements)) {
    throw new Error(`Engagements ${ENGAGEMENTS_URL} is not a JSON array`);
  }
  return engagements;
};

export const isPastTalk = (engagement) => engagement.status === "past";

// One entry per community, in the order they first appear in the talk list.
export const getPastCommunities = (engagements) => {
  const communities = new Map();
  engagements
    .filter(isPastTalk)
    .map((engagement) => engagement.userGroup)
    .filter((userGroup) => userGroup?.name && !communities.has(userGroup.name))
    .forEach((userGroup) => communities.set(userGroup.name, userGroup));
  return [...communities.values()];
};
