// Contenido de las publicaciones. Cada slide: {theme, html}. Feed 1080x1350.
const { cfg, icon, ill, svg, iso, ck, uf, ufClp } = require('./lib.cjs');
const [FARO, ESTRECHO, HORNOS] = cfg.planes;
const S = cfg.sos;

// Escena nocturna de Magallanes reutilizable (fondo)
const night = (W, H, seaY, extra = '', seed = 4) =>
  svg(W, H, `<rect width="${W}" height="${H}" fill="url(#skyG)"/>${ill.stars(W, seaY - 150, Math.round(W / 14), seed)}${ill.range(W, seaY - 330, 250, '#0d2a35', 1, seed + 2)}${ill.range(W, seaY - 220, 220, '#121821', 1, seed + 5)}${ill.sea(W, seaY, H)}${extra}`);

const T = (t, cls = 'x3', st = '') => `<div class="d ${cls}" style="${st}">${t}</div>`;
const box = (st, inner) => `<div class="abs" style="${st}">${inner}</div>`;
const L = 'left:72px;right:72px';
const col = (inner, st = '') => `<div class="abs" style="left:72px;right:72px;top:96px;bottom:190px;display:flex;flex-direction:column;justify-content:center;gap:72px;${st}">${inner}</div>`;

const posts = [];

// ───────── P01 Lanzamiento ─────────
posts.push({
  id: 'p01-lanzamiento',
  caption: 'lanzamiento',
  slides: [
    {
      theme: 'dark',
      html:
        night(1080, 1350, 640, ill.lighthouse(930, 690, 0.62)) +
        `<div class="abs" style="left:150px;top:90px;width:560px;height:560px;border-radius:50%;background:radial-gradient(circle,rgba(255,0,153,.35),transparent 65%)"></div>` +
        iso(190, 110, 480, 'filter:drop-shadow(0 30px 40px rgba(0,0,0,.6))') +
        `<div class="abs" style="left:0;right:0;top:760px;bottom:0;background:linear-gradient(180deg,rgba(5,5,7,0),#050507 22%)"></div>` +
        box(`${L};top:800px`, `<span class="pill m">Nuevo en Punta Arenas</span>${T('Tu área de TI, sin contratar a nadie.', 'x4', 'margin-top:30px')}<div class="b s dim" style="margin-top:22px">Mantención y reparación de computadores, celulares, impresoras y equipos de tu empresa.</div>`),
    },
    {
      theme: 'lt',
      html:
        box(`${L};top:90px`, T('Todo lo que se enchufa en tu oficina.', 'x4')) +
        box('left:72px;right:72px;top:380px;bottom:180px;display:grid;grid-template-columns:1fr 1fr;gap:24px',
          [
            ['laptop', 'Computadores', 'Mantención, formateo, upgrades y redes', 0.62, 210, 250],
            ['phone', 'Celulares', 'Pantallas, baterías y configuración corporativa', 0.5, 210, 240],
            ['printer', 'Impresoras', 'Atascos, drivers e impresión en red', 0.55, 210, 255],
            ['vending', 'Equipos especiales', 'Expendedoras, POS y cámaras', 0.36, 200, 270],
          ]
            .map(([k, t, d, s, cx, cy]) => `<div class="card" style="position:relative;overflow:hidden;padding:30px;display:flex;flex-direction:column;justify-content:flex-end">
              <svg class="abs" style="left:0;top:0" width="438" height="380">${ill.defs}<rect width="438" height="380" fill="${k === 'phone' || k === 'vending' ? '#050507' : '#dff7fc'}"/>${ill[k](cx, cy, s)}${k === 'vending' ? ill.pos(340, 270, 0.42) : ''}</svg>
              <div style="position:relative;background:#fff;margin:0 -30px -30px;padding:22px 30px 26px"><div style="font:800 30px U;letter-spacing:-.02em">${t}</div><div style="font:500 22px/1.35 I;color:#4C515D;margin-top:6px">${d}</div></div></div>`)
            .join('')
        ),
    },
    {
      theme: 'mag',
      html:
        col(T('Dos formas de trabajar con nosotros.', 'x4') + `<div style="display:flex;flex-direction:column;gap:26px">` +
          [
            ['calendar-event', 'Plan anual, pago mensual', 'Mantención preventiva + soporte cuando algo falla. Valor fijo según tus equipos.'],
            ['sos', 'Convenio S.O.S', 'Sin plan anual. Atención prioritaria y tarifa preferente cuando la necesitas.'],
          ]
            .map(([i, t, d]) => `<div style="background:#050507;color:#fff;border-radius:36px;padding:40px;display:flex;gap:30px;align-items:flex-start"><div style="flex:none;width:96px;height:96px;border-radius:28px;background:#FF0099;display:flex;align-items:center;justify-content:center">${icon(i, 56, '#fff', 2)}</div><div><div style="font:800 40px/1.1 U;letter-spacing:-.02em">${t}</div><div class="b s dim" style="margin-top:12px;font-size:29px">${d}</div></div></div>`)
            .join('') + `</div><div><span class="btn k">Cotiza por DM ${icon('arrow-right', 36, '#fff', 2.6)}</span></div>`),
    },
  ],
});

// ───────── P02 Técnico interno vs plan ─────────
const bar = (label, sub, pct, col, val) => `<div style="margin-bottom:46px"><div style="display:flex;justify-content:space-between;align-items:baseline;font:700 30px I"><span>${label}</span><span style="font:800 34px U;letter-spacing:-.02em">${val}</span></div><div style="font:500 24px I;opacity:.6;margin-top:6px">${sub}</div><div style="height:58px;border-radius:16px;background:rgba(255,255,255,.08);margin-top:18px;overflow:hidden"><div style="height:100%;width:${pct}%;background:${col};border-radius:16px"></div></div></div>`;
const interno = cfg.tecnicoInterno;
const pctOf = (u) => Math.max(4, Math.round(((u * cfg.uf) / interno) * 100));
posts.push({
  id: 'p02-tecnico-vs-plan',
  slides: [
    {
      theme: 'mag',
      html:
        svg(1080, 1350, `<g opacity=".95">${ill.laptop(760, 1060, 1.05)}</g>`) +
        box(`${L};top:110px`, `<span class="pill">Hagamos la cuenta</span>${T('¿Contratar un técnico o externalizar tu TI?', 'x3', 'margin-top:34px')}`),
    },
    {
      theme: 'dark',
      html:
        box(`${L};top:100px`, `${T('Un técnico interno cuesta cerca de $1,1 millones al mes.', 'x5')}`) +
        box(`${L};top:470px`,
          bar('Técnico interno', 'Sueldo + leyes sociales + herramientas', 100, '#FF0099', '$1.100.000') +
          bar(`Plan ${ESTRECHO.nombre}`, `${ESTRECHO.equipos} · ${uf(ESTRECHO.uf)} UF + IVA`, pctOf(ESTRECHO.uf), '#00E5FF', ufClp(ESTRECHO.uf)) +
          bar(`Plan ${FARO.nombre}`, `${FARO.equipos} · ${uf(FARO.uf)} UF + IVA`, pctOf(FARO.uf), '#00E5FF', ufClp(FARO.uf))
        ) +
        box(`${L};top:1160px`, `<div class="tiny">${cfg.tecnicoInternoNota} UF a $${cfg.uf.toLocaleString('es-CL')}.</div>`),
    },
    {
      theme: 'dark',
      html:
        col(T('Y eso sin contar lo que no se ve.', 'x3') + `<div style="display:flex;flex-direction:column;gap:34px">` +
          [
            ['Vacaciones y licencias', 'Cuando no está, nadie cubre y la oficina espera.'],
            ['Un solo perfil', 'Sabe de computadores, pero no de redes, impresoras o celulares.'],
            ['Herramientas y repuestos', 'Corren por cuenta de la empresa.'],
            ['Rotación', 'Si se va, se lleva el conocimiento de tus sistemas.'],
          ]
            .map(([t, d]) => `<div class="row"><span class="ck"><span class="i m">${icon('x', 26, '#fff', 3)}</span></span><div><div style="font:700 36px/1.2 I">${t}</div><div class="b s dim" style="font-size:28px;margin-top:6px">${d}</div></div></div>`)
            .join('') + '</div>'),
    },
    {
      theme: 'lt',
      html:
        col(T('Con un plan, pagas por resultados.', 'x3') + `<div class="card" style="display:flex;flex-direction:column;gap:30px">${[
          'Valor fijo en UF, sin cotizar cada falla',
          'Un equipo con varias especialidades',
          'Mantención programada, fuera de tu horario crítico',
          'Informe mensual de lo que hicimos',
          'Sin finiquitos, licencias ni reemplazos',
        ]
          .map((t) => ck(t, 'k'))
          .join('')}</div>`),
    },
    {
      theme: 'cy',
      html:
        svg(1080, 1350, ill.compass(820, 330, 0.9)) +
        box(`${L};top:640px`, `${T('Te decimos cuánto costaría para tu empresa.', 'x4')}<div class="b s" style="margin-top:24px">Solo necesitamos saber cuántos equipos tienes.</div><div style="margin-top:44px"><span class="btn k">Escríbenos «PLAN» por DM</span></div>`),
    },
  ],
});

// ───────── P03 Planes (panorámica continua) ─────────
const planSlide = (p, i) => `
  <span class="pill ${p.popular ? 'm' : 'c'}">${p.equipos}${p.popular ? ' · El más elegido' : ''}</span>
  <div class="d x2" style="margin-top:26px;font-size:${p.nombre.length > 9 ? 88 : 112}px">${p.nombre}</div>
  <div class="b s dim" style="margin-top:12px;max-width:640px">${p.promesa}</div>
  <div style="display:flex;align-items:baseline;gap:20px;margin-top:30px"><div class="price" style="color:${p.popular ? '#FF0099' : '#00E5FF'}">${uf(p.uf)}<small>UF/mes</small></div></div>
  <div style="font:600 26px I;opacity:.65;margin-top:12px">+ IVA · ${ufClp(p.uf)} al mes</div>`;
const incl = (p, col) => `<div class="glass" style="padding:34px 36px;display:flex;flex-direction:column;gap:16px">${p.incluye.map((t) => `<div class="ck" style="font-size:26px"><span class="i ${col}" style="width:36px;height:36px">${icon('check', 22, 'currentColor', 3)}</span><span>${t}</span></div>`).join('')}</div>`;
posts.push({
  id: 'p03-planes',
  pano: true,
  W: 1080 * 6,
  scene:
    night(6480, 1350, 1010,
      ill.lighthouse(2010, 1060, 0.95) +
      `<path d="M2180 1010 C2300 900 2460 880 2600 930 L2620 1010Z" fill="#121821"/><path d="M3260 1010 C3200 900 3080 880 2980 930 L2960 1010Z" fill="#121821"/>` +
      ill.ship(2830, 1150, 0.62) +
      ill.cape(4220, 1040, 0.9) +
      ill.compass(5190, 1010, 0.48),
      11),
  slides: [
    { html: box('left:72px;right:72px;top:120px', `<span class="pill w">Planes TI Magallanes</span>${T('Elige tu ruta.', 'x1', 'margin-top:36px')}<div class="b" style="margin-top:30px;max-width:820px">Plan anual con pago mensual, según el tamaño de tu empresa.</div><div class="b s dim" style="margin-top:24px">Desliza para recorrerlos →</div>`) },
    { html: box('left:72px;width:620px;top:100px', planSlide(FARO)) + box('left:72px;width:620px;top:760px', incl(FARO, '')) },
    { html: box('left:72px;right:72px;top:100px', planSlide(ESTRECHO)) + box('left:72px;width:700px;top:720px', incl(ESTRECHO, 'm')) },
    { html: box('left:72px;right:72px;top:100px', planSlide(HORNOS)) + box('left:72px;width:760px;top:700px', incl(HORNOS, '')) },
    {
      html: box('left:72px;right:72px;top:100px', `<span class="pill m">A medida</span>${T(cfg.aMedida.nombre, 'x2', 'margin-top:26px')}<div class="b s dim" style="margin-top:12px;max-width:640px">${cfg.aMedida.para}.</div>`) +
        box('left:72px;width:620px;top:520px', `<div class="glass" style="padding:36px;display:flex;flex-direction:column;gap:18px">${cfg.aMedida.ejemplos.map((t) => ck(t, 'm')).join('')}</div><div style="margin-top:34px"><span class="btn">Arma tu plan por DM</span></div>`),
    },
    {
      html: box('left:72px;right:72px;top:100px', `${T('Resumen', 'x3')}<div class="b s dim" style="margin-top:14px">${cfg.notaPrecios}</div>`) +
        box('left:72px;right:72px;top:360px', `<div class="glass" style="padding:16px 40px">${cfg.planes
          .map((p) => `<div style="display:flex;justify-content:space-between;align-items:center;padding:30px 0;border-bottom:1.5px solid rgba(255,255,255,.1)"><div><div style="font:800 40px U;letter-spacing:-.02em">${p.nombre}</div><div style="font:500 26px I;opacity:.65;margin-top:6px">${p.equipos}</div></div><div style="text-align:right"><div style="font:900 56px U;letter-spacing:-.03em;color:${p.popular ? '#FF0099' : '#00E5FF'}">${uf(p.uf)} UF</div><div style="font:500 22px I;opacity:.6">${ufClp(p.uf)}</div></div></div>`)
          .join('')}<div style="display:flex;justify-content:space-between;align-items:center;padding:30px 0"><div><div style="font:800 40px U">${cfg.aMedida.nombre}</div><div style="font:500 26px I;opacity:.65;margin-top:6px">Más de 30 equipos</div></div><div style="font:800 40px U;color:#fff">A medida</div></div></div>
          <div style="font:500 24px/1.45 I;opacity:.7;margin-top:26px">Adicionales: ${cfg.extras.map(([t, v]) => `${t.toLowerCase()} ${uf(v)} UF`).join(' · ')}.</div>`),
    },
  ],
});

// ───────── P04 Convenio S.O.S ─────────
posts.push({
  id: 'p04-convenio-sos',
  slides: [
    {
      theme: 'mag',
      html: svg(1080, 1350, ill.lifering(700, 900, 1.05)) +
        box(`${L};top:110px`, `<span class="pill">Sin plan anual</span>${T('Convenio S.O.S', 'x1', 'margin-top:30px;font-size:120px')}<div class="b" style="margin-top:22px;max-width:520px">Para cuando algo falla y no puede esperar.</div>`),
    },
    {
      theme: 'dark',
      html: svg(1080, 1350, ill.flare(860, 330, 0.9)) +
        box(`${L};top:110px`, `<span class="pill c">Sin mensualidad</span>${T(S.libre.nombre, 'x3', 'margin-top:28px')}<div class="b s dim" style="margin-top:16px;max-width:560px">Firmas el convenio y lo usas solo cuando lo necesitas.</div>`) +
        box(`${L};top:640px`, `<div class="card" style="display:flex;flex-direction:column;gap:26px">
          <div style="display:flex;align-items:baseline;gap:16px"><div class="price" style="font-size:120px;color:#00E5FF">${uf(S.libre.hora)}<small>UF/hora</small></div></div>
          <div style="font:600 26px I;opacity:.6;margin-top:-8px">Sin convenio: ${uf(S.horaPublica)} UF/hora</div>
          ${ck('Convenio sin costo de suscripción')}${ck(`Respuesta en ${S.libre.respuesta}`)}${ck('Prioridad sobre clientes sin convenio')}</div>`),
    },
    {
      theme: 'dark',
      html: svg(1080, 1350, ill.flare(860, 330, 0.9)) +
        box(`${L};top:110px`, `<span class="pill m">Con mensualidad</span>${T(S.prioritario.nombre, 'x4', 'margin-top:28px')}<div class="b s dim" style="margin-top:16px;max-width:560px">Para equipos críticos o fallas frecuentes.</div>`) +
        box(`${L};top:640px`, `<div class="card" style="display:flex;flex-direction:column;gap:26px;border-color:#FF0099">
          <div class="price" style="font-size:120px;color:#FF0099">${uf(S.prioritario.mensual)}<small>UF/mes</small></div>
          <div style="font:600 26px I;opacity:.6;margin-top:-8px">+ IVA · ${ufClp(S.prioritario.mensual)} al mes</div>
          ${ck(`${S.prioritario.horasIncluidas} hora técnica incluida cada mes`, 'm')}${ck(`Hora adicional a ${uf(S.prioritario.hora)} UF`, 'm')}${ck(`Respuesta en ${S.prioritario.respuesta} · prioridad máxima`, 'm')}</div>`),
    },
    {
      theme: 'cy',
      html: col(T('¿Cuál te conviene?', 'x3') + `<div style="display:flex;flex-direction:column;gap:22px">` +
          [
            ['Falla algo un par de veces al año', S.libre.nombre],
            ['Algo falla todos los meses', S.prioritario.nombre],
            ['No te puedes permitir que falle', 'Plan anual'],
          ]
            .map(([q, a], k) => `<div style="background:${k === 2 ? '#050507' : '#fff'};color:${k === 2 ? '#fff' : '#050507'};border-radius:32px;padding:36px 40px;display:flex;justify-content:space-between;align-items:center;gap:20px"><div style="font:600 30px/1.3 I;max-width:520px">${q}</div><div style="display:flex;align-items:center;gap:14px;font:800 30px U;letter-spacing:-.02em;color:${k === 2 ? '#00E5FF' : '#FF0099'};white-space:nowrap">${icon('arrow-right', 34, 'currentColor', 2.8)}${a}</div></div>`)
            .join('') + `</div><div><span class="btn k">Activa tu convenio por DM</span></div>`),
    },
  ],
});

// ───────── P05 Cinco señales (checklist progresiva) ─────────
const senales = [
  ['El “computín” de la oficina no es técnico.', 'Resuelve como puede y deja de hacer su trabajo real.'],
  ['Nadie sabe dónde están los respaldos.', 'O no existen. Un disco dañado y se van años de información.'],
  ['La impresora falla justo a fin de mes.', 'Sin mantención, las fallas llegan en el peor momento.'],
  ['Los equipos “andan lentos” hace meses.', 'Minutos perdidos por persona, todos los días.'],
  ['Cada falla es una cotización nueva.', 'Buscar técnico, esperar, negociar. Y vuelta a empezar.'],
];
const checklist = (upto) => `<div class="card" style="padding:30px 36px;display:flex;flex-direction:column;gap:6px">${senales
  .map(([t], k) => `<div style="display:flex;gap:20px;align-items:center;padding:14px 0;${k < 4 ? 'border-bottom:1.5px solid #E6EEF0;' : ''}opacity:${k <= upto ? 1 : 0.35}"><span style="flex:none;width:46px;height:46px;border-radius:14px;display:flex;align-items:center;justify-content:center;${k <= upto ? 'background:#FF0099' : 'border:2.5px solid #C9D3D8'}">${k <= upto ? icon('check', 28, '#fff', 3) : ''}</span><span style="font:${k === upto ? 700 : 500} 27px/1.3 I">${t}</span></div>`)
  .join('')}</div>`;
posts.push({
  id: 'p05-cinco-senales',
  slides: [
    {
      theme: 'dark',
      css: 'body{background:#EFFCFF;color:#050507}',
      html: svg(1080, 1350, `<rect x="0" y="760" width="1080" height="590" fill="#050507"/>${ill.range(1080, 600, 200, '#050507', 1, 21)}${ill.laptop(560, 1180, 1.2)}<g transform="translate(760 880)"><circle r="70" fill="#FF0099"/><text y="26" text-anchor="middle" font-family="U" font-weight="900" font-size="80" fill="#fff">!</text></g>`) +
        box(`${L};top:110px`, `<span class="pill">Checklist</span>${T('5 señales de que tu empresa ya necesita soporte TI.', 'x4', 'margin-top:30px')}`),
    },
    ...senales.map(([t, d], k) => ({
      theme: 'lt',
      html: box(`${L};top:100px`, `<div style="font:900 220px/0.85 U;color:#FF0099;letter-spacing:-.05em">${k + 1}</div>${T(t, 'x5', 'margin-top:30px')}<div class="b s" style="margin-top:20px;color:#4C515D">${d}</div>`) + box(`${L};top:720px`, checklist(k)),
    })),
    {
      theme: 'mag',
      html: svg(1080, 1350, `<g transform="translate(560 1040) rotate(-8)"><rect x="-300" y="-150" width="600" height="300" rx="40" fill="#050507"/>${[0, 1].map((k) => `<rect x="-250" y="${-100 + k * 110}" width="70" height="70" rx="18" fill="#FF0099"/><path d="M${-235} ${-65 + k * 110} l18 18 l32 -36" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="-150" y="${-78 + k * 110}" width="${360 - k * 80}" height="26" rx="13" fill="#fff"/>`).join('')}</g>`) + box(`${L};top:120px`, `${T('¿Marcaste 2 o más?', 'x2')}<div class="b" style="margin-top:34px">Tu empresa ya está pagando por no tener TI. Solo que en tiempo, estrés y urgencias.</div><div style="margin-top:56px"><span class="btn k">Hablemos por DM</span></div>`),
    },
  ],
});

// ───────── P06 Regla 3-2-1 ─────────
posts.push({
  id: 'p06-respaldos-321',
  slides: [
    {
      theme: 'dark',
      html: svg(1080, 1350, `<circle cx="760" cy="980" r="330" fill="url(#glowC)" opacity=".25"/>${ill.disks(720, 1140, 0.95)}${ill.cloud(330, 900, 0.75)}`) +
        box(`${L};top:110px`, `<span class="pill c">Respaldos</span>${T('Si mañana se quema tu PC, ¿qué pierdes?', 'x4', 'margin-top:30px')}`),
    },
    {
      theme: 'lt',
      html: box(`${L};top:100px`, `${T('La regla 3-2-1', 'x3')}<div class="b s" style="color:#4C515D;margin-top:14px">La forma más simple de no perder nunca tu información.</div>`) +
        box(`${L};top:420px;display:flex;flex-direction:column;gap:22px`,
          [
            ['3', 'copias de tu información', 'El original y dos respaldos.', '#00E5FF', '#050507'],
            ['2', 'medios distintos', 'Por ejemplo, un disco externo y la nube.', '#FF0099', '#fff'],
            ['1', 'copia fuera de la oficina', 'Si hay robo, incendio o inundación, sigue a salvo.', '#050507', '#fff'],
          ]
            .map(([n, t, d, bg, fg]) => `<div style="display:flex;gap:34px;align-items:center;background:${bg};color:${fg};border-radius:36px;padding:30px 40px"><div style="font:900 150px/0.9 U;letter-spacing:-.05em;width:130px;text-align:center">${n}</div><div><div style="font:800 38px/1.15 U;letter-spacing:-.02em">${t}</div><div style="font:500 27px/1.35 I;opacity:.8;margin-top:8px">${d}</div></div></div>`)
            .join('')
        ),
    },
    {
      theme: 'dark',
      html: col(T('Errores que vemos todo el tiempo.', 'x3') + `<div style="display:flex;flex-direction:column;gap:34px">` +
          ['Respaldar en una carpeta del mismo disco.', 'Un pendrive “de respaldo” olvidado en un cajón.', 'Respaldar solo cuando alguien se acuerda.', 'Nunca probar si el respaldo se puede restaurar.']
            .map((t) => `<div class="ck"><span class="i m">${icon('x', 26, '#fff', 3)}</span><span>${t}</span></div>`)
            .join('') + `</div><div style="font:800 46px/1.15 U;letter-spacing:-.02em;color:#00E5FF">Un respaldo que no se prueba no es un respaldo.</div>`),
    },
    {
      theme: 'cy',
      html: svg(1080, 1350, ill.disks(800, 560, 0.6)) +
        box(`${L};top:620px`, `${T('Respaldos automáticos y probados.', 'x4')}<div class="b s" style="margin-top:22px">Monitoreados desde el plan ${ESTRECHO.nombre}. Gestionados y probados en ${HORNOS.nombre}.</div><div style="margin-top:44px"><span class="btn k">Pregúntanos por DM</span></div>`),
    },
  ],
});

// ───────── P07 Preventiva vs urgencia (pieza única) ─────────
posts.push({
  id: 'p07-preventiva-vs-urgencia',
  slides: [
    {
      theme: 'dark',
      html:
        box(`${L};top:90px`, T('Lo barato sale caro.', 'x3')) +
        box('left:0;right:0;top:330px;bottom:0;display:grid;grid-template-columns:1fr 1fr',
          `<div style="background:#00E5FF;color:#050507;padding:56px 44px 200px 72px">${icon('calendar-event', 80, '#050507', 2)}<div style="font:800 46px U;letter-spacing:-.02em;margin:26px 0 30px">Preventiva</div><div style="display:flex;flex-direction:column;gap:24px">${['Fecha y hora planificadas', 'Fuera de tu horario crítico', 'Costo fijo y presupuestado', 'Tus equipos duran más'].map((t) => ck(t, 'k').replace('font:500 31px', '')).join('')}</div></div>
           <div style="background:#FF0099;color:#050507;padding:56px 72px 200px 44px">${icon('alert-triangle', 80, '#050507', 2)}<div style="font:800 46px U;letter-spacing:-.02em;margin:26px 0 30px">Urgencia</div><div style="display:flex;flex-direction:column;gap:24px">${['Cuando menos lo esperas', 'Equipo y persona detenidos', 'Costo sorpresa más repuestos', 'Riesgo de perder información'].map((t) => `<div class="ck"><span class="i k">${icon('x', 26, '#fff', 3)}</span><span>${t}</span></div>`).join('')}</div></div>`),
      css: '.ck{font-size:29px}',
    },
  ],
});

// ───────── P08 Así se ve tu soporte (mockups) ─────────
const bubble = (t, me, time) => `<div style="align-self:${me ? 'flex-end' : 'flex-start'};max-width:78%;background:${me ? '#00E5FF' : '#fff'};color:#050507;border-radius:${me ? '28px 28px 8px 28px' : '28px 28px 28px 8px'};padding:20px 24px;font:500 25px/1.35 I">${t}<div style="font:500 17px I;opacity:.55;text-align:right;margin-top:6px">${time}</div></div>`;
posts.push({
  id: 'p08-asi-se-ve',
  slides: [
    {
      theme: 'dark',
      html:
        box(`${L};top:100px`, `<span class="pill m">Ejemplo</span>${T('Así se ve tener soporte TI.', 'x4', 'margin-top:28px')}`) +
        box('left:230px;width:620px;top:470px;height:900px', `<div style="height:100%;background:#22242d;border-radius:70px 70px 0 0;padding:22px 22px 0;box-shadow:0 40px 80px rgba(0,229,255,.18)"><div style="height:100%;background:#0d0e13;border-radius:52px 52px 0 0;padding:34px 30px;display:flex;flex-direction:column;gap:18px">
          <div style="display:flex;align-items:center;gap:16px;padding-bottom:18px;border-bottom:1.5px solid rgba(255,255,255,.08)"><img src="${require('./lib.cjs').ISO}" style="width:62px;height:62px;border-radius:50%;background:#000;object-fit:contain;padding:6px"><div><div style="font:700 26px I">TI Magallanes</div><div style="font:500 19px I;color:#00E5FF">en línea</div></div></div>
          ${bubble('Hola, la impresora de recepción no imprime y tenemos que sacar guías', false, '09:12')}
          ${bubble('¡Hola! Ya nos conectamos de forma remota. Revisando la cola de impresión…', true, '09:15')}
          ${bubble('Listo: era un driver dañado. Ya puedes imprimir. Queda registrado en tu informe del mes.', true, '09:31')}
        </div></div>`) ,
    },
    {
      theme: 'lt',
      html:
        box(`${L};top:100px`, `${T('Cada mes, un informe claro.', 'x4')}<div class="b s" style="color:#4C515D;margin-top:16px">Qué hicimos, qué está en riesgo y qué conviene mejorar.</div>`) +
        box(`${L};top:470px`, `<div class="card" style="padding:40px">
          <div style="display:flex;justify-content:space-between;align-items:center"><div style="font:800 32px U;letter-spacing:-.02em">Informe TI · Noviembre</div><span class="pill c" style="font-size:20px;padding:10px 18px">Ejemplo</span></div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:18px;margin-top:30px">${[
            ['14', 'solicitudes resueltas', '#FF0099'],
            ['1 h 20', 'respuesta promedio', '#050507'],
            ['30/30', 'respaldos correctos', '#0095AD'],
            ['3', 'equipos con mantención', '#050507'],
          ].map(([n, t, c]) => `<div style="background:#F2FAFC;border-radius:24px;padding:26px"><div style="font:900 56px U;letter-spacing:-.04em;color:${c}">${n}</div><div style="font:600 22px I;color:#4C515D;margin-top:4px">${t}</div></div>`).join('')}</div>
          <div style="margin-top:30px;font:700 24px I">Recomendación del mes</div>
          <div style="font:500 23px/1.4 I;color:#4C515D;margin-top:6px">El disco del PC de contabilidad muestra desgaste. Conviene reemplazarlo antes de marzo.</div></div>`),
    },
    {
      theme: 'dark',
      html:
        box(`${L};top:100px`, `${T('Mantención agendada, no improvisada.', 'x4')}`) +
        box(`${L};top:440px`, `<div class="card" style="padding:36px"><div style="font:800 30px U;margin-bottom:24px">Diciembre</div><div style="display:grid;grid-template-columns:repeat(7,1fr);gap:10px">${['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((d) => `<div style="font:700 20px I;opacity:.5;text-align:center">${d}</div>`).join('')}${Array.from({ length: 35 }, (_, k) => {
          const day = k - 1;
          const ev = { 3: '#00E5FF', 10: '#FF0099', 17: '#00E5FF', 24: '#fff' }[day];
          return `<div style="height:74px;border-radius:16px;background:${ev || 'rgba(255,255,255,.05)'};color:${ev ? '#050507' : '#fff'};font:700 22px I;display:flex;align-items:center;justify-content:center;opacity:${day < 1 || day > 31 ? 0 : 1}">${day}</div>`;
        }).join('')}</div>
        <div style="display:flex;flex-direction:column;gap:14px;margin-top:30px;font:500 24px I">${[['#00E5FF', 'Revisión remota de actualizaciones'], ['#FF0099', 'Visita presencial: limpieza y diagnóstico'], ['#fff', 'Prueba de restauración de respaldos']].map(([c, t]) => `<div style="display:flex;gap:14px;align-items:center"><span style="width:20px;height:20px;border-radius:6px;background:${c}"></span>${t}</div>`).join('')}</div></div>
        <div class="tiny" style="margin-top:16px">Calendario de ejemplo.</div>`),
    },
    {
      theme: 'mag',
      html: svg(1080, 1350, ill.phone(800, 980, 1.0, 10) + ill.laptop(380, 1120, 0.95)) + box(`${L};top:120px`, `${T('Tu tecnología, en orden y a la vista.', 'x3')}<div class="b" style="margin-top:30px">Así trabajamos con cada cliente de plan anual.</div><div style="margin-top:56px"><span class="btn k">Quiero esto en mi empresa</span></div>`),
    },
  ],
});

// ───────── P09 Equipos especiales ─────────
posts.push({
  id: 'p09-equipos-especiales',
  slides: [
    {
      theme: 'dark',
      html: svg(1080, 1350, `<rect y="1120" width="1080" height="230" fill="#0d0e13"/><circle cx="700" cy="760" r="420" fill="url(#glowM)" opacity=".22"/>${ill.vending(660, 1150, 0.95)}${ill.pos(930, 1150, 0.75)}`) +
        box(`${L};top:110px;max-width:560px`, `<span class="pill m">Equipos especiales</span>${T('Tu máquina expendedora también tiene soporte.', 'x5', 'margin-top:30px')}<div class="b s dim" style="margin-top:22px">Expendedoras, POS, cámaras y relojes control. Si se enchufa, lo mantenemos.</div>`),
    },
  ],
});

// ───────── P10 Mito del sobrino ─────────
posts.push({
  id: 'p10-mito-sobrino',
  slides: [
    {
      theme: 'cy',
      html: box(`${L};top:140px`, `<div style="font:900 260px/0.7 U;color:#050507">“</div>${T('Mi sobrino sabe de computadores.', 'x3', 'margin-top:10px;font-size:92px')}<div class="b" style="margin-top:34px">Lo hemos escuchado mil veces. Hablemos de eso →</div>`),
    },
    {
      theme: 'dark',
      html: col(T('Puede que sí. Pero tu sobrino…', 'x3') + `<div style="display:flex;flex-direction:column;gap:36px">` +
          ['No firma contrato ni responde si algo sale mal.', 'No está disponible un lunes a las 9 de la mañana.', 'No deja respaldos ni documentación.', 'No emite factura.']
            .map((t) => `<div class="ck" style="font-size:34px"><span class="i m">${icon('x', 26, '#fff', 3)}</span><span>${t}</span></div>`)
            .join('') + '</div>'),
    },
    {
      theme: 'mag',
      html: col(`${T('Déjalo que disfrute el asado.', 'x1', 'font-size:124px')}`, 'justify-content:flex-start') + box(`${L};bottom:190px`, `<div class="b">La tecnología de tu empresa merece un servicio con contrato, respaldo y factura.</div><div style="margin-top:44px"><span class="btn k">Cotiza por DM</span></div>`),
    },
  ],
});

// ───────── P11 Celulares de empresa ─────────
posts.push({
  id: 'p11-celulares',
  slides: [
    {
      theme: 'dark',
      html: svg(1080, 1350, `<circle cx="760" cy="930" r="360" fill="url(#glowM)" opacity=".25"/>${ill.phone(760, 950, 1.25, -10)}<g transform="translate(560 720)"><circle r="78" fill="#00E5FF"/><g transform="translate(-40 -40)">${'<path d="M5 13a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v6a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2v-6"/><path d="M11 16a1 1 0 1 0 2 0a1 1 0 0 0 -2 0"/><path d="M8 11v-4a4 4 0 1 1 8 0v4"/>'.replace(/<path/g, '<path transform="scale(3.3)" fill="none" stroke="#050507" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"')}</g></g>`) +
        box(`${L};top:110px;max-width:600px`, `<span class="pill c">Seguridad</span>${T('El celular de empresa es la puerta más fácil de abrir.', 'x5', 'margin-top:30px')}`),
    },
    {
      theme: 'lt',
      html: col(T('5 ajustes que todo celular de empresa necesita.', 'x4') + `<div class="card" style="display:flex;flex-direction:column;gap:26px">${[
          'Bloqueo con PIN o huella, nunca sin clave',
          'Actualizaciones automáticas activadas',
          'Verificación en dos pasos en WhatsApp y correo',
          'Apps solo desde la tienda oficial',
          'Localización y borrado remoto activados',
        ].map((t) => ck(t, 'k')).join('')}</div>`),
    },
    {
      theme: 'cy',
      html: box(`${L};top:120px`, `${T('Nosotros los configuramos.', 'x3')}<div class="b" style="margin-top:30px">Hasta 10 celulares corporativos incluidos en el plan ${ESTRECHO.nombre}.</div><div style="margin-top:56px"><span class="btn k">Pregúntanos por DM</span></div>`) + svg(1080, 1350, ill.phone(560, 1020, 0.9, -12) + ill.phone(800, 1000, 0.9, 8)),
    },
  ],
});

// ───────── P12 Diagnóstico inicial ─────────
posts.push({
  id: 'p12-diagnostico',
  slides: [
    {
      theme: 'mag',
      html: col(`<div><span class="pill">Primer paso</span>${T('Diagnóstico TI sin costo para tu empresa.', 'x3', 'margin-top:30px')}</div>` + `<div style="background:#050507;color:#fff;border-radius:36px;padding:44px;display:flex;flex-direction:column;gap:26px">${['Inventario de equipos, impresoras y celulares', 'Estado de respaldos y antivirus', 'Revisión de red y WiFi', 'Propuesta de plan con valor en UF'].map((t) => ck(t, 'm')).join('')}</div>` + `<div style="font:700 32px I">Escríbenos «DIAGNÓSTICO» por DM →</div>`),
    },
  ],
});

module.exports = { posts, night, T, box, L };
