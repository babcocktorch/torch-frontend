import Link from "next/link";
import { SubNav } from "@/components/editorial/section-banner";
import OpinionSubmission from "@/components/general/opinion-submission";
import { PAGES } from "@/lib/constants";
import { pageMetadata } from "@/lib/metadata";
import {
  OPINION_DESCRIPTIONS,
  OPINION_TYPE_ORDER,
  OPINIONS_EMAIL,
  opinionNav,
} from "@/lib/opinions";
import { OPINION_TYPE_LABELS } from "@/lib/posts";

export const metadata = pageMetadata({
  title: "About Opinions",
  description:
    "What The Babcock Torch publishes as editorials, op-eds and letters, and how to send one.",
  path: PAGES.opinionsAbout,
});

const SUBMITTING = [
  {
    title: "Op-eds",
    body: "A signed argument on something that matters at Babcock, from a student or member of staff. Up to three authors. Send the piece, your name, department and level, and a line on who you are.",
  },
  {
    title: "Letters to the editor",
    body: "A reply to something The Torch has published, under 250 words. Name the piece you are answering. Letters are signed; we do not print anonymous letters.",
  },
];

/** What the opinion types are and how to send one. Linked from the Opinions navigation. */
const OpinionsAboutPage = () => (
  <main className="w-full mb-12">
    <SubNav items={opinionNav("about")} />
    <div className="w-full max-w-2xl mx-auto px-6 my-10 lg:my-14 flex flex-col gap-10">
      <header className="flex flex-col gap-3">
        <h1 className="font-miller font-semibold text-4xl lg:text-5xl">About Opinions</h1>
        <p className="text-lg text-muted-foreground">
          The Opinions section is kept apart from the news pages. Pieces here
          argue a position; they are edited for accuracy and clarity, not for
          what they argue.
        </p>
      </header>

      <section className="flex flex-col gap-4">
        <h2 className="text-sm font-bold uppercase tracking-[0.18em] border-b-2 border-foreground pb-1.5">
          What we publish
        </h2>
        <dl className="flex flex-col gap-4">
          {OPINION_TYPE_ORDER.map((type) => (
            <div key={type}>
              <dt className="font-miller font-semibold text-xl">
                <Link href={PAGES.opinionType(type)} className="hover:text-gold transition-colors">
                  {OPINION_TYPE_LABELS[type]}
                </Link>
              </dt>
              <dd className="text-muted-foreground">{OPINION_DESCRIPTIONS[type]}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-sm font-bold uppercase tracking-[0.18em] border-b-2 border-foreground pb-1.5">
          How to submit
        </h2>
        {SUBMITTING.map((item) => (
          <div key={item.title}>
            <h3 className="font-miller font-semibold text-xl">{item.title}</h3>
            <p className="text-muted-foreground">{item.body}</p>
          </div>
        ))}
        <div className="flex flex-wrap items-center gap-4 pt-2">
          <OpinionSubmission
            trigger={
              <button className="inline-flex items-center rounded-full bg-gold px-5 py-2 text-sm font-semibold text-white hover:bg-gold/90 cursor-pointer">
                Submit your opinion
              </button>
            }
          />
          <a
            href={`mailto:${OPINIONS_EMAIL}?subject=Opinions`}
            className="text-sm underline underline-offset-4 hover:text-gold"
          >
            Or write to {OPINIONS_EMAIL}
          </a>
        </div>
      </section>
    </div>
  </main>
);

export default OpinionsAboutPage;
