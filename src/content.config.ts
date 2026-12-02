import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// 프로젝트: 프로젝트 1개 = 파일 1개. /work 썸네일과 /work/[id] 상세가 여기서 나온다.
const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    role: z.string(),
    team: z.string().optional(),
    period: z.string(),
    category: z.string(),
    link: z.string().url().optional(),
    thumbnail: z.string().optional(),
    problem: z.string().optional(),
    did: z.array(z.string()).default([]),
    result: z.string().optional(),
    order: z.number().default(99),
    featured: z.boolean().default(false),
  }),
});

const summary = z.array(z.string()).max(3).optional();

// 프로젝트 관련 글. project 값이 projects의 파일 이름과 같으면 프로젝트 상세에 자동으로 모인다.
const work = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/work' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    project: z.string().optional(),
    category: z.string(),
    tags: z.array(z.string()).default([]),
    summary,
    cover: z.string().optional(),
    canonical: z.string().url().optional(),
    draft: z.boolean().default(false),
  }),
});

// 잡담 · 이슈 글.
const notes = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    pubDate: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    summary,
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects, work, notes };
