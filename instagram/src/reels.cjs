// Reels TI Magallanes para dueños y gerentes (1080x1920, 30 fps).
// Escenas en HTML con animaciones CSS; el render congela el reloj y avanza cuadro a cuadro.
// Uso: node instagram/src/reels.cjs [r1|r2|r3|r4]
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');
const { chromium } = require('playwright');
const { cfg, icon, ill, svg, uf, ufClp, ISO, css } = require('./lib.cjs');
const W = 1080, H = 1920, FPS = 30;
const OUT = path.resolve(__dirname, '../out/reels');
const K = '#050507', M = '#FF0099', CY = '#00E5FF', ICE = '#EFFCFF';
const P = Object.fromEntries(cfg.planes.map((p) => [p.id, p]));

const anim = `
@keyframes vis{0%{opacity:0}2%{opacity:1}98%{opacity:1}100%{opacity:0}}
@keyframes up{from{opacity:0;transform:translateY(80px)}to{opacity:1;transform:none}}
@keyframes pop{0%{opacity:0;transform:scale(.55)}70%{transform:scale(1.07)}100%{opacity:1;transform:scale(1)}}
@keyframes fade{from{opacity:0}to{opacity:1}}
@keyframes strike{from{width:0}to{width:100%}}
@keyframes grow{from{transform:scaleX(0)}to{transform:scaleX(1)}}
@keyframes blink{0%,49%{opacity:1}50%,100%{opacity:.15}}
@keyframes shake{0%,100%{transform:translateX(0)}20%{transform:translateX(-14px)}40%{transform:translateX(12px)}60%{transform:translateX(-8px)}80%{transform:translateX(6px)}}
@keyframes sweep{0%{transform:rotate(-8deg)}50%{transform:rotate(8deg)}100%{transform:rotate(-8deg)}}
.sc{position:absolute;inset:0;opacity:0;overflow:hidden}
.a{opacity:0}
.tag{display:inline-flex;align-items:center;gap:12px;font:700 30px/1 I;padding:16px 28px;border-radius:999px;background:${M};color:#fff}
.tag.c{background:${CY};color:${K}}.tag.k{background:${K};color:#fff}.tag.w{background:#fff;color:${K}}
`;
const scene = (s, e, html, bg = K, color = '#fff') => `<div class="sc" style="background:${bg};color:${color};animation:vis ${e - s}s linear ${s}s both">${html}</div>`;
const A = (t, kind, html, style = '', dur = 0.55) => `<div class="a" style="animation:${kind} ${dur}s cubic-bezier(.2,.8,.2,1) ${t}s both;${style}">${html}</div>`;
const box = (top, html, o = {}) => `<div class="abs" style="left:${o.left ?? 80}px;top:${top}px;width:${o.w ?? 920}px;${o.css || ''}">${html}</div>`;
const d = (t, size, extra = '') => `<div style="font:800 ${size}px/1.03 U;letter-spacing:-.035em;${extra}">${t}</div>`;
const b = (t, size = 46, extra = '') => `<div style="font:500 ${size}px/1.38 I;${extra}">${t}</div>`;
const words = (t0, text, size, step = 0.13, extra = '') => `<div style="font:800 ${size}px/1.05 U;letter-spacing:-.035em;${extra}">${text.split(' ').map((w, k) => `<span class="a" style="display:inline-block;margin-right:.26em;animation:up .5s cubic-bezier(.2,.8,.2,1) ${(t0 + k * step).toFixed(2)}s both">${w}</span>`).join('')}</div>`;
const logo = (dark = true) => `<div class="abs" style="left:80px;top:190px;display:flex;align-items:center;gap:14px;font:700 30px CP;color:${dark ? '#fff' : K};z-index:5"><img src="${ISO}" style="height:62px">TI MAGALLANES</div>`;
const tick = (t, text, col = CY, ic = 'check', ink = K) => A(t, 'up', `<div style="display:flex;gap:22px;align-items:center;font:600 44px/1.3 I;margin-bottom:26px"><span style="flex:none;width:62px;height:62px;border-radius:50%;background:${col};display:grid;place-items:center">${icon(ic, 36, ink, 3)}</span><span>${text}</span></div>`);
const handle = (t, col = '#fff') => box(1420, A(t, 'fade', `<div style="font:700 40px I;opacity:.85;color:${col}">${cfg.handle}</div>`));
const doc = (dur, body) => `<!doctype html><html><head><meta charset="utf-8"><style>${css(W, H)}${anim}</style></head><body>${body}
<div class="abs" style="left:0;top:0;height:10px;width:${W}px;background:linear-gradient(90deg,${M},${CY});transform-origin:left;animation:grow ${dur}s linear 0s both;z-index:60"></div></body></html>`;
// cierre con faro
const outro = (s, e, title, sub) => scene(s, e, logo() + svg(W, H, `<rect width="${W}" height="${H}" fill="url(#skyG)"/>${ill.stars(W, 1100, 70)}${ill.range(W, 1240, 260, '#0d1a22', 1, 5)}${ill.sea(W, 1460, H)}${ill.lighthouse(820, 1500, 0.95)}`) +
  box(430, A(s + 0.1, 'up', d(title, 118))) + box(830, A(s + 0.5, 'up', b(sub, 46, 'max-width:640px'))) + box(1110, A(s + 0.9, 'fade', `<div style="font:700 40px I;color:${CY}">${cfg.handle}</div>`)));

// ───────── R1 · la hora caída ─────────
const r1dur = 20;
const reel1 = doc(r1dur, [
  scene(0, 3.4, logo() + box(470, words(0.1, '¿Cuánto te cuesta una hora con los computadores caídos?', 104, 0.12)) +
    box(1260, A(2, 'fade', `<div style="display:flex;align-items:center;gap:18px;font:700 40px I;color:${M};animation:blink 1s steps(1) 2s infinite">${icon('alert-triangle', 54, M, 2.4)} SIN CONEXIÓN</div>`))),
  scene(3.4, 8.2, logo() + box(400, A(3.45, 'up', `<span class="tag c">Hagamos la cuenta</span>`)) +
    box(540, A(3.7, 'up', `<div style="display:flex;align-items:baseline;gap:24px">${d('10', 220, `color:${CY}`)}${b('personas paradas', 54)}</div>`)) +
    box(800, A(4.5, 'up', `<div style="display:flex;align-items:baseline;gap:24px">${d('× 2', 220, `color:${M}`)}${b('horas', 54)}</div>`)) +
    box(1080, A(5.4, 'pop', `<div style="display:flex;align-items:baseline;gap:24px">${d('=&nbsp;20', 220, 'white-space:nowrap')}${b('horas de sueldo pagadas sin trabajar', 46, 'max-width:380px')}</div>`))),
  scene(8.2, 11.6, logo(false) + box(420, A(8.25, 'up', d('Y eso sin contar…', 96))) +
    box(720, tick(8.8, 'Clientes que no atendiste', K, 'x', '#fff') + tick(9.3, 'Boletas que no emitiste', K, 'x', '#fff') + tick(9.8, 'Correos que no salieron', K, 'x', '#fff') + tick(10.3, 'El estrés de no saber a quién llamar', K, 'x', '#fff')), M, K),
  scene(11.6, 14.6, logo() + box(560, A(11.7, 'pop', d('Una sola caída cuesta más que un plan al mes.', 108))), K),
  scene(14.6, 17.6, logo(false) + box(420, A(14.7, 'up', `<span class="tag k">Plan ${P.faro.nombre}</span>`)) +
    box(540, A(14.9, 'pop', d(`${uf(P.faro.uf)} <span style="font-size:70px">UF/mes</span>`, 180))) +
    box(770, A(15.3, 'fade', b(`${ufClp(P.faro.uf)} + IVA · ${P.faro.equipos}`, 42, 'opacity:.75'))) +
    box(900, tick(15.6, 'Visita de mantención todos los meses') + tick(16, 'Soporte remoto ilimitado') + tick(16.4, 'Respuesta en 4 horas hábiles')), ICE, K),
  outro(17.6, r1dur, 'Escribe<br><span style="color:' + M + ';font-size:84px">DIAGNÓSTICO</span>', 'Revisamos tu oficina sin costo y te decimos dónde estás expuesto.'),
].join(''));

// ───────── R2 · el sobrino ─────────
const r2dur = 20;
const qs = [['clock', '¿Quién te contesta un lunes a las 9 de la mañana?'], ['database', '¿Dónde están tus respaldos y cuándo los probaste?'], ['lock', '¿Quién tiene las claves de tus sistemas?']];
const reel2 = doc(r2dur, [
  scene(0, 3.2, logo() + box(520, A(0.1, 'up', d('Tu sobrino', 150)) + A(0.4, 'up', d('no es tu', 150)) +
    `<div class="a" style="position:relative;display:inline-block;animation:up .5s cubic-bezier(.2,.8,.2,1) .7s both">${d('área de TI.', 150, `color:${M}`)}</div>`) +
    box(1260, A(1.9, 'fade', b('(aunque sepa mucho de computadores)', 40, 'opacity:.65')))),
  scene(3.2, 5, logo(false) + box(640, A(3.25, 'pop', d('Hazte 3 preguntas.', 130))), CY, K),
  ...qs.map(([ic, q], k) => {
    const s = 5 + k * 3.2, e = s + 3.2;
    return scene(s, e, logo() + box(420, A(s + 0.05, 'pop', `<div style="font:900 300px/.8 U;color:${k === 1 ? CY : M}">0${k + 1}</div>`)) +
      `<div class="abs" style="right:80px;top:430px">${A(s + 0.2, 'fade', icon(ic, 200, '#fff', 1.5))}</div>` +
      box(820, words(s + 0.3, q, 96, 0.09)));
  }),
  scene(14.6, 17.4, logo(false) + box(440, A(14.7, 'up', d('¿No supiste responder?', 104))) +
    box(760, A(15.3, 'up', b(`Con el plan <b>${P.estrecho.nombre}</b> tienes un equipo completo: visita mensual, monitoreo, respaldos e informe.`, 46))) +
    box(1100, A(15.9, 'pop', d(`${uf(P.estrecho.uf)} UF<span style="font-size:56px"> /mes + IVA</span>`, 120))), M, K),
  outro(17.4, r2dur, 'Escribe<br><span style="color:' + M + '">PLAN</span>', 'Te recomendamos el plan justo según tus equipos.'),
].join(''));

// ───────── R3 · el notebook robado ─────────
const r3dur = 21;
const reel3 = doc(r3dur, [
  scene(0, 3.4, logo() + box(470, words(0.1, 'Si mañana te roban el notebook, ¿pierdes la empresa?', 108, 0.12)) +
    svg(W, H, `<g style="animation:shake .5s ease 2.2s 2">${ill.laptop(540, 1600, 1.1)}</g>`)),
  scene(3.4, 6.4, logo(false) + box(480, A(3.5, 'up', d('Facturas. Clientes. Contratos. Contabilidad.', 104))) +
    box(1100, A(4.6, 'up', b('Casi todas las pymes tienen la empresa entera en uno o dos equipos.', 46))), ICE, K),
  scene(6.4, 13.4, logo() + box(380, A(6.45, 'up', `<span class="tag c">La regla 3-2-1</span>`)) +
    [['3', 'copias de tus datos', CY], ['2', 'soportes distintos (disco y nube)', M], ['1', 'copia fuera de la oficina', '#fff']].map(([n, t, c], k) =>
      box(540 + k * 300, A(6.9 + k * 1.6, 'up', `<div style="display:flex;align-items:center;gap:40px">${d(n, 240, `color:${c};width:170px`)}${b(t, 54, 'font-weight:600')}</div>`))).join('')),
  scene(13.4, 16.6, logo(false) + box(520, A(13.5, 'pop', d('¿Cuándo fue la última vez que probaste tu respaldo?', 104))), M, K),
  scene(16.6, 18.6, logo() + box(560, A(16.7, 'up', d('Un respaldo que no se prueba no es un respaldo.', 100, `color:${CY}`)))),
  outro(18.6, r3dur, 'Guárdalo y escribe<br><span style="color:' + M + ';font-size:84px">DIAGNÓSTICO</span>', 'Revisamos tus respaldos sin costo.'),
].join(''));

// ───────── R4 · menos que un sueldo ─────────
const r4dur = 21;
const reel4 = doc(r4dur, [
  scene(0, 3.2, logo() + box(500, words(0.1, 'Tu área de TI completa por menos que un sueldo.', 116, 0.12)) +
    box(1260, A(2, 'fade', b('Haz la comparación 👇', 44, `color:${CY}`)))),
  scene(3.2, 8.4, logo(false) + box(400, A(3.3, 'up', `<span class="tag k">Contratar un informático</span>`)) +
    box(560, tick(3.8, 'Sueldo + leyes sociales', K, 'coin', '#fff') + tick(4.3, 'Vacaciones y licencias: quedas sin nadie', K, 'x', '#fff') + tick(4.8, 'Una sola persona para todo', K, 'x', '#fff') + tick(5.3, 'Herramientas y capacitación aparte', K, 'x', '#fff')) +
    box(1260, A(6.2, 'up', d('Y si renuncia, empiezas de cero.', 72))), ICE, K),
  scene(8.4, 14.4, logo() + box(400, A(8.5, 'up', `<span class="tag">Plan ${P.estrecho.nombre}</span>`)) +
    box(540, tick(9, 'Un equipo completo, no una persona') + tick(9.5, 'Visita de mantención todos los meses') + tick(10, 'Monitoreo remoto de tus equipos') + tick(10.5, 'Respuesta en 2 horas hábiles') + tick(11, 'Respaldos monitoreados e informe mensual')) +
    box(1200, A(11.8, 'pop', d(`${uf(P.estrecho.uf)} UF<span style="font-size:56px"> /mes</span>`, 150, `color:${M}`)) + A(12.2, 'fade', b(`${ufClp(P.estrecho.uf)} + IVA · ${P.estrecho.equipos}`, 40, 'opacity:.75')))),
  scene(14.4, 18.2, logo(false) + box(440, A(14.5, 'pop', d('Sin vacaciones. Sin licencias. Sin renuncias.', 100))) +
    box(1200, A(15.4, 'up', b('Y si creces, cambias de plan. No de técnico.', 50, 'font-weight:600'))), CY, K),
  outro(18.2, r4dur, 'Escribe<br><span style="color:' + M + '">PLAN</span>', 'Te armamos la comparación con tus números reales.'),
].join(''));

const reels = {
  r1: { html: reel1, dur: r1dur, name: 'reel-1-hora-caida', cover: 2.4 },
  r2: { html: reel2, dur: r2dur, name: 'reel-2-tu-sobrino', cover: 2.2 },
  r3: { html: reel3, dur: r3dur, name: 'reel-3-notebook-robado', cover: 2.0 },
  r4: { html: reel4, dur: r4dur, name: 'reel-4-menos-que-un-sueldo', cover: 2.4 },
};

(async () => {
  const which = process.argv[2] ? [process.argv[2]] : Object.keys(reels);
  fs.mkdirSync(OUT, { recursive: true });
  const br = await chromium.launch();
  const pg = await br.newPage({ viewport: { width: W, height: H } });
  for (const id of which) {
    const r = reels[id];
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'reel-'));
    fs.writeFileSync(path.join(tmp, 'r.html'), r.html);
    await pg.goto('file://' + path.join(tmp, 'r.html'), { waitUntil: 'load' });
    await pg.evaluate(() => document.fonts.ready);
    await pg.evaluate(() => document.getAnimations().forEach((a) => a.pause()));
    const n = Math.round(r.dur * FPS);
    for (let f = 0; f < n; f++) {
      await pg.evaluate((ms) => document.getAnimations().forEach((a) => { a.currentTime = ms; }), (f * 1000) / FPS);
      await pg.screenshot({ path: path.join(tmp, `f${String(f).padStart(4, '0')}.jpg`), type: 'jpeg', quality: 92 });
    }
    fs.copyFileSync(path.join(tmp, `f${String(Math.round(r.cover * FPS)).padStart(4, '0')}.jpg`), path.join(OUT, r.name + '-portada.jpg'));
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', path.join(tmp, 'f%04d.jpg'),
      '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', '-preset', 'medium', '-movflags', '+faststart', path.join(OUT, r.name + '.mp4')]);
    fs.rmSync(tmp, { recursive: true, force: true });
    console.log('✓', r.name + '.mp4', n, 'cuadros');
  }
  await br.close();
})();
