import { CardByline } from "@/components/editorial/byline";
import { CardImage } from "@/components/editorial/cards";
import SectionHeading from "@/components/editorial/section-heading";
import Link from "next/link";
import { PAGES } from "@/lib/constants";
import { SIZES } from "@/lib/image-sizes";
import { postUrl } from "@/lib/posts";
import type { PostType } from "@/lib/types";
import { LeadStory, PhotoStory, StoryItem } from "./stories";

/*
 * Every block follows one rule on phones: the block's lead keeps its photo
 * and standfirst, every other story in it is headline, byline and time,
 * in desktop reading order. The rule lives in the components (StoryItem
 * hides its standfirst, PhotoStory its photo, below md), so there is one
 * set of markup and no separate mobile layout to drift.
 */

/** Stories in the opening block: lead, the story under it, a row of three. */
export const LEAD_BLOCK_SIZE = 5;
/** Stories in a news block: lead, photo story, two beside it, a row of three. */
export const NEWS_BLOCK_SIZE = 7;

const RowOfThree = ({ posts }: { posts: PostType[] }) =>
  posts.length === 0 ? null : (
    <div className="grid grid-cols-1 md:grid-cols-3 md:-mx-5 border-t border-border md:pt-5 divide-y md:divide-y-0 md:divide-x divide-border">
      {posts.map((post) => (
        <StoryItem
          key={post._id}
          post={post}
          standfirst={false}
          className="min-w-0 py-4 md:py-0 md:px-5"
        />
      ))}
    </div>
  );

/**
 * The opening block, unlabelled. Left: the lead's headline, byline and
 * standfirst, then a second story under it. Right: the lead's photograph.
 * Beneath, three headlines across with no photographs.
 */
export const LeadBlock = ({ posts }: { posts: PostType[] }) => {
  const [lead, second, ...rest] = posts;
  if (!lead) return null;

  return (
    <section aria-label="Top news" className="flex flex-col gap-5">
      <div className="grid grid-cols-1 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-4 md:gap-6">
        <CardImage post={lead} priority sizes={SIZES.homeLead} className="md:order-2" />
        <div className="flex flex-col md:order-1 divide-y divide-border">
          <div className="flex flex-col gap-3 pb-5">
            <h3 className="font-miller font-semibold leading-snug text-2xl sm:text-3xl lg:text-4xl">
              <Link href={postUrl(lead)} className="hover:text-gold transition-colors">
                {lead.title}
              </Link>
            </h3>
            <CardByline post={lead} />
            {lead.description && (
              <p className="standfirst text-muted-foreground line-clamp-3 md:line-clamp-none">{lead.description}</p>
            )}
          </div>
          {second && <StoryItem post={second} className="py-5" />}
        </div>
      </div>
      <RowOfThree posts={rest.slice(0, 3)} />
    </section>
  );
};

/**
 * MORE NEWS and the blocks after it. The wide sub-column holds the lead
 * with its photo and standfirst; the narrow one (about 39%) a second
 * photographed story and two headlines; then three headlines across.
 */
export const NewsBlock = ({
  title,
  href,
  posts,
}: {
  title?: string;
  href?: string;
  posts: PostType[];
}) => {
  const [lead, photo, ...rest] = posts;
  if (!lead) return null;

  const beside = rest.slice(0, 2);
  const below = rest.slice(2, 5);

  return (
    <section className="w-full flex flex-col gap-5">
      {title ? (
        <SectionHeading title={title} href={href} className="mb-0" />
      ) : (
        <div className="border-t-2 border-foreground" />
      )}
      <div className="grid grid-cols-1 md:grid-cols-[minmax(0,61fr)_minmax(0,39fr)] gap-x-6">
        <div className="pb-4 md:pb-0">
          <LeadStory post={lead} headlineClassName="text-2xl sm:text-3xl" />
        </div>
        {photo && (
          <div className="flex flex-col divide-y divide-border border-t md:border-t-0 md:border-l border-border md:pl-6">
            <PhotoStory post={photo} className="py-4 md:pt-0" />
            {beside.map((post) => (
              <StoryItem key={post._id} post={post} standfirst={false} className="py-4" />
            ))}
          </div>
        )}
      </div>
      <RowOfThree posts={below} />
    </section>
  );
};

/**
 * One of the four Arts cards: 3:2 photo, headline, byline and date, a
 * short standfirst. Arts keeps every photo on phones; the cards stack.
 */
const QuarterCard = ({ post }: { post: PostType }) => (
  <article className="flex flex-col gap-2.5 min-w-0">
    <CardImage post={post} sizes={SIZES.quarter} className="mb-1" />
    <h3 className="font-miller font-semibold text-lg leading-snug">
      <Link href={postUrl(post)} className="hover:text-gold transition-colors">
        {post.title}
      </Link>
    </h3>
    <CardByline post={post} />
    {post.description && (
      <p className="standfirst text-muted-foreground line-clamp-2">{post.description}</p>
    )}
  </article>
);

/**
 * ARTS across the full page: four equal cards. Fewer than four keep their
 * width and leave the row short; minmax(0, 1fr) stops a long headline
 * widening its own column.
 */
export const ArtsRow = ({ posts }: { posts: PostType[] }) => {
  const shown = posts.slice(0, 4);
  if (shown.length === 0) return null;

  return (
    <section className="w-full">
      <SectionHeading title="Arts" href={PAGES.arts} />
      <div className="grid grid-cols-1 md:grid-cols-[repeat(4,minmax(0,1fr))] gap-x-4 gap-y-8">
        {shown.map((post) => (
          <QuarterCard key={post._id} post={post} />
        ))}
      </div>
    </section>
  );
};
