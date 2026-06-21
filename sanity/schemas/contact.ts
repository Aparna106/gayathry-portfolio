import { defineField, defineType } from "sanity";

export default defineType({
  name: "contact",
  title: "Contact",
  type: "document",
  fields: [
    defineField({ name: "intro", title: "Introduction Copy", type: "text" }),
    defineField({ name: "closingStatement", title: "Closing Statement", type: "string" }),
  ],
});
