import { defineField, defineType } from "sanity";

export default defineType({
  name: "about",
  title: "About",
  type: "document",
  fields: [
    defineField({ name: "heroHeadline", title: "Hero Headline", type: "string" }),
    defineField({ name: "heroSubheadline", title: "Hero Subheadline", type: "text" }),
    defineField({ name: "biography", title: "Biography", type: "text" }),
    defineField({
      name: "philosophy",
      title: "Philosophy Quotes",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "quote", type: "text", title: "Quote" },
            { name: "attribution", type: "string", title: "Attribution" },
          ],
        },
      ],
    }),
    defineField({
      name: "timeline",
      title: "Timeline",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "year", type: "string", title: "Year" },
            { name: "title", type: "string", title: "Title" },
            { name: "organization", type: "string", title: "Organization" },
            { name: "description", type: "text", title: "Description" },
          ],
        },
      ],
    }),
    defineField({
      name: "disciplines",
      title: "Creative Disciplines",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "title", type: "string", title: "Title" },
            { name: "description", type: "text", title: "Description" },
          ],
        },
      ],
    }),
    defineField({
      name: "archiveImages",
      title: "Personal Archive Images",
      type: "array",
      of: [{ type: "reference", to: [{ type: "photography" }] }],
    }),
  ],
});
