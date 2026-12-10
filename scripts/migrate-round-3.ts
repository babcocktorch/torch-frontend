/**
 * One-off content migration for the round-3 studio changes.
 *
 *   SANITY_WRITE_TOKEN=... bun --env-file=.env.local scripts/migrate-round-3.ts          # dry run
 *   SANITY_WRITE_TOKEN=... bun --env-file=.env.local scripts/migrate-round-3.ts --apply  # write
 *
 * What it does:
 *  1. Splits the old "Feature post" box in two. Ticked on an opinion, it
 *     becomes "Feature on the Opinions page" (newest such opinion only:
 *     one leads at a time); ticked on anything else, "Add to featured
 *     column". The old field is then removed.
 *  2. Sets Community on the "Inside The Circle" posts about a single
 *     community. Posts not listed here are left blank.
 *  3. Deletes the documents of the legacy types (post, author, category,
 *     opinion) left over from before the migration. The studio no
 *     longer shows them and nothing on the site reads them. A document
 *     that something still references is skipped and reported.
 *
 * Drafts are migrated with their published documents. The token needs
 * Editor rights: sanity.io/manage -> API -> Tokens.
 */
import { createClient } from "next-sanity";

const apply = process.argv.includes("--apply");
const token = process.env.SANITY_WRITE_TOKEN;
const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;

if (!token || !projectId || !dataset) {
  console.error(
    "Set SANITY_WRITE_TOKEN, NEXT_PUBLIC_SANITY_PROJECT_ID and NEXT_PUBLIC_SANITY_DATASET.",
  );
  process.exit(1);
}

const client = createClient({
  projectId,
  dataset,
  token,
  apiVersion: "2024-10-21",
  useCdn: false,
  perspective: "raw",
});

/**
 * "Inside The Circle: <name>" -> community slug, as in the admin panel.
 * Keyed by <name>, lowercased.
 */
const COMMUNITY_BY_TITLE: Record<string, string> = {
  "busa writers' community": "bwc",
  "classic world creations": "cwc",
  "the campus lifestyle": "TCL Babcock",
};

const LEGACY_TYPES = ["post", "author", "category", "opinion"];

const SECTION = `coalesce(section, "news")`;

const publishedId = (id: string) => id.replace(/^drafts\./, "");

const log = (line: string) => console.log((apply ? "" : "[dry run] ") + line);

const run = async () => {
  const tx = client.transaction();
  let changes = 0;

  // 1. Featured flags.
  const featured = await client.fetch<
    { _id: string; title?: string; section: string; featured?: boolean }[]
  >(
    `*[_type == "Post" && defined(featured)]{ _id, title, "section": ${SECTION}, publishedAt, featured }
      | order(publishedAt desc)`,
  );
  let leadChosen: string | null = null;
  for (const post of featured) {
    const ticked = post.featured === true;
    const set: Record<string, boolean> = {};
    if (ticked && post.section === "opinions") {
      const id = publishedId(post._id);
      if (leadChosen === null || leadChosen === id) {
        leadChosen = id;
        set.featuredOpinion = true;
      } else {
        log(`  not leading (a newer opinion leads): ${post.title}`);
      }
    } else if (ticked) {
      set.featuredColumn = true;
    }
    tx.patch(post._id, (p) => p.setIfMissing(set).unset(["featured"]));
    changes++;
    log(
      `featured -> ${Object.keys(set).join(", ") || "(removed, was unticked)"}: ${post.title} [${post._id}]`,
    );
  }

  // 2. Communities.
  const circle = await client.fetch<{ _id: string; title?: string; communitySlug?: string }[]>(
    `*[_type == "Post" && title match "Inside The Circle*"]{ _id, title, communitySlug }`,
  );
  for (const post of circle) {
    const name = (post.title ?? "").replace(/^inside the circle:\s*/i, "").trim().toLowerCase();
    const slug = COMMUNITY_BY_TITLE[name];
    if (!slug) {
      log(`community left blank: ${post.title}`);
      continue;
    }
    if (post.communitySlug === slug) continue;
    tx.patch(post._id, (p) => p.set({ communitySlug: slug }));
    changes++;
    log(`community -> ${slug}: ${post.title} [${post._id}]`);
  }

  // 3. Legacy documents.
  const legacy = await client.fetch<{ _id: string; _type: string; label?: string; refs: number }[]>(
    `*[_type in $types]{ _id, _type, "label": coalesce(title, name, slug.current), "refs": count(*[references(^._id)]) }`,
    { types: LEGACY_TYPES },
  );
  // Legacy documents may reference each other; those go together.
  const legacyIds = new Set(legacy.map((d) => d._id));
  for (const doc of legacy) {
    const outside = await client.fetch<number>(
      `count(*[references($id) && !(_id in $legacy)])`,
      { id: doc._id, legacy: [...legacyIds] },
    );
    if (outside > 0) {
      log(`skipped, still referenced by ${outside} current document(s): ${doc._type} "${doc.label}" [${doc._id}]`);
      continue;
    }
    tx.delete(doc._id);
    changes++;
    log(`delete ${doc._type}: "${doc.label}" [${doc._id}]`);
  }

  console.log(`\n${changes} change(s).`);
  if (!apply) {
    console.log("Dry run: nothing was written. Re-run with --apply to write.");
    return;
  }
  if (changes === 0) return;
  await tx.commit();
  console.log("Done.");
};

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
