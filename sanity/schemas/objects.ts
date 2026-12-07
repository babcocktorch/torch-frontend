import { defineArrayMember, defineField, defineType } from "sanity";

/**
 * Caption and credit fields shared by every image the site publishes.
 * The caption is optional; the credit is not. Staff photographers are
 * credited by reference so the credit links to their author page; anyone
 * without an author profile can be credited by name instead.
 */
export const imageCreditFields = [
  defineField({
    name: "caption",
    title: "Caption",
    type: "string",
    description: "Optional. Shown beneath the image, before the credit.",
  }),
  defineField({
    name: "credit",
    title: "Photo credit",
    type: "reference",
    to: [{ type: "Author" }],
    description: "Who took the photo. Links to their author page.",
    validation: (rule) =>
      rule.custom((value, context) => {
        const parent = context.parent as
          | { asset?: unknown; creditName?: string }
          | undefined;
        if (!parent?.asset) return true;
        return value || parent.creditName
          ? true
          : "Every published photo needs a credit (or a credit name).";
      }),
  }),
  defineField({
    name: "creditName",
    title: "Credit name (no author profile)",
    type: "string",
    description:
      "Only for photographers without an author profile, e.g. a handout. Use the reference above when possible.",
  }),
  defineField({
    name: "alt",
    title: "Alt text",
    type: "string",
    description: "Describes the image for screen readers and search engines.",
  }),
];

const PHOTO_LAYOUTS = [
  { title: "Full width", value: "full-width" },
  { title: "Centred", value: "centred" },
  { title: "Left of centre", value: "left" },
  { title: "Right of centre", value: "right" },
];

/** A single frame in a photo essay. */
export const photoBlock = defineType({
  name: "photoBlock",
  title: "Photo",
  type: "object",
  fields: [
    defineField({
      name: "image",
      title: "Image",
      type: "image",
      options: { hotspot: true, metadata: ["lqip"] },
      fields: imageCreditFields,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "layout",
      title: "Layout",
      type: "string",
      options: { list: PHOTO_LAYOUTS, layout: "dropdown" },
      initialValue: "full-width",
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: { media: "image", title: "image.caption", subtitle: "layout" },
    prepare: ({ media, title, subtitle }) => ({
      media,
      title: title || "Photo",
      subtitle,
    }),
  },
});

/** Two frames shown together, either side by side or overlapping. */
export const photoPair = defineType({
  name: "photoPair",
  title: "Photo pair",
  type: "object",
  fields: [
    defineField({
      name: "first",
      title: "First image",
      type: "image",
      options: { hotspot: true, metadata: ["lqip"] },
      fields: imageCreditFields,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "second",
      title: "Second image",
      type: "image",
      options: { hotspot: true, metadata: ["lqip"] },
      fields: imageCreditFields,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "alignment",
      title: "Alignment",
      type: "string",
      options: {
        list: [
          { title: "Side by side", value: "side-by-side" },
          { title: "Offset, edges overlapping", value: "offset-overlap" },
        ],
        layout: "radio",
      },
      initialValue: "side-by-side",
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: { media: "first", subtitle: "alignment" },
    prepare: ({ media, subtitle }) => ({ media, title: "Photo pair", subtitle }),
  },
});

/** Body of a photo essay: frames, pairs and short passages of text. */
export const photoEssayBody = defineType({
  name: "photoEssayBody",
  title: "Photo essay body",
  type: "array",
  of: [
    defineArrayMember({ type: "photoBlock" }),
    defineArrayMember({ type: "photoPair" }),
    defineArrayMember({
      type: "block",
      styles: [{ title: "Normal", value: "normal" }],
      lists: [],
    }),
  ],
});
