import { FAQSchemaItem } from '../utils/seo';

export interface MarketingService {
  slug: string;
  path: string;
  title: string;
  shortTitle: string;
  seoTitle: string;
  metaDescription: string;
  eyebrow: string;
  heroSummary: string;
  whatItIs: string[];
  whyBusinessesNeedIt: string[];
  processSteps: { step: string; title: string; detail: string }[];
  activitiesIncluded: { category: string; items: string[] }[];
  measurementMetrics: { metric: string; purpose: string }[];
  transparencyNote: string;
  relatedSlugs: string[];
  faqs: FAQSchemaItem[];
}
