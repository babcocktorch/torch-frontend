import { defineField, defineType } from "sanity";
import { PROMO_PLACEMENTS } from "./taxonomy";

/**
 * The ADVERTISEMENT slot. Each placement shows its newest active promo
 * inside its dates, and falls back to the subscribe house ad.
 */
export default defineType({
  name: "promo",
  title: "Promos",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Name",
      type: "string",
      description: "For the studio only, e.g. the advertiser and campaign.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "image",
      title: "Image",
      type: "image",
      description: "Top of page: 1456 x 180 (8:1). In-article: 1296 x 324 (4:1).",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "alt",
      title: "Alt text",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "url",
      title: "Destination URL",
      type: "url",
      placeholder: "https://example.com",
      validation: (rule) => rule.required().uri({ scheme: ["http", "https"] }),
    }),
    defineField({
      name: "placement",
      title: "Placement",
      type: "string",
      options: { list: [...PROMO_PLACEMENTS], layout: "radio" },
      initialValue: "top",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "startDate", title: "Start date", type: "datetime" }),
    defineField({
      name: "endDate",
      title: "End date",
      type: "datetime",
      validation: (rule) =>
        rule.custom((end, context) => {
          const start = (context.document as { startDate?: string } | undefined)?.startDate;
          return end && start && end < start ? "Ends before it starts." : true;
        }),
    }),
    defineField({
      name: "active",
      title: "Active",
      type: "boolean",
      initialValue: true,
    }),
  ],
  preview: {
    select: { title: "name", placement: "placement", active: "active", media: "image" },
    prepare: ({ title, placement, active, media }) => ({
      title,
      media,
      subtitle: `${PROMO_PLACEMENTS.find((p) => p.value === placement)?.title ?? placement}${active ? "" : " • inactive"}`,
    }),
  },
});
