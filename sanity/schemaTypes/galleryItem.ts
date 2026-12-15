import { defineField, defineType } from "sanity";

export const galleryItem = defineType({
  name: "galleryItem",
  title: "Gallery Items",
  type: "document",
  fields: [
    defineField({
      name: "category",
      title: "Gallery Category",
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
      name: "title",
      title: "Photo Title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "caption",
      title: "Caption / Story",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "location",
      title: "Location / Date",
      type: "string",
    }),
    defineField({
      name: "image",
      title: "Photo",
      type: "image",
      options: { hotspot: true },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "order",
      title: "Display Order",
      type: "number",
      initialValue: 0,
    }),
  ],
  orderings: [
    {
      title: "Display Order",
      name: "orderAsc",
      by: [{ field: "order", direction: "asc" }],
    },
  ],
});
