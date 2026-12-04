import React from "react";

// GitHub's list layout, two items per row (one on phones), each row separated by a thin line.
export default function ListGrid({ children }) {
  return <div className="list-grid">{children}</div>;
}
