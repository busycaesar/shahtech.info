import React, { useEffect, useState } from "react";
import { CN_TOWER, TORONTO_AIRSPACE_ASPECT_RATIO, projectOntoAirspace } from "@/Lib/torontoAirspace";

const MAP_HEIGHT = 100 / TORONTO_AIRSPACE_ASPECT_RATIO;
const LAND_DOT_RADIUS = 0.45;
const PLANE_SCALE = 0.32;
const MS_PER_MINUTE = 60 * 1000;
// A small airplane pointing up (north), drawn around (0, 0) so it can be rotated to its heading.
const PLANE_PATH = "M0,-6 L1,-2 L6,1 L6,2.5 L1,1 L0.8,4 L2.5,5.5 L2.5,6.5 L0,5.8 L-2.5,6.5 L-2.5,5.5 L-0.8,4 L-1,1 L-6,2.5 L-6,1 L-1,-2 Z";

const describe = ({ callsign, onGround, altitudeM, speedKmh }) =>
  onGround
    ? `${callsign} · on the ground`
    : [callsign, altitudeM !== null && `${altitudeM.toLocaleString("en-US")} m up`, speedKmh !== null && `${speedKmh} km/h`]
        .filter(Boolean)
        .join(" · ");

const minutesAgo = (isoTime) => Math.max(0, Math.round((Date.now() - Date.parse(isoTime)) / MS_PER_MINUTE));

// A dotted map of the Toronto area with every plane in the sky right now, pointing where it's flying.
// The land comes from the server with the page; the planes are fetched in the browser (at most 5 minutes old).
// If the plane service is down, the map still shows, with a note.
export default function PlanesOverhead({ landDots }) {
  const [sky, setSky] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    fetch("/api/planes")
      .then((response) => {
        if (!response.ok) {
          throw new Error(`/api/planes returned ${response.status}`);
        }
        return response.json();
      })
      .then(setSky)
      .catch((error) => {
        console.error(error);
        setFailed(true);
      });
  }, []);

  const toY = (percent) => (percent / 100) * MAP_HEIGHT;
  const tower = projectOntoAirspace(CN_TOWER);
  const airborne = sky?.planes.filter((plane) => !plane.onGround).length;

  return (
    <figure className="toronto-view">
      <svg viewBox={`0 0 100 ${MAP_HEIGHT}`} role="img" aria-label="Map of planes over Toronto right now">
        {landDots.map(({ x, y }) => (
          <circle key={`${x},${y}`} cx={x} cy={toY(y)} r={LAND_DOT_RADIUS} fill="var(--color-surface-border)" />
        ))}
        <g>
          <title>CN Tower</title>
          <circle cx={tower.x} cy={toY(tower.y)} r={0.9} fill="#f85149" />
        </g>
        {sky?.planes.map((plane) => {
          const { x, y } = projectOntoAirspace(plane);
          return (
            <g
              key={`${plane.callsign}-${x}-${y}`}
              transform={`translate(${x} ${toY(y)}) rotate(${plane.heading}) scale(${PLANE_SCALE})`}
            >
              <title>{describe(plane)}</title>
              <path d={PLANE_PATH} fill={plane.onGround ? "var(--color-text-muted)" : "#4493f8"} />
            </g>
          );
        })}
      </svg>
      <figcaption className="right-now-label">
        {failed && "Planes overhead · couldn't reach the flight tracker"}
        {sky && `✈️ ${airborne} planes in the air · ${minutesAgo(sky.seenAt)} min ago · hover one for its flight`}
        {!sky && !failed && "Looking for planes…"}
      </figcaption>
    </figure>
  );
}
