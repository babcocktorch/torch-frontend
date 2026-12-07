/**
 * One-off content migration for the section model.
 *
 *   SANITY_WRITE_TOKEN=... bun --env-file=.env.local scripts/migrate-sections.ts          # dry run
 *   SANITY_WRITE_TOKEN=... bun --env-file=.env.local scripts/migrate-sections.ts --apply  # write
 *
 * What it does:
 *  1. Gives every post a section (and an opinion type for opinion pieces):
 *     - "Inside The Circle" posts        -> Communities
 *     - "What is The Babcock Torch?"     -> Opinions / Editorial
 *     - legacy Opinion posts             -> Opinions / Op-Ed
 *     - legacy Impact Story posts        -> Communities
 *     - posts tagged Blogs               -> Blogs
 *     - everything else                  -> News
 *  2. Collapses BIMUN26-IPC and BIMUN26-resolutions into BIMUN26, first
 *     marking IPC posts as press simulations so they keep their disclaimer.
 *  3. Drops the News and Blogs tags, which are sections now.
 *  4. Creates the Theatre, Music and Culture tags.
 *  5. Creates the Editors' Choice and Policy page singletons, seeding the
 *     policy page with the text that used to be hardcoded in the frontend.
 *
 * The token needs Editor rights: sanity.io/manage -> API -> Tokens.
 */
import { createClient } from "next-sanity";
import { POLICY_MARKDOWN } from "../src/lib/policy-content";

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
});

type Ref = { _ref: string; _key?: string; _type: "reference" };
type Tag = { _id: string; title: string; slug?: string };
type Post = {
  _id: string;
  title?: string;
  section?: string;
  opinionType?: string;
  articleType?: string;
  isSimulation?: boolean;
  categories?: Ref[];
};

const MERGE_INTO_BIMUN26 = ["bimun26-ipc", "bimun26-resolutions"];
const RETIRED_TAGS = ["news", "blogs"];
const NEW_TAGS = [
  { title: "Theatre", slug: "theatre" },
  { title: "Music", slug: "music" },
  { title: "Culture", slug: "culture" },
];

const sectionFor = (post: Post, tagSlugs: string[]) => {
  const title = (post.title ?? "").trim();
  if (/^inside the circle/i.test(title)) return { section: "communities" };
  if (/^what is the babcock torch\??$/i.test(title)) {
    return { section: "opinions", opinionType: "editorial" };
  }
  if (post.articleType === "Opinion") {
    return { section: "opinions", opinionType: post.opinionType ?? "op-ed" };
  }
  if (post.articleType === "Impact Story") return { section: "communities" };
  if (tagSlugs.includes("blogs")) return { section: "blogs" };
  return { section: "news" };
};

const main = async () => {
  const tags: Tag[] = await client.fetch(
    `*[_type == "Category"]{ _id, title, "slug": slug.current }`,
  );
  const tagBySlug = new Map(tags.map((t) => [t.slug ?? "", t]));
  const slugById = new Map(tags.map((t) => [t._id, t.slug ?? ""]));

  const bimun = tagBySlug.get("bimun26");
  if (!bimun) throw new Error("The BIMUN26 tag was not found.");

  const mergeIds = new Set(
    MERGE_INTO_BIMUN26.map((s) => tagBySlug.get(s)?._id).filter(Boolean),
  );
  const retiredIds = new Set(
    RETIRED_TAGS.map((s) => tagBySlug.get(s)?._id).filter(Boolean),
  );

  // Includes drafts, so references are cleared everywhere before deletion.
  const posts: Post[] = await client.fetch(
    `*[_type == "Post"]{ _id, title, section, opinionType, articleType, isSimulation, categories }`,
  );

  const tx = client.transaction();
  let changes = 0;

  for (const post of posts) {
    const tagSlugs = (post.categories ?? []).map(
      (c) => slugById.get(c._ref) ?? "",
    );
    const set: Record<string, unknown> = {};

    if (!post.section) {
      Object.assign(set, sectionFor(post, tagSlugs));
    }

    if (tagSlugs.includes("bimun26-ipc") && !post.isSimulation) {
      set.isSimulation = true;
    }

    const original = post.categories ?? [];
    const seen = new Set<string>();
    const categories: Ref[] = [];
    for (const ref of original) {
      if (retiredIds.has(ref._ref)) continue;
      const target = mergeIds.has(ref._ref) ? bimun._id : ref._ref;
      if (seen.has(target)) continue;
      seen.add(target);
      categories.push({ ...ref, _ref: target });
    }
    const categoriesChanged =
      categories.length !== original.length ||
      categories.some((c, i) => c._ref !== original[i]?._ref);
    if (categoriesChanged) set.categories = categories;

    if (Object.keys(set).length > 0) {
      changes++;
      console.log(`${post._id}  "${post.title}"`, {
        ...set,
        categories: set.categories
          ? (set.categories as Ref[]).map((c) => slugById.get(c._ref))
          : undefined,
      });
      tx.patch(post._id, (p) => p.set(set));
    }
  }

  for (const id of [...mergeIds, ...retiredIds]) {
    console.log(`delete tag ${slugById.get(id as string)}`);
    tx.delete(id as string);
    tx.delete(`drafts.${id}`);
  }

  for (const tag of NEW_TAGS) {
    if (tagBySlug.has(tag.slug)) continue;
    console.log(`create tag ${tag.title}`);
    tx.createIfNotExists({
      _id: `tag-${tag.slug}`,
      _type: "Category",
      title: tag.title,
      slug: { _type: "slug", current: tag.slug },
    });
  }

  tx.createIfNotExists({ _id: "editorsChoice", _type: "editorsChoice", picks: [] });
  tx.createIfNotExists({ _id: "policyPage", _type: "policyPage", body: POLICY_MARKDOWN.trim() });

  console.log(`\n${changes} posts to update.`);

  if (!apply) {
    console.log("Dry run only. Re-run with --apply to write these changes.");
    return;
  }

  await tx.commit();
  console.log("Migration applied.");
};

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
