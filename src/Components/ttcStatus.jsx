import React, { useEffect, useState } from "react";
import Stat from "./rightNowStat";

const plural = (count, word) => `${count} ${word}${count === 1 ? "" : "s"}`;

// The TTC right now, fetched in the browser (at most five minutes old). Hovering shows the subway alerts in full.
// If the TTC feed is down, the reading is left out.
export default function TtcStatus() {
  const [status, setStatus] = useState(null);

  useEffect(() => {
    fetch("/api/ttc")
      .then((response) => {
        if (!response.ok) {
          throw new Error(`/api/ttc returned ${response.status}`);
        }
        return response.json();
      })
      .then(setStatus)
      .catch((error) => console.error(error));
  }, []);

  if (!status) {
    return null;
  }
  const { subwayLines, subwayHeadlines, surfaceAlertCount, accessibilityOutageCount } = status;
  return (
    <Stat
      label={`TTC · ${plural(surfaceAlertCount, "bus/streetcar alert")} · ${plural(accessibilityOutageCount, "lift")} out`}
      title={subwayHeadlines.join("\n")}
    >
      {subwayLines.length === 0 ? "🚇 Subway running normally" : `🚇 Alerts on ${subwayLines.length === 1 ? "Line" : "Lines"} ${subwayLines.join(" & ")}`}
    </Stat>
  );
}
