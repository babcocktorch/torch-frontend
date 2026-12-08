import { notFound } from "next/navigation";
import { ArchiveShell, LinkGrid, archiveRoot, shortDay } from "@/components/archive";
import { PAGES } from "@/lib/constants";
import { pageMetadata } from "@/lib/metadata";
import { getArchive } from "@/lib/requests";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ year: string }> };

export const generateMetadata = async ({ params }: Props) => {
  const { year } = await params;
  return pageMetadata({
    title: `${year} | Archive`,
    description: `Every day The Babcock Torch published in ${year}.`,
    path: PAGES.archiveYear(year),
  });
};

/** Every date something was published that year. Empty days are absent. */
const ArchiveYearPage = async ({ params }: Props) => {
  const { year } = await params;
  if (!/^\d{4}$/.test(year)) notFound();

  const days = [...(await getArchive()).keys()]
    .filter((d) => d.startsWith(`${year}-`))
    .sort();
  if (days.length === 0) notFound();

  return (
    <ArchiveShell crumbs={[archiveRoot, { label: year }]} title={year}>
      <LinkGrid items={days.map((d) => ({ label: shortDay(d), href: PAGES.archiveDay(d) }))} />
    </ArchiveShell>
  );
};

export default ArchiveYearPage;
