import { defineArrayMember, defineField, defineType, type SlugValidationContext } from "sanity";
import CommunitySelect from "../components/community-select";
import category from "./category";
import { imageCreditFields } from "./objects";
import {
  AUTHOR_ROLES,
  MULTIMEDIA_TYPES,
  OPINION_TYPES,
  SECTIONS,
} from "./taxonomy";

type PostDoc = {
  section?: string;
  multimediaType?: string;
};

const isSection = (document: unknown, section: string) =>
  (document as PostDoc | undefined)?.section === section;

const isMultimedia = (document: unknown, type: string) =>
  isSection(document, "multimedia") &&
  (document as PostDoc | undefined)?.multimediaType === type;

/** Whether the post opens on the full-screen image (Multimedia only). */
const opensFullScreen = (document: unknown) => {
  const doc = document as (PostDoc & { featureHeader?: boolean }) | undefined;
  return (
    isSection(document, "multimedia") &&
    (doc?.featureHeader === true ||
      (doc?.multimediaType === "photo-essay" && doc?.featureHeader !== false))
  );
};

const API_VERSION = "2024-01-01";

/** The published and draft ids of a document, whichever it is given. */
const idsOf = (id: string) => {
  const published = id.replace(/^drafts\./, "");
  return [published, `drafts.${published}`];
};

/**
 * Warns when another post, current or from before the migration, already
 * uses this slug: two posts on one address means one cannot be reached.
 */
const slugInUse = async (slug: string | undefined, context: SlugValidationContext) => {
  if (!slug || !context.document?._id) return true;
  const count = await context
    .getClient({ apiVersion: API_VERSION })
    .fetch<number>(
      `count(*[_type in ["Post", "post"] && slug.current == $slug && !(_id in $ids)])`,
      { slug, ids: idsOf(context.document._id) },
    );
  return count === 0 ? true : "Another post already uses this slug. Change one of them.";
};

export default defineType({
  name: "Post",
  title: "Posts",
  type: "document",
  groups: [
    { name: "content", title: "Content", default: true },
    { name: "placement", title: "Section & tags" },
    { name: "people", title: "Bylines" },
  ],
  fields: [
    defineField({
      name: "title",
      title: "Headline",
      type: "string",
      group: "content",
      description:
        'Photo essays start "In Photos:". Letters start "To The Editor:". Culture profiles start "Artist Profile:".',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "dek",
      title: "Dek",
      type: "string",
      group: "content",
      description:
        "Review credits only — director, venue, or rating. Leave blank unless the piece is a review of a work with real credits.",
      hidden: ({ document }) => !isSection(document, "arts"),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      group: "content",
      description: "Add a slug to your post or generate it from the title",
      options: { source: "title" },
      validation: (rule) => [
        rule.required(),
        rule.custom((value, context) => slugInUse(value?.current, context as SlugValidationContext)).warning(),
      ],
    }),
    defineField({
      name: "section",
      title: "Section",
      type: "string",
      group: "placement",
      description:
        "Decides where the post appears. Only News reaches the homepage feed. Sponsored posts are served from /sponsored/ and kept out of every editorial listing.",
      options: { list: [...SECTIONS], layout: "radio" },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "opinionType",
      title: "Opinion type",
      type: "string",
      group: "placement",
      description:
        "Editorial: the board's position, bylined to the Editorial Board. Op-Ed: a signed individual argument, up to three signatories. Letter: under 250 words, answering something The Torch published.",
      options: { list: [...OPINION_TYPES], layout: "radio" },
      hidden: ({ document }) => !isSection(document, "opinions"),
      validation: (Rule) =>
        Rule.custom((value, context) =>
          isSection(context.document, "opinions") && !value
            ? "Opinion pieces need a type."
            : true,
        ),
    }),
    defineField({
      name: "multimediaType",
      title: "Multimedia type",
      type: "string",
      group: "placement",
      options: { list: [...MULTIMEDIA_TYPES], layout: "radio" },
      hidden: ({ document }) => !isSection(document, "multimedia"),
      validation: (Rule) =>
        Rule.custom((value, context) => {
          const multimedia = isSection(context.document, "multimedia");
          if (multimedia && !value) return "Multimedia posts need a type.";
          // The field hides outside Multimedia but keeps its value; a leftover
          // one is ignored by the site, and cleared here so it cannot linger.
          if (!multimedia && value)
            return "Only Multimedia posts have a type. Switch the section to Multimedia, or clear this in the Multimedia section first.";
          return true;
        }),
    }),
    defineField({
      // Stored as featureHeader; renamed for editors so it is not confused
      // with "Add to featured column".
      name: "featureHeader",
      title: "Full-screen opening image",
      type: "boolean",
      group: "content",
      description:
        "The main image fills the whole first screen, with nothing above it; the site header slides in as the reader scrolls past. For photo essays, which use it unless you switch it off here.",
      hidden: ({ document }) => !isSection(document, "multimedia"),
    }),
    defineField({
      name: "headerStyle",
      title: "Title placement",
      type: "string",
      group: "content",
      description:
        "Over the image: title, byline and date over its lower-left corner; suits a dark lower-left and a short title. Beneath the image: the image alone fills the screen, the title follows it.",
      options: {
        list: [
          { title: "Beneath the image", value: "standard" },
          { title: "Over the image", value: "overlay" },
        ],
        layout: "radio",
      },
      initialValue: "standard",
      hidden: ({ document }) => !opensFullScreen(document),
    }),
    defineField({
      name: "videoUrl",
      title: "YouTube URL",
      type: "url",
      group: "content",
      hidden: ({ document }) => !isMultimedia(document, "video"),
      validation: (Rule) =>
        Rule.custom((value, context) =>
          isMultimedia(context.document, "video") && !value
            ? "Videos need a YouTube URL."
            : true,
        ),
    }),
    defineField({
      name: "sponsor",
      title: "Sponsor",
      type: "string",
      group: "placement",
      description:
        "Who produced the piece: the advertiser's name when they supplied it, the Business Board's name when we produced it. Printed in the accent colour on sponsored cards.",
      hidden: ({ document }) => !isSection(document, "sponsored"),
      validation: (Rule) =>
        Rule.custom((value, context) =>
          isSection(context.document, "sponsored") && !value
            ? "Sponsored posts must name the sponsor."
            : true,
        ),
    }),
    defineField({
      name: "sponsorUrl",
      title: "Sponsor link",
      type: "url",
      group: "placement",
      description: "A full address, starting https://",
      placeholder: "https://example.com",
      hidden: ({ document }) => !isSection(document, "sponsored"),
      validation: (Rule) => Rule.uri({ scheme: ["http", "https"] }),
    }),
    defineField({
      name: "communitySlug",
      title: "Community",
      type: "string",
      group: "placement",
      description:
        "Optional. The community this piece is about; it then also appears on that community's page, whatever its section. Communities are added in the admin panel.",
      components: { input: CommunitySelect },
      hidden: ({ document }) => isSection(document, "sponsored"),
    }),
    defineField({
      // Superseded by the dropdown above, which names the community itself.
      name: "communityName",
      title: "Community name (legacy)",
      type: "string",
      hidden: true,
      readOnly: true,
    }),
    defineField({
      name: "description",
      title: "Standfirst",
      type: "text",
      group: "content",
      description: "One or two sentences under the headline (150-160 characters).",
      rows: 4,
    }),
    defineField({
      name: "date",
      title: "Date",
      type: "datetime",
      group: "content",
      initialValue: () => new Date().toISOString(),
    }),
    defineField({
      name: "mainImage",
      title: "Main image",
      type: "image",
      group: "content",
      description: "Recommended size 1200 x 750. Every photo needs a credit.",
      options: {
        hotspot: true,
        metadata: ["lqip"],
      },
      fields: imageCreditFields,
    }),
    defineField({
      name: "featuredColumn",
      title: "Add to featured column",
      type: "boolean",
      group: "placement",
      description: "Adds this post to the featured column beside articles.",
      hidden: ({ document }) => isSection(document, "sponsored"),
    }),
    defineField({
      name: "featuredOpinion",
      title: "Feature on the Opinions page",
      type: "boolean",
      group: "placement",
      description:
        "Makes this the lead opinion at the top of the Opinions page. One at a time: untick it on the previous one.",
      hidden: ({ document }) => !isSection(document, "opinions"),
      validation: (Rule) =>
        Rule.custom(async (value, context) => {
          if (value !== true || !context.document?._id) return true;
          const others = await context
            .getClient({ apiVersion: API_VERSION })
            .fetch<string[]>(
              `*[_type == "Post" && featuredOpinion == true && !(_id in path("drafts.**")) && !(_id in $ids)].title`,
              { ids: idsOf(context.document._id) },
            );
          return others.length === 0
            ? true
            : `"${others[0]}" is already the lead opinion. Untick it there so only one leads.`;
        }).warning(),
    }),
    defineField({
      name: "showOnHomepageAnyway",
      title: "Show on homepage anyway",
      type: "boolean",
      group: "placement",
      description:
        'For a post whose tag is marked "Keep off the homepage": shows this one there regardless, e.g. the opener or wrap-up of a run of coverage.',
      hidden: ({ document }) => isSection(document, "sponsored"),
    }),
    defineField({
      name: "categories",
      title: "Tags",
      type: "array",
      group: "placement",
      description:
        'Group coverage, e.g. Theatre, Music, Culture or BIMUN26. Printed at the foot of the article as "See more on".',
      of: [{ type: "reference", to: [{ type: category.name }] }],
    }),
    defineField({
      name: "isSimulation",
      title: "BIMUN press simulation",
      type: "boolean",
      group: "placement",
      description:
        "Written by a BIMUN International Press Committee delegate. Adds the simulation banner and disclaimer.",
    }),
    defineField({
      name: "authors",
      title: "Authors",
      type: "array",
      group: "people",
      description:
        "For editorials use The Torch Editorial Board. Sponsored posts carry no newsroom byline.",
      of: [{ type: "reference", to: [{ type: "Author" }] }],
      validation: (Rule) =>
        Rule.custom((value, context) => {
          const doc = context.document as
            | (PostDoc & { opinionType?: string })
            | undefined;
          if (
            doc?.section === "opinions" &&
            doc.opinionType === "op-ed" &&
            Array.isArray(value) &&
            value.length > 3
          ) {
            return "Op-eds are capped at three signatories.";
          }
          return true;
        }),
    }),
    defineField({
      name: "contributorNote",
      title: "Contributor note",
      type: "array",
      group: "people",
      description:
        'For writers from outside The Torch: one to three sentences identifying them, shown in italics under the byline, e.g. "Lauren Chua is the president of United Electrical Local 256." Leave blank for staff pieces.',
      of: [
        defineArrayMember({
          type: "block",
          styles: [{ title: "Normal", value: "normal" }],
          lists: [],
          marks: {
            decorators: [{ title: "Emphasis", value: "em" }],
            annotations: [
              {
                name: "link",
                type: "object",
                title: "Link",
                fields: [{ name: "href", type: "url", title: "URL" }],
              },
            ],
          },
        }),
      ],
      validation: (Rule) => [
        Rule.max(1).error("Keep the note to a single paragraph."),
        Rule.custom((value) => {
          const text = (value as { children?: { text?: string }[] }[] | undefined)
            ?.flatMap((block) => block.children?.map((c) => c.text ?? "") ?? [])
            .join("")
            .trim();
          if (!text) return true;
          const sentences = text.split(/[.!?]+(\s|$)/).filter((s) => s.trim().length > 0).length;
          return sentences > 3 ? "One to three sentences." : true;
        }).warning(),
      ],
    }),
    defineField({
      name: "authorRoles",
      title: "Role overrides",
      type: "array",
      group: "people",
      description:
        "Optional. Bylines use each author's role from their profile. Add an entry only when this piece should show a different role, e.g. the role they held when it was written.",
      of: [
        defineArrayMember({
          type: "object",
          name: "authorRole",
          fields: [
            defineField({
              name: "author",
              type: "reference",
              to: [{ type: "Author" }],
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "role",
              type: "string",
              options: {
                list: AUTHOR_ROLES.map((role) => ({ title: role, value: role })),
              },
              validation: (rule) => rule.required(),
            }),
          ],
          preview: {
            select: { title: "author.name", subtitle: "role" },
          },
        }),
      ],
    }),
    defineField({
      name: "body",
      title: "Post body",
      type: "blockContent",
      group: "content",
      hidden: ({ document }) =>
        isMultimedia(document, "video") ||
        isMultimedia(document, "image") ||
        isMultimedia(document, "photo-essay"),
    }),
    defineField({
      name: "photoEssay",
      title: "Photo essay",
      type: "photoEssayBody",
      group: "content",
      description:
        "Add photos, pairs and short passages in order. Pick a layout for each photo; every photo needs a credit.",
      hidden: ({ document }) => !isMultimedia(document, "photo-essay"),
    }),
    defineField({
      name: "isPublished",
      title: "Publish post",
      type: "boolean",
      group: "content",
      description: "Tick this if you will like to publish this post",
    }),
    defineField({
      name: "articleType",
      title: "Article type (legacy)",
      type: "string",
      description: "Replaced by Section. Kept so older posts still resolve.",
      hidden: true,
      readOnly: true,
    }),
  ],
  preview: {
    select: {
      title: "title",
      isPublished: "isPublished",
      date: "date",
      media: "mainImage",
      section: "section",
      opinionType: "opinionType",
      multimediaType: "multimediaType",
    },
    prepare: ({ title, isPublished, date, media, section, opinionType, multimediaType }) => {
      const sectionTitle =
        SECTIONS.find((s) => s.value === section)?.title ?? "No section";
      const subtype = opinionType || multimediaType;
      const label = subtype ? `${sectionTitle} / ${subtype}` : sectionTitle;

      return {
        title,
        media,
        subtitle: isPublished
          ? `${new Date(date).toDateString()} • ${label}`
          : `Draft • ${label}`,
      };
    },
  },
});
