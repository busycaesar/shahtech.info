import React from "react";

const TONES = {
  green: { background: "var(--label-green-bg)", color: "var(--label-green-text)" },
  gray: { background: "var(--label-gray-bg)", color: "var(--label-gray-text)" },
  navy: { background: "var(--label-navy-bg)", color: "var(--label-navy-text)" },
};

// Small pill used to title a group inside a section.
export default function Label({ tone = "navy", className, children }) {
  return (
    <span
      className={className}
      style={{
        display: "inline-block",
        fontSize: "0.7rem",
        fontWeight: 700,
        letterSpacing: "0.1em",
        textTransform: "uppercase",
        padding: "0.25em 0.75em",
        borderRadius: "999px",
        marginBottom: "0.75em",
        ...TONES[tone],
      }}
    >
      {children}
    </span>
  );
}
