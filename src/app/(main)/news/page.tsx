import SectionPage, { Empty, FeedItem, SeeAll, topicOf } from "@/components/editorial/section-page";
import TipCard from "@/components/editorial/tip-card";
import { MostRead } from "@/components/home/rail";
import { PAGES } from "@/lib/constants";
import { pageMetadata } from "@/lib/metadata";
import { getMostRead, getSectionPosts } from "@/lib/requests";

export const dynamic = "force-dynamic";

export const metadata = pageMetadata({
  title: "News",
  description: "Reported campus and institutional news from The Babcock Torch.",
  path: PAGES.news,
});

const SHOWN = 20;

/**
 * A straight reverse-chronological list, each entry under its topic tag in
 * caps, then SEE ALL into the archive.
 */
const NewsPage = async () => {
  const [posts, mostRead] = await Promise.all([getSectionPosts("news"), getMostRead()]);

  return (
    <SectionPage
      title="News"
      rail={
        <>
          <MostRead posts={mostRead} />
          <TipCard />
        </>
      }
    >
      {posts.length === 0 ? (
        <Empty />
      ) : (
        <>
          <div className="border-t border-border">
            {posts.slice(0, SHOWN).map((post) => (
              <FeedItem key={post._id} post={post} label={topicOf(post)} />
            ))}
          </div>
          <SeeAll href={PAGES.archive} />
        </>
      )}
    </SectionPage>
  );
};

export default NewsPage;
