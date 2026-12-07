import { FeedItem } from "@/components/editorial/section-page";
import { PAGES } from "@/lib/constants";
import { pageMetadata } from "@/lib/metadata";
import { getPostsByTag, getTag } from "@/lib/requests";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

const fallbackTitle = (slug: string) =>
  slug.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase());

export const generateMetadata = async ({ params }: Props) => {
  const { slug } = await params;
  const title = (await getTag(slug))?.title ?? fallbackTitle(slug);
  return pageMetadata({
    title,
    description: `Everything The Babcock Torch has published on ${title}.`,
    path: PAGES.tag(slug),
  });
};

/**
 * A tag groups coverage across sections. It is a real page listing
 * everything carrying the tag, never a navigation entry.
 */
const TagPage = async ({ params }: Props) => {
  const { slug } = await params;
  const [tag, posts] = await Promise.all([getTag(slug), getPostsByTag(slug)]);
  const title = tag?.title ?? fallbackTitle(slug);

  return (
    <main className="max-w-4xl mx-auto px-6 my-8 w-full min-h-screen">
      <div className="mb-8 border-b-2 border-foreground pb-4">
        <p className="text-muted-foreground uppercase tracking-widest text-xs font-semibold mb-2">
          Tag
        </p>
        <h1 className="font-miller text-3xl md:text-4xl lg:text-5xl font-medium">
          {title}
        </h1>
      </div>

      {posts.length === 0 ? (
        <p className="font-miller text-xl md:text-2xl text-center text-muted-foreground py-12">
          Nothing published under &ldquo;{title}&rdquo; yet.
        </p>
      ) : (
        <div>
          {posts.map((post) => (
            <FeedItem key={post._id} post={post} showSection />
          ))}
        </div>
      )}
    </main>
  );
};

export default TagPage;
