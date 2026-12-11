import { Link, useParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { SEO } from '../../components/SEO/SEO';
import { Breadcrumbs } from '../../components/Breadcrumbs/Breadcrumbs';
import { FAQAccordion } from '../../components/FAQ/FAQAccordion';
import { CTASection } from '../../components/CTA/CTASection';
import { PRODUCT_CATEGORIES, getProductCategoryBySlug } from '../../data/products';
import { NotFoundPage } from '../NotFound/NotFoundPage';

interface ProductCategoryPageProps {
  slugOverride?: string;
}

export function ProductCategoryPage({ slugOverride }: ProductCategoryPageProps) {
  const params = useParams<{ slug: string }>();
  const slug = slugOverride || params.slug || '';
  const category = getProductCategoryBySlug(slug);

  if (!category) {
    return <NotFoundPage />;
  }

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products/' },
    { name: category.shortTitle, path: category.path },
  ];

  const related = category.relatedSlugs
    .map((relSlug) => PRODUCT_CATEGORIES.find((p) => p.slug === relSlug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <>
      <SEO
        title={category.seoTitle}
        description={category.metaDescription}
        path={category.path}
        breadcrumbs={breadcrumbs}
        serviceSchema={{
          name: category.title,
          description: category.heroSummary,
          serviceType: category.eyebrow,
        }}
        faqs={category.faqs}
      />

      <section className="border-b border-slate-200 bg-surface py-14 lg:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="text-xs font-bold uppercase tracking-widest text-primary">
                {category.eyebrow}
              </p>
              <h1 className="mt-2 font-display text-3xl font-extrabold text-navy sm:text-4xl lg:text-5xl">
                {category.title}
              </h1>
              <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted sm:text-lg">
                {category.heroSummary}
              </p>
            </div>
            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <Link
                to="/contact-us/"
                className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3.5 text-sm font-semibold text-white hover:bg-blue-700"
              >
                Request Specification Quote
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Overview & Selection Criteria */}
      <section className="py-14 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-4">
              <h2 className="font-display text-2xl font-bold text-navy">Overview</h2>
              {category.introParagraphs.map((para) => (
                <p key={para.slice(0, 32)} className="text-base leading-relaxed text-muted">
                  {para}
                </p>
              ))}
            </div>
            <div className="lg:col-span-6 rounded-lg border border-slate-200 bg-surface p-6">
              <h3 className="font-display text-lg font-bold text-navy">
                How We Size &amp; Select
              </h3>
              <dl className="mt-4 divide-y divide-slate-200">
                {category.selectionGuidance.map((item) => (
                  <div key={item.criterion} className="py-3 first:pt-0 last:pb-0">
                    <dt className="text-xs font-bold uppercase tracking-wide text-primary">
                      {item.criterion}
                    </dt>
                    <dd className="mt-1 text-sm text-ink">{item.guidance}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Offerings Breakdown */}
      <section className="py-14 lg:py-16 bg-surface border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-primary">
              Category Breakdown
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-navy sm:text-3xl">
              Core Offerings Within {category.shortTitle}
            </h2>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {category.offerings.map((item) => (
              <div key={item.name} className="rounded-lg border border-slate-200 bg-white p-6">
                <h3 className="font-display text-lg font-bold text-navy">{item.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.scope}</p>
                <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-sm text-ink">
                  {item.useCases.map((uc) => (
                    <li key={uc} className="flex items-start gap-2">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      <span>{uc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Deployment Included */}
      <section className="py-12 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-lg border border-slate-800 bg-navy p-6 sm:p-8 text-white">
            <h2 className="font-display text-xl font-bold text-white">
              Standard Deployment &amp; Handover Practices
            </h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {category.deploymentIncluded.map((step) => (
                <div key={step} className="flex items-start gap-2.5 text-sm text-slate-200">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyanBrand" aria-hidden="true" />
                  <span>{step}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Related Product Categories */}
      <section className="py-12 bg-surface border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-xl font-bold text-navy">Other Product Categories</h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-3">
            {related.map((rel) => (
              <Link
                key={rel.slug}
                to={rel.path}
                className="rounded-lg border border-slate-200 bg-white p-5 hover:border-primary transition-colors"
              >
                <div className="text-xs font-semibold uppercase tracking-wider text-primary">
                  {rel.eyebrow}
                </div>
                <div className="mt-1 font-display text-base font-bold text-navy">
                  {rel.shortTitle}
                </div>
                <p className="mt-1.5 text-sm text-muted line-clamp-2">{rel.heroSummary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FAQAccordion items={category.faqs} eyebrow={category.shortTitle} />

      <CTASection
        eyebrow="Product Consultation"
        heading={`Discuss ${category.shortTitle} Requirements`}
        description="Share your required capacity, user count, or integration goals to get practical sizing advice."
        whatsappContext={`Hello LNK IT INFRA, I would like to enquire about ${category.title}.`}
      />
    </>
  );
}
