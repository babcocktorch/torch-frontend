"use client";

import { useAtomValue } from "jotai";
import { usePathname } from "next/navigation";
import { immersive_header } from "@/lib/atoms";
import { PAGES } from "@/lib/constants";

/**
 * Places the top slot. Full-screen photo essays open on the photograph,
 * so they carry no top slot.
 */
const TopAdFrame = ({
  everywhere,
  homepage,
}: {
  everywhere: React.ReactNode;
  homepage: React.ReactNode | null;
}) => {
  const pathname = usePathname();
  const immersive = useAtomValue(immersive_header);
  if (immersive) return null;

  return (
    <div className="w-full max-w-3xl mx-auto px-6 pt-6 pb-2">
      {pathname === PAGES.home && homepage ? homepage : everywhere}
    </div>
  );
};

export default TopAdFrame;
