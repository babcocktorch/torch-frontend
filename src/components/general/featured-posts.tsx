import SanityImage from "@/components/general/sanity-image";
import Link from "next/link";
import { getFeaturedPosts } from "@/lib/requests";
import { postUrl } from "@/lib/posts";
import { urlFor } from "@/lib/sanity.client";
import type { PostType } from "@/lib/types";

const FeaturedItem = ({ post }: { post: PostType }) => (
  <Link href={postUrl(post)} className="flex flex-col gap-3 p-3 rounded-lg border group">
    {post.mainImage?.asset ? (
      <SanityImage
        src={urlFor(post.mainImage).width(576).height(384).fit("crop").auto("format").url()}
        width={288}
        height={192}
        alt={post.mainImage.alt || post.title}
        loading="lazy"
        className="w-full h-auto aspect-[3/2] object-cover rounded-sm"
      />
    ) : null}
    <h4 className="font-miller text-lg font-medium group-hover:text-gold transition-colors">
      {post.title}
    </h4>
    {post.description && (
      <p className="standfirst text-muted-foreground line-clamp-2">{post.description}</p>
    )}
  </Link>
);

/**
 * The featured column beside an article, as separate items so the rail
 * can drop whichever ones fall past the end of the article. The heading
 * travels with the first item. Sponsored work never appears here.
 */
const FeaturedPosts = async ({ slug }: { slug: string }) => {
  const [first, ...rest] = await getFeaturedPosts(slug);
  if (!first) return null;

  return (
    <>
      <section>
        <h3 className="lg:text-lg font-semibold tracking-tight mb-4">Featured</h3>
        <FeaturedItem post={first} />
      </section>
      {rest.map((post) => (
        <div key={post._id}>
          <FeaturedItem post={post} />
        </div>
      ))}
    </>
  );
};

export default FeaturedPosts;
