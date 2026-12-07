import SanityImage from "@/components/general/sanity-image";
import Link from "next/link";
import { IoArrowForward } from "react-icons/io5";
import { CardByline } from "@/components/editorial/byline";
import SectionLabel from "@/components/editorial/section-label";
import SectionBanner, {
  BannerButton,
  SubNav,
  type SubNavItem,
} from "@/components/editorial/section-banner";
import IdeaSubmission from "@/components/general/idea-submission";
import { LeadStory } from "@/components/home/stories";
import { postUrl } from "@/lib/posts";
import { urlFor } from "@/lib/sanity.client";
import type { PostType } from "@/lib/types";

/** A listing row: headline, byline and standfirst with a thumbnail. */
export const FeedItem = ({
  post,
  showSection = false,
}: {
  post: PostType;
  /** Print the section label above the headline, for mixed listings. */
  showSection?: boolean;
}) => (
  <article className="flex gap-5 py-6 border-b border-border last:border-b-0">
    <div className="flex-1 flex flex-col gap-2 min-w-0">
      {showSection && <SectionLabel post={post} className="text-[11px]" />}
      <h3 className="font-miller font-semibold text-lg lg:text-xl leading-snug">
        <Link href={postUrl(post)} className="hover:text-gold transition-colors">
          {post.title}
        </Link>
      </h3>
      <CardByline post={post} />
      {post.description && (
        <p className="text-sm lg:text-base text-muted-foreground leading-relaxed line-clamp-3">
          {post.description}
        </p>
      )}
    </div>
    {post.mainImage?.asset && (
      <Link
        href={postUrl(post)}
        className="relative shrink-0 w-28 sm:w-44 aspect-[3/2] overflow-hidden bg-muted"
      >
        <SanityImage
          src={urlFor(post.mainImage).width(400).height(267).fit("crop").auto("format").url()}
          alt={post.mainImage.alt || post.title}
          fill
          sizes="11rem"
          className="object-cover"
        />
      </Link>
    )}
  </article>
);

/** Lead story, then the rest in reverse-chronological rows. */
export const SectionFeed = ({
  posts,
  empty = "Nothing published here yet.",
}: {
  posts: PostType[];
  empty?: string;
}) => {
  const [lead, ...rest] = posts;
  if (!lead) return <p className="text-muted-foreground py-8">{empty}</p>;

  return (
    <div className="flex flex-col gap-4">
      <LeadStory post={lead} priority />
      <div className="border-t border-border mt-4">
        {rest.map((post) => (
          <FeedItem key={post._id} post={post} />
        ))}
      </div>
    </div>
  );
};

/** Banner action that opens the pitch form. */
export const PitchButton = ({ label }: { label: string }) => (
  <IdeaSubmission
    trigger={
      <BannerButton className="group">
        {label}
        <IoArrowForward className="group-hover:translate-x-1 transition-transform -rotate-45" />
      </BannerButton>
    }
  />
);

/**
 * The shared section landing layout: sub-navigation, banner, then the
 * feed in the article column with an optional rail.
 */
const SectionPage = ({
  title,
  subNav,
  action,
  intro,
  rail,
  children,
}: {
  title: string;
  subNav?: SubNavItem[];
  action?: React.ReactNode;
  intro?: React.ReactNode;
  rail?: React.ReactNode;
  children: React.ReactNode;
}) => (
  <main className="w-full mb-12">
    {subNav && subNav.length > 0 && <SubNav items={subNav} />}
    <SectionBanner title={title} action={action} />
    <div className="px-6 max-w-7xl mx-auto">
      {intro && <div className="mb-8 max-w-2xl text-muted-foreground">{intro}</div>}
      {rail ? (
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_20rem] gap-10">
          <div className="min-w-0">{children}</div>
          <aside className="flex flex-col gap-10 lg:border-l lg:pl-6">{rail}</aside>
        </div>
      ) : (
        <div className="max-w-4xl">{children}</div>
      )}
    </div>
  </main>
);

export default SectionPage;
