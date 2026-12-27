import { es } from './es'; import { en } from './en';
export const t = { es, en };
const todas = import.meta.glob<{ default: ImageMetadata }>('/src/assets/**/*.{jpg,png}', { eager: true });
/** Dibujo del interior con el rótulo en el idioma indicado. */
export const interior = (r: string, l: 'es' | 'en') => r + (l === 'en' ? '-en' : '') + '.jpg';
/** Imagen de src/assets por su ruta corta. */
export const img = (r: string) => { const m = todas['/src/assets/' + r]; if (!m) throw new Error('Falta la imagen ' + r); return m.default; };
