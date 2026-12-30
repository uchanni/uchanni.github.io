import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** 프로젝트 분류. 여기에 추가하면 메인 페이지 필터에도 나타납니다. */
export const CATEGORIES = {
  service: '서비스 개발',
  ai: 'AI · 컴퓨터 비전',
  infra: '인프라 · 분산 시스템',
  research: '기타 연구 · 실험',
} as const;

const categoryKeys = Object.keys(CATEGORIES) as [keyof typeof CATEGORIES, ...(keyof typeof CATEGORIES)[]];

const projects = defineCollection({
  loader: glob({
    base: './src/content/projects',
    pattern: '*/index.{md,mdx}',
    generateId: ({ entry }) => entry.split('/')[0],
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** 제목 아래 한 줄 설명 */
      subtitle: z.string(),
      /** 카드 본문 */
      summary: z.string(),
      period: z.string(),
      team: z.string(),
      role: z.string(),
      /** 확인된 결과 한 문장. 측정 조건을 함께 적습니다. */
      result: z.string().optional(),
      award: z.string().optional(),
      tech: z.array(z.string()),
      categories: z.array(z.enum(categoryKeys)).min(1),
      order: z.number(),
      cover: image().optional(),
      /** 카드 이미지 아래 짧은 설명 */
      coverLabel: z.string().default(''),
      coverPosition: z.string().default('center top'),
      coverAlt: z.string().default(''),
      /** 글자가 있는 그래프처럼 잘리면 안 되는 이미지는 contain */
      coverFit: z.enum(['cover', 'contain']).default('cover'),
      /** 이미지가 없는 프로젝트에 쓰는 전용 도식 */
      figure: z.enum(['finance-query']).optional(),
      links: z.array(z.object({ label: z.string(), href: z.url() })).default([]),
      /** 공개 링크가 없을 때 이유 */
      note: z.string().optional(),
      /** true일 때만 /projects/<폴더 이름>/ 상세 페이지를 만듭니다. */
      detail: z.boolean().default(false),
      /** 상세 페이지의 검색 설명 */
      description: z.string().optional(),
      draft: z.boolean().default(false),
    }),
});

const writing = defineCollection({
  loader: glob({ base: './src/content/writing', pattern: '**/[^_]*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects, writing };
