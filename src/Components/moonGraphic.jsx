import React from "react";

const SIZE = 48;
const RADIUS = 22;
const CENTRE = SIZE / 2;

// The lit part of the moon as seen from the northern hemisphere: lit on the right while waxing,
// on the left while waning. The edge between light and dark (the terminator) is half an ellipse
// whose width follows the phase.
const litPath = (cycle) => {
  const isWaxing = cycle < 0.5;
  const terminatorWidth = Math.abs(Math.cos(2 * Math.PI * cycle)) * RADIUS;
  const isGibbous = cycle > 0.25 && cycle < 0.75;
  const top = `${CENTRE} ${CENTRE - RADIUS}`;
  const bottom = `${CENTRE} ${CENTRE + RADIUS}`;
  const outerSweep = isWaxing ? 1 : 0;
  const terminatorSweep = isWaxing === isGibbous ? 1 : 0;
  return `M ${top} A ${RADIUS} ${RADIUS} 0 0 ${outerSweep} ${bottom} A ${terminatorWidth} ${RADIUS} 0 0 ${terminatorSweep} ${top} Z`;
};

export default function MoonGraphic({ cycle }) {
  return (
    <svg width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`} aria-hidden="true">
      <circle cx={CENTRE} cy={CENTRE} r={RADIUS} fill="#21262d" stroke="var(--color-surface-border)" />
      <path d={litPath(cycle)} fill="#e6edf3" />
    </svg>
  );
}
