import { Link, useParams } from 'react-router-dom';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { SEO } from '../../components/SEO/SEO';
import { Breadcrumbs } from '../../components/Breadcrumbs/Breadcrumbs';
import { FAQAccordion } from '../../components/FAQ/FAQAccordion';
import { SupportRequestForm } from '../../components/Forms/SupportRequestForm';
import { SUPPORT_SERVICES, getSupportServiceBySlug } from '../../data/support';
import { NotFoundPage } from '../NotFound/NotFoundPage';

interface ITSupportDetailPageProps {
  slugOverride?: string;
}

export function ITSupportDetailPage({ slugOverride }: ITSupportDetailPageProps) {
  const params = useParams<{ slug: string }>();
  const slug = slugOverride || params.slug || '';
  const service = getSupportServiceBySlug(slug);

  if (!service) {
    return <NotFoundPage />;
  }

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'IT Support', path: '/it-support/' },
    { name: service.shortTitle, path: service.path },
  ];

  const related = service.relatedSlugs
    .map((relSlug) => SUPPORT_SERVICES.find((s) => s.slug === relSlug))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  return (
    <>
      <SEO
        title={service.seoTitle}
        description={service.metaDescription}
        path={service.path}
        breadcrumbs={breadcrumbs}
        serviceSchema={{
          name: service.title,
          description: service.heroSummary,
          serviceType: service.eyebrow,
        }}
        faqs={service.faqs}
      />

      <section className="bg-navy text-white border-b border-slate-800 py-14 lg:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} dark />
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="text-xs font-bold uppercase tracking-widest text-cyanBrand">
                {service.eyebrow}
              </p>
              <h1 className="mt-2 font-display text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
                {service.title}
              </h1>
              <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-300 sm:text-lg">
                {service.heroSummary}
              </p>
            </div>
            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <a
                href="#service-support-form"
                className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3.5 text-sm font-semibold text-white hover:bg-blue-700"
              >
                Request This Support
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Overview & Deliverables */}
      <section className="py-14 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-4">
              <h2 className="font-display text-2xl font-bold text-navy">Service Scope</h2>
              {service.overviewParagraphs.map((p) => (
                <p key={p.slice(0, 32)} className="text-base leading-relaxed text-muted">
                  {p}
                </p>
              ))}

              <div className="pt-4 grid gap-5 sm:grid-cols-2">
                {service.scopeAreas.map((area) => (
                  <div
                    key={area.title}
                    className="rounded-lg border border-slate-200 bg-surface p-5"
                  >
                    <h3 className="font-display text-base font-bold text-navy">{area.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{area.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-lg border border-slate-200 bg-surface p-6">
                <h3 className="font-display text-lg font-bold text-navy">Key Deliverables</h3>
                <ul className="mt-4 space-y-3 text-sm text-ink">
                  {service.deliverables.map((del) => (
                    <li key={del} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      <span>{del}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-lg border border-slate-200 bg-white p-6">
                <h3 className="font-display text-lg font-bold text-navy">Best Suited For</h3>
                <ul className="mt-3 space-y-2 text-sm text-muted list-disc pl-5">
                  {service.idealFor.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Engagement Process */}
      <section className="py-14 bg-surface border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-navy">How Engagement Works</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {service.engagementProcess.map((step) => (
              <div key={step.step} className="rounded-lg border border-slate-200 bg-white p-6">
                <span className="text-xs font-bold uppercase tracking-widest text-primary">
                  Step {step.step}
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-navy">{step.title}</h3>
                <p className="mt-2 text-sm text-muted">{step.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Direct Support Form pre-selected for this service */}
      <section id="service-support-form" className="py-14 lg:py-16 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SupportRequestForm defaultCategory={service.formCategoryDefault} />
        </div>
      </section>

      {/* Related Support Services */}
      <section className="py-12 bg-surface border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-xl font-bold text-navy">Related Support Services</h2>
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

      <FAQAccordion items={service.faqs} eyebrow={service.shortTitle} />
    </>
  );
}
