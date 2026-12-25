import { ALL_SOLUTIONS } from '../data/solutions';
import { ALL_MARKETING_SERVICES } from '../data/marketing';
import { PRODUCT_CATEGORIES } from '../data/products';
import { SUPPORT_SERVICES } from '../data/support';

export const STATIC_PAGES: string[] = [
  '/',
  '/about-us/',
  '/solutions/',
  ...ALL_SOLUTIONS.map((s) => s.path),
  '/digital-marketing/',
  ...ALL_MARKETING_SERVICES.map((m) => m.path),
  '/business-solutions/',
  '/products/',
  ...PRODUCT_CATEGORIES.map((p) => p.path),
  '/it-support/',
  ...SUPPORT_SERVICES.map((s) => s.path),
  '/website-development/',
  '/customers/',
  '/contact-us/',
  '/privacy-policy/',
];
