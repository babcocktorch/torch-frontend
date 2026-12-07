import Image from "next/image";
import Link from "next/link";
import React from "react";
import { IMAGES } from "@/lib/constants";
import { cn } from "@/lib/utils";

export type SubNavItem = {
  label: string;
  href?: string;
  onClick?: () => void;
  active?: boolean;
};

/** The thin strip of links above a section banner. */
export const SubNav = ({ items }: { items: SubNavItem[] }) => (
  <nav className="w-full border-b border-border mt-2">
    <div className="max-w-7xl mx-auto">
      <div className="flex items-center justify-start sm:justify-center overflow-x-auto scrollbar-hide">
        {items.map((item, index) => {
          const className = cn(
            "relative px-4 sm:px-6 py-3 text-sm md:text-base font-medium whitespace-nowrap transition-colors cursor-pointer hover:text-gold",
            item.active ? "text-gold" : "text-muted-foreground",
          );
          const content = (
            <>
              {item.label}
              {item.active && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold" />
              )}
            </>
          );

          return (
            <React.Fragment key={item.label}>
              {index > 0 && <div className="h-4 w-px bg-border shrink-0" />}
              {item.href ? (
                <Link href={item.href} className={className}>
                  {content}
                </Link>
              ) : (
                <button onClick={item.onClick} className={className}>
                  {content}
                </button>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  </nav>
);

/**
 * Section landing banner: the section name in large serif, a primary
 * action beneath it, and the gold torch bleeding off the right edge.
 */
const SectionBanner = ({
  title,
  action,
  className,
}: {
  title: string;
  action?: React.ReactNode;
  className?: string;
}) => (
  <div className={cn("bg-gold dark:bg-gold/10 md:pl-8 mb-8", className)}>
    <div className="w-full py-12 px-6 md:px-0 max-w-7xl mx-auto relative overflow-hidden flex flex-col gap-8 items-center md:items-start justify-center min-h-56">
      <h1 className="text-5xl lg:text-7xl z-30 text-white font-semibold font-miller">
        {title}
      </h1>
      {action && <div className="z-30">{action}</div>}
      <Image
        src={IMAGES.torch_motif.src}
        width={IMAGES.torch_motif.width}
        height={IMAGES.torch_motif.height}
        alt=""
        aria-hidden
        className="absolute right-0 top-1/2 -translate-y-1/2 z-20 w-96 h-auto hidden md:block pointer-events-none"
      />
    </div>
  </div>
);

export default SectionBanner;

/** White pill used as the banner's primary action. */
export const BannerButton = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement>
>(({ className, children, ...props }, ref) => (
  <button
    ref={ref}
    className={cn(
      "inline-flex items-center gap-2 text-black bg-white px-5 py-2.5 cursor-pointer rounded-full font-medium transition-colors text-sm",
      className,
    )}
    {...props}
  >
    {children}
  </button>
));
BannerButton.displayName = "BannerButton";
