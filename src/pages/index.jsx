import BuyMeACoffee from "@/Components/buyMeACoffee";
import {
  getAllLongVideos,
  pickVideosToShow,
  getProfile,
  getEngagements,
  getAllBlogs,
  pickBlogsToShow,
  isPastTalk,
  getPastCommunities,
  getToday,
} from "@/Lib";
import {
  About,
  Speaking,
  BlogsAndVideos,
  Projects,
  Certificates,
} from "@/Sections";

const CONTENT_REFRESH_SECONDS = 3600;

export const getStaticProps = async () => {
  const [allVideos, { nameArt, tagline, bio, certificates }, engagements, allBlogs] =
    await Promise.all([
      getAllLongVideos(),
      getProfile(),
      getEngagements(),
      getAllBlogs(),
    ]);
  return {
    props: {
      videos: pickVideosToShow(allVideos),
      videoCount: allVideos.length,
      nameArt,
      tagline,
      bio,
      certificates,
      engagements,
      today: getToday(),
      blogs: pickBlogsToShow(allBlogs),
      blogCount: allBlogs.length,
    },
    revalidate: CONTENT_REFRESH_SECONDS,
  };
};

export default function Home({
  videos,
  videoCount,
  nameArt,
  tagline,
  bio,
  certificates,
  engagements,
  today,
  blogs,
  blogCount,
}) {
  const communities = getPastCommunities(engagements);
  const stats = [
    { value: engagements.filter(isPastTalk).length, label: "Talks given" },
    { value: blogCount, label: "Blogs" },
    { value: videoCount, label: "Videos" },
    { value: certificates.length, label: "Certifications" },
  ];

  return (
    <>
      <About nameArt={nameArt} tagline={tagline} bio={bio} stats={stats} />
      <Speaking engagements={engagements} communities={communities} today={today} />
      <BlogsAndVideos blogs={blogs} videos={videos} />
      <Projects />
      <Certificates certificates={certificates} />
      <footer
        className="flex items-center flex-wrap"
        style={{ gap: "1em", padding: "2em 0", borderTop: "1px solid #d6dbe3" }}
      >
        <p style={{ margin: 0 }}>&copy; Developed with 🖤 by Dev!</p>
        <BuyMeACoffee />
      </footer>
    </>
  );
}
