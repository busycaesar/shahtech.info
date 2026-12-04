import React from "react";

// GitHub's coloured language dot followed by the language name.
export default function LanguageDot({ language, color }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: "4px" }}>
      <span
        style={{ width: "12px", height: "12px", borderRadius: "50%", background: color || "var(--color-text-muted)" }}
      />
      {language}
    </span>
  );
}
