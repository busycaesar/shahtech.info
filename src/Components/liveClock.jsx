import React, { useEffect, useMemo, useState } from "react";

const TICK_MS = 15 * 1000;

// The current time in a time zone, ticking in the visitor's browser.
// Empty until the browser takes over, so the server-built page never shows a stale time.
export default function LiveClock({ timeZone }) {
  const [time, setTime] = useState(null);
  const clockFormat = useMemo(
    () => new Intl.DateTimeFormat("en-US", { timeZone, hour: "numeric", minute: "2-digit" }),
    [timeZone],
  );

  useEffect(() => {
    const showTime = () => setTime(clockFormat.format(new Date()));
    showTime();
    const timer = setInterval(showTime, TICK_MS);
    return () => clearInterval(timer);
  }, [clockFormat]);

  return <span>{time ?? " "}</span>;
}
