import OpinionsHome, { OPINION_TABS, type OpinionTab } from "@/components/opinions/home";
import { PAGES } from "@/lib/constants";
import { pageMetadata } from "@/lib/metadata";
import { getOpinionsPage } from "@/lib/requests";

export const dynamic = "force-dynamic";

export const metadata = pageMetadata({
  title: "Opinions",
  description:
    "Editorials, op-eds and letters to the editor from The Babcock Torch.",
  path: PAGES.opinions,
});

const OpinionsPage = async ({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>;
}) => {
  const { tab } = await searchParams;
  const active = (OPINION_TABS.find((t) => t.id === tab)?.id ?? "home") as OpinionTab;
  const data = await getOpinionsPage();

  return <OpinionsHome tab={active} {...data} />;
};

export default OpinionsPage;
