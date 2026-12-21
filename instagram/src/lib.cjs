// Sistema visual TI Magallanes v2: estilos, componentes e ilustraciones SVG propias.
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '../..');
const cfg = JSON.parse(fs.readFileSync(path.join(__dirname, 'config.json'), 'utf8'));
const F = (f) => 'file://' + path.join(ROOT, 'brand/fonts', f);
const ISO = 'file://' + path.join(ROOT, 'brand/logos/isotipo.png');

const uf = (n) => String(n).replace('.', ',');
const clp = (n) => '$' + Math.round(n / 1000).toLocaleString('es-CL') + ' mil';
const ufClp = (n) => '≈ ' + '$' + (Math.round((n * cfg.uf) / 1000) * 1000).toLocaleString('es-CL');

const icon = (name, size = 40, color = 'currentColor', stroke = 2) =>
  fs
    .readFileSync(path.join(__dirname, 'icons', name + '.svg'), 'utf8')
    .replace(/class="[^"]*"/, '')
    .replace('width="24"', `width="${size}"`)
    .replace('height="24"', `height="${size}"`)
    .replace('stroke-width="2"', `stroke-width="${stroke}"`)
    .replace('stroke="currentColor"', `stroke="${color}"`);

const noise = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .55 0'/%3E%3C/filter%3E%3Crect width='240' height='240' filter='url(%23n)'/%3E%3C/svg%3E")`;

const css = (W, H) => `
@font-face{font-family:U;src:url(${F('unbounded-latin-800-normal.woff2')});font-weight:800}
@font-face{font-family:U;src:url(${F('unbounded-latin-600-normal.woff2')});font-weight:600}
@font-face{font-family:U;src:url(${F('unbounded-latin-900-normal.woff2')});font-weight:900}
@font-face{font-family:I;src:url(${F('inter-latin-400-normal.woff2')});font-weight:400}
@font-face{font-family:I;src:url(${F('inter-latin-500-normal.woff2')});font-weight:500}
@font-face{font-family:I;src:url(${F('inter-latin-600-normal.woff2')});font-weight:600}
@font-face{font-family:I;src:url(${F('inter-latin-700-normal.woff2')});font-weight:700}
@font-face{font-family:I;src:url(${F('inter-latin-800-normal.woff2')});font-weight:800}
@font-face{font-family:CP;src:url(${F('courier-prime-latin-700-normal.woff2')});font-weight:700}
:root{--k:#050507;--k2:#101016;--k3:#1B1B24;--m:#FF0099;--m2:#B5006C;--c:#00E5FF;--c2:#0095AD;--w:#fff;--ice:#EFFCFF;--g:#9AA0AE;--g2:#4C515D}
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:${W}px;height:${H}px;overflow:hidden}
body{position:relative;font-family:I,sans-serif;background:var(--k);color:#fff;-webkit-font-smoothing:antialiased}
body.mag{background:var(--m);color:var(--k)}
body.cy{background:var(--c);color:var(--k)}
body.lt{background:var(--ice);color:var(--k)}
body:after{content:"";position:absolute;inset:0;background:${noise};opacity:.07;pointer-events:none;z-index:50}
body.lt:after,body.cy:after{opacity:.10;filter:invert(1)}
.abs{position:absolute}
.d{font:800 96px/1.02 U;letter-spacing:-.03em}
.d.x1{font-size:132px}.d.x2{font-size:112px}.d.x3{font-size:84px}.d.x4{font-size:68px}.d.x5{font-size:56px}
.b{font:500 38px/1.38 I;letter-spacing:-.01em}
.b.s{font-size:32px}
.dim{opacity:.72}
.pill{display:inline-flex;align-items:center;gap:12px;font:700 27px/1 I;padding:16px 28px;border-radius:999px;background:var(--k);color:#fff;white-space:nowrap}
.pill.m{background:var(--m);color:#fff}.pill.c{background:var(--c);color:var(--k)}.pill.w{background:#fff;color:var(--k)}
.pill.o{background:transparent;border:2.5px solid currentColor;color:inherit}
.btn{display:inline-flex;align-items:center;gap:16px;font:800 34px/1 I;padding:30px 44px;border-radius:999px;background:var(--m);color:#fff;box-shadow:0 20px 50px rgba(255,0,153,.35)}
.btn.c{background:var(--c);color:var(--k);box-shadow:0 20px 50px rgba(0,229,255,.3)}
.btn.k{background:var(--k);color:#fff;box-shadow:none}
.card{background:var(--k2);border-radius:36px;padding:44px;border:1.5px solid rgba(255,255,255,.08)}
.lt .card{background:#fff;border-color:rgba(0,0,0,.06);box-shadow:0 30px 60px rgba(0,40,60,.08)}
.glass{background:rgba(10,10,16,.62);border:1.5px solid rgba(255,255,255,.12);border-radius:36px;backdrop-filter:blur(14px)}
.row{display:flex;gap:18px;align-items:flex-start}
.ck{display:flex;gap:18px;align-items:flex-start;font:500 31px/1.32 I}
.ck .i{flex:none;width:42px;height:42px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:var(--c);color:var(--k);margin-top:-1px}
.ck .i.m{background:var(--m);color:#fff}.ck .i.k{background:var(--k);color:#fff}.ck .i.x{background:rgba(255,255,255,.12);color:#fff}
.foot{position:absolute;left:72px;right:72px;bottom:56px;display:flex;justify-content:space-between;align-items:center;z-index:20}
.logo{display:flex;align-items:center;gap:14px;font:700 28px CP;letter-spacing:.02em}
.logo img{height:58px}
.prog{display:flex;gap:8px;align-items:center}
.prog i{display:block;width:26px;height:8px;border-radius:9px;background:currentColor;opacity:.25}
.prog i.on{opacity:1;width:54px}
.swipe{width:76px;height:76px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:currentColor;margin-left:22px}
.price{font:900 150px/0.9 U;letter-spacing:-.05em}
.price small{font:700 36px I;letter-spacing:0;margin-left:10px;vertical-align:top;position:relative;top:22px}
.tiny{font:500 22px/1.4 I;opacity:.6}
`;

// ------------ armazón de cada pieza ------------
// opts: {theme:'dark'|'mag'|'cy'|'lt', i, n, W, H, noFoot}
const page = (inner, o = {}) => {
  const W = o.W || 1080,
    H = o.H || 1350;
  const theme = o.theme || 'dark';
  const ink = theme === 'dark' ? '#fff' : '#050507';
  const swipeArrow = theme === 'dark' ? '#050507' : '#fff';
  const prog =
    o.n > 1
      ? `<div style="display:flex;align-items:center;color:${ink}"><div class="prog">${Array.from({ length: o.n }, (_, k) => `<i class="${k === o.i ? 'on' : ''}"></i>`).join('')}</div>${
          o.i < o.n - 1 ? `<div class="swipe">${icon('arrow-right', 40, swipeArrow, 2.6)}</div>` : ''
        }</div>`
      : `<div style="font:700 26px I;color:${ink};opacity:.8">${cfg.handle}</div>`;
  return `<!doctype html><html><head><meta charset="utf-8"><style>${css(W, H)}${o.css || ''}</style></head><body class="${theme}">${inner}${
    o.noFoot ? '' : `<div class="foot" style="color:${ink}"><div class="logo"><img src="${ISO}">TI MAGALLANES</div>${prog}</div>`
  }</body></html>`;
};

const ck = (t, kind = '') => `<div class="ck"><span class="i ${kind}">${icon(kind === 'x' ? 'x' : 'check', 26, 'currentColor', 3)}</span><span>${t}</span></div>`;

// ------------ ilustraciones ------------
// Todas con luz desde la izquierda-arriba: cara iluminada a la izquierda, plano de sombra a la derecha.
const ill = {};

ill.stars = (W, H, n = 90, seed = 7) => {
  let s = seed,
    r = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  return Array.from({ length: n }, () => `<circle cx="${(r() * W).toFixed(0)}" cy="${(r() * H).toFixed(0)}" r="${(r() * 2.2 + 0.6).toFixed(1)}" fill="#fff" opacity="${(r() * 0.6 + 0.2).toFixed(2)}"/>`).join('');
};

// Cordillera patagónica (perfil de torres) en capas
ill.range = (W, y, h, color, op = 1, seed = 3) => {
  let s = seed,
    r = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  let pts = [`0,${y + h}`];
  let x = 0;
  while (x < W) {
    const tower = r() > 0.72;
    const w = tower ? 40 + r() * 60 : 120 + r() * 200;
    const top = tower ? y + r() * h * 0.15 : y + h * 0.35 + r() * h * 0.45;
    pts.push(`${(x + w * 0.45).toFixed(0)},${top.toFixed(0)}`, `${(x + w * (tower ? 0.6 : 0.55)).toFixed(0)},${(top + (tower ? 8 : 20)).toFixed(0)}`);
    x += w;
    pts.push(`${x.toFixed(0)},${(y + h * (0.55 + r() * 0.35)).toFixed(0)}`);
  }
  pts.push(`${W},${y + h}`);
  return `<polygon points="${pts.join(' ')}" fill="${color}" opacity="${op}"/>`;
};

ill.sea = (W, y, H) => {
  let lines = '';
  for (let k = 0; k < 26; k++) {
    const yy = y + 14 + k * k * 1.15 + k * 8;
    if (yy > H) break;
    const len = 60 + ((k * 137) % 260);
    for (let j = 0; j < W / 260; j++) {
      const xx = ((j * 260 + k * 97) % W) + (k % 2) * 40;
      lines += `<rect x="${xx}" y="${yy.toFixed(0)}" width="${len}" height="${2 + k * 0.18}" rx="2" fill="${(j + k) % 3 ? '#00E5FF' : '#FF0099'}" opacity="${(0.12 + k * 0.012).toFixed(2)}"/>`;
    }
  }
  return `<rect x="0" y="${y}" width="${W}" height="${H - y}" fill="url(#seaG)"/>${lines}`;
};

ill.defs = `<defs>
<linearGradient id="seaG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#061a22"/><stop offset="1" stop-color="#020608"/></linearGradient>
<linearGradient id="skyG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#030305"/><stop offset="1" stop-color="#0a1d26"/></linearGradient>
<linearGradient id="beamL" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#00E5FF" stop-opacity=".55"/><stop offset="1" stop-color="#00E5FF" stop-opacity="0"/></linearGradient>
<linearGradient id="beamR" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#00E5FF" stop-opacity=".55"/><stop offset="1" stop-color="#00E5FF" stop-opacity="0"/></linearGradient>
<linearGradient id="scr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#00E5FF"/><stop offset="1" stop-color="#0077A0"/></linearGradient>
<linearGradient id="scrM" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FF3DB0"/><stop offset="1" stop-color="#B5006C"/></linearGradient>
<linearGradient id="metal" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3a3d48"/><stop offset="1" stop-color="#1a1b22"/></linearGradient>
<radialGradient id="glowC"><stop offset="0" stop-color="#00E5FF" stop-opacity=".9"/><stop offset="1" stop-color="#00E5FF" stop-opacity="0"/></radialGradient>
<radialGradient id="glowM"><stop offset="0" stop-color="#FF0099" stop-opacity=".9"/><stop offset="1" stop-color="#FF0099" stop-opacity="0"/></radialGradient>
</defs>`;

// Faro (en coordenadas locales, base en (0,0), alto ~ 620)
ill.lighthouse = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
  <polygon points="0,-520 -1400,-760 -1400,-300" fill="url(#beamL)"/>
  <polygon points="0,-520 1400,-700 1400,-360" fill="url(#beamR)"/>
  <circle cx="0" cy="-520" r="120" fill="url(#glowC)"/>
  <ellipse cx="40" cy="8" rx="230" ry="26" fill="#000" opacity=".55"/>
  <path d="M-200 10 C-170 -60 -110 -70 -60 -60 L 80 -64 C 150 -70 200 -30 220 10 Z" fill="#14161d"/>
  <path d="M-200 10 C-170 -60 -110 -70 -60 -60 L -40 -60 C -90 -40 -140 -10 -150 10 Z" fill="#00E5FF" opacity=".35"/>
  <polygon points="-70,-60 70,-60 46,-430 -46,-430" fill="#fff"/>
  <polygon points="-62,-130 62,-130 58,-200 -58,-200" fill="#FF0099"/>
  <polygon points="-54,-270 54,-270 50,-340 -50,-340" fill="#FF0099"/>
  <polygon points="0,-60 70,-60 46,-430 0,-430" fill="#000" opacity=".28"/>
  <rect x="-16" y="-120" width="32" height="60" rx="14" fill="#14161d"/>
  <rect x="-78" y="-452" width="156" height="22" rx="4" fill="#14161d"/>
  <rect x="-78" y="-452" width="156" height="4" fill="#00E5FF"/>
  <rect x="-44" y="-560" width="88" height="108" rx="6" fill="#bdf8ff"/>
  <rect x="-44" y="-560" width="88" height="108" rx="6" fill="#00E5FF" opacity=".55"/>
  <rect x="-8" y="-560" width="6" height="108" fill="#14161d"/><rect x="14" y="-560" width="6" height="108" fill="#14161d" opacity=".5"/>
  <path d="M-62 -560 Q0 -640 62 -560 Z" fill="#FF0099"/>
  <path d="M0 -560 L62 -560 Q30 -610 0 -603 Z" fill="#000" opacity=".25"/>
  <rect x="-4" y="-660" width="8" height="50" fill="#FF0099"/>
</g>`;

// Buque portacontenedores
ill.ship = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
  <ellipse cx="30" cy="16" rx="330" ry="14" fill="#00E5FF" opacity=".16"/>
  <path d="M-300 -40 L300 -40 L250 20 L-270 20 Z" fill="#FF0099"/>
  <path d="M0 -40 L300 -40 L250 20 L0 20 Z" fill="#000" opacity=".22"/>
  <rect x="-300" y="-46" width="600" height="8" fill="#fff"/>
  ${[['#00E5FF', -250], ['#fff', -170], ['#00E5FF', -90], ['#FF3DB0', -10], ['#fff', 70]]
    .map(([c, xx], k) => `<rect x="${xx}" y="-104" width="74" height="56" fill="${c}"/><rect x="${xx + 37}" y="-104" width="37" height="56" fill="#000" opacity=".2"/>${k % 2 ? `<rect x="${xx}" y="-160" width="74" height="54" fill="${k === 1 ? '#FF0099' : '#00E5FF'}"/><rect x="${xx + 37}" y="-160" width="37" height="54" fill="#000" opacity=".2"/>` : ''}`)
    .join('')}
  <rect x="170" y="-190" width="90" height="146" fill="#e8eef2"/><rect x="215" y="-190" width="45" height="146" fill="#000" opacity=".18"/>
  ${[0, 1, 2].map((k) => `<rect x="182" y="${-176 + k * 36}" width="66" height="12" fill="#00E5FF"/>`).join('')}
  <rect x="200" y="-240" width="20" height="50" fill="#14161d"/>
</g>`;

// Cabo de Hornos: acantilado con olas y albatros
ill.cape = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
  <path d="M-60 0 L40 -330 L120 -420 L190 -470 L260 -440 L330 -520 L420 -500 L520 -380 L600 -260 L700 0 Z" fill="#14161d"/>
  <path d="M-60 0 L40 -330 L120 -420 L190 -470 L180 -400 L120 -330 L60 -150 L20 0 Z" fill="#00E5FF" opacity=".28"/>
  <path d="M330 -520 L420 -500 L520 -380 L600 -260 L700 0 L430 0 L470 -260 L410 -420 Z" fill="#000" opacity=".35"/>
  <path d="M40 -330 L120 -420 L190 -470" fill="none" stroke="#00E5FF" stroke-width="5" stroke-linecap="round"/>
  <path d="M-260 10 C-200 -90 -120 -120 -60 -80 C-20 -50 -40 0 -90 -10 C-60 -40 -90 -70 -130 -50 C-170 -30 -170 10 -150 10 Z" fill="#fff"/>
  <path d="M-150 10 C-100 -40 -60 -40 -40 -10 L-20 10Z" fill="#00E5FF"/>
  <path d="M-420 10 C-380 -50 -320 -60 -290 -30 C-300 -40 -330 -30 -340 10Z" fill="#fff" opacity=".8"/>
  <path d="M-380 -330 q40 -30 80 0 q40 -30 80 0" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M-230 -260 q24 -18 48 0 q24 -18 48 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/>
</g>`;

// Rosa de los vientos
ill.compass = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
  <circle r="260" fill="#14161d"/><circle r="260" fill="none" stroke="#00E5FF" stroke-width="6"/>
  <circle r="220" fill="none" stroke="#fff" stroke-opacity=".18" stroke-width="2" stroke-dasharray="4 14"/>
  ${[0, 90, 180, 270].map((a) => `<g transform="rotate(${a})"><polygon points="0,-230 30,-30 0,0" fill="${a === 0 ? '#FF0099' : '#fff'}"/><polygon points="0,-230 -30,-30 0,0" fill="${a === 0 ? '#B5006C' : '#9aa0ae'}"/></g>`).join('')}
  ${[45, 135, 225, 315].map((a) => `<g transform="rotate(${a})"><polygon points="0,-150 20,-20 0,0" fill="#00E5FF"/><polygon points="0,-150 -20,-20 0,0" fill="#0095AD"/></g>`).join('')}
  <circle r="22" fill="#fff"/>
  <text y="-275" text-anchor="middle" font-family="U" font-weight="800" font-size="56" fill="#FF0099">N</text>
</g>`;

// Salvavidas + bengala
ill.lifering = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
  <ellipse cx="30" cy="250" rx="230" ry="26" fill="#000" opacity=".35"/>
  <circle r="200" fill="none" stroke="#fff" stroke-width="110"/>
  <circle r="200" fill="none" stroke="#FF0099" stroke-width="110" stroke-dasharray="157 157" transform="rotate(-22)"/>
  <circle r="200" fill="none" stroke="#000" stroke-opacity=".18" stroke-width="110" stroke-dasharray="314 314" transform="rotate(-45)"/>
  <circle r="255" fill="none" stroke="#000" stroke-opacity=".25" stroke-width="2"/>
  <circle r="145" fill="none" stroke="#000" stroke-opacity=".25" stroke-width="2"/>
  <path d="M-200 -200 Q0 -300 200 -200" fill="none" stroke="#00E5FF" stroke-width="10" stroke-dasharray="26 14"/>
</g>`;

ill.flare = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
  <circle r="170" fill="url(#glowM)"/>
  ${Array.from({ length: 14 }, (_, k) => `<line x1="0" y1="0" x2="${(Math.cos(k * 0.45) * 160).toFixed(0)}" y2="${(-Math.abs(Math.sin(k * 0.45)) * 200 - 20).toFixed(0)}" stroke="${k % 2 ? '#fff' : '#FF0099'}" stroke-width="5" stroke-linecap="round" opacity=".85"/>`).join('')}
  <circle r="34" fill="#fff"/>
  <rect x="-18" y="20" width="36" height="200" rx="8" fill="#FF0099"/><rect x="0" y="20" width="18" height="200" fill="#000" opacity=".25"/>
</g>`;

// Dispositivos (escala base ~ 300-400 px)
ill.laptop = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
  <ellipse cx="20" cy="30" rx="260" ry="20" fill="#000" opacity=".35"/>
  <rect x="-200" y="-300" width="400" height="270" rx="18" fill="#22242d"/>
  <rect x="-182" y="-282" width="364" height="230" rx="8" fill="url(#scr)"/>
  <rect x="-150" y="-250" width="170" height="20" rx="6" fill="#fff" opacity=".9"/>
  <rect x="-150" y="-214" width="260" height="12" rx="6" fill="#fff" opacity=".45"/><rect x="-150" y="-190" width="220" height="12" rx="6" fill="#fff" opacity=".45"/>
  <rect x="-150" y="-150" width="110" height="70" rx="10" fill="#FF0099"/><rect x="-26" y="-150" width="110" height="70" rx="10" fill="#fff" opacity=".85"/>
  <path d="M-250 -30 L250 -30 L230 18 L-230 18 Z" fill="#3a3d48"/><path d="M0 -30 L250 -30 L230 18 L0 18 Z" fill="#000" opacity=".25"/>
  <rect x="-60" y="-30" width="120" height="10" rx="4" fill="#14161d"/>
</g>`;

ill.phone = (x, y, s = 1, tilt = -8) => `<g transform="translate(${x} ${y}) scale(${s}) rotate(${tilt})">
  <rect x="-110" y="-220" width="230" height="450" rx="38" fill="#000" opacity=".35" transform="translate(18 18)"/>
  <rect x="-115" y="-225" width="230" height="450" rx="38" fill="#22242d"/>
  <rect x="-102" y="-212" width="204" height="424" rx="28" fill="url(#scrM)"/>
  <rect x="-30" y="-202" width="60" height="16" rx="8" fill="#22242d"/>
  <rect x="-80" y="-150" width="130" height="40" rx="14" fill="#fff"/>
  <rect x="-20" y="-96" width="100" height="40" rx="14" fill="#00E5FF"/>
  <rect x="-80" y="-42" width="150" height="40" rx="14" fill="#fff"/>
  <path d="M-102 120 L102 60 L102 184 Q102 212 74 212 L-74 212 Q-102 212 -102 184Z" fill="#fff" opacity=".12"/>
</g>`;

ill.printer = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
  <ellipse cx="20" cy="10" rx="250" ry="20" fill="#000" opacity=".35"/>
  <rect x="-150" y="-330" width="300" height="140" rx="6" fill="#fff"/>
  <rect x="-150" y="-330" width="300" height="140" rx="6" fill="#000" opacity=".06"/>
  <rect x="-120" y="-330" width="240" height="30" fill="#e6edf0"/>
  <path d="M-110 -330 L110 -330 L110 -250 L-110 -250 Z" fill="#fff"/><rect x="-90" y="-310" width="150" height="10" rx="4" fill="#00E5FF"/><rect x="-90" y="-290" width="110" height="10" rx="4" fill="#c9d3d8"/>
  <rect x="-220" y="-220" width="440" height="200" rx="26" fill="#eef3f5"/>
  <path d="M40 -220 L194 -220 Q220 -220 220 -194 L220 -46 Q220 -20 194 -20 L40 -20 Z" fill="#000" opacity=".12"/>
  <rect x="-220" y="-110" width="440" height="20" fill="#FF0099"/>
  <rect x="120" y="-190" width="70" height="30" rx="8" fill="#14161d"/><circle cx="140" cy="-175" r="7" fill="#00E5FF"/>
  <rect x="-160" y="-40" width="320" height="34" rx="6" fill="#14161d"/>
</g>`;

ill.vending = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
  <ellipse cx="30" cy="6" rx="230" ry="20" fill="#000" opacity=".4"/>
  <rect x="-170" y="-640" width="340" height="640" rx="20" fill="#FF0099"/>
  <rect x="40" y="-640" width="130" height="640" fill="#000" opacity=".2"/>
  <rect x="-145" y="-610" width="210" height="440" rx="10" fill="#0a1d26"/>
  ${[0, 1, 2, 3].map((r) => [0, 1, 2].map((c) => `<rect x="${-128 + c * 64}" y="${-590 + r * 104}" width="44" height="74" rx="10" fill="${['#00E5FF', '#fff', '#FF3DB0'][(r + c) % 3]}"/><rect x="${-128 + c * 64}" y="${-526 + r * 104}" width="56" height="6" fill="#fff" opacity=".3"/>`).join('')).join('')}
  <path d="M-145 -610 L-20 -610 L-145 -360 Z" fill="#fff" opacity=".08"/>
  <rect x="82" y="-600" width="70" height="120" rx="8" fill="#14161d"/>
  ${[0, 1, 2].map((r) => [0, 1].map((c) => `<rect x="${92 + c * 28}" y="${-560 + r * 26}" width="20" height="16" rx="4" fill="#9aa0ae"/>`).join('')).join('')}
  <rect x="92" y="-590" width="50" height="22" rx="4" fill="#00E5FF"/>
  <rect x="-130" y="-130" width="180" height="70" rx="10" fill="#14161d"/>
</g>`;

ill.pos = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
  <ellipse cx="10" cy="6" rx="160" ry="16" fill="#000" opacity=".35"/>
  <path d="M-110 0 L-80 -260 L80 -260 L110 0Z" fill="#22242d"/><rect x="-66" y="-240" width="132" height="90" rx="8" fill="url(#scr)"/>
  ${[0, 1, 2].map((r) => [0, 1, 2].map((c) => `<rect x="${-60 + c * 44}" y="${-130 + r * 36}" width="32" height="24" rx="6" fill="${r === 2 && c === 2 ? '#FF0099' : '#9aa0ae'}"/>`).join('')).join('')}
  <rect x="-50" y="-330" width="100" height="80" fill="#fff"/><rect x="-40" y="-316" width="60" height="6" fill="#c9d3d8"/><rect x="-40" y="-302" width="40" height="6" fill="#c9d3d8"/>
</g>`;

ill.disks = (x, y, s = 1) => {
  const cyl = (cy, col) => `<g transform="translate(0 ${cy})">
    <rect x="-180" y="-60" width="360" height="110" fill="${col}"/><rect x="40" y="-60" width="140" height="110" fill="#000" opacity=".2"/>
    <ellipse cy="50" rx="180" ry="46" fill="${col}"/><ellipse cy="50" rx="180" ry="46" fill="#000" opacity=".2"/>
    <ellipse cy="-60" rx="180" ry="46" fill="#fff" opacity=".95"/><ellipse cy="-60" rx="180" ry="46" fill="${col}" opacity=".35"/>
    <circle cx="120" cy="0" r="10" fill="#fff"/></g>`;
  return `<g transform="translate(${x} ${y}) scale(${s})">${cyl(0, '#FF0099')}${cyl(-150, '#00E5FF')}${cyl(-300, '#2a2d38')}</g>`;
};

ill.cloud = (x, y, s = 1, col = '#fff') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-160 60 Q-230 60 -230 0 Q-230 -70 -150 -70 Q-130 -150 -40 -150 Q50 -150 70 -80 Q170 -100 190 -10 Q240 0 230 60 Z" fill="${col}"/><path d="M40 60 L230 60 Q240 0 190 -10 Q170 -100 70 -80 Q60 -110 40 -125Z" fill="#000" opacity=".1"/></g>`;


// Local de barrio (almacén / verdulería)
ill.shop = (x, y, s = 1, label = 'ALMACÉN') => {
  const fruit = (cx, cy, cols) => Array.from({ length: 7 }, (_, k) => `<circle cx="${cx + (k % 4) * 26 + (k > 3 ? 13 : 0)}" cy="${cy - (k > 3 ? 22 : 0)}" r="14" fill="${cols[k % cols.length]}"/>`).join('');
  const crate = (cx, cy, cols) => `<g>${fruit(cx + 14, cy - 40, cols)}<rect x="${cx}" y="${cy - 40}" width="120" height="40" rx="4" fill="#8a5a2b"/><rect x="${cx}" y="${cy - 40}" width="120" height="8" fill="#b07a40"/><rect x="${cx + 60}" y="${cy - 40}" width="60" height="40" fill="#000" opacity=".18"/></g>`;
  const stripes = Array.from({ length: 10 }, (_, k) => `<rect x="${-360 + k * 72}" y="-520" width="72" height="90" fill="${k % 2 ? '#fff' : '#FF0099'}"/><circle cx="${-324 + k * 72}" cy="-430" r="36" fill="${k % 2 ? '#fff' : '#FF0099'}"/>`).join('');
  return `<g transform="translate(${x} ${y}) scale(${s})">
  <ellipse cx="30" cy="8" rx="420" ry="26" fill="#000" opacity=".35"/>
  <rect x="-340" y="-640" width="680" height="640" fill="#1d2030"/>
  <rect x="120" y="-640" width="220" height="640" fill="#000" opacity=".22"/>
  <rect x="-340" y="-640" width="680" height="14" fill="#00E5FF" opacity=".55"/>
  <rect x="-260" y="-610" width="520" height="80" rx="10" fill="#050507"/>
  <text x="0" y="-553" text-anchor="middle" font-family="U" font-weight="800" font-size="46" fill="#00E5FF" letter-spacing="4">${label}</text>
  ${stripes}
  <path d="M-360 -520 L360 -520 L360 -480 L-360 -480Z" fill="#000" opacity=".12"/>
  <rect x="-300" y="-370" width="320" height="250" rx="8" fill="#0a1d26"/>
  <rect x="-300" y="-370" width="320" height="250" rx="8" fill="#00E5FF" opacity=".16"/>
  <path d="M-300 -370 L-180 -370 L-300 -200Z" fill="#fff" opacity=".1"/>
  <rect x="-300" y="-180" width="320" height="10" fill="#2a2d3a"/>
  ${fruit(-270, -196, ['#FF0099', '#ff9f1c'])}${fruit(-120, -196, ['#3ddc84', '#a8f0c0'])}
  <rect x="70" y="-390" width="190" height="390" rx="8" fill="#101219"/>
  <rect x="90" y="-370" width="150" height="170" rx="6" fill="#00E5FF" opacity=".22"/>
  <circle cx="225" cy="-180" r="9" fill="#FF0099"/>
  <line x1="130" y1="-370" x2="165" y2="-330" stroke="#9aa0ae" stroke-width="3"/><line x1="200" y1="-370" x2="165" y2="-330" stroke="#9aa0ae" stroke-width="3"/>
  <rect x="105" y="-332" width="120" height="44" rx="8" fill="#FF0099"/><text x="165" y="-302" text-anchor="middle" font-family="I" font-weight="800" font-size="22" fill="#fff">ABIERTO</text>
  ${crate(-330, 0, ['#ff9f1c', '#ffb347'])}${crate(-200, 0, ['#FF0099', '#ff4fb8'])}${crate(-70, 0, ['#3ddc84', '#7ee8a8'])}
  </g>`;
};

// Isotipo de marca (imagen)
const iso = (x, y, w, extra = '') => `<img src="${ISO}" style="position:absolute;left:${x}px;top:${y}px;width:${w}px;${extra}">`;

const svg = (W, H, body, style = '') => `<svg class="abs" style="left:0;top:0;${style}" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${ill.defs}${body}</svg>`;

module.exports = { cfg, page, icon, ill, svg, iso, ck, uf, ufClp, clp, ISO, css };
