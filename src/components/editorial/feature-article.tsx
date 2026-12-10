import SanityImage from "@/components/general/sanity-image";
import ReadTracker from "@/components/general/read-tracker";
import { ShareButtons } from "@/components/general/share-post";
import { urlFor } from "@/lib/sanity.client";
import type { PostType, SharePostProps } from "@/lib/types";
import { cn } from "@/lib/utils";
import ArticleBody from "./article-body";
import ArticleFooter from "./article-footer";
import { ArticleByline, LongDate } from "./byline";
import ContributorNote from "./contributor-note";
import ImageCredit from "./image-credit";
import PhotoEssay from "./photo-essay";
import ArticleEnd from "./article-end";
import SeeMoreOn from "./see-more-on";
import { isPhotoEssay as photoEssay } from "@/lib/posts";

const openerSrc = (post: PostType) =>
  urlFor(post.mainImage!).width(2400).quality(90).fit("max").auto("format").url();

/**
 * The full-screen opening image: the whole first screen, nothing above
 * it. The data-fullscreen-opener marker is server-rendered, so CSS in
 * globals.css hides the site header, navigation and top ad slot from the
 * first paint, with no flash; the header slides in once the reader
 * scrolls past the image (see header.tsx).
 *
 * The title goes over the image's lower-left corner ("overlay") or
 * directly beneath it, per post.
 */
const FullScreenOpener = ({
  post,
  share,
  overlay,
}: {
  post: PostType;
  share: SharePostProps;
  overlay: boolean;
}) => (
  <header>
    <div data-fullscreen-opener className="relative w-full h-svh bg-black">
      <SanityImage
        src={openerSrc(post)}
        alt={post.mainImage?.alt || post.mainImage?.caption || post.title}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      {overlay && (
        <>
          {/* Legibility fallback for frames that are not dark in the corner. */}
          <div className="absolute inset-x-0 bottom-0 h-2/3 bg-linear-to-t from-black/60 via-black/20 to-transparent" />
          <div className="absolute left-0 bottom-0 p-6 sm:p-10 lg:p-16 max-w-4xl text-white flex flex-col gap-3">
            <h1 className="font-miller font-semibold text-4xl sm:text-6xl leading-[1.05]">
              {post.title}
            </h1>
            <ArticleByline post={post} className="text-white [&_a]:text-white" />
            <LongDate date={post.date} className="text-white/90" />
          </div>
        </>
      )}
    </div>
    <ImageCredit image={post.mainImage} align="center" className="px-6" />
    {overlay ? (
      <div className="article-measure mx-auto px-6 mt-8 flex items-start gap-4">
        <ContributorNote post={post} className="mt-0" />
        <div className="ml-auto">
          <ShareButtons {...share} size="sm" />
        </div>
      </div>
    ) : (
      <TitleBlock post={post} share={share} />
    )}
  </header>
);

/** Centred headline and dek, then the byline and date with sharing at the right. */
const TitleBlock = ({ post, share }: { post: PostType; share: SharePostProps }) => (
  <>
    <div className="max-w-4xl mx-auto px-6 text-center mt-10">
      <h1 className="text-masthead font-miller font-semibold text-4xl sm:text-5xl lg:text-6xl leading-[1.1]">
        {post.title}
      </h1>
      {post.dek && (
        <p className="mt-5 font-miller italic text-lg sm:text-xl text-muted-foreground">
          {post.dek}
        </p>
      )}
    </div>
    <div className="article-measure mx-auto px-6 mt-10 text-base lg:text-lg">
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-1">
          <ArticleByline post={post} />
          <ContributorNote post={post} />
          <LongDate date={post.date} />
        </div>
        <ShareButtons {...share} size="sm" />
      </div>
    </div>
  </>
);

/** Multimedia posts with the full-screen opening image: photo essays unless switched off. */
const FeatureArticle = ({
  post,
  share,
}: {
  post: PostType;
  share: SharePostProps;
}) => {
  const isPhotoEssay = photoEssay(post);
  // Without a main image there is nothing to open on: plain title header.
  const opener = !!post.mainImage?.asset;

  return (
    <main className={cn("w-full mb-12", !opener && "mt-6")}>
      <article>
        {opener ? (
          <FullScreenOpener post={post} share={share} overlay={post.headerStyle === "overlay"} />
        ) : (
          <header>
            <TitleBlock post={post} share={share} />
          </header>
        )}

        {isPhotoEssay ? (
          <div className="mt-10">
            <PhotoEssay blocks={post.photoEssay} />
          </div>
        ) : (
          <div className="article-measure mx-auto px-6 mt-8 text-base lg:text-lg">
            <ArticleBody body={post.body} dropCap />
          </div>
        )}

        <div className="article-measure mx-auto px-6 text-base lg:text-lg">
          <SeeMoreOn post={post} />
          <ArticleFooter share={share} />
        </div>

        <ReadTracker slug={post.slug} />
      </article>

      <ArticleEnd post={post} />
    </main>
  );
};

export default FeatureArticle;
