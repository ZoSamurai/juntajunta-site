import { defineCollection, z } from 'astro:content';

export const BLOG_CATEGORIES = [
  'Organização Financeira',
  'Privacidade & Segurança',
  'Guias do App',
] as const;

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string().min(10).max(120),
    description: z.string().min(30).max(200),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    author: z.string().default('Gabriel de Paula'),
    category: z.enum(BLOG_CATEGORIES),
    readingTime: z.string().min(3).max(30),
    featured: z.boolean().default(false),
    keywords: z.array(z.string()).default([]),
  }),
});

export const collections = { blog };
