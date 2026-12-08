import { urlFor } from "@/lib/sanity.client";
import type { Promo } from "@/lib/requests";
import { cn } from "@/lib/utils";
import SubscribeBox from "./subscribe-box";

/** A promo from the studio: its image, linked to the advertiser. */
export const PromoCreative = ({ promo }: { promo: Promo }) => (
  <a
    href={promo.url}
    target="_blank"
    rel="sponsored noopener noreferrer"
    className="block"
  >
    {/* Promo artwork comes at the advertiser's own ratio. */}
    <img
      src={urlFor(promo.image).width(1456).fit("max").auto("format").url()}
      srcSet={[728, 1456]
        .map((w) => `${urlFor(promo.image).width(w).fit("max").auto("format").url()} ${w}w`)
        .join(", ")}
      sizes="(max-width: 768px) 100vw, 728px"
      alt={promo.alt}
      className="w-full h-auto"
    />
  </a>
);

/**
 * The ADVERTISEMENT slot. Shows the active promo for its placement and
 * falls back to the subscribe house ad.
 */
const AdSlot = ({
  promo,
  className,
}: {
  promo?: Promo | null;
  className?: string;
}) => (
  <div className={cn("w-full", className)}>
    <p className="text-center text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-2">
      Advertisement
    </p>
    {promo ? <PromoCreative promo={promo} /> : <SubscribeBox />}
  </div>
);

export default AdSlot;
