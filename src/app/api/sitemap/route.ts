import { SitemapStream, streamToPromise } from "sitemap";
import { Readable } from "stream";
import { NextResponse } from "next/server";
import { PAGES, BASE_URL } from "@/lib/constants";
import { postUrl } from "@/lib/posts";
import {
  getAllAuthors,
  getAllPublicPosts,
  getCommunities,
} from "@/lib/requests";

// ISR: regenerate every hour
export const revalidate = 3600;

/**
 * Priority and change frequency overrides for known static pages.
 * Pages not listed here get the default (0.5, monthly).
 */
const STATIC_PAGE_CONFIG: Record<
  string,
  { priority: number; changefreq: string }
> = {
  "/": { priority: 1.0, changefreq: "daily" },
  "/top-stories": { priority: 0.9, changefreq: "daily" },
  "/news": { priority: 0.9, changefreq: "daily" },
  "/opinions": { priority: 0.9, changefreq: "daily" },
  "/arts": { priority: 0.8, changefreq: "daily" },
  "/blogs": { priority: 0.7, changefreq: "weekly" },
  "/multimedia": { priority: 0.7, changefreq: "weekly" },
  "/communities": { priority: 0.7, changefreq: "weekly" },
  "/streaming": { priority: 0.7, changefreq: "weekly" },
  "/masthead": { priority: 0.5, changefreq: "monthly" },
  "/policy": { priority: 0.5, changefreq: "monthly" },
  "/ask-the-torch-ai": { priority: 0.5, changefreq: "monthly" },
};

/** Pages to explicitly exclude from the sitemap. Paid posts stay out. */
const EXCLUDED_PAGES = new Set(["/business", "/vendors", "/sponsored"]);

/**
 * Extracts all static page paths from the PAGES constant.
 * Only includes direct string values (not function-type dynamic routes).
 * Automatically adapts when you add/remove entries from PAGES.
 */
function getStaticPages(): { url: string; changefreq: string; priority: number }[] {
  const pages: { url: string; changefreq: string; priority: number }[] = [];

  for (const value of Object.values(PAGES)) {
    if (typeof value === "string" && !EXCLUDED_PAGES.has(value)) {
      const config = STATIC_PAGE_CONFIG[value] || {
        priority: 0.5,
        changefreq: "monthly",
      };
      pages.push({
        url: value,
        changefreq: config.changefreq,
        priority: config.priority,
      });
    }
  }

  return pages;
}

export const GET = async () => {
  const [posts, communitiesResult, authors] = await Promise.all([
    getAllPublicPosts(),
    getCommunities(),
    getAllAuthors(),
  ]);

  const communities = communitiesResult.data || [];
  const staticLinks = getStaticPages();

  const articleLinks = posts
    .filter((post) => post.section !== "sponsored")
    .map((post) => ({
      url: postUrl(post),
      changefreq: "weekly",
      priority: 0.8,
    }));

  // Build community links
  const communityLinks = communities.map((community) => ({
    url: `/communities/${community.slug}`,
    changefreq: "weekly",
    priority: 0.6,
  }));

  // Build author links (only authors with slugs)
  const authorLinks = authors
    .filter((author) => author.slug)
    .map((author) => ({
      url: `/author/${author.slug}`,
      changefreq: "monthly",
      priority: 0.6,
    }));

  // Combine all links
  const links = [
    ...staticLinks,
    ...articleLinks,
    ...communityLinks,
    ...authorLinks,
  ];

  const stream = new SitemapStream({
    hostname: BASE_URL,
    xmlns: {
      news: false,
      xhtml: false,
      image: false,
      video: false,
    },
  });

  const sitemap = await streamToPromise(
    Readable.from(links).pipe(stream),
  ).then((data) => data.toString());

  return new NextResponse(sitemap, {
    headers: {
      "Content-Type": "application/xml",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=600",
    },
  });
};
