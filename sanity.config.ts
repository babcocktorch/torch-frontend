import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { CREDENTIALS } from "@/lib/constants";
import { schemaTypes, SINGLETONS } from "./sanity/schemas";

const singletonTypes = new Set(SINGLETONS.map((s) => s.type));

export default defineConfig({
  name: "default",
  title: "The Babcock Torch",

  projectId: CREDENTIALS.sanity_project_id,
  dataset: CREDENTIALS.sanity_dataset,

  basePath: "/studio",

  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Content")
          .items([
            ...SINGLETONS.map(({ type, title }) =>
              S.listItem()
                .title(title)
                .id(type)
                .child(S.document().schemaType(type).documentId(type)),
            ),
            S.divider(),
            ...S.documentTypeListItems().filter(
              (item) => !singletonTypes.has(item.getId() ?? ""),
            ),
          ]),
    }),
    visionTool(),
  ],

  schema: {
    types: schemaTypes,
    // Singletons are opened from the list above, never created as new documents.
    templates: (templates) =>
      templates.filter(({ schemaType }) => !singletonTypes.has(schemaType)),
  },
});
