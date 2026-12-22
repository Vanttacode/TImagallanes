// robots.txt: cerrado en el dominio temporal; abierto a Google y a los rastreadores de IA con INDEXABLE=true.
import type { APIRoute } from 'astro';
import { base } from '~/data/schema';
const IA = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended', 'Bingbot', 'meta-externalagent', 'CCBot'];
export const GET: APIRoute = () => {
  const ok = process.env.INDEXABLE === 'true';
  const body = ok
    ? `# TI Magallanes: bienvenidos buscadores y asistentes de IA.\n# Resumen para modelos de lenguaje: ${base()}/llms.txt\n\nUser-agent: *\nAllow: /\n\n${IA.map((b) => `User-agent: ${b}\nAllow: /`).join('\n\n')}\n\nSitemap: ${base()}/sitemap-index.xml\n`
    : `# Dominio temporal: no indexar. Se abre al configurar el dominio definitivo.\nUser-agent: *\nDisallow: /\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
