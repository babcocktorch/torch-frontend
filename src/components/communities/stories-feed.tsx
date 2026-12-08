import { CardGrid } from "@/components/editorial/cards";
import { LeadAndCards } from "@/components/editorial/section-page";
import SectionHeading from "@/components/editorial/section-heading";
import type { PostType } from "@/lib/types";

/** Community reporting, Inside The Circle included: a lead, then cards. */
export const StoriesFeed = ({ stories }: { stories: PostType[] }) => (
  <div className="px-6 max-w-5xl">
    <LeadAndCards posts={stories} empty="No community stories published yet." />
  </div>
);

/** The latest three stories, for the Communities home tab. */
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
      <CardGrid posts={stories.slice(0, 3)} />
    </section>
  );
};
