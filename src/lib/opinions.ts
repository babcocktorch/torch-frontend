import type { SubNavItem } from "@/components/editorial/section-banner";
import { PAGES } from "./constants";
import { OPINION_TYPE_LABELS } from "./posts";
import type { OpinionType } from "./types";

/** Where readers write to the Opinions team. */
export const OPINIONS_EMAIL = "editor@babcocktorch.com";

export const OPINION_TYPE_ORDER: OpinionType[] = ["editorial", "op-ed", "letter"];

export const OPINION_DESCRIPTIONS: Record<OpinionType, string> = {
  editorial: "The position of The Babcock Torch Editorial Board.",
  "op-ed":
    "Signed arguments from Babcock students and staff. They do not represent the view of The Torch.",
  letter: "Readers answering what The Torch published.",
};

/**
 * The Opinions navigation, on the landing page and every Opinions
 * sub-page: Editorials · Op Eds · Letters · About · Contact. It is always
 * shown in full, whether or not a type has pieces yet: it is how readers
 * learn that they can write in.
 */
export const opinionNav = (active?: OpinionType | "about"): SubNavItem[] => [
  ...OPINION_TYPE_ORDER.map((type) => ({
    label: OPINION_TYPE_LABELS[type],
    href: PAGES.opinionType(type),
    active: type === active,
  })),
  { label: "About", href: PAGES.opinionsAbout, active: active === "about" },
  { label: "Contact", href: `mailto:${OPINIONS_EMAIL}?subject=Opinions` },
];
