import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { cn } from "@/lib/utils";
import { BASE_URL } from "@/lib/constants";
import { SITE_DESCRIPTION, SITE_NAME } from "@/lib/metadata";

/**
 * Defaults every page inherits. No canonical here: a page that set none
 * would inherit the homepage's and tell Google it is a duplicate of it.
 */
export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: { default: SITE_NAME, template: `%s | ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  publisher: SITE_NAME,
  formatDetection: { telephone: false, email: false, address: false },
  openGraph: { siteName: SITE_NAME, locale: "en_NG", type: "website" },
  twitter: { site: "@babcocktorch" },
  robots: {
    index: true,
    follow: true,
    googleBot: { "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* The header tagline is set in Miller; load it before first paint. */}
        <link
          rel="preload"
          href="/fonts/miller-banner/miller-banner-regular.otf"
          as="font"
          type="font/otf"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/miller-banner/miller-banner-semi-bold.otf"
          as="font"
          type="font/otf"
          crossOrigin="anonymous"
        />
      </head>
      <body
        className={cn(
          "antialiased relative flex flex-col min-h-screen items-center justify-start w-full dark",
        )}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
