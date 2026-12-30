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

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildCanonicalUrl(path: string): string {
  if (path === '/') return `${SITE_INFO.domain}/`;
  const clean = path.startsWith('/') ? path : `/${path}`;
  const withTrailing = clean.endsWith('/') ? clean : `${clean}/`;
  return `${SITE_INFO.domain}${withTrailing}`;
}
