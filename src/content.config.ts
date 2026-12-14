import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

// Projects and publications are one MDX file each. Newest `date` shows first.
const entry = z.object({
  title: z.string(),
  url: z.string().url().optional(),
  date: z.coerce.date(),
  tags: z.array(z.string()).default([]),
});

export const collections = {
  projects: defineCollection({ loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/projects" }), schema: entry }),
  publications: defineCollection({ loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/publications" }), schema: entry }),
};
