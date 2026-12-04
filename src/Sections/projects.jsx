import React from "react";
import RepoListItem from "@/Components/repoListItem";
import MoreLink from "@/Components/moreLink";

const REPOSITORIES_URL = "https://github.com/busycaesar?tab=repositories";

// Top pinned repos, then the most recently worked-on and most-starred ones, as GitHub's Repositories list.
export default function Projects({ projects }) {
  return (
    <div id="projects" className="content-section">
      <ul className="repo-list">
        {projects.map((project) => (
          <RepoListItem key={project.url} project={project} />
        ))}
      </ul>
      <div style={{ marginTop: "16px" }}>
        <MoreLink href={REPOSITORIES_URL}>All repos on GitHub</MoreLink>
      </div>
    </div>
  );
}
