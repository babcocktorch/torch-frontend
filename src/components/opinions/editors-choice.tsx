import SanityImage from "@/components/general/sanity-image";
import Link from "next/link";
import SectionHeading from "@/components/editorial/section-heading";
import { postUrl } from "@/lib/posts";
import { urlFor } from "@/lib/sanity.client";
import type { PostType } from "@/lib/types";

/**
 * Editors' Choice: five pieces ranked by the editors. A photograph at the
 * top, then the numbered list of headlines, no bylines or standfirsts.
 */
const EditorsChoice = ({ posts }: { posts: PostType[] }) => {
  if (posts.length === 0) return null;
  const top = posts[0];

  return (
    <section>
      <SectionHeading title="Editors' Choice" />
      {top.mainImage?.asset && (
        <Link href={postUrl(top)} className="block relative aspect-[3/2] overflow-hidden mb-3">
          <SanityImage
            src={urlFor(top.mainImage).width(700).height(467).fit("crop").auto("format").url()}
            alt={top.mainImage.alt || top.title}
            fill
            sizes="20rem"
            className="object-cover"
          />
        </Link>
      )}
      <ol className="flex flex-col">
        {posts.slice(0, 5).map((post, i) => (
          <li key={post._id} className="flex gap-4 py-3 border-b border-border last:border-b-0">
            <span className="font-miller text-3xl leading-none text-gold w-6 shrink-0">{i + 1}</span>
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

export default EditorsChoice;
