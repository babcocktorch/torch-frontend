import Link from "next/link";
import { CardImage } from "@/components/editorial/cards";
import SectionHeading from "@/components/editorial/section-heading";
import { postUrl } from "@/lib/posts";
import type { PostType } from "@/lib/types";

/**
 * A sponsored card: photo with SPONSORED across its foot, the producer in
 * accent small caps (the advertiser, or our own studio when we made it),
 * the headline and a short description.
 */
export const SponsoredCard = ({ post }: { post: PostType }) => (
  <article className="flex flex-col gap-2 min-w-0">
    <div className="relative mb-1">
      <CardImage post={post} />
      <p className="absolute inset-x-0 bottom-0 bg-black/70 text-white text-[10px] font-semibold uppercase tracking-[0.2em] px-2 py-1 pointer-events-none">
        Sponsored
      </p>
    </div>
    {post.sponsor && (
      <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-gold">
        {post.sponsor}
      </p>
    )}
    <h3 className="font-miller font-semibold text-base md:text-lg leading-snug">
      <Link href={postUrl(post)} className="hover:text-gold transition-colors">
        {post.title}
      </Link>
    </h3>
    {post.description && (
      <p className="standfirst text-muted-foreground line-clamp-3">{post.description}</p>
    )}
  </article>
);

/**
 * SPONSORED CONTENT: the six newest sponsored posts under a centred
 * heading. Two across on phones (three rows), three across on desktop.
 * Renders nothing until there is a public sponsored post.
 */
const SponsoredBlock = ({ posts }: { posts: PostType[] }) => {
  const shown = posts.slice(0, 6);
  if (shown.length === 0) return null;

  return (
    <section className="w-full">
      <SectionHeading title="Sponsored Content" />
      <div className="grid grid-cols-2 md:grid-cols-3 gap-x-4 md:gap-x-6 gap-y-8">
        {shown.map((post) => (
          <SponsoredCard key={post._id} post={post} />
        ))}
      </div>
    </section>
  );
};

export default SponsoredBlock;
