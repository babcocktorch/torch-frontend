import ComingSoon from "@/components/general/coming-soon";
import { PAGES } from "@/lib/constants";
import { pageMetadata } from "@/lib/metadata";

export const dynamic = "force-dynamic";

export const metadata = pageMetadata({
  title: "Vendors",
  description:
    "Businesses serving the Babcock community.",
  path: PAGES.vendors,
  noindex: true,
});

const VendorsPage = () => {
  return (
    <ComingSoon
      title="Vendors"
      description="Vendors is a platform for vendors to advertise and promote their products and services."
      showReturnButton={true}
    />
  );
};

export default VendorsPage;
