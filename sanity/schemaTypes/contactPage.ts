import { defineField, defineType } from "sanity";

export const contactPage = defineType({
  name: "contactPage",
  title: "Contact Us Page",
  type: "document",
  fields: [
    defineField({
      name: "eyebrow",
      title: "Section Eyebrow",
      type: "string",
    }),
    defineField({
      name: "title",
      title: "Section Title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "subtitle",
      title: "Section Subtitle",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "cardEyebrow",
      title: "Contact Details Card Eyebrow",
      type: "string",
    }),
  ],
});
