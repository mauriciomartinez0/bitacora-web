// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// GitHub Pages, sitio de proyecto: https://mauriciomartinez0.github.io/bitacora-web/
export default defineConfig({
  site: 'https://mauriciomartinez0.github.io',
  base: '/bitacora-web',
  trailingSlash: 'ignore',
  integrations: [sitemap({ filter: (page) => !page.includes('404') })],
});
