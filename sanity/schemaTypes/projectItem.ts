import { defineField, defineType } from "sanity";

export const projectItem = defineType({
  name: "projectItem",
  title: "Foundation Projects & Initiatives",
  type: "document",
  fields: [
    defineField({
      name: "category",
      title: "Project Category",
      type: "string",
      options: {
        list: [
          { title: "A. Flagship Global Event", value: "flagship" },
          { title: "B. Cultural & Heritage Tourism", value: "heritage" },
          { title: "C. Ecology, Wellness & Community Empowerment", value: "ecology" },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "title",
      title: "Project Title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "badge",
      title: "Short Badge / Schedule Tag",
      type: "string",
    }),
    defineField({
      name: "iconType",
      title: "Card Icon",
      type: "string",
      options: {
        list: [
          { title: "Calendar (Event)", value: "calendar" },
          { title: "Compass (Heritage Trails)", value: "compass" },
          { title: "Music (Music Trails)", value: "music" },
          { title: "Waves (Aquatic Wellness)", value: "waves" },
          { title: "Heart Handshake (Elderly Care)", value: "heartHandshake" },
          { title: "Trees (Conservation)", value: "trees" },
          { title: "Book Open (Civic & CBO)", value: "bookOpen" },
        ],
      },
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 4,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "ctaLabel",
      title: "Optional Button Label",
      type: "string",
    }),
    defineField({
      name: "ctaHref",
      title: "Optional Button Link (e.g. /congress)",
      type: "string",
    }),
    defineField({
      name: "secondaryLinks",
      title: "Secondary Links (Optional)",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "label", title: "Label", type: "string", validation: (r) => r.required() }),
            defineField({ name: "href", title: "Link Path", type: "string", validation: (r) => r.required() }),
          ],
        },
      ],
    }),
    defineField({
      name: "image",
      title: "Project Image",
      type: "image",
      options: { hotspot: true },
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
