import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { categories, outcomes } from './data/site';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/posts' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      summary: z.string().default(''),
      // explore = finding your topic (until 8 Jan), passion = the actual project (8 Jan – 8 Feb)
      phase: z.enum(['explore', 'passion']).default('explore'),
      category: z.enum(categories.map((c) => c.id) as [string, ...string[]]),
      // Link every post to the learning outcomes it provides evidence for
      outcomes: z.array(z.enum(outcomes.map((o) => o.code) as [string, ...string[]])).default([]),
      tags: z.array(z.string()).default([]),
      cover: image().optional(),
      coverAlt: z.string().default(''),
      draft: z.boolean().default(false),
    }),
});

export const collections = { posts };
