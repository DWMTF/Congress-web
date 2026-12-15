import { defineField, defineType } from "sanity";

export const projectsPage = defineType({
  name: "projectsPage",
  title: "Our Projects Page",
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
      name: "flagshipNavLabel",
      title: "Anchor Chip 1 Label",
      type: "string",
    }),
    defineField({
      name: "heritageNavLabel",
      title: "Anchor Chip 2 Label",
      type: "string",
    }),
    defineField({
      name: "ecologyNavLabel",
      title: "Anchor Chip 3 Label",
      type: "string",
    }),
    defineField({
      name: "flagshipEyebrow",
      title: "Section A Eyebrow",
      type: "string",
    }),
    defineField({
      name: "flagshipTitle",
      title: "Section A Heading",
      type: "string",
    }),
    defineField({
      name: "heritageEyebrow",
      title: "Section B Eyebrow",
      type: "string",
    }),
    defineField({
      name: "heritageTitle",
      title: "Section B Heading",
      type: "string",
    }),
    defineField({
      name: "ecologyEyebrow",
      title: "Section C Eyebrow",
      type: "string",
    }),
    defineField({
      name: "ecologyTitle",
      title: "Section C Heading",
      type: "string",
    }),
  ],
});
