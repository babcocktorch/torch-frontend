import { FeedItem, SectionFeed } from "@/components/editorial/section-page";
import SectionHeading from "@/components/editorial/section-heading";
import type { PostType } from "@/lib/types";

/** Community reporting, Inside The Circle included, newest first. */
export const StoriesFeed = ({ stories }: { stories: PostType[] }) => (
  <div className="px-6 max-w-4xl">
    <SectionFeed posts={stories} empty="No community stories published yet." />
  </div>
);

/** The latest few stories, for the Communities home tab. */
export const LatestStories = ({
  stories,
  href,
}: {
  stories: PostType[];
  href: string;
}) => {
  if (stories.length === 0) return null;
  return (
    <section className="mb-12">
      <SectionHeading title="Stories" href={href} />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-x-8">
        {stories.slice(0, 3).map((story) => (
          <FeedItem key={story._id} post={story} />
        ))}
      </div>
    </section>
  );
};
