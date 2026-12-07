import { notFound } from "next/navigation";
import SectionBanner, { SubNav } from "@/components/editorial/section-banner";
import { OpinionGrid } from "@/components/opinions/opinion-card";
import { OPINION_TYPE_PATHS, PAGES } from "@/lib/constants";
import { pageMetadata } from "@/lib/metadata";
import type { OpinionType } from "@/lib/types";
import { getOpinionsByType } from "@/lib/requests";

export const dynamic = "force-dynamic";

const TITLES: Record<OpinionType, string> = {
  editorial: "Editorials",
  "op-ed": "Op-Eds",
  letter: "Letters",
};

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
    title: `${TITLES[type]} | Opinions`,
    description: DESCRIPTIONS[type],
    path: PAGES.opinionType(type),
  });
};

const OpinionTypePage = async ({ params }: Props) => {
  const type = typeFromPath((await params).type);
  if (!type) notFound();

  const posts = await getOpinionsByType(type);

  return (
    <main className="w-full mb-12">
      <SubNav
        items={[
          { label: "Opinions", href: PAGES.opinions },
          ...(Object.keys(TITLES) as OpinionType[]).map((t) => ({
            label: TITLES[t],
            href: PAGES.opinionType(t),
            active: t === type,
          })),
        ]}
      />
      <SectionBanner title={TITLES[type]} />
      <div className="px-6 max-w-7xl mx-auto flex flex-col gap-12">
        <p className="text-muted-foreground max-w-2xl">{DESCRIPTIONS[type]}</p>
        {posts.length === 0 ? (
          <p className="text-muted-foreground">Nothing published here yet.</p>
        ) : (
          Array.from({ length: Math.ceil(posts.length / 3) }, (_, i) => (
            <OpinionGrid key={i} posts={posts.slice(i * 3, i * 3 + 3)} />
          ))
        )}
      </div>
    </main>
  );
};

export default OpinionTypePage;
