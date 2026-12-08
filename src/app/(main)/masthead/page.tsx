import { PAGES } from "@/lib/constants";
import { getMastheadGuards, getMastheadMembers, getPolicyMarkdown } from "@/lib/requests";
import MastheadHome from "@/components/masthead/home";
import { pageMetadata } from "@/lib/metadata";

export const dynamic = "force-dynamic";

export const metadata = pageMetadata({
  title: "Masthead",
  description:
    "The editors, writers and photographers who run The Babcock Torch.",
  path: PAGES.masthead,
});

const MastheadPage = async () => {
  const [guards, members, policy] = await Promise.all([
    getMastheadGuards(),
    getMastheadMembers(),
    getPolicyMarkdown(),
  ]);

  return <MastheadHome guards={guards} members={members} policy={policy} />;
};

export default MastheadPage;
