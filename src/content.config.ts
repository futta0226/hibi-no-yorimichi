import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// 日付は年月日の文字列で保持。閲覧地のタイムゾーンで前日にずれないようにします。
const diary = defineCollection({
  loader: glob({ base: './src/content/diary', pattern: '*.{md,mdx}' }),
  schema: z.object({
    title: z.string().trim().min(1),
    date: z.preprocess(
      value => value instanceof Date ? value.toISOString().slice(0, 10) : value,
      z.iso.date(),
    ),
    tags: z.array(z.string().trim().min(1)).default([]).transform(values => [...new Set(values)]),
    description: z.string().trim().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { diary };
