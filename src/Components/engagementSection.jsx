import React from "react";
import { formatDate } from "@/Lib/formatDate";
import { getTalkCover } from "@/Lib";
import { CoverImage } from "./mediaCard";

const ACCENT_ACTIVE = "#2d6a4f";
const ACCENT_PAST = "#1b2a41";

// Each talk state's card accent, blinking badge, and whether it has a cover photo yet.
const STATES = {
  ongoing: { accent: ACCENT_ACTIVE, badge: "ONGOING", hasCover: false },
  upcoming: { accent: ACCENT_ACTIVE, badge: "RSVP NOW", hasCover: false },
  past: { accent: ACCENT_PAST, badge: null, hasCover: true },
};

// Dark pill linking to something from the talk, like its slides or code.
function ResourcePill({ label, url }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(e) => e.stopPropagation()}
      style={{
        display: "inline-flex",
        alignItems: "center",
        height: "32px",
        padding: "0 0.75em",
        borderRadius: "0.5rem",
        fontSize: "0.8rem",
        fontWeight: 600,
        background: "#1b2a41",
        color: "#f1f2ee",
        letterSpacing: "0.02em",
        textDecoration: "none",
        transition: "opacity 0.15s",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.75")}
      onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
    >
      {label}
    </a>
  );
}

export default function EngagementSection({ engagement, state }) {
  const {
    title,
    talkTitle,
    date,
    userGroup,
    location,
    eventPage,
    slides,
    code,
    afterEvent,
  } = engagement;

  const resourceLinks = [
    { label: "Slides", url: slides },
    { label: "Code", url: code },
  ].filter((link) => link.url);

  const afterEventLinks = [
    { label: "LinkedIn", url: afterEvent?.linkedin },
    { label: "X", url: afterEvent?.x },
    { label: "YouTube", url: afterEvent?.youtube },
  ].filter((link) => link.url);

  const { accent: accentColor, badge, hasCover } = STATES[state];
  const hasResources = resourceLinks.length > 0 || afterEventLinks.length > 0;

  const openEventPage = () => window.open(eventPage, "_blank", "noopener,noreferrer");

  return (
    <div
      onClick={openEventPage}
      style={{
      background: "#ffffff",
          borderRadius: "14px",
          boxShadow: "0 2px 12px rgba(27,42,65,0.07)",
          borderLeft: `4px solid ${accentColor}`,
          overflow: "hidden",
          marginBottom: 0,
          cursor: "pointer",
          transition: "box-shadow 0.15s",
          width: "100%",
          display: "flex",
          flexDirection: "column",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.boxShadow = "0 4px 20px rgba(27,42,65,0.14)")}
      onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "0 2px 12px rgba(27,42,65,0.07)")}
    >
      {hasCover && <CoverImage image={getTalkCover(engagement)} aspect="16 / 9" />}
      <div style={{ padding: "1.25em 1.5em", display: "flex", flexDirection: "column", flex: 1 }}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            gap: "0.5em",
            marginBottom: "0.35em",
          }}
        >
          {badge && (
            <span
              className="blinking-badge"
              style={{
                display: "inline-block",
                padding: "0.25em 0.9em",
                borderRadius: "999px",
                fontSize: "0.75rem",
                fontWeight: 700,
                letterSpacing: "0.08em",
                background: "#2d6a4f",
                color: "#ffffff",
                whiteSpace: "nowrap",
              }}
            >
              {badge}
            </span>
          )}
          <h2
            style={{
              margin: 0,
              fontSize: "1.15rem",
              fontWeight: 700,
              color: "#1b2a41",
              lineHeight: 1.35,
            }}
          >
            {title}
          </h2>
        </div>

        {/* TODO: add talkTitle to each entry in engagements.json */}
        {talkTitle && (
          <p style={{ margin: "0 0 0.35em", fontSize: "0.95rem", color: "#1b2a41" }}>
            {talkTitle}
          </p>
        )}

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "0.25em 1.5em",
            marginBottom: 0,
          }}
        >
          {date && (
            <span style={{ fontSize: "0.9rem", color: "#4b5563", fontWeight: 500 }}>
              {formatDate(date)}
            </span>
          )}
          <span style={{ fontSize: "0.9rem", color: "#4b5563", fontWeight: 500 }}>
            By {userGroup.name}
          </span>
          <span style={{ fontSize: "0.9rem", color: "#6b7280" }}>
            @ {location.name}
          </span>
        </div>

        {hasResources && (
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5em", alignItems: "center", marginTop: "auto", paddingTop: "1em" }}>
            {resourceLinks.map(({ label, url }) => (
              <ResourcePill key={label} label={label} url={url} />
            ))}
            {afterEventLinks.map(({ label, url }) => {
              const hostname = new URL(url).hostname;
              return (
                <a
                  key={label}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={label}
                  onClick={(e) => e.stopPropagation()}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "32px",
                    height: "32px",
                    transition: "opacity 0.15s",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.75")}
                  onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`https://www.google.com/s2/favicons?sz=64&domain=${hostname}`}
                    alt={label}
                    className="h-8 w-8 object-contain rounded-lg"
                  />
                </a>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
