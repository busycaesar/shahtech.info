import React, { useEffect, useState } from "react";

const PAGE_PARAM = "page";

// The current page, kept in the URL (e.g. ?page=2#speaking) so a refresh or shared link opens the same page.
// A missing or out-of-range ?page shows page 1.
export const usePageFromUrl = (pageCount) => {
  const [page, setPage] = useState(1);

  useEffect(() => {
    const requested = Number(new URLSearchParams(window.location.search).get(PAGE_PARAM));
    setPage(Number.isInteger(requested) && requested >= 1 && requested <= pageCount ? requested : 1);
  }, [pageCount]);

  const selectPage = (newPage) => {
    const url = new URL(window.location.href);
    if (newPage === 1) url.searchParams.delete(PAGE_PARAM);
    else url.searchParams.set(PAGE_PARAM, newPage);
    window.history.replaceState(null, "", url);
    setPage(newPage);
  };

  return [page, selectPage];
};

// GitHub's page switcher: "‹ Previous  1  2  Next ›", with the current page filled blue.
export default function Pagination({ pageCount, currentPage, onSelect }) {
  if (pageCount <= 1) return null;
  const pages = Array.from({ length: pageCount }, (_, index) => index + 1);

  return (
    <nav aria-label="Pagination" className="pagination-nav">
      <button type="button" className="page-button" disabled={currentPage === 1} onClick={() => onSelect(currentPage - 1)}>
        ‹ Previous
      </button>
      {pages.map((page) => (
        <button
          key={page}
          type="button"
          className={page === currentPage ? "page-button page-button-current" : "page-button"}
          aria-current={page === currentPage ? "page" : undefined}
          onClick={() => onSelect(page)}
        >
          {page}
        </button>
      ))}
      <button
        type="button"
        className="page-button"
        disabled={currentPage === pageCount}
        onClick={() => onSelect(currentPage + 1)}
      >
        Next ›
      </button>
    </nav>
  );
}
