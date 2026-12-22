// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Se publica en Vercel, servido desde la raíz.
// Cambia `site` por el dominio final cuando lo tengas (lo usan la URL canónica y el sitemap).
export default defineConfig({
  site: 'https://bitacora-web.vercel.app',
  trailingSlash: 'ignore',
  integrations: [sitemap({ filter: (page) => !page.includes('404') })],
});
