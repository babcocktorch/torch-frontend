import Link from "next/link";
import { notFound } from "next/navigation";
import { ArchiveShell, archiveRoot, shortDay } from "@/components/archive";
import { PAGES } from "@/lib/constants";
import { pageMetadata } from "@/lib/metadata";
import { SECTION_LABELS, joinNames, postUrl } from "@/lib/posts";
import { getArchive } from "@/lib/requests";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ year: string; date: string }> };

const dayFrom = (year: string, date: string) =>
  /^\d{4}$/.test(year) && /^\d{2}-\d{2}$/.test(date) ? `${year}-${date}` : null;

export const generateMetadata = async ({ params }: Props) => {
  const { year, date } = await params;
  const day = dayFrom(year, date);
  if (!day) return {};
  return pageMetadata({
    title: `${shortDay(day)}/${year} | Archive`,
    description: `Everything The Babcock Torch published on ${shortDay(day)}/${year}.`,
    path: PAGES.archiveDay(day),
  });
};

/** Everything published that day: title, section, contributors. */
const ArchiveDayPage = async ({ params }: Props) => {
  const { year, date } = await params;
  const day = dayFrom(year, date);
  if (!day) notFound();

  const archive = await getArchive();
  const posts = archive.get(day);
  if (!posts) notFound();

  const all = [...archive.keys()].sort();
  const at = all.indexOf(day);
  const previous = all[at - 1];
  const next = all[at + 1];

  return (
    <ArchiveShell
      crumbs={[archiveRoot, { label: year, href: PAGES.archiveYear(year) }, { label: shortDay(day) }]}
      title={new Date(`${day}T12:00:00`).toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      })}
    >
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="text-xs uppercase tracking-[0.18em] border-b-2 border-foreground">
              <th className="py-2 pr-4">Title</th>
              <th className="py-2 pr-4">Section</th>
              <th className="py-2">Contributors</th>
            </tr>
          </thead>
          <tbody>
            {posts.map((post) => (
              <tr key={post._id} className="border-b border-border align-top">
                <td className="py-3 pr-4 font-miller text-lg">
                  <Link href={postUrl(post)} className="hover:text-gold">
                    {post.title}
                  </Link>
                </td>
                <td className="py-3 pr-4 text-sm whitespace-nowrap">{SECTION_LABELS[post.section]}</td>
                <td className="py-3 text-sm">{joinNames((post.authors ?? []).map((a) => a.name))}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <nav className="flex justify-between mt-8 text-sm font-semibold">
        {previous ? (
          <Link href={PAGES.archiveDay(previous)} className="text-gold hover:underline">
            ← {shortDay(previous)}/{previous.slice(0, 4)}
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link href={PAGES.archiveDay(next)} className="text-gold hover:underline">
            Next publication date: {shortDay(next)}/{next.slice(0, 4)} →
          </Link>
        )}
      </nav>
    </ArchiveShell>
  );
};

export default ArchiveDayPage;
