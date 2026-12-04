// The TTC's live service alerts (the feed behind ttc.ca's alerts page; free, no key).
// It doesn't allow browser calls, so the site asks from its server.
const ALERTS_URL = "https://alerts.ttc.ca/api/alerts/live-alerts";
const SUBWAY = "Subway";

// The TTC right now: which subway lines have alerts (with their headlines), how many bus and streetcar
// alerts there are, and how many elevators and escalators are out.
export const getTtcStatus = async () => {
  const response = await fetch(ALERTS_URL);
  if (!response.ok) {
    throw new Error(`The TTC alerts feed returned ${response.status} for ${ALERTS_URL}`);
  }
  const { routes, accessibility } = await response.json();
  if (!Array.isArray(routes) || !Array.isArray(accessibility)) {
    throw new Error(`The TTC alerts feed at ${ALERTS_URL} has no routes or accessibility lists`);
  }
  const subwayAlerts = routes.filter((alert) => alert.routeType === SUBWAY);
  return {
    subwayLines: [...new Set(subwayAlerts.map((alert) => alert.route))].sort(),
    subwayHeadlines: subwayAlerts.map((alert) => alert.headerText ?? alert.title),
    surfaceAlertCount: routes.length - subwayAlerts.length,
    accessibilityOutageCount: accessibility.length,
  };
};
