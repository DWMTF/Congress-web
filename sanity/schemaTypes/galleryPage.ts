import { defineField, defineType } from "sanity";

export const galleryPage = defineType({
  name: "galleryPage",
  title: "Gallery Page",
  type: "document",
  fields: [
    defineField({
      name: "heroEyebrow",
      title: "Hero Eyebrow",
      type: "string",
    }),
    defineField({
      name: "heroTitle",
      title: "Hero Title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "heroSubtitle",
      title: "Hero Subtitle",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "allFilterLabel",
      title: "All Filter Button Label",
      type: "string",
    }),
    defineField({
      name: "emptyStateMessage",
      title: "Empty Slot Notice",
      type: "string",
    }),
    defineField({
      name: "categories",
      title: "Gallery Categories",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({
              name: "key",
              title: "Category Key",
              type: "string",
              options: {
                list: [
                  { title: "Water & Mountain Landscapes", value: "landscapes" },
                  { title: "Ramayana Trails & Music Experiences", value: "ramayana" },
                  { title: "Youth Aquatic & Mindfulness Programs", value: "aquatic" },
                  { title: "Community & CBO Initiatives", value: "community" },
                ],
              },
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "label",
              title: "Category Title",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "description",
              title: "Category Description",
              type: "text",
              rows: 2,
              validation: (rule) => rule.required(),
            }),
          ],
        },
      ],
    }),
  ],
});
