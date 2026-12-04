/* eslint-disable @next/next/no-img-element */
import React from "react";
import { isPastTalk, isOngoingTalk } from "@/Lib";
import TalkItem from "@/Components/talkItem";
import ListGrid from "@/Components/listGrid";
import Label from "@/Components/label";
import Pagination, { usePageFromUrl } from "@/Components/pagination";

const PAST_TALKS_PER_PAGE = 8;

const byDate = (a, b) => (a.date || "").localeCompare(b.date || "");

// Past talks, a page at a time, most recent first.
function PastTalks({ past }) {
  const pageCount = Math.ceil(past.length / PAST_TALKS_PER_PAGE);
  const [page, setPage] = usePageFromUrl(pageCount);
  const firstShown = (page - 1) * PAST_TALKS_PER_PAGE;

  return (
    <>
      <TalkList engagements={past.slice(firstShown, firstShown + PAST_TALKS_PER_PAGE)} state="past" />
      <Pagination pageCount={pageCount} currentPage={page} onSelect={setPage} />
    </>
  );
}

function TalkList({ engagements, state }) {
  return (
    <ListGrid>
      {engagements.map((engagement) => (
        <TalkItem key={`${engagement.title}-${engagement.date}`} engagement={engagement} state={state} />
      ))}
    </ListGrid>
  );
}

// Communities show here once their userGroup in engagements.json has a "logo" URL.
function CommunityLogos({ communities }) {
  const withLogos = communities.filter((community) => community.logo);
  if (withLogos.length === 0) return null;

  return (
    <div style={{ marginBottom: "2em" }}>
      <Label>Communities I&apos;ve spoken at</Label>
      <div className="flex flex-wrap items-center" style={{ gap: "1.5em" }}>
        {withLogos.map(({ name, url, logo }) => (
          <a key={name} href={url} target="_blank" rel="noopener noreferrer" title={name}>
            <img
              src={logo}
              alt={name}
              loading="lazy"
              className="rounded-lg"
              style={{ height: "48px", width: "auto", maxWidth: "140px", objectFit: "contain" }}
            />
          </a>
        ))}
      </div>
    </div>
  );
}

export default function Speaking({ engagements, communities, today }) {
  const ongoing = engagements.filter((e) => isOngoingTalk(e, today));
  const notToday = engagements.filter((e) => !isOngoingTalk(e, today));
  // Upcoming: next event first. Past: most recent first.
  const upcoming = notToday.filter((e) => e.status === "upcoming").sort(byDate);
  const past = notToday.filter(isPastTalk).sort(byDate).reverse();

  return (
    <div id="speaking" className="content-section">

      <CommunityLogos communities={communities} />

      {ongoing.length > 0 && (
        <div style={{ marginBottom: "2em" }}>
          <Label tone="green" className="blinking-badge">Ongoing</Label>
          <TalkList engagements={ongoing} state="ongoing" />
        </div>
      )}

      {upcoming.length > 0 && (
        <div style={{ marginBottom: "2em" }}>
          <Label tone="green" className="blinking-badge">Upcoming · RSVP now</Label>
          <TalkList engagements={upcoming} state="upcoming" />
        </div>
      )}

      {past.length > 0 && (
        <div>
          <Label tone="gray">Past</Label>
          <PastTalks past={past} />
        </div>
      )}
    </div>
  );
}
