import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');
const templatePath = path.join(distDir, 'index.html');

function findSsrEntry(dir) {
  const direct = path.join(dir, 'entry-server.js');
  if (fs.existsSync(direct)) return direct;
  const assetsDir = path.join(dir, 'assets');
  if (fs.existsSync(assetsDir)) {
    const match = fs.readdirSync(assetsDir).find((f) => /^entry-server.*\.js$/.test(f));
    if (match) return path.join(assetsDir, match);
  }
  throw new Error(`Could not locate entry-server bundle inside ${dir}`);
}

async function main() {
  let template = fs.readFileSync(templatePath, 'utf-8');
  // Inline the small compiled stylesheet to eliminate render-blocking CSS requests
  template = template.replace(
    /<link\s+rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/,
    (match, href) => {
      const cssFile = path.join(distDir, href.replace(/^\//, ''));
      if (fs.existsSync(cssFile)) {
        const css = fs.readFileSync(cssFile, 'utf-8');
        return `<style>${css}</style>`;
      }
      return match;
    },
  );
  const ssrEntryUrl = pathToFileURL(findSsrEntry(ssrDir)).href;
  const { renderRoute, getPrerenderRoutes, getSiteDomain } = await import(ssrEntryUrl);

  const routes = getPrerenderRoutes();
  const domain = getSiteDomain();
  const today = new Date().toISOString().split('T')[0];

  function buildPageHtml(appHtml, headHtml) {
    // Hoist React 19 SSR image preload links out of #root into <head>
    const preloadMatch = appHtml.match(/^((?:<link\b[^>]*rel="preload"[^>]*\/?>)+)/);
    let cleanedAppHtml = appHtml;
    let hoistedPreloads = '';
    if (preloadMatch) {
      cleanedAppHtml = appHtml.slice(preloadMatch[1].length);
      hoistedPreloads = preloadMatch[1].replace(
        /<link\b([^>]*href="[^"]*hero-infrastructure[^"]*"[^>]*)\/?>/g,
        (tag, attrs) =>
          attrs.includes('fetchpriority')
            ? tag
            : `<link${attrs.replace(/\s*\/$/, '')} fetchpriority="high" />`,
      );
    }
    const combinedHead = hoistedPreloads ? `${headHtml}\n    ${hoistedPreloads}` : headHtml;
    return template
      .replace('<!--app-head-->', combinedHead)
      .replace('<!--app-html-->', cleanedAppHtml);
  }

  for (const route of routes) {
    const { appHtml, headHtml } = renderRoute(route);
    const pageHtml = buildPageHtml(appHtml, headHtml);

    const outFile =
      route === '/'
        ? path.join(distDir, 'index.html')
        : path.join(distDir, route.replace(/^\/|\/$/g, ''), 'index.html');

    fs.mkdirSync(path.dirname(outFile), { recursive: true });
    fs.writeFileSync(outFile, pageHtml, 'utf-8');
  }

  // Generate 404.html for GitHub Pages and Cloudflare fallback
  const notFoundRendered = renderRoute('/not-found-404/');
  const notFoundHtml = buildPageHtml(notFoundRendered.appHtml, notFoundRendered.headHtml);
  fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf-8');

  // Generate sitemap.xml
  const sitemapEntries = routes
    .map((route) => {
      const loc = route === '/' ? `${domain}/` : `${domain}${route}`;
      const priority =
        route === '/'
          ? '1.0'
          : route.split('/').filter(Boolean).length === 1
            ? '0.9'
            : '0.8';
      return [
        '  <url>',
        `    <loc>${loc}</loc>`,
        `    <lastmod>${today}</lastmod>`,
        `    <priority>${priority}</priority>`,
        '  </url>',
      ].join('\n');
    })
    .join('\n');

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapEntries}\n</urlset>\n`;
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');

  // Clean temporary SSR build directory
  fs.rmSync(ssrDir, { recursive: true, force: true });

  console.log(`Pre-rendered ${routes.length} routes + 404.html + sitemap.xml cleanly.`);
}

main().catch((err) => {
  console.error('Pre-render failed:', err);
  process.exit(1);
});
