import SanityImage from "@/components/general/sanity-image";
import Link from "next/link";
import { IoArrowForward } from "react-icons/io5";
import { CardByline } from "@/components/editorial/byline";
import { CardLabel, CardRows, ImagePlaceholder } from "@/components/editorial/cards";
import SectionBanner, {
  BannerButton,
  SubNav,
  type SubNavItem,
} from "@/components/editorial/section-banner";
import { sectionLabelText } from "@/components/editorial/section-label";
import IdeaSubmission from "@/components/general/idea-submission";
import LoadMore from "@/components/general/load-more";
import { MostRead } from "@/components/home/rail";
import { LeadStory } from "@/components/home/stories";
import { SIZES } from "@/lib/image-sizes";
import { postUrl } from "@/lib/posts";
import { urlFor } from "@/lib/sanity.client";
import type { PostType } from "@/lib/types";
import { cn } from "@/lib/utils";

/** The first topic tag on a post, for the caps label in News and Blogs lists. */
export const topicOf = (post: PostType) => post.categories?.[0]?.title;

/**
 * A listing row: label, headline, byline and standfirst with a 3:2
 * thumbnail. Below 768px it stacks with the photo on top at full width.
 */
export const FeedItem = ({
  post,
  label,
  showSection = false,
  thumb = "right",
  standfirst = true,
}: {
  post: PostType;
  /** Caps label above the headline. */
  label?: React.ReactNode;
  /** Shorthand for labelling the row with its section or opinion type. */
  showSection?: boolean;
  thumb?: "left" | "right" | "none";
  standfirst?: boolean;
}) => {
  const caption = label ?? (showSection ? sectionLabelText(post) : null);
  const hasThumb = thumb !== "none";

  return (
    <article
      className={cn(
        "flex flex-col gap-4 py-6 border-b border-border last:border-b-0",
        hasThumb && "md:flex-row md:gap-6",
        thumb === "right" && "md:flex-row-reverse",
      )}
    >
      {hasThumb && (
        <Link
          href={postUrl(post)}
          tabIndex={-1}
          aria-hidden
          className="relative w-full md:w-72 shrink-0 aspect-[3/2] overflow-hidden bg-muted"
        >
          {post.mainImage?.asset ? (
            <SanityImage
              src={urlFor(post.mainImage).width(576).height(384).fit("crop").auto("format").url()}
              alt={post.mainImage.alt || post.title}
              fill
              sizes={SIZES.thumb}
              className="object-cover"
            />
          ) : (
            <ImagePlaceholder />
          )}
        </Link>
      )}
      <div className="flex-1 flex flex-col gap-2 min-w-0">
        {caption && <CardLabel>{caption}</CardLabel>}
        <h3 className="font-miller font-semibold text-lg lg:text-xl leading-snug">
          <Link href={postUrl(post)} className="hover:text-gold transition-colors">
            {post.title}
          </Link>
        </h3>
        <CardByline post={post} />
        {standfirst && post.description && (
          <p className="standfirst text-muted-foreground line-clamp-3">
            {post.description}
          </p>
        )}
      </div>
    </article>
  );
};

/** SEE ALL at the foot of a section page. */
export const SeeAll = ({ href, label = "See All" }: { href: string; label?: string }) => (
  <div className="flex justify-center mt-10">
    <Link
      href={href}
      className="border border-foreground px-8 py-2.5 text-xs font-bold uppercase tracking-[0.2em] hover:bg-foreground hover:text-background transition-colors"
    >
      {label}
    </Link>
  </div>
);

export const Empty = ({ children = "Nothing published here yet." }: { children?: React.ReactNode }) => (
  <p className="text-muted-foreground py-8">{children}</p>
);

/** One lead at 3:2, then everything else in three-across cards. */
export const LeadAndCards = ({
  posts,
  render,
  empty,
}: {
  posts: PostType[];
  render?: (post: PostType) => React.ReactNode;
  empty?: string;
}) => {
  const [lead, ...rest] = posts;
  if (!lead) return <Empty>{empty}</Empty>;

  return (
    <div className="flex flex-col gap-10">
      <LeadStory post={lead} priority />
      {rest.length > 0 && (
        <div className="border-t border-border pt-8">
          <CardRows posts={rest} render={render} />
        </div>
      )}
    </div>
  );
};

/** A flat list with LOAD MORE, as on tag and opinion type pages. */
export const LoadMoreList = ({
  posts,
  label,
  empty,
}: {
  posts: PostType[];
  label?: (post: PostType) => React.ReactNode;
  empty?: React.ReactNode;
}) =>
  posts.length === 0 ? (
    <Empty>{empty}</Empty>
  ) : (
    <LoadMore className="border-t border-border">
      {posts.map((post) => (
        <FeedItem
          key={post._id}
          post={post}
          thumb="left"
          label={label ? label(post) : sectionLabelText(post)}
        />
      ))}
    </LoadMore>
  );

/**
 * A tag page: heading, then the list in the main column with Most Read
 * Articles in the rail from the heading down. On phones the rail follows
 * the whole list, never sitting between two articles.
 */
export const TagListPage = ({
  eyebrow,
  title,
  intro,
  subNav,
  posts,
  mostRead,
  label,
  empty,
}: {
  eyebrow?: string;
  title: string;
  intro?: React.ReactNode;
  subNav?: SubNavItem[];
  posts: PostType[];
  mostRead: PostType[];
  label?: (post: PostType) => React.ReactNode;
  empty?: React.ReactNode;
}) => (
  <main className="w-full mb-12">
    {subNav && subNav.length > 0 && <SubNav items={subNav} />}
    <div className="max-w-7xl mx-auto px-6 mt-8 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_20rem] gap-10">
      <div className="min-w-0">
        <div className="mb-2">
          {eyebrow && (
            <p className="text-muted-foreground uppercase tracking-widest text-xs font-semibold mb-2">
              {eyebrow}
            </p>
          )}
          <h1 className="font-miller text-3xl md:text-4xl lg:text-5xl font-medium">{title}</h1>
          {intro && <div className="mt-3 text-muted-foreground max-w-2xl">{intro}</div>}
        </div>
        <LoadMoreList posts={posts} label={label} empty={empty} />
      </div>
      <aside className="lg:border-l lg:pl-6">
        <MostRead posts={mostRead} />
      </aside>
    </div>
  </main>
);

/** Banner action that opens the pitch form. */
export const PitchButton = ({ label }: { label: string }) => (
  <IdeaSubmission
    trigger={
      <BannerButton className="group">
        {label}
        <IoArrowForward className="group-hover:translate-x-1 transition-transform -rotate-45" />
      </BannerButton>
    }
  />
);

/**
 * The shared section landing layout: sub-navigation, banner, then the
 * feed in the main column with an optional rail. On phones the rail
 * follows the feed.
 */
const SectionPage = ({
  title,
  subNav,
  action,
  intro,
  rail,
  grid = "rail",
  children,
}: {
  title: string;
  subNav?: SubNavItem[];
  action?: React.ReactNode;
  intro?: React.ReactNode;
  rail?: React.ReactNode;
  /**
   * "rail": main column and a 20rem rail. "tenths": a ten-column grid,
   * main across seven and a sticky rail across three (Arts).
   */
  grid?: "rail" | "tenths";
  children: React.ReactNode;
}) => (
  <main className="w-full mb-12">
    {subNav && subNav.length > 0 && <SubNav items={subNav} />}
    <SectionBanner title={title} action={action} />
    <div className="px-6 max-w-7xl mx-auto">
      {intro && <div className="mb-8 max-w-2xl text-muted-foreground">{intro}</div>}
      {rail && grid === "tenths" ? (
        <div className="grid grid-cols-1 lg:grid-cols-10 gap-10 lg:gap-4">
          <div className="min-w-0 lg:col-span-7">{children}</div>
          <aside className="lg:col-span-3 lg:pl-4">
            <div className="flex flex-col gap-10 lg:sticky lg:top-36">{rail}</div>
          </aside>
        </div>
      ) : rail ? (
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_20rem] gap-10">
          <div className="min-w-0">{children}</div>
          <aside className="flex flex-col gap-10 lg:border-l lg:pl-6">{rail}</aside>
        </div>
      ) : (
        <div className="max-w-5xl">{children}</div>
      )}
    </div>
  </main>
);

export default SectionPage;
