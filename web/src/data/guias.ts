import { getCollection, type CollectionEntry } from 'astro:content';
export type Faq = { q: string; a: string };
export type Guia = CollectionEntry<'guias'>;
export const getGuias = async () => (await getCollection('guias', (g) => !g.data.draft)).sort((a, b) => b.data.publishedAt.valueOf() - a.data.publishedAt.valueOf());
export const fecha = (d: Date) => d.toLocaleDateString('es-CL', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
