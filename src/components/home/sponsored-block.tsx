import Link from "next/link";
import { CardGrid, CardImage } from "@/components/editorial/cards";
import SectionHeading from "@/components/editorial/section-heading";
import { postUrl } from "@/lib/posts";
import type { PostType } from "@/lib/types";

/**
 * Two lines above the headline: what it is ("Sponsored", in the ordinary
 * colour) and whose it is (the sponsor, accented). Only the second is gold.
 */
export const SponsoredCard = ({ post }: { post: PostType }) => (
  <article className="flex flex-col gap-2">
    <CardImage post={post} className="mb-1" />
    <p className="text-[10px] font-semibold uppercase tracking-[0.2em]">Sponsored</p>
    {post.sponsor && (
      <p className="-mt-1 text-xs font-bold uppercase tracking-[0.14em] text-gold">
        {post.sponsor}
      </p>
    )}
    <h3 className="font-miller font-semibold text-lg leading-snug">
      <Link href={postUrl(post)} className="hover:text-gold transition-colors">
        {post.title}
      </Link>
    </h3>
    {post.description && (
      <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
        {post.description}
      </p>
    )}
  </article>
);

/** SPONSORED CONTENT: the six newest sponsored posts, never a list. */
const SponsoredBlock = ({ posts }: { posts: PostType[] }) => {
  const shown = posts.slice(0, 6);
  if (shown.length === 0) return null;

  return (
    <section className="w-full">
      <SectionHeading title="Sponsored Content" />
      <div className="flex flex-col gap-8">
        <CardGrid posts={shown.slice(0, 3)} render={(post) => <SponsoredCard post={post} />} />
        <CardGrid posts={shown.slice(3)} render={(post) => <SponsoredCard post={post} />} />
      </div>
    </section>
  );
};

export default SponsoredBlock;
