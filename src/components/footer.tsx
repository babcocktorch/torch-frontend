import { getTagSlugs } from "@/lib/requests";
import { SECTION_COLUMNS, SERVICE_COLUMNS, type FooterColumn } from "./footer-links";
import FooterView from "./footer-view";

/** Keeps only the links whose tag exists; a column may end up empty. */
const available = (columns: FooterColumn[], tags: Set<string>) =>
  columns.map((column) => ({
    ...column,
    links: column.links.filter((link) => !("tag" in link) || !link.tag || tags.has(link.tag)),
  }));

const Footer = async () => {
  const tags = new Set(await getTagSlugs());
  return (
    <FooterView
      sections={available(SECTION_COLUMNS, tags)}
      services={available(SERVICE_COLUMNS, tags)}
    />
  );
};

export default Footer;
