import React from "react";
import { VISITED_PLACES_YEAR } from "@/siteConfig";
import ReadmeCard from "@/Components/readmeCard";
import StravaLatestRuns from "@/Components/stravaLatestRuns";
import RightNow from "@/Components/rightNow";
import PlacesMap from "@/Components/placesMap";
import GymCard from "@/Components/gymCard";
import TorontoSports from "@/Components/torontoSports";
import CnTowerCam from "@/Components/cnTowerCam";
import PlanesOverhead from "@/Components/planesOverhead";
import SlotMachine from "@/Components/slotMachine";

const HEADING_STYLE = { fontSize: "16px", fontWeight: 400, margin: "24px 0 8px" };

// GitHub's Overview tab: the profile README, then off-topic extras: a slot machine that wins a random blog
// or video, Toronto right now (with the CN Tower cam, the planes overhead and its sports teams), then my gym workouts
// and the places I've been this year beside my latest runs.
export default function Overview({
  nameArt,
  bio,
  weather,
  airQuality,
  goldenHour,
  aurora,
  issFlyover,
  moon,
  sportsTeams,
  placesMap,
  torontoLandDots,
  cnTowerCamVideoId,
  gym,
  luckyPicks,
}) {
  return (
    <div id="overview" className="content-section">
      <ReadmeCard nameArt={nameArt} bio={bio} />
      <h2 style={HEADING_STYLE}>🎰 Feeling lucky?</h2>
      <SlotMachine picks={luckyPicks} />
      <h2 style={HEADING_STYLE}>Toronto right now</h2>
      <RightNow
        weather={weather}
        airQuality={airQuality}
        goldenHour={goldenHour}
        aurora={aurora}
        issFlyover={issFlyover}
        moon={moon}
      >
        <div className="right-now-section toronto-views">
          {cnTowerCamVideoId && <CnTowerCam videoId={cnTowerCamVideoId} />}
          <PlanesOverhead landDots={torontoLandDots} />
        </div>
        {sportsTeams.length > 0 && (
          <div className="right-now-section">
            <TorontoSports teams={sportsTeams} />
          </div>
        )}
      </RightNow>
      <h2 style={HEADING_STYLE}>Off the keyboard</h2>
      <div className="overview-extras">
        <div className="overview-wide-column">
          {gym && <GymCard gym={gym} />}
          <h3 className={gym ? "overview-subheading overview-subheading-divided" : "overview-subheading"}>
            Places I&apos;ve been in {VISITED_PLACES_YEAR}
          </h3>
          <PlacesMap map={placesMap} />
        </div>
        <StravaLatestRuns />
      </div>
    </div>
  );
}
