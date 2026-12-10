import SectionPage, { Empty } from "@/components/editorial/section-page";
import { CardRows } from "@/components/editorial/cards";
import { LeadStory } from "@/components/home/stories";
import { SponsoredCard } from "@/components/home/sponsored-block";
import { PAGES, ADVERTISE_URL } from "@/lib/constants";
import { pageMetadata } from "@/lib/metadata";
import { getSectionPosts } from "@/lib/requests";

export const dynamic = "force-dynamic";

export const metadata = {
  ...pageMetadata({
    title: "Sponsored",
    description: "Paid posts published by The Babcock Torch on behalf of advertisers.",
    path: PAGES.sponsored,
  }),
  robots: { index: false },
};

/** The reader-facing index of sponsored posts: a lead, then cards. */
const SponsoredPage = async () => {
  const posts = await getSectionPosts("sponsored");
  const [lead, ...rest] = posts;

  return (
    <SectionPage
      title="Sponsored"
      intro={
        <p>
          Paid posts, produced for advertisers. The Torch&apos;s news and
          opinion teams are not involved in them.{" "}
          <a href={ADVERTISE_URL} className="text-gold underline underline-offset-2">
            Advertise with The Torch
          </a>
          .
        </p>
      }
    >
      {!lead ? (
        <Empty>No sponsored posts yet.</Empty>
      ) : (
        <div className="flex flex-col gap-10">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em]">Sponsored</p>
            {lead.sponsor && (
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-gold">
                {lead.sponsor}
              </p>
            )}
            <LeadStory post={lead} priority />
          </div>
          {rest.length > 0 && (
            <div className="border-t border-border pt-8">
              <CardRows posts={rest} render={(post) => <SponsoredCard post={post} />} />
            </div>
          )}
        </div>
      )}
    </SectionPage>
  );
};

export default SponsoredPage;
