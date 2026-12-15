import { defineField, defineType } from "sanity";

export const foundationHome = defineType({
  name: "foundationHome",
  title: "Foundation Home Page",
  type: "document",
  fields: [
    defineField({
      name: "heroEyebrow",
      title: "Hero Eyebrow",
      type: "string",
    }),
    defineField({
      name: "heroHeadline",
      title: "Hero Headline",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "heroSubheadline",
      title: "Hero Sub-headline",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "heroVideoFile",
      title: "Hero Background Video (MP4 / WebM)",
      type: "file",
      options: {
        accept: "video/mp4,video/webm",
      },
    }),
    defineField({
      name: "heroVideoUrl",
      title: "Hero Alternative Video URL",
      type: "url",
    }),
    defineField({
      name: "primaryCtaLabel",
      title: "Hero Primary CTA Label",
      type: "string",
    }),
    defineField({
      name: "primaryCtaHref",
      title: "Hero Primary CTA Link",
      type: "string",
    }),
    defineField({
      name: "secondaryCtaLabel",
      title: "Hero Secondary CTA Label",
      type: "string",
    }),
    defineField({
      name: "secondaryCtaHref",
      title: "Hero Secondary CTA Link",
      type: "string",
    }),
    defineField({
      name: "introEyebrow",
      title: "Quick Intro Eyebrow",
      type: "string",
    }),
    defineField({
      name: "introText",
      title: "Quick Intro Copy",
      type: "text",
      rows: 4,
    }),
    defineField({
      name: "introPillars",
      title: "Intro Philosophy Pillars",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({
              name: "iconType",
              title: "Icon",
              type: "string",
              options: {
                list: [
                  { title: "Waves (Blue Minds)", value: "waves" },
                  { title: "Leaf (Eco-Holism)", value: "leaf" },
                  { title: "Mountain (Watershed)", value: "mountain" },
                  { title: "Heart Handshake (Tourism)", value: "heartHandshake" },
                ],
              },
            }),
            defineField({
              name: "title",
              title: "Title",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "description",
              title: "Description",
              type: "text",
              rows: 2,
              validation: (rule) => rule.required(),
            }),
          ],
        },
      ],
    }),
    defineField({
      name: "activitiesEyebrow",
      title: "Activities Section Eyebrow",
      type: "string",
    }),
    defineField({
      name: "activitiesTitle",
      title: "Activities Section Title",
      type: "string",
    }),
    defineField({
      name: "activitiesSubtitle",
      title: "Activities Section Subtitle",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "featuredBadge",
      title: "Featured Congress Badge",
      type: "string",
    }),
    defineField({
      name: "featuredSectionLabel",
      title: "Featured Highlight Eyebrow",
      type: "string",
    }),
    defineField({
      name: "featuredTitle",
      title: "Featured Congress Title",
      type: "string",
    }),
    defineField({
      name: "featuredDescription",
      title: "Featured Congress Description",
      type: "text",
      rows: 4,
    }),
    defineField({
      name: "featuredImage",
      title: "Featured Congress Image",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "featuredLocationTag",
      title: "Featured Image Location Tag",
      type: "string",
    }),
    defineField({
      name: "featuredCaption",
      title: "Featured Image Caption",
      type: "string",
    }),
    defineField({
      name: "featuredPrimaryCtaLabel",
      title: "Featured Primary Button Label",
      type: "string",
    }),
    defineField({
      name: "featuredPrimaryCtaHref",
      title: "Featured Primary Button Link",
      type: "string",
    }),
    defineField({
      name: "featuredSecondaryCtaLabel",
      title: "Featured Secondary Button Label",
      type: "string",
    }),
    defineField({
      name: "featuredSecondaryCtaHref",
      title: "Featured Secondary Button Link",
      type: "string",
    }),
    defineField({
      name: "ramayanaHighlightTitle",
      title: "Ramayana Highlight Title",
      type: "string",
    }),
    defineField({
      name: "ramayanaHighlightDescription",
      title: "Ramayana Highlight Description",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "ramayanaCtaLabel",
      title: "Ramayana Link Label",
      type: "string",
    }),
    defineField({
      name: "ramayanaCtaHref",
      title: "Ramayana Link URL",
      type: "string",
    }),
    defineField({
      name: "aquaticHighlightTitle",
      title: "Aquatic & Eco-Holism Highlight Title",
      type: "string",
    }),
    defineField({
      name: "aquaticHighlightDescription",
      title: "Aquatic & Eco-Holism Highlight Description",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "aquaticCtaLabel",
      title: "Aquatic Link Label",
      type: "string",
    }),
    defineField({
      name: "aquaticCtaHref",
      title: "Aquatic Link URL",
      type: "string",
    }),
  ],
});
