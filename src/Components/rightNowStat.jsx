import React from "react";

// One small reading in the "right now" box: a muted label above a bold value, with an optional hover text.
export default function RightNowStat({ label, title, children }) {
  return (
    <div title={title}>
      <div className="right-now-label">{label}</div>
      <div className="right-now-value">{children}</div>
    </div>
  );
}
