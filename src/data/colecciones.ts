import type { Coleccion } from './tipos';
// Para una colección nueva, añade otro bloque: el catálogo crea su apartado solo.
export const colecciones: Coleccion[] = [
  { id: 'aventuras', nombre: { es: 'Aventuras de dragones', en: 'Dragon Adventures' },
    texto: { es: 'Castillos, bosques y mapas del tesoro con Barnaby, Bruno y Bella.', en: 'Castles, forests, and treasure maps with Barnaby, Bruno, and Bella.' } },
  { id: 'oficios', nombre: { es: 'Pequeños oficios', en: 'Little Professions' },
    texto: { es: 'Para jugar a ser bombero, cocinera, piloto o lo que toque hoy.', en: 'For kids who want to be a firefighter, a chef, or a pilot, all in one day.' } },
];
