import { ADVERTISE_URL, BUSINESS_URL, PAGES } from "@/lib/constants";
import { OPINIONS_EMAIL } from "@/lib/opinions";

/**
 * A footer link. `tag` links appear only once that tag exists in the
 * studio, so a column fills in as the desks are set up. `action: "tip"`
 * opens the anonymous tip form instead of navigating.
 */
export type FooterLink =
  | { label: string; href: string; tag?: string }
  | { label: string; action: "tip" };

export type FooterColumn = { heading: string; links: FooterLink[] };

/**
 * One column per section, its sub-sections beneath it, then the service
 * columns. The footer doubles as a sitemap. News and Sports wait on the
 * masthead restructuring: their columns exist and stay empty until then.
 */
export const SECTION_COLUMNS: FooterColumn[] = [
  { heading: "News", links: [] },
  {
    heading: "Opinions",
    links: [
      { label: "Editorials", href: PAGES.opinionType("editorial") },
      { label: "Op-Eds", href: PAGES.opinionType("op-ed") },
      { label: "Letters", href: PAGES.opinionType("letter") },
    ],
  },
  {
    heading: "Arts",
    links: [
      { label: "Theatre", href: PAGES.tag("theatre"), tag: "theatre" },
      { label: "Music", href: PAGES.tag("music"), tag: "music" },
      { label: "Culture", href: PAGES.tag("culture"), tag: "culture" },
    ],
  },
  {
    heading: "Communities",
    links: [{ label: "Inside The Circle", href: PAGES.communities }],
  },
  {
    heading: "Blogs",
    links: [
      { label: "Features", href: PAGES.tag("features"), tag: "features" },
      { label: "Around Campus", href: PAGES.tag("around-campus"), tag: "around-campus" },
      { label: "How to Babcock", href: PAGES.tag("how-to-babcock"), tag: "how-to-babcock" },
      { label: "Roving Reporter", href: PAGES.tag("roving-reporter"), tag: "roving-reporter" },
    ],
  },
  {
    heading: "Multimedia",
    links: [
      { label: "Photo Essays", href: `${PAGES.multimedia}?type=photo-essays` },
      { label: "Videos", href: `${PAGES.multimedia}?type=video` },
      { label: "Podcasts", href: PAGES.tag("podcasts"), tag: "podcasts" },
      { label: "Streaming", href: PAGES.streaming },
    ],
  },
  { heading: "Sports", links: [] },
];

export const SERVICE_COLUMNS: FooterColumn[] = [
  {
    heading: "Resources",
    links: [
      { label: "Donate to The Torch", href: PAGES.donate },
      { label: "Advertise", href: ADVERTISE_URL },
      { label: "Business", href: BUSINESS_URL },
      { label: "Sponsored", href: PAGES.sponsored },
      // Merch Store: add here when the store opens.
    ],
  },
  {
    heading: "Subscriptions",
    links: [
      { label: "Newsletter", href: PAGES.subscribe },
      { label: "Subscribe", href: PAGES.subscribe },
    ],
  },
  {
    heading: "About",
    links: [
      { label: "Masthead", href: PAGES.masthead },
      { label: "Archive", href: PAGES.archive },
      { label: "Editorial Policy", href: PAGES.policy },
      { label: "Ethics Guidelines", href: `${PAGES.policy}#ethics` },
      { label: "Licensing", href: `${PAGES.policy}#licensing` },
      { label: "Legal & Copyright", href: `${PAGES.policy}#legal` },
      { label: "Privacy Policy", href: `${PAGES.policy}#privacy` },
      { label: "Sitemap", href: "/sitemap.xml" },
    ],
  },
  {
    heading: "Contact Us",
    links: [
      { label: "Contact the Newsroom", href: "mailto:editor@babcocktorch.com" },
      { label: "Contact the Opinions Team", href: `mailto:${OPINIONS_EMAIL}?subject=Opinions` },
      { label: "Request a Correction", href: `${PAGES.policy}#corrections` },
      { label: "Send an Anonymous News Tip", action: "tip" },
      { label: "Report a Vulnerability", href: "mailto:support@babcocktorch.com" },
    ],
  },
];
