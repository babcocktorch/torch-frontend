/**
 * Shared taxonomy values used by the Sanity schema and the frontend.
 * Section decides where a post appears; tags only group coverage.
 */

export const SECTIONS = [
  { title: "News", value: "news" },
  { title: "Opinions", value: "opinions" },
  { title: "Arts", value: "arts" },
  { title: "Communities", value: "communities" },
  { title: "Blogs", value: "blogs" },
  { title: "Multimedia", value: "multimedia" },
  { title: "Sponsored", value: "sponsored" },
] as const;

export type Section = (typeof SECTIONS)[number]["value"];

export const OPINION_TYPES = [
  { title: "Editorial", value: "editorial" },
  { title: "Op-Ed", value: "op-ed" },
  { title: "Letter to the Editor", value: "letter" },
] as const;

export type OpinionType = (typeof OPINION_TYPES)[number]["value"];

export const MULTIMEDIA_TYPES = [
  { title: "Photo Essay", value: "photo-essay" },
  { title: "Video", value: "video" },
  { title: "Single Image", value: "image" },
] as const;

export type MultimediaType = (typeof MULTIMEDIA_TYPES)[number]["value"];

/**
 * Byline roles name the board a person writes for, never their rank. The
 * role belongs to the author; masthead positions go in the bio.
 */
export const AUTHOR_ROLES = [
  "Torch Staff Writer",
  "Contributing Writer",
  "Torch Opinion Writer",
  "Contributing Opinion Writer",
  "Photographer",
  "Contributor",
] as const;

/** What the homepage rail can carry, in the order editors choose. */
export const RAIL_MODULES = [
  { title: "Opinions", value: "opinions" },
  { title: "Most Read Articles", value: "mostRead" },
  { title: "Blog", value: "blog" },
  { title: "Have an Opinion?", value: "haveAnOpinion" },
] as const;

export type RailModuleId = (typeof RAIL_MODULES)[number]["value"];

export const PROMO_PLACEMENTS = [
  { title: "Top of page", value: "top" },
  { title: "Homepage (top slot on the front page)", value: "homepage" },
  { title: "In-article", value: "in-article" },
] as const;

export type PromoPlacement = (typeof PROMO_PLACEMENTS)[number]["value"];
