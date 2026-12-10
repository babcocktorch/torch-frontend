import type { Metadata } from "next";
import ArticleFooter from "@/components/editorial/article-footer";
import { ArticleByline, LongDate } from "@/components/editorial/byline";
import ContributorNote from "@/components/editorial/contributor-note";
import ImageCredit from "@/components/editorial/image-credit";
import ReadTracker from "@/components/general/read-tracker";
import { PAGES } from "@/lib/constants";
import { postMetadata, articleJsonLd } from "@/lib/metadata";
import { loadPostFor, shareFor } from "@/lib/post-page";
import { urlFor } from "@/lib/sanity.client";
import { getPost } from "@/lib/requests";
import JsonLd from "@/components/general/json-ld";

type Params = { params: Promise<{ slug: string }> };

export const generateMetadata = async ({ params }: Params): Promise<Metadata> => {
  const post = await getPost((await params).slug);
  return post ? postMetadata(post, PAGES.image(post.slug)) : {};
};

/** A single frame: headline, byline, the image, then the footer. */
const ImagePage = async ({ params }: Params) => {
  const post = await loadPostFor((await params).slug, PAGES.image);

  return (
    <main className="w-full max-w-5xl mx-auto px-6 my-8 lg:my-12">
      <JsonLd data={articleJsonLd(post)} />
      <article>
        <h1 className="font-miller font-semibold text-3xl sm:text-4xl lg:text-5xl leading-tight">
          {post.title}
        </h1>
        <div className="flex flex-col gap-1 mt-4 mb-6">
          <ArticleByline post={post} />
          <ContributorNote post={post} />
          <LongDate date={post.date} />
        </div>

        {post.mainImage?.asset && (
          <figure>
            <img
              src={urlFor(post.mainImage).width(2000).quality(90).fit("max").auto("format").url()}
              alt={post.mainImage.alt || post.mainImage.caption || post.title}
              className="w-full h-auto"
            />
            <figcaption>
              <ImageCredit image={post.mainImage} align="center" />
            </figcaption>
          </figure>
        )}

        <ArticleFooter share={shareFor(post)} />
        <ReadTracker slug={post.slug} />
      </article>
    </main>
  );
};

export default ImagePage;
