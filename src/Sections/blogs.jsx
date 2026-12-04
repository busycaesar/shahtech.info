import React from "react";
import { formatDate } from "@/Lib/formatDate";
import { formatCompactCount } from "@/Lib/formatCompactCount";
import { BLOG_URL, FREECODECAMP_BLOG_URL } from "@/siteConfig";
import Label from "@/Components/label";
import CountWithUnit from "@/Components/countWithUnit";
import ListGrid from "@/Components/listGrid";
import ListItem from "@/Components/listItem";
import MoreLink from "@/Components/moreLink";

// Where each post was published, shown in its label like GitHub's "Public".
const PUBLISHER_BY_HOSTNAME = {
  "dev.to": "DEV",
  "www.freecodecamp.org": "freeCodeCamp",
};

function BlogList({ blogs }) {
  return (
    <ListGrid>
      {blogs.map((blog) => (
        <ListItem
          key={blog.url}
          title={blog.title}
          href={blog.url}
          label={{ text: PUBLISHER_BY_HOSTNAME[new URL(blog.url).hostname], isActive: false }}
          meta={[
            formatDate(blog.publishedAt),
            <CountWithUnit key="length" count={blog.readingMinutes} unit="min read" />,
            blog.views === null ? null : <CountWithUnit key="views" count={formatCompactCount(blog.views)} unit="views" />,
          ]}
          image={blog.image}
          imageAspect="2 / 1"
        />
      ))}
    </ListGrid>
  );
}

export default function Blogs({ blogs }) {
  return (
    <div id="blogs" className="content-section">
      <div style={{ marginBottom: "2em" }}>
        <Label tone="green">Latest</Label>
        <BlogList blogs={blogs.filter((blog) => blog.isLatest)} />
      </div>
      <div>
        <Label tone="gray">Most viewed</Label>
        <BlogList blogs={blogs.filter((blog) => !blog.isLatest)} />
      </div>
      <div className="flex flex-wrap" style={{ gap: "8px", marginTop: "16px" }}>
        <MoreLink href={FREECODECAMP_BLOG_URL}>All posts on freeCodeCamp</MoreLink>
        <MoreLink href={BLOG_URL}>All posts on DEV</MoreLink>
      </div>
    </div>
  );
}
