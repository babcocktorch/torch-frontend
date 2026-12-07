import type { Metadata } from "next";
import SanityImage from "@/components/general/sanity-image";
import ArticleBody from "@/components/editorial/article-body";
import ImageCredit from "@/components/editorial/image-credit";
import { ShareButtons } from "@/components/general/share-post";
import { BUSINESS_URL, PAGES } from "@/lib/constants";
import { postMetadata } from "@/lib/metadata";
import { loadPostFor, shareFor } from "@/lib/post-page";
import { formatLongDate } from "@/lib/posts";
import { urlFor } from "@/lib/sanity.client";
import { getPost } from "@/lib/requests";

type Params = { params: Promise<{ slug: string }> };

const SOCIAL_PREFIX = "From Our Advertiser:";

export const generateMetadata = async ({ params }: Params): Promise<Metadata> => {
  const post = await getPost((await params).slug);
  if (!post) return {};
  return {
    ...postMetadata(post, PAGES.sponsoredPost(post.slug), { socialPrefix: SOCIAL_PREFIX }),
    robots: { index: false },
  };
};

/**
 * Paid posts: their own namespace, "Paid Post by" above the headline in
 * red, a tinted template, and no newsroom byline.
 */
const SponsoredPostPage = async ({ params }: Params) => {
  const post = await loadPostFor((await params).slug, PAGES.sponsoredPost);
  const share = shareFor(post, SOCIAL_PREFIX);

  return (
    <main className="w-full bg-stone-100 dark:bg-stone-900 border-y-4 border-red-600">
      <article className="max-w-3xl mx-auto px-6 py-10 lg:py-14">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-600">
          Paid Post by{" "}
          {post.sponsorUrl ? (
            <a href={post.sponsorUrl} target="_blank" rel="sponsored noopener" className="hover:underline">
              {post.sponsor}
            </a>
          ) : (
            post.sponsor
          )}
        </p>
        <h1 className="mt-3 font-miller font-semibold text-3xl sm:text-4xl lg:text-5xl leading-tight">
          {post.title}
        </h1>
        {post.description && (
          <p className="mt-4 text-lg text-muted-foreground">{post.description}</p>
        )}
        <div className="mt-5 flex items-center justify-between gap-4 text-sm text-muted-foreground">
          <time dateTime={post.date}>{formatLongDate(post.date)}</time>
          <ShareButtons {...share} size="sm" />
        </div>

        {post.mainImage?.asset && (
          <figure className="mt-8">
            <div className="relative w-full aspect-[16/10] overflow-hidden bg-muted">
              <SanityImage
                src={urlFor(post.mainImage).width(1600).quality(90).fit("max").auto("format").url()}
                alt={post.mainImage.alt || post.title}
                fill
                priority
                sizes="(min-width: 768px) 48rem, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption>
              <ImageCredit image={post.mainImage} />
            </figcaption>
          </figure>
        )}

        <div className="mt-8 text-base lg:text-lg">
          <ArticleBody body={post.body} />
        </div>

        <aside className="mt-12 border-t border-red-600/40 pt-5 text-sm text-muted-foreground">
          This content was paid for by {post.sponsor} and produced for them.
          The Babcock Torch&apos;s news and opinion teams were not involved in
          its production.{" "}
          <a href={BUSINESS_URL} className="text-red-600 hover:underline">
            Advertise with The Torch
          </a>
          .
        </aside>
      </article>
    </main>
  );
};

export default SponsoredPostPage;
