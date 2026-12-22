import type { APIRoute } from 'astro';
import { getGuias, fecha } from '~/data/guias';
import { abs } from '~/data/schema';
export async function getStaticPaths() {
  return (await getGuias()).map((g) => ({ params: { slug: g.id }, props: { g } }));
}
export const GET: APIRoute = ({ props }) => {
  const { g } = props as { g: Awaited<ReturnType<typeof getGuias>>[number] };
  const d = g.data;
  const faq = d.faq.length ? '\n\n## Preguntas frecuentes\n\n' + d.faq.map((f) => `### ${f.q}\n\n${f.a}`).join('\n\n') : '';
  return new Response(`# ${d.title}\n\n> ${d.resumen}\n\nPublicado: ${fecha(d.publishedAt)} · Fuente: ${abs('/guias/' + g.id)} · Autor: TI Magallanes\n\n${g.body}${faq}\n`, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
};
