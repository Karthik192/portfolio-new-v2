import { defineField, defineType } from "sanity";

export const projectType = defineType({
  name: "project",
  title: "Projects",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Title", type: "string", validation: (r) => r.required() }),
    defineField({ name: "slug", title: "Slug (URL id)", type: "string", validation: (r) => r.required() }),
    defineField({ name: "category", title: "Category", type: "string" }),
    defineField({ name: "tagline", title: "Tagline", type: "string" }),
    defineField({ name: "description", title: "Description", type: "text", rows: 3 }),
    defineField({ name: "highlights", title: "Highlights", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "techStack", title: "Tech Stack", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "gradient", title: "Tailwind Gradient Classes", type: "string", initialValue: "from-blue-600 via-indigo-600 to-violet-700" }),
    defineField({ name: "githubUrl", title: "GitHub URL", type: "url" }),
    defineField({ name: "liveUrl", title: "Live / DOI URL", type: "url" }),
    defineField({ name: "stars", title: "GitHub Stars", type: "number" }),
    defineField({ name: "year", title: "Year", type: "string" }),
    defineField({ name: "role", title: "Role", type: "string" }),
    defineField({ name: "projectType", title: "Project Type", type: "string" }),
    defineField({ name: "featured", title: "Featured on Homepage", type: "boolean", initialValue: true }),
    defineField({
      name: "metrics",
      title: "Metrics (2x2 Grid)",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "label", title: "Label", type: "string" },
            { name: "value", title: "Value", type: "string" },
          ],
        },
      ],
    }),
    defineField({
      name: "sections",
      title: "Case Study Sections",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "number", title: "Number (e.g. 01)", type: "string" },
            { name: "title", title: "Heading", type: "string" },
            { name: "body", title: "Body", type: "text" },
          ],
        },
      ],
    }),
  ],
});
