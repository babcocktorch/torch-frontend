import { DONATE_URL, PAGES } from "@/lib/constants";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Donate",
  description:
    "The Babcock Torch is student-run and independent. Donations pay for the reporting.",
  path: PAGES.donate,
});

const USES = [
  "Hosting and running babcocktorch.com and the newsletter",
  "Cameras, recorders and the kit reporters and photographers need",
  "Getting reporters to the events and stories they cover",
  "Training new writers, editors and photographers",
];

const DonatePage = () => (
  <main className="w-full max-w-2xl mx-auto px-6 my-12 lg:my-20 flex flex-col gap-8">
    <header className="flex flex-col gap-3">
      <h1 className="font-miller font-semibold text-4xl lg:text-5xl">Support The Torch</h1>
      <p className="text-lg text-muted-foreground">
        The Babcock Torch is run entirely by students and is editorially
        independent. No one outside the newsroom decides what we cover.
      </p>
    </header>

    <section className="flex flex-col gap-3">
      <h2 className="text-sm font-bold uppercase tracking-[0.18em] border-b-2 border-foreground pb-1.5">
        What your money pays for
      </h2>
      <ul className="list-disc pl-6 flex flex-col gap-2">
        {USES.map((use) => (
          <li key={use}>{use}</li>
        ))}
      </ul>
      <p className="text-muted-foreground">
        Every gift, of any size, goes to keeping a record of Babcock that
        would otherwise go unkept. Donations do not buy coverage or influence
        over it.
      </p>
    </section>

    <div className="flex flex-col items-start gap-3">
      {DONATE_URL ? (
        <a
          href={DONATE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-gold text-white font-semibold px-10 py-4 text-lg hover:bg-gold/90 transition-colors"
        >
          Donate to The Torch
        </a>
      ) : (
        <a
          href="mailto:editor@babcocktorch.com?subject=Donating%20to%20The%20Torch"
          className="bg-gold text-white font-semibold px-10 py-4 text-lg hover:bg-gold/90 transition-colors"
        >
          Email us to give
        </a>
      )}
      <p className="text-sm text-muted-foreground">
        {DONATE_URL
          ? "Payments are handled securely by Paystack. You choose the amount."
          : "Online giving is coming soon."}
      </p>
    </div>
  </main>
);

export default DonatePage;
