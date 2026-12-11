import { Link, useParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Info, BarChart2 } from 'lucide-react';
import { SEO } from '../../components/SEO/SEO';
import { Breadcrumbs } from '../../components/Breadcrumbs/Breadcrumbs';
import { FAQAccordion } from '../../components/FAQ/FAQAccordion';
import { CTASection } from '../../components/CTA/CTASection';
import { ALL_MARKETING_SERVICES, getMarketingServiceBySlug } from '../../data/marketing';
import { NotFoundPage } from '../NotFound/NotFoundPage';

interface DigitalMarketingDetailPageProps {
  slugOverride?: string;
}

export function DigitalMarketingDetailPage({ slugOverride }: DigitalMarketingDetailPageProps) {
  const params = useParams<{ slug: string }>();
  const slug = slugOverride || params.slug || '';
  const service = getMarketingServiceBySlug(slug);

  if (!service) {
    return <NotFoundPage />;
  }

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Digital Marketing', path: '/digital-marketing/' },
    { name: service.shortTitle, path: service.path },
  ];

  const relatedItems = service.relatedSlugs
    .map((relSlug) => ALL_MARKETING_SERVICES.find((item) => item.slug === relSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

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

      {/* Hero */}
      <section className="border-b border-slate-200 bg-surface py-14 lg:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="text-xs font-bold uppercase tracking-widest text-primary">
                {service.eyebrow}
              </p>
              <h1 className="mt-2 font-display text-3xl font-extrabold text-navy sm:text-4xl lg:text-5xl">
                {service.title}
              </h1>
              <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted sm:text-lg">
                {service.heroSummary}
              </p>
            </div>
            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <Link
                to="/contact-us/"
                className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
              >
                Request Consultation
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* What it is & Why businesses need it */}
      <section className="py-14 lg:py-16 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2">
            <div className="rounded-lg border border-slate-200 bg-white p-6 sm:p-8">
              <p className="text-xs font-bold uppercase tracking-widest text-primary">
                Service Definition
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-navy">
                What {service.shortTitle} Is
              </h2>
              <div className="mt-4 space-y-3 text-base leading-relaxed text-muted">
                {service.whatItIs.map((p) => (
                  <p key={p.slice(0, 30)}>{p}</p>
                ))}
              </div>
            </div>

            <div className="rounded-lg border border-slate-200 bg-surface p-6 sm:p-8">
              <p className="text-xs font-bold uppercase tracking-widest text-primary">
                Business Context
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-navy">
                Why Businesses Need It
              </h2>
              <div className="mt-4 space-y-3 text-base leading-relaxed text-muted">
                {service.whyBusinessesNeedIt.map((p) => (
                  <p key={p.slice(0, 30)}>{p}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-14 lg:py-16 bg-navy text-white border-b border-slate-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-cyanBrand">
              Execution Workflow
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
              How the Process Works
            </h2>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {service.processSteps.map((step) => (
              <div key={step.step} className="rounded-lg border border-slate-800 bg-slate-900/50 p-6">
                <span className="font-display text-xs font-bold uppercase tracking-widest text-cyanBrand">
                  Step {step.step}
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-white">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{step.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Activities Included & Measurement */}
      <section className="py-14 lg:py-16 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Activities Included */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-primary">
                  Scope of Work
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold text-navy sm:text-3xl">
                  Activities Included
                </h2>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                {service.activitiesIncluded.map((group) => (
                  <div
                    key={group.category}
                    className="rounded-lg border border-slate-200 bg-surface p-6"
                  >
                    <h3 className="font-display text-base font-bold text-navy">
                      {group.category}
                    </h3>
                    <ul className="mt-4 space-y-2.5 text-sm text-ink">
                      {group.items.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* How Performance is Measured */}
            <div className="lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-widest text-primary">
                KPI Governance
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-navy sm:text-3xl">
                How Performance Is Measured
              </h2>
              <div className="mt-6 rounded-lg border border-slate-200 bg-white divide-y divide-slate-200">
                {service.measurementMetrics.map((m) => (
                  <div key={m.metric} className="p-4 flex items-start gap-3">
                    <BarChart2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                    <div>
                      <h3 className="font-display text-sm font-bold text-navy">{m.metric}</h3>
                      <p className="mt-1 text-sm text-muted">{m.purpose}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex items-start gap-3 rounded-lg border border-blue-200 bg-surface p-4 text-xs leading-relaxed text-ink">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <p>{service.transparencyNote}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Marketing Services */}
      <section className="py-12 bg-surface border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-xl font-bold text-navy">Related Digital Services</h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-3">
            {relatedItems.map((rel) => (
              <Link
                key={rel.slug}
                to={rel.path}
                className="group rounded-lg border border-slate-200 bg-white p-5 transition-colors hover:border-primary"
              >
                <div className="text-xs font-semibold uppercase tracking-wider text-primary">
                  {rel.eyebrow}
                </div>
                <div className="mt-1 font-display text-base font-bold text-navy group-hover:text-primary">
                  {rel.shortTitle}
                </div>
                <p className="mt-1.5 text-sm text-muted line-clamp-2">{rel.heroSummary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FAQAccordion items={service.faqs} eyebrow={service.shortTitle} />

      <CTASection
        eyebrow="Request a Consultation"
        heading={`Discuss ${service.shortTitle} for Your Business`}
        description="Contact our team to review your current website, analytics setup, or marketing requirements directly."
        whatsappContext={`Hello LNK IT INFRA, I would like a consultation regarding ${service.title}.`}
      />
    </>
  );
}
