import Link from "next/link";
import { Fragment } from "react";
import { PAGES } from "@/lib/constants";

/** "1/2" for "2026-01-02". */
export const shortDay = (day: string) =>
  `${Number(day.slice(5, 7))}/${Number(day.slice(8, 10))}`;

export const ArchiveShell = ({
  crumbs,
  title,
  children,
}: {
  crumbs: { label: string; href?: string }[];
  title: string;
  children: React.ReactNode;
}) => (
  <main className="w-full max-w-5xl mx-auto px-6 my-10 lg:my-14 min-h-[60vh]">
    <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground mb-3">
      {crumbs.map((crumb, i) => (
        <Fragment key={crumb.label}>
          {i > 0 && <span className="mx-2">→</span>}
          {crumb.href ? (
            <Link href={crumb.href} className="hover:text-gold">
              {crumb.label}
            </Link>
          ) : (
            <span className="text-foreground">{crumb.label}</span>
          )}
        </Fragment>
      ))}
    </nav>
    <h1 className="font-miller font-semibold text-4xl lg:text-5xl border-b-2 border-foreground pb-4 mb-8">
      {title}
    </h1>
    {children}
  </main>
);

/** A grid of plain links, years or dates. */
export const LinkGrid = ({ items }: { items: { label: string; href: string }[] }) => (
  <ul className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-8 gap-3">
    {items.map((item) => (
      <li key={item.href}>
        <Link
          href={item.href}
          className="block border border-border py-3 text-center font-miller text-lg hover:border-gold hover:text-gold transition-colors"
        >
          {item.label}
        </Link>
      </li>
    ))}
  </ul>
);

export const archiveRoot = { label: "Archive", href: PAGES.archive };
