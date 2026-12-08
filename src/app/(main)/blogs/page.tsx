import SectionPage, {
  Empty,
  FeedItem,
  PitchButton,
  SeeAll,
  topicOf,
} from "@/components/editorial/section-page";
import { MostRead } from "@/components/home/rail";
import { PAGES } from "@/lib/constants";
import { pageMetadata } from "@/lib/metadata";
import { getMostRead, getSectionPosts } from "@/lib/requests";

export const dynamic = "force-dynamic";

export const metadata = pageMetadata({
  title: "Blogs",
  description: "First-person campus writing from The Babcock Torch.",
  path: PAGES.blogs,
});

const SHOWN = 20;

/** For now an ordinary flat list with topic labels. */
const BlogsPage = async () => {
  const [posts, mostRead] = await Promise.all([getSectionPosts("blogs"), getMostRead()]);

  return (
    <SectionPage
      title="Blogs"
      action={<PitchButton label="Write for Blogs" />}
      rail={<MostRead posts={mostRead} />}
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
          {posts.length > SHOWN && <SeeAll href={PAGES.tag("blogs")} />}
        </>
      )}
    </SectionPage>
  );
};

export default BlogsPage;
