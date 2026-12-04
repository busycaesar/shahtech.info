/* eslint-disable @next/next/no-img-element */
import React from "react";

const DEFAULT_IMAGE_WIDTH = 128;

// A row from GitHub's Repositories list: blue title (cut off with "…" after 3 lines), then a line for an outlined label or topic pills, description,
// and a small grey meta line, plus a photo on the right where GitHub puts the Star button.
// Every card has the same height on every tab, and each list gives all its cards the same parts, so they line up.
// label: { text, isActive } — active labels (LATEST, RSVP NOW, ONGOING) are green and blink.
// An empty (null) meta entry keeps its slot, so the details after it stay in place.
// topics: [{ text, url }], shown as pills on the label line. meta: small nodes, e.g. a date or a view count.
// metaLayout: "inline" puts them on one line, GitHub-style; "stacked" gives each its own line.
export default function ListItem({
  title,
  href,
  label,
  description,
  topics = [],
  meta = [],
  metaLayout = "inline",
  image,
  imageAspect = "16 / 9",
  imageWidth = DEFAULT_IMAGE_WIDTH,
}) {
  return (
    <div className="list-item">
      <div className="list-item-text">
        <h3 className="list-item-title">
          <a href={href} target="_blank" rel="noopener noreferrer" title={title}>
            {title}
          </a>
        </h3>
        <div className="list-item-label">
          {label && (
            <span className={label.isActive ? "list-label list-label-active blinking-badge" : "list-label"}>
              {label.text}
            </span>
          )}
          {topics.map(({ text, url }) => (
            <a key={text} href={url} target="_blank" rel="noopener noreferrer" className="topic-pill">
              {text}
            </a>
          ))}
        </div>
        <p className="list-item-description">{description}</p>
        <div className={`list-item-meta list-item-meta-${metaLayout}`}>
          {meta.map((item, index) => (
            <span key={index}>{item}</span>
          ))}
        </div>
      </div>
      {image && (
        <a href={href} target="_blank" rel="noopener noreferrer" className="list-item-image" tabIndex={-1} style={{ width: `${imageWidth}px` }}>
          <img src={image} alt="" loading="lazy" style={{ aspectRatio: imageAspect }} />
        </a>
      )}
    </div>
  );
}
