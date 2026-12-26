import type { Personaje } from './tipos';
export const personajes: Personaje[] = [
  { id: 'barnaby', nombre: 'Barnaby', retrato: 'personajes/barnaby.jpg', linea: 'personajes/barnaby-linea.png',
    frase: { es: 'Siempre el primero en decir «¡Vamos!».', en: 'Always the first to say “Let’s go!”' },
    texto: { es: 'Alegre, curioso y muy cariñoso. Cuando aparece un mapa, un puente o una cueva, él ya está dentro.', en: 'Cheerful, curious, and very affectionate. Show him a map, a bridge, or a cave, and he’s already on his way.' },
    busca: { es: 'Es el verde, con un solo cuerno.', en: 'He’s the green one with a single horn.' } },
  { id: 'bruno', nombre: 'Bruno', retrato: 'personajes/bruno.jpg', linea: 'personajes/bruno-linea.png',
    frase: { es: 'No hay rincón que no quiera explorar.', en: 'There isn’t a corner he won’t explore.' },
    texto: { es: 'Juguetón, travieso y algo impulsivo. Primero se lanza y luego pregunta.', en: 'Playful, mischievous, and a little impulsive. He jumps in first and asks questions later.' },
    busca: { es: 'Es el naranja, con dos cuernos.', en: 'He’s the orange one with two horns.' } },
  { id: 'bella', nombre: 'Bella', retrato: 'personajes/bella.jpg', linea: 'personajes/bella-linea.png',
    frase: { es: 'Siempre dispuesta a echar una mano.', en: 'Always ready to lend a hand.' },
    texto: { es: 'Dulce, imaginativa y segura de sí misma. Si algo se complica, a ella se le ocurre una idea.', en: 'Sweet, imaginative, and sure of herself. When things get tricky, she’s the one with an idea.' },
    busca: { es: 'Es la morada, con flequillo.', en: 'She’s the purple one with the little tuft of hair.' } },
  { id: 'chispa', nombre: 'Chispa', retrato: 'personajes/chispa.jpg', linea: 'personajes/chispa-linea.png',
    frase: { es: 'Recién salido del cascarón.', en: 'Fresh out of the egg.' },
    texto: { es: 'El más pequeño del grupo. No quiere perderse nada y se esconde en todos los dibujos, a ver quién lo encuentra.', en: 'The littlest of the group. Chispa hates to miss out and hides in every single picture, waiting to be found.' },
    busca: { es: 'Busca un huevo blanco con manchas azules.', en: 'Look for a white egg with blue spots.' } },
];
