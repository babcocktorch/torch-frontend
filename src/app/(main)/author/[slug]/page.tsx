import { FeedItem } from "@/components/editorial/section-page";
import LoadMore from "@/components/general/load-more";
import { BASE_URL, PAGES } from "@/lib/constants";
import { SECTION_CARD_LABELS } from "@/lib/posts";
import { getAuthor, getAuthorMedia, getAuthorPosts } from "@/lib/requests";
import type { PostType } from "@/lib/types";
import { urlFor } from "@/lib/sanity.client";
import { Metadata } from "next";
import SanityImage from "@/components/general/sanity-image";
import { notFound } from "next/navigation";
import { PortableText } from "@portabletext/react";

export const dynamic = "force-dynamic";

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> => {
  const { slug } = await params;

  const author = await getAuthor(slug);

  if (!author) {
    return {
      title: "Author Not Found — The Babcock Torch",
    };
  }

  const authorImageUrl = author.image
    ? urlFor(author.image).width(800).height(800).quality(100).url()
    : `https://api.dicebear.com/9.x/lorelei-neutral/png?seed=${author.name}`;

  return {
    title: `${author.name} — The Babcock Torch`,
    metadataBase: new URL(BASE_URL),
    description: `Read articles by ${author.name} on The Babcock Torch.`,
    alternates: {
      canonical: BASE_URL + PAGES.author(slug),
    },
    openGraph: {
      images: authorImageUrl,
      url: BASE_URL + PAGES.author(slug),
      title: `${author.name} — The Babcock Torch`,
      description: `Read articles by ${author.name} on The Babcock Torch.`,
      type: "profile",
      siteName: "The Babcock Torch",
    },
    twitter: {
      title: `${author.name} — The Babcock Torch`,
      description: `Read articles by ${author.name} on The Babcock Torch.`,
      images: authorImageUrl,
      card: "summary",
    },
  };
};

/** Latest Articles or Latest Media: section in caps, headline, byline, standfirst. */
const AuthorList = ({ id, title, posts }: { id: string; title: string; posts: PostType[] }) => (
  <section id={id} className="scroll-mt-32">
    <h2 className="text-sm font-bold uppercase tracking-[0.18em] border-b-2 border-foreground pb-1.5">
      {title}
    </h2>
    <LoadMore>
      {posts.map((post) => (
        <FeedItem
          key={post._id}
          post={post}
          thumb="none"
          label={SECTION_CARD_LABELS[post.section]}
        />
      ))}
    </LoadMore>
  </section>
);

/**
 * A writer page: photo left, then the writing role in caps above the name
 * and a short bio. The role is the board they write for; any masthead
 * position belongs in the bio. Articles they wrote, then images credited
 * to them, ten at a time.
 */
const AuthorPage = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = await params;

  const author = await getAuthor(slug);
  if (!author) notFound();

  const [posts, media] = await Promise.all([
    getAuthorPosts(author.slug),
    getAuthorMedia(author._id),
  ]);

  const authorImageUrl = author.image
    ? urlFor(author.image).width(224).height(224).fit("crop").url()
    : `https://api.dicebear.com/9.x/lorelei-neutral/png?seed=${encodeURIComponent(author.name)}`;

  const isIPC =
    slug === "international-press-committee" ||
    slug === "ipc" ||
    author.name?.toLowerCase().includes("international press committee");

  return (
    <main className="w-full max-w-4xl mx-auto px-4 sm:px-6 my-8">
      <header className="flex flex-col md:flex-row md:items-center gap-4 md:gap-6 pb-8 border-b">
        <SanityImage
          src={authorImageUrl}
          alt={author.name}
          width={112}
          height={112}
          sizes="112px"
          className="w-24 h-24 md:w-28 md:h-28 shrink-0 rounded-full object-cover"
        />
        <div className="flex flex-col gap-2 min-w-0">
          {author.role && (
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              {author.role}
            </p>
          )}
          <h1 className="font-miller font-semibold text-3xl md:text-4xl leading-tight">
            {author.name}
          </h1>
          {author.bio && author.bio.length > 0 && (
            <div className="text-muted-foreground [&_a]:text-gold">
              <PortableText
                value={author.bio}
                components={{
                  block: { normal: ({ children }) => <p className="mb-2 last:mb-0">{children}</p> },
                }}
              />
            </div>
          )}
        </div>
      </header>

      {isIPC && (
        <div className="mt-8 p-4 sm:p-6 rounded-2xl bg-slate-900 text-white max-w-2xl border border-[#3157CC]/30 shadow-md">
          <span className="text-[10px] font-bold tracking-[0.2em] text-[#FFDC61] uppercase">
            BIMUN26 IPC Simulation
          </span>
          <h2 className="mt-2 text-base sm:text-lg font-semibold mb-2 font-miller text-white">
            About the International Press Committee (IPC)
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Articles published under this profile were produced by delegates of
            the International Press Committee at BIMUN26, simulating
            international press coverage. The work published here does not
            represent the official stance of the named press organizations or
            the editorial voice of <em>The Babcock Torch</em>.
          </p>
        </div>
      )}

      {posts.length > 0 && media.length > 0 && (
        <nav className="flex gap-6 mt-6 text-sm font-semibold">
          <a href="#articles" className="text-gold hover:underline">Jump to Articles</a>
          <a href="#media" className="text-gold hover:underline">Jump to Media</a>
        </nav>
      )}

      <div className="flex flex-col gap-12 mt-10">
        {posts.length > 0 && <AuthorList id="articles" title="Latest Articles" posts={posts} />}
        {media.length > 0 && <AuthorList id="media" title="Latest Media" posts={media} />}
        {posts.length === 0 && media.length === 0 && (
          <p className="text-muted-foreground text-center py-12">Nothing published yet.</p>
        )}
      </div>
    </main>
  );
};

export default AuthorPage;
