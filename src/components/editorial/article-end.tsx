import Link from "next/link";
import { MostRead } from "@/components/home/rail";
import { SIZES } from "@/lib/image-sizes";
import { postUrl, SECTION_LABELS, SECTION_PAGES } from "@/lib/posts";
import { getArticleEnd } from "@/lib/requests";
import type { PostType } from "@/lib/types";
import { CardImage } from "./cards";
import SectionHeading from "./section-heading";

/**
 * After the share line, before the footer: More in [Section], two rows of
 * three, each a thumbnail and headline only; Most Read across the last
 * third. Sits outside the article grid so the rail ends with the body.
 */
const ArticleEnd = async ({ post }: { post: PostType }) => {
  const { more, mostRead } = await getArticleEnd(post);
  if (more.length === 0 && mostRead.length === 0) return null;

  return (
    <section className="w-full max-w-7xl mx-auto px-6 mt-16 grid grid-cols-1 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] gap-10">
      {more.length > 0 ? (
        <div className="min-w-0">
          <SectionHeading
            title={`More in ${SECTION_LABELS[post.section]}`}
            href={SECTION_PAGES[post.section]}
          />
          <div className="grid grid-cols-2 md:grid-cols-3 gap-x-5 gap-y-8">
            {more.map((p) => (
              <article key={p._id} className="flex flex-col gap-2 min-w-0">
                <CardImage post={p} sizes={SIZES.card} />
                <h3 className="font-miller font-semibold text-base leading-snug">
                  <Link href={postUrl(p)} className="hover:text-gold transition-colors">
                    {p.title}
                  </Link>
                </h3>
              </article>
            ))}
          </div>
        </div>
      ) : (
        <div />
      )}
      <MostRead posts={mostRead} />
    </section>
  );
};

export default ArticleEnd;
