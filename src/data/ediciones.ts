import type { Edicion } from './tipos';
// Solo ediciones publicadas. Sin precios: cambian en Amazon.
export const ediciones: Edicion[] = [
  { id: 'aventuras-es', libro: 'aventuras', idioma: 'es', titulo: '¡Pequeños dragones, grandes aventuras!', asin: 'B0HT8MSSPD', tienda: 'Amazon.es', url: 'https://www.amazon.es/dp/B0HT8MSSPD', portada: 'libros/aventuras-es.jpg', isbn: '9798143914667' },
  { id: 'aventuras-en', libro: 'aventuras', idioma: 'en', titulo: 'Dragon Coloring Book for Kids', asin: 'B0HT8JW8DW', tienda: 'Amazon.com', url: 'https://www.amazon.com/dp/B0HT8JW8DW', portada: 'libros/aventuras-en.jpg', isbn: '9798141342950' },
  { id: 'oficios-es', libro: 'oficios', idioma: 'es', titulo: '¡Pequeños dragones, grandes oficios!', asin: 'B0HXDTSRC6', tienda: 'Amazon.es', url: 'https://www.amazon.es/dp/B0HXDTSRC6', portada: 'libros/oficios-es.jpg' },
];
