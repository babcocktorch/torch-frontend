import SanityImage from "@/components/general/sanity-image";
import Link from "next/link";
import { getFeaturedPosts } from "@/lib/requests";
import { postUrl } from "@/lib/posts";
import { urlFor } from "@/lib/sanity.client";

/** Featured posts beside an article. Sponsored work never appears here. */
const FeaturedPosts = async ({ slug }: { slug: string }) => {
  const posts = await getFeaturedPosts(slug);
  if (posts.length === 0) return null;

  return (
    <section className="border-b pb-6">
      <h3 className="lg:text-lg font-semibold tracking-tight mb-4">Featured</h3>
      <div className="flex flex-col gap-4">
        {posts.map((post) => (
          <Link
            key={post._id}
            href={postUrl(post)}
            className="flex flex-col gap-3 p-3 rounded-lg border group"
          >
            {post.mainImage?.asset ? (
              <SanityImage
                src={urlFor(post.mainImage).width(400).height(230).fit("crop").auto("format").url()}
                width={400}
                height={230}
                alt={post.mainImage.alt || post.title}
                loading="lazy"
                className="w-full h-auto rounded-sm"
              />
            ) : null}
            <h4 className="font-miller text-lg font-medium group-hover:text-gold transition-colors">
              {post.title}
            </h4>
            {post.description && (
              <p className="text-muted-foreground text-sm line-clamp-2">
                {post.description}
              </p>
            )}
          </Link>
        ))}
      </div>
    </section>
  );
};

export default FeaturedPosts;
