import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const ideas = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/ideas' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    cluster: z.enum(['movilidad', 'comercio-directo', 'economia-circular']),
    clusterLabel: z.string(),
    relatedVentureSlug: z.string(),
    readingMinutes: z.number().int().positive(),
    originalUrl: z.string().optional(),
    tldr: z.string(),
  }),
});

export const collections = { ideas };
