import ContributorCTA from "@/components/general/contributor-cta";
import OpinionBox from "@/components/editorial/opinion-box";
import TipCard from "@/components/editorial/tip-card";
import { NEWS_GROUP_SIZE, NewsGroup, StoryBlock } from "@/components/home/news-blocks";
import { MostRead, RailModule } from "@/components/home/rail";
import SponsoredBlock from "@/components/home/sponsored-block";
import { IMAGES, PAGES } from "@/lib/constants";
import type { PostType } from "@/lib/types";
import type { RailModuleId } from "../../sanity/schemas/taxonomy";

type HomeProps = {
  news: PostType[];
  opinions: PostType[];
  arts: PostType[];
  blogs: PostType[];
  sponsored: PostType[];
  rail: RailModuleId[];
  mostRead: PostType[];
};

const MORE_NEWS_SIZE = 7;
const MAIN_AND_RAIL = "w-full grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_20rem] gap-x-10";

/**
 * The front page: News leads, with the rail beside it in the order set in
 * the studio. On phones the rail folds into the column: its first module
 * under the top news, the rest after Arts.
 */
const Home = ({ news, opinions, arts, blogs, sponsored, rail, mostRead }: HomeProps) => {
  const group = news.slice(0, NEWS_GROUP_SIZE);
  const more = news.slice(NEWS_GROUP_SIZE, NEWS_GROUP_SIZE + MORE_NEWS_SIZE);

  const modules: Record<RailModuleId, React.ReactNode> = {
    opinions: <RailModule title="Opinions" href={PAGES.opinions} posts={opinions} />,
    mostRead: <MostRead posts={mostRead} />,
    blog: <RailModule title="Blog" href={PAGES.blogs} posts={blogs} limit={4} />,
    haveAnOpinion: <OpinionBox />,
  };
  const [firstModule, ...laterModules] = rail;

  return (
    <main className="w-full max-w-7xl flex flex-col py-8 gap-10 px-6">
      <h1 className="sr-only">The Babcock Torch: Babcock University&apos;s student newspaper</h1>
      <div className={MAIN_AND_RAIL}>
        <div className="flex flex-col gap-6 lg:gap-10 min-w-0">
          <NewsGroup posts={group} />
          {firstModule && <div className="lg:hidden">{modules[firstModule]}</div>}
          <TipCard />
          <StoryBlock title="More News" href={PAGES.news} posts={more} />
        </div>

        <aside className="hidden lg:flex flex-col gap-10 border-l pl-6">
          {rail.map((id) => (
            <div key={id}>{modules[id]}</div>
          ))}
        </aside>
      </div>

      <StoryBlock title="Arts" href={PAGES.arts} posts={arts} />

      {laterModules.length > 0 && (
        <div className="lg:hidden flex flex-col gap-10">
          {laterModules.map((id) => (
            <div key={id}>{modules[id]}</div>
          ))}
        </div>
      )}

      {sponsored.length > 0 && (
        <div className={MAIN_AND_RAIL}>
          <SponsoredBlock posts={sponsored} />
        </div>
      )}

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
