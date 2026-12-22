// Datos estructurados (JSON-LD) para Google y buscadores de IA.
import { SITE } from 'astrowind:config';
import { cfg, SITE_DATA, uf } from './site';
import type { Faq } from './guias';

export const base = () => String(SITE.site).replace(/\/$/, '');
export const abs = (p: string) => base() + (p.startsWith('/') ? p : '/' + p);
const ORG = () => base() + '/#organizacion';

export const RESUMEN = `TI Magallanes es un servicio de soporte informático para empresas en ${cfg.ciudad}, Chile. Ofrece planes mensuales en UF con visita de mantención todos los meses, soporte remoto ilimitado y monitoreo de equipos: Faro (${uf(cfg.planes[0].uf)} UF, 5 a 10 equipos), Estrecho (${uf(cfg.planes[1].uf)} UF, 11 a 20) y Cabo de Hornos (${uf(cfg.planes[2].uf)} UF, 21 a 40), más el Convenio Vecino para negocios de barrio desde ${uf(cfg.vecino.uf)} UF al mes.`;

const oferta = (nombre: string, ufv: number, desc: string) => ({
  '@type': 'Offer',
  name: nombre,
  description: desc,
  priceSpecification: { '@type': 'UnitPriceSpecification', price: ufv, priceCurrency: 'CLF', unitText: 'MON', valueAddedTaxIncluded: false },
  itemOffered: { '@type': 'Service', name: `Soporte TI · ${nombre}` },
});

export const organizacion = () => ({
  '@type': ['ProfessionalService', 'LocalBusiness'],
  '@id': ORG(),
  name: 'TI Magallanes',
  legalName: SITE_DATA.razonSocial,
  url: base() + '/',
  logo: abs('/icon-512.png'),
  image: abs('/icon-512.png'),
  description: RESUMEN,
  slogan: 'Tu departamento de TI, sin contratar uno.',
  telephone: SITE_DATA.telefono,
  priceRange: '$$',
  address: { '@type': 'PostalAddress', addressLocality: cfg.ciudad, addressRegion: 'Magallanes y la Antártica Chilena', addressCountry: 'CL' },
  geo: { '@type': 'GeoCoordinates', latitude: -53.1638, longitude: -70.9171 },
  areaServed: [{ '@type': 'City', name: 'Punta Arenas' }, { '@type': 'AdministrativeArea', name: 'Región de Magallanes y de la Antártica Chilena' }],
  openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:00', closes: '18:00' }],
  knowsAbout: ['Soporte informático para empresas', 'Mantención de computadores', 'Monitoreo remoto de equipos', 'Respaldos', 'Redes y WiFi', 'Impresoras', 'Puntos de venta (POS)', 'Máquinas expendedoras', 'Ciberseguridad para pymes'],
  contactPoint: { '@type': 'ContactPoint', telephone: SITE_DATA.telefono, contactType: 'customer support', availableLanguage: ['es'], areaServed: 'CL' },
  sameAs: [SITE_DATA.instagram],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Planes de soporte TI',
    itemListElement: [
      ...cfg.planes.map((p) => oferta(`Plan ${p.nombre}`, p.uf, `${p.equipos}. ${p.incluye.join('; ')}.`)),
      oferta(cfg.vecino.nombre, cfg.vecino.uf, `${cfg.vecino.para}. ${cfg.vecino.incluye.join('; ')}.`),
    ],
  },
});

export const sitioWeb = () => ({ '@type': 'WebSite', '@id': base() + '/#sitio', url: base() + '/', name: 'TI Magallanes', inLanguage: 'es-CL', publisher: { '@id': ORG() } });
export const faqPage = (faq: Faq[]) => ({ '@type': 'FAQPage', mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) });
export const migas = (items: { name: string; path: string }[]) => ({ '@type': 'BreadcrumbList', itemListElement: [{ name: 'Inicio', path: '/' }, ...items].map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: abs(it.path) })) });
export const articulo = (p: { title: string; description: string; path: string; publishedAt: Date; updatedAt?: Date; keywords: string[] }) => ({
  '@type': 'BlogPosting', headline: p.title, description: p.description, url: abs(p.path), mainEntityOfPage: abs(p.path), image: abs('/icon-512.png'),
  datePublished: p.publishedAt.toISOString(), dateModified: (p.updatedAt ?? p.publishedAt).toISOString(), inLanguage: 'es-CL', keywords: p.keywords.join(', '),
  author: { '@id': ORG() }, publisher: { '@id': ORG() },
});
export const grafo = (...n: object[]) => JSON.stringify({ '@context': 'https://schema.org', '@graph': [organizacion(), sitioWeb(), ...n] });
