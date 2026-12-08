import Home from "@/components/home";
import JsonLd from "@/components/general/json-ld";
import { PAGES } from "@/lib/constants";
import {
  organizationJsonLd,
  pageMetadata,
  SITE_DESCRIPTION,
  SITE_NAME,
  websiteJsonLd,
} from "@/lib/metadata";
import { getHomepage } from "@/lib/requests";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  ...pageMetadata({ title: SITE_NAME, description: SITE_DESCRIPTION, path: PAGES.home }),
  // The homepage is the one page whose title is just the site's name.
  title: { absolute: SITE_NAME },
};

const HomePage = async () => {
  const data = await getHomepage();
  return (
    <>
      <JsonLd data={[organizationJsonLd(), websiteJsonLd()]} />
      <Home {...data} />
    </>
  );
};

export default HomePage;
