import Link from "next/link";
import {
  OPINION_TYPE_LABELS,
  SECTION_LABELS,
  SECTION_PAGES,
  opinionTypeOf,
} from "@/lib/posts";
import type { PostType } from "@/lib/types";
import { cn } from "@/lib/utils";

/** Small-caps label naming what a piece is: its section, or opinion type. */
export const sectionLabelText = (post: PostType) =>
  post.section === "opinions"
    ? OPINION_TYPE_LABELS[opinionTypeOf(post)]
    : SECTION_LABELS[post.section];

const SectionLabel = ({
  post,
  className,
}: {
  post: PostType;
  className?: string;
}) => (
  <Link
    href={SECTION_PAGES[post.section]}
    className={cn(
      "inline-block text-xs font-bold uppercase tracking-[0.18em] text-gold hover:text-gold/80 transition-colors",
      className,
    )}
  >
    {sectionLabelText(post)}
  </Link>
);

export default SectionLabel;
