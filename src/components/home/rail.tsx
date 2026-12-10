import Link from "next/link";
import { CardByline } from "@/components/editorial/byline";
import { CardImage } from "@/components/editorial/cards";
import SectionHeading from "@/components/editorial/section-heading";
import { SIZES } from "@/lib/image-sizes";
import { postUrl } from "@/lib/posts";
import type { PostType } from "@/lib/types";
import { cn } from "@/lib/utils";
import { LeadStory, RailItem } from "./stories";

/**
 * A rail module led by one photographed story, the rest listed beneath:
 * OPINIONS. Reads the same on phones: lead photo, then headlines.
 */
export const RailModule = ({
  title,
  href,
  posts,
  limit = 5,
  className,
}: {
  title: string;
  href: string;
  posts: PostType[];
  limit?: number;
  className?: string;
}) => {
  const [lead, ...rest] = posts.slice(0, limit);
  if (!lead) return null;

  return (
    <section className={cn("w-full", className)}>
      <SectionHeading title={title} href={href} />
      <LeadStory post={lead} headlineClassName="text-xl" standfirst={false} sizes={SIZES.rail} />
      <div className="mt-2 border-t border-border">
        {rest.map((post) => (
          <RailItem key={post._id} post={post} />
        ))}
      </div>
    </section>
  );
};

/**
 * BLOG. In the desktop rail it looks like OPINIONS: the first post with
 * its photo, the rest as headlines. On phones it is the exception to the
 * one-photo rule: every post keeps its photo and standfirst, stacked.
 */
export const BlogModule = ({
  href,
  posts,
  limit = 4,
}: {
  href: string;
  posts: PostType[];
  limit?: number;
}) => {
  const shown = posts.slice(0, limit);
  if (shown.length === 0) return null;

  return (
    <section className="w-full">
      <SectionHeading title="Blog" href={href} />
      <div className="flex flex-col gap-8 lg:gap-0">
        {shown.map((post, i) => (
          <article
            key={post._id}
            className={cn(
              "flex flex-col gap-2.5",
              i > 0 && "lg:gap-1.5 lg:py-3 lg:border-b lg:border-border lg:last:border-b-0",
              i === 0 && "lg:pb-3 lg:border-b lg:border-border",
            )}
          >
            <CardImage
              post={post}
              sizes={SIZES.rail}
              className={cn("mb-1", i > 0 && "lg:hidden")}
            />
            <h3
              className={cn(
                "font-miller font-semibold leading-snug text-lg",
                i === 0 ? "lg:text-xl" : "lg:font-medium",
              )}
            >
              <Link href={postUrl(post)} className="hover:text-gold transition-colors">
                {post.title}
              </Link>
            </h3>
            <CardByline post={post} />
            {post.description && (
              <p className="standfirst text-muted-foreground line-clamp-3 lg:hidden">
                {post.description}
              </p>
            )}
          </article>
        ))}
      </div>
    </section>
  );
};

/**
 * MOST READ ARTICLES: centred heading ruled above and below, the first
 * story's photo, then five numbered headlines. Headlines only: no byline,
 * date or standfirst. Hidden when the counter is unavailable or empty.
 */
export const MostRead = ({
  title = "Most Read Articles",
  posts,
  cards = false,
  className,
}: {
  title?: string;
  posts: PostType[];
  /** Every entry as a photo card (the Arts page rail). */
  cards?: boolean;
  className?: string;
}) => {
  const shown = posts.slice(0, 5);
  if (shown.length === 0) return null;

  if (cards) {
    return (
      <section className={cn("w-full", className)}>
        <SectionHeading title={title} ruled />
        <ol className="flex flex-col gap-6">
          {shown.map((post, i) => (
            <li key={post._id} className="flex flex-col gap-2">
              <CardImage post={post} sizes={SIZES.rail} />
              <div className="flex items-start gap-3">
                <span className="font-miller text-3xl leading-none text-gold shrink-0">{i + 1}</span>
                <Link
                  href={postUrl(post)}
                  className="font-miller font-medium text-base lg:text-lg leading-snug hover:text-gold transition-colors"
                >
                  {post.title}
                </Link>
              </div>
            </li>
          ))}
        </ol>
      </section>
    );
  }

  return (
    <section className={cn("w-full", className)}>
      <SectionHeading title={title} ruled />
      <CardImage post={shown[0]} sizes={SIZES.rail} className="mb-2" />
      <ol className="flex flex-col">
        {shown.map((post, i) => (
          <li
            key={post._id}
            className="flex items-start gap-4 py-3 border-b border-border last:border-b-0"
          >
            <span className="font-miller text-4xl leading-none text-gold w-7 shrink-0 text-center">
              {i + 1}
            </span>
            <Link
              href={postUrl(post)}
              className="font-miller font-medium text-base lg:text-lg leading-snug hover:text-gold transition-colors"
            >
              {post.title}
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
};
