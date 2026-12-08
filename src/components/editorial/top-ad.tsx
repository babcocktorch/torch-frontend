import { getPromo } from "@/lib/requests";
import AdSlot from "./ad-slot";
import TopAdFrame from "./top-ad-frame";

/**
 * The ADVERTISEMENT slot at the top of every page, directly under the
 * site header and above everything else. The front page takes a
 * homepage promo when one is running.
 */
const TopAd = async () => {
  const [top, homepage] = await Promise.all([
    getPromo("top"),
    getPromo("homepage"),
  ]);

  return (
    <TopAdFrame
      everywhere={<AdSlot promo={top} />}
      homepage={homepage ? <AdSlot promo={homepage} /> : null}
    />
  );
};

export default TopAd;
