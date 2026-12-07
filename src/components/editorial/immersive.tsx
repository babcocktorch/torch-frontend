"use client";

import { useSetAtom } from "jotai";
import { useEffect } from "react";
import { immersive_header } from "@/lib/atoms";

/** Hides the site header until the reader scrolls, while mounted. */
const Immersive = () => {
  const setImmersive = useSetAtom(immersive_header);

  useEffect(() => {
    setImmersive(true);
    return () => setImmersive(false);
  }, [setImmersive]);

  return null;
};

export default Immersive;
