import { defineField, defineType } from "sanity";

export const techItemType = defineType({
  name: "techItem",
  title: "Core Stack Items",
  type: "document",
  fields: [
    defineField({ name: "name", title: "Technology Name", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      options: { list: ["FRONTEND", "BACKEND", "AI", "TOOLS"] },
      validation: (r) => r.required(),
    }),
  ],
});

export const useItemType = defineType({
  name: "useItem",
  title: "Uses & Gear",
  type: "document",
  fields: [
    defineField({ name: "name", title: "Name", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      options: { list: ["Hardware", "Dev", "CLI", "Apps"] },
      validation: (r) => r.required(),
    }),
    defineField({ name: "spec", title: "Spec / Subtitle", type: "string" }),
    defineField({ name: "description", title: "Description", type: "text", rows: 2 }),
    defineField({ name: "url", title: "Optional URL", type: "url" }),
  ],
});

export const guestbookEntryType = defineType({
  name: "guestbookEntry",
  title: "Guestbook Entries",
  type: "document",
  fields: [
    defineField({ name: "author", title: "Author", type: "string", validation: (r) => r.required() }),
    defineField({ name: "handle", title: "Handle", type: "string" }),
    defineField({ name: "message", title: "Message", type: "text", rows: 2, validation: (r) => r.required() }),
    defineField({ name: "createdAt", title: "Date (YYYY-MM-DD)", type: "string" }),
    defineField({ name: "accent", title: "Card Accent Tailwind Class", type: "string" }),
    defineField({ name: "rotation", title: "Tilt Degrees", type: "number" }),
  ],
});

export const bucketListItemType = defineType({
  name: "bucketListItem",
  title: "Roadmap / Bucket List",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Goal Title", type: "string", validation: (r) => r.required() }),
    defineField({ name: "category", title: "Category", type: "string" }),
    defineField({ name: "done", title: "Completed", type: "boolean", initialValue: false }),
    defineField({ name: "doneDate", title: "Completed Date", type: "string" }),
  ],
});
