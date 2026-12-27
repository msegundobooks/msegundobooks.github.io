import type { Libro } from './tipos';
export const libros: Libro[] = [
  {
    id: 'aventuras', coleccion: 'aventuras',
    slug: { es: 'grandes-aventuras', en: 'dragon-coloring-book-for-kids' },
    titulo: { es: '¡Pequeños dragones, grandes aventuras!', en: 'Dragon Coloring Book for Kids' }, idiomaTitulo: { es: 'es', en: 'en' },
    subtitulo: { es: '50 escenas con Barnaby, Bruno y Bella', en: '50 Cute Adventures with Barnaby, Bruno & Bella' },
    resumen: { es: 'Castillos, bosques, globos y tesoros. El primer libro de los tres amigos, con dibujos grandes y fáciles de colorear.',
      en: 'Castles, forests, balloon rides, and buried treasure. The first book starring our three friends, with big pictures that are easy to color.' },
    descripcion: {
      es: ['Barnaby, Bruno y Bella salen del castillo con un mapa y muchas ganas. Cruzan puentes, montan en globo, reman en barca y encuentran un cofre que nadie esperaba.', 'Cada página es una escena distinta para colorear. Y en todas se esconde Chispa, así que al terminar siempre queda algo por buscar.'],
      en: ['Barnaby, Bruno, and Bella leave the castle with a map and big plans. They cross bridges, ride in a hot-air balloon, row a boat, and find a treasure chest no one saw coming.', 'Every page is a new scene to color. Chispa is hiding in all of them, so there is always something left to find.'] },
    ventajas: {
      es: ['50 dibujos, todos distintos', 'Personajes grandes y líneas gruesas', 'Página en blanco detrás de cada dibujo', 'Chispa, escondido en todas las escenas'],
      en: ['50 pictures, no repeats', 'Big characters with bold outlines', 'A blank page behind every picture', 'Chispa hiding in every scene'] },
    edad: { es: 'De 3 a 6 años', en: 'Ages 3–6' }, dibujos: 50, paginas: 106, medidas: { es: '21,59 × 21,59 cm', en: '8.5 × 8.5 in' },
    galeria: [
      { imagen: 'interior/av-castillo', alt: { es: 'Los tres dragones delante del castillo y Chispa asomado a la torre', en: 'The three dragons in front of the castle, with Chispa peeking out of the tower' } },
      { imagen: 'interior/av-mapa', alt: { es: 'Los tres dragones miran un mapa y Chispa asoma en una mochila', en: 'The three dragons study a map while Chispa peeks out of a backpack' } },
      { imagen: 'interior/av-globo', alt: { es: 'Un viaje en globo sobre las montañas', en: 'A balloon ride over the mountains' } },
    ],
    mosaico: ['interior/av-cometa', 'interior/av-tren', 'interior/av-telescopio', 'interior/av-casita'], mosaicoTitulo: { es: 'Y muchas aventuras más', en: 'And many more adventures' },
  },
  {
    id: 'oficios', coleccion: 'oficios',
    slug: { es: 'grandes-oficios', en: 'pequenos-dragones-grandes-oficios' },
    titulo: { es: '¡Pequeños dragones, grandes oficios!', en: '¡Pequeños dragones, grandes oficios!' }, idiomaTitulo: { es: 'es', en: 'es' },
    subtitulo: { es: '50 dibujos de profesiones con Barnaby, Bruno y Bella', en: '50 pictures about jobs with Barnaby, Bruno & Bella' },
    resumen: { es: '¿Qué quieres ser de mayor? Los dragones prueban diez oficios, de bomberos a astronautas.',
      en: 'What do you want to be when you grow up? The dragons try out ten jobs, from firefighters to astronauts.' },
    descripcion: {
      es: ['Barnaby, Bruno y Bella no se deciden, así que lo prueban todo. Apagan fuegos, curan animales, pilotan aviones, amasan pizzas y viajan al espacio.', 'Son diez oficios con cinco dibujos de cada uno, y Chispa se cuela en todos. Un buen libro para colorear y para hablar de lo que hace cada persona en su trabajo.'],
      en: ['Barnaby, Bruno, and Bella can’t make up their minds, so they try everything. They put out fires, care for animals, fly planes, make pizza, and travel to space.', 'There are ten jobs with five pictures each, and Chispa sneaks into all of them. The title and the few words inside are in Spanish; the pictures work in any language.'] },
    ventajas: {
      es: ['50 dibujos, cinco de cada oficio', 'Diez oficios para descubrir', 'Página en blanco detrás de cada dibujo', 'Chispa, escondido en todas las escenas'],
      en: ['50 pictures, five for each job', 'Ten jobs to discover', 'A blank page behind every picture', 'Chispa hiding in every scene'] },
    edad: { es: 'De 4 a 8 años', en: 'Ages 4–8' }, dibujos: 50, paginas: 106, medidas: { es: '21,59 × 21,59 cm', en: '8.5 × 8.5 in' },
    galeria: [
      { imagen: 'interior/of-astronautas', alt: { es: 'Astronautas explorando un planeta', en: 'Astronauts exploring a planet' } },
      { imagen: 'interior/of-pilotos', alt: { es: 'Los dragones en la cabina del avión', en: 'The dragons in the cockpit of a plane' } },
      { imagen: 'interior/of-orquesta', alt: { es: 'Músicos en un concierto, con Bella dirigiendo', en: 'Musicians in concert, with Bella conducting' } },
    ],
    mosaico: ['interior/of-agricultores', 'interior/of-cocineros', 'interior/of-veterinarios', 'interior/of-policias'], mosaicoTitulo: { es: 'Y muchos oficios más', en: 'And many more jobs' },
  },
];
