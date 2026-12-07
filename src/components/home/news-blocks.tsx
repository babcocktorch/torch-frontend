import SectionHeading from "@/components/editorial/section-heading";
import type { PostType } from "@/lib/types";
import { cn } from "@/lib/utils";
import { LeadStory, PhotoStory, StoryItem } from "./stories";

const Rules = "divide-y md:divide-y-0 md:divide-x divide-border";

/**
 * The opening News group: one photo-led lead, three secondaries beside
 * it and a row of three beneath. Only the lead carries a picture.
 */
export const NewsGroup = ({ posts }: { posts: PostType[] }) => {
  const [lead, ...rest] = posts;
  if (!lead) return null;

  const beside = rest.slice(0, 3);
  const below = rest.slice(3, 6);

  return (
    <section aria-label="Top news" className="flex flex-col gap-6">
      <div className="grid grid-cols-1 md:grid-cols-[3fr_2fr] gap-6">
        <LeadStory post={lead} priority />
        {beside.length > 0 && (
          <div className="flex flex-col divide-y divide-border md:border-l md:pl-6">
            {beside.map((post) => (
              <StoryItem key={post._id} post={post} className="py-4 first:pt-0" />
            ))}
          </div>
        )}
      </div>

      {below.length > 0 && (
        <div className={cn("grid grid-cols-1 md:grid-cols-3 border-t pt-4", Rules)}>
          {below.map((post) => (
            <StoryItem
              key={post._id}
              post={post}
              className="py-4 md:py-0 md:px-5 first:md:pl-0 last:md:pr-0"
            />
          ))}
        </div>
      )}
    </section>
  );
};

/**
 * A titled block in the lead-and-list shape: a photo-led story with its
 * standfirst, headline-only stories beside it, and a further photo story
 * at the lower right. Used for MORE NEWS inside the article column and
 * for ARTS across the full page width.
 */
export const StoryBlock = ({
  title,
  href,
  posts,
  wide = false,
}: {
  title: string;
  href: string;
  posts: PostType[];
  wide?: boolean;
}) => {
  const [lead, ...rest] = posts;
  if (!lead) return null;

  const beside = rest.slice(0, 3);
  const below = rest.slice(3, 5);
  const photo = rest[5];

  if (wide) {
    return (
      <section className="w-full">
        <SectionHeading title={title} href={href} />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="md:col-span-2">
            <LeadStory post={lead} headlineClassName="text-2xl sm:text-3xl" />
          </div>
          {beside.length > 0 && (
            <div className="flex flex-col divide-y divide-border lg:border-l lg:pl-6">
              {beside.map((post) => (
                <StoryItem key={post._id} post={post} className="py-4 first:pt-0" />
              ))}
            </div>
          )}
          {(photo || below[0]) && (
            <div className="flex flex-col gap-6 lg:border-l lg:pl-6">
              {photo && <PhotoStory post={photo} />}
              {below.map((post) => (
                <StoryItem key={post._id} post={post} standfirst={false} />
              ))}
            </div>
          )}
        </div>
      </section>
    );
  }

  return (
    <section className="w-full">
      <SectionHeading title={title} href={href} />
      <div className="grid grid-cols-1 md:grid-cols-[3fr_2fr] gap-6">
        <LeadStory post={lead} headlineClassName="text-2xl sm:text-3xl" />
        {beside.length > 0 && (
          <div className="flex flex-col divide-y divide-border md:border-l md:pl-6">
            {beside.map((post) => (
              <StoryItem key={post._id} post={post} standfirst={false} className="py-4 first:pt-0" />
            ))}
          </div>
        )}
      </div>
      {(below.length > 0 || photo) && (
        <div className={cn("mt-6 grid grid-cols-1 md:grid-cols-3 border-t pt-4", Rules)}>
          {below.map((post) => (
            <StoryItem
              key={post._id}
              post={post}
              standfirst={false}
              className="py-4 md:py-0 md:px-5 first:md:pl-0"
            />
          ))}
          {photo && (
            <div className="py-4 md:py-0 md:pl-5 md:col-start-3">
              <PhotoStory post={photo} />
            </div>
          )}
        </div>
      )}
    </section>
  );
};
