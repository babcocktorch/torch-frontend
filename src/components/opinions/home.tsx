import { IoArrowForward } from "react-icons/io5";
import SectionBanner, { BannerButton, SubNav } from "@/components/editorial/section-banner";
import OpinionBox from "@/components/editorial/opinion-box";
import ContributorCTA from "@/components/general/contributor-cta";
import OpinionSubmission from "@/components/general/opinion-submission";
import EditorsChoice from "@/components/opinions/editors-choice";
import Opinionists from "@/components/opinions/opinionists";
import { IMAGES, PAGES } from "@/lib/constants";
import { OPINION_TYPE_LABELS, opinionTypeOf } from "@/lib/posts";
import type { OpinionAuthor, PostType } from "@/lib/types";
import { FeaturedOpinion, OpinionGrid, OpinionTypeBlock } from "./opinion-card";

export const OPINION_TABS = [
  { id: "home", label: "Home" },
  { id: "editors-choice", label: "Editors' Choice" },
  { id: "opinionists", label: "Opinionists" },
] as const;

export type OpinionTab = (typeof OPINION_TABS)[number]["id"];

const tabHref = (tab: OpinionTab) =>
  tab === "home" ? PAGES.opinions : `${PAGES.opinions}?tab=${tab}`;

type OpinionsHomeProps = {
  tab: OpinionTab;
  opinions: PostType[];
  featured: PostType | null;
  editorsChoice: PostType[];
  authors: OpinionAuthor[];
};

const Empty = ({ children }: { children: React.ReactNode }) => (
  <p className="text-muted-foreground py-8">{children}</p>
);

const OpinionsHome = ({
  tab,
  opinions,
  featured,
  editorsChoice,
  authors,
}: OpinionsHomeProps) => {
  const rest = opinions.filter((o) => o !== featured);
  const latest = rest.slice(0, 3);
  // The per-type blocks continue past what the top grid already shows.
  const ofType = (type: string) =>
    rest.slice(3).filter((o) => opinionTypeOf(o) === type);

  return (
    <main className="w-full mb-8">
      <SubNav
        items={[
          { label: "Home", href: tabHref("home"), active: tab === "home" },
          ...(["editorial", "op-ed", "letter"] as const).map((type) => ({
            label: OPINION_TYPE_LABELS[type],
            href: PAGES.opinionType(type),
          })),
          ...OPINION_TABS.filter((t) => t.id !== "home").map((t) => ({
            label: t.label,
            href: tabHref(t.id),
            active: t.id === tab,
          })),
        ]}
      />

      <SectionBanner
        title="Opinions"
        action={
          <OpinionSubmission
            trigger={
              <BannerButton className="group">
                Submit Your Opinion
                <IoArrowForward className="group-hover:translate-x-1 transition-transform -rotate-45" />
              </BannerButton>
            }
          />
        }
      />

      <div className="px-6 max-w-7xl mx-auto">
        {tab === "home" &&
          (featured ? (
            <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_20rem] gap-10">
              <div className="flex flex-col gap-12 min-w-0">
                <FeaturedOpinion post={featured} />
                <OpinionGrid posts={latest} />
                {/* Editorials, Op Eds, Letters; a type with nothing yet stays hidden. */}
                {(["editorial", "op-ed", "letter"] as const).map((type) => (
                  <OpinionTypeBlock
                    key={type}
                    title={OPINION_TYPE_LABELS[type]}
                    href={PAGES.opinionType(type)}
                    posts={ofType(type)}
                  />
                ))}
              </div>
              <aside className="flex flex-col gap-10 lg:border-l lg:pl-6">
                <EditorsChoice posts={editorsChoice} />
                <OpinionBox />
              </aside>
            </div>
          ) : (
            <Empty>No opinions available at the moment.</Empty>
          ))}

        {tab === "editors-choice" &&
          (editorsChoice.length ? (
            <OpinionGrid posts={editorsChoice} />
          ) : (
            <Empty>The editors have not picked any pieces yet.</Empty>
          ))}

        {tab === "opinionists" && <Opinionists authors={authors} />}
      </div>

      <div className="w-full px-6 mt-12">
        <ContributorCTA
          opinion
          className="w-full max-w-7xl mx-auto"
          buttonText="Submit your Opinion"
          lineOne="Have an Opinion?"
          lineTwo="Make the Case."
          description="Argue a position. Challenge an idea. Respond to the moment or The School. The Torch Opinions section is open to student voices - edited, not censored."
          bgImage={IMAGES.contributor_cta_opinions.src}
        />
      </div>
    </main>
  );
};

export default OpinionsHome;
