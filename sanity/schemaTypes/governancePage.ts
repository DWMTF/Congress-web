import { defineField, defineType } from "sanity";

export const governancePage = defineType({
  name: "governancePage",
  title: "Governance & Leadership Page",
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
      name: "executiveEyebrow",
      title: "Executive Committee Eyebrow",
      type: "string",
    }),
    defineField({
      name: "executiveTitle",
      title: "Executive Committee Heading",
      type: "string",
    }),
    defineField({
      name: "executiveDescription",
      title: "Executive Committee Description",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "managementEyebrow",
      title: "Management Committee Eyebrow",
      type: "string",
    }),
    defineField({
      name: "managementTitle",
      title: "Management Committee Heading",
      type: "string",
    }),
    defineField({
      name: "managementDescription",
      title: "Management Committee Description",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "advisoryEyebrow",
      title: "Advisory Board Eyebrow",
      type: "string",
    }),
    defineField({
      name: "advisoryTitle",
      title: "Advisory Board Heading",
      type: "string",
    }),
    defineField({
      name: "advisoryDescription",
      title: "Advisory Board Description",
      type: "text",
      rows: 3,
    }),
  ],
});
