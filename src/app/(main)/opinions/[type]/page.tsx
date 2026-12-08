import { notFound } from "next/navigation";
import { TagListPage } from "@/components/editorial/section-page";
import { OPINION_TYPE_PATHS, PAGES } from "@/lib/constants";
import { pageMetadata } from "@/lib/metadata";
import { OPINION_TYPE_LABELS, SECTION_CARD_LABELS } from "@/lib/posts";
import type { OpinionType } from "@/lib/types";
import { getMostRead, getOpinionsByType } from "@/lib/requests";

export const dynamic = "force-dynamic";

const DESCRIPTIONS: Record<OpinionType, string> = {
  editorial: "The position of The Babcock Torch Editorial Board.",
  "op-ed": "Signed arguments from Babcock students and staff. They do not represent the view of The Torch.",
  letter: "Readers answering what The Torch published.",
};

const typeFromPath = (path: string) =>
  (Object.entries(OPINION_TYPE_PATHS).find(([, p]) => p === path)?.[0] ??
    null) as OpinionType | null;

type Props = { params: Promise<{ type: string }> };

export const generateMetadata = async ({ params }: Props) => {
  const type = typeFromPath((await params).type);
  if (!type) return {};
  return pageMetadata({
    title: `${OPINION_TYPE_LABELS[type]} | Opinions`,
    description: DESCRIPTIONS[type],
    path: PAGES.opinionType(type),
  });
};

/**
 * An opinion type is a tag page. Every card here is already of this type,
 * so each is labelled by its section instead.
 */
const OpinionTypePage = async ({ params }: Props) => {
  const type = typeFromPath((await params).type);
  if (!type) notFound();

  const [posts, mostRead] = await Promise.all([getOpinionsByType(type), getMostRead()]);

  return (
    <TagListPage
      subNav={[
        { label: "Opinions", href: PAGES.opinions },
        ...(Object.keys(OPINION_TYPE_PATHS) as OpinionType[]).map((t) => ({
          label: OPINION_TYPE_LABELS[t],
          href: PAGES.opinionType(t),
          active: t === type,
        })),
      ]}
      title={OPINION_TYPE_LABELS[type]}
      intro={DESCRIPTIONS[type]}
      posts={posts}
      mostRead={mostRead}
      label={() => SECTION_CARD_LABELS.opinions}
    />
  );
};

export default OpinionTypePage;
