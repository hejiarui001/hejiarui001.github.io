import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const emptyToUndefined = <T extends z.ZodTypeAny>(schema: T) =>
  z.preprocess((v) => (v === '' || v === null ? undefined : v), schema);

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    date: z.coerce.date(),
    category: z.enum(['嵌入式与硬件', '网络架构', '效率工具']),
    tags: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    status: z.enum(['Active', 'Maintained', 'Archived']).default('Active'),
    metrics: emptyToUndefined(z.string().optional()),
    order: z.number().default(100),
    repoUrl: emptyToUndefined(z.string().url().optional()),
    cover: emptyToUndefined(z.string().optional()),
    license: emptyToUndefined(z.string().optional()),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    cover: emptyToUndefined(z.string().optional()),
  }),
});

const docs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/docs' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    section: z.string(),
    order: z.number().default(100),
  }),
});

export const collections = { projects, blog, docs };
