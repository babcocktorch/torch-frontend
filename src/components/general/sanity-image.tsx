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

/**
 * next/image, served straight from Sanity's CDN when the source is Sanity.
 *
 * Without `sizes`, next/image emits density descriptors (1x/2x) and phones
 * download the largest file whatever the slot. Pass `sizes` matching the
 * real slot; when it is missing, the image is assumed to fill the column
 * on phones and to be no wider than its `width` above that.
 */
const SanityImage = ({ alt, sizes, ...props }: ImageProps) => {
  const isSanity = typeof props.src === "string" && props.src.startsWith(SANITY_CDN);
  const slot =
    sizes ??
    (props.width ? `(max-width: 768px) 100vw, ${props.width}px` : "100vw");
  return (
    <Image
      alt={alt}
      sizes={slot}
      {...props}
      loader={isSanity ? sanityLoader : props.loader}
    />
  );
};

export default SanityImage;
