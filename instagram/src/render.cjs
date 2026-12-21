// Genera todas las gráficas de Instagram de TI Magallanes (PNG).
// Uso:  node instagram/src/render.cjs          → todo
//       node instagram/src/render.cjs p03      → solo piezas que empiezan con "p03"
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const { cfg, page, icon, ill, svg, iso, ck, uf, ufClp, ISO, css } = require('./lib.cjs');
const { posts, night, T, box } = require('./posts.cjs');

const ROOT = path.resolve(__dirname, '../..');
const OUT = path.join(ROOT, 'instagram/out');
const FARO = cfg.planes[0];
const L = 'left:80px;right:80px';

// ───────── Historias 1080x1920 (zona segura: 250px arriba y abajo) ─────────
const stories = [
  {
    id: 's01-presentacion',
    theme: 'dark',
    html: night(1080, 1920, 1080, ill.lighthouse(880, 1140, 0.75)) +
      `<div class="abs" style="left:170px;top:300px;width:620px;height:620px;border-radius:50%;background:radial-gradient(circle,rgba(255,0,153,.35),transparent 65%)"></div>` +
      iso(220, 330, 520) +
      `<div class="abs" style="left:0;right:0;top:1150px;bottom:0;background:linear-gradient(180deg,rgba(5,5,7,0),#050507 18%)"></div>` +
      box(`${L};top:1230px`, `<span class="pill m">Nuevo en ${cfg.ciudad}</span>${T('Soporte TI para empresas.', 'x3', 'margin-top:30px')}<div class="b s dim" style="margin-top:22px">Computadores, celulares, impresoras y equipos especiales.</div>`),
  },
  {
    id: 's02-encuesta',
    theme: 'cy',
    html: box(`${L};top:300px`, `<span class="pill">Encuesta</span>${T('¿Cuántos computadores tiene tu empresa?', 'x3', 'margin-top:34px')}`) +
      box(`${L};top:900px;height:420px;border:4px dashed rgba(5,5,7,.35);border-radius:40px;display:flex;align-items:center;justify-content:center`, `<div style="font:600 30px I;opacity:.55">Pega aquí el sticker de encuesta</div>`) +
      box(`${L};top:1420px`, `<div class="b s">Te respondemos con el plan que te corresponde.</div>`),
  },
  {
    id: 's03-vecino',
    theme: 'mag',
    html: svg(1080, 1920, `<rect y="1540" width="1080" height="380" fill="#B5006C"/>${ill.shop(560, 1570, 0.78)}`) +
      box(`${L};top:300px`, `<span class="pill">Negocios de barrio</span>${T('¿Tienes un negocio chico?', 'x3', 'margin-top:30px')}<div class="b" style="margin-top:30px">Con el ${cfg.vecino.nombre} tienes tu hora técnica todos los meses por ${uf(cfg.vecino.uf)} UF.</div><div style="margin-top:44px"><span class="btn k">Escribe «VECINO»</span></div>`),
  },
  {
    id: 's04-tip',
    theme: 'lt',
    html: box(`${L};top:300px`, `<span class="pill">Tip TI</span>${T('Reinicia tu computador una vez por semana.', 'x3', 'margin-top:34px')}<div class="b" style="margin-top:34px;color:#4C515D">Libera memoria, instala actualizaciones pendientes y evita el clásico “anda lento”.</div>`) +
      svg(1080, 1920, ill.laptop(540, 1560, 1.25)),
  },
  {
    id: 's05-planes',
    theme: 'dark',
    html: night(1080, 1920, 1500, ill.lighthouse(860, 1560, 0.6), 20) +
      box(`${L};top:300px`, `<span class="pill w">Planes</span>${T(`Desde ${uf(FARO.uf)} UF al mes.`, 'x2', 'margin-top:30px')}<div class="b s dim" style="margin-top:20px">${cfg.notaPrecios}</div>`) +
      box(`${L};top:820px;display:flex;flex-direction:column;gap:18px`, cfg.planes.map((p) => `<div class="glass" style="padding:28px 34px;display:flex;justify-content:space-between;align-items:center"><div><div style="font:800 36px U;letter-spacing:-.02em">${p.nombre}</div><div style="font:500 24px I;opacity:.65;margin-top:4px">${p.equipos}</div></div><div style="font:900 44px U;color:${p.popular ? '#FF0099' : '#00E5FF'}">${uf(p.uf)} UF</div></div>`).join('')),
  },
];

// ───────── Portadas de destacados (1080x1080, se ven en círculo) ─────────
const hl = (id, bg, inner) => ({
  id,
  html: `<!doctype html><html><head><meta charset="utf-8"><style>${css(1080, 1080)}body:after{display:none}</style></head><body style="background:${bg}">${svg(1080, 1080, inner)}</body></html>`,
});
const highlights = [
  hl('h01-planes', '#050507', ill.lighthouse(540, 900, 0.95)),
  hl('h02-vecino', '#FF0099', ill.shop(540, 860, 0.95, 'VECINO')),
  hl('h03-servicios', '#00E5FF', ill.laptop(540, 700, 1.6)),
  hl('h04-equipos', '#050507', ill.vending(470, 900, 1.1) + ill.pos(760, 900, 0.95)),
  hl('h05-tips', '#EFFCFF', `<circle cx="540" cy="540" r="330" fill="#FF0099"/><g transform="translate(540 540) scale(15) translate(-12 -12)"><path d="M3 12h1m8 -9v1m8 8h1m-15.4 -6.4l.7 .7m12.1 -.7l-.7 .7" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/><path d="M9 16a5 5 0 1 1 6 0a3.5 3.5 0 0 0 -1 3a2 2 0 0 1 -4 0a3.5 3.5 0 0 0 -1 -3" fill="#fff"/><path d="M9.7 17l4.6 0" stroke="#FF0099" stroke-width="1.2"/></g>`),
  hl('h06-contacto', '#050507', ill.phone(540, 560, 1.45, -8)),
];

const profile = `<!doctype html><html><head><meta charset="utf-8"><style>${css(1080, 1080)}body:after{display:none}</style></head><body>
<div class="abs" style="inset:0;background:radial-gradient(circle at 50% 55%,rgba(255,0,153,.28),transparent 58%)"></div>
${iso(170, 175, 740)}</body></html>`;

// ───────── render ─────────
const footer = (theme, i, n) => {
  const ink = theme === 'dark' ? '#fff' : '#050507';
  const arrow = theme === 'dark' ? '#050507' : '#fff';
  return `<div class="foot" style="color:${ink}"><div class="logo"><img src="${ISO}">TI MAGALLANES</div><div style="display:flex;align-items:center"><div class="prog">${Array.from({ length: n }, (_, k) => `<i class="${k === i ? 'on' : ''}"></i>`).join('')}</div>${i < n - 1 ? `<div class="swipe">${icon('arrow-right', 40, arrow, 2.6)}</div>` : ''}</div></div>`;
};

(async () => {
  const filter = process.argv[2] || '';
  const want = (name) => !filter || name.startsWith(filter);
  for (const d of ['feed', 'stories', 'perfil']) fs.mkdirSync(path.join(OUT, d), { recursive: true });
  const browser = await chromium.launch();
  const pg = await browser.newPage();
  const tmp = path.join(OUT, '.tmp.html');
  const load = async (html, W, H) => {
    await pg.setViewportSize({ width: W, height: H });
    fs.writeFileSync(tmp, html);
    await pg.goto('file://' + tmp);
    await pg.evaluate(() => document.fonts.ready);
    await pg.waitForTimeout(60);
  };
  const log = (f) => console.log('✓', path.relative(ROOT, f));

  for (const p of posts) {
    if (!want(p.id)) continue;
    const n = p.slides.length;
    const name = (k) => path.join(OUT, 'feed', n > 1 ? `${p.id}-${k + 1}.png` : `${p.id}.png`);
    if (p.pano) {
      const W = 1080 * n;
      const inner = p.scene + p.slides.map((s, k) => `<div class="abs" style="left:${k * 1080}px;top:0;width:1080px;height:1350px">${s.html}${footer('dark', k, n)}</div>`).join('');
      await load(page(inner, { W, H: 1350, noFoot: true }), W, 1350);
      for (let k = 0; k < n; k++) {
        await pg.screenshot({ path: name(k), clip: { x: k * 1080, y: 0, width: 1080, height: 1350 } });
        log(name(k));
      }
      continue;
    }
    for (let k = 0; k < n; k++) {
      const s = p.slides[k];
      await load(page(s.html, { theme: s.theme, i: k, n, css: s.css }), 1080, 1350);
      await pg.screenshot({ path: name(k) });
      log(name(k));
    }
  }
  for (const s of stories) {
    if (!want(s.id)) continue;
    const f = path.join(OUT, 'stories', s.id + '.png');
    await load(page(s.html, { theme: s.theme, W: 1080, H: 1920, css: '.foot{bottom:250px}' }), 1080, 1920);
    await pg.screenshot({ path: f });
    log(f);
  }
  for (const h of highlights) {
    if (!want(h.id)) continue;
    const f = path.join(OUT, 'perfil', h.id + '.png');
    await load(h.html, 1080, 1080);
    await pg.screenshot({ path: f });
    log(f);
  }
  if (want('foto')) {
    const f = path.join(OUT, 'perfil', 'foto-perfil.png');
    await load(profile, 1080, 1080);
    await pg.screenshot({ path: f });
    log(f);
  }
  fs.rmSync(tmp, { force: true });
  await browser.close();
})();
