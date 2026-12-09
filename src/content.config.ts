import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Every docs page is a Markdown (or MDX) file in src/content/docs, served
// at /<its name>/ and placed in the sidebar by src/docsNav.ts.
export const collections = {
  docs: defineCollection({
    loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/docs' }),
    schema: z.object({
      title: z.string(),
      description: z.string(),
    }),
  }),
};
