import Link from "next/link";
import { BASE_URL, PAGES } from "@/lib/constants";
import { pageMetadata } from "@/lib/metadata";
import { getSectionPosts } from "@/lib/requests";

export const dynamic = "force-dynamic";

const ENQUIRIES = "babcocktorch@gmail.com";

export const metadata = {
  ...pageMetadata({
    title: "Advertise with The Torch",
    description:
      "Reach the Babcock University community through The Babcock Torch: sponsored posts and display advertising.",
    path: PAGES.business,
  }),
  robots: { index: false },
};

const PRODUCTS = [
  {
    name: "Sponsored posts",
    body: "An article produced for your organisation and published at babcocktorch.com/sponsored/. It is labelled \"Paid Post by\" your name above the headline, set in its own template, and kept out of the homepage, section pages and Most Read. Social posts are prefaced \"From Our Advertiser:\".",
  },
  {
    name: "Display advertising",
    body: "A banner in the advertising slot on article pages, marked ADVERTISEMENT. No article, no byline and no listing anywhere on the site. Suits groups that want visibility without a sponsored post.",
  },
];

/**
 * The advertising page, linked from Advertise in the menu and footer.
 * proxy.ts also serves it at the root of business.babcocktorch.com if that
 * domain is ever pointed here, so links back to the newsroom are absolute.
 */
const BusinessPage = async () => {
  const portfolio = (await getSectionPosts("sponsored")).slice(0, 9);

  return (
    <main className="w-full max-w-5xl mx-auto px-6 my-10 lg:my-16 flex flex-col gap-14">
      <header className="flex flex-col gap-4 border-b-2 border-foreground pb-8">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">
          The Babcock Torch · Advertising
        </p>
        <h1 className="font-miller font-semibold text-4xl lg:text-6xl leading-tight">
          Reach the Babcock community.
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl">
          The Torch is Babcock University&apos;s student-led publication.
          Advertising is handled apart from the newsroom: our news and opinion
          teams are not involved in producing paid content, and advertisers
          have no say over our coverage.
        </p>
      </header>

      <section className="flex flex-col gap-6">
        <h2 className="text-sm font-bold uppercase tracking-[0.18em] border-b-2 border-foreground pb-1.5">
          What we offer
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:divide-x divide-border">
          {PRODUCTS.map((product) => (
            <div key={product.name} className="flex flex-col gap-2 md:px-6 md:first:pl-0">
              <h3 className="font-miller text-2xl font-semibold">{product.name}</h3>
              <p className="text-muted-foreground leading-relaxed">{product.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-sm font-bold uppercase tracking-[0.18em] border-b-2 border-foreground pb-1.5">
          Rates and enquiries
        </h2>
        <p className="text-muted-foreground max-w-2xl">
          Our rate card is available on request. Tell us who you are, what you
          would like to promote and when, and we will reply with rates and
          availability.
        </p>
        <a
          href={`mailto:${ENQUIRIES}?subject=Advertising enquiry`}
          className="self-start inline-flex items-center gap-2 bg-gold text-white px-6 py-3 rounded-full font-medium hover:bg-gold/90 transition-colors"
        >
          Email {ENQUIRIES}
        </a>
      </section>

      {portfolio.length > 0 && (
        <section className="flex flex-col gap-4">
          <h2 className="text-sm font-bold uppercase tracking-[0.18em] border-b-2 border-foreground pb-1.5">
            Recent sponsored work
          </h2>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {portfolio.map((post) => (
              <li key={post._id} className="flex flex-col gap-1">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-red-600">
                  Paid Post by {post.sponsor}
                </p>
                <Link
                  href={BASE_URL + PAGES.sponsoredPost(post.slug)}
                  className="font-miller text-lg font-semibold leading-snug hover:text-gold transition-colors"
                >
                  {post.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
};

export default BusinessPage;
