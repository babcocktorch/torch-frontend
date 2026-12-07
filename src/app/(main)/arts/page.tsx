import SectionPage, { PitchButton, SectionFeed } from "@/components/editorial/section-page";
import { PAGES } from "@/lib/constants";
import { pageMetadata } from "@/lib/metadata";
import { getSectionPosts } from "@/lib/requests";

export const dynamic = "force-dynamic";

export const metadata = pageMetadata({
  title: "Arts",
  description: "Theatre, music and culture at Babcock: reviews, previews and season round-ups.",
  path: PAGES.arts,
});

/** Disciplines are tags; the sub-navigation filters the section by them. */
const DISCIPLINES = [
  { slug: "theatre", label: "Theatre" },
  { slug: "music", label: "Music" },
  { slug: "culture", label: "Culture" },
];

const ArtsPage = async ({
  searchParams,
}: {
  searchParams: Promise<{ tag?: string }>;
}) => {
  const { tag } = await searchParams;
  const active = DISCIPLINES.find((d) => d.slug === tag)?.slug;
  const posts = await getSectionPosts("arts", active);

  return (
    <SectionPage
      title="Arts"
      action={<PitchButton label="Pitch a Review" />}
      subNav={[
        { label: "All", href: PAGES.arts, active: !active },
        ...DISCIPLINES.map((d) => ({
          label: d.label,
          href: `${PAGES.arts}?tag=${d.slug}`,
          active: d.slug === active,
        })),
      ]}
    >
      <SectionFeed posts={posts} />
    </SectionPage>
  );
};

export default ArtsPage;
