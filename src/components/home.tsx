import ContributorCTA from "@/components/general/contributor-cta";
import TipCard from "@/components/editorial/tip-card";
import { NewsGroup, StoryBlock } from "@/components/home/news-blocks";
import { MostRead, RailModule } from "@/components/home/rail";
import { IMAGES, PAGES } from "@/lib/constants";
import type { PostType } from "@/lib/types";

type HomeProps = {
  news: PostType[];
  opinions: PostType[];
  arts: PostType[];
  blogs: PostType[];
  editorsPickSlugs: string[];
  mostRead: PostType[];
};

const NEWS_GROUP_SIZE = 7;
const MORE_NEWS_SIZE = 7;

/**
 * The homepage carries News only. An editors' pick leads when one is set,
 * otherwise the newest story. On mobile the rail folds into the column in
 * the order the brief sets out, so its modules render in two places and
 * show at one breakpoint each.
 */
const Home = ({
  news,
  opinions,
  arts,
  blogs,
  editorsPickSlugs,
  mostRead,
}: HomeProps) => {
  const lead =
    editorsPickSlugs
      .map((slug) => news.find((post) => post.slug === slug))
      .find(Boolean) ?? news[0];
  const rest = news.filter((post) => post !== lead);
  const group = lead ? [lead, ...rest.slice(0, NEWS_GROUP_SIZE - 1)] : [];
  const more = rest.slice(NEWS_GROUP_SIZE - 1, NEWS_GROUP_SIZE - 1 + MORE_NEWS_SIZE);

  const opinionsModule = (
    <RailModule title="Opinions" href={PAGES.opinions} posts={opinions} />
  );
  const blogModule = <RailModule title="Blog" href={PAGES.blogs} posts={blogs} limit={4} />;

  return (
    <main className="w-full max-w-7xl flex flex-col py-8 gap-10 px-6">
      <div className="w-full grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_20rem] gap-10">
        <div className="flex flex-col gap-10 min-w-0">
          <NewsGroup posts={group} />
          <div className="lg:hidden">{opinionsModule}</div>
          <TipCard />
          <StoryBlock title="More News" href={PAGES.news} posts={more} />
        </div>

        <aside className="hidden lg:flex flex-col gap-10 lg:border-l lg:pl-6">
          {opinionsModule}
          <MostRead posts={mostRead} />
          {blogModule}
        </aside>
      </div>

      <StoryBlock title="Arts" href={PAGES.arts} posts={arts} wide />

      <div className="lg:hidden flex flex-col gap-10">
        <MostRead posts={mostRead} />
        {blogModule}
      </div>

      <ContributorCTA
        className="my-4"
        buttonText="Contribute Now"
        lineOne="Your Voice,"
        lineTwo="Your Platform."
        description="The Torch is built for student contributors. Pitch a story idea, submit an opinion piece, or report on campus news."
        bgImage={IMAGES.contributor_cta.src}
      />
    </main>
  );
};

export default Home;
