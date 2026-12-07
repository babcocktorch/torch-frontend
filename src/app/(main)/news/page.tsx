import SectionPage, { SectionFeed } from "@/components/editorial/section-page";
import TipCard from "@/components/editorial/tip-card";
import { PAGES } from "@/lib/constants";
import { pageMetadata } from "@/lib/metadata";
import { getSectionPosts } from "@/lib/requests";

export const dynamic = "force-dynamic";

export const metadata = pageMetadata({
  title: "News",
  description: "Reported campus and institutional news from The Babcock Torch.",
  path: PAGES.news,
});

const NewsPage = async () => {
  const posts = await getSectionPosts("news");
  return (
    <SectionPage title="News" rail={<TipCard />}>
      <SectionFeed posts={posts} />
    </SectionPage>
  );
};

export default NewsPage;
