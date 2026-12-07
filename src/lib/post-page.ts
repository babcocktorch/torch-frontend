import { notFound, redirect } from "next/navigation";
import { BASE_URL } from "@/lib/constants";
import { postUrl } from "@/lib/posts";
import { getPost, isArticlePublic } from "@/lib/requests";
import type { PostType, SharePostProps } from "@/lib/types";

/**
 * Loads a public post for a route that serves one kind of post, sending
 * any other kind to its own address. 404s when the post is not public.
 */
export const loadPostFor = async (
  slug: string,
  path: (slug: string) => string,
): Promise<PostType> => {
  const [isPublic, post] = await Promise.all([isArticlePublic(slug), getPost(slug)]);
  if (!isPublic || !post) notFound();
  if (postUrl(post) !== path(post.slug)) redirect(postUrl(post));
  return post;
};

export const shareFor = (
  post: PostType,
  prefix?: string,
): SharePostProps => ({
  title: post.title,
  url: BASE_URL + postUrl(post),
  description: post.description,
  isSimulation: post.isSimulation,
  prefix,
});
