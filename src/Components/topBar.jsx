/* eslint-disable @next/next/no-img-element */
import React from "react";
import Link from "next/link";
import { PROFILE_PHOTO_URL } from "@/siteConfig";

const USERNAME = "busycaesar";

// The thin bar across the top of github.com: small avatar and the username.
export default function TopBar() {
  return (
    <header
      className="top-bar"
      style={{
        background: "var(--color-header-bg)",
        display: "flex",
        alignItems: "center",
        gap: "12px",
      }}
    >
      <Link
        href="/"
        style={{ display: "flex", alignItems: "center", gap: "12px", textDecoration: "none" }}
      >
        <img
          src={PROFILE_PHOTO_URL}
          alt=""
          width={32}
          height={32}
          style={{ borderRadius: "50%", border: "1px solid var(--color-surface-border)" }}
        />
        <span style={{ color: "var(--color-heading)", fontWeight: 600, fontSize: "14px" }}>
          {USERNAME}
        </span>
      </Link>
    </header>
  );
}
