import { defineField, defineType } from "sanity";

/**
 * Singleton: the public policy page at /policy, written in Markdown so
 * editorial can amend it without a deploy.
 */
export default defineType({
  name: "policyPage",
  title: "Policy page",
  type: "document",
  fields: [
    defineField({
      name: "body",
      title: "Policy (Markdown)",
      type: "text",
      rows: 40,
      description:
        "Use # for the page title, ## for numbered sections, ### for subheadings, **bold**, and - for lists.",
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    prepare: () => ({ title: "Policy page" }),
  },
});
