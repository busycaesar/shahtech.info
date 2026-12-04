import React from "react";

const LAND_DOT_RADIUS = 0.36;
const PIN_RADIUS = 0.7;
const PULSE_RADIUS = PIN_RADIUS * 2.4;

// A dotted map with a glowing green pin for each place; hovering a pin shows its name and region.
// Positions arrive in percent of the map (see getPlacesMap), so the map scales to any width.
export default function PlacesMap({ map }) {
  const height = 100 / map.aspectRatio;
  const toY = (percent) => (percent / 100) * height;

  return (
    <div className="places-map-card">
      <svg viewBox={`0 0 100 ${height}`} role="img" aria-label={`Map of ${map.places.length} places I've been`}>
        {map.landDots.map(({ x, y }) => (
          <circle key={`${x},${y}`} cx={x} cy={toY(y)} r={LAND_DOT_RADIUS} fill="var(--color-surface-border)" />
        ))}
        {map.places.map(({ name, region, x, y }) => (
          <g key={name}>
            <title>{`${name}, ${region}`}</title>
            <circle cx={x} cy={toY(y)} r={PULSE_RADIUS} className="map-pin-pulse" />
            <circle cx={x} cy={toY(y)} r={PIN_RADIUS} fill="#3fb950" />
          </g>
        ))}
      </svg>
      <p style={{ margin: "8px 0 0", fontSize: "12px", color: "var(--color-text-muted)" }}>
        {map.places.length} places · hover a pin for its name
      </p>
    </div>
  );
}
