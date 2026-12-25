export interface NavItem {
  label: string;
  path: string;
  description?: string;
}

export interface NavGroup {
  label: string;
  path: string;
  summary: string;
  items: NavItem[];
}

export const HEADER_GROUPS: NavGroup[] = [
  {
    label: 'Solutions',
    path: '/solutions/',
    summary: 'Core IT infrastructure, security, networking, and business automation systems.',
    items: [
      { label: 'All IT Solutions', path: '/solutions/', description: 'Overview of all infrastructure and software capabilities' },
      { label: 'EPBX Intercommunication', path: '/solutions/epbx-intercommunication/', description: 'Office voice and hybrid intercom systems' },
      { label: 'Networking Solutions', path: '/solutions/networking-solutions/', description: 'Switching, routing, VLANs, and business Wi-Fi' },
      { label: 'IT Security Solutions', path: '/solutions/it-security/', description: 'Firewalls, VPNs, and endpoint protection' },
      { label: 'Structured LAN Cabling', path: '/solutions/structured-lan-cabling/', description: 'Cat6/Cat6A cabling, racks, and patch management' },
      { label: 'Server Management', path: '/solutions/server-management/', description: 'Server provisioning, monitoring, and patching' },
      { label: 'Data Backup Solutions', path: '/solutions/data-backup/', description: 'Scheduled backups and disaster recovery planning' },
      { label: 'CCTV Surveillance Systems', path: '/solutions/cctv-surveillance/', description: 'IP cameras, NVR storage, and remote viewing' },
      { label: 'Biometric Attendance', path: '/solutions/biometric-attendance/', description: 'Time-attendance devices and shift tracking' },
      { label: 'Web App Customization', path: '/solutions/web-application-customization/', description: 'Tailored internal portals and web modules' },
      { label: 'Business Automation', path: '/solutions/business-automation/', description: 'Automated approval, CRM, and reporting flows' },
      { label: 'Software Solutions', path: '/solutions/software-solutions/', description: 'Business applications and software integration' },
    ],
  },
  {
    label: 'Digital Marketing',
    path: '/digital-marketing/',
    summary: 'Search visibility, paid campaigns, content systems, and AI-ready digital architecture.',
    items: [
      { label: 'Digital Marketing Overview', path: '/digital-marketing/', description: 'Full-funnel digital marketing programs' },
      { label: 'SEO Management', path: '/digital-marketing/seo-management/', description: 'Technical, on-page, and search architecture' },
      { label: 'Google Ads & PPC', path: '/digital-marketing/google-ads/', description: 'Search and display campaign management' },
      { label: 'Social Media Marketing', path: '/digital-marketing/social-media-marketing/', description: 'Organic positioning and brand consistency' },
      { label: 'Content Marketing', path: '/digital-marketing/content-marketing/', description: 'Authoritative technical and B2B content' },
      { label: 'Local SEO', path: '/digital-marketing/local-seo/', description: 'Regional search visibility and directory consistency' },
      { label: 'Website Design & CRO', path: '/digital-marketing/website-design/', description: 'Conversion-focused user journeys and landing pages' },
      { label: 'Video Marketing', path: '/digital-marketing/video-marketing/', description: 'Product explainers and corporate video distribution' },
      { label: 'GEO Optimization', path: '/digital-marketing/geo-optimization/', description: 'Generative Engine Optimization for AI search surfaces' },
      { label: 'AI Search Optimization (AIO)', path: '/digital-marketing/ai-search-optimization/', description: 'Entity clarity and structured content for AI discovery' },
      { label: 'Email Marketing', path: '/digital-marketing/email-marketing/', description: 'Structured B2B newsletters and lifecycle sequences' },
      { label: 'E-commerce Marketing', path: '/digital-marketing/ecommerce-marketing/', description: 'Catalog discoverability and shopping feed structure' },
      { label: 'Analytics & Reporting', path: '/digital-marketing/analytics-reporting/', description: 'GA4 measurement, attribution, and Search Console' },
      { label: 'Digital PR', path: '/digital-marketing/digital-pr/', description: 'Brand mentions and authoritative industry placements' },
      { label: 'Website Automation', path: '/digital-marketing/website-automation/', description: 'Form routing, CRM triggers, and enquiry workflows' },
    ],
  },
  {
    label: 'Products',
    path: '/products/',
    summary: 'Enterprise hardware sourcing, software provisioning, customization, and lifecycle support.',
    items: [
      { label: 'Products Overview', path: '/products/', description: 'Explore hardware, software, and customization categories' },
      { label: 'IT Infrastructure Hardware', path: '/products/it-infrastructure/', description: 'Servers, routers, switches, firewalls, CCTV, systems' },
      { label: 'Software Solutions', path: '/products/software-solutions/', description: 'Productivity suites, security, and management tools' },
      { label: 'Software Customization', path: '/products/software-customization/', description: 'API links, workflow configuration, and custom modules' },
      { label: 'Product Support', path: '/products/support/', description: 'Installation, configuration, and ongoing assistance' },
    ],
  },
  {
    label: 'IT Support',
    path: '/it-support/',
    summary: 'Preventive infrastructure audits, licensing, rentals, AMC, and onsite/remote helpdesk.',
    items: [
      { label: 'IT Support Overview', path: '/it-support/', description: 'Support models and quick technical request form' },
      { label: 'IT Infrastructure Checkup', path: '/it-support/it-infrastructure-checkup/', description: 'Audits of network, cabling, security, and backups' },
      { label: 'Software Licensing', path: '/it-support/software-licensing/', description: 'Compliant business and endpoint software licensing' },
      { label: 'Computer Sales & Support', path: '/it-support/computer-sales-support/', description: 'Workstations, laptops, and hardware maintenance' },
      { label: 'IT Infrastructure on Rent', path: '/it-support/it-infrastructure-rental/', description: 'Short-term and project-based hardware rentals' },
      { label: 'IT AMC Services', path: '/it-support/it-amc-services/', description: 'Annual Maintenance Contracts for predictable uptime' },
      { label: 'Onsite & Offsite Support', path: '/it-support/onsite-offsite-support/', description: 'Remote helpdesk and dispatched field engineering' },
    ],
  },
];

export const DIRECT_NAV_LINKS: NavItem[] = [
  { label: 'Business Solutions', path: '/business-solutions/' },
  { label: 'Website Development', path: '/website-development/' },
  { label: 'Customers', path: '/customers/' },
  { label: 'About Us', path: '/about-us/' },
];

export const FOOTER_COLUMNS = {
  solutions: [
    { label: 'Solutions Overview', path: '/solutions/' },
    { label: 'Networking Solutions', path: '/solutions/networking-solutions/' },
    { label: 'IT Security Solutions', path: '/solutions/it-security/' },
    { label: 'Structured LAN Cabling', path: '/solutions/structured-lan-cabling/' },
    { label: 'Server Management', path: '/solutions/server-management/' },
    { label: 'Data Backup Solutions', path: '/solutions/data-backup/' },
    { label: 'CCTV & Biometric Systems', path: '/solutions/cctv-surveillance/' },
    { label: 'Business Automation', path: '/solutions/business-automation/' },
  ],
  marketingAndWeb: [
    { label: 'Digital Marketing Overview', path: '/digital-marketing/' },
    { label: 'SEO Management', path: '/digital-marketing/seo-management/' },
    { label: 'Google Ads & PPC', path: '/digital-marketing/google-ads/' },
    { label: 'GEO Optimization', path: '/digital-marketing/geo-optimization/' },
    { label: 'AI Search Optimization', path: '/digital-marketing/ai-search-optimization/' },
    { label: 'Website Development', path: '/website-development/' },
    { label: 'Business Solutions', path: '/business-solutions/' },
  ],
  productsAndSupport: [
    { label: 'Products Overview', path: '/products/' },
    { label: 'IT Infrastructure Products', path: '/products/it-infrastructure/' },
    { label: 'Software Solutions', path: '/products/software-solutions/' },
    { label: 'IT Support Overview', path: '/it-support/' },
    { label: 'IT Infrastructure Checkup', path: '/it-support/it-infrastructure-checkup/' },
    { label: 'IT AMC Services', path: '/it-support/it-amc-services/' },
    { label: 'Onsite & Offsite Support', path: '/it-support/onsite-offsite-support/' },
  ],
  company: [
    { label: 'About LNK IT INFRA', path: '/about-us/' },
    { label: 'Our Customers', path: '/customers/' },
    { label: 'Contact Us', path: '/contact-us/' },
    { label: 'Privacy Policy', path: '/privacy-policy/' },
  ],
};
