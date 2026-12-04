import React from "react";
import RandomCallout from "./randomCallout";

const fetchJson = async (url) => {
  // Without no-store the browser can hand back the previous random answer.
  const response = await fetch(url, { cache: "no-store" });
  if (!response.ok) {
    throw new Error(`${url} returned ${response.status}`);
  }
  return response.json();
};

// Advice Slip and Useless Facts allow browser calls; the brewery comes through the site's own API.
const loadAdvice = () => fetchJson("https://api.adviceslip.com/advice").then((body) => body.slip.advice);
const loadUselessFact = () =>
  fetchJson("https://uselessfacts.jsph.pl/api/v2/facts/random?language=en").then((body) => body.text);
const loadNearestBrewery = () =>
  fetchJson("/api/nearest-brewery").then(({ name, city, url, distanceKm }) => (
    <>
      {url ? (
        <a href={url} target="_blank" rel="noopener noreferrer">
          {name}
        </a>
      ) : (
        name
      )}{" "}
      in {city}, {distanceKm < 1 ? "right around the corner" : `${distanceKm} km from you`}. Cheers! 🍻
    </>
  ));

// Random bits under the README, side by side, new on every visit, each in a different GitHub callout colour.
export default function ReadmeExtras() {
  return (
    <div className="callout-row">
      <RandomCallout tone="tip" title="💡 Random life advice" load={loadAdvice} />
      <RandomCallout tone="note" title="🤓 Useless fact" load={loadUselessFact} />
      <RandomCallout tone="important" title="🍺 Nearest brewery to you" load={loadNearestBrewery} />
    </div>
  );
}
