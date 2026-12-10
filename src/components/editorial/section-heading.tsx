import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * The header row of every block: the name in small letter-spaced caps on
 * the left, VIEW ALL › on the right on the same baseline, a rule under the
 * whole row. Without a link (Most Read, Sponsored Content) the name is
 * centred; `ruled` adds a rule above as well.
 */
const SectionHeading = ({
  title,
  href,
  ruled = false,
  className,
}: {
  title: string;
  href?: string;
  ruled?: boolean;
  className?: string;
}) => (
  <div
    className={cn(
      "flex items-baseline gap-4 border-b-2 border-foreground pb-1.5 mb-4",
      href ? "justify-between" : "justify-center text-center",
      ruled && "border-t pt-2",
      className,
    )}
  >
    <h2 className="text-sm font-bold uppercase tracking-[0.18em]">
      {href ? (
        <Link href={href} className="hover:text-gold transition-colors">
          {title}
        </Link>
      ) : (
        title
      )}
    </h2>
    {href && (
      <Link
        href={href}
        aria-label={`View all ${title}`}
        className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground hover:text-gold transition-colors whitespace-nowrap"
      >
        View all ›
      </Link>
    )}
  </div>
);

export default SectionHeading;
