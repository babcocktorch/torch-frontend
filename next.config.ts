import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
    qualities: [75, 90, 100], // allowed values — quality prop must be one of these
  },
  // Gallery became Multimedia.
  redirects: async () => [
    { source: "/gallery", destination: "/multimedia", permanent: true },
    { source: "/gallery/:path*", destination: "/multimedia", permanent: true },
    // The three BIMUN tags were collapsed into one; the old URLs were shared.
    { source: "/tags/bimun26-resolutions", destination: "/tags/bimun26", statusCode: 301 },
    { source: "/tags/bimun26-ipc", destination: "/tags/bimun26", statusCode: 301 },
    // Advertising lives on the Business Board's own site.
    { source: "/business", destination: "https://business.babcocktorch.com", statusCode: 301 },
    // The sitemap moved to the standard address; the old one may be bookmarked.
    { source: "/api/sitemap", destination: "/sitemap.xml", statusCode: 301 },
  ],
  // Private tools: keep them out of search results even if linked.
  headers: async () => [
    { source: "/admin/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
    { source: "/studio/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
  ],
};

export default nextConfig;
