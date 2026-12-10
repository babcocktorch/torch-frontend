import { PAGES } from "./constants";
import type { OpinionType, PostAuthor, PostType, Section } from "./types";

export const SECTION_LABELS: Record<Section, string> = {
  news: "News",
  opinions: "Opinions",
  arts: "Arts",
  communities: "Communities",
  blogs: "Blogs",
  multimedia: "Multimedia",
  sponsored: "Sponsored",
};

export const SECTION_PAGES: Record<Section, string> = {
  news: PAGES.news,
  opinions: PAGES.opinions,
  arts: PAGES.arts,
  communities: PAGES.communities,
  blogs: PAGES.blogs,
  multimedia: PAGES.multimedia,
  sponsored: PAGES.sponsored,
};

/**
 * An opinion type by its plural tag name: the label above headlines and
 * on cards (set in caps), and the type page heading (as written).
 */
export const OPINION_TYPE_LABELS: Record<OpinionType, string> = {
  editorial: "Editorials",
  "op-ed": "Op Eds",
  letter: "Letters",
};

/** The section's label on cards: "Opinion" rather than the nav's "Opinions". */
export const SECTION_CARD_LABELS: Record<Section, string> = {
  news: "News",
  opinions: "Opinion",
  arts: "Arts",
  communities: "Communities",
  blogs: "Blogs",
  multimedia: "Multimedia",
  sponsored: "Sponsored",
};

export const opinionTypeOf = (post: Pick<PostType, "opinionType">) =>
  post.opinionType ?? "op-ed";

/**
 * The canonical address of a post. Sponsored work lives under /sponsored/,
 * videos and single images under their own namespaces, everything else
 * under /p/.
 */
export const postUrl = (
  post: Pick<PostType, "slug" | "section" | "multimediaType">,
) => {
  if (post.section === "sponsored") return PAGES.sponsoredPost(post.slug);
  if (post.section === "multimedia" && post.multimediaType === "video") {
    return PAGES.video(post.slug);
  }
  if (post.section === "multimedia" && post.multimediaType === "image") {
    return PAGES.image(post.slug);
  }
  return PAGES.post(post.slug);
};

/**
 * The full-screen opening image ("featureHeader" in the studio). Only
 * Multimedia posts can have it: a flag left on a post in another section
 * is ignored. Photo essays use it unless it is switched off.
 */
export const isPhotoEssay = (post: Pick<PostType, "section" | "multimediaType">) =>
  post.section === "multimedia" && post.multimediaType === "photo-essay";

export const usesFeatureHeader = (post: PostType) =>
  post.section === "multimedia" &&
  (post.featureHeader === true || (isPhotoEssay(post) && post.featureHeader !== false));

/** "A", "A and B", "A, B and C". */
export const joinNames = (names: string[]) => {
  if (names.length <= 1) return names[0] ?? "";
  return `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
};

const pluralRole = (role: string) => (role.endsWith("s") ? role : `${role}s`);

/** Each author with the role this piece should show for them. */
export const authorsWithRoles = (post: PostType): PostAuthor[] =>
  (post.authors ?? []).map((author) => {
    const override = post.roleOverrides?.find(
      (o) => author._id && o.authorId === author._id,
    );
    return { ...author, role: override?.role ?? author.role };
  });

/**
 * Byline text for an article page: "Name, Role", "A and B, Staff Writers"
 * when they share a role, or "A, Staff Writer and B, Contributing Writer".
 */
export const bylineParts = (post: PostType) => {
  const authors = authorsWithRoles(post);
  const roles = authors.map((a) => a.role).filter(Boolean) as string[];
  const sharedRole =
    authors.length > 1 &&
    roles.length === authors.length &&
    roles.every((r) => r === roles[0])
      ? pluralRole(roles[0])
      : null;

  return { authors, sharedRole };
};

const MINUTE = 60 * 1000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

/** "December 4, 2026". */
export const formatLongDate = (date: string) =>
  new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

/**
 * Relative time for pieces under a day old ("an hour ago"), otherwise the
 * full date.
 */
export const formatCardDate = (date: string, now = Date.now()) => {
  const elapsed = now - new Date(date).getTime();
  if (elapsed < 0 || elapsed >= DAY) return formatLongDate(date);
  if (elapsed < HOUR) {
    const minutes = Math.max(1, Math.round(elapsed / MINUTE));
    return minutes === 1 ? "a minute ago" : `${minutes} minutes ago`;
  }
  const hours = Math.round(elapsed / HOUR);
  return hours === 1 ? "an hour ago" : `${hours} hours ago`;
};

/** The video id from any common YouTube URL shape, or null. */
export const youtubeId = (url?: string) => {
  if (!url) return null;
  try {
    const u = new URL(url);
    if (u.hostname === "youtu.be") return u.pathname.slice(1) || null;
    if (u.hostname.endsWith("youtube.com") || u.hostname.endsWith("youtube-nocookie.com")) {
      if (u.searchParams.get("v")) return u.searchParams.get("v");
      const match = u.pathname.match(/^\/(?:embed|shorts|live)\/([^/?]+)/);
      return match?.[1] ?? null;
    }
  } catch {
    return null;
  }
  return null;
};
