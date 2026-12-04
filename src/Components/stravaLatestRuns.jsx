import React from "react";
import { STRAVA_LATEST_RUNS_URL, STRAVA_PROFILE_URL } from "@/siteConfig";

// Strava draws the widget at a fixed size; it doesn't stretch.
const WIDGET_WIDTH = 300;
const WIDGET_HEIGHT = 454;

// My last few runs, straight from Strava.
// Strava's links replace the whole page and can't be changed inside its frame, so a transparent link
// covers the widget and opens my Strava profile in a new tab instead.
export default function StravaLatestRuns() {
  return (
    <div className="strava-widget-frame" style={{ position: "relative" }}>
      <iframe
        title="Latest runs on Strava"
        src={STRAVA_LATEST_RUNS_URL}
        width={WIDGET_WIDTH}
        height={WIDGET_HEIGHT}
        loading="lazy"
        scrolling="no"
        className="strava-widget"
      />
      <a
        href={STRAVA_PROFILE_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Open my Strava profile"
        style={{ position: "absolute", inset: 0 }}
      />
    </div>
  );
}
