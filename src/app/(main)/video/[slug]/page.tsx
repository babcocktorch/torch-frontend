import type { Metadata } from "next";
import ArticleFooter from "@/components/editorial/article-footer";
import { ArticleByline, LongDate } from "@/components/editorial/byline";
import ContributorNote from "@/components/editorial/contributor-note";
import ReadTracker from "@/components/general/read-tracker";
import { PAGES } from "@/lib/constants";
import { postMetadata, articleJsonLd } from "@/lib/metadata";
import { loadPostFor, shareFor } from "@/lib/post-page";
import { youtubeId } from "@/lib/posts";
import { getPost } from "@/lib/requests";
import JsonLd from "@/components/general/json-ld";

type Params = { params: Promise<{ slug: string }> };

export const generateMetadata = async ({ params }: Params): Promise<Metadata> => {
  const post = await getPost((await params).slug);
  return post ? postMetadata(post, PAGES.video(post.slug)) : {};
};

/** Headline, rule, byline, the player, then the standard footer. */
const VideoPage = async ({ params }: Params) => {
  const post = await loadPostFor((await params).slug, PAGES.video);
  const id = youtubeId(post.videoUrl);

  return (
    <main className="w-full max-w-5xl mx-auto px-6 my-8 lg:my-12">
      <JsonLd data={articleJsonLd(post)} />
      <article>
        <h1 className="font-miller font-semibold text-3xl sm:text-4xl lg:text-5xl leading-tight">
          {post.title}
        </h1>
        <hr className="my-5" />
        <div className="flex flex-col gap-1 mb-6">
          <ArticleByline post={post} />
          <ContributorNote post={post} />
          <LongDate date={post.date} />
        </div>

        {id ? (
          <div className="relative w-full aspect-video bg-black">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${id}`}
              title={post.title}
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="absolute inset-0 w-full h-full"
            />
          </div>
        ) : (
          <p className="text-muted-foreground">This video is unavailable.</p>
        )}

        {post.description && (
          <p className="mt-4 text-muted-foreground max-w-3xl">{post.description}</p>
        )}

        <ArticleFooter share={shareFor(post)} />
        <ReadTracker slug={post.slug} />
      </article>
    </main>
  );
};

export default VideoPage;
