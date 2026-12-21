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
