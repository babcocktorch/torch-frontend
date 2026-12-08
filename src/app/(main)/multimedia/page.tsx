import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Card, CardRows } from "@/components/editorial/cards";
import SectionHeading from "@/components/editorial/section-heading";
import SectionPage, { Empty, PitchButton } from "@/components/editorial/section-page";
import SubscribeBox from "@/components/editorial/subscribe-box";
import { PAGES } from "@/lib/constants";
import { pageMetadata } from "@/lib/metadata";
import { getSectionPosts } from "@/lib/requests";
import type { MultimediaType, PostType } from "@/lib/types";
import { cn } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata = pageMetadata({
  title: "Multimedia",
  description: "Photo essays, video and images from The Babcock Torch.",
  path: PAGES.multimedia,
});

const TABS: { id: string; label: string; type?: MultimediaType }[] = [
  { id: "video", label: "Videos", type: "video" },
  { id: "photo-essays", label: "Photo Essays", type: "photo-essay" },
  { id: "archive", label: "Archives" },
];

const FIRST_YEAR = 2025;

const tabHref = (id: string, year?: number) =>
  `${PAGES.multimedia}?type=${id}${year ? `&year=${year}` : ""}`;

/** Multimedia entries carry headline, byline and date, never a standfirst. */
const renderEntry = (post: PostType) => <Card post={post} standfirst={false} />;

const Block = ({ title, href, posts }: { title: string; href: string; posts: PostType[] }) =>
  posts.length === 0 ? null : (
    <section>
      <SectionHeading title={title} href={href} />
      <CardRows posts={posts.slice(0, 3)} render={renderEntry} />
    </section>
  );

/** 2026, 2025 … with previous and next arrows around the selected year. */
const YearNavigator = ({ selected }: { selected?: number }) => {
  const current = new Date().getFullYear();
  const years = Array.from({ length: current - FIRST_YEAR + 1 }, (_, i) => current - i);
  const at = selected ?? current;
  const arrow = "p-2 border border-border hover:border-gold transition-colors";

  return (
    <nav aria-label="Archive years" className="flex items-center justify-center gap-3 flex-wrap">
      {at < current ? (
        <Link href={tabHref("archive", at + 1)} className={arrow} aria-label="Next year">
          <ChevronLeft className="w-4 h-4" />
        </Link>
      ) : (
        <span className={cn(arrow, "opacity-30")} aria-hidden><ChevronLeft className="w-4 h-4" /></span>
      )}
      {years.map((year) => (
        <Link
          key={year}
          href={tabHref("archive", year)}
          className={cn(
            "px-4 py-2 font-miller text-lg border-b-2",
            year === selected ? "border-gold text-gold" : "border-transparent hover:text-gold",
          )}
        >
          {year}
        </Link>
      ))}
      {at > FIRST_YEAR ? (
        <Link href={tabHref("archive", at - 1)} className={arrow} aria-label="Previous year">
          <ChevronRight className="w-4 h-4" />
        </Link>
      ) : (
        <span className={cn(arrow, "opacity-30")} aria-hidden><ChevronRight className="w-4 h-4" /></span>
      )}
    </nav>
  );
};

/**
 * Leads with photographs, not a lead story: FEATURED PHOTOS, then VIDEOS
 * and PHOTO ESSAYS, the subscribe block, then ARCHIVES by year.
 */
const MultimediaPage = async ({
  searchParams,
}: {
  searchParams: Promise<{ type?: string; year?: string }>;
}) => {
  const { type, year } = await searchParams;
  const tab = TABS.find((t) => t.id === type);
  const selectedYear = year && /^\d{4}$/.test(year) ? Number(year) : undefined;
  const all = await getSectionPosts("multimedia");
  const ofType = (t: MultimediaType) => all.filter((p) => p.multimediaType === t);

  let content: React.ReactNode;
  if (tab?.type) {
    const posts = ofType(tab.type);
    content = posts.length ? <CardRows posts={posts} render={renderEntry} /> : <Empty />;
  } else if (tab) {
    const posts = selectedYear
      ? all.filter((p) => new Date(p.date).getFullYear() === selectedYear)
      : [];
    content = (
      <div className="flex flex-col gap-10">
        <YearNavigator selected={selectedYear} />
        {selectedYear &&
          (posts.length ? (
            <CardRows posts={posts} render={renderEntry} />
          ) : (
            <Empty>Nothing from {selectedYear} yet.</Empty>
          ))}
      </div>
    );
  } else {
    const photos = ofType("image");
    content = (
      <div className="flex flex-col gap-12">
        {all.length === 0 && <Empty />}
        {photos.length > 0 && (
          <section>
            <SectionHeading title="Featured Photos" />
            <CardRows posts={photos.slice(0, 6)} render={renderEntry} />
          </section>
        )}
        <Block title="Videos" href={tabHref("video")} posts={ofType("video")} />
        <Block title="Photo Essays" href={tabHref("photo-essays")} posts={ofType("photo-essay")} />
        <SubscribeBox />
        <section>
          <SectionHeading title="Archives" />
          <YearNavigator />
        </section>
      </div>
    );
  }

  return (
    <SectionPage
      title="Multimedia"
      action={<PitchButton label="Submit Your Photos" />}
      subNav={TABS.map((t) => ({
        label: t.label,
        href: tabHref(t.id),
        active: t === tab,
      }))}
    >
      {content}
    </SectionPage>
  );
};

export default MultimediaPage;
