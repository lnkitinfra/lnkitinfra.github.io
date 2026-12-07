import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://www.lnkitinfra.in',
  trailingSlash: 'always',
  output: 'static',
  integrations: [
    tailwind(),
    sitemap({
      filter: (page) => !page.endsWith('/404/'),
    }),
  ],
  build: {
    inlineStylesheets: 'auto',
  },
});
