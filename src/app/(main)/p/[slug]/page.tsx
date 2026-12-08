import { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import FeatureArticle from "@/components/editorial/feature-article";
import NewsArticle from "@/components/editorial/news-article";
import { BASE_URL, PAGES } from "@/lib/constants";
import { postMetadata, articleJsonLd } from "@/lib/metadata";
import { postUrl, usesFeatureHeader } from "@/lib/posts";
import { getPost, isArticlePublic } from "@/lib/requests";
import type { PostType } from "@/lib/types";
import JsonLd from "@/components/general/json-ld";

type Params = { params: Promise<{ slug: string }> };

/** Posts with their own namespace are never served from /p/. */
const belongsElsewhere = (post: PostType) => postUrl(post) !== PAGES.post(post.slug);

export const generateMetadata = async ({ params }: Params): Promise<Metadata> => {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post || post.section === "sponsored") return {};
  return postMetadata(post, postUrl(post));
};

const PostPage = async ({ params }: Params) => {
  const { slug } = await params;

  const [isPublic, post] = await Promise.all([isArticlePublic(slug), getPost(slug)]);
  if (!isPublic || !post) return notFound();

  if (post.section === "sponsored") return notFound();
  if (belongsElsewhere(post)) redirect(postUrl(post));

  const share = {
    title: post.title,
    url: BASE_URL + PAGES.post(post.slug),
    description: post.description,
    isSimulation: post.isSimulation,
  };

  return (
    <>
      <JsonLd data={articleJsonLd(post)} />
      {usesFeatureHeader(post) ? (
        <FeatureArticle post={post} share={share} />
      ) : (
        <NewsArticle post={post} share={share} />
      )}
    </>
  );
};

export default PostPage;
