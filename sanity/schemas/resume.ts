import { defineField, defineType } from "sanity";

export default defineType({
  name: "resume",
  title: "Resume",
  type: "document",
  fields: [
    defineField({ name: "summary", title: "Executive Summary", type: "text" }),
    defineField({
      name: "experience",
      title: "Experience",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "company", type: "string", title: "Company" },
            { name: "position", type: "string", title: "Position" },
            { name: "duration", type: "string", title: "Duration" },
            { name: "achievements", type: "array", of: [{ type: "string" }], title: "Achievements" },
          ],
        },
      ],
    }),
    defineField({
      name: "education",
      title: "Education",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "institution", type: "string", title: "Institution" },
            { name: "degree", type: "string", title: "Degree" },
            { name: "duration", type: "string", title: "Duration" },
            { name: "description", type: "text", title: "Description" },
          ],
        },
      ],
    }),
    defineField({
      name: "skills",
      title: "Skills",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "category", type: "string", title: "Category" },
            { name: "skills", type: "array", of: [{ type: "string" }], title: "Skills" },
          ],
        },
      ],
    }),
    defineField({ name: "awards", title: "Awards", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "pdfFile", title: "PDF Download", type: "file" }),
  ],
});
