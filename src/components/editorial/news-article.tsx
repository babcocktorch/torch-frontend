import { toPlainText } from "@portabletext/react";
import SanityImage from "@/components/general/sanity-image";
import { HiCalendar } from "react-icons/hi";
import { BiSolidTime } from "react-icons/bi";
import ReadTracker from "@/components/general/read-tracker";
import { formatLongDate } from "@/lib/posts";
import { urlFor } from "@/lib/sanity.client";
import type { PostType, SharePostProps } from "@/lib/types";
import { readTime } from "@/lib/utils";
import AdSlot from "./ad-slot";
import ArticleBody from "./article-body";
import ArticleFooter from "./article-footer";
import ArticleSidebar from "./article-sidebar";
import { ArticleByline } from "./byline";
import ImageCredit from "./image-credit";
import LettersPrompt from "./letters-prompt";
import SectionLabel from "./section-label";
import SeeMoreOn from "./see-more-on";
import { SimulationBanner, SimulationDisclaimer } from "./simulation";

/**
 * News and opinion article: section label over a left-aligned headline,
 * a rule, the image at text-column width with its credit, then the byline
 * where the reader meets it, just before the opening paragraph.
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
    <main className="w-full max-w-7xl mx-auto px-6 my-8">
      {post.isSimulation && <SimulationBanner />}

      <article className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_18rem] gap-10">
        <div className="article-measure w-full mx-auto text-base lg:text-lg">
          <AdSlot className="mb-10" />

          <div className="flex items-center flex-wrap gap-4 text-muted-foreground text-sm">
            <div className="flex items-center gap-x-2">
              <HiCalendar />
              <time dateTime={post.date}>{formatLongDate(post.date)}</time>
            </div>
            <div className="flex items-center gap-x-2">
              <BiSolidTime />
              <span>{readTime(words)}</span>
            </div>
          </div>

          <header className="mt-6 mb-6">
            <SectionLabel post={post} className="mb-3" />
            <h1 className="font-miller font-semibold tracking-tight text-3xl sm:text-5xl sm:leading-[1.15]">
              {post.title}
            </h1>
            {post.description && (
              <p className="text-muted-foreground leading-relaxed mt-5">
                {post.description}
              </p>
            )}
          </header>

          <hr className="mb-6" />

          {post.mainImage?.asset && (
            <figure className="mb-6">
              <SanityImage
                src={urlFor(post.mainImage).width(1200).quality(90).fit("max").auto("format").url()}
                width={1200}
                height={750}
                alt={post.mainImage.alt || post.mainImage.caption || post.title}
                priority
                className="w-full h-auto"
              />
              <figcaption>
                <ImageCredit image={post.mainImage} />
              </figcaption>
            </figure>
          )}

          <ArticleByline post={post} className="mb-6" />

          <ArticleBody body={post.body} />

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
    </main>
  );
};

export default NewsArticle;
