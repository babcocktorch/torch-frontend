"use client";

import Image, { type ImageLoader, type ImageProps } from "next/image";

const SANITY_CDN = "https://cdn.sanity.io/";

/**
 * Sanity's CDN resizes and picks the format itself, so its images skip
 * Next's optimiser (which re-downloads the original and can time out on
 * large uploads). Height is scaled with width to keep any crop.
 */
const sanityLoader: ImageLoader = ({ src, width, quality }) => {
  const url = new URL(src);
  const w = Number(url.searchParams.get("w"));
  const h = Number(url.searchParams.get("h"));
  if (w && h) url.searchParams.set("h", String(Math.round((h * width) / w)));
  url.searchParams.set("w", String(width));
  if (quality) url.searchParams.set("q", String(quality));
  if (!url.searchParams.has("auto")) url.searchParams.set("auto", "format");
  return url.toString();
};

/** next/image, served straight from Sanity's CDN when the source is Sanity. */
const SanityImage = ({ alt, ...props }: ImageProps) => {
  const isSanity = typeof props.src === "string" && props.src.startsWith(SANITY_CDN);
  return <Image alt={alt} {...props} loader={isSanity ? sanityLoader : props.loader} />;
};

export default SanityImage;
