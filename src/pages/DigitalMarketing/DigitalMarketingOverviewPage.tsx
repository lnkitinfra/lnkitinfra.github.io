import {
  Search,
  Megaphone,
  Share2,
  FileText,
  MapPin,
  Layout,
  Video,
  Sparkles,
  Cpu,
  Mail,
  ShoppingBag,
  BarChart3,
  Newspaper,
  Workflow,
  LucideIcon,
} from 'lucide-react';
import { SEO } from '../../components/SEO/SEO';
import { Breadcrumbs } from '../../components/Breadcrumbs/Breadcrumbs';
import { ServiceCard } from '../../components/ServiceCard/ServiceCard';
import { CTASection } from '../../components/CTA/CTASection';
import { ALL_MARKETING_SERVICES } from '../../data/marketing';

const breadcrumbs = [
  { name: 'Home', path: '/' },
  { name: 'Digital Marketing', path: '/digital-marketing/' },
];

const ICON_MAP: Record<string, LucideIcon> = {
  'seo-management': Search,
  'google-ads': Megaphone,
  'social-media-marketing': Share2,
  'content-marketing': FileText,
  'local-seo': MapPin,
  'website-design': Layout,
  'video-marketing': Video,
  'geo-optimization': Sparkles,
  'ai-search-optimization': Cpu,
  'email-marketing': Mail,
  'ecommerce-marketing': ShoppingBag,
  'analytics-reporting': BarChart3,
  'digital-pr': Newspaper,
  'website-automation': Workflow,
};

const MARKETING_GROUPS = [
  {
    title: 'Search Visibility, Local Discovery & AI Readiness',
    description: 'Crawlable site structure, technical SEO, regional consistency, GEO, and AIO optimization.',
    slugs: ['seo-management', 'local-seo', 'geo-optimization', 'ai-search-optimization'],
  },
  {
    title: 'Paid Acquisition, Conversion Design & Automation',
    description: 'Intent-focused Google Ads campaigns, conversion-oriented landing pages, e-commerce feeds, and CRM routing.',
    slugs: ['google-ads', 'website-design', 'ecommerce-marketing', 'website-automation'],
  },
  {
    title: 'Content, Social Channels, Video & Analytics',
    description: 'Original buyer documentation, consistent corporate channels, video explainers, email, digital PR, and GA4 measurement.',
    slugs: ['content-marketing', 'social-media-marketing', 'video-marketing', 'email-marketing', 'digital-pr', 'analytics-reporting'],
  },
];

export function DigitalMarketingOverviewPage() {
  return (
    <>
      <SEO
        title="Digital Marketing, SEO, Google Ads, GEO & AIO in Pune & India | LNK IT INFRA"
        description="Structured digital marketing services across Pune, Maharashtra & India: technical SEO, Google Ads PPC, social media, content, local SEO, CRO, video, GEO, and AI Search Optimization."
        path="/digital-marketing/"
        breadcrumbs={breadcrumbs}
      />

      <section className="bg-navy text-white border-b border-slate-800 py-14 lg:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} dark />
          <p className="text-xs font-bold uppercase tracking-widest text-cyanBrand">
            Digital Marketing &amp; Search Architecture
          </p>
          <h1 className="mt-2 max-w-3xl font-display text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
            Structured Digital Marketing Built on Technical Clarity
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-300 sm:text-lg">
            We treat digital marketing as an engineering and communication discipline: clean website architecture, verifiable business entity details, transparent campaign measurement, and practical buyer content across search and AI-assisted discovery platforms.
          </p>
        </div>
      </section>

      <section className="py-10 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 rounded-lg border border-slate-200 bg-surface p-6">
            <div>
              <h2 className="font-display text-lg font-bold text-navy">
                GEO – Generative Engine Optimization
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                Improve how business information is structured and presented for discovery in generative AI search experiences—without misleading guarantees about citations or ranking positions.
              </p>
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-navy">
                AIO – AI Optimization
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                Improve website content structure, clarity, entity information, and technical accessibility to help AI-powered systems understand business information accurately.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-16 bg-surface">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
          {MARKETING_GROUPS.map((group) => {
            const items = group.slugs
              .map((slug) => ALL_MARKETING_SERVICES.find((m) => m.slug === slug))
              .filter((m): m is NonNullable<typeof m> => Boolean(m));

            return (
              <div key={group.title}>
                <div className="max-w-2xl pb-5 border-b border-slate-200">
                  <h2 className="font-display text-2xl font-bold text-navy">{group.title}</h2>
                  <p className="mt-1.5 text-sm text-muted sm:text-base">{group.description}</p>
                </div>
                <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {items.map((item) => (
                    <ServiceCard
                      key={item.slug}
                      title={item.shortTitle}
                      description={item.heroSummary}
                      to={item.path}
                      icon={ICON_MAP[item.slug] || Search}
                      tag={item.eyebrow}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <CTASection
        eyebrow="Request a Marketing Consultation"
        heading="Audit Your Search Visibility, Website Conversion, or Ad Campaigns"
        description="Share your current website URL and business goals. We review technical crawlability, tracking accuracy, and campaign structure directly."
        whatsappContext="Hello LNK IT INFRA, I would like to discuss digital marketing, SEO, or GEO/AIO services."
      />
    </>
  );
}
