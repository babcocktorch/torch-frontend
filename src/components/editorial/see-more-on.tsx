import Link from "next/link";
import { Fragment } from "react";
import { PAGES } from "@/lib/constants";
import { SECTION_LABELS, SECTION_PAGES } from "@/lib/posts";
import type { PostType } from "@/lib/types";

/** "See more on: Theatre, Arts". Tags first, then the section. */
const SeeMoreOn = ({ post }: { post: PostType }) => {
  const links = [
    ...(post.categories ?? [])
      .filter((tag) => tag.slug)
      .map((tag) => ({ label: tag.title, href: PAGES.tag(tag.slug!) })),
    { label: SECTION_LABELS[post.section], href: SECTION_PAGES[post.section] },
  ];

  return (
    <p className="mt-10 text-sm font-semibold uppercase tracking-wider">
      See more on:{" "}
      {links.map((link, i) => (
        <Fragment key={link.href}>
          {i > 0 && ", "}
          <Link href={link.href} className="text-gold hover:underline">
            {link.label}
          </Link>
        </Fragment>
      ))}
    </p>
  );
};

export default SeeMoreOn;
