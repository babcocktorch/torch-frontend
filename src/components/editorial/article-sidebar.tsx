import Link from "next/link";
import FeaturedPosts from "@/components/general/featured-posts";
import SharePost from "@/components/general/share-post";
import { PAGES } from "@/lib/constants";
import { authorsWithRoles } from "@/lib/posts";
import { urlFor } from "@/lib/sanity.client";
import type { PostType, SharePostProps } from "@/lib/types";

/**
 * Right-hand column beside news and opinion articles. It never runs past
 * the article: see .article-rail in globals.css.
 */
const ArticleSidebar = ({
  post,
  share,
}: {
  post: PostType;
  share: SharePostProps;
}) => {
  const authors = authorsWithRoles(post);

  return (
    <div className="relative">
      <aside className="article-rail flex flex-col gap-y-6">
        {authors.length > 0 && (
          <section className="border-b pb-6">
            <p className="text-muted-foreground text-sm">Written By</p>
            {authors.map((a) => (
              <address
                className="flex items-center gap-x-3 mt-4 not-italic"
                key={a._id ?? a.name}
              >
                <img
                  src={
                    a.image
                      ? urlFor(a.image).width(80).height(80).url()
                      : `https://api.dicebear.com/9.x/lorelei-neutral/png?seed=${encodeURIComponent(a.name || "Unknown")}`
                  }
                  alt={a.name}
                  width={40}
                  height={40}
                  className="w-10 h-10 rounded-full object-cover border"
                />
                <div rel="author">
                  {a.slug ? (
                    <Link
                      href={PAGES.author(a.slug)}
                      className="font-medium tracking-tight hover:text-gold transition-colors"
                    >
                      {a.name}
                    </Link>
                  ) : (
                    <p className="font-medium tracking-tight">{a.name}</p>
                  )}
                  {a.role && (
                    <p className="text-xs text-muted-foreground">{a.role}</p>
                  )}
                </div>
              </address>
            ))}
          </section>
        )}

        <SharePost {...share} />
        <FeaturedPosts slug={post.slug} />
      </aside>
    </div>
  );
};

export default ArticleSidebar;
