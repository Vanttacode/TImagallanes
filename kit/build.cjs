// Arma kit/index.html (vitrina del kit de marca e Instagram) a partir de config.json, ESTRATEGIA.md y kit/img/.
// Uso: node kit/build.cjs
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const cfg = JSON.parse(fs.readFileSync(path.join(ROOT, 'instagram/src/config.json'), 'utf8'));
const md = fs.readFileSync(path.join(ROOT, 'ESTRATEGIA.md'), 'utf8');
const imgs = fs.readdirSync(path.join(__dirname, 'img')).sort();
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const uf = (n) => String(n).replace('.', ',');
const clp = (n) => '$' + (Math.round((n * cfg.uf) / 1000) * 1000).toLocaleString('es-CL');

// Captions desde ESTRATEGIA.md
const caps = {};
for (const m of md.matchAll(/\*\*(P\d\d) · ([^*]+)\*\*\n((?:> .*\n?)+)/g)) caps[m[1]] = { t: m[2].trim(), c: m[3].replace(/^> ?/gm, '').trim() };

const posts = [
  ['p01-lanzamiento', 'P01'], ['p02-tecnico-vs-plan', 'P02'], ['p03-planes', 'P03'], ['p04-convenio-vecino', 'P04'],
  ['p05-cinco-senales', 'P05'], ['p06-respaldos-321', 'P06'], ['p07-preventiva-vs-urgencia', 'P07'], ['p08-asi-se-ve', 'P08'],
  ['p09-equipos-especiales', 'P09'], ['p10-mito-sobrino', 'P10'], ['p11-celulares', 'P11'], ['p12-diagnostico', 'P12'],
].map(([id, k]) => ({ id, k, slides: imgs.filter((f) => f.startsWith(id)), ...caps[k] }));
const cover = (p) => 'img/' + p.slides[0];
const week = [['P01', 'P02', 'P03'], ['P05', 'P04', 'P09'], ['P06', 'P08', 'P10'], ['P07', 'P11', 'P12']];
const byK = Object.fromEntries(posts.map((p) => [p.k, p]));
const gridOrder = [...posts].reverse();
const highlights = imgs.filter((f) => /^h0/.test(f));
const hlNames = ['Planes', 'Vecino', 'Servicios', 'Equipos', 'Tips', 'Contacto'];
const stories = imgs.filter((f) => /^s0/.test(f));
const comp = [
  ['IT Projects', 'https://www.it-projects.cl/', '3,3 – 16,9 UF', 'Selector por n° de personas y SLA en barras'],
  ['Tecnopulse', 'https://empresas.tecnopulse.cl/soporte-ti/', '1,2 – 8 UF', 'El n° de equipos es el titular del plan'],
  ['Crea TI', 'https://crea-ti.com/servicios/soporte-outsourcing-informatico-chile', '5 – 25 UF', 'Tabla comparativa clara, sin permanencia'],
  ['MG Technologies', 'https://www.mgtech.cl/outsourcing-ti/', 'desde 3 UF', 'SLA por prioridad, interno vs outsourcing'],
  ['Kombi', 'https://kombi.cl/soporte-ti/', '$29.990 – $89.990', 'Mockups del servicio y WhatsApp prellenado'],
  ['Data Soporte', 'https://datasoporte.cl/cuanto-cuesta-soporte-informatico-chile-2026/', '$79.900 – $239.000', 'Calculadora en vivo por equipos'],
];

const html = `<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>TI Magallanes kit Instagram</title>
<meta name="claude:search" content="Kit de lanzamiento de marca e Instagram para una empresa de soporte TI: vista previa del perfil en un teléfono, paleta y tipografías, planes con precios en UF, carruseles listos para publicar con sus textos, calendario de cuatro semanas, historias, portadas de destacados y comparación con la competencia. Estilo oscuro con magenta y cian neón e ilustraciones de faro, barco y cabo.">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Unbounded:wght@600;800;900&family=Inter:wght@400;500;600;700&family=Courier+Prime:wght@700&display=swap" rel="stylesheet">
<style>
:root{color-scheme:dark;--k:#050507;--k2:#101016;--k3:#1b1b24;--m:#FF0099;--c:#00E5FF;--ice:#EFFCFF;--g:#9AA0AE}
*{box-sizing:border-box;min-width:0}
html{scroll-padding-top:72px;scroll-behavior:smooth}
body{margin:0;background:var(--k);color:#fff;font:16px/1.55 Inter,system-ui,sans-serif;overflow-x:clip}
img{max-width:100%;display:block}
a{color:var(--c)}
h1,h2,h3{font-family:Unbounded,sans-serif;font-weight:800;letter-spacing:-.02em;line-height:1.05;margin:0}
h1{font-size:clamp(34px,5.2vw,58px)}h2{font-size:clamp(28px,3.6vw,44px)}h3{font-size:20px}
p{margin:0}
.band{padding:clamp(40px,6vw,88px) max(5vw,16px)}
.in{max-width:1240px;margin:0 auto}
.mag{background:var(--m);color:var(--k)}.cy{background:var(--c);color:var(--k)}.lt{background:var(--ice);color:var(--k)}
.lede{font-size:18px;max-width:62ch;margin-top:16px;opacity:.85}
nav{position:sticky;top:0;z-index:9;background:rgba(5,5,7,.88);backdrop-filter:blur(10px);border-bottom:1px solid #1b1b24}
nav .in{display:flex;gap:6px;align-items:center;overflow-x:auto;padding:10px max(5vw,16px);max-width:none}
nav b{flex:none;font:700 18px 'Courier Prime',monospace;margin-right:14px;white-space:nowrap;display:flex;gap:8px;align-items:center}
nav b img{height:30px}
nav a{flex:none;color:#fff;text-decoration:none;font-weight:600;font-size:14px;padding:8px 12px;border-radius:99px}
nav a:hover,nav a:focus-visible{background:#1b1b24;outline:none}
.hero{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr);gap:48px;align-items:center}
.pill{display:inline-block;font:700 13px Inter;padding:7px 14px;border-radius:99px;background:var(--m);color:#fff}
.pill.c{background:var(--c);color:var(--k)}.pill.k{background:var(--k);color:#fff}
.stats{display:flex;flex-wrap:wrap;gap:28px;margin-top:32px}
.stats div{font:800 34px Unbounded;letter-spacing:-.03em}.stats span{display:block;font:500 14px Inter;opacity:.7;letter-spacing:0}
.phone{width:min(380px,100%);margin:0 auto;background:#22242d;border-radius:46px;padding:12px;box-shadow:0 40px 90px rgba(255,0,153,.25)}
.screen{background:#000;border-radius:36px;overflow:hidden;padding:18px 14px 0}
.ph{display:flex;gap:14px;align-items:center}.ph img{width:78px;height:78px;border-radius:50%;border:2px solid var(--m)}
.ph .n{display:flex;gap:14px;text-align:center;font-size:12px}.ph .n b{display:block;font-size:15px}
.bio{font-size:13px;line-height:1.4;margin:10px 0 0;white-space:pre-line}
.bio strong{font-size:13px}
.hls{display:flex;gap:10px;margin:14px 0;overflow:hidden}
.hls figure{margin:0;text-align:center;font-size:11px;flex:none;width:58px}.hls img{width:58px;height:58px;border-radius:50%;border:1.5px solid #333;margin-bottom:4px;object-fit:cover}
.grid3{display:grid;grid-template-columns:repeat(3,1fr);gap:2px;margin:0 -14px}
.grid3 img{aspect-ratio:3/4;object-fit:cover;width:100%}
.verdict{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:20px;margin-top:36px}
.verdict div{background:var(--k);color:#fff;border-radius:24px;padding:26px}
.verdict h3{margin-bottom:10px}
.sw{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:14px;margin-top:28px}
.sw div{border-radius:20px;padding:70px 18px 16px;font-weight:600;font-size:14px;border:1px solid rgba(0,0,0,.12)}
.sw code{display:block;font-size:13px;opacity:.75}
.types{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:14px;margin-top:14px}
.types div{background:#fff;border-radius:20px;padding:22px}
.plans{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:18px;margin-top:36px}
.plan{background:var(--k2);border:1.5px solid #23232d;border-radius:28px;padding:28px;display:flex;flex-direction:column;gap:14px}
.plan.pop{border-color:var(--m);box-shadow:0 0 0 1px var(--m),0 30px 60px rgba(255,0,153,.18)}
.plan .p{font:900 54px/1 Unbounded;letter-spacing:-.04em;color:var(--c)}.plan.pop .p{color:var(--m)}
.plan .p small{display:block;font:600 15px Inter;letter-spacing:0;color:#fff;opacity:.7;margin-top:8px}
.plan ul{margin:0;padding:0;list-style:none;display:grid;gap:8px;font-size:15px}
.plan li{padding-left:24px;position:relative}.plan li:before{content:"";position:absolute;left:0;top:.45em;width:12px;height:12px;border-radius:50%;background:var(--c)}
.plan.pop li:before{background:var(--m)}
.muted{opacity:.7;font-size:14px}
.vec{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:28px;margin-top:22px;background:var(--m);color:var(--k);border-radius:32px;padding:clamp(24px,4vw,44px)}
.vec .p{font:900 clamp(48px,7vw,72px)/1 Unbounded;letter-spacing:-.04em}.vec .p small{font:700 18px Inter;letter-spacing:0;margin-left:6px}
.vec ul{margin:0;padding:0;list-style:none;display:grid;gap:12px;align-content:center;font-weight:600}
.vec li{background:rgba(255,255,255,.9);border-radius:16px;padding:12px 16px}
@media(max-width:820px){.vec{grid-template-columns:1fr}}
.post{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:36px;padding:40px 0;border-top:1px solid #1b1b24;align-items:start}
.car{position:relative}
.track{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;gap:10px;border-radius:22px;scrollbar-width:none}
.track::-webkit-scrollbar{display:none}
.track img{flex:0 0 100%;scroll-snap-align:start;border-radius:22px;aspect-ratio:4/5;object-fit:cover;width:100%}
.ctl{display:flex;justify-content:space-between;align-items:center;margin-top:12px}
.ctl button{width:44px;height:44px;border-radius:50%;border:0;background:#1b1b24;color:#fff;font-size:20px;cursor:pointer}
.ctl button:focus-visible{outline:2px solid var(--c)}
.ctl span{font-size:14px;opacity:.7}
.cap{background:var(--k2);border-radius:22px;padding:24px;white-space:pre-line;font-size:15px;line-height:1.55}
.cbtn{margin-top:14px;min-height:44px;padding:0 20px;border:0;border-radius:99px;background:var(--c);color:var(--k);font:700 15px Inter;cursor:pointer}
.cal{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin-top:30px}
.cal .h{font-weight:700;font-size:14px;opacity:.7}
.cal .w{grid-column:1/-1;font:800 18px Unbounded;margin-top:16px}
.cal a{display:flex;gap:12px;align-items:center;background:#fff;color:var(--k);text-decoration:none;border-radius:18px;padding:10px;font-weight:600;font-size:14px}
.cal a img{width:56px;border-radius:10px;aspect-ratio:4/5;object-fit:cover;flex:none}
.row{display:flex;gap:14px;overflow-x:auto;padding-bottom:8px;scroll-snap-type:x mandatory}
.row img{flex:none;width:200px;border-radius:18px;scroll-snap-align:start}
.hl{display:flex;flex-wrap:wrap;gap:22px;margin-top:22px}
.hl figure{margin:0;text-align:center;font-weight:600;font-size:14px}.hl img{width:96px;height:96px;border-radius:50%;margin-bottom:8px;border:2px solid #2a2a33}
.tw{overflow-x:auto;margin-top:28px}
table{border-collapse:collapse;width:100%;font-size:15px}
th,td{text-align:left;padding:14px 12px;border-bottom:1px solid rgba(0,0,0,.15);vertical-align:top}
th{font-size:13px;opacity:.7}
.todo{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:14px;margin-top:28px;counter-reset:t}
.todo div{background:var(--k);color:#fff;border-radius:20px;padding:22px;font-weight:500}
footer{padding:32px max(5vw,16px);font-size:13px;opacity:.6}
@media(max-width:820px){.hero,.post{grid-template-columns:1fr}.cal{grid-template-columns:1fr}.cal .h{display:none}}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
@media(max-width:600px){table{font-size:13px}.stack thead{display:none}.stack tr{display:grid;padding-block:10px}.stack td{display:flow-root;border:0;padding:3px 0;padding-inline-start:8em;text-align:start}.stack td::before{content:attr(data-l);float:inline-start;width:7.5em;margin-inline-start:-8em;white-space:normal;opacity:.6}.stack td:empty{display:none}}
</style><script>new MutationObserver(()=>{for(const c of document.querySelectorAll('.stack td:not([data-l])')){let i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;c.dataset.l=c.closest('table').rows[0].cells[i]?.textContent||''}}).observe(document,{childList:true,subtree:true})</script></head>
<body>
<nav><div class="in"><b><img src="img/iso.png" alt="">TI MAGALLANES</b>${[['marca', 'Marca'], ['planes', 'Planes'], ['feed', 'Publicaciones'], ['calendario', 'Calendario'], ['historias', 'Historias'], ['competencia', 'Competencia'], ['pendientes', 'Pendientes']].map(([h, t]) => `<a href="#${h}">${t}</a>`).join('')}</div></nav>

<section class="band"><div class="in hero">
  <div>
    <span class="pill">Kit de lanzamiento · Instagram</span>
    <h1 style="margin-top:22px">Tu área de TI, sin contratar a nadie.</h1>
    <p class="lede">Marca ajustada, planes con nombre y precio en UF, un convenio para negocios de barrio, 12 publicaciones listas con sus textos, historias, destacados y el calendario del primer mes. Todo pensado para dueños de pymes de ${esc(cfg.ciudad)}.</p>
    <div class="stats"><div>12<span>publicaciones</span></div><div>${imgs.filter((f) => /^p\d/.test(f)).length}<span>láminas de feed</span></div><div>${stories.length}<span>historias</span></div><div>${uf(cfg.vecino.uf)} UF<span>Convenio Vecino</span></div></div>
  </div>
  <div class="phone"><div class="screen">
    <div class="ph"><img src="img/foto-perfil.webp" alt="Foto de perfil"><div class="n"><div><b>12</b>posts</div><div><b>0</b>seguidores</div><div><b>0</b>seguidos</div></div></div>
    <div class="bio"><strong>TI Magallanes · Soporte TI empresas</strong>
Tu área de TI, sin contratar a nadie
PC · celulares · impresoras · expendedoras
Planes empresas · Convenio Vecino ${uf(cfg.vecino.uf)} UF
${esc(cfg.ciudad)}</div>
    <div class="hls">${highlights.map((h, i) => `<figure><img src="img/${h}" alt="">${hlNames[i]}</figure>`).join('')}</div>
    <div class="grid3">${gridOrder.map((p) => `<img src="${cover(p)}" alt="${esc(p.t)}">`).join('')}</div>
  </div></div>
</div></section>

<section class="band mag" id="marca"><div class="in">
  <h2>El logo se queda. El sistema cambia.</h2>
  <p class="lede">El computador neón es memorable y nadie en el rubro se ve así. Pero solo, sobre negro y con letra de máquina de escribir, se lee "gamer" o "tienda de reparación". Para venderle a un gerente lo ordenamos.</p>
  <div class="verdict">
    <div><h3>Campos de color</h3>El neón pasa de brillo a fondo plano: magenta para vender, cian para enseñar, hielo para leer tranquilo.</div>
    <div><h3>Tipografía nueva</h3>Unbounded para titulares y precios, Inter para leer en el celular. Courier Prime solo en la firma del logo.</div>
    <div><h3>Ilustración local</h3>Faro, Estrecho, Cabo de Hornos, cordillera y mar: imágenes propias que ninguna empresa de Santiago puede copiar.</div>
    <div><h3>Pendiente</h3>Vectorizar el logo de Gemini. Si van a inscribir la marca en INAPI, conviene que un diseñador lo redibuje.</div>
  </div>
  <div class="sw">${[['#050507', 'Negro', '#fff'], ['#FF0099', 'Magenta', '#050507'], ['#00E5FF', 'Cian', '#050507'], ['#EFFCFF', 'Hielo', '#050507'], ['#FFFFFF', 'Blanco', '#050507']].map(([c, n, f]) => `<div style="background:${c};color:${f}">${n}<code>${c}</code></div>`).join('')}</div>
  <div class="types">
    <div><div style="font:800 34px/1 Unbounded;letter-spacing:-.02em">Unbounded</div><p class="muted" style="margin-top:8px">Titulares, precios, nombres de planes</p></div>
    <div><div style="font:600 30px/1 Inter">Inter</div><p class="muted" style="margin-top:8px">Textos, listas y botones</p></div>
    <div><div style="font:700 30px/1 'Courier Prime'">TI MAGALLANES</div><p class="muted" style="margin-top:8px">Solo la firma</p></div>
  </div>
</div></section>

<section class="band" id="planes"><div class="in">
  <h2>Planes TI Empresas con nombre de Magallanes.</h2>
  <p class="lede">Desde ${cfg.planesDesde} equipos, con visita de mantención todos los meses. ${esc(cfg.notaPrecios)} Precios en pesos con UF a $${cfg.uf.toLocaleString('es-CL')}.</p>
  <div class="plans">${cfg.planes.map((p) => `<div class="plan ${p.popular ? 'pop' : ''}"><span class="pill ${p.popular ? '' : 'c'}" style="align-self:flex-start">${esc(p.equipos)}${p.popular ? ' · el más elegido' : ''}</span><h3 style="font-size:28px">${esc(p.nombre)}</h3><p class="muted">${esc(p.para)}</p><div class="p">${uf(p.uf)}<small>UF/mes + IVA</small></div><p class="muted">≈ ${clp(p.uf)} al mes · hora extra ${uf(p.horaExtra)} UF</p><ul>${p.incluye.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></div>`).join('')}
  <div class="plan"><span class="pill k" style="align-self:flex-start;background:#fff;color:#050507">A medida</span><h3 style="font-size:28px">${esc(cfg.aMedida.nombre)}</h3><p class="muted">${esc(cfg.aMedida.para)}</p><ul>${cfg.aMedida.ejemplos.map((t) => `<li>${esc(t)}</li>`).join('')}</ul><p class="muted">Adicionales: ${cfg.extras.map(([t, v]) => `${esc(t.toLowerCase())} ${uf(v)} UF`).join(' · ')}.</p></div></div>
  <div class="vec"><div>
    <span class="pill k">${esc(cfg.vecino.para)}</span>
    <h3 style="font-size:clamp(28px,4vw,44px);margin:16px 0 10px">${esc(cfg.vecino.nombre)}</h3>
    <p style="font-size:18px;max-width:52ch">Para el ${esc(cfg.vecino.ejemplos)}. Su hora técnica todos los meses, sin contrato anual.</p>
    <div class="p" style="margin:18px 0 4px">${uf(cfg.vecino.uf)} UF<small>/mes + IVA</small></div>
    <p style="font-weight:600">≈ ${clp(cfg.vecino.uf)} al mes. Sin convenio, una sola hora cuesta ${uf(cfg.vecino.horaSinConvenio)} UF.</p>
  </div><ul>${cfg.vecino.incluye.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></div>
  <p class="muted" style="margin-top:18px">Propuesta a validar con sus costos reales. El mercado chileno cobra entre 0,6 y 1,2 UF por equipo al mes, normalmente sin visita mensual incluida.</p>
</div></section>

<section class="band" id="feed" style="padding-top:0"><div class="in">
  <h2>12 publicaciones listas para subir.</h2>
  <p class="lede">Desliza cada carrusel. El texto de al lado es el caption: cópialo tal cual.</p>
  ${posts.map((p, i) => `<article class="post" id="${p.id}"><div class="car"><div class="track" id="t${i}">${p.slides.map((s, k) => `<img src="img/${s}" alt="${esc(p.t)} lámina ${k + 1}" loading="${i < 2 ? 'eager' : 'lazy'}">`).join('')}</div>${p.slides.length > 1 ? `<div class="ctl"><button id="pv${i}" aria-label="Anterior">←</button><span id="n${i}">1 / ${p.slides.length}</span><button id="nx${i}" aria-label="Siguiente">→</button></div>` : ''}</div>
  <div><span class="pill c">${p.k}</span><h3 style="font-size:26px;margin:12px 0 18px">${esc(p.t)}</h3><div class="cap" id="c${i}">${esc(p.c)}</div><button class="cbtn" id="cb${i}">Copiar caption</button></div></article>`).join('')}
</div></section>

<section class="band lt" id="calendario"><div class="in">
  <h2>Primer mes: tres posts por semana.</h2>
  <p class="lede">Lunes, miércoles y viernes a las 12:30 o 19:30. Historias todos los días hábiles. Desde la semana 2, P02 y P12 van con pauta en Meta Ads (Punta Arenas + 15 km, 28 a 60 años).</p>
  <div class="cal"><div class="h">Lunes</div><div class="h">Miércoles</div><div class="h">Viernes</div>${week.map((w, i) => `<div class="w">Semana ${i + 1}</div>${w.map((k) => `<a href="#${byK[k].id}"><img src="${cover(byK[k])}" alt="">${k} · ${esc(byK[k].t)}</a>`).join('')}`).join('')}</div>
</div></section>

<section class="band" id="historias"><div class="in">
  <h2>Historias y destacados.</h2>
  <p class="lede">La historia de encuesta deja espacio para el sticker nativo de Instagram. Las portadas de destacados se ven en círculo.</p>
  <div class="row" style="margin-top:28px">${stories.map((s) => `<img src="img/${s}" alt="Historia">`).join('')}</div>
  <div class="hl">${[['foto-perfil.webp', 'Foto de perfil'], ...highlights.map((h, i) => [h, hlNames[i]])].map(([f, n]) => `<figure><img src="img/${f}" alt="">${n}</figure>`).join('')}</div>
</div></section>

<section class="band cy" id="competencia"><div class="in">
  <h2>Nadie le habla a Magallanes.</h2>
  <p class="lede">Revisamos los proveedores chilenos que publican planes. Ninguno menciona Punta Arenas. De ellos tomamos lo que funciona: precio en UF a la vista, tamaño como titular, mockups del servicio y palabra clave para escribir por DM.</p>
  <div class="tw"><table class="stack"><thead><tr><th>Empresa</th><th>Precio mensual</th><th>Lo mejor que hacen</th></tr></thead><tbody>${comp.map(([n, u, p, d]) => `<tr><td><a href="${u}" style="color:#050507;font-weight:700">${n}</a></td><td>${p}</td><td>${d}</td></tr>`).join('')}</tbody></table></div>
</div></section>

<section class="band mag" id="pendientes"><div class="in">
  <h2>Lo que falta de su lado.</h2>
  <div class="todo">${['Validar precios, horas incluidas y tiempos de respuesta que pueden cumplir.', 'Confirmar el diagnóstico sin costo que promete P12.', 'Definir qué herramienta y horario respaldan el monitoreo en vivo de Cabo de Hornos.', 'Número de WhatsApp para el enlace de la bio.', 'Vectorizar o redibujar el logo.', 'Siguiente paso: la web en Astro con calculadora por número de equipos.'].map((t) => `<div>${t}</div>`).join('')}</div>
</div></section>
<footer>Kit generado desde el repositorio TImagallanes. Las gráficas se regeneran editando instagram/src/config.json. Mockups de chat, informe y calendario son ejemplos.</footer>

<script>{
const n=${posts.length};
for(let i=0;i<n;i++){
  const t=document.getElementById('t'+i),pv=document.getElementById('pv'+i),nx=document.getElementById('nx'+i),lb=document.getElementById('n'+i);
  if(pv){const tot=t.children.length,go=d=>{const k=Math.max(0,Math.min(tot-1,Math.round(t.scrollLeft/t.clientWidth)+d));t.children[k].scrollIntoView({behavior:'smooth',block:'nearest',inline:'start'})};
    pv.addEventListener('click',()=>go(-1));nx.addEventListener('click',()=>go(1));
    t.tabIndex=0;t.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();go(1)}if(e.key==='ArrowLeft'){e.preventDefault();go(-1)}});
    t.addEventListener('scroll',()=>{lb.textContent=(Math.round(t.scrollLeft/t.clientWidth)+1)+' / '+tot},{passive:true});}
  const b=document.getElementById('cb'+i),c=document.getElementById('c'+i);
  b.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(c.textContent);b.textContent='Copiado'}catch(e){const r=document.createRange();r.selectNodeContents(c);const s=getSelection();s.removeAllRanges();s.addRange(r);b.textContent='Texto seleccionado: copia con Ctrl+C'}setTimeout(()=>b.textContent='Copiar caption',2500)});
}
}</script>
</body></html>`;
fs.writeFileSync(path.join(__dirname, 'index.html'), html);
console.log('kit/index.html', (html.length / 1024).toFixed(0) + ' KB', Object.keys(caps).length, 'captions');
