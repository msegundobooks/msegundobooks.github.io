import { defineConfig } from 'astro/config';
// Cambia "site" cuando haya dominio propio: canonical, hreflang, sitemap y redes salen de aquí.
export default defineConfig({
  site: 'https://msegundobooks.github.io',
  trailingSlash: 'always',
  build: { assets: 'recursos', format: 'directory' },
});
