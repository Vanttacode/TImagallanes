import type { APIRoute } from 'astro';
import { GET as resumen } from './llms.txt';
import { getGuias } from '~/data/guias';
import { abs } from '~/data/schema';

export const GET: APIRoute = async (ctx) => {
  const head = await (await (resumen as (c: typeof ctx) => Promise<Response>)(ctx)).text();
  const guias = await getGuias();
  const body = guias.map((g) => `# ${g.data.title}\n\nURL: ${abs('/guias/' + g.id)}\n\nRespuesta corta: ${g.data.resumen}\n\n${g.body}`).join('\n\n---\n\n');
  return new Response(`${head}\n\n---\n\n${body}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
