"use client";

import { usePathname } from "next/navigation";
import { PAGES } from "@/lib/constants";

/**
 * Places the top slot. Pages that open on a full-screen image carry no
 * top slot: data-chrome="bar" hides it there (globals.css).
 */
const TopAdFrame = ({
  everywhere,
  homepage,
}: {
  everywhere: React.ReactNode;
  homepage: React.ReactNode | null;
}) => {
  const pathname = usePathname();

  return (
    <div data-chrome="bar" className="w-full max-w-3xl mx-auto px-6 pt-6 pb-2">
      {pathname === PAGES.home && homepage ? homepage : everywhere}
    </div>
  );
};

export default TopAdFrame;
