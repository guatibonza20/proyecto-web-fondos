// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Cuando tengas dominio propio, cámbialo aquí y también en public/robots.txt.
// Se usa para el mapa del sitio (sitemap), los enlaces canónicos y las vistas previas en redes.
export default defineConfig({
  site: 'https://www.elpanelero.com.co',
  integrations: [sitemap()],
});
