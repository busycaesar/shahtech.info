/* eslint-disable @next/next/no-img-element */
import React from "react";
import Tagline from "./tagline";
import BuyMeACoffee from "./buyMeACoffee";
import DontPressButton from "./dontPressButton";
import {
  BUSINESS_CALL_URL,
  MENTORSHIP_URL,
  PROFESSIONAL_LINKS,
  PERSONAL_LINKS,
  PROFILE_PHOTO_URL,
} from "@/siteConfig";

const USERNAME = "busycaesar";
const NAME = "Dev J. Shah";

const BOOKING_LINKS = [
  { label: "Book mentorship", url: MENTORSHIP_URL },
  { label: "Work with me", url: BUSINESS_CALL_URL },
];

// GitHub shows @mentions in a profile bio as bold, plain-coloured links.
const BIO_LINK_STYLE = { color: "var(--color-heading)", fontWeight: 600, textDecoration: "none" };

const favicon = (hostname) => `https://www.google.com/s2/favicons?sz=64&domain=${hostname}`;

// Where GitHub shows "Follow": one full-width button per booking link.
function BookingButtons() {
  return (
    <>
      {BOOKING_LINKS.map(({ label, url }) => (
        <a
          key={label}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-dark"
          style={{ width: "100%" }}
        >
          {label}
        </a>
      ))}
    </>
  );
}

// Where GitHub shows "N followers · N following".
function StatsLine({ stats }) {
  return (
    <div style={{ color: "var(--color-text-muted)", fontSize: "14px", lineHeight: 1.7 }}>
      {stats.map(({ value, label }, index) => (
        <React.Fragment key={label}>
          {index > 0 && " · "}
          <strong style={{ color: "var(--color-heading)" }}>{value}</strong> {label.toLowerCase()}
        </React.Fragment>
      ))}
    </div>
  );
}

// GitHub's list of profile links: a small icon, then the address.
function SocialLinks() {
  return (
    <ul style={{ listStyle: "none", padding: 0, margin: "16px 0 0" }}>
      {[...PROFESSIONAL_LINKS, ...PERSONAL_LINKS].map((link) => {
        const url = new URL(link);
        const hostname = url.hostname.replace(/^www\./, "");
        const username = url.pathname.split("/").filter(Boolean).pop();
        return (
          <li key={link} style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px" }}>
            <img src={favicon(url.hostname)} alt="" width={16} height={16} style={{ borderRadius: "3px" }} />
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "var(--color-heading)", textDecoration: "none", fontSize: "14px" }}
            >
              {hostname}/{username}
            </a>
          </li>
        );
      })}
    </ul>
  );
}

// The left column of a GitHub profile, filled with the site's own content.
export default function ProfileSidebar({ tagline, stats }) {
  return (
    <aside className="profile-sidebar">
      {/* Large avatar above the names on wide screens; small avatar beside them on phones (see globals.css). */}
      <div className="profile-identity">
        <img src={PROFILE_PHOTO_URL} alt="Profile photo" className="profile-avatar" />
        <div>
          <h1 className="profile-name">{NAME}</h1>
          <div className="profile-username">{USERNAME}</div>
        </div>
      </div>
      <p style={{ fontSize: "16px", margin: "16px 0 0", color: "var(--color-heading)" }}>
        <Tagline parts={tagline} linkStyle={BIO_LINK_STYLE} />
      </p>
      {/* The booking buttons, then the "Don't press" joke button in the same stack. */}
      <div style={{ display: "flex", flexDirection: "column", gap: "8px", margin: "16px 0" }}>
        <BookingButtons />
        <DontPressButton />
      </div>
      <StatsLine stats={stats} />
      <SocialLinks />
      <div style={{ marginTop: "16px" }}>
        <BuyMeACoffee />
      </div>
      <p style={{ margin: "16px 0 0", fontSize: "12px", color: "var(--color-text-muted)" }}>
        &copy; Developed with 🖤 by Dev!
      </p>
    </aside>
  );
}
