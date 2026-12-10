import type { APIRoute } from 'astro';

export function getStaticPaths() {
  const key = process.env.INDEXNOW_KEY?.trim();
  if (!key) return [];
  return [{ params: { indexnowKey: key } }];
}

export const GET: APIRoute = ({ params }) => {
  const key = params.indexnowKey ?? '';
  return new Response(key, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
