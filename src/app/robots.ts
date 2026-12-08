import type { MetadataRoute } from "next";
import { BASE_URL } from "@/lib/constants";

/**
 * Served at /robots.txt. The admin, the studio and the API routes are
 * not for search engines. Search results and sponsored posts stay
 * crawlable so crawlers can read their noindex tags.
 */
const robots = (): MetadataRoute.Robots => ({
  rules: [{ userAgent: "*", allow: "/", disallow: ["/admin", "/studio", "/api/"] }],
  sitemap: `${BASE_URL}/sitemap.xml`,
  host: BASE_URL,
});

export default robots;
