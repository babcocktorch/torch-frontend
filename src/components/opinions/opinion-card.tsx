import SanityImage from "@/components/general/sanity-image";
import Link from "next/link";
import { CardByline } from "@/components/editorial/byline";
import { Card, CardLabel, CardRows, ImagePlaceholder } from "@/components/editorial/cards";
import SectionHeading from "@/components/editorial/section-heading";
import { OPINION_TYPE_LABELS, opinionTypeOf, postUrl } from "@/lib/posts";
import { urlFor } from "@/lib/sanity.client";
import type { PostType } from "@/lib/types";

/** The opinion type, plural, in caps: EDITORIALS, OP EDS, LETTERS. */
export const TypeLabel = ({
  post,
  className,
}: {
  post: PostType;
  className?: string;
}) => <CardLabel className={className}>{OPINION_TYPE_LABELS[opinionTypeOf(post)]}</CardLabel>;

/** On the Opinions section page each card is labelled by its type. */
export const OpinionCard = ({ post }: { post: PostType }) => (
  <Card post={post} label={<TypeLabel post={post} />} />
);

export const OpinionGrid = ({ posts }: { posts: PostType[] }) => (
  <CardRows posts={posts} render={(post) => <OpinionCard post={post} />} />
);

/** A per-type block: name and VIEW ALL over a three-across grid. */
export const OpinionTypeBlock = ({
  title,
  href,
  posts,
}: {
  title: string;
  href: string;
  posts: PostType[];
}) => {
  if (posts.length === 0) return null;
  return (
    <section>
      <SectionHeading title={title} href={href} />
      <OpinionGrid posts={posts.slice(0, 3)} />
    </section>
  );
};

/**
 * The featured opinion: its photograph with the type, headline, byline,
 * date and standfirst stacked over the lower-left corner.
 */
export const FeaturedOpinion = ({ post }: { post: PostType }) => (
  <article>
    <div className="flex items-center gap-2.5 mb-3">
      <span className="w-1 h-4 bg-gold" />
      <span className="text-gold text-[10px] sm:text-xs font-semibold uppercase tracking-widest">
        Featured Opinion
      </span>
    </div>
    <div className="relative w-full aspect-4/5 sm:aspect-16/10 overflow-hidden bg-black">
      <Link href={postUrl(post)} className="absolute inset-0" aria-label={post.title}>
        {post.mainImage?.asset ? (
          <SanityImage
            src={urlFor(post.mainImage).width(1400).height(875).fit("crop").auto("format").url()}
            alt={post.mainImage.alt || post.title}
            fill
            priority
            sizes="(min-width: 1024px) 66vw, 100vw"
            className="object-cover"
          />
        ) : (
          <ImagePlaceholder />
        )}
      </Link>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-linear-to-t from-black/95 via-black/80 to-transparent pt-40 pb-5 px-5 sm:px-7 flex flex-col gap-2">
        <TypeLabel post={post} className="text-gold" />
        <h2 className="font-miller text-xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight">
          <Link href={postUrl(post)} className="pointer-events-auto hover:underline underline-offset-4">
            {post.title}
          </Link>
        </h2>
        <CardByline post={post} className="text-white/80 pointer-events-auto" />
        {post.description && (
          <p className="text-white/85 text-sm sm:text-base leading-relaxed line-clamp-3">
            {post.description}
          </p>
        )}
      </div>
    </div>
  </article>
);
