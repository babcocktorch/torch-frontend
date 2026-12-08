import { defineField, defineType } from "sanity";
import { RAIL_MODULES } from "./taxonomy";

/** Singleton: what the homepage rail carries, top to bottom. */
export default defineType({
  name: "railModules",
  title: "Homepage rail",
  type: "document",
  fields: [
    defineField({
      name: "modules",
      title: "Modules, in order",
      type: "array",
      description:
        "Drag to reorder. On phones the first module sits under the top news and the rest follow the Arts block.",
      of: [{ type: "string", options: { list: [...RAIL_MODULES] } }],
      validation: (rule) => rule.unique(),
    }),
  ],
  preview: { prepare: () => ({ title: "Homepage rail" }) },
});
