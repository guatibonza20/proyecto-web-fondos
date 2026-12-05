// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Publicado en GitHub Pages: https://guatibonza20.github.io/proyecto-web-fondos/
// Si luego usas un dominio propio (ej. www.elpanelero.com.co), cambia `site` por ese dominio,
// pon `base: '/'` y actualiza también public/robots.txt.
export default defineConfig({
  site: 'https://guatibonza20.github.io',
  base: '/proyecto-web-fondos',
  integrations: [sitemap()],
});
