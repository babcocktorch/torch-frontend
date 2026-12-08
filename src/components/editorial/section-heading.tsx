import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * Block header used across the site: the block name in caps over a rule.
 * Paired with VIEW ALL, the name sits left and VIEW ALL right. Alone (Most
 * Read, Editors' Choice), the name is centred so it leaves no dead space.
 */
const SectionHeading = ({
  title,
  href,
  className,
}: {
  title: string;
  href?: string;
  className?: string;
}) => (
  <div
    className={cn(
      "flex items-end gap-4 border-b-2 border-foreground pb-1.5 mb-4",
      href ? "justify-between" : "justify-center text-center",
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
        className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground hover:text-gold transition-colors whitespace-nowrap"
      >
        View all &gt;
      </Link>
    )}
  </div>
);

export default SectionHeading;
