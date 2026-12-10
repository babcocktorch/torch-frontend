import Link from "next/link";
import { CardByline } from "@/components/editorial/byline";
import { CardImage } from "@/components/editorial/cards";
import { SIZES } from "@/lib/image-sizes";
import { postUrl } from "@/lib/posts";
import type { PostType } from "@/lib/types";
import { cn } from "@/lib/utils";

const Headline = ({
  post,
  className,
}: {
  post: PostType;
  className?: string;
}) => (
  <h3 className={cn("font-miller font-semibold leading-snug", className)}>
    <Link href={postUrl(post)} className="hover:text-gold transition-colors">
      {post.title}
    </Link>
  </h3>
);

/**
 * The one photograph that establishes a block's lead story. "side" puts
 * the headline, byline and standfirst in a left column with the photo to
 * their right (the homepage lead); "stacked" puts the photo on top.
 */
export const LeadStory = ({
  post,
  priority,
  standfirst = true,
  layout = "stacked",
  sizes = SIZES.lead,
  headlineClassName = "text-2xl sm:text-3xl lg:text-4xl",
}: {
  post: PostType;
  priority?: boolean;
  standfirst?: boolean;
  layout?: "stacked" | "side";
  sizes?: string;
  headlineClassName?: string;
}) => {
  const text = (
    <>
      <Headline post={post} className={headlineClassName} />
      <CardByline post={post} />
      {standfirst && post.description && (
        <p className="standfirst text-muted-foreground line-clamp-3 md:line-clamp-none">{post.description}</p>
      )}
    </>
  );

  if (layout === "side") {
    return (
      <article className="grid grid-cols-1 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-4 md:gap-6">
        <CardImage post={post} priority={priority} sizes={sizes} className="md:order-2" />
        <div className="flex flex-col gap-3 md:order-1">{text}</div>
      </article>
    );
  }

  return (
    <article className="flex flex-col gap-3">
      <CardImage post={post} priority={priority} sizes={sizes} className="mb-1" />
      {text}
    </article>
  );
};

/**
 * A secondary story: headline, byline and date, no photograph. The
 * standfirst, when asked for, shows from tablet width up: on phones only
 * a block's lead keeps its standfirst.
 */
export const StoryItem = ({
  post,
  standfirst = true,
  className,
}: {
  post: PostType;
  standfirst?: boolean;
  className?: string;
}) => (
  <article className={cn("flex flex-col gap-2", className)}>
    <Headline post={post} className="text-lg lg:text-xl" />
    <CardByline post={post} />
    {standfirst && post.description && (
      <p className="hidden md:block standfirst text-muted-foreground line-clamp-3">
        {post.description}
      </p>
    )}
  </article>
);

/**
 * A smaller photo-led item. On phones it sheds its photograph and reads
 * as an ordinary headline, since only a block's lead keeps one there.
 */
export const PhotoStory = ({
  post,
  sizes = SIZES.secondary,
  className,
}: {
  post: PostType;
  sizes?: string;
  className?: string;
}) => (
  <article className={cn("flex flex-col gap-2", className)}>
    <CardImage post={post} sizes={sizes} className="mb-1 hidden md:block" />
    <Headline post={post} className="text-lg" />
    <CardByline post={post} />
  </article>
);

/** Compact list entry for rails: headline over byline. */
export const RailItem = ({
  post,
  showDate = true,
}: {
  post: PostType;
  showDate?: boolean;
}) => (
  <article className="flex flex-col gap-1.5 py-3 border-b border-border last:border-b-0">
    <Headline post={post} className="text-base lg:text-lg font-medium" />
    <CardByline post={post} showDate={showDate} />
  </article>
);
