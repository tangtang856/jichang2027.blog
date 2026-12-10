import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { CORE_TOPICS } from '../config/site';
import { BRANDS } from '../data/brands';

export const GET: APIRoute = async () => {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  const tutorials = await getCollection('tutorials', ({ data }) => !data.draft);

  const items = [
    ...CORE_TOPICS.map((t) => ({
      type: '专题',
      title: t.keyword,
      description: t.description,
      url: t.href,
      tags: [t.keyword],
    })),
    ...BRANDS.map((b) => ({
      type: '品牌',
      title: `${b.name}${b.englishName ? ` (${b.englishName})` : ''}`,
      description: `${b.lineSummary} · ${b.summary}`,
      url: `/brands/${b.slug}/`,
      tags: b.tags,
    })),
    ...posts.map((p) => ({
      type: '文章',
      title: p.data.title,
      description: p.data.description,
      url: `/blog/${p.id}/`,
      tags: [p.data.topicLabel, ...p.data.tags],
    })),
    ...tutorials.map((t) => ({
      type: '教程',
      title: t.data.title,
      description: t.data.description,
      url: `/tutorials/${t.id}/`,
      tags: [t.data.categoryLabel, t.data.platform, t.data.difficulty, ...t.data.tags],
    })),
  ];

  return new Response(JSON.stringify(items), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
