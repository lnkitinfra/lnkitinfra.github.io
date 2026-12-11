# LNK IT INFRA — Corporate Website

Official multi-page website for **LNK IT INFRA** built with React, TypeScript, Vite, React Router, Tailwind CSS, Lucide React, and static HTML pre-rendering per route.

- **Website:** https://www.lnkitinfra.in
- **Email:** enquiry@lnkitinfra.in
- **Phone / WhatsApp:** +91 7796852335

## Tech Stack

- **UI Framework:** React 19 + TypeScript
- **Routing:** React Router v7 (`BrowserRouter` client hydration + `StaticRouter` SSG pre-rendering)
- **Bundler:** Vite 6
- **Styling:** Tailwind CSS 3 + custom corporate palette (`#101B35`, `#1769E8`, `#12B8D5`, `#F4F7FB`)
- **Icons:** Lucide React
- **SEO & Pre-rendering:** Custom per-route SSG pipeline outputting static `index.html`, unique `<title>`, `<meta name="description">`, `<link rel="canonical">`, Open Graph tags, Schema.org JSON-LD (`Organization`, `WebSite`, `Service`, `BreadcrumbList`, `FAQPage`), `404.html`, and `sitemap.xml`

## Folder Structure

```text
src/
├── assets/images/        # Optimized WebP imagery
├── components/           # Header, Footer, Breadcrumbs, CTA, ServiceCard, FAQ, Forms, SEO
├── data/                 # Structured navigation, site config, solutions, marketing, products, support
├── layouts/              # MainLayout
├── pages/                # Home, About, Solutions, DigitalMarketing, BusinessSolutions, Products, ITSupport, WebsiteDevelopment, Contact, Privacy, NotFound
├── routes/               # AppRoutes + routeManifest
├── styles/               # global.css
├── utils/                # seo.ts schema & metadata builders
├── entry-server.tsx      # SSR/SSG pre-render entry
└── main.tsx              # Client mount / hydration entry
scripts/
└── prerender.mjs         # Generates static HTML for all 45 routes, 404.html, and sitemap.xml
```

## Installation & Local Development

```bash
# Install dependencies
npm install

# Start Vite development server
npm run dev
```

## Typechecking & Production Build

```bash
# Run TypeScript check without emitting files
npm run typecheck

# Full production build: typecheck + client bundle + SSR bundle + static HTML pre-rendering + sitemap.xml
npm run build

# Preview built static production site locally
npm run preview
```

## Deployment

- **GitHub Pages:** `.github/workflows/deploy.yml` runs `npm ci && npm run build` and publishes `./dist`.
- **Cloudflare Pages:** Set build command to `npm run build` and output directory to `dist`. `public/_headers` and `public/_redirects` are copied automatically into `dist/`.
- **Form Submission Endpoint:** Enquiry and IT Support forms submit via `https://formsubmit.co/ajax/enquiry@lnkitinfra.in` alongside a pre-filled WhatsApp fallback. (Note: FormSubmit requires a one-time email confirmation click sent to `enquiry@lnkitinfra.in` on the very first live submission.)
