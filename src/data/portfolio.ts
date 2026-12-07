export interface PortfolioProject {
  slug: string;
  code: string;
  clientName: string;
  industry: string;
  location: string;
  shortDesc: string;
  overview: string;
  requirements: string[];
  objectives: string[];
  designApproach: string;
  developmentApproach: string;
  technologies: string[];
  screenshotNote: string;
  primaryImage: string;
  secondaryImage?: string;
  isRealScreenshot: boolean;
  liveUrl?: string;
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    slug: 'shinde-groups',
    code: 'PROJECT 01',
    clientName: 'Shinde Groups',
    industry: 'Electrical Control Panel Manufacturing & Industrial Automation',
    location: 'Narhe, Pune, Maharashtra',
    shortDesc:
      'A professional corporate and industrial product website showcasing Power Control Center (PCC), MCC, PLC/RIO panels, and Mild Steel & Stainless Steel panel fabrication.',
    overview:
      'Shinde Groups (operating from Sai Industrial Estate, Narhe, Pune since 2011 as an ISO-certified manufacturer) supplies Power Control Center (PCC) panels, Motor Control Center (MCC) panels, PLC and RIO panels, starter panels, pneumatic control panels, junction boxes, and industrial wiring harnesses. The website presents industrial product categories, company credentials, careers, and technical enquiry channels clearly.',
    requirements: [
      'Showcase PCC, MCC, PLC/RIO, starter, and pneumatic control panel fabrication across MS and SS materials',
      'Highlight ISO-certified manufacturing experience, engineering capabilities, and factory contact information',
      'Provide clean navigation across About, Products, Careers, Login portal, and direct Contact Us enquiries',
    ],
    objectives: [
      'Structure electrical and automation product divisions logically for plant engineers and industrial buyers',
      'Establish clear corporate credibility for Shinde Groups online while keeping client branding independent',
      'Deliver responsive mobile navigation for procurement teams checking specs on site',
    ],
    designApproach:
      'Balanced clean corporate blues and industrial photography with an accessible top contact bar, carousel product hero, and structured company profile blocks.',
    developmentApproach:
      'Built responsive product and corporate templates with clear navigation routes, company email/phone action links, and structured capability sections.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Layout System', 'Custom Domain & Hosting'],
    screenshotNote:
      'Captured directly from the live production website at shindegroups.com on desktop and mobile.',
    primaryImage: '/images/portfolio/shinde-groups-desktop.webp',
    secondaryImage: '/images/portfolio/shinde-groups-mobile.webp',
    isRealScreenshot: true,
    liveUrl: 'https://www.shindegroups.com/',
  },
  {
    slug: 'sks-engineering-solutions',
    code: 'PROJECT 02',
    clientName: 'SKS Engineering Solutions',
    industry: 'Industrial Sheet Metal Fabrication and Panel Enclosures',
    location: 'Pune, Maharashtra',
    shortDesc:
      'A digital presence showcasing sheet metal fabrication, customized enclosures, CNC fiber laser profiling, multi-axis hydraulic bending, and engineering capabilities.',
    overview:
      'SKS Engineering Solutions (A Shinde Groups Enterprise) manufactures customized electrical cabinets, modular floor-standing enclosures, operator console desks, and custom junction boxes engineered to exact CAD specifications in Pune. The website organizes CNC fiber laser profiling, hydraulic bending, PU foam gasketing, and RFQ submission cleanly for industrial OEM buyers.',
    requirements: [
      'Showcase CNC fiber laser profiling, multi-axis hydraulic bending, and IP55/IP65 PU foam gasketing workflows clearly',
      'Present customized enclosure lines (floor-standing cabinets, operator console desks, junction boxes) to industrial buyers',
      'Provide dedicated Capability, Process, Showcase, and Request RFQ pathways while preserving independent SKS branding',
    ],
    objectives: [
      'Turn Pune plant fabrication capacity into a structured online reference for OEMs and panel builders',
      'Group manufacturing services, products, and CAD design capabilities cleanly across dedicated routes',
      'Ensure mobile usability for procurement engineers requesting RFQs and quotes on factory visits',
    ],
    designApproach:
      'Built an industrial B2B layout combining authentic Pune shopfloor enclosure photography, structured precision cards (±0.1 mm tolerances, IP55/IP65 protection), and unambiguous RFQ action paths.',
    developmentApproach:
      'Engineered multi-section service, product, capability, and process templates paired with clean responsive navigation and fast asset delivery.',
    technologies: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'Responsive Layout System', 'Structured SEO Metadata'],
    screenshotNote:
      'Captured directly from the live production website at sksengineeringsolutions.com on desktop and mobile.',
    primaryImage: '/images/portfolio/sks-engineering-desktop.webp',
    secondaryImage: '/images/portfolio/sks-engineering-mobile.webp',
    isRealScreenshot: true,
    liveUrl: 'https://sksengineeringsolutions.com/',
  },
  {
    slug: 'laptop-fixers',
    code: 'PROJECT 03',
    clientName: 'Laptop Fixers',
    industry: 'Laptop Repair and IT Services',
    location: 'Bajirao Road, Pune',
    shortDesc:
      'A professional website presenting laptop repair services, hardware solutions, upgrades and customer enquiry facilities.',
    overview:
      'Laptop Fixers operates a specialist laptop, MacBook, and gaming laptop repair workshop at Marathe Palace, Bajirao Road, Pune. The site highlights chip-level motherboard repair, high-refresh gaming displays, SSD/RAM upgrades, transparent diagnostic charges, and direct WhatsApp service booking.',
    requirements: [
      'Present repair categories clearly across MacBook, Windows laptops, and Gaming laptops',
      'Include searchable price guide with clear warranty and testing-charge transparency',
      'Enable instant booking form and service-specific WhatsApp enquiries on mobile and desktop',
    ],
    objectives: [
      'Improve local search relevance for laptop and gaming laptop repair in Pune',
      'Deliver fast mobile load speed by compressing logos to WebP and lazy-loading photos',
      'Provide zero-scroll-overflow mobile cards for pricing and brand fault lists',
    ],
    designApproach:
      'Balanced a trustworthy light workshop theme with a focused dark gaming-repair showcase section, pairing scannable service cards with an accessible above-the-fold booking panel.',
    developmentApproach:
      'Built with Vite, clean modular CSS/JavaScript, custom accessible dropdowns for mobile usability, SVG sprite deduplication, WebP assets, and LocalBusiness Schema.org markup.',
    technologies: ['Vite', 'HTML5', 'CSS3', 'JavaScript (ES6+)', 'LocalBusiness JSON-LD', 'WebP Optimization'],
    screenshotNote:
      'Captured directly from the production build of Laptop Fixers (Bajirao Road, Pune) on desktop and mobile.',
    primaryImage: '/images/portfolio/laptop-fixers-desktop.webp',
    secondaryImage: '/images/portfolio/laptop-fixers-mobile.webp',
    isRealScreenshot: true,
    liveUrl: 'https://laptopfixers.in/',
  },
];
