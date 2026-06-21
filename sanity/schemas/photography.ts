import { defineField, defineType } from "sanity";

export default defineType({
  name: "photography",
  title: "Photography",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Title", type: "string", validation: (r) => r.required() }),
    defineField({ name: "slug", title: "Slug", type: "slug", options: { source: "title" } }),
    defineField({ name: "image", title: "Image", type: "image", options: { hotspot: true } }),
    defineField({ name: "alt", title: "Alt Text", type: "string", validation: (r) => r.required() }),
    defineField({ name: "caption", title: "Caption", type: "string" }),
    defineField({ name: "location", title: "Location", type: "string" }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      options: {
        list: ["Travel", "Hospitality", "Lifestyle", "Editorial", "Architecture", "Nature", "Street"],
      },
    }),
    defineField({
      name: "aspectRatio",
      title: "Aspect Ratio",
      type: "string",
      options: { list: ["portrait", "landscape", "square", "wide"] },
    }),
    defineField({ name: "featured", title: "Featured", type: "boolean" }),
    defineField({ name: "metaTitle", title: "Meta Title", type: "string" }),
    defineField({ name: "metaDescription", title: "Meta Description", type: "text" }),
  ],
  preview: {
    select: { title: "title", subtitle: "category", media: "image" },
  },
});
