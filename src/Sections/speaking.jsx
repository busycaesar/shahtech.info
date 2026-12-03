/* eslint-disable @next/next/no-img-element */
import React from "react";
import { isPastTalk, isOngoingTalk } from "@/Lib";
import EngagementSection from "@/Components/engagementSection";
import Label from "@/Components/label";
import { Row, Col, Button } from "react-bootstrap";
import { SPEAKING_PORTFOLIO_URL } from "@/siteConfig";

const PAST_TALKS_SHOWN = 8;

const byDate = (a, b) => (a.date || "").localeCompare(b.date || "");

// Same rule GitHub uses to build README heading anchors, so the link lands on the talk.
const toGitHubHeadingAnchor = (heading) =>
  heading
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s_-]/gu, "")
    .replace(/\s/g, "-");

// Opens the portfolio README at the first talk not shown here.
function SeeAllTalks({ past }) {
  const firstHiddenTalk = past[PAST_TALKS_SHOWN];
  const href = `${SPEAKING_PORTFOLIO_URL}#${toGitHubHeadingAnchor(firstHiddenTalk.title)}`;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      <Button variant="dark" className="!text-lg my-2">
        See all {past.length} talks
      </Button>
    </a>
  );
}

function EngagementGrid({ engagements, state }) {
  return (
    <Row className="align-items-stretch">
      {engagements.map((engagement) => (
        <Col
          key={`${engagement.title}-${engagement.date}`}
          xl={3}
          lg={4}
          md={6}
          sm={12}
          className="mb-3 d-flex"
        >
          <EngagementSection engagement={engagement} state={state} />
        </Col>
      ))}
    </Row>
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
      <h1>
        <strong>SPEAKING</strong>
      </h1>

      <CommunityLogos communities={communities} />

      {ongoing.length > 0 && (
        <div style={{ marginBottom: "2em" }}>
          <Label tone="green">Ongoing</Label>
          <EngagementGrid engagements={ongoing} state="ongoing" />
        </div>
      )}

      {upcoming.length > 0 && (
        <div style={{ marginBottom: "2em" }}>
          <Label tone="green">Upcoming</Label>
          <EngagementGrid engagements={upcoming} state="upcoming" />
        </div>
      )}

      {past.length > 0 && (
        <div>
          <Label tone="gray">Past</Label>
          <EngagementGrid engagements={past.slice(0, PAST_TALKS_SHOWN)} state="past" />
          {past.length > PAST_TALKS_SHOWN && <SeeAllTalks past={past} />}
        </div>
      )}
    </div>
  );
}
