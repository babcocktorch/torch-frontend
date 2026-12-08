import { PAGES } from "@/lib/constants";
import { getAllPublicPosts } from "@/lib/requests";
import TopStoriesContent from "@/components/top-stories/home";
import { pageMetadata } from "@/lib/metadata";

export const dynamic = "force-dynamic";

export const metadata = pageMetadata({
  title: "Top Stories",
  description:
    "Every story published on The Babcock Torch, Babcock University's student-run newspaper.",
  path: PAGES.top_stories,
});

const TopStoriesPage = async () => {
  const posts = (await getAllPublicPosts()).filter(
    (post) => post.section !== "sponsored",
  );

  return <TopStoriesContent posts={posts} />;
};

export default TopStoriesPage;
