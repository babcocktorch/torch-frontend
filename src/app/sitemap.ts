import type { MetadataRoute } from "next";
import { BASE_URL, OPINION_TYPE_PATHS, PAGES } from "@/lib/constants";
import { postUrl } from "@/lib/posts";
import { archiveDay, getAllPublicPosts, getCommunities } from "@/lib/requests";
import { urlFor } from "@/lib/sanity.client";
import type { OpinionType } from "@/lib/types";

/** Served at /sitemap.xml and rebuilt at most hourly. */
export const revalidate = 3600;

type Entry = MetadataRoute.Sitemap[number];

/**
 * Pages kept out: search results, the advertising and vendor pages,
 * anything sponsored, and Ask the Torch AI, which has no content yet.
 */
const STATIC_PAGES: { path: string; changeFrequency: Entry["changeFrequency"]; priority: number }[] = [
  { path: PAGES.home, changeFrequency: "hourly", priority: 1 },
  { path: PAGES.news, changeFrequency: "hourly", priority: 0.9 },
  { path: PAGES.opinions, changeFrequency: "daily", priority: 0.9 },
  ...(Object.keys(OPINION_TYPE_PATHS) as OpinionType[]).map((type) => ({
    path: PAGES.opinionType(type),
    changeFrequency: "daily" as const,
    priority: 0.7,
  })),
  { path: PAGES.opinionsAbout, changeFrequency: "yearly", priority: 0.3 },
  { path: PAGES.arts, changeFrequency: "daily", priority: 0.8 },
  { path: PAGES.blogs, changeFrequency: "weekly", priority: 0.7 },
  { path: PAGES.multimedia, changeFrequency: "weekly", priority: 0.7 },
  { path: PAGES.communities, changeFrequency: "weekly", priority: 0.6 },
  { path: PAGES.top_stories, changeFrequency: "daily", priority: 0.6 },
  { path: PAGES.archive, changeFrequency: "daily", priority: 0.5 },
  { path: PAGES.streaming, changeFrequency: "weekly", priority: 0.4 },
  { path: PAGES.masthead, changeFrequency: "monthly", priority: 0.4 },
  { path: PAGES.policy, changeFrequency: "yearly", priority: 0.3 },
  { path: PAGES.subscribe, changeFrequency: "yearly", priority: 0.3 },
  { path: PAGES.donate, changeFrequency: "yearly", priority: 0.3 },
];

/** Tag slugs that redirect elsewhere (next.config.ts); list the target only. */
const REDIRECTED_TAGS = new Set(["bimun26-resolutions", "bimun26-ipc"]);

/**
 * Next writes URLs into the XML as they are, so escape them here: Sanity
 * image URLs carry "&" in their query strings, which breaks the file.
 */
const xml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

const latest = (dates: string[]) =>
  dates.length ? new Date(Math.max(...dates.map((d) => new Date(d).getTime()))) : undefined;

const sitemap = async (): Promise<MetadataRoute.Sitemap> => {
  const [allPosts, { data: communities = [] }] = await Promise.all([
    getAllPublicPosts(),
    getCommunities(),
  ]);
  const posts = allPosts.filter((post) => post.section !== "sponsored");
  const newest = latest(posts.map((p) => p.date));

  const entries: Entry[] = STATIC_PAGES.map(({ path, changeFrequency, priority }) => ({
    url: BASE_URL + (path === "/" ? "" : path),
    changeFrequency,
    priority,
    ...(priority >= 0.6 && newest ? { lastModified: newest } : {}),
  }));

  // Articles, with their main photograph for image search.
  for (const post of posts) {
    entries.push({
      url: BASE_URL + postUrl(post),
      lastModified: new Date(post.updatedAt ?? post.date),
      changeFrequency: "weekly",
      priority: 0.8,
      ...(post.mainImage?.asset
        ? { images: [urlFor(post.mainImage).width(1200).fit("max").auto("format").url()] }
        : {}),
    });
  }

  // Tag, author and archive pages, listed only when they have something on them.
  const tagDates = new Map<string, string[]>();
  const authorDates = new Map<string, string[]>();
  const days = new Map<string, string[]>();
  for (const post of posts) {
    for (const c of post.categories ?? []) {
      if (c.slug && !REDIRECTED_TAGS.has(c.slug)) {
        tagDates.set(c.slug, [...(tagDates.get(c.slug) ?? []), post.date]);
      }
    }
    for (const a of post.authors ?? []) {
      if (a.slug) authorDates.set(a.slug, [...(authorDates.get(a.slug) ?? []), post.date]);
    }
    const day = archiveDay(post.date);
    days.set(day, [...(days.get(day) ?? []), post.date]);
  }

  const listing = (path: string, dates: string[], priority: number): Entry => ({
    url: BASE_URL + path,
    lastModified: latest(dates),
    changeFrequency: "weekly",
    priority,
  });

  for (const [slug, dates] of tagDates) entries.push(listing(PAGES.tag(slug), dates, 0.5));
  for (const [slug, dates] of authorDates) entries.push(listing(PAGES.author(slug), dates, 0.5));

  const years = new Map<string, string[]>();
  for (const [day, dates] of days) {
    entries.push(listing(PAGES.archiveDay(day), dates, 0.3));
    const year = day.slice(0, 4);
    years.set(year, [...(years.get(year) ?? []), ...dates]);
  }
  for (const [year, dates] of years) entries.push(listing(PAGES.archiveYear(year), dates, 0.3));

  for (const community of communities) {
    entries.push({
      url: BASE_URL + PAGES.community(community.slug),
      changeFrequency: "weekly",
      priority: 0.5,
    });
  }

  return entries.map((entry) => ({
    ...entry,
    url: xml(entry.url),
    ...(entry.images ? { images: entry.images.map(xml) } : {}),
  }));
};

export default sitemap;
