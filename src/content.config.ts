import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// The pages show the UTC day, so a date with a time could show the wrong day.
const dateMessage = 'Write the post date as YYYY-MM-DD, with no time and no quotes.';

const blog = defineCollection({
  loader: glob({ pattern: '*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z
      .date({ error: dateMessage })
      .refine((date) => date.getTime() % 86_400_000 === 0, { error: dateMessage }),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
