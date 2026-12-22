// llms.txt: resumen de TI Magallanes para modelos de lenguaje (llmstxt.org).
import type { APIRoute } from 'astro';
import { cfg, SITE_DATA, uf, clp } from '~/data/site';
import { RESUMEN, abs } from '~/data/schema';
import { getGuias } from '~/data/guias';
import { FAQ } from '~/data/faq';

export const GET: APIRoute = async () => {
  const guias = await getGuias();
  const V = cfg.vecino;
  const txt = `# TI Magallanes

> ${RESUMEN}

Datos clave:
- Ubicación: ${cfg.ciudad}, región de Magallanes, Chile. Atención en terreno en Punta Arenas; otras localidades con el plan ${cfg.aMedida.nombre}.
- Servicio: soporte informático para empresas (mantención de computadores, notebooks, celulares, impresoras, redes y equipos especiales como POS, máquinas expendedoras y cámaras), monitoreo remoto y respaldos.
- Precios: ${cfg.notaPrecios} Se factura en pesos al valor de la UF del día. Empresa emisora: ${SITE_DATA.razonSocial}.
- Contacto: WhatsApp ${SITE_DATA.telefono} (https://wa.me/${SITE_DATA.whatsapp}), Instagram ${SITE_DATA.handle} (${SITE_DATA.instagram}). Diagnóstico inicial sin costo.

## Planes

${cfg.planes.map((p) => `- Plan ${p.nombre} (${p.equipos}): ${uf(p.uf)} UF + IVA al mes (≈ ${clp(p.uf)}). ${p.promesa} Incluye: ${p.incluye.join('; ')}. Hora en terreno adicional: ${uf(p.horaExtra)} UF.`).join('\n')}
- Plan ${cfg.aMedida.nombre} (${cfg.aMedida.equipos}): a medida. ${cfg.aMedida.para}.
- ${V.nombre} (${V.para}, por ejemplo ${V.ejemplos}): ${uf(V.uf)} UF + IVA al mes. Incluye: ${V.incluye.join('; ')}.
- Extras: ${cfg.extras.map(([t, v]) => `${t} ${uf(v as number)} UF`).join('; ')}.

## Páginas

- [Inicio y planes](${abs('/')}): planes, Convenio Vecino, servicios, monitoreo y preguntas frecuentes.
- [Guías](${abs('/guias')}): artículos para dueños y gerentes.

## Guías

${guias.map((g) => `- [${g.data.title}](${abs('/guias/' + g.id + '.md')}): ${g.data.resumen}`).join('\n')}

## Preguntas frecuentes

${FAQ.map((f) => `- ${f.q} ${f.a}`).join('\n')}

## Optional

- [Contenido completo](${abs('/llms-full.txt')})
`;
  return new Response(txt, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
