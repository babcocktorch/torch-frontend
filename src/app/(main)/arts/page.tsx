import { redirect } from "next/navigation";
import { CardGrid } from "@/components/editorial/cards";
import SectionHeading from "@/components/editorial/section-heading";
import SectionPage, {
  Empty,
  FeedItem,
  PitchButton,
  SeeAll,
} from "@/components/editorial/section-page";
import { MostRead } from "@/components/home/rail";
import { LeadStory } from "@/components/home/stories";
import { PAGES } from "@/lib/constants";
import { pageMetadata } from "@/lib/metadata";
import { getArtsBlockTags, getMostRead, getSectionPosts, getTagSlugs } from "@/lib/requests";
import type { PostType } from "@/lib/types";

export const dynamic = "force-dynamic";

export const metadata = pageMetadata({
  title: "Arts",
  description: "Theatre, music and culture at Babcock: reviews, previews and season round-ups.",
  path: PAGES.arts,
});

/** Disciplines are tags; the sub-navigation goes to their tag pages. */
const DISCIPLINES = [
  { slug: "theatre", label: "Theatre" },
  { slug: "music", label: "Music" },
  { slug: "culture", label: "Culture" },
];

const LIST_SIZE = 8;

const hasTag = (post: PostType, slug: string) =>
  post.categories?.some((c) => c.slug === slug) ?? false;

/**
 * The Arts page on a ten-column grid: main across seven, a sticky rail of
 * Most Read cards across three. In the main column: the lead at full
 * width, a block of three for each tag ticked "Block on the Arts page"
 * (two at most), a list with thumbnails on the left, then SEE ALL. Every
 * photograph is 3:2.
 */
const ArtsPage = async ({
  searchParams,
}: {
  searchParams: Promise<{ tag?: string }>;
}) => {
  // The old ?tag= filter now lives on the tag pages.
  const { tag } = await searchParams;
  if (tag && DISCIPLINES.some((d) => d.slug === tag)) redirect(PAGES.tag(tag));

  const [posts, blockTags, mostRead, tagSlugs] = await Promise.all([
    getSectionPosts("arts"),
    getArtsBlockTags(),
    getMostRead(),
    getTagSlugs(),
  ]);

  const [lead, ...rest] = posts;
  const shown = new Set<string>();
  const take = (pool: PostType[], n: number) => {
    const picked = pool.filter((p) => !shown.has(p._id)).slice(0, n);
    picked.forEach((p) => shown.add(p._id));
    return picked;
  };

  const blocks = blockTags.slice(0, 2).map((t) => ({
    ...t,
    posts: take(rest.filter((p) => hasTag(p, t.slug)), 3),
  }));
  const list = take(rest, LIST_SIZE);

  return (
    <SectionPage
      title="Arts"
      action={<PitchButton label="Pitch a Review" />}
      subNav={DISCIPLINES.map((d) => ({ label: d.label, href: PAGES.tag(d.slug) }))}
      rail={<MostRead posts={mostRead} cards />}
      grid="tenths"
    >
      {!lead ? (
        <Empty />
      ) : (
        <div className="flex flex-col gap-10">
          <LeadStory post={lead} priority />
          {blocks.map(
            (block) =>
              block.posts.length > 0 && (
                <section key={block.slug}>
                  <SectionHeading title={block.title} href={PAGES.tag(block.slug)} />
                  <CardGrid posts={block.posts} />
                </section>
              ),
          )}
          {list.length > 0 && (
            <div className="border-t border-border">
              {list.map((post) => (
                <FeedItem key={post._id} post={post} thumb="left" />
              ))}
            </div>
          )}
          {/* The full archive is the "arts" tag page, once that tag exists. */}
          {posts.length > 1 && tagSlugs.includes("arts") && <SeeAll href={PAGES.tag("arts")} />}
        </div>
      )}
    </SectionPage>
  );
};

export default ArtsPage;
