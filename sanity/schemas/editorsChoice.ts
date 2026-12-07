import { defineField, defineType } from "sanity";

/**
 * Singleton: the five opinion pieces editors rank on the Opinions page.
 * Drag to reorder; the first entry is number 1 and carries the photo.
 */
export default defineType({
  name: "editorsChoice",
  title: "Editors' Choice",
  type: "document",
  fields: [
    defineField({
      name: "picks",
      title: "Picks, in rank order",
      type: "array",
      of: [
        {
          type: "reference",
          to: [{ type: "Post" }],
          options: {
            filter: 'section == "opinions" && isPublished == true',
          },
        },
      ],
      validation: (rule) => rule.max(5).unique(),
    }),
  ],
  preview: {
    prepare: () => ({ title: "Editors' Choice" }),
  },
});
