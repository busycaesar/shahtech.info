import { TORONTO_AIRSPACE } from "@/Lib/torontoAirspace";

// OpenSky Network: live aircraft positions from volunteer receivers. Free without an account
// (400 requests a day), but it doesn't allow browser calls, so the site asks from its server.
const STATES_URL = "https://opensky-network.org/api/states/all";
const METERS_PER_SECOND_TO_KMH = 3.6;

// OpenSky sends each aircraft as an array; these are the positions of the fields used here.
const FIELD = { callsign: 1, longitude: 5, latitude: 6, baroAltitude: 7, onGround: 8, velocity: 9, heading: 10 };

const toPlane = (state) => ({
  callsign: state[FIELD.callsign]?.trim() || "Unknown flight",
  latitude: state[FIELD.latitude],
  longitude: state[FIELD.longitude],
  altitudeM: state[FIELD.baroAltitude] === null ? null : Math.round(state[FIELD.baroAltitude]),
  speedKmh: state[FIELD.velocity] === null ? null : Math.round(state[FIELD.velocity] * METERS_PER_SECOND_TO_KMH),
  heading: state[FIELD.heading] ?? 0,
  onGround: state[FIELD.onGround],
});

// Every aircraft over the Toronto map area right now, with where it is and where it's heading.
export const getPlanesOverToronto = async () => {
  const { south, north, west, east } = TORONTO_AIRSPACE;
  const url = `${STATES_URL}?lamin=${south}&lamax=${north}&lomin=${west}&lomax=${east}`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`OpenSky returned ${response.status} for ${url}`);
  }
  const { time, states } = await response.json();
  return {
    seenAt: new Date(time * 1000).toISOString(),
    planes: (states ?? []).filter((state) => state[FIELD.latitude] !== null).map(toPlane),
  };
};
