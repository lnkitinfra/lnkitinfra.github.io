---
title: "How Google Finds and Indexes Websites (And Why New Sites Need Setup)"
description: "Understanding crawling, rendering, sitemaps, canonical URLs, and Google Search Console so your pages appear in search results reliably."
publishDate: "2026-12-03"
category: "Technical SEO"
readTime: "5 min read"
---

A common misconception is that deploying a website to a server or GitHub automatically places it on Google Search the same afternoon. In practice, discovery, rendering, and indexing are distinct stages.

## Stage 1: Crawling (`robots.txt` & Sitemaps)

Googlebot discovers pages either through links from existing websites or through an XML sitemap submitted in Google Search Console. Your `robots.txt` file must allow crawling and point cleanly to the sitemap index.

## Stage 2: HTML Parsing vs. JavaScript Rendering

Static HTML pages (such as Astro builds) give Googlebot all headings, body copy, canonical URLs, and JSON-LD structured data on the very first HTTP fetch—avoiding delays waiting for client-side JavaScript execution.

## Stage 3: Indexing & Canonical Selection

Google checks for duplicate pages, `noindex` accidents, `#` hash fragments (which search engines ignore in URLs), and canonical consistency before adding URLs to the searchable index.

## What Owners Should Do After Launch

Verify your domain in **Google Search Console**, submit your `sitemap-index.xml`, test key pages in **URL Inspection**, connect Google Business Profile (for local searches), and add genuine links from your official social profiles.
