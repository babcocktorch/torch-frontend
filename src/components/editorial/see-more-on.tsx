import Link from "next/link";
import { Fragment } from "react";
import { PAGES } from "@/lib/constants";
import type { PostType } from "@/lib/types";

/**
 * "See more on: Theatre, BIMUN26". Topic tags only: the section is already
 * printed above the headline. No tags, no line.
 */
const SeeMoreOn = ({ post }: { post: PostType }) => {
  const tags = (post.categories ?? []).filter((tag) => tag.slug);
  if (tags.length === 0) return null;

  return (
    <p className="mt-10 text-sm font-semibold uppercase tracking-wider">
      See more on:{" "}
      {tags.map((tag, i) => (
        <Fragment key={tag.slug}>
          {i > 0 && ", "}
          <Link href={PAGES.tag(tag.slug!)} className="text-gold hover:underline">
            {tag.title}
          </Link>
        </Fragment>
      ))}
    </p>
  );
};

export default SeeMoreOn;
