import Link from "next/link";
import SanityImage from "@/components/general/sanity-image";
import { SIZES } from "@/lib/image-sizes";
import { postUrl } from "@/lib/posts";
import { urlFor } from "@/lib/sanity.client";
import type { PostType } from "@/lib/types";
import { cn } from "@/lib/utils";
import { CardByline } from "./byline";

/** Letter tile for posts without a photograph, in the same 3:2 box. */
export const ImagePlaceholder = () => (
  <div className="absolute inset-0 bg-linear-to-br from-gold/20 to-gold/5 flex items-center justify-center">
    <span className="text-gold/40 text-5xl font-miller">T</span>
  </div>
);

/**
 * Every card and lead photograph: a fixed 3:2 box, the image cropped to
 * cover it. The box never takes its size from the image.
 */
export const CardImage = ({
  post,
  sizes = SIZES.card,
  priority,
  className,
}: {
  post: PostType;
  sizes?: string;
  priority?: boolean;
  className?: string;
}) => (
  <Link
    href={postUrl(post)}
    className={cn("relative block w-full aspect-[3/2] overflow-hidden bg-muted", className)}
    tabIndex={-1}
    aria-hidden
  >
    {post.mainImage?.asset ? (
      <SanityImage
        src={urlFor(post.mainImage).width(1200).height(800).fit("crop").auto("format").url()}
        alt={post.mainImage.alt || post.title}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover hover:scale-[1.02] transition-transform duration-300"
      />
    ) : (
      <ImagePlaceholder />
    )}
  </Link>
);

/** Small caps label above a card headline. */
export const CardLabel = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <p
    className={cn(
      "text-[11px] font-semibold uppercase tracking-[0.18em] text-gold",
      className,
    )}
  >
    {children}
  </p>
);

/** Photo, optional label, headline, byline and date, then the standfirst. */
export const Card = ({
  post,
  label,
  standfirst = true,
  sizes,
}: {
  post: PostType;
  label?: React.ReactNode;
  standfirst?: boolean;
  sizes?: string;
}) => (
  <article className="flex flex-col gap-2.5">
    <CardImage post={post} sizes={sizes} className="mb-1" />
    {label}
    <h3 className="font-miller font-semibold text-lg lg:text-xl leading-snug">
      <Link href={postUrl(post)} className="hover:text-gold transition-colors">
        {post.title}
      </Link>
    </h3>
    <CardByline post={post} />
    {standfirst && post.description && (
      <p className="text-sm text-muted-foreground leading-relaxed line-clamp-4">
        {post.description}
      </p>
    )}
  </article>
);

/**
 * Three equal columns with thin rules between them. Every cell has the
 * same padding, so every card image in a grid is the same size.
 */
export const CardGrid = ({
  posts,
  render = (post) => <Card post={post} />,
  className,
}: {
  posts: PostType[];
  render?: (post: PostType) => React.ReactNode;
  className?: string;
}) => {
  if (posts.length === 0) return null;
  return (
    <div
      className={cn(
        "grid grid-cols-1 md:grid-cols-3 md:-mx-5 divide-y md:divide-y-0 md:divide-x divide-border",
        className,
      )}
    >
      {posts.map((post) => (
        <div key={post._id} className="min-w-0 py-5 first:pt-0 last:pb-0 md:py-0 md:px-5">
          {render(post)}
        </div>
      ))}
    </div>
  );
};

/** Rows of three, each row its own grid so the rules line up per row. */
export const CardRows = ({
  posts,
  render,
}: {
  posts: PostType[];
  render?: (post: PostType) => React.ReactNode;
}) => (
  <div className="flex flex-col gap-10">
    {Array.from({ length: Math.ceil(posts.length / 3) }, (_, i) => (
      <CardGrid key={i} posts={posts.slice(i * 3, i * 3 + 3)} render={render} />
    ))}
  </div>
);
