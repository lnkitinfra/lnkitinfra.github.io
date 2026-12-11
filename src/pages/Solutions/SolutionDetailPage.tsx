import { Link, useParams } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Layers,
  Shield,
  Server,
} from 'lucide-react';
import { SEO } from '../../components/SEO/SEO';
import { Breadcrumbs } from '../../components/Breadcrumbs/Breadcrumbs';
import { FAQAccordion } from '../../components/FAQ/FAQAccordion';
import { CTASection } from '../../components/CTA/CTASection';
import { ALL_SOLUTIONS, getSolutionBySlug } from '../../data/solutions';
import { NotFoundPage } from '../NotFound/NotFoundPage';

interface SolutionDetailPageProps {
  slugOverride?: string;
}

export function SolutionDetailPage({ slugOverride }: SolutionDetailPageProps) {
  const params = useParams<{ slug: string }>();
  const slug = slugOverride || params.slug || '';
  const service = getSolutionBySlug(slug);

  if (!service) {
    return <NotFoundPage />;
  }

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Solutions', path: '/solutions/' },
    { name: service.shortTitle, path: service.path },
  ];

  const relatedItems = service.relatedSlugs
    .map((relSlug) => ALL_SOLUTIONS.find((item) => item.slug === relSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const VariantIcon =
    service.variant === 'security'
      ? Shield
      : service.variant === 'software'
        ? Layers
        : Server;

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
          serviceType: service.heroEyebrow,
        }}
        faqs={service.faqs}
      />

      {/* 1. Service-specific Hero */}
      <section className="bg-navy text-white border-b border-slate-800 py-14 lg:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} dark />
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="text-xs font-bold uppercase tracking-widest text-cyanBrand">
                {service.heroEyebrow}
              </p>
              <h1 className="mt-2 font-display text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
                {service.title}
              </h1>
              <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-300 sm:text-lg">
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

      {/* 2. Clear Explanation + Subject-Specific Architecture Panel */}
      <section className="py-14 lg:py-16 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-6 space-y-4">
              <h2 className="font-display text-2xl font-bold text-navy sm:text-3xl">
                Overview &amp; Operational Context
              </h2>
              {service.overviewParagraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 32)} className="text-base leading-relaxed text-muted">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Distinct visual panel adapted to solution variant */}
            <div className="lg:col-span-6">
              <div
                className={`rounded-lg border p-6 sm:p-7 ${
                  service.variant === 'security'
                    ? 'border-slate-800 bg-navy text-white'
                    : service.variant === 'software'
                      ? 'border-blue-200 bg-surface text-ink'
                      : 'border-slate-200 bg-surface text-ink'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <VariantIcon
                    className={`h-5 w-5 ${
                      service.variant === 'security' ? 'text-cyanBrand' : 'text-primary'
                    }`}
                    aria-hidden="true"
                  />
                  <h3
                    className={`font-display text-lg font-bold ${
                      service.variant === 'security' ? 'text-white' : 'text-navy'
                    }`}
                  >
                    {service.specPanelTitle}
                  </h3>
                </div>
                <p
                  className={`mt-1 text-xs ${
                    service.variant === 'security' ? 'text-slate-300' : 'text-muted'
                  }`}
                >
                  {service.specPanelSubtitle}
                </p>

                <dl
                  className={`mt-5 divide-y ${
                    service.variant === 'security' ? 'divide-slate-800' : 'divide-slate-200'
                  }`}
                >
                  {service.specRows.map((row) => (
                    <div key={row.label} className="py-3 first:pt-0 last:pb-0">
                      <dt
                        className={`text-xs font-bold uppercase tracking-wide ${
                          service.variant === 'security' ? 'text-cyanBrand' : 'text-primary'
                        }`}
                      >
                        {row.label}
                      </dt>
                      <dd
                        className={`mt-1 text-sm leading-relaxed ${
                          service.variant === 'security' ? 'text-slate-200' : 'text-ink'
                        }`}
                      >
                        {row.detail}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Business Problems Addressed */}
      <section className="py-14 lg:py-16 bg-surface border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-primary">
              Challenges Solved
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-navy sm:text-3xl">
              Business Problems Addressed
            </h2>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {service.problemsAddressed.map((problem) => (
              <div
                key={problem.title}
                className="rounded-lg border border-slate-200 bg-white p-6"
              >
                <AlertTriangle className="h-5 w-5 text-primary" aria-hidden="true" />
                <h3 className="mt-3 font-display text-lg font-bold text-navy">{problem.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{problem.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Capabilities & 5. Key Features */}
      <section className="py-14 lg:py-16 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-widest text-primary">
                Service Scope
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-navy sm:text-3xl">
                Solutions &amp; Capabilities
              </h2>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                {service.capabilities.map((cap) => (
                  <div
                    key={cap.title}
                    className="rounded-lg border border-slate-200 bg-surface p-5"
                  >
                    <h3 className="font-display text-base font-bold text-navy">{cap.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{cap.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-widest text-primary">
                Standard Deliverables
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-navy sm:text-3xl">
                Key Features
              </h2>
              <ul className="mt-6 space-y-3 rounded-lg border border-slate-200 bg-white p-6">
                {service.keyFeatures.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 text-sm text-ink">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Business Applications & 7. Implementation Approach */}
      <section className="py-14 lg:py-16 bg-surface border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-primary">
              Practical Use Cases
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-navy sm:text-3xl">
              Business Applications
            </h2>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {service.businessApplications.map((app) => (
                <div
                  key={app.sector}
                  className="rounded-lg border border-slate-200 bg-white p-6"
                >
                  <h3 className="font-display text-base font-bold text-navy">{app.sector}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{app.useCase}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-primary">
              Delivery Sequence
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-navy sm:text-3xl">
              Implementation Approach
            </h2>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {service.implementationApproach.map((step) => (
                <div
                  key={step.phase}
                  className="rounded-lg border border-slate-200 bg-white p-6"
                >
                  <span className="font-display text-xs font-bold uppercase tracking-widest text-primary">
                    Phase {step.phase}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold text-navy">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{step.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. Related Services */}
      <section className="py-12 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-xl font-bold text-navy">Related IT Solutions</h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-3">
            {relatedItems.map((rel) => (
              <Link
                key={rel.slug}
                to={rel.path}
                className="group rounded-lg border border-slate-200 bg-surface p-5 transition-colors hover:border-primary"
              >
                <div className="text-xs font-semibold uppercase tracking-wider text-primary">
                  {rel.heroEyebrow}
                </div>
                <div className="mt-1 font-display text-base font-bold text-navy group-hover:text-primary">
                  {rel.title}
                </div>
                <p className="mt-1.5 text-sm text-muted line-clamp-2">{rel.heroSummary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FAQs */}
      <FAQAccordion items={service.faqs} eyebrow={service.shortTitle} />

      {/* 10. Enquiry CTA */}
      <CTASection
        eyebrow={`Plan Your ${service.shortTitle}`}
        heading={`Need ${service.title} for Your Organization?`}
        description="Tell us about your site layout, user count, or current setup. Our technical team will prepare a clear scope and recommendation."
        whatsappContext={`Hello LNK IT INFRA, I would like to discuss ${service.title} for our business.`}
      />
    </>
  );
}
