import Policy from "@/components/masthead/policy";
import { PAGES } from "@/lib/constants";
import { getPolicyMarkdown } from "@/lib/requests";
import { pageMetadata } from "@/lib/metadata";

export const dynamic = "force-dynamic";

export const metadata = pageMetadata({
  title: "Editorial Policy",
  description:
    "How The Babcock Torch reports, corrects, separates news from opinion and keeps advertisers away from coverage.",
  path: PAGES.policy,
});

const PolicyPage = async () => {
  const markdown = await getPolicyMarkdown();
  return <Policy markdown={markdown} />;
};

export default PolicyPage;
