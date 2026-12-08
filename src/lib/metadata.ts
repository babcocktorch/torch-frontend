import type { Metadata } from "next";
import { BASE_URL, IMAGES, PAGES, SOCIAL_MEDIA } from "./constants";
import { postUrl, SECTION_LABELS, youtubeId } from "./posts";
import { urlFor } from "./sanity.client";
import type { PostType } from "./types";

export const SITE_NAME = "The Babcock Torch";
export const SITE_DESCRIPTION =
  "The Babcock Torch is Babcock University's independent, student-run newspaper: campus news, opinion, arts and multimedia.";

/**
 * The square logo. Pages without a photograph share it on a small
 * "summary" card: stretched to a wide card it would be cropped.
 */
const DEFAULT_IMAGE = {
  url: BASE_URL + IMAGES.logos.logo.src,
  width: IMAGES.logos.logo.width,
  height: IMAGES.logos.logo.height,
  alt: SITE_NAME,
};

/** Search engines may show the page but not list it; links are still followed. */
export const NOINDEX = { index: false, follow: true } as const;

/**
 * Metadata for a page that is not a post. The title is the page's own
 * name; the root layout's template adds " | The Babcock Torch".
 */
export const pageMetadata = ({
  title,
  description,
  path,
  image,
  noindex = false,
}: {
  title: string;
  description: string;
  path: string;
  /** A photograph for the share card, 1200 x 630 or larger. */
  image?: string;
  noindex?: boolean;
}): Metadata => {
  const url = BASE_URL + path;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: "website",
      siteName: SITE_NAME,
      locale: "en_NG",
      images: image ? { url: image, width: 1200, height: 630 } : DEFAULT_IMAGE,
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title,
      description,
      images: image ?? DEFAULT_IMAGE.url,
    },
    ...(noindex ? { robots: NOINDEX } : {}),
  };
};

const postImage = (post: PostType) =>
  post.mainImage?.asset
    ? urlFor(post.mainImage).width(1200).height(630).quality(90).url()
    : null;

const postDescription = (post: PostType) =>
  post.isSimulation
    ? `BIMUN26 International Press Committee simulation — ${post.description ?? ""}`.trim()
    : post.description;

/**
 * Metadata for a post page. Sponsored posts pass a social prefix so their
 * cards read "From Our Advertiser: ...".
 */
export const postMetadata = (
  post: PostType,
  path: string,
  { socialPrefix }: { socialPrefix?: string } = {},
): Metadata => {
  const url = BASE_URL + path;
  const description = postDescription(post);
  const socialTitle = socialPrefix ? `${socialPrefix} ${post.title}` : post.title;
  const image = postImage(post);
  const authors = (post.authors ?? []).map((a) => ({
    name: a.name,
    url: a.slug ? BASE_URL + PAGES.author(a.slug) : undefined,
  }));
  const tags = post.categories?.map((c) => c.title) ?? [];

  return {
    title: post.title,
    description,
    authors,
    keywords: tags,
    alternates: { canonical: url },
    openGraph: {
      title: socialTitle,
      description,
      url,
      type: "article",
      siteName: SITE_NAME,
      locale: "en_NG",
      images: image
        ? { url: image, width: 1200, height: 630, alt: post.mainImage?.alt || post.title }
        : DEFAULT_IMAGE,
      authors: authors.map((a) => a.url ?? a.name),
      tags,
      section: SECTION_LABELS[post.section],
      publishedTime: post.date,
      modifiedTime: post.updatedAt ?? post.date,
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title: socialTitle,
      description,
      images: image ?? DEFAULT_IMAGE.url,
    },
  };
};

/* ---------- Structured data (schema.org JSON-LD) ---------- */

const ORGANIZATION_ID = `${BASE_URL}/#organization`;

export const organizationJsonLd = () => ({
  "@context": "https://schema.org",
  "@type": "NewsMediaOrganization",
  "@id": ORGANIZATION_ID,
  name: SITE_NAME,
  url: BASE_URL,
  logo: {
    "@type": "ImageObject",
    url: DEFAULT_IMAGE.url,
    width: DEFAULT_IMAGE.width,
    height: DEFAULT_IMAGE.height,
  },
  description: SITE_DESCRIPTION,
  sameAs: SOCIAL_MEDIA.map((s) => s.url),
  publishingPrinciples: BASE_URL + PAGES.policy,
  masthead: BASE_URL + PAGES.masthead,
});

export const websiteJsonLd = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${BASE_URL}/#website`,
  name: SITE_NAME,
  url: BASE_URL,
  publisher: { "@id": ORGANIZATION_ID },
  potentialAction: {
    "@type": "SearchAction",
    target: `${BASE_URL}/search?q={search_term_string}`,
    "query-input": "required name=search_term_string",
  },
});

/**
 * NewsArticle for news, OpinionNewsArticle / ReviewNewsArticle where they
 * fit, VideoObject for videos. Sponsored posts declare themselves
 * AdvertiserContentArticle.
 */
export const articleJsonLd = (post: PostType) => {
  const url = BASE_URL + postUrl(post);
  const image = postImage(post);
  const type =
    post.section === "sponsored"
      ? "AdvertiserContentArticle"
      : post.section === "opinions"
        ? "OpinionNewsArticle"
        : "NewsArticle";

  const authors = (post.authors ?? []).map((a) => ({
    "@type": "Person",
    name: a.name,
    ...(a.slug ? { url: BASE_URL + PAGES.author(a.slug) } : {}),
  }));

  const article = {
    "@context": "https://schema.org",
    "@type": type,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    url,
    headline: post.title.slice(0, 110),
    description: postDescription(post),
    ...(image ? { image: [image] } : {}),
    datePublished: post.date,
    dateModified: post.updatedAt ?? post.date,
    articleSection: SECTION_LABELS[post.section],
    ...(post.categories?.length ? { keywords: post.categories.map((c) => c.title) } : {}),
    author: authors.length > 0 ? authors : { "@id": ORGANIZATION_ID },
    publisher: { "@id": ORGANIZATION_ID, "@type": "NewsMediaOrganization", name: SITE_NAME },
    isAccessibleForFree: true,
  };

  const videoId = post.multimediaType === "video" ? youtubeId(post.videoUrl) : null;
  if (videoId) {
    return [
      article,
      {
        "@context": "https://schema.org",
        "@type": "VideoObject",
        name: post.title,
        description: postDescription(post) || post.title,
        thumbnailUrl: image ?? DEFAULT_IMAGE.url,
        uploadDate: post.date,
        embedUrl: `https://www.youtube-nocookie.com/embed/${videoId}`,
        contentUrl: `https://www.youtube.com/watch?v=${videoId}`,
        url,
      },
    ];
  }
  return article;
};

export const breadcrumbJsonLd = (crumbs: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: crumbs.map((c, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: c.name,
    item: BASE_URL + c.path,
  })),
});
