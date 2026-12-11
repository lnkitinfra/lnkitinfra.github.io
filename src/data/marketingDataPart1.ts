import { MarketingService } from './marketingTypes';

export const MARKETING_PART_1: MarketingService[] = [
  {
    slug: 'seo-management',
    path: '/digital-marketing/seo-management/',
    title: 'SEO Management Services',
    shortTitle: 'SEO Management',
    seoTitle: 'Technical & On-Page SEO Management | LNK IT INFRA',
    metaDescription:
      'Structured SEO management covering crawlability, Core Web Vitals, site architecture, search-intent content, and Google Search Console hygiene.',
    eyebrow: 'Search Engine Optimization',
    heroSummary:
      'Methodical technical SEO, clean site architecture, and helpful search-focused content designed to make your business discoverable and easy for search engines to index.',
    whatItIs: [
      'Search Engine Optimization (SEO) management is the ongoing process of aligning your website’s technical structure, page hierarchy, internal linking, and written content with how search engines crawl, understand, and index web pages.',
      'Rather than chasing short-term tricks or keyword stuffing, effective SEO focuses on crawlable HTML, logical URL structures, clear page intent, fast page performance, and well-researched service pages that answer real buyer questions.',
    ],
    whyBusinessesNeedIt: [
      'Even a visually polished corporate website remains invisible in search results if pages compete for the same topic, lack clear headings and canonical tags, load slowly on mobile networks, or bury key service details inside unindexed scripts.',
      'Structured SEO builds durable organic visibility over time so prospects researching your products or services find accurate, authoritative pages directly from search engines.',
    ],
    processSteps: [
      {
        step: '01',
        title: 'Technical Crawl & Indexation Audit',
        detail: 'Inspect robots.txt, XML sitemaps, canonical tags, HTTP status codes, redirect chains, and Core Web Vitals.',
      },
      {
        step: '02',
        title: 'Keyword & Architecture Mapping',
        detail: 'Assign distinct commercial and informational search intents to dedicated URLs to prevent internal cannibalization.',
      },
      {
        step: '03',
        title: 'On-Page & Schema Implementation',
        detail: 'Refine page titles, meta descriptions, heading hierarchy, internal anchors, and valid Schema.org markup.',
      },
      {
        step: '04',
        title: 'Search Console Review & Iteration',
        detail: 'Monitor query impressions, click-through behavior, and index coverage monthly to guide ongoing page updates.',
      },
    ],
    activitiesIncluded: [
      {
        category: 'Technical SEO',
        items: [
          'Crawl error resolution and clean 301 redirect mapping',
          'Canonical URL normalization and duplicate content cleanup',
          'XML sitemap maintenance and Google Search Console inspection',
          'Mobile usability and Core Web Vitals performance tuning',
        ],
      },
      {
        category: 'On-Page & Architecture',
        items: [
          'Unique page titles, meta descriptions, and single-H1 structure',
          'Logical service page hierarchy and contextual internal linking',
          'Image optimization, descriptive filenames, and factual alt attributes',
          'Organization, Service, FAQ, and BreadcrumbList JSON-LD markup',
        ],
      },
    ],
    measurementMetrics: [
      { metric: 'Indexed Page Coverage', purpose: 'Confirm important service pages are indexed cleanly without soft-404s or exclusions.' },
      { metric: 'Non-Branded Impressions & Clicks', purpose: 'Track visibility for genuine commercial service queries in Google Search Console.' },
      { metric: 'Organic Enquiry Actions', purpose: 'Measure form submissions, click-to-call events, and WhatsApp enquiries from organic sessions.' },
      { metric: 'Core Web Vitals & Mobile Speed', purpose: 'Monitor LCP, CLS, and INP stability across mobile and desktop visitors.' },
    ],
    transparencyNote:
      'Search algorithms evaluate competition, domain history, and content utility continuously—no reputable technical team can guarantee specific ranking positions or fixed traffic volumes.',
    relatedSlugs: ['local-seo', 'content-marketing', 'geo-optimization'],
    faqs: [
      {
        question: 'How soon do technical SEO improvements reflect in Google Search Console?',
        answer:
          'Technical fixes such as resolving canonicals, broken links, or sitemaps typically appear in Search Console crawl reports within days to a few weeks, while sustained organic ranking growth builds gradually over several months.',
      },
      {
        question: 'Do you modify our website codebase directly or send audit documents?',
        answer:
          'Depending on your setup, we either implement approved technical changes directly inside your web repository/CMS or provide developer-ready specifications.',
      },
      {
        question: 'Why does SEO require separate pages for distinct services?',
        answer:
          'Grouping ten unrelated services onto one generic page dilutes topical relevance. Dedicated pages allow clear titles, focused headings, specific FAQs, and precise internal linking.',
      },
    ],
  },
  {
    slug: 'google-ads',
    path: '/digital-marketing/google-ads/',
    title: 'Google Ads & PPC Management',
    shortTitle: 'Google Ads & PPC',
    seoTitle: 'Google Ads & Search PPC Campaign Management | LNK IT INFRA',
    metaDescription:
      'Disciplined Google Search and PPC campaign management with tight keyword matching, negative keyword filtering, conversion tracking, and landing page alignment.',
    eyebrow: 'Paid Search Advertising',
    heroSummary:
      'Intent-driven Google Search campaigns structured around strict keyword filtering, clear ad copy, reliable conversion tracking, and dedicated landing pages.',
    whatItIs: [
      'Google Ads and Pay-Per-Click (PPC) management connects your services directly with users actively searching for immediate vendors or solutions—without waiting months for organic indexing.',
      'Effective PPC is less about spending more and more about eliminating wasted ad spend through tight ad group structure, active negative keyword lists, accurate conversion measurement, and landing pages that answer the searcher’s query directly.',
    ],
    whyBusinessesNeedIt: [
      'Default automated campaign settings often match business budgets to broad, irrelevant searches—such as job seekers, DIY tutorials, or unrelated consumer queries—burning ad spend without producing qualified enquiries.',
      'Well-governed PPC gives B2B and service organizations immediate search visibility while collecting real keyword conversion data that also informs long-term SEO.',
    ],
    processSteps: [
      {
        step: '01',
        title: 'Commercial Intent & Budget Planning',
        detail: 'Identify high-intent service keywords, target geography, and realistic cost-per-click economics.',
      },
      {
        step: '02',
        title: 'Granular Campaign & Negative Lists',
        detail: 'Separate campaigns by service line with exact/phrase match discipline and preemptive negative keywords.',
      },
      {
        step: '03',
        title: 'Conversion Tracking & Landing Alignment',
        detail: 'Verify form submission, call, and WhatsApp click tracking before launching traffic to focused landing pages.',
      },
      {
        step: '04',
        title: 'Weekly Search-Term Pruning',
        detail: 'Review actual search terms matched, pause underperforming segments, and refine ad headlines and extensions.',
      },
    ],
    activitiesIncluded: [
      {
        category: 'Campaign Engineering',
        items: [
          'Search campaign structuring grouped tightly by commercial service intent',
          'Exact and phrase keyword management with continuous negative keyword expansion',
          'Responsive Search Ad variations aligned directly to landing page headlines',
          'Sitelink, callout, and structured call asset configuration',
        ],
      },
      {
        category: 'Tracking & Optimization',
        items: [
          'GA4 and Google Ads conversion event integration for forms and phone actions',
          'Geographic radius and business-hours ad scheduling controls',
          'Landing page clarity audits to reduce bounce rates and improve Quality Score',
          'Transparent monthly spend, CPC, and enquiry-cost summaries',
        ],
      },
    ],
    measurementMetrics: [
      { metric: 'Qualified Enquiry Rate', purpose: 'Compare real business enquiries generated rather than raw ad clicks alone.' },
      { metric: 'Cost Per Conversion', purpose: 'Track actual ad spend divided by verified form, call, or WhatsApp conversions.' },
      { metric: 'Search Term Relevance', purpose: 'Audit the percentage of impressions triggered by genuine buyer queries.' },
      { metric: 'Impression Share & Quality Score', purpose: 'Evaluate ad relevance and landing page alignment within auction limits.' },
    ],
    transparencyNote:
      'Paid campaign outcomes depend on ad budget, market competition, landing page clarity, and sales response speed. Ad spend goes directly to your Google Ads billing account.',
    relatedSlugs: ['website-design', 'analytics-reporting', 'seo-management'],
    faqs: [
      {
        question: 'Do we retain full ownership and billing control over our Google Ads account?',
        answer:
          'Yes. Your Google Ads account belongs to your business, and billing goes directly to Google from your payment method with full spend transparency.',
      },
      {
        question: 'Can we run Google Ads directly to our homepage?',
        answer:
          'Sending paid search clicks to a generic homepage usually reduces relevance and increases cost per enquiry. Sending traffic to the matching service page or a dedicated landing page keeps message and conversion clear.',
      },
      {
        question: 'How do you prevent clicks from irrelevant searches?',
        answer:
          'We combine disciplined phrase/exact match targeting, geographic exclusion settings, and regular search-term audits to block non-buyer keywords quickly.',
      },
    ],
  },
  {
    slug: 'social-media-marketing',
    path: '/digital-marketing/social-media-marketing/',
    title: 'Social Media Marketing',
    shortTitle: 'Social Media Marketing',
    seoTitle: 'Corporate Social Media Marketing & Positioning | LNK IT INFRA',
    metaDescription:
      'Consistent corporate social media communication across LinkedIn, Instagram, and YouTube grounded in real work, technical explainers, and brand credibility.',
    eyebrow: 'Brand Presence & Distribution',
    heroSummary:
      'Consistent, credible business communication across LinkedIn, Instagram, and YouTube that reflects your actual expertise instead of generic template posts.',
    whatItIs: [
      'Corporate social media marketing builds steady familiarity and verification value for prospective clients, partners, and candidates checking your company online.',
      'When a buyer evaluates an IT, software, or B2B vendor, they routinely inspect the company’s social profiles alongside its website. Active, informative updates prove operational continuity and subject-matter knowledge.',
    ],
    whyBusinessesNeedIt: [
      'Dormant profiles or repetitive stock-quote graphics erode credibility, while thoughtful project snapshots, technical tips, product walk-throughs, and company updates reinforce trust.',
      'Organized social distribution also extends the reach of website guides, service announcements, and corporate videos to targeted audiences.',
    ],
    processSteps: [
      {
        step: '01',
        title: 'Channel & Audience Positioning',
        detail: 'Align platform focus (LinkedIn for B2B buyers, Instagram/YouTube for visual demos) with buyer behavior.',
      },
      {
        step: '02',
        title: 'Content Pillar & Calendar Planning',
        detail: 'Establish clear themes: service explainers, infrastructure best practices, FAQ breakdowns, and company updates.',
      },
      {
        step: '03',
        title: 'Visual Production & Copywriting',
        detail: 'Prepare uncluttered carousels, technical graphics, and concise plain-English captions.',
      },
      {
        step: '04',
        title: 'Publishing, Engagement & Review',
        detail: 'Maintain steady scheduling, handle initial inbox routing cleanly, and track profile growth and referral clicks.',
      },
    ],
    activitiesIncluded: [
      {
        category: 'Profile & Content Systems',
        items: [
          'Profile bio, link, highlight, and branding consistency cleanup',
          'Monthly content calendar mapped to active business offerings',
          'Educational carousel posts, technical checklists, and short updates',
          'Coordinated sharing of new website pages and video explainers',
        ],
      },
      {
        category: 'Campaigns & Coordination',
        items: [
          'Targeted sponsored post boosts or lead-form campaigns when appropriate',
          'Clear brand visual guidelines matching website typography and colors',
          'Spam/inbox moderation guidelines and enquiry escalation workflows',
          'Monthly engagement, reach, and website-referral review',
        ],
      },
    ],
    measurementMetrics: [
      { metric: 'Referral Traffic & UTM Clicks', purpose: 'Measure how many readers visit service and contact pages from social posts.' },
      { metric: 'Saves, Shares & Profile Actions', purpose: 'Track genuine engagement with educational posts over vanity impressions.' },
      { metric: 'Direct Enquiry Initiations', purpose: 'Monitor legitimate DMs, link clicks, and lead-form entries.' },
    ],
    transparencyNote:
      'Organic social reach fluctuates with platform algorithms. Our focus is steady brand credibility, helpful technical content, and measurable business referrals.',
    relatedSlugs: ['content-marketing', 'video-marketing', 'digital-pr'],
    faqs: [
      {
        question: 'Which social platforms matter most for B2B and IT services?',
        answer:
          'LinkedIn is typically primary for B2B decision-makers, while YouTube supports educational demos and Instagram helps reinforce active brand presence and local familiarity.',
      },
      {
        question: 'Do we need to provide raw photos or technical notes from our team?',
        answer:
          'Even occasional raw photos of completed rack installations, team briefings, or short technical points from your engineers elevate authenticity dramatically over generic illustrations.',
      },
      {
        question: 'Can social posts connect directly to our website enquiry tracking?',
        answer:
          'Yes. All outbound social links can carry clean UTM campaign parameters so referral sessions and conversions appear clearly in analytics.',
      },
    ],
  },
  {
    slug: 'content-marketing',
    path: '/digital-marketing/content-marketing/',
    title: 'Content Marketing Services',
    shortTitle: 'Content Marketing',
    seoTitle: 'Technical & Business Content Marketing | LNK IT INFRA',
    metaDescription:
      'Original technical articles, service explanations, comparison guides, and buyer documentation written in clear human prose for search and reader trust.',
    eyebrow: 'Authority & Buyer Education',
    heroSummary:
      'Factually grounded guides, service documentation, and buyer explanations written for decision-makers—supporting organic search, sales conversations, and AI comprehension.',
    whatItIs: [
      'Content marketing is the structured creation of genuinely useful articles, service breakdowns, technical checklists, and buyer FAQs that help prospective clients understand complex solutions before contacting sales.',
      'For technology, infrastructure, and B2B companies, good content answers the exact operational questions buyers ask—trade-offs, prerequisites, implementation steps, and maintenance considerations—without inflated fluff.',
    ],
    whyBusinessesNeedIt: [
      'Short generic service blurbs leave buyers uncertain whether a vendor understands real implementation constraints. Clear technical writing builds confidence and shortens discovery calls.',
      'Search engines and AI discovery engines also rely heavily on clear, original, topic-focused content to understand what a company actually offers.',
    ],
    processSteps: [
      {
        step: '01',
        title: 'Topic & Sales-Question Discovery',
        detail: 'Gather real recurring client questions, sales objections, and commercial search gaps.',
      },
      {
        step: '02',
        title: 'Subject-Matter Outline & Technical Review',
        detail: 'Structure each guide around practical scenarios, architecture trade-offs, and clear subheadings.',
      },
      {
        step: '03',
        title: 'Original Drafting & On-Page Formatting',
        detail: 'Write concise, readable prose with structured lists, internal links to services, and accurate FAQs.',
      },
      {
        step: '04',
        title: 'Distribution & Refresh Cycles',
        detail: 'Publish on clean URLs, link from related solution pages, and update older content as technologies evolve.',
      },
    ],
    activitiesIncluded: [
      {
        category: 'Editorial Deliverables',
        items: [
          'Detailed service and solution landing page copywriting',
          'Practical buyer guides comparing implementation options objectively',
          'Structured FAQ banks supporting both human clarity and AI parsing',
          'Internal cross-linking connecting educational guides to commercial pages',
        ],
      },
      {
        category: 'Quality Standards',
        items: [
          'Zero spun text, filler introductions, or unsupported marketing hyperbole',
          'Consistent brand voice reflecting knowledgeable engineering dialogue',
          'Fact-checked terminology matching actual technical workflows',
        ],
      },
    ],
    measurementMetrics: [
      { metric: 'Search Query Breadth', purpose: 'Track new informational and commercial queries matched by published guides.' },
      { metric: 'Assisted Conversion Paths', purpose: 'Evaluate how often readers move from educational articles into service or contact pages.' },
      { metric: 'Engagement Depth', purpose: 'Monitor scroll behavior and time on page to verify readers find the content useful.' },
    ],
    transparencyNote:
      'Every piece of content is written originally from scratch for your business domain—avoiding repetitive AI-sounding templates and unverified industry claims.',
    relatedSlugs: ['seo-management', 'ai-search-optimization', 'email-marketing'],
    faqs: [
      {
        question: 'How do you ensure technical articles sound authentic to our engineering and business style?',
        answer:
          'We interview or review brief notes from your team on real client questions, use plain professional language, and strictly avoid generic marketing buzzwords.',
      },
      {
        question: 'Does content marketing only mean writing blog posts?',
        answer:
          'No. Clear service pages, comparison tables, implementation walk-throughs, onboarding guides, and structured FAQ hubs often convert better than standalone blog posts.',
      },
      {
        question: 'How does clear content help with AI search visibility?',
        answer:
          'Concise definitions, logical H2/H3 structures, and factual Q&A sections make it far easier for both search crawlers and generative AI systems to parse what your company does accurately.',
      },
    ],
  },
  {
    slug: 'local-seo',
    path: '/digital-marketing/local-seo/',
    title: 'Local SEO Services',
    shortTitle: 'Local SEO',
    seoTitle: 'Local SEO & Regional Search Visibility | LNK IT INFRA',
    metaDescription:
      'Improve regional search visibility through consistent NAP business details, local service pages, verified directory signals, and Google Business Profile optimization.',
    eyebrow: 'Regional & Map Discovery',
    heroSummary:
      'Strengthen regional search visibility across Google Maps and local search queries through consistent business details, structured local signals, and clear service-area pages.',
    whatItIs: [
      'Local SEO optimizes your website and verified online business listings so customers searching for nearby services or regional IT support find accurate phone numbers, service scopes, and direct contact paths.',
      'It aligns on-site location and service clarity with off-site business listing consistency so search engines confidently associate your company with the regions and categories you actually serve.',
    ],
    whyBusinessesNeedIt: [
      'Inconsistent company names, mismatched phone numbers across directories, or unoptimized business profiles cause legitimate local buyers to overlook established businesses in map results.',
      'For services requiring physical site visits—such as structured cabling, CCTV, onsite IT support, and office hardware—regional visibility drives direct phone and WhatsApp enquiries.',
    ],
    processSteps: [
      {
        step: '01',
        title: 'Entity & NAP Consistency Audit',
        detail: 'Check company name, phone format, website URL, and email consistency across your site and public listings.',
      },
      {
        step: '02',
        title: 'Google Business Profile Optimization',
        detail: 'Refine primary/secondary categories, verified service descriptions, service areas, and genuine imagery.',
      },
      {
        step: '03',
        title: 'On-Site Local Signal Alignment',
        detail: 'Embed clean Organization/LocalBusiness schema (strictly matching verified details) and clear service pages.',
      },
      {
        step: '04',
        title: 'Review Workflow & Ongoing Updates',
        detail: 'Establish legitimate post-project customer review links and keep profile services/hours accurate.',
      },
    ],
    activitiesIncluded: [
      {
        category: 'Profile & Listing Hygiene',
        items: [
          'Google Business Profile category and service-catalog alignment',
          'NAP (Name, Phone, Website) standardization across credible directories',
          'Duplicate or outdated listing identification and cleanup guidance',
          'Authentic review-request link setup without incentivized or fake reviews',
        ],
      },
      {
        category: 'Website Local Signals',
        items: [
          'Clear contact information visible in crawlable header/footer HTML',
          'Accurate JSON-LD structured data aligned strictly to verified details',
          'Mobile-friendly click-to-call and WhatsApp contact actions',
        ],
      },
    ],
    measurementMetrics: [
      { metric: 'Profile Calls & Website Clicks', purpose: 'Track direct calls and site visits triggered from business profile interactions.' },
      { metric: 'Local Discovery Queries', purpose: 'Monitor search terms triggering local pack or map impressions.' },
      { metric: 'NAP Consistency Score', purpose: 'Ensure zero conflicting phone or URL records across major platforms.' },
    ],
    transparencyNote:
      'We only list verified business details and locations on profiles and Schema markup—never fabricated street addresses or fake customer reviews.',
    relatedSlugs: ['seo-management', 'google-ads', 'geo-optimization'],
    faqs: [
      {
        question: 'Can we improve local visibility if we serve client sites across a region without a public retail storefront?',
        answer:
          'Yes. Service-area businesses can configure verified regional coverage clearly without inventing storefront addresses, adhering strictly to search engine guidelines.',
      },
      {
        question: 'Why does having identical phone and domain formatting everywhere matter?',
        answer:
          'Consistent entity details reinforce confidence across search engines and AI directories that all references belong to the same legitimate business.',
      },
      {
        question: 'Do you generate or buy reviews for Google Business Profiles?',
        answer:
          'No. Fake reviews violate platform policies and damage credibility. We help set up simple, honest processes so real satisfied clients can leave genuine feedback easily.',
      },
    ],
  },
  {
    slug: 'website-design',
    path: '/digital-marketing/website-design/',
    title: 'Website Design & Conversion Optimization',
    shortTitle: 'Website Design & CRO',
    seoTitle: 'Website Design & Conversion Rate Optimization | LNK IT INFRA',
    metaDescription:
      'Clean UI/UX architecture, scannable service hierarchies, responsive mobile forms, and conversion rate optimization that turn visitor clarity into real enquiries.',
    eyebrow: 'UX & Conversion Architecture',
    heroSummary:
      'Structured visual hierarchy, friction-free enquiry pathways, and usability testing designed to help qualified visitors evaluate your offerings clearly and take action.',
    whatItIs: [
      'Website Design and Conversion Rate Optimization (CRO) focuses on how visitors actually read, navigate, and interact once they arrive on your website from search, ads, or referrals.',
      'Instead of cluttering pages with pop-ups and distracting animations, CRO strengthens message clarity above the fold, simplifies navigation paths, speeds up page loads, and reduces form friction on mobile and desktop screens.',
    ],
    whyBusinessesNeedIt: [
      'Driving paid ads or SEO traffic to confusing pages with buried contact options wastes marketing investment. Visitors leave quickly when they cannot verify what you offer within seconds.',
      'Thoughtful layout engineering improves usability for every visitor—making contact forms, phone actions, and service comparisons effortless across all screen sizes.',
    ],
    processSteps: [
      {
        step: '01',
        title: 'User Journey & Friction Audit',
        detail: 'Review scroll depth, navigation drop-offs, form abandonment, and mobile viewport readability.',
      },
      {
        step: '02',
        title: 'Wireframing & Information Hierarchy',
        detail: 'Restructure page sections so value propositions, proof points, FAQs, and CTAs follow natural buyer logic.',
      },
      {
        step: '03',
        title: 'UI Implementation & Form Optimization',
        detail: 'Simplify form fields, sharpen CTA button microcopy, and refine responsive layouts at every breakpoint.',
      },
      {
        step: '04',
        title: 'Analytics Event Validation',
        detail: 'Verify click-to-call, WhatsApp, and form conversion events fire accurately for continuous comparison.',
      },
    ],
    activitiesIncluded: [
      {
        category: 'Design & Usability',
        items: [
          'Clear visual hierarchy with high-contrast corporate typography',
          'Responsive layouts verified across 360px mobile to 1920px desktop',
          'Accessible form controls, clear labels, and immediate validation messages',
          'Uncluttered navigation reducing clicks to core service and contact pages',
        ],
      },
      {
        category: 'Conversion Engineering',
        items: [
          'Dedicated landing page layouts matched to specific marketing campaigns',
          'Dual contact pathways (enquiry form + direct phone/WhatsApp options)',
          'Speed optimization minimizing layout shifts and script blocking',
        ],
      },
    ],
    measurementMetrics: [
      { metric: 'Form Completion Rate', purpose: 'Track percentage of visitors starting and completing enquiry forms.' },
      { metric: 'Bounce & Scroll Engagement', purpose: 'Assess whether landing page visitors read key sections and click deeper.' },
      { metric: 'Page Load & Responsiveness', purpose: 'Keep interactive elements snappy across slower mobile connections.' },
    ],
    transparencyNote:
      'Conversion improvements depend on both interface clarity and offer relevance—we remove technical and usability barriers rather than guaranteeing specific sales numbers.',
    relatedSlugs: ['google-ads', 'analytics-reporting', 'website-automation'],
    faqs: [
      {
        question: 'What is the quickest improvement most business websites need for better conversions?',
        answer:
          'Making the core service clear in the top viewport, fixing cramped mobile navigation/forms, and providing fast, obvious contact pathways without intrusive pop-ups.',
      },
      {
        question: 'Can you optimize conversion flows on our existing website without a full redesign?',
        answer:
          'Often yes. Improving key landing page headings, simplifying long forms, and adding clear contextual CTAs can resolve major friction on existing sites.',
      },
      {
        question: 'Do pop-ups and countdown timers help B2B websites?',
        answer:
          'Usually no. B2B buyers prefer transparent technical information, clean navigation, and reliable enquiry forms over aggressive sales pop-ups.',
      },
    ],
  },
  {
    slug: 'video-marketing',
    path: '/digital-marketing/video-marketing/',
    title: 'Video Marketing Services',
    shortTitle: 'Video Marketing',
    seoTitle: 'Corporate & Explainer Video Marketing | LNK IT INFRA',
    metaDescription:
      'Structured corporate video planning, product/service explainers, YouTube optimization, and website video integration that build buyer understanding.',
    eyebrow: 'Visual Explainers & YouTube',
    heroSummary:
      'Clear service explainers, infrastructure walk-throughs, and structured YouTube channel distribution that demonstrate how your solutions work in practice.',
    whatItIs: [
      'Video marketing uses concise explainer videos, solution walk-throughs, and corporate introductions across YouTube, LinkedIn, and your website to clarify technical offerings rapidly.',
      'When explaining networking architecture, software dashboards, or hardware workflows, a clear two-minute visual explanation often communicates value faster than several pages of text alone.',
    ],
    whyBusinessesNeedIt: [
      'Buyers researching technical vendors appreciate seeing real workflows, interfaces, or setup standards before scheduling a consultation.',
      'Well-titled, chaptered YouTube videos also appear directly in search results and support cross-channel brand familiarity.',
    ],
    processSteps: [
      {
        step: '01',
        title: 'Script & Storyboard Planning',
        detail: 'Define the viewer’s question, key technical points to demonstrate, and clear call-to-action.',
      },
      {
        step: '02',
        title: 'Production & Visual Assembly',
        detail: 'Combine clean screen walkthroughs, architectural diagrams, or on-site footage with concise narration.',
      },
      {
        step: '03',
        title: 'YouTube SEO & Accessibility',
        detail: 'Optimize titles, descriptive summaries, chapters, thumbnails, and accurate subtitles/transcripts.',
      },
      {
        step: '04',
        title: 'Website & Campaign Embedding',
        detail: 'Embed lightweight lazy-loaded videos on relevant pages with matching UTM tracking links.',
      },
    ],
    activitiesIncluded: [
      {
        category: 'Planning & Distribution',
        items: [
          'Service explainer scripting focused on buyer clarity',
          'YouTube channel organization, playlists, and metadata hygiene',
          'Short vertical/square cutdowns adapted for LinkedIn and Instagram',
          'Performance-conscious website embeds avoiding Core Web Vitals drag',
        ],
      },
      {
        category: 'Measurement Setup',
        items: [
          'Audience retention curve analysis to spot drop-off seconds',
          'Trackable description links routed to relevant landing pages',
          'Transcript repurposing into written FAQs and articles',
        ],
      },
    ],
    measurementMetrics: [
      { metric: 'Average View Duration', purpose: 'Evaluate whether viewers watch through core product or service explanations.' },
      { metric: 'Description Referral Clicks', purpose: 'Measure viewers navigating from YouTube or social video to your site.' },
      { metric: 'Video Search Discovery', purpose: 'Track impressions on YouTube and Google video tabs for target topics.' },
    ],
    transparencyNote:
      'Effective business video focuses on accuracy, audio clarity, and concise explanation rather than flashy over-editing.',
    relatedSlugs: ['social-media-marketing', 'content-marketing', 'website-design'],
    faqs: [
      {
        question: 'Does embedding videos slow down our website?',
        answer:
          'Standard heavy iframe embeds can slow initial page load. Using lightweight facade/thumbnail triggers loads video players only when a visitor clicks play.',
      },
      {
        question: 'How long should an explainer video for a B2B IT service be?',
        answer:
          'Typically 60 to 120 seconds for overview explainers, and 3 to 5 minutes for detailed software or infrastructure walkthroughs.',
      },
      {
        question: 'Why do transcripts and video descriptions matter for SEO?',
        answer:
          'Search engines and AI tools read structured descriptions, chapter timestamps, and captions to understand and surface your video for relevant technical queries.',
      },
    ],
  },
];
