import SectionPage, { FeedItem } from "@/components/editorial/section-page";
import { BUSINESS_URL, PAGES } from "@/lib/constants";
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

const SponsoredPage = async () => {
  const posts = await getSectionPosts("sponsored");

  return (
    <SectionPage
      title="Sponsored"
      intro={
        <p>
          Paid posts, produced for advertisers. The Torch&apos;s news and
          opinion teams are not involved in them.{" "}
          <a href={BUSINESS_URL} className="text-gold underline underline-offset-2">
            Advertise with The Torch
          </a>
          .
        </p>
      }
    >
      {posts.length === 0 ? (
        <p className="text-muted-foreground py-8">No sponsored posts yet.</p>
      ) : (
        <div>
          {posts.map((post) => (
            <div key={post._id}>
              <p className="pt-6 -mb-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-red-600">
                Paid Post by {post.sponsor}
              </p>
              <FeedItem post={post} />
            </div>
          ))}
        </div>
      )}
    </SectionPage>
  );
};

export default SponsoredPage;
