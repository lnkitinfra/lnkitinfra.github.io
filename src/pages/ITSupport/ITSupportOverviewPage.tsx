import { Link } from 'react-router-dom';
import {
  Stethoscope,
  KeyRound,
  Monitor,
  Clock,
  ShieldCheck,
  Headphones,
  ArrowRight,
  LucideIcon,
} from 'lucide-react';
import { SEO } from '../../components/SEO/SEO';
import { Breadcrumbs } from '../../components/Breadcrumbs/Breadcrumbs';
import { ServiceCard } from '../../components/ServiceCard/ServiceCard';
import { SupportRequestForm } from '../../components/Forms/SupportRequestForm';
import { SUPPORT_SERVICES } from '../../data/support';
import itEngineerImg from '../../assets/images/it-engineer-support.webp';
import itEngineerImg640 from '../../assets/images/it-engineer-support-640.webp';

const breadcrumbs = [
  { name: 'Home', path: '/' },
  { name: 'IT Support', path: '/it-support/' },
];

const ICON_MAP: Record<string, LucideIcon> = {
  'it-infrastructure-checkup': Stethoscope,
  'software-licensing': KeyRound,
  'computer-sales-support': Monitor,
  'it-infrastructure-rental': Clock,
  'it-amc-services': ShieldCheck,
  'onsite-offsite-support': Headphones,
};

export function ITSupportOverviewPage() {
  return (
    <>
      <SEO
        title="IT Technical Support, AMC & Rentals in Pune & Maharashtra | LNK IT INFRA"
        description="IT support services from LNK IT INFRA across Pune, Maharashtra, Gujarat, Karnataka, Telangana, Andhra Pradesh & India: infrastructure checkups, licensing, hardware sales & rentals, IT AMC, and onsite/remote helpdesk."
        path="/it-support/"
        breadcrumbs={breadcrumbs}
      />

      <section className="bg-navy text-white border-b border-slate-800 py-14 lg:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} dark />
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-widest text-cyanBrand">
                Technical Support &amp; Continuity
              </p>
              <h1 className="mt-2 font-display text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
                Dependable IT Technical Support for Business Operations
              </h1>
              <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
                Keep offices productive with diagnostic infrastructure checkups, compliant software licensing, workstation sales and upgrades, flexible hardware rentals, Annual Maintenance Contracts (AMC), and responsive remote or onsite engineering.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#support-request-form"
                  className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700"
                >
                  Log Support Request
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <Link
                  to="/solutions/"
                  className="inline-flex items-center gap-2 rounded-md border border-slate-600 px-5 py-3 text-sm font-semibold text-white hover:border-cyanBrand hover:text-cyanBrand"
                >
                  Explore Full IT Solutions
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-lg border border-slate-700 bg-slate-900">
                <img
                  src={itEngineerImg}
                  srcSet={`${itEngineerImg640} 640w, ${itEngineerImg} 1280w`}
                  sizes="(max-width: 1023px) 100vw, 500px"
                  alt="IT engineer verifying network switch ports with a laptop"
                  width={1280}
                  height={720}
                  fetchPriority="high"
                  decoding="async"
                  className="aspect-video w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Support Categories */}
      <section className="py-14 lg:py-16 bg-surface border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-primary">
              Support Catalog
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-navy sm:text-3xl">
              Dedicated IT Support Services
            </h2>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SUPPORT_SERVICES.map((item) => (
              <ServiceCard
                key={item.slug}
                title={item.shortTitle}
                description={item.heroSummary}
                to={item.path}
                icon={ICON_MAP[item.slug] || Headphones}
                tag={item.eyebrow}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Dedicated Support Request Form */}
      <section id="support-request-form" className="py-14 lg:py-16 bg-white">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center max-w-2xl mx-auto">
            <p className="text-xs font-bold uppercase tracking-widest text-primary">
              Support Intake
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-navy sm:text-3xl">
              Submit an IT Support Request
            </h2>
            <p className="mt-2 text-sm text-muted sm:text-base">
              Choose the relevant support category and indicate whether you prefer remote offsite assistance or an onsite visit.
            </p>
          </div>
          <SupportRequestForm />
        </div>
      </section>
    </>
  );
}
