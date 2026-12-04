import React from "react";
import StarBorderIcon from "@mui/icons-material/StarBorder";
import CallSplitIcon from "@mui/icons-material/CallSplit";
import BalanceIcon from "@mui/icons-material/Balance";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import { formatUpdated } from "@/Lib/formatUpdated";
import LanguageDot from "./languageDot";
import ActivityGraph from "./activityGraph";

const ICON = { fontSize: "16px" };

// The Star button from GitHub's repo list. Starring happens on GitHub, so both halves open the repo.
function StarButton({ url }) {
  return (
    <div className="star-button">
      <a href={url} target="_blank" rel="noopener noreferrer">
        <StarBorderIcon style={ICON} />
        Star
      </a>
      <a href={url} target="_blank" rel="noopener noreferrer" aria-label="Open repository">
        <ArrowDropDownIcon style={ICON} />
      </a>
    </div>
  );
}

function RepoMeta({ language, languageColor, stars, forks, license, pushedAt, url }) {
  return (
    <div className="repo-meta">
      {language && <LanguageDot language={language} color={languageColor} />}
      {stars > 0 && (
        <a href={`${url}/stargazers`} target="_blank" rel="noopener noreferrer">
          <StarBorderIcon style={ICON} />
          {stars}
        </a>
      )}
      {forks > 0 && (
        <a href={`${url}/forks`} target="_blank" rel="noopener noreferrer">
          <CallSplitIcon style={ICON} />
          {forks}
        </a>
      )}
      {license && (
        <span>
          <BalanceIcon style={ICON} />
          {license}
        </span>
      )}
      {pushedAt && <span>{formatUpdated(pushedAt)}</span>}
    </div>
  );
}

// One row of GitHub's Repositories tab, copied as it looks there.
export default function RepoListItem({ project }) {
  const { name, description, topics, url } = project;
  return (
    <li className="repo-list-item">
      <div className="repo-list-text">
        <h3 className="repo-list-title">
          <a href={url} target="_blank" rel="noopener noreferrer">
            {name}
          </a>
          <span className="list-label">Public</span>
        </h3>
        {description && <p className="repo-list-description">{description}</p>}
        {topics.length > 0 && (
          <div className="repo-topics">
            {topics.map((topic) => (
              <a
                key={topic}
                href={`https://github.com/topics/${topic}`}
                target="_blank"
                rel="noopener noreferrer"
                className="topic-pill"
              >
                {topic}
              </a>
            ))}
          </div>
        )}
        <RepoMeta {...project} />
      </div>
      <div className="repo-list-side">
        <StarButton url={url} />
        <ActivityGraph repoUrl={url} />
      </div>
    </li>
  );
}
