import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    type: z.string(),
    year: z.number(),
    order: z.number(),
    summary: z.string(),
    focus: z.object({ software: z.string().optional(), qa: z.string().optional() }),
    focusOrder: z.object({ software: z.number().optional(), qa: z.number().optional() }).optional(),
    tags: z.array(z.string()),
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
    gallery: z.array(z.object({ file: z.string(), caption: z.string() })).default([]),
    github: z.string().url().optional(),
    youtube: z.string().regex(/^[\w-]{11}$/).optional(),
    metrics: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
  }),
});

export const collections = { projects };

