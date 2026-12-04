import React from "react";
import ReadmeExtras from "./readmeExtras";

const USERNAME = "busycaesar";
const CODE_BLOCK_PADDING = 16;

// The README's ASCII-art name in a GitHub code block. Its ~76 columns are ~46em wide in a monospace font,
// so the font is GitHub's code size (11.9px) unless the block is too narrow; then it shrinks to fit.
function NameArt({ art }) {
  return (
    <pre
      aria-hidden="true"
      style={{
        margin: "0 0 16px",
        padding: `${CODE_BLOCK_PADDING}px`,
        background: "var(--color-code-bg)",
        borderRadius: "6px",
        fontFamily: "var(--font-mono)",
        fontSize: `min(11.9px, calc((100cqw - ${CODE_BLOCK_PADDING * 2}px) / 46))`,
        lineHeight: 1.45,
        color: "var(--color-heading)",
        overflow: "hidden",
      }}
    >
      {art}
    </pre>
  );
}

// The README file path above the box content, styled like GitHub's: "busycaesar / README.md".
function ReadmePath() {
  const dimmed = { color: "var(--color-text-muted)" };
  return (
    <div className="readme-header" style={{ fontSize: "12px", fontFamily: "var(--font-mono)" }}>
      {USERNAME}
      <span style={dimmed}> / </span>
      README
      <span style={dimmed}>.md</span>
    </div>
  );
}

// The profile README box from the top of a GitHub profile's Overview tab.
// The tagline is left out because the sidebar already shows it.
export default function ReadmeCard({ nameArt, bio }) {
  return (
    <div style={{ border: "1px solid var(--color-surface-border)", borderRadius: "var(--radius-card)" }}>
      <ReadmePath />
      <div className="readme-body" style={{ fontSize: "14px", lineHeight: 1.5, containerType: "inline-size" }}>
        <NameArt art={nameArt} />
        <p style={{ margin: 0 }}>{bio}</p>
        <ReadmeExtras />
      </div>
    </div>
  );
}
