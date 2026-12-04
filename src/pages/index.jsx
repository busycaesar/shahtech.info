import React, { useEffect, useState } from "react";
import BookOutlinedIcon from "@mui/icons-material/BookOutlined";
import MicNoneOutlinedIcon from "@mui/icons-material/MicNoneOutlined";
import ArticleOutlinedIcon from "@mui/icons-material/ArticleOutlined";
import SmartDisplayOutlinedIcon from "@mui/icons-material/SmartDisplayOutlined";
import FolderOutlinedIcon from "@mui/icons-material/FolderOutlined";
import WorkspacePremiumOutlinedIcon from "@mui/icons-material/WorkspacePremiumOutlined";
import ProfileTabs from "@/Components/profileTabs";
import ProfileSidebar from "@/Components/profileSidebar";
import useSkyTheme from "@/Components/useSkyTheme";
import CrawlingBug from "@/Components/crawlingBug";
import {
  getAllLongVideos,
  pickVideosToShow,
  getProfile,
  getEngagements,
  getAllBlogs,
  pickBlogsToShow,
  getProjects,
  isPastTalk,
  getPastCommunities,
  getToday,
  getLiveVideoId,
} from "@/Lib";
import { getWeather } from "@/Lib/weather";
import { getAirQuality } from "@/Lib/airQuality";
import { getEveningGoldenHour } from "@/Lib/goldenHour";
import { getTorontoSports } from "@/Lib/torontoSports";
import { getTorontoAuroraChance } from "@/Lib/aurora";
import { getNextIssFlyover } from "@/Lib/issFlyover";
import { getMoonPhase } from "@/Lib/moonPhase";
// Imported directly (not through @/Lib) so its land data stays on the server.
import { getPlacesMap } from "@/Lib/placesMap";
import { getTorontoLandDots } from "@/Lib/torontoAreaMap";
import { getGymStats } from "@/Lib/lyfta";
import {
  VISITED_PLACES,
  HOME_CITY,
  CN_TOWER_CAM_CHANNEL_ID,
} from "@/siteConfig";
import {
  Overview,
  Speaking,
  Blogs,
  Videos,
  Projects,
  Certificates,
} from "@/Sections";

const CONTENT_REFRESH_SECONDS = 3600;
const DEFAULT_TAB = "overview";
// Fits the space under the gym card, beside the Strava widget.
const PLACES_MAP_ASPECT_RATIO = 2.3;

export const getStaticProps = async () => {
  const [
    allVideos,
    { nameArt, tagline, bio, certificates },
    engagements,
    allBlogs,
  ] = await Promise.all([
    getAllLongVideos(),
    getProfile(),
    getEngagements(),
    getAllBlogs(),
  ]);
  const today = getToday();
  // Fun extras: if one of their services is down, the page still builds and that part is left out.
  const leaveOutOnError = (error) => {
    console.error(error);
    return null;
  };
  const [
    weather,
    airQuality,
    goldenHour,
    aurora,
    issFlyover,
    gym,
    sportsTeams,
    cnTowerCamVideoId,
  ] = await Promise.all([
    getWeather(HOME_CITY).catch(leaveOutOnError),
    getAirQuality(HOME_CITY).catch(leaveOutOnError),
    getEveningGoldenHour(HOME_CITY).catch(leaveOutOnError),
    getTorontoAuroraChance().catch(leaveOutOnError),
    getNextIssFlyover().catch(leaveOutOnError),
    getGymStats(today).catch(leaveOutOnError),
    getTorontoSports(Number(today.slice(0, 4))),
    getLiveVideoId(CN_TOWER_CAM_CHANNEL_ID).catch(leaveOutOnError),
  ]);
  return {
    props: {
      videos: pickVideosToShow(allVideos),
      videoCount: allVideos.length,
      nameArt,
      tagline,
      bio,
      certificates,
      engagements,
      today,
      blogs: pickBlogsToShow(allBlogs),
      blogCount: allBlogs.length,
      weather,
      moon: getMoonPhase(),
      placesMap: getPlacesMap(VISITED_PLACES, PLACES_MAP_ASPECT_RATIO),
      torontoLandDots: getTorontoLandDots(),
      cnTowerCamVideoId,
      gym,
      airQuality,
      goldenHour,
      aurora,
      issFlyover,
      sportsTeams,
    },
    revalidate: CONTENT_REFRESH_SECONDS,
  };
};

// The open tab lives in the URL hash (e.g. #speaking), so a tab can be linked to directly.
// tabIdList is comma-separated so the effect only re-runs when the set of tabs changes.
const useTabFromHash = (tabIdList) => {
  const [activeTab, setActiveTab] = useState(DEFAULT_TAB);

  useEffect(() => {
    const showTabFromHash = () => {
      const requested = window.location.hash.slice(1);
      setActiveTab(
        tabIdList.split(",").includes(requested) ? requested : DEFAULT_TAB,
      );
    };
    showTabFromHash();
    window.addEventListener("hashchange", showTabFromHash);
    return () => window.removeEventListener("hashchange", showTabFromHash);
  }, [tabIdList]);

  // Built from the path alone, so a page number from the previous tab (?page=2) is dropped.
  const selectTab = (id) => {
    const { pathname } = window.location;
    window.history.replaceState(
      null,
      "",
      id === DEFAULT_TAB ? pathname : `${pathname}#${id}`,
    );
    setActiveTab(id);
  };

  return [activeTab, selectTab];
};

// Projects come straight from GitHub in the browser.
const useProjects = () => {
  const [projects, setProjects] = useState([]);
  useEffect(() => {
    getProjects()
      .then(setProjects)
      .catch((error) => console.error(error));
  }, []);
  return projects;
};

export default function Home({
  videos,
  videoCount,
  nameArt,
  tagline,
  bio,
  certificates,
  engagements,
  today,
  blogs,
  blogCount,
  weather,
  moon,
  placesMap,
  torontoLandDots,
  cnTowerCamVideoId,
  gym,
  airQuality,
  goldenHour,
  aurora,
  issFlyover,
  sportsTeams,
}) {
  const projects = useProjects();
  useSkyTheme(weather);
  const communities = getPastCommunities(engagements);
  const talkCount = engagements.filter(isPastTalk).length;
  // Everything the Overview slot machine can hand out as a prize.
  const luckyPicks = [
    ...blogs.map(({ title, url }) => ({ kind: "Blog", title, url })),
    ...videos.map(({ title, url }) => ({ kind: "Video", title, url })),
  ];
  const stats = [
    { value: talkCount, label: "Talks" },
    { value: blogCount, label: "Blogs" },
    { value: videoCount, label: "Videos" },
  ];

  const tabs = [
    {
      id: "overview",
      label: "Overview",
      Icon: BookOutlinedIcon,
      content: (
        <Overview
          nameArt={nameArt}
          bio={bio}
          weather={weather}
          moon={moon}
          placesMap={placesMap}
          torontoLandDots={torontoLandDots}
          cnTowerCamVideoId={cnTowerCamVideoId}
          gym={gym}
          luckyPicks={luckyPicks}
          airQuality={airQuality}
          goldenHour={goldenHour}
          aurora={aurora}
          issFlyover={issFlyover}
          sportsTeams={sportsTeams}
        />
      ),
    },
    {
      id: "speaking",
      label: "Speaking",
      Icon: MicNoneOutlinedIcon,
      count: talkCount,
      content: (
        <Speaking
          engagements={engagements}
          communities={communities}
          today={today}
        />
      ),
    },
    {
      id: "blogs",
      label: "Blogs",
      Icon: ArticleOutlinedIcon,
      count: blogCount,
      content: <Blogs blogs={blogs} />,
    },
    {
      id: "videos",
      label: "Videos",
      Icon: SmartDisplayOutlinedIcon,
      count: videoCount,
      content: <Videos videos={videos} />,
    },
    {
      id: "projects",
      label: "Projects",
      Icon: FolderOutlinedIcon,
      count: projects.length || undefined,
      content: <Projects projects={projects} />,
    },
    {
      id: "certificates",
      label: "Certificates",
      Icon: WorkspacePremiumOutlinedIcon,
      count: certificates.length,
      content: <Certificates certificates={certificates} />,
    },
  ];

  const tabIdList = tabs.map((tab) => tab.id).join(",");
  const [activeTab, selectTab] = useTabFromHash(tabIdList);
  const openTab = tabs.find((tab) => tab.id === activeTab) ?? tabs[0];
  const isOverviewOpen = openTab.id === DEFAULT_TAB;
  const overviewTab = tabs.find((tab) => tab.id === DEFAULT_TAB);

  return (
    <>
      <ProfileTabs tabs={tabs} activeTab={openTab.id} onSelect={selectTab} />
      {/* On phones the profile column sits above the content, so it's shown on the Overview tab only. */}
      <div
        className={
          isOverviewOpen
            ? "profile-container"
            : "profile-container profile-container-sidebar-desktop-only"
        }
      >
        <ProfileSidebar tagline={tagline} stats={stats} />
        <div className="profile-main">
          {/* Overview stays mounted while another tab is open, so its live pieces (advice, fact, cam, planes,
              slot machine) keep what they showed instead of reloading when the visitor comes back. */}
          <div hidden={!isOverviewOpen}>{overviewTab.content}</div>
          {!isOverviewOpen && openTab.content}
        </div>
      </div>
      <CrawlingBug />
    </>
  );
}
