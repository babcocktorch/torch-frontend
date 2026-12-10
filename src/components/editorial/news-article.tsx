import { toPlainText } from "@portabletext/react";
import SanityImage from "@/components/general/sanity-image";
import { SIZES } from "@/lib/image-sizes";
import { HiCalendar } from "react-icons/hi";
import { BiSolidTime } from "react-icons/bi";
import ReadTracker from "@/components/general/read-tracker";
import { formatLongDate, isPhotoEssay } from "@/lib/posts";
import { urlFor } from "@/lib/sanity.client";
import type { PostType, SharePostProps } from "@/lib/types";
import { readTime } from "@/lib/utils";
import ArticleBody from "./article-body";
import ArticleEnd from "./article-end";
import ArticleFooter from "./article-footer";
import ArticleSidebar from "./article-sidebar";
import { ArticleByline } from "./byline";
import ContributorNote from "./contributor-note";
import ImageCredit from "./image-credit";
import LettersPrompt from "./letters-prompt";
import PhotoEssay from "./photo-essay";
import SectionLabel from "./section-label";
import SeeMoreOn from "./see-more-on";
import { SimulationBanner, SimulationDisclaimer } from "./simulation";

/**
 * The standard article, used by every section unless a post asks for the
 * feature header: section label, headline (and an Arts dek), a rule, the
 * image with its caption and credit, byline, date, then the body. The
 * standfirst is for cards and sharing, so it is not repeated here.
 */
const NewsArticle = ({
  post,
  share,
}: {
  post: PostType;
  share: SharePostProps;
}) => {
  const words = toPlainText(post.body || []);

  return (
    <main className="w-full mb-12">
      <div className="w-full max-w-7xl mx-auto px-6 mt-4">
        {post.isSimulation && <SimulationBanner />}

        <article className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_18rem] gap-10">
          <div className="article-measure w-full mx-auto text-base lg:text-lg">
            <header className="mt-2 mb-6">
              <SectionLabel post={post} className="mb-3" />
              <h1 className="font-miller font-semibold tracking-tight text-3xl sm:text-5xl sm:leading-[1.15]">
                {post.title}
              </h1>
              {post.dek && (
                <p className="mt-4 font-miller italic text-lg sm:text-xl text-muted-foreground">
                  {post.dek}
                </p>
              )}
            </header>

            <hr className="mb-6" />

            {post.mainImage?.asset && (
              <figure className="mb-6">
                <SanityImage
                  src={urlFor(post.mainImage).width(1296).quality(90).fit("max").auto("format").url()}
                  width={648}
                  height={405}
                  sizes={SIZES.body}
                  alt={post.mainImage.alt || post.mainImage.caption || post.title}
                  priority
                  className="w-full h-auto"
                />
                <figcaption>
                  <ImageCredit image={post.mainImage} />
                </figcaption>
              </figure>
            )}

            <ArticleByline post={post} />
            <ContributorNote post={post} />

            <div className="flex items-center flex-wrap gap-4 text-muted-foreground text-sm mt-2 mb-8">
              <div className="flex items-center gap-x-2">
                <HiCalendar />
                <time dateTime={post.date}>{formatLongDate(post.date)}</time>
              </div>
              {words && (
                <div className="flex items-center gap-x-2">
                  <BiSolidTime />
                  <span>{readTime(words)}</span>
                </div>
              )}
            </div>

            {isPhotoEssay(post) ? (
              <PhotoEssay blocks={post.photoEssay} />
            ) : (
              <ArticleBody body={post.body} />
            )}

            {post.isSimulation && <SimulationDisclaimer />}

            <SeeMoreOn post={post} />

            {post.section === "opinions" && (
              <LettersPrompt title={post.title} url={share.url} />
            )}

            <ArticleFooter share={share} />

            <ReadTracker slug={post.slug} />
          </div>

          <ArticleSidebar post={post} share={share} />
        </article>
      </div>

      <ArticleEnd post={post} />
    </main>
  );
};

export default NewsArticle;
