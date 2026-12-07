# LNK IT INFRA — Cloudflare Pages, Custom Domain (`lnkitinfra.in`) & Google Search Console Setup Guide

## 1. Cloudflare Pages Build Settings
When connecting `https://github.com/lnkitinfra/lnkitinfra.github.io` in **Cloudflare Dashboard → Workers & Pages**:
- **Framework preset:** `Astro`
- **Build command:** `npm run build`
- **Build output directory:** `dist`
- **Root directory:** `/`

## 2. Custom Domain (`https://www.lnkitinfra.in`) & HTTPS
1. In Cloudflare Pages → **Custom domains**, add `www.lnkitinfra.in` and `lnkitinfra.in`.
2. In Cloudflare DNS / SSL settings:
   - Set **SSL/TLS encryption mode** to **Full (Strict)**.
   - Enable **Always Use HTTPS**.
   - Redirect apex `lnkitinfra.in/*` → `https://www.lnkitinfra.in/$1` (301 Permanent Redirect) so canonical URLs stay consistent.

## 3. Environment Variables (Google Search Console & Google Analytics 4)
In Cloudflare Pages → **Settings → Environment variables** (Production):
- `PUBLIC_GSC_VERIFICATION`: Paste the content token from Google Search Console HTML Tag verification (optional if using DNS TXT verification on Cloudflare).
- `PUBLIC_GA4_ID`: Paste your `G-XXXXXXXXXX` Measurement ID from Google Analytics 4.
  - Once set, GA4 automatically loads on every page and fires custom events for `whatsapp_click` and `enquiry_submit`.

## 4. Google Search Console Verification & Monitoring
1. Open `https://search.google.com/search-console` and add domain `lnkitinfra.in` (Domain verification via Cloudflare DNS TXT is recommended; alternatively use `PUBLIC_GSC_VERIFICATION` meta tag).
2. Submit sitemap URL:
   - `https://www.lnkitinfra.in/sitemap-index.xml`
3. Use **URL Inspection → Test Live URL → Request Indexing** for primary pages (`/`, `/website-development/`, `/portfolio/`, `/contact/`).
4. Monitor **Indexing → Pages**, **Enhancements / Rich Results**, and **Core Web Vitals** weekly.

## 5. GitHub Actions Deployment (If Also Using GitHub Pages)
Check `.github/workflows/deploy.yml` before pushing so GitHub Actions builds cleanly with `npm ci && npm run build` and uploads `./dist`.
