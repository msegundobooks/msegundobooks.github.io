# Web de M. Segundo

Astro + TypeScript. Web estática en español e inglés, publicada en GitHub Pages. Sin cookies ni formularios.

## 1. Publicar en GitHub Pages (la primera vez)
1. Descomprime `web-v2-codigo.zip`.
2. En GitHub, abre el repositorio `msegundobooks.github.io`. Entra en **Settings > Pages** y, en **Source**, elige **GitHub Actions**.
3. Vuelve a **Code**, pulsa **Add file > Upload files** y arrastra todo lo que hay dentro de la carpeta descomprimida (no la carpeta). Pulsa **Commit changes**.
4. Comprueba que en la lista aparece la carpeta `.github`. Si no se ha subido: **Add file > Create new file**, escribe como nombre `.github/workflows/publicar.yml`, pega el contenido de ese archivo y guarda.
5. En la pestaña **Actions** verás "Publicar en GitHub Pages". Con la marca verde, la web está en https://msegundobooks.com

**Para publicar cambios después:** sube el archivo modificado al mismo sitio. La web se vuelve a generar sola. Si algo está mal, Actions muestra una marca roja y sigue publicada la versión anterior.

## 2. Medición (GoatCounter)
El código `msegundo` ya está puesto en `src/data/medicion.ts`, así que empieza a medir en cuanto se publica la web. Panel: https://msegundo.goatcounter.com

**No la des por verificada** hasta ver llegar los eventos a tu panel (ver "Comprobar que funciona"). Hazlo justo después de publicar y antes de compartir la web en redes.

Para apagarla: en GitHub, **Settings > Secrets and variables > Actions > Variables**, crea `PUBLIC_GOATCOUNTER` con el valor `no` y pulsa **Run workflow** en **Actions**. La página de privacidad se ajusta sola.

### Qué se mide
| En el panel | Qué es |
|---|---|
| `/es/`, `/en/`, `/es/libros/grandes-aventuras/`... | Visitas a cada página |
| `click_amazon-aventuras-es`, `-aventuras-en`, `-oficios-es` | Clic hacia Amazon, por libro y edición |
| `download_sample-aventuras-es`, `-aventuras-en`, `-oficios-es` | Clic en la muestra (no confirma la descarga) |
| `select_edition-aventuras-es`, `-aventuras-en` | Cambio de edición |
| `view_gallery-aventuras`, `-oficios` | Dibujos ampliados |
| `click_social-instagram`, `-pinterest`, `-facebook`, `-tiktok` | Clic hacia una red |

Los clics repetidos de una misma visita se cuentan una vez. Un clic en Amazon no es una venta: las ventas se ven en KDP.

### Comprobar que funciona
1. Abre la web publicada en una ventana normal, sin bloqueador de anuncios.
2. Visita `/es/`, `/en/` y las fichas. Cambia de edición y pulsa una muestra, un botón de Amazon y una red.
3. Abre `https://msegundo.goatcounter.com`: deben aparecer las páginas y los eventos de la tabla. Puede tardar unos segundos.
4. Para dejar de contar tus visitas, abre una vez `https://msegundobooks.com/es/#toggle-goatcounter` en cada navegador tuyo. Es el único caso en que se guarda algo en el navegador, y solo en el tuyo.

### Saber de qué red llega cada visita
Pon estos enlaces en los perfiles y publicaciones, cambiando `instagram` por la red:
`https://msegundobooks.com/es/libros/grandes-aventuras/?utm_source=instagram&utm_campaign=perfil`

## 3. Dónde se cambia cada cosa
- **Libro nuevo:** `src/data/libros.ts`, `ediciones.ts` (ASIN y enlace) y `muestras.ts` (PDF). La ficha, el catálogo y el sitemap se crean solos.
- **Colecciones:** `src/data/colecciones.ts`. **Personajes:** `personajes.ts`. **Redes y correo:** `redes.ts`.
- **Lema y textos:** `src/i18n/es.ts` y `en.ts`. **Colores y letras:** `src/styles/global.css`.
- **Dibujos del interior:** 3 grandes, los mismos que el PDF, y 4 miniaturas por libro, en `src/assets/interior`. En inglés, el archivo acaba en `-en`.
- **Imágenes:** `src/assets`. **PDF:** `public/muestras/es` y `en`.
- **Dirección de la web:** `site` en `astro.config.mjs`.

`src/data/validar.ts` detiene la publicación si falta una imagen o un PDF, o si un enlace no coincide con su ASIN.

## 4. Reglas acordadas
- Orden de la ficha: presentación y compra, interior, muestra gratuita y cierre con compra.
- Los PDF solo se enlazan desde la ficha de su libro. En redes se enlaza la ficha.
- Sin precios ni valoraciones escritos a mano.
- Un libro sin edición en el idioma de la web lo dice con claridad y enlaza la edición que existe.

## 5. En local
    npm install
    npm run dev      # ver la web
    npm run build    # generar dist
