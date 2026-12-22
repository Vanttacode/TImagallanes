# TI Magallanes

Marca, planes y contenido de Instagram de TI Magallanes (soporte TI para empresas en Punta Arenas).

- `ESTRATEGIA.md`: veredicto de marca, competencia, planes en UF, perfil, calendario y captions.
- `instagram/out/`: gráficas listas para subir (`feed/`, `stories/`, `perfil/`).
- `instagram/src/config.json`: precios, nombres de planes y usuario. Edita y regenera:

```bash
NODE_PATH=$(npm root -g) node instagram/src/render.cjs
node kit/build.cjs
```

- `kit/`: página vitrina del kit (index.html + imágenes).
- `brand/`: logos originales, isotipo con transparencia y fuentes.

## Web: dominio definitivo, Google y buscadores de IA

En Vercel → proyecto → Settings → Environment Variables (Production): `SITE_URL` = `https://timagallanes.cl` (o el dominio elegido) e `INDEXABLE` = `true`, y volver a desplegar. Mientras `INDEXABLE` no sea `true`, el sitio lleva `noindex` y robots.txt bloquea el rastreo (dominio temporal).

Incluye: respuesta corta al inicio, JSON-LD (ProfessionalService con los planes en UF, FAQPage, BlogPosting, BreadcrumbList), `/llms.txt`, `/llms-full.txt`, versión `.md` de cada guía y robots.txt abierto a GPTBot, ClaudeBot, PerplexityBot, Google-Extended y otros. Las guías están en `web/src/content/guias/`.
