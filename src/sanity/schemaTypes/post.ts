import { defineField, defineType } from "sanity";

export const postType = defineType({
  name: "post",
  title: "Blog Posts",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Title", type: "string", validation: (r) => r.required() }),
    defineField({ name: "slug", title: "Slug (URL id)", type: "string", validation: (r) => r.required() }),
    defineField({ name: "excerpt", title: "Excerpt", type: "text", rows: 2 }),
    defineField({ name: "publishedAt", title: "Published Date (YYYY-MM-DD)", type: "string" }),
    defineField({ name: "readTime", title: "Read Time", type: "string", initialValue: "5 min read" }),
    defineField({ name: "tags", title: "Tags", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "featured", title: "Featured", type: "boolean", initialValue: false }),
    defineField({ name: "accentGradient", title: "Accent Gradient", type: "string", initialValue: "from-blue-600/30 via-indigo-500/20 to-violet-600/30" }),
    defineField({ name: "content", title: "Paragraphs", type: "array", of: [{ type: "text" }] }),
  ],
});
