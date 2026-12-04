import React from "react";

// A number in a fixed-width, right-aligned box followed by its unit, e.g. "  7.6K views",
// so the unit stays in the same place whatever the number is.
export default function CountWithUnit({ count, unit }) {
  return (
    <span>
      <span className="count-box">{count}</span> {unit}
    </span>
  );
}
