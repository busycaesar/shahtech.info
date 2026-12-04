import React from "react";
import { youtubeThumbnail } from "@/Lib";
import { formatDate } from "@/Lib/formatDate";
import { formatCompactCount } from "@/Lib/formatCompactCount";
import { YOUTUBE_URL } from "@/siteConfig";
import Label from "@/Components/label";
import CountWithUnit from "@/Components/countWithUnit";
import ListGrid from "@/Components/listGrid";
import ListItem from "@/Components/listItem";
import MoreLink from "@/Components/moreLink";

function VideoList({ videos }) {
  return (
    <ListGrid>
      {videos.map((video) => (
        <ListItem
          key={video.id}
          title={video.title}
          href={video.url}
          meta={[
            formatDate(video.publishedAt),
            video.watchMinutes === null ? null : <CountWithUnit key="length" count={video.watchMinutes} unit="min watch" />,
            <CountWithUnit key="views" count={formatCompactCount(video.views)} unit="views" />,
          ]}
          image={youtubeThumbnail(video.id)}
        />
      ))}
    </ListGrid>
  );
}

export default function Videos({ videos }) {
  return (
    <div id="videos" className="content-section">
      <div style={{ marginBottom: "2em" }}>
        <Label tone="green">Latest</Label>
        <VideoList videos={videos.filter((video) => video.isLatest)} />
      </div>
      <div>
        <Label tone="gray">Most viewed</Label>
        <VideoList videos={videos.filter((video) => !video.isLatest)} />
      </div>
      <div style={{ marginTop: "16px" }}>
        <MoreLink href={YOUTUBE_URL}>YouTube channel</MoreLink>
      </div>
    </div>
  );
}
