import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

export const collections = {
  razvoroty: defineCollection({
    loader: glob({ pattern: ['**/*.mdx', '!**/_*.mdx'], base: './src/content/razvoroty' }),
    schema: z.object({ title: z.string(), section: z.string(), intro: z.string(), technique: z.string().optional(), order: z.number().int() }),
  }),
};
