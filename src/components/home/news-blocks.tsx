import SectionHeading from "@/components/editorial/section-heading";
import type { PostType } from "@/lib/types";
import { LeadStory, PhotoStory, StoryItem } from "./stories";

/** Size of the opening News group: the lead plus a row beneath it. */
export const NEWS_GROUP_SIZE = 6;

/**
 * The opening News group. The lead's headline and standfirst sit left
 * with its photograph to the right; beneath, two columns of headlines and
 * a third with a smaller photo story. On phones it reads as one list,
 * every entry on the same rhythm with a rule between each.
 */
export const NewsGroup = ({ posts }: { posts: PostType[] }) => {
  const [lead, ...rest] = posts;
  if (!lead) return null;

  const [a, b, c, d, photo] = rest;
  const columns = [[a, b], [c, d]].map((col) => col.filter(Boolean));

  return (
    <section aria-label="Top news" className="flex flex-col border-b border-border lg:border-b-0">
      <div className="pb-5 border-b border-border">
        <LeadStory post={lead} layout="side" priority />
      </div>

      {rest.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 md:-mx-5 md:pt-5 divide-y md:divide-y-0 md:divide-x divide-border">
          {columns.map(
            (col, i) =>
              col.length > 0 && (
                <div key={i} className="flex flex-col divide-y divide-border md:px-5">
                  {col.map((post) => (
                    <StoryItem
                      key={post._id}
                      post={post}
                      className="py-4 md:first:pt-0 md:last:pb-0"
                    />
                  ))}
                </div>
              ),
          )}
          {photo && (
            <div className="py-4 md:py-0 md:px-5">
              <PhotoStory post={photo} />
            </div>
          )}
        </div>
      )}
    </section>
  );
};

/**
 * A titled block: one photo-led story with its standfirst, headline-only
 * stories beside it and a row of three beneath. One photograph only. Used
 * for MORE NEWS in the article column and ARTS across the page.
 */
export const StoryBlock = ({
  title,
  href,
  posts,
}: {
  title: string;
  href: string;
  posts: PostType[];
}) => {
  const [lead, ...rest] = posts;
  if (!lead) return null;

  const beside = rest.slice(0, 3);
  const below = rest.slice(3, 6);

  return (
    <section className="w-full">
      <SectionHeading title={title} href={href} />
      <div className="grid grid-cols-1 md:grid-cols-[3fr_2fr] gap-6">
        <LeadStory post={lead} headlineClassName="text-2xl sm:text-3xl" />
        {beside.length > 0 && (
          <div className="flex flex-col divide-y divide-border border-t md:border-t-0 md:border-l md:pl-6">
            {beside.map((post) => (
              <StoryItem key={post._id} post={post} standfirst={false} className="py-4 md:first:pt-0" />
            ))}
          </div>
        )}
      </div>
      {below.length > 0 && (
        <div className="mt-6 border-t pt-4">
          <div className="grid grid-cols-1 md:grid-cols-3 md:-mx-5 divide-y md:divide-y-0 md:divide-x divide-border">
            {below.map((post) => (
              <StoryItem
                key={post._id}
                post={post}
                standfirst={false}
                className="py-4 md:py-0 md:px-5"
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
};
