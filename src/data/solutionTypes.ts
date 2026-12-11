import { FAQSchemaItem } from '../utils/seo';

export type SolutionLayoutVariant = 'infrastructure' | 'security' | 'software';

export interface SolutionService {
  slug: string;
  path: string;
  title: string;
  shortTitle: string;
  seoTitle: string;
  metaDescription: string;
  heroEyebrow: string;
  heroSummary: string;
  overviewParagraphs: string[];
  variant: SolutionLayoutVariant;
  specPanelTitle: string;
  specPanelSubtitle: string;
  specRows: { label: string; detail: string }[];
  problemsAddressed: { title: string; detail: string }[];
  capabilities: { title: string; detail: string }[];
  keyFeatures: string[];
  businessApplications: { sector: string; useCase: string }[];
  implementationApproach: { phase: string; title: string; detail: string }[];
  relatedSlugs: string[];
  faqs: FAQSchemaItem[];
}
