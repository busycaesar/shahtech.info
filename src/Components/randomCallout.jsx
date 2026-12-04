import React, { useEffect, useState } from "react";

// A GitHub-style callout ("> [!TIP]" and friends) filled from the browser on each visit.
// load() resolves to the callout's text (or element); if it fails, the callout is left out.
export default function RandomCallout({ tone, title, load }) {
  const [content, setContent] = useState(null);

  useEffect(() => {
    load()
      .then(setContent)
      .catch((error) => console.error(error));
  }, [load]);

  if (!content) {
    return null;
  }
  return (
    <div className={`callout callout-${tone}`}>
      <div className="callout-title">{title}</div>
      <p>{content}</p>
    </div>
  );
}
