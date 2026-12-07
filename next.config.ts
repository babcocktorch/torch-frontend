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
  ],
};

export default nextConfig;
