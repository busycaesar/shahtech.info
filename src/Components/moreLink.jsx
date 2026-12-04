import React from "react";

// GitHub-style secondary button that opens a link in a new tab, e.g. "All posts on DEV".
export default function MoreLink({ href, children }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="btn btn-dark" style={{ marginTop: "8px" }}>
      {children}
    </a>
  );
}
