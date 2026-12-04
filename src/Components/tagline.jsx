import React from "react";

// The tagline from the README, with its links kept as links, styled by linkStyle.
export default function Tagline({ parts, linkStyle }) {
  return parts.map(({ text, url }, index) =>
    url ? (
      <a key={index} href={url} target="_blank" rel="noopener noreferrer" style={linkStyle}>
        {text}
      </a>
    ) : (
      <React.Fragment key={index}>{text}</React.Fragment>
    ),
  );
}
