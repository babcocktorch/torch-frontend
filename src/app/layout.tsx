import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "The Babcock Torch",
  description: "The Babcock Torch",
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
