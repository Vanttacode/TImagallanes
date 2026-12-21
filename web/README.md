# Web TI Magallanes (Astro)

Sitio de TI Magallanes, sobre la base Astro + AstroWind de Molly Inc.

- Los precios salen de `../instagram/src/config.json`, la misma fuente que las gráficas de Instagram. Si cambias un precio ahí, cambia en todas partes.
- El WhatsApp y los datos de contacto están en `src/data/site.ts`. Mientras `whatsapp` esté vacío, los botones llevan al DM de Instagram.
- Las ilustraciones se generan con `node scripts/ill.cjs`, desde las mismas funciones del kit.
- Las secciones están en `src/components/ti/*.astro`.
- Mientras se use el dominio temporal, `src/config.yaml` tiene `robots.index: false`. Hay que pasarlo a `true` y cambiar `site` al conectar el dominio definitivo.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # genera dist/
```
