import type { Idioma, Texto } from '../data/tipos';
import { libros } from '../data/libros';
export type Vista = 'inicio' | 'libros' | 'libro' | 'personajes' | 'autora' | 'contacto' | 'aviso' | 'privacidad' | 'cookies';
export const fijas: Record<Exclude<Vista, 'libro'>, Texto> = {
  inicio: { es: '', en: '' }, libros: { es: 'libros', en: 'books' }, personajes: { es: 'personajes', en: 'characters' },
  autora: { es: 'autora', en: 'about' }, contacto: { es: 'contacto', en: 'contact' },
  aviso: { es: 'aviso-legal', en: 'legal-notice' }, privacidad: { es: 'privacidad', en: 'privacy' }, cookies: { es: 'cookies', en: 'cookies' },
};
export const url = (v: Exclude<Vista, 'libro'>, l: Idioma) => `/${l}/` + (fijas[v][l] ? fijas[v][l] + '/' : '');
export const urlLibro = (id: string, l: Idioma) => url('libros', l) + libros.find(x => x.id === id)!.slug[l] + '/';
export const paginas: { vista: Vista; libro?: string; urls: Texto }[] = [
  ...(Object.keys(fijas) as Exclude<Vista, 'libro'>[]).map(v => ({ vista: v, urls: { es: url(v, 'es'), en: url(v, 'en') } })),
  ...libros.map(b => ({ vista: 'libro' as const, libro: b.id, urls: { es: urlLibro(b.id, 'es'), en: urlLibro(b.id, 'en') } })),
];
