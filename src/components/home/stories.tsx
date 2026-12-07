import SanityImage from "@/components/general/sanity-image";
import Link from "next/link";
import { CardByline } from "@/components/editorial/byline";
import { postUrl } from "@/lib/posts";
import { urlFor } from "@/lib/sanity.client";
import type { PostType } from "@/lib/types";
import { cn } from "@/lib/utils";

const StoryImage = ({
  post,
  width,
  height,
  priority,
  className,
}: {
  post: PostType;
  width: number;
  height: number;
  priority?: boolean;
  className?: string;
}) => (
  <Link href={postUrl(post)} className={cn("block overflow-hidden bg-muted", className)}>
    {post.mainImage?.asset ? (
      <SanityImage
        src={urlFor(post.mainImage).width(width).height(height).fit("crop").auto("format").url()}
        alt={post.mainImage.alt || post.title}
        width={width}
        height={height}
        priority={priority}
        className="w-full h-auto object-cover hover:scale-[1.02] transition-transform duration-300"
      />
    ) : (
      <div
        className="w-full bg-linear-to-br from-gold/20 to-gold/5 flex items-center justify-center"
        style={{ aspectRatio: `${width} / ${height}` }}
      >
        <span className="text-gold/40 text-5xl font-miller">T</span>
      </div>
    )}
  </Link>
);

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

/** The one photograph that establishes a block's lead story. */
export const LeadStory = ({
  post,
  priority,
  standfirst = true,
  headlineClassName = "text-2xl sm:text-3xl lg:text-4xl",
}: {
  post: PostType;
  priority?: boolean;
  standfirst?: boolean;
  headlineClassName?: string;
}) => (
  <article className="flex flex-col gap-3">
    <StoryImage post={post} width={1200} height={800} priority={priority} />
    <Headline post={post} className={cn("mt-1", headlineClassName)} />
    <CardByline post={post} />
    {standfirst && post.description && (
      <p className="text-muted-foreground leading-relaxed">{post.description}</p>
    )}
  </article>
);

/**
 * A secondary story: headline, byline and date, no photograph. The
 * standfirst shows on desktop only.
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
      <p className="hidden lg:block text-sm text-muted-foreground leading-relaxed line-clamp-3">
        {post.description}
      </p>
    )}
  </article>
);

/** A smaller photo-led item, shown with its picture from tablet width up. */
export const PhotoStory = ({ post }: { post: PostType }) => (
  <article className="flex flex-col gap-2">
    <StoryImage post={post} width={600} height={400} className="hidden md:block mb-1" />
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
