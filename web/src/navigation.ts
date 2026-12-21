import { getPermalink, getAsset } from './utils/permalinks';

export const headerData = {
  links: [
    { text: 'Inicio', href: getPermalink('/') },
    { text: 'Servicios TI', href: getPermalink('/mollytech') },
    { text: 'Tienda', href: getPermalink('/tienda') },
    { text: 'Blog', href: getPermalink('/blog') },
  ],
  actions: [{ text: 'Contacto', href: getPermalink('/contacto'), variant: 'primary' }],
};

export const footerData = {
  links: [
    {
      title: 'Servicios',
      links: [
        { text: 'Soporte Remoto y Presencial', href: getPermalink('/mollytech#servicios') },
        { text: 'Mantenimiento Preventivo', href: getPermalink('/mollytech#servicios') },
        { text: 'Reparación de Equipos', href: getPermalink('/mollytech#servicios') },
        { text: 'Planes Mensuales', href: getPermalink('/mollytech#precios') },
      ],
    },
    {
      title: 'Empresa',
      links: [
        { text: 'Nuestro Proceso', href: getPermalink('/mollytech#proceso') },
        { text: 'Blog', href: getPermalink('/blog') },
        { text: 'Contacto', href: getPermalink('/contacto') },
      ],
    },
  ],
  secondaryLinks: [
    { text: 'Términos y Condiciones', href: getPermalink('/terms') },
    { text: 'Política de Privacidad', href: getPermalink('/privacy') },
  ],
  socialLinks: [
    { ariaLabel: 'WhatsApp', icon: 'tabler:brand-whatsapp', href: '#' },
    { ariaLabel: 'Instagram', icon: 'tabler:brand-instagram', href: '#' },
    { ariaLabel: 'Facebook', icon: 'tabler:brand-facebook', href: '#' },
  ],
  footNote: `
    Hecho en <a class="text-secondary">Punta Arenas</a> por <a class="text-secondary underline" href="https://mollyinc.cl/"> Molly Inc</a> · Todos los derechos reservados.
  `,
};