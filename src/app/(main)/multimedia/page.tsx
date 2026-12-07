import SectionPage, { SectionFeed } from "@/components/editorial/section-page";
import { PAGES } from "@/lib/constants";
import { pageMetadata } from "@/lib/metadata";
import { getSectionPosts } from "@/lib/requests";
import type { MultimediaType } from "@/lib/types";

export const dynamic = "force-dynamic";

export const metadata = pageMetadata({
  title: "Multimedia",
  description: "Photo essays, video and images from The Babcock Torch.",
  path: PAGES.multimedia,
});

const TABS: { id: string; label: string; type?: MultimediaType }[] = [
  { id: "photo-essays", label: "Photo Essays", type: "photo-essay" },
  { id: "video", label: "Video", type: "video" },
  { id: "archive", label: "Archive" },
];

/**
 * Photo essays and video by default; Archive lists everything in the
 * section, single images included.
 */
const MultimediaPage = async ({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>;
}) => {
  const { type } = await searchParams;
  const tab = TABS.find((t) => t.id === type);
  const all = await getSectionPosts("multimedia");

  const posts = !tab
    ? all.filter((p) => p.multimediaType === "photo-essay" || p.multimediaType === "video")
    : tab.type
      ? all.filter((p) => p.multimediaType === tab.type)
      : all;

  return (
    <SectionPage
      title="Multimedia"
      subNav={TABS.map((t) => ({
        label: t.label,
        href: `${PAGES.multimedia}?type=${t.id}`,
        active: t === tab,
      }))}
    >
      <SectionFeed posts={posts} />
    </SectionPage>
  );
};

export default MultimediaPage;
