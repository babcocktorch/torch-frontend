import SanityImage from "@/components/general/sanity-image";
import { urlFor } from "@/lib/sanity.client";
import Link from "next/link";
import { PostType } from "@/lib/types";
import { postUrl as urlOf } from "@/lib/posts";
import { sectionLabelText } from "@/components/editorial/section-label";
import { SECTION_PAGES } from "@/lib/posts";

export const TopStoryCard = ({ post }: { post: PostType }) => {
  const postUrl = urlOf(post);
  const categoryLabel = sectionLabelText(post);
  const categoryUrl = SECTION_PAGES[post.section];

  return (
    <div className="group flex items-start gap-4">
      {/* Left side: content */}
      <div className="flex-1 min-w-0 pr-1">
        <Link
          href={categoryUrl}
          className="text-gold text-[10px] sm:text-xs font-bold uppercase tracking-widest block mb-1 truncate hover:underline w-fit relative z-10"
        >
          {categoryLabel}
        </Link>
        <Link href={postUrl} className="block relative z-0">
          <h3 className="text-[15px] lg:text-[17px] font-medium font-miller group-hover:text-gold transition-colors leading-snug line-clamp-3">
            {post.title}
          </h3>
        </Link>
      </div>

      {/* Right side: image */}
      <Link
        href={postUrl}
        className="w-24 h-20 lg:w-28 lg:h-20 shrink-0 relative overflow-hidden bg-muted block z-0"
      >
        {post.mainImage?.asset ? (
          <SanityImage
            quality={100}
            src={urlFor(post.mainImage)
              .width(200)
              .height(150)
              .quality(100)
              .fit("crop")
              .url()}
            alt={post.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full bg-linear-to-br from-gold/20 to-gold/5 flex items-center justify-center">
            <span className="text-gold/40 text-2xl font-miller">T</span>
          </div>
        )}
      </Link>
    </div>
  );
};
