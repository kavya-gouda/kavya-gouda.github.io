import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const blog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    // When set, the post lives elsewhere (e.g. LinkedIn) and the card links out.
    externalUrl: z.url().optional(),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    year: z.number(),
    order: z.number(),
    status: z.enum(["Shipped", "Lab", "Learning", "Building"]),
    stack: z.array(z.string()).default([]),
    repo: z.url().optional(),
    featured: z.boolean().default(true),
  }),
});

// Chapters are pulled from separate GitHub repos by scripts/sync-courses.mjs into
// src/content/courses/<course>/chapters/*.md. The entry id is "<course>/<file-name>".
const courses = defineCollection({
  loader: glob({
    pattern: "*/chapters/*.md",
    base: "./src/content/courses",
    generateId: ({ entry }) => entry.replace(/\.md$/, "").replace("/chapters/", "/"),
  }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    course: z.string(),
    order: z.number(),
    section: z.string(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog, projects, courses };