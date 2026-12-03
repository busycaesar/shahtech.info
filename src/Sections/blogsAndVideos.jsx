import React from "react";
import { formatDate } from "@/Lib/formatDate";
import { formatViews } from "@/Lib/formatViews";
import { BLOG_URL, FREECODECAMP_BLOG_URL, YOUTUBE_URL } from "@/siteConfig";
import MediaCard, { CardTitle, CardMeta } from "@/Components/mediaCard";
import Label from "@/Components/label";
import { Row, Col, Button } from "react-bootstrap";

function MoreLink({ href, children }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      <Button variant="dark" className="!text-lg my-2">
        {children}
      </Button>
    </a>
  );
}

const thumbnail = (id) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;

export default function BlogsAndVideos({ blogs, videos }) {
  return (
    <div id="blogs-videos" className="content-section">
      <h1>
        <strong>BLOGS & VIDEOS</strong>
      </h1>

      <div style={{ marginBottom: "2.5em" }}>
        <Label>Blogs</Label>
        <Row className="align-items-stretch">
          {blogs.map((blog) => (
            <Col xl={3} lg={4} md={6} key={blog.url} className="mb-3 d-flex">
              <MediaCard
                href={blog.url}
                image={blog.image}
                badge={blog.isLatest ? "LATEST" : null}
              >
                <CardTitle>{blog.title}</CardTitle>
                <CardMeta>
                  {formatDate(blog.publishedAt)} · {blog.readingMinutes} min read
                  {blog.views !== null && ` · ${formatViews(blog.views)}`}
                </CardMeta>
              </MediaCard>
            </Col>
          ))}
        </Row>
        <div className="flex flex-wrap" style={{ gap: "0.75em" }}>
          <MoreLink href={BLOG_URL}>All posts on DEV</MoreLink>
          <MoreLink href={FREECODECAMP_BLOG_URL}>All posts on freeCodeCamp</MoreLink>
        </div>
      </div>

      <div>
        <Label>Videos</Label>

        <Row className="align-items-stretch">
          {videos.map((video) => (
            <Col lg={4} md={6} key={video.id} className="mb-3 d-flex">
              <MediaCard
                href={video.url}
                image={thumbnail(video.id)}
                aspect="16 / 9"
                badge={video.isLatest ? "LATEST" : null}
              >
                <CardTitle>{video.title}</CardTitle>
                <CardMeta>
                  {formatDate(video.publishedAt)}
                  {` · ${formatViews(video.views)}`}
                </CardMeta>
              </MediaCard>
            </Col>
          ))}
        </Row>
        <MoreLink href={YOUTUBE_URL}>YouTube channel</MoreLink>
      </div>
    </div>
  );
}
