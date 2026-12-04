import React from "react";
import TopBar from "./topBar";

// GitHub-style frame: a dark top bar above every page.
export default function Layout({ children }) {
  return (
    <>
      <TopBar />
      <main>{children}</main>
    </>
  );
}
