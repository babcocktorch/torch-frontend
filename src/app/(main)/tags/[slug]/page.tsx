import { notFound } from "next/navigation";
import { TagListPage } from "@/components/editorial/section-page";
import { PAGES } from "@/lib/constants";
import { pageMetadata } from "@/lib/metadata";
import { SECTION_LABELS } from "@/lib/posts";
import { getMostRead, getPostsByTag, getSectionPosts, getTag } from "@/lib/requests";
import type { PostType, Section } from "@/lib/types";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

/** Sections reachable as /tags/<section>, the SEE ALL of a section page. */
const SECTION_TAGS = (Object.keys(SECTION_LABELS) as Section[]).filter(
  (s) => s !== "sponsored",
);

type Resolved = { title: string; description?: string; posts: () => Promise<PostType[]> };

/** A Category document, or a section; null when the slug is neither. */
const resolve = async (slug: string): Promise<Resolved | null> => {
  const tag = await getTag(slug);
  if (tag) {
    return { title: tag.title, description: tag.description, posts: () => getPostsByTag(slug) };
  }
  const section = SECTION_TAGS.find((s) => s === slug);
  if (section) {
    return { title: SECTION_LABELS[section], posts: () => getSectionPosts(section) };
  }
  return null;
};

export const generateMetadata = async ({ params }: Props) => {
  const { slug } = await params;
  const found = await resolve(slug);
  if (!found) return {};
  return pageMetadata({
    title: found.title,
    description: found.description || `Everything The Babcock Torch has published on ${found.title}.`,
    path: PAGES.tag(slug),
  });
};

/**
 * A tag groups coverage across sections: a flat list with LOAD MORE and
 * Most Read in the rail. Unknown slugs are a 404, not an empty page.
 */
const TagPage = async ({ params }: Props) => {
  const { slug } = await params;
  const found = await resolve(slug);
  if (!found) notFound();

  const [posts, mostRead] = await Promise.all([found.posts(), getMostRead()]);

  return (
    <TagListPage
      eyebrow="Tag"
      title={found.title}
      intro={found.description}
      posts={posts}
      mostRead={mostRead}
      empty={<>Nothing published under &ldquo;{found.title}&rdquo; yet.</>}
    />
  );
};

export default TagPage;
