export type Idioma = 'es' | 'en';
export type Texto = Record<Idioma, string>;
export interface Coleccion { id: string; nombre: Texto; texto: Texto }
export interface Libro {
  id: string; coleccion: string;
  slug: Texto;
  /** Título que se muestra en cada idioma de la web. Si no hay edición traducida, el original. */
  titulo: Texto; idiomaTitulo: Record<Idioma, Idioma>;
  subtitulo: Texto; resumen: Texto; descripcion: Record<Idioma, string[]>; ventajas: Record<Idioma, string[]>;
  edad: Texto; dibujos: number; paginas: number; medidas: Texto;
  /** Los 3 dibujos de la muestra. Ruta sin extensión: en inglés se usa el archivo acabado en -en. */
  galeria: { imagen: string; alt: Texto }[];
  /** Miniaturas de 320 px que no se amplían. */
  mosaico: string[]; mosaicoTitulo: Texto;
}
export interface Edicion { id: string; libro: string; idioma: Idioma; titulo: string; asin: string; tienda: string; url: string; portada: string; isbn?: string }
export interface Muestra { id: string; libro: string; idioma: Idioma; pdf: string; previa: string; paginas: number; laminas: number }
export interface Personaje { id: string; nombre: string; retrato: string; linea: string; frase: Texto; texto: Texto; busca: Texto }
