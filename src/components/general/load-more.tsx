"use client";

import { Children, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Shows the first `step` children and a LOAD MORE button that appends the
 * next `step`. No pagination, no infinite scroll.
 */
const LoadMore = ({
  children,
  step = 10,
  label = "Load More",
  className,
}: {
  children: React.ReactNode;
  step?: number;
  label?: string;
  className?: string;
}) => {
  const items = Children.toArray(children);
  const [shown, setShown] = useState(step);

  return (
    <>
      <div className={className}>{items.slice(0, shown)}</div>
      {shown < items.length && (
        <div className="flex justify-center mt-8">
          <button
            type="button"
            onClick={() => setShown((n) => n + step)}
            className={cn(
              "border border-foreground px-8 py-2.5 text-xs font-bold uppercase tracking-[0.2em]",
              "hover:bg-foreground hover:text-background transition-colors cursor-pointer",
            )}
          >
            {label}
          </button>
        </div>
      )}
    </>
  );
};

export default LoadMore;
