export const SITE_INFO = {
  brandName: 'LNK IT INFRA',
  legalName: 'LNK IT INFRA',
  domain: 'https://www.lnkitinfra.in',
  email: 'lnkitinfra@gmail.com',
  phoneDisplay: '+91 7796852335',
  phoneHref: 'tel:+917796852335',
  whatsappNumber: '917796852335',
  city: 'Pune',
  region: 'Maharashtra',
  country: 'IN',
  locationLabel: 'Pune, Maharashtra, India',
  ogImage: '/images/og-lnkitinfra.png',
  social: {
    instagram: 'https://www.instagram.com/lnk_it_infra/',
    youtube: 'https://www.youtube.com/@LNKITInfra',
    gbpUrl: '', // Add verified Google Business Profile share link once claimed
  },
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
