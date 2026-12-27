// Se ejecuta al compilar: si un dato está mal, la web no se genera.
import { existsSync } from 'node:fs';
import { libros } from './libros'; import { ediciones } from './ediciones'; import { muestras } from './muestras'; import { colecciones } from './colecciones'; import { personajes } from './personajes';
const fallos: string[] = [];
const debe = (ok: unknown, m: string) => { if (!ok) fallos.push(m); };
const recurso = (r: string, de: string) => debe(existsSync('src/assets/' + r), `${de}: falta la imagen ${r}`);
for (const l of libros) {
  debe(colecciones.some(c => c.id === l.coleccion), `${l.id}: la colección ${l.coleccion} no existe`);
  debe(ediciones.some(e => e.libro === l.id), `${l.id}: no tiene ninguna edición`);
  [...l.galeria.map(g => g.imagen), ...l.mosaico].forEach(r => { recurso(r + '.jpg', l.id); recurso(r + '-en.jpg', l.id); });
}
for (const e of ediciones) {
  debe(libros.some(l => l.id === e.libro), `${e.id}: el libro ${e.libro} no existe`);
  debe(/^B0[A-Z0-9]{8}$/.test(e.asin), `${e.id}: ASIN no válido`);
  debe(e.url === `https://www.${e.tienda.toLowerCase()}/dp/${e.asin}`, `${e.id}: el enlace no coincide con la tienda y el ASIN`);
  recurso(e.portada, e.id);
}
for (const m of muestras) {
  debe(libros.some(l => l.id === m.libro), `${m.id}: el libro ${m.libro} no existe`);
  debe(existsSync('public' + m.pdf), `${m.id}: falta el PDF ${m.pdf}`); recurso(m.previa, m.id);
}
personajes.forEach(p => { recurso(p.retrato, p.id); recurso(p.linea, p.id); });
if (fallos.length) throw new Error('Datos incorrectos:\n- ' + fallos.join('\n- '));
