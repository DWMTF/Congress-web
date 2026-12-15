import { defineField, defineType } from "sanity";

export const aboutPage = defineType({
  name: "aboutPage",
  title: "About Us Page",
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
      name: "whoWeAreEyebrow",
      title: "Who We Are Eyebrow",
      type: "string",
    }),
    defineField({
      name: "whoWeAreTitle",
      title: "Who We Are Heading",
      type: "string",
    }),
    defineField({
      name: "whoWeAreBody",
      title: "Who We Are Text",
      type: "text",
      rows: 4,
    }),
    defineField({
      name: "philosophyEyebrow",
      title: "Core Philosophy Eyebrow",
      type: "string",
    }),
    defineField({
      name: "philosophyTitle",
      title: "Core Philosophy Heading",
      type: "string",
    }),
    defineField({
      name: "philosophyBody",
      title: "Core Philosophy Text",
      type: "text",
      rows: 4,
    }),
    defineField({
      name: "visionTitle",
      title: "Vision Heading",
      type: "string",
    }),
    defineField({
      name: "visionBody",
      title: "Vision Statement",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "missionEyebrow",
      title: "Mission Section Eyebrow",
      type: "string",
    }),
    defineField({
      name: "missionTitle",
      title: "Mission Section Heading",
      type: "string",
    }),
    defineField({
      name: "missionSubtitle",
      title: "Mission Section Subtitle",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "missionObjectives",
      title: "Mission Core Objectives",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({
              name: "number",
              title: "Order Number (e.g. 01)",
              type: "string",
            }),
            defineField({
              name: "iconType",
              title: "Icon",
              type: "string",
              options: {
                list: [
                  { title: "Leaf (Environment)", value: "leaf" },
                  { title: "Microscope (Research)", value: "microscope" },
                  { title: "Heart Pulse (Well-Being)", value: "heartPulse" },
                  { title: "Compass (Heritage Tourism)", value: "compass" },
                  { title: "Users (Social Empowerment)", value: "users" },
                ],
              },
            }),
            defineField({
              name: "title",
              title: "Objective Title",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "description",
              title: "Objective Description",
              type: "text",
              rows: 3,
              validation: (rule) => rule.required(),
            }),
          ],
        },
      ],
    }),
    defineField({
      name: "primaryCtaLabel",
      title: "Bottom Primary Button Label",
      type: "string",
    }),
    defineField({
      name: "primaryCtaHref",
      title: "Bottom Primary Button Link",
      type: "string",
    }),
    defineField({
      name: "secondaryCtaLabel",
      title: "Bottom Secondary Button Label",
      type: "string",
    }),
    defineField({
      name: "secondaryCtaHref",
      title: "Bottom Secondary Button Link",
      type: "string",
    }),
  ],
});
