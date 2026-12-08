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
import { getArtsBlockTags, getMostRead, getSectionPosts } from "@/lib/requests";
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
 * Lead, a headless row of three continuing the lead group, a block of
 * three for each tag ticked in the studio, a list of eight with
 * thumbnails, then SEE ALL. Most Read runs alongside.
 */
const ArtsPage = async ({
  searchParams,
}: {
  searchParams: Promise<{ tag?: string }>;
}) => {
  // The old ?tag= filter now lives on the tag pages.
  const { tag } = await searchParams;
  if (tag && DISCIPLINES.some((d) => d.slug === tag)) redirect(PAGES.tag(tag));

  const [posts, blockTags, mostRead] = await Promise.all([
    getSectionPosts("arts"),
    getArtsBlockTags(),
    getMostRead(),
  ]);

  const [lead, ...rest] = posts;
  const shown = new Set<string>();
  const take = (pool: PostType[], n: number) => {
    const picked = pool.filter((p) => !shown.has(p._id)).slice(0, n);
    picked.forEach((p) => shown.add(p._id));
    return picked;
  };

  const row = take(rest, 3);
  const blocks = blockTags.map((t) => ({
    ...t,
    posts: take(rest.filter((p) => hasTag(p, t.slug)), 3),
  }));
  const list = take(rest, LIST_SIZE);

  return (
    <SectionPage
      title="Arts"
      action={<PitchButton label="Pitch a Review" />}
      subNav={DISCIPLINES.map((d) => ({ label: d.label, href: PAGES.tag(d.slug) }))}
      rail={<MostRead posts={mostRead} />}
    >
      {!lead ? (
        <Empty />
      ) : (
        <div className="flex flex-col gap-10">
          <LeadStory post={lead} priority />
          {row.length > 0 && (
            <div className="border-t border-border pt-8">
              <CardGrid posts={row} />
            </div>
          )}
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
          {posts.length > 1 && <SeeAll href={PAGES.tag("arts")} />}
        </div>
      )}
    </SectionPage>
  );
};

export default ArtsPage;
