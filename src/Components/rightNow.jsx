import React from "react";
import { HOME_CITY } from "@/siteConfig";
import LiveClock from "./liveClock";
import MoonGraphic from "./moonGraphic";
import Stat from "./rightNowStat";
import TtcStatus from "./ttcStatus";

// "Right now" in my city: the time, the weather and the chance of rain, the sun and golden hour, the air, the TTC,
// the moon, and the sky above (the next ISS flyover, and the aurora when it's strong enough to see from Toronto).
// children go below the readings; wrap each in .right-now-section for a full-width row set off by a line.
export default function RightNow({ weather, goldenHour, airQuality, aurora, issFlyover, moon, children }) {
  return (
    <div className="right-now-card">
      <Stat label="Local time">
        🕒 <LiveClock timeZone={HOME_CITY.timeZone} />
      </Stat>
      {weather && (
        <>
          <Stat label={`${weather.condition} · feels ${weather.feelsLike}°C`}>
            {weather.emoji} {weather.temperature}°C
          </Stat>
          <Stat label={`Rain or snow · next ${weather.precipitation.hours} h`}>
            {weather.precipitation.isLikely
              ? `☂️ ${weather.precipitation.percent}% · around ${weather.precipitation.around}`
              : `🌂 Unlikely · ${weather.precipitation.percent}%`}
          </Stat>
          <Stat label="Sunrise · Sunset">
            🌅 {weather.sunrise} · 🌇 {weather.sunset}
          </Stat>
        </>
      )}
      {goldenHour && (
        <Stat label={`Golden hour · until ${goldenHour.end}`}>📸 {goldenHour.begin}</Stat>
      )}
      {airQuality && (
        <Stat label={`Air quality · ${airQuality.text}`}>
          {airQuality.emoji} AQI {airQuality.aqi}
        </Stat>
      )}
      <TtcStatus />
      <div className="right-now-moon">
        <MoonGraphic cycle={moon.cycle} />
        <Stat label="Moon tonight">
          {moon.name} · {Math.round(moon.illumination * 100)}%
        </Stat>
      </div>
      {issFlyover && (
        <Stat
          label={`ISS overhead · ${issFlyover.from} → ${issFlyover.to} · ${issFlyover.isVisible ? "look up!" : "in daylight"}`}
        >
          🛰️ {issFlyover.when}
        </Stat>
      )}
      {aurora && (
        <Stat label={`Aurora possible · Kp ${aurora.kp}`}>🌌 Look north tonight</Stat>
      )}
      {children}
    </div>
  );
}
