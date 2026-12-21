// Fuente única de precios: la misma config que genera las gráficas de Instagram.
import cfg from '../../../instagram/src/config.json';

export { cfg };

export const SITE_DATA = {
  // TODO: número de WhatsApp definitivo en formato internacional sin "+", ej. 56912345678
  whatsapp: '56972774502',
  telefono: '+56 9 7277 4502',
  instagram: 'https://instagram.com/ti.magallanes',
  igDm: 'https://ig.me/m/ti.magallanes',
  handle: cfg.handle,
  ciudad: cfg.ciudad,
  razonSocial: 'Molly Inc',
};

export const uf = (n: number) => String(n).replace('.', ',');
export const clp = (n: number) => '$' + (Math.round((n * cfg.uf) / 1000) * 1000).toLocaleString('es-CL');
export const clpExact = (n: number) => '$' + n.toLocaleString('es-CL');

export const waLink = (msg: string) =>
  SITE_DATA.whatsapp ? `https://wa.me/${SITE_DATA.whatsapp}?text=${encodeURIComponent(msg)}` : SITE_DATA.igDm;
