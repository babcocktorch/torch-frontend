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

export const AUTHOR_ROLES = [
  "Staff Writer",
  "Contributing Writer",
  "Staff Photographer",
  "Contributing Photographer",
  "Editor-in-Chief",
  "Managing Editor",
  "News Editor",
  "Opinions Editor",
  "Arts Editor",
  "Multimedia Editor",
  "Communities Editor",
  "Copy Editor",
] as const;
