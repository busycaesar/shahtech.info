import React, { useEffect, useState } from "react";
import { getCommitActivity } from "@/Lib";

const WIDTH = 155;
const HEIGHT = 30;

// GitHub's green line of weekly commits over the past year, shown under the Star button.
export default function ActivityGraph({ repoUrl }) {
  const [weeks, setWeeks] = useState(null);

  useEffect(() => {
    getCommitActivity(repoUrl)
      .then(setWeeks)
      .catch((error) => console.error(error));
  }, [repoUrl]);

  if (!weeks) return null;

  const highest = Math.max(1, ...weeks);
  const step = WIDTH / (weeks.length - 1);
  const points = weeks
    .map((count, index) => `${(index * step).toFixed(1)},${(HEIGHT - 1 - (count / highest) * (HEIGHT - 2)).toFixed(1)}`)
    .join(" ");

  return (
    <svg width={WIDTH} height={HEIGHT} aria-hidden="true" style={{ display: "block" }}>
      <polyline points={points} fill="none" stroke="#238636" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}
