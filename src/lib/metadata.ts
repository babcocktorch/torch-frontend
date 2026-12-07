import type { Metadata } from "next";
import { BASE_URL, IMAGES } from "./constants";
import { urlFor } from "./sanity.client";
import type { PostType } from "./types";

const DEFAULT_IMAGE = BASE_URL + IMAGES.logos.logo.src;

/** Metadata for a static page such as a section landing page. */
export const pageMetadata = ({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata => ({
  title,
  description,
  metadataBase: new URL(BASE_URL),
  alternates: { canonical: BASE_URL + path },
  openGraph: {
    images: DEFAULT_IMAGE,
    url: BASE_URL + path,
    title,
    description,
    type: "website",
    siteName: "The Babcock Torch",
  },
  twitter: {
    title,
    description,
    images: DEFAULT_IMAGE,
    card: "summary_large_image",
  },
});

/**
 * Metadata for a post page. Sponsored posts pass a social prefix so their
 * cards read "From Our Advertiser: ...".
 */
export const postMetadata = (
  post: PostType,
  path: string,
  { socialPrefix }: { socialPrefix?: string } = {},
): Metadata => {
  const description = post.isSimulation
    ? `BIMUN26 International Press Committee simulation — ${post.description ?? ""}`.trim()
    : post.description;
  const socialTitle = socialPrefix ? `${socialPrefix} ${post.title}` : post.title;
  const image = post.mainImage?.asset
    ? urlFor(post.mainImage).width(1200).height(630).quality(90).url()
    : DEFAULT_IMAGE;
  const authors = post.authors?.map((a) => a.name).join(", ") || undefined;
  const tags = post.categories?.map((c) => c.title) ?? [];

  return {
    title: post.title,
    description,
    metadataBase: new URL(BASE_URL),
    publisher: authors,
    keywords: tags,
    alternates: { canonical: BASE_URL + path },
    openGraph: {
      images: image,
      url: BASE_URL + path,
      title: socialTitle,
      description,
      type: "article",
      siteName: "The Babcock Torch",
      authors,
      tags,
      publishedTime: post.date,
    },
    twitter: {
      title: socialTitle,
      description,
      images: image,
      card: "summary_large_image",
    },
  };
};
