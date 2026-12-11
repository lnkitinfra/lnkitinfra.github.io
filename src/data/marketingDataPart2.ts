import { MarketingService } from './marketingTypes';

export const MARKETING_PART_2: MarketingService[] = [
  {
    slug: 'geo-optimization',
    path: '/digital-marketing/geo-optimization/',
    title: 'GEO – Generative Engine Optimization',
    shortTitle: 'GEO Optimization',
    seoTitle: 'GEO (Generative Engine Optimization) Services | LNK IT INFRA',
    metaDescription:
      'Generative Engine Optimization (GEO) structuring business information, service clarity, and verifiable entities for discovery in generative AI search experiences.',
    eyebrow: 'Generative Search Readiness',
    heroSummary:
      'Improve how your business information, service scope, and technical expertise are structured and presented for discovery in generative AI search experiences.',
    whatItIs: [
      'Generative Engine Optimization (GEO) is the practice of structuring website content, entity definitions, factual statements, and technical signals so generative AI search interfaces can accurately parse and summarize what your business offers.',
      'Unlike traditional keyword matching alone, generative answer engines synthesize direct explanations from clear, unambiguous, well-structured sources that demonstrate real subject clarity and consistent company identity.',
    ],
    whyBusinessesNeedIt: [
      'More decision-makers now ask conversational AI search interfaces to compare service approaches, shortlist technical providers, or explain implementation requirements before visiting company websites.',
      'If your website relies on vague slogans, inconsistent service naming, or content trapped inside images and client-only scripts, generative systems struggle to represent your capabilities accurately.',
    ],
    processSteps: [
      {
        step: '01',
        title: 'Entity & Crawlability Audit',
        detail: 'Check whether core business facts, services, and contact details are visible cleanly in server-rendered/static HTML.',
      },
      {
        step: '02',
        title: 'Service Definition Restructuring',
        detail: 'Replace ambiguous marketing slogans with explicit plain-language service explanations, scopes, and use cases.',
      },
      {
        step: '03',
        title: 'Structured Data & Cross-Page Consistency',
        detail: 'Align Organization, Service, and FAQPage JSON-LD markup with visible page prose and external profiles.',
      },
      {
        step: '04',
        title: 'Factual Verification & Refresh',
        detail: 'Audit published pages periodically to eliminate outdated claims, orphan pages, or conflicting descriptions.',
      },
    ],
    activitiesIncluded: [
      {
        category: 'Content & Entity Structure',
        items: [
          'Clear question-and-answer framing around real buyer evaluation criteria',
          'Explicit definitions of technical services, deliverables, and boundaries',
          'Consistent brand name, phone, domain, and service taxonomy across all URLs',
          'Comparison guides grounded in factual architecture trade-offs',
        ],
      },
      {
        category: 'Technical Readiness',
        items: [
          'Crawlable static HTML delivery so critical copy is never hidden behind JS loaders',
          'Clean Schema.org JSON-LD reinforcing visible page relationships',
          'Clean semantic HTML landmarks (<main>, <article>, <nav>, logical headings)',
        ],
      },
    ],
    measurementMetrics: [
      { metric: 'Crawl & HTML Readability', purpose: 'Confirm full core service content renders cleanly in static HTML without client blocking.' },
      { metric: 'AI Referral & Branded Search Trends', purpose: 'Monitor referral traffic from AI search interfaces and direct brand search growth.' },
      { metric: 'Rich Result & Schema Validity', purpose: 'Maintain zero validation errors across structured data testing tools.' },
    ],
    transparencyNote:
      'GEO improves how accurately your business information is structured for generative search discovery. It does not guarantee AI search citations, recommendations, rankings, or fixed traffic increases.',
    relatedSlugs: ['ai-search-optimization', 'seo-management', 'content-marketing'],
    faqs: [
      {
        question: 'How is GEO different from traditional SEO?',
        answer:
          'Traditional SEO focuses heavily on technical crawlability, ranking pages for search queries, and click-through optimization. GEO builds on clean technical SEO by making entity facts, service boundaries, and direct answers unambiguous for generative AI summarization.',
      },
      {
        question: 'Can any agency guarantee our business will be cited by ChatGPT, Gemini, or Perplexity?',
        answer:
          'No. Generative models synthesize responses dynamically based on retrieval indexing, model updates, and user context. Any claim guaranteeing AI citations is misleading.',
      },
      {
        question: 'Does GEO work without clean underlying HTML and technical SEO?',
        answer:
          'No. If bots cannot crawl your pages reliably or important text is trapped inside images or JavaScript-only shells, generative discovery tools cannot index your services properly.',
      },
    ],
  },
  {
    slug: 'ai-search-optimization',
    path: '/digital-marketing/ai-search-optimization/',
    title: 'AIO – AI Search Optimization',
    shortTitle: 'AI Search Optimization',
    seoTitle: 'AIO (AI Optimization) & Structured Entity Readiness | LNK IT INFRA',
    metaDescription:
      'AI Optimization (AIO) improving website content structure, clarity, entity information, and technical accessibility for AI-powered discovery systems.',
    eyebrow: 'AI Optimization (AIO)',
    heroSummary:
      'Improve website content structure, factual clarity, entity consistency, and technical accessibility so AI-powered search systems understand your business accurately.',
    whatItIs: [
      'AI Optimization (AIO) focuses on technical accessibility, semantic structure, and factual entity clarity across your entire web presence so automated crawlers and AI-assisted discovery tools interpret your company accurately.',
      'It bridges web architecture, technical SEO, and structured documentation—ensuring every service page states clearly who the service is for, what problem it solves, how delivery works, and how to contact your business.',
    ],
    whyBusinessesNeedIt: [
      'Ambiguous websites confuse both human buyers and machine parsers. When company details, service scopes, and contact information differ across pages or rely on decorative graphics instead of semantic text, AI systems misclassify or skip your offerings.',
      'AIO establishes clean information architecture that serves human visitors, traditional search engines, and emerging AI discovery tools simultaneously.',
    ],
    processSteps: [
      {
        step: '01',
        title: 'Semantic & Structural Inspection',
        detail: 'Verify heading hierarchies, landmark tags, descriptive anchor links, and clean text extraction across routes.',
      },
      {
        step: '02',
        title: 'Entity & Schema Alignment',
        detail: 'Standardize Organization, WebSite, Service, BreadcrumbList, and FAQ data to match visible page facts strictly.',
      },
      {
        step: '03',
        title: 'Clarity & Terminology Refinement',
        detail: 'Rewrite vague paragraphs into concrete, scannable sections with direct definitions and verifiable service boundaries.',
      },
      {
        step: '04',
        title: 'Continuous Crawl & Index Hygiene',
        detail: 'Maintain clean robots directives, accurate XML sitemaps, zero broken links, and fast static HTML delivery.',
      },
    ],
    activitiesIncluded: [
      {
        category: 'Information Architecture',
        items: [
          'One clear H1 and logically nested H2/H3 outline per URL',
          'Dedicated URL per service instead of vague bundled summaries',
          'Descriptive internal link anchor text explaining destination topics',
          'Factual, verifiable company contact and service-scope statements',
        ],
      },
      {
        category: 'Technical Accessibility',
        items: [
          'Pre-rendered static HTML accessible without heavy JS execution',
          'Clean JSON-LD Schema graphs linking Website, Organization, and Services',
          'Accessible alt attributes and structured HTML tables/lists for specs',
        ],
      },
    ],
    measurementMetrics: [
      { metric: 'Structured Data Validation', purpose: 'Confirm clean Schema parsing across all primary service and overview routes.' },
      { metric: 'Indexation & Link Integrity', purpose: 'Ensure zero broken internal links, duplicate titles, or unintended noindex tags.' },
      { metric: 'Organic & AI-Assisted Referrals', purpose: 'Track qualified discovery traffic across Search Console and GA4 referrer channels.' },
    ],
    transparencyNote:
      'AIO prepares your technical and content foundation for accurate machine understanding; it never promises guaranteed AI recommendations, citations, or search positions.',
    relatedSlugs: ['geo-optimization', 'seo-management', 'analytics-reporting'],
    faqs: [
      {
        question: 'What is the practical difference between AIO and GEO?',
        answer:
          'They work closely together: AIO emphasizes technical accessibility, semantic HTML, entity consistency, and machine-readable structure across your site, while GEO focuses on framing helpful, citation-ready answers and topic depth for generative search surfaces.',
      },
      {
        question: 'Do we need a separate hidden file or special hacks for AI bots?',
        answer:
          'No hacks are needed. Clean robots.txt permissions, accurate XML sitemaps, fast static HTML, clear headings, and honest factual prose remain the strongest technical foundation.',
      },
      {
        question: 'Does AIO benefit regular human website visitors too?',
        answer:
          'Yes. Clear headings, concise definitions, scannable lists, and accurate FAQs directly make your website faster and easier for busy business owners to read.',
      },
    ],
  },
  {
    slug: 'email-marketing',
    path: '/digital-marketing/email-marketing/',
    title: 'Email Marketing Services',
    shortTitle: 'Email Marketing',
    seoTitle: 'B2B Email Marketing & Deliverability Setup | LNK IT INFRA',
    metaDescription:
      'Permission-based B2B email newsletters, onboarding sequences, list hygiene, and DNS authentication (SPF, DKIM, DMARC) for reliable inbox delivery.',
    eyebrow: 'Retention & Lifecycle Communication',
    heroSummary:
      'Permission-based newsletters, technical updates, and automated onboarding sequences backed by proper domain authentication and clean list management.',
    whatItIs: [
      'Email marketing allows businesses to keep existing customers, past enquiries, and newsletter subscribers informed about new capabilities, security advisories, maintenance windows, and helpful guides directly in their inbox.',
      'In B2B operations, reliable deliverability and respectful, concise messaging matter far more than high-frequency promotional blasts.',
    ],
    whyBusinessesNeedIt: [
      'Many companies lose repeat business simply because past clients forget the full range of IT, web, or software services they offer.',
      'At the same time, sending emails without proper SPF, DKIM, and DMARC domain records damages your main corporate domain reputation—causing even ordinary invoices and quotes to land in spam.',
    ],
    processSteps: [
      {
        step: '01',
        title: 'Domain Authentication & Reputation Setup',
        detail: 'Configure SPF, DKIM, DMARC, and clean dedicated sending subdomains where needed.',
      },
      {
        step: '02',
        title: 'Segmentation & Opt-In Hygiene',
        detail: 'Organize contacts by client status, interest area, and explicit communication consent.',
      },
      {
        step: '03',
        title: 'Template Design & Copywriting',
        detail: 'Create clean, fast-loading plain/HTML newsletters focused on practical business insights.',
      },
      {
        step: '04',
        title: 'Deliverability & Engagement Review',
        detail: 'Track bounce rates, unsubscribe trends, and tracked clicks back to relevant service pages.',
      },
    ],
    activitiesIncluded: [
      {
        category: 'Deliverability & Infrastructure',
        items: [
          'SPF, DKIM, and DMARC verification protecting primary corporate email',
          'Bounce suppression and inactive-contact list hygiene',
          'Compliant one-click unsubscribe and sender identification setup',
        ],
      },
      {
        category: 'Campaign Execution',
        items: [
          'Monthly technical digests, product notices, or seasonal checkup reminders',
          'Automated post-enquiry acknowledgement and resource follow-up flows',
          'Clean responsive layouts readable across Outlook, Gmail, and mobile apps',
        ],
      },
    ],
    measurementMetrics: [
      { metric: 'Delivery & Bounce Rate', purpose: 'Keep hard bounces minimal to protect domain sending reputation.' },
      { metric: 'Click-Through & Reply Rate', purpose: 'Measure genuine reader interest and direct email replies.' },
      { metric: 'Unsubscribe & Complaint Rate', purpose: 'Ensure frequency and relevance align with subscriber expectations.' },
    ],
    transparencyNote:
      'We build strictly permission-based communication systems and never recommend sending unsolicited bulk email to purchased contact lists.',
    relatedSlugs: ['content-marketing', 'website-automation', 'analytics-reporting'],
    faqs: [
      {
        question: 'Can sending marketing newsletters hurt our normal business email inbox placement?',
        answer:
          'Yes, if misconfigured. Using proper authentication records, clean opt-in lists, or a dedicated marketing subdomain protects your primary day-to-day email deliverability.',
      },
      {
        question: 'Should we buy third-party email lists to jumpstart B2B campaigns?',
        answer:
          'No. Purchased lists generate high bounce rates and spam complaints, quickly getting your domain blocklisted while delivering poor engagement.',
      },
      {
        question: 'How often should a B2B technology business email its clients?',
        answer:
          'Once a month or bi-weekly with genuinely useful updates, security notices, or practical articles typically works well without fatiguing busy readers.',
      },
    ],
  },
  {
    slug: 'ecommerce-marketing',
    path: '/digital-marketing/ecommerce-marketing/',
    title: 'E-commerce Marketing',
    shortTitle: 'E-commerce Marketing',
    seoTitle: 'E-commerce Marketing & Product Feed Optimization | LNK IT INFRA',
    metaDescription:
      'Structured product category SEO, Merchant Center feed hygiene, shopping campaign management, and checkout conversion clarity for online stores.',
    eyebrow: 'Online Catalog & Store Growth',
    heroSummary:
      'Technical catalog optimization, clean product feed management, Shopping campaign structure, and friction-free product page UX for online retail and B2B catalogs.',
    whatItIs: [
      'E-commerce marketing focuses on helping buyers find specific products in search engines and shopping surfaces, compare specifications effortlessly, and complete checkout or bulk enquiries cleanly.',
      'It bridges catalog architecture (categories, filters, product Schema, clean URLs) with structured product feeds and performance measurement.',
    ],
    whyBusinessesNeedIt: [
      'Online stores commonly suffer from duplicate filter URLs, thin manufacturer descriptions copied verbatim, disapproved Merchant Center feeds, or clunky mobile product pages.',
      'Fixing technical catalog hygiene and aligning Shopping campaigns around margin-positive SKUs improves efficiency across both organic search and paid acquisition.',
    ],
    processSteps: [
      {
        step: '01',
        title: 'Catalog & Facet Crawl Audit',
        detail: 'Prevent filter combinations from creating thousands of duplicate low-value URLs.',
      },
      {
        step: '02',
        title: 'Product Feed & Schema Optimization',
        detail: 'Enrich titles, attributes, availability signals, and product structured data cleanly.',
      },
      {
        step: '03',
        title: 'Shopping & Search Segmentation',
        detail: 'Structure campaigns by category priority and search intent rather than one catch-all bucket.',
      },
      {
        step: '04',
        title: 'Checkout & Cart Drop-off Review',
        detail: 'Analyze cart abandonment steps and mobile usability to remove avoidable purchase friction.',
      },
    ],
    activitiesIncluded: [
      {
        category: 'Catalog SEO & Feeds',
        items: [
          'Category hierarchy cleanup and canonical control for faceted filters',
          'Unique category copy and structured product specification tables',
          'Product feed title, GTIN/MPN, and category mapping alignment',
        ],
      },
      {
        category: 'Conversion & Paid Shopping',
        items: [
          'Google Shopping & Search campaign management segmented by product margin',
          'Enhanced e-commerce conversion tracking in GA4',
          'Mobile product-gallery and checkout form usability audits',
        ],
      },
    ],
    measurementMetrics: [
      { metric: 'Category & Product Organic Impressions', purpose: 'Track non-branded visibility across commercial SKU and category terms.' },
      { metric: 'Cart-to-Checkout Completion', purpose: 'Monitor drop-offs across shipping, payment, and enquiry steps.' },
      { metric: 'Campaign Return on Ad Spend', purpose: 'Evaluate ad spend efficiency across distinct product lines.' },
    ],
    transparencyNote:
      'Store performance relies on pricing competitiveness, stock accuracy, shipping clarity, and catalog quality alongside marketing execution.',
    relatedSlugs: ['google-ads', 'seo-management', 'website-design'],
    faqs: [
      {
        question: 'Why do faceted filters hurt e-commerce SEO if left unmanaged?',
        answer:
          'Uncontrolled color, size, and sort parameter combinations create massive duplicate URL sprawl that wastes crawl budget and splits ranking signals.',
      },
      {
        question: 'Can B2B product catalogue websites without online payments benefit from e-commerce marketing?',
        answer:
          'Yes. Request-for-quote (RFQ) catalogs use the exact same category architecture, spec tables, schema, and search optimization principles to drive qualified bulk enquiries.',
      },
      {
        question: 'Why do Google Shopping feeds get disapproved frequently?',
        answer:
          'Mismatches between landing page pricing/availability and feed attributes, missing shipping policies, or broken image URLs are common causes we audit systematically.',
      },
    ],
  },
  {
    slug: 'analytics-reporting',
    path: '/digital-marketing/analytics-reporting/',
    title: 'Analytics & Reporting Services',
    shortTitle: 'Analytics & Reporting',
    seoTitle: 'GA4 Analytics, Search Console & Conversion Tracking | LNK IT INFRA',
    metaDescription:
      'Accurate Google Analytics 4 setup, Google Search Console monitoring, UTM governance, and decision-ready marketing reporting without vanity metrics.',
    eyebrow: 'Measurement & Attribution',
    heroSummary:
      'Reliable GA4 event tracking, Google Search Console health monitoring, clean UTM standards, and straightforward reporting focused on real enquiries.',
    whatItIs: [
      'Analytics and reporting infrastructure transforms scattered website visits, ad clicks, and form interactions into trustworthy data that business owners can act on confidently.',
      'Without accurate event tracking, teams guess which channels produce real enquiries versus empty page views—leading to poor budget decisions.',
    ],
    whyBusinessesNeedIt: [
      'Default analytics installations record page views but miss key conversion actions like enquiry form completions, phone link clicks, WhatsApp starts, or service-specific scroll depth.',
      'Duplicate tracking scripts, unexcluded internal office traffic, and broken thank-you page goals further distort reporting.',
    ],
    processSteps: [
      {
        step: '01',
        title: 'Tracking & Tagging Audit',
        detail: 'Check existing GA4 properties, duplicate scripts, missing events, and Search Console verification.',
      },
      {
        step: '02',
        title: 'Conversion & Event Instrumentation',
        detail: 'Configure clean tracking for form submissions, tel:/WhatsApp clicks, and key page interactions.',
      },
      {
        step: '03',
        title: 'UTM Governance & Filtering',
        detail: 'Standardize campaign link tagging and exclude internal testing/office traffic where appropriate.',
      },
      {
        step: '04',
        title: 'Monthly Executive Summaries',
        detail: 'Deliver plain-English monthly summaries linking channel activity directly to enquiry trends.',
      },
    ],
    activitiesIncluded: [
      {
        category: 'Technical Implementation',
        items: [
          'GA4 property setup and Search Console domain verification',
          'Verified form submission, click-to-call, and WhatsApp event tracking',
          'XML sitemap submission, URL inspection, and Core Web Vitals tracking',
          'Standardized UTM naming conventions across email, social, and ads',
        ],
      },
      {
        category: 'Reporting Clarity',
        items: [
          'Focused dashboards tracking conversions and channel trends',
          'Monthly actionable observations—what changed, why, and what comes next',
          'Zero inflated vanity metrics masking flat lead trends',
        ],
      },
    ],
    measurementMetrics: [
      { metric: 'Event Firing Accuracy', purpose: 'Verify zero missed or double-counted form and CTA conversions.' },
      { metric: 'Channel-Attributed Enquiries', purpose: 'Compare organic search, paid ads, referral, and direct conversion paths.' },
      { metric: 'Indexing & CWV Health', purpose: 'Monitor Search Console crawl errors and Core Web Vitals thresholds.' },
    ],
    transparencyNote:
      'Respectful analytics implementation honors user privacy policies and never fabricates attribution numbers when cross-device journeys are incomplete.',
    relatedSlugs: ['seo-management', 'google-ads', 'website-automation'],
    faqs: [
      {
        question: 'Why do Google Ads clicks sometimes differ from GA4 sessions?',
        answer:
          'Ads counts every ad click immediately, whereas GA4 records a session only when the landing page loads and fires tracking—so fast bounces, ad blockers, or redirects cause small natural variances.',
      },
      {
        question: 'Can we track WhatsApp clicks and phone number taps accurately?',
        answer:
          'Yes. We attach clean event listeners to tel: and WhatsApp links so outbound click intent is recorded in GA4 alongside form submissions.',
      },
      {
        question: 'Do we keep ownership of our GA4 and Search Console properties?',
        answer:
          'Always. Your organization remains the primary owner/administrator of all analytics and Search Console accounts.',
      },
    ],
  },
  {
    slug: 'digital-pr',
    path: '/digital-marketing/digital-pr/',
    title: 'Digital PR Services',
    shortTitle: 'Digital PR',
    seoTitle: 'Ethical Digital PR & Brand Authority | LNK IT INFRA',
    metaDescription:
      'Credible digital PR through industry profiles, partner announcements, original insights, and authoritative online mentions without spam link schemes.',
    eyebrow: 'Reputation & Brand Mentions',
    heroSummary:
      'Earn legitimate brand mentions, industry directory authority, and editorial credibility through factual company updates and substantive expertise.',
    whatItIs: [
      'Digital PR focuses on strengthening how external websites, industry publications, partner ecosystems, and professional directories reference your organization.',
      'Rather than buying low-quality link packages, credible digital PR uses real milestones, technical commentary, partner listings, and original insights to earn natural brand mentions.',
    ],
    whyBusinessesNeedIt: [
      'When prospective enterprise clients research a new IT or service partner, they look beyond the vendor’s own website for consistent, credible third-party presence.',
      'Legitimate industry mentions also help search engines and AI systems corroborate your business identity and domain expertise.',
    ],
    processSteps: [
      {
        step: '01',
        title: 'Brand Footprint & Mention Audit',
        detail: 'Review existing external mentions, partner profiles, outdated press items, and industry directories.',
      },
      {
        step: '02',
        title: 'Story & Commentary Angles',
        detail: 'Identify genuine expertise angles, company milestones, or industry guidance worth sharing externally.',
      },
      {
        step: '03',
        title: 'Credible Outreach & Profile Alignment',
        detail: 'Submit accurate profiles to reputable B2B directories and pitch informative commentary to trade outlets.',
      },
      {
        step: '04',
        title: 'Referral & Brand Search Tracking',
        detail: 'Monitor referral visits, branded query volume, and profile accuracy over time.',
      },
    ],
    activitiesIncluded: [
      {
        category: 'Authority Building',
        items: [
          'Reputable trade and regional business directory alignment',
          'Structured press and company announcement drafting',
          'Guest technical insights and industry Q&A pitching',
          'Consistent brand boilerplate and executive bio standards',
        ],
      },
      {
        category: 'Risk Control',
        items: [
          'Strict avoidance of paid link farms, PBNs, or spam blog comments',
          'Unlinked mention tracking and brand consistency review',
        ],
      },
    ],
    measurementMetrics: [
      { metric: 'Quality Referral Visits', purpose: 'Measure readers arriving via external articles and industry profiles.' },
      { metric: 'Branded Search Growth', purpose: 'Track rising searches directly for your company name.' },
      { metric: 'Reputable Domain Mentions', purpose: 'Verify natural placements on relevant industry websites.' },
    ],
    transparencyNote:
      'We strictly avoid spam link networks or fake press releases—focusing exclusively on credible mentions aligned with search guidelines.',
    relatedSlugs: ['content-marketing', 'social-media-marketing', 'geo-optimization'],
    faqs: [
      {
        question: 'Why avoid bulk link-buying packages advertised online?',
        answer:
          'Bulk link schemes typically rely on low-quality networks that search engines ignore or penalize, wasting budget and risking long-term domain trust.',
      },
      {
        question: 'Can smaller B2B firms benefit from digital PR without big consumer news?',
        answer:
          'Yes. Practical technical commentary for industry publications, verified partner ecosystems, and clean B2B directory profiles build steady authority for niche businesses.',
      },
      {
        question: 'Does digital PR guarantee editorial publication?',
        answer:
          'Editorial publications decide independently what they publish. Good preparation, genuine technical insight, and clear framing maximize legitimate pickup without paid fabrication.',
      },
    ],
  },
  {
    slug: 'website-automation',
    path: '/digital-marketing/website-automation/',
    title: 'Website Automation & Integration',
    shortTitle: 'Website Automation',
    seoTitle: 'Website Form, CRM & Enquiry Automation | LNK IT INFRA',
    metaDescription:
      'Connect website forms, WhatsApp workflows, CRM pipelines, and automated notifications so every customer enquiry routes reliably without manual delay.',
    eyebrow: 'Marketing & Sales Operations',
    heroSummary:
      'Bridge the gap between your website and internal operations by automating enquiry capture, CRM logging, instant notifications, and follow-up routing.',
    whatItIs: [
      'Website automation connects visitor interactions—contact forms, support tickets, service quote requests, and scheduling actions—directly to your internal CRM, email routing, and team notifications.',
      'Instead of manual inbox forwarding or forgotten spreadsheet exports, every qualified website interaction triggers predictable, logged operational steps.',
    ],
    whyBusinessesNeedIt: [
      'Response speed often determines whether a prospective buyer stays engaged or moves to a competitor. Yet manual form handling frequently drops leads during busy hours or weekends.',
      'Connecting website forms cleanly to CRM pipelines also preserves UTM source data so sales teams see which marketing channel originated each enquiry.',
    ],
    processSteps: [
      {
        step: '01',
        title: 'Enquiry & Tool Audit',
        detail: 'Map existing website forms, CRM or spreadsheet destinations, email alerts, and routing ownership.',
      },
      {
        step: '02',
        title: 'Webhook & Validation Engineering',
        detail: 'Implement clean form validation, spam filtering, and reliable API/webhook delivery with fallback.',
      },
      {
        step: '03',
        title: 'CRM & Notification Routing',
        detail: 'Route enquiries by service category to specific team owners alongside automated confirmation responses.',
      },
      {
        step: '04',
        title: 'End-to-End Reliability Testing',
        detail: 'Test real submissions across devices, verify attribution fields, and configure error alerts.',
      },
    ],
    activitiesIncluded: [
      {
        category: 'Form & Pipeline Automation',
        items: [
          'Multi-route website form handling with clean validation and spam protection',
          'Automatic CRM lead creation preserving UTM campaign/source parameters',
          'Instant internal email/team alerts segmented by requested service',
          'WhatsApp pre-filled enquiry initiation for mobile-first visitors',
        ],
      },
      {
        category: 'Reliability Safeguards',
        items: [
          'Fallback error messaging and logging if external endpoints timeout',
          'Consistent field formatting preventing broken imports',
        ],
      },
    ],
    measurementMetrics: [
      { metric: 'Delivery Success Rate', purpose: 'Confirm every valid website submission reaches its target inbox/CRM.' },
      { metric: 'Time to First Response', purpose: 'Track how quickly sales or support acknowledges incoming web requests.' },
      { metric: 'Attribution Completeness', purpose: 'Verify source/medium context travels intact from click to CRM record.' },
    ],
    transparencyNote:
      'Automations are configured against your actual live tools and tested end-to-end—never mocked or simulated.',
    relatedSlugs: ['website-design', 'analytics-reporting', 'google-ads'],
    faqs: [
      {
        question: 'Can website enquiries go into both our email inbox and our CRM automatically?',
        answer:
          'Yes. Webhook or form-service pipelines can send structured email alerts immediately while logging a clean lead record inside your CRM or tracking sheet.',
      },
      {
        question: 'How do you stop spam bots from flooding automated CRM workflows?',
        answer:
          'We combine clean client/server validation, honeypot or challenge protection where needed, and payload sanitization so junk bot submissions stay out of your CRM.',
      },
      {
        question: 'What if an external CRM API is temporarily unavailable during a submission?',
        answer:
          'Well-designed pipelines include backup email delivery or retry queues plus honest user status feedback so genuine enquiries are never silently lost.',
      },
    ],
  },
];
