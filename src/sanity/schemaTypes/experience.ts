import { defineField, defineType } from "sanity";

export const experienceType = defineType({
  name: "experience",
  title: "Experience & Education",
  type: "document",
  fields: [
    defineField({ name: "company", title: "Company / Institute", type: "string", validation: (r) => r.required() }),
    defineField({ name: "role", title: "Role / Degree", type: "string", validation: (r) => r.required() }),
    defineField({ name: "period", title: "Period (e.g. Nov 2024 — Present)", type: "string" }),
    defineField({ name: "location", title: "Location", type: "string" }),
    defineField({ name: "current", title: "Current Role", type: "boolean", initialValue: false }),
    defineField({ name: "summary", title: "Summary", type: "text", rows: 2 }),
    defineField({ name: "impact", title: "Impact Bullets", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "techStack", title: "Tech Stack", type: "array", of: [{ type: "string" }] }),
  ],
});
