/* eslint-disable @next/next/no-img-element */
import React from "react";

const LOGO_SIZE = 28;

// "vs Canadiens" at home, "@ Canadiens" away, as on sports scoreboards.
const versus = ({ isHome, opponent }) => `${isHome ? "vs" : "@"} ${opponent}`;

function LastGame({ game }) {
  const won = game.ourScore > game.theirScore;
  return (
    <div className="sports-line">
      <span className={won ? "sports-win" : "sports-loss"}>{won ? "W" : "L"}</span> {game.ourScore}–{game.theirScore}{" "}
      {versus(game)}
      <span className="sports-when"> · {game.when}</span>
    </div>
  );
}

function NextGame({ game }) {
  return (
    <div className="sports-line">
      Next: {versus(game)}
      <span className="sports-when"> · {game.when}</span>
    </div>
  );
}

// One card per Toronto team: its last result and its next game.
export default function TorontoSports({ teams }) {
  return (
    <div className="sports-grid">
      {teams.map(({ name, logo, scheduleUrl, last, next }) => (
        <a key={name} href={scheduleUrl} target="_blank" rel="noopener noreferrer" className="sports-card">
          <div className="sports-team">
            <img src={logo} alt="" width={LOGO_SIZE} height={LOGO_SIZE} />
            {name}
          </div>
          {last && <LastGame game={last} />}
          {next ? <NextGame game={next} /> : <div className="sports-line sports-when">Off-season</div>}
        </a>
      ))}
    </div>
  );
}
