import SanityImage from "@/components/general/sanity-image";
import ReadTracker from "@/components/general/read-tracker";
import { ShareButtons } from "@/components/general/share-post";
import { urlFor } from "@/lib/sanity.client";
import type { PostType, SharePostProps } from "@/lib/types";
import { cn } from "@/lib/utils";
import ArticleBody from "./article-body";
import ArticleFooter from "./article-footer";
import { ArticleByline, LongDate } from "./byline";
import ImageCredit from "./image-credit";
import Immersive from "./immersive";
import PhotoEssay from "./photo-essay";
import SeeMoreOn from "./see-more-on";

/**
 * Overlay header for photo essays: the photograph fills the screen with
 * the headline, byline and date over its lower-left corner. The nav bar
 * stays away until the reader scrolls.
 */
const OverlayHeader = ({ post }: { post: PostType }) => (
  <header>
    <Immersive />
    <div className="relative w-full h-svh min-h-[28rem] bg-black">
      {post.mainImage?.asset && (
        <SanityImage
          src={urlFor(post.mainImage).width(2400).quality(90).fit("max").auto("format").url()}
          alt={post.mainImage.alt || post.mainImage.caption || post.title}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      )}
      {/* Legibility fallback for frames that are not dark in the corner. */}
      <div className="absolute inset-x-0 bottom-0 h-2/3 bg-linear-to-t from-black/60 via-black/20 to-transparent" />
      <div className="absolute left-0 bottom-0 p-6 sm:p-10 lg:p-16 max-w-4xl text-white flex flex-col gap-3">
        <h1 className="font-miller font-semibold text-4xl sm:text-6xl leading-[1.05]">
          {post.title}
        </h1>
        <ArticleByline post={post} className="text-white [&_a]:text-white" />
        <LongDate date={post.date} className="text-white/90" />
      </div>
    </div>
    <ImageCredit image={post.mainImage} align="center" className="px-6" />
  </header>
);

/**
 * Feature header used by Arts pieces and standard photo essays: banner
 * photo, centred credit, centred headline and standfirst, then a
 * left-aligned byline and date with sharing at the right.
 */
const StandardHeader = ({
  post,
  share,
}: {
  post: PostType;
  share: SharePostProps;
}) => (
  <header>
    {post.mainImage?.asset && (
      <figure>
        <div className="relative w-full aspect-[16/9] md:aspect-[21/9] max-h-[75vh] overflow-hidden bg-muted">
          <SanityImage
            src={urlFor(post.mainImage).width(2400).quality(90).fit("max").auto("format").url()}
            alt={post.mainImage.alt || post.mainImage.caption || post.title}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <figcaption className="px-6">
          <ImageCredit image={post.mainImage} align="center" />
        </figcaption>
      </figure>
    )}

    <div className="max-w-4xl mx-auto px-6 text-center mt-10">
      <h1 className="text-masthead font-miller font-semibold text-4xl sm:text-5xl lg:text-6xl leading-[1.1]">
        {post.title}
      </h1>
      {post.description && (
        <p className="mt-5 font-miller italic text-lg sm:text-xl text-muted-foreground">
          {post.description}
        </p>
      )}
    </div>

    <div className="article-measure mx-auto px-6 mt-10 text-base lg:text-lg">
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-1">
          <ArticleByline post={post} />
          <LongDate date={post.date} />
        </div>
        <ShareButtons {...share} size="sm" />
      </div>
    </div>
  </header>
);

/** Arts pieces and photo essays. */
const FeatureArticle = ({
  post,
  share,
}: {
  post: PostType;
  share: SharePostProps;
}) => {
  const isPhotoEssay =
    post.section === "multimedia" && post.multimediaType === "photo-essay";
  const overlay = isPhotoEssay && post.headerStyle === "overlay";

  return (
    <main className={cn("w-full mb-12", !overlay && "mt-0 lg:mt-6")}>
      <article>
        {overlay ? (
          <OverlayHeader post={post} />
        ) : (
          <StandardHeader post={post} share={share} />
        )}

        {overlay && (
          <div className="article-measure mx-auto px-6 mt-8 flex justify-end">
            <ShareButtons {...share} size="sm" />
          </div>
        )}

        {isPhotoEssay ? (
          <div className="mt-10">
            {overlay && post.description && (
              <p className="article-measure mx-auto px-6 mb-12 font-miller italic text-lg sm:text-xl text-muted-foreground">
                {post.description}
              </p>
            )}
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
    </main>
  );
};

export default FeatureArticle;
