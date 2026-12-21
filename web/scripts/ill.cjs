// Genera las ilustraciones SVG de la web desde las mismas funciones del kit de Instagram.
// Uso: node scripts/ill.cjs
const fs = require('fs');
const path = require('path');
const { ill } = require('../../instagram/src/lib.cjs');
const OUT = path.join(__dirname, '../src/assets/ill');
fs.mkdirSync(OUT, { recursive: true });
const w = (name, vb, body, extra = '') =>
  fs.writeFileSync(path.join(OUT, name + '.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" ${extra}>${ill.defs}${body}</svg>`);

// Escena del hero: noche patagónica + faro
const W = 1600, H = 900;
w('hero', `0 0 ${W} ${H}`,
  `<rect width="${W}" height="${H}" fill="url(#skyG)"/>${ill.stars(W, 560, 140, 11)}
   ${ill.range(W, 470, 230, '#0d2a36', 1, 5)}${ill.range(W, 540, 190, '#0a1d26', 1, 9)}
   <rect y="690" width="${W}" height="${H - 690}" fill="url(#seaG)"/>${ill.sea(W, 690, H)}
   ${ill.lighthouse(1400, 760, 0.74)}`,
  'preserveAspectRatio="xMidYMax slice"');

w('faro', '-260 -680 520 720', ill.lighthouse(0, 0, 1));
w('estrecho', '-345 -255 690 300', ill.ship(0, 0, 1));
w('hornos', '-440 -540 1150 560', ill.cape(0, 0, 1));
w('expedicion', '-290 -345 580 640', ill.compass(0, 0, 1));
w('laptop', '-270 -310 540 350', ill.laptop(0, 0, 1));
w('phone', '-150 -250 320 510', ill.phone(0, 0, 1));
w('printer', '-260 -340 520 360', ill.printer(0, 0, 1));
w('vending', '-200 -660 430 680', ill.vending(0, 0, 1));
w('pos', '-170 -340 340 360', ill.pos(0, 0, 1));
w('disks', '-190 -410 380 510', ill.disks(0, 0, 1));
w('shop', '-450 -660 900 700', ill.shop(0, 0, 1));
console.log('ok', fs.readdirSync(OUT).join(' '));
