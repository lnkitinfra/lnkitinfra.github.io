export interface ServicePageData {
  slug: string;
  navTitle: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  summary: string;
  whoNeedsIt: string[];
  includes: string[];
  benefits: string[];
  process: { step: string; detail: string }[];
  faqs: { q: string; a: string }[];
}

export const SERVICE_PAGES: Record<string, ServicePageData> = {
  'business-website-design': {
    slug: '/business-website-design/',
    navTitle: 'Business Website Design',
    seoTitle: 'Business Website Design in Pune | LNK IT INFRA',
    seoDescription:
      'Professional business website design in Pune for manufacturers, service providers, and SMBs. Clean mobile-responsive UI, SEO-ready HTML, and direct enquiry flows.',
    h1: 'Business Website Design in Pune',
    summary:
      'Structured multi-page websites built for industrial manufacturers, engineering firms, and service businesses that need credibility and consistent enquiries.',
    whoNeedsIt: [
      'Manufacturing units and industrial suppliers showcasing technical product catalogs',
      'Service companies upgrading from social-only profiles to a trusted corporate domain',
      'B2B teams preparing capability decks and company profiles for procurement buyers',
    ],
    includes: [
      'Company overview, leadership/capabilities, service detail, and contact pages',
      'Mobile-first responsive layout tailored for procurement and mobile visitors',
      'Direct enquiry forms, click-to-call buttons, and WhatsApp lead routing',
      'Semantic HTML structure with XML sitemap, robots.txt, and Search Console readiness',
    ],
    benefits: [
      'Presents authentic capabilities and infrastructure clearly to corporate buyers',
      'Ensures Google can crawl and index every individual service page without JS lock-in',
      'Delivers fast initial page load on both desktop office connections and mobile networks',
    ],
    process: [
      { step: '01 Scope & Sitemap', detail: 'Outline core products, target buyer questions, and clean URL structure.' },
      { step: '02 Design & Copy', detail: 'Draft authentic, technical B2B descriptions and structured UI wireframes.' },
      { step: '03 Static Build & SEO', detail: 'Compile static HTML pages with canonical metadata and Schema.org markup.' },
      { step: '04 Launch & Indexing', detail: 'Deploy on Cloudflare Pages with SSL, GA4 events, and Search Console verification.' },
    ],
    faqs: [
      {
        q: 'How many pages are included in a typical business website?',
        a: 'Most B2B company websites include 5 to 10 core pages covering Home, About, primary Services or Product categories, Project Examples, Blog insights, and Contact.',
      },
      {
        q: 'Will my business website work properly on smartphones?',
        a: 'Yes. Every layout is built responsive-first and checked across narrow mobile, tablet, and desktop viewports.',
      },
    ],
  },
  'custom-website-development': {
    slug: '/custom-website-development/',
    navTitle: 'Custom Website Development',
    seoTitle: 'Custom Website Development Company in Pune | LNK IT INFRA',
    seoDescription:
      'Custom website development in Pune using clean Astro, TypeScript, and static HTML architecture for speed, technical SEO, and maintainability.',
    h1: 'Custom Website Development in Pune',
    summary:
      'Tailored codebases engineered around your exact workflows, product tables, technical calculators, and search indexing goals—never bloated one-size themes.',
    whoNeedsIt: [
      'Businesses tired of slow WordPress themes, plugin conflicts, and heavy page builders',
      'Engineering and IT service firms needing interactive estimators, filters, or product matrices',
      'Brands requiring clean source ownership hosted directly via GitHub and Cloudflare Pages',
    ],
    includes: [
      'Custom semantic Astro / HTML5 / TypeScript frontend architecture',
      'Zero unnecessary third-party scripts and optimized WebP/AVIF media handling',
      'Modular content collections for case studies, service catalogs, and articles',
      'Full Git repository handover with clean documentation',
    ],
    benefits: [
      'Superior Core Web Vitals (LCP, INP, CLS) without bloated CMS overhead',
      'Stronger security surface when served statically with modern HTTP security headers',
      'Clean scalability as new services, portfolio projects, or articles are added',
    ],
    process: [
      { step: '01 Architecture Plan', detail: 'Define content schemas, URL routes, and interactive components.' },
      { step: '02 Component Engineering', detail: 'Build lightweight accessible components with clean CSS/Tailwind.' },
      { step: '03 Performance Audit', detail: 'Verify script budgets, image compression, and static HTML rendering.' },
      { step: '04 CI/CD Deployment', detail: 'Automate production builds from GitHub to Cloudflare Pages with HTTPS.' },
    ],
    faqs: [
      {
        q: 'Why build with Astro instead of heavy drag-and-drop themes?',
        a: 'Static Astro pages ship pure HTML to browsers and crawlers first, shipping JavaScript only where genuine interactivity is needed.',
      },
      {
        q: 'Can existing ERP, quotation, or WhatsApp tools integrate with a custom build?',
        a: 'Yes. Forms, WhatsApp deep-links, analytics events, and external API integrations can be wired directly cleanly.',
      },
    ],
  },
  'website-redesign': {
    slug: '/website-redesign/',
    navTitle: 'Website Redesign',
    seoTitle: 'Website Redesign Services in Pune | LNK IT INFRA',
    seoDescription:
      'Modernize outdated, slow, or non-responsive business websites in Pune while preserving existing domain trust and clean URL redirects.',
    h1: 'Website Redesign Services in Pune',
    summary:
      'Upgrade aging, hard-to-read, or mobile-broken websites into fast, structured digital storefronts without losing hard-earned search equity.',
    whoNeedsIt: [
      'Companies whose current website looks outdated on modern widescreen or mobile devices',
      'Sites suffering from empty JavaScript shells, hash routes (#/), or missing SEO metadata',
      'Growing teams adding new divisions, manufacturing lines, or service locations',
    ],
    includes: [
      'Audit of existing pages, broken links, metadata gaps, and mobile layout flaws',
      'Fresh visual hierarchy, readable typography, and authentic project presentation',
      'URL mapping and clean redirects so old indexed pages transition smoothly',
      'Search Console post-launch verification and sitemap resubmission',
    ],
    benefits: [
      'Immediate trust lift for prospective customers comparing suppliers online',
      'Eliminates mobile pinch-zoom issues and broken navigation',
      'Cleaner technical foundation ready for ongoing organic search visibility',
    ],
    process: [
      { step: '01 Current Site Audit', detail: 'Benchmark existing URLs, mobile layout bugs, and speed bottlenecks.' },
      { step: '02 Redirect & Structure Map', detail: 'Protect existing backlinks and consolidate duplicate pages.' },
      { step: '03 Visual & Content Refresh', detail: 'Rebuild templates with modern UX and concise technical copy.' },
      { step: '04 Safe Cutover', detail: 'Deploy updated build, check 404 logs, and submit fresh sitemap.' },
    ],
    faqs: [
      {
        q: 'Will redesigning my website hurt existing Google rankings?',
        a: 'When URLs, canonical tags, titles, and redirects are mapped properly before launch, redesigns improve crawlability and usability without unnecessary ranking loss.',
      },
    ],
  },
  'landing-page-development': {
    slug: '/landing-page-development/',
    navTitle: 'Landing Page Development',
    seoTitle: 'Landing Page Development in Pune | LNK IT INFRA',
    seoDescription:
      'Focused, fast-loading B2B landing pages in Pune engineered for Google Ads, service campaigns, and WhatsApp/form lead capture.',
    h1: 'Landing Page Development in Pune',
    summary:
      'High-clarity single-service pages focused on one offer, clear buyer proof, fast mobile rendering, and frictionless enquiry submission.',
    whoNeedsIt: [
      'Local Pune service businesses running Google Search or local map campaigns',
      'Manufacturers launching a specialized product line or seasonal service package',
      'B2B firms needing measurable form & WhatsApp conversion tracking via GA4',
    ],
    includes: [
      'Focused above-the-fold headline, trust checklist, and immediate enquiry form',
      'GA4 conversion event setup for form submissions and WhatsApp link clicks',
      'Clean responsive pricing/specification tables without horizontal scrolling',
      'Fast asset delivery optimized for mobile data users',
    ],
    benefits: [
      'Higher message match between customer search queries and landing page content',
      'Faster load time reduces visitor drop-off on mobile clicks',
      'Clear tracking of genuine enquiries rather than unmeasured clicks',
    ],
    process: [
      { step: '01 Offer Clarity', detail: 'Align headline, FAQs, and CTA around one specific buyer intent.' },
      { step: '02 Focused Layout', detail: 'Remove distracting menus and highlight tangible service proof.' },
      { step: '03 Form & Tracking', detail: 'Connect reliable email/WhatsApp submission and GA4 event hooks.' },
      { step: '04 Speed QA', detail: 'Test mobile responsiveness and form validation end-to-end.' },
    ],
    faqs: [
      {
        q: 'Can you connect landing page enquiries directly to WhatsApp and email?',
        a: 'Yes, we configure structured WhatsApp enquiry messages alongside email notifications and GA4 click events.',
      },
    ],
  },
};
