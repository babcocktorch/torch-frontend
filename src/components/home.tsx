import { Fragment, type CSSProperties, type ReactNode } from "react";
import AdSlot from "@/components/editorial/ad-slot";
import OpinionBox from "@/components/editorial/opinion-box";
import TipCard from "@/components/editorial/tip-card";
import {
  ArtsRow,
  LEAD_BLOCK_SIZE,
  LeadBlock,
  NEWS_BLOCK_SIZE,
  NewsBlock,
} from "@/components/home/news-blocks";
import { BlogModule, MostRead, RailModule } from "@/components/home/rail";
import SponsoredBlock from "@/components/home/sponsored-block";
import { PAGES } from "@/lib/constants";
import type { Promo } from "@/lib/requests";
import type { PostType } from "@/lib/types";
import type { RailModuleId } from "../../sanity/schemas/taxonomy";

type HomeProps = {
  news: PostType[];
  opinions: PostType[];
  arts: PostType[];
  blogs: PostType[];
  sports: PostType[];
  sponsored: PostType[];
  rail: RailModuleId[];
  mostRead: PostType[];
  /** Homepage promos after the one in the top slot, for the slots between rows. */
  promos: Promo[];
};

/**
 * One row of the page: blocks in the main column, rail modules beside
 * them. One set of markup serves both layouts. On phones it is a single
 * column in DOM order, so the rail falls in after main block `railAfter`;
 * on desktop the main blocks take column one, row by row, and the rail
 * spans them in column two.
 */
type Row = { main: ReactNode[]; rail: ReactNode[]; railAfter: number };

const PageRow = ({ main, rail, railAfter }: Row) => {
  const span = Math.max(main.length, 1);
  const grid = {
    "--rows": span,
    // The last row absorbs any height the rail adds, so blocks stay together.
    "--tpl": `${"auto ".repeat(span - 1)}1fr`,
  } as CSSProperties;

  const mainCell = (block: ReactNode, i: number) => (
    <div
      key={`m${i}`}
      className="min-w-0 lg:col-start-1 lg:[grid-row:var(--row)]"
      style={{ "--row": i + 1 } as CSSProperties}
    >
      {block}
    </div>
  );

  return (
    <div
      className="w-full grid grid-cols-1 gap-y-10 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-x-10 lg:[grid-template-rows:var(--tpl)]"
      style={grid}
    >
      {main.slice(0, railAfter).map(mainCell)}
      {rail.length > 0 && (
        <aside className="flex flex-col gap-10 lg:col-start-2 lg:[grid-row:1/span_var(--rows)] lg:border-l lg:pl-6">
          {rail.map((item, i) => (
            <Fragment key={i}>{item}</Fragment>
          ))}
        </aside>
      )}
      {main.slice(railAfter).map((block, i) => mainCell(block, i + railAfter))}
    </div>
  );
};

/**
 * The front page, as rows: the lead block and MORE NEWS beside the first
 * rail modules; a second news block and SPONSORED CONTENT beside the next;
 * SPORTS beside the rest; ARTS across the foot. Rail modules are dealt to
 * the rows in the order set in the studio. Advertisements sit between
 * rows, never inside one, and only when a promo is running.
 */
const Home = ({
  news,
  opinions,
  arts,
  blogs,
  sports,
  sponsored,
  rail,
  mostRead,
  promos,
}: HomeProps) => {
  const leadPosts = news.slice(0, LEAD_BLOCK_SIZE);
  const morePosts = news.slice(LEAD_BLOCK_SIZE, LEAD_BLOCK_SIZE + NEWS_BLOCK_SIZE);
  const secondPosts = news.slice(
    LEAD_BLOCK_SIZE + NEWS_BLOCK_SIZE,
    LEAD_BLOCK_SIZE + NEWS_BLOCK_SIZE * 2,
  );

  const railModule = (id: RailModuleId): ReactNode => {
    switch (id) {
      case "opinions":
        return opinions.length ? (
          <RailModule key={id} title="Opinions" href={PAGES.opinions} posts={opinions} />
        ) : null;
      case "mostRead":
        return mostRead.length ? <MostRead key={id} posts={mostRead} /> : null;
      case "blog":
        return blogs.length ? <BlogModule key={id} href={PAGES.blogs} posts={blogs} /> : null;
      case "haveAnOpinion":
        return <OpinionBox key={id} />;
    }
  };
  const present = <T,>(items: (T | null | false)[]) => items.filter(Boolean) as T[];
  const [first, second, ...later] = rail.map(railModule);

  const rows: Row[] = [
    {
      main: present([
        leadPosts.length > 0 && <LeadBlock posts={leadPosts} />,
        morePosts.length > 0 && <NewsBlock title="More News" href={PAGES.news} posts={morePosts} />,
      ]),
      rail: present([first, <TipCard key="tip" />]),
      railAfter: 1,
    },
    {
      main: present([
        secondPosts.length > 0 && <NewsBlock posts={secondPosts} />,
        sponsored.length > 0 && <SponsoredBlock posts={sponsored} />,
      ]),
      rail: present([second]),
      railAfter: Infinity,
    },
    {
      main: present([
        sports.length > 0 && <NewsBlock title="Sports" href={PAGES.tag("sports")} posts={sports} />,
      ]),
      rail: present(later),
      railAfter: Infinity,
    },
  ];

  // A row with nothing in its main column hands its rail to the row above,
  // so the rail never stands beside an empty column.
  const shown: Row[] = [];
  for (const row of rows) {
    if (row.main.length > 0 || shown.length === 0) {
      shown.push({ ...row, rail: [...row.rail] });
    } else {
      shown[shown.length - 1].rail.push(...row.rail);
    }
  }

  const ad = (i: number) =>
    promos[i] ? <AdSlot key={`ad${i}`} promo={promos[i]} className="max-w-3xl mx-auto" /> : null;

  return (
    <main className="w-full max-w-7xl flex flex-col py-8 gap-10 px-6">
      <h1 className="sr-only">The Babcock Torch: Babcock University&apos;s student newspaper</h1>
      {shown.map((row, i) => (
        <Fragment key={i}>
          {i > 0 && ad(i - 1)}
          <PageRow {...row} railAfter={Math.min(row.railAfter, row.main.length)} />
        </Fragment>
      ))}
      <ArtsRow posts={arts} />
      {ad(shown.length - 1)}
    </main>
  );
};

export default Home;
