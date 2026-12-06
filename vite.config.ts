import fs from 'node:fs';
import path from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';
import { ROUTE_SEO, SITEMAP_PATHS, SITE_ORIGIN, routeToUrl } from './src/seo/routes.ts';

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function staticSeoRoutesPlugin(): Plugin {
  return {
    name: 'static-seo-routes',
    closeBundle() {
      const distDir = path.resolve(import.meta.dirname, 'dist');
      const indexPath = path.join(distDir, 'index.html');
      if (!fs.existsSync(indexPath)) return;

      const baseHtml = fs.readFileSync(indexPath, 'utf8');

      // Ensure 404 fallback also loads SPA cleanly on static hosts
      fs.writeFileSync(path.join(distDir, '404.html'), baseHtml, 'utf8');

      for (const routeKey of SITEMAP_PATHS) {
        if (routeKey === 'home') continue;
        const seo = ROUTE_SEO[routeKey];
        if (!seo) continue;

        const cleanUrl = `${SITE_ORIGIN}${routeToUrl(routeKey)}`;
        let pageHtml = baseHtml
          .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(seo.title)}</title>`)
          .replace(
            /<meta name="description" content="[^"]*"\s*\/>/,
            `<meta name="description" content="${escapeHtml(seo.desc)}" />`
          )
          .replace(
            /<link rel="canonical" href="[^"]*"\s*\/>/,
            `<link rel="canonical" href="${cleanUrl}" />`
          )
          .replace(
            /<meta property="og:url" content="[^"]*"\s*\/>/,
            `<meta property="og:url" content="${cleanUrl}" />`
          )
          .replace(
            /<meta property="og:title" content="[^"]*"\s*\/>/,
            `<meta property="og:title" content="${escapeHtml(seo.title)}" />`
          )
          .replace(
            /<meta property="og:description" content="[^"]*"\s*\/>/,
            `<meta property="og:description" content="${escapeHtml(seo.desc)}" />`
          )
          .replace(
            /<meta name="twitter:url" content="[^"]*"\s*\/>/,
            `<meta name="twitter:url" content="${cleanUrl}" />`
          )
          .replace(/<h1>[\s\S]*?<\/h1>/, `<h1>${escapeHtml(seo.h1)}</h1>`);

        const outDir = path.join(distDir, ...routeKey.split('/'));
        fs.mkdirSync(outDir, { recursive: true });
        fs.writeFileSync(path.join(outDir, 'index.html'), pageHtml, 'utf8');
      }
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), staticSeoRoutesPlugin()],
});
