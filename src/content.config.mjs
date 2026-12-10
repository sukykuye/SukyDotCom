import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const stat = z.object({ value: z.string(), label: z.string() });

const work = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/work" }),
  schema: z.object({
    title: z.string(),
    category: z.string(),
    status: z.string().optional(),
    summary: z.string(),
    order: z.number(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
    stats: z.array(stat).default([]),
    facts: z
      .array(z.object({ label: z.string(), value: z.string() }))
      .default([]),
    decisions: z
      .array(
        z.object({
          title: z.string(),
          context: z.string(),
          options: z.string(),
          decision: z.string(),
          rationale: z.string(),
        }),
      )
      .default([]),
    questions: z
      .array(z.object({ question: z.string(), answer: z.string() }))
      .default([]),
  }),
});

export const collections = { work };
