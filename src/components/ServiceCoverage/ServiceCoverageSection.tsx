import { MapPin } from 'lucide-react';
import { SERVICE_COVERAGE } from '../../data/site';

interface ServiceCoverageSectionProps {
  variant?: 'white' | 'surface';
}

/**
 * Displays LNK IT INFRA's geographic delivery footprint across Pune, Maharashtra,
 * West/South Indian states, and pan-India remote/digital engagements.
 */
export function ServiceCoverageSection({ variant = 'white' }: ServiceCoverageSectionProps) {
  const isWhite = variant === 'white';

  return (
    <section
      className={`py-16 lg:py-20 border-t border-slate-200 ${
        isWhite ? 'bg-white' : 'bg-surface'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-widest text-primary">
            Service Coverage
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold text-navy sm:text-3xl">
            Serving Pune, Maharashtra, West &amp; South India, and Pan-India Businesses
          </h2>
          <p className="mt-2 text-base text-muted">
            Onsite infrastructure engineering across Pune and Maharashtra cities, regional deployments in Gujarat, Karnataka, Telangana, and Andhra Pradesh, and remote software, web, and digital marketing delivery across India.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICE_COVERAGE.regions.map((region) => (
            <div
              key={region.title}
              className={`rounded-lg border border-slate-200 p-6 ${
                isWhite ? 'bg-surface' : 'bg-white'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <MapPin className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <span className="rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-navy">
                  {region.badge}
                </span>
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-navy">{region.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{region.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
