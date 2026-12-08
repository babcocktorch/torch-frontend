import { MostRead } from "@/components/home/rail";
import { LeadStory, StoryItem } from "@/components/home/stories";
import { SECTION_LABELS, SECTION_PAGES } from "@/lib/posts";
import { getArticleEnd } from "@/lib/requests";
import type { PostType } from "@/lib/types";
import SectionHeading from "./section-heading";

/**
 * After the share line, before the footer: More in [Section] across two
 * thirds, Most Read across the last third, starting on the same line.
 * Sits outside the article grid so the Featured rail ends with the body.
 */
const ArticleEnd = async ({ post }: { post: PostType }) => {
  const { more, mostRead } = await getArticleEnd(post);
  const [lead, ...rest] = more;
  if (!lead && mostRead.length === 0) return null;

  return (
    <section className="w-full max-w-7xl mx-auto px-6 mt-16 grid grid-cols-1 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] gap-10">
      {lead ? (
        <div className="min-w-0">
          <SectionHeading
            title={`More in ${SECTION_LABELS[post.section]}`}
            href={SECTION_PAGES[post.section]}
          />
          <div className="grid grid-cols-1 md:grid-cols-[3fr_2fr] gap-6">
            <LeadStory post={lead} standfirst={false} headlineClassName="text-xl sm:text-2xl" />
            {rest.length > 0 && (
              <div className="flex flex-col divide-y divide-border border-t pt-2 md:border-t-0 md:pt-0 md:border-l md:pl-6">
                {rest.map((p) => (
                  <StoryItem key={p._id} post={p} standfirst={false} className="py-4 md:first:pt-0" />
                ))}
              </div>
            )}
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
