import React from "react";
import { formatDate } from "@/Lib/formatDate";
import { formatCompactCount } from "@/Lib/formatCompactCount";

// The latest workout: what and when, how long and how much was lifted.
function LatestWorkout({ workout }) {
  const { title, date, minutes, volumeKg } = workout;
  return (
    <div>
      <div className="gym-label">Last workout</div>
      <div className="gym-latest">
        🏋️ {title} · {formatDate(date)}
        {minutes && ` · ${minutes} min`}
        {volumeKg > 0 && ` · ${volumeKg.toLocaleString("en-US")} kg`}
      </div>
    </div>
  );
}

// My year in the gym, from Lyfta: workouts, weight lifted, week streak and favourite day, then the latest workout.
export default function GymCard({ gym }) {
  const { year, workoutCount, totalVolumeKg, weekStreak, favouriteWeekday, latest } = gym;
  return (
    <div className="gym-card">
      <div className="gym-stats">
        <span>
          <strong>{workoutCount}</strong> workouts in {year}
        </span>
        <span>
          <strong>{formatCompactCount(totalVolumeKg)} kg</strong> lifted
        </span>
        {weekStreak > 0 && (
          <span>
            🔥 <strong>{weekStreak}-week</strong> streak
          </span>
        )}
        {favouriteWeekday && (
          <span>
            📅 <strong>{favouriteWeekday}s</strong> are gym days
          </span>
        )}
      </div>
      {latest && <LatestWorkout workout={latest} />}
    </div>
  );
}
