export const SITE_INFO = {
  brandName: 'LNK IT INFRA',
  legalName: 'LNK IT INFRA',
  domain: 'https://www.lnkitinfra.in',
  email: 'enquiry@lnkitinfra.in',
  emailHref: 'mailto:enquiry@lnkitinfra.in',
  phoneDisplay: '+91 7796852335',
  phoneHref: 'tel:+917796852335',
  whatsappNumber: '917796852335',
  formEndpoint: 'https://formsubmit.co/ajax/enquiry@lnkitinfra.in',
  ogImage: '/images/og-lnkitinfra.png',
  logoPath: '/images/logo.png',
  logoWebpPath: '/images/logo.webp',
  logoWebpSrcSet: '/images/logo-180.webp 180w, /images/logo.webp 320w',
  social: {
    instagram: 'https://www.instagram.com/lnk_it_infra/',
    youtube: 'https://www.youtube.com/@LNKITInfra',
  },
} as const;

export const SERVICE_COVERAGE = {
  primaryCity: 'Pune',
  primaryState: 'Maharashtra',
  countryCode: 'IN',
  summary:
    'Pune, Maharashtra, Gujarat, Karnataka, Telangana, Andhra Pradesh & All India',
  areasServedSchema: [
    'Pune',
    'Pimpri-Chinchwad',
    'Mumbai',
    'Navi Mumbai',
    'Thane',
    'Nashik',
    'Nagpur',
    'Chhatrapati Sambhajinagar',
    'Kolhapur',
    'Satara',
    'Solapur',
    'Maharashtra',
    'Gujarat',
    'Karnataka',
    'Telangana',
    'Andhra Pradesh',
    'India',
  ],
  regions: [
    {
      title: 'Pune & PCMC Areas',
      badge: 'Primary Hub',
      detail:
        'Direct onsite IT infrastructure, structured LAN cabling, networking, CCTV, biometric systems, and IT AMC across Pune city, Pimpri-Chinchwad, Hinjewadi, Baner, Wakad, Kharadi, Hadapsar, Chakan, and Bhosari.',
    },
    {
      title: 'Maharashtra Cities',
      badge: 'Statewide',
      detail:
        'Project deployments and coordinated technical support across Mumbai, Navi Mumbai, Thane, Nashik, Nagpur, Chhatrapati Sambhajinagar, Kolhapur, Satara, and Solapur.',
    },
    {
      title: 'West & South India',
      badge: 'Regional States',
      detail:
        'Multi-branch IT setups, server management, security firewalls, and business technology rollouts across Maharashtra, Gujarat, Karnataka, Telangana, and Andhra Pradesh.',
    },
    {
      title: 'Pan-India Delivery',
      badge: 'All India',
      detail:
        'Website design and development, custom web applications, workflow automation, digital marketing (SEO, Google Ads, GEO/AIO), software licensing, and remote IT helpdesk across India.',
    },
  ],
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildCanonicalUrl(path: string): string {
  if (path === '/') return `${SITE_INFO.domain}/`;
  const clean = path.startsWith('/') ? path : `/${path}`;
  const withTrailing = clean.endsWith('/') ? clean : `${clean}/`;
  return `${SITE_INFO.domain}${withTrailing}`;
}
