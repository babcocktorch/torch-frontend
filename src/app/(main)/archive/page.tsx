import { ArchiveShell, LinkGrid } from "@/components/archive";
import { PAGES } from "@/lib/constants";
import { pageMetadata } from "@/lib/metadata";
import { getArchive } from "@/lib/requests";

export const dynamic = "force-dynamic";

export const metadata = pageMetadata({
  title: "Archive",
  description: "Everything The Babcock Torch has published, by year and by day.",
  path: PAGES.archive,
});

/** Every year The Torch has published in, newest first. */
const ArchivePage = async () => {
  const days = await getArchive();
  const years = [...new Set([...days.keys()].map((d) => d.slice(0, 4)))].sort().reverse();

  return (
    <ArchiveShell crumbs={[{ label: "Archive" }]} title="Archive">
      {years.length === 0 ? (
        <p className="text-muted-foreground">Nothing published yet.</p>
      ) : (
        <LinkGrid items={years.map((y) => ({ label: y, href: PAGES.archiveYear(y) }))} />
      )}
    </ArchiveShell>
  );
};

export default ArchivePage;
