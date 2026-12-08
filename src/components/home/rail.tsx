import Link from "next/link";
import SectionHeading from "@/components/editorial/section-heading";
import { SIZES } from "@/lib/image-sizes";
import { postUrl } from "@/lib/posts";
import type { PostType } from "@/lib/types";
import { cn } from "@/lib/utils";
import { LeadStory, RailItem } from "./stories";

/**
 * A rail module led by one photographed story, the rest listed beneath:
 * used for OPINIONS and the blog module.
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
 * MOST READ ARTICLES: five numbered headlines, site-wide, no photographs
 * and no VIEW ALL, under a centred heading. Hidden when the counter is
 * unavailable or empty.
 */
export const MostRead = ({
  title = "Most Read Articles",
  posts,
  className,
}: {
  title?: string;
  posts: PostType[];
  className?: string;
}) => {
  if (posts.length === 0) return null;

  return (
    <section className={cn("w-full", className)}>
      <SectionHeading title={title} />
      <ol className="flex flex-col">
        {posts.slice(0, 5).map((post, i) => (
          <li
            key={post._id}
            className="flex gap-4 py-3 border-b border-border last:border-b-0"
          >
            <span className="font-miller text-3xl leading-none text-gold w-6 shrink-0">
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
