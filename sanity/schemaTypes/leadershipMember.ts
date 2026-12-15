import { defineField, defineType } from "sanity";

export const leadershipMember = defineType({
  name: "leadershipMember",
  title: "Governance & Leadership Members",
  type: "document",
  fields: [
    defineField({
      name: "tier",
      title: "Governance Body",
      type: "string",
      options: {
        list: [
          { title: "Board of Directors (Executive Committee)", value: "executive" },
          { title: "Management Committee", value: "management" },
          { title: "Advisory Board", value: "advisory" },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "name",
      title: "Full Name",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "role",
      title: "Role / Position",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "affiliation",
      title: "Affiliation / Bio (Optional)",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "photo",
      title: "Portrait Photo (Optional)",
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
