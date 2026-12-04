import React from "react";
import { formatDate } from "@/Lib/formatDate";
import { getTalkCover } from "@/Lib";
import ListItem from "./listItem";

// Only past talks have a cover photo; ongoing and upcoming ones are flagged by their section heading instead.
const HAS_COVER = { ongoing: false, upcoming: false, past: true };

// A talk as a GitHub list row: links to slides, code and posts about it show as topic pills under the title.
export default function TalkItem({ engagement, state }) {
  const { title, talkTitle, date, userGroup, location, eventPage, slides, code, afterEvent } = engagement;

  const topics = [
    { text: "Slides", url: slides },
    { text: "Code", url: code },
    { text: "LinkedIn", url: afterEvent?.linkedin },
    { text: "X", url: afterEvent?.x },
    { text: "YouTube", url: afterEvent?.youtube },
  ].filter((topic) => topic.url);

  return (
    <ListItem
      title={title}
      href={eventPage}
      description={talkTitle}
      topics={topics}
      metaLayout="stacked"
      meta={[[date && formatDate(date), `By ${userGroup.name}`].filter(Boolean).join(" · "), `@ ${location.name}`]}
      image={HAS_COVER[state] ? getTalkCover(engagement) : null}
    />
  );
}
