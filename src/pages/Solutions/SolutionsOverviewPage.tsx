import { Link } from 'react-router-dom';
import {
  Network,
  ShieldCheck,
  Server,
  HardDrive,
  Camera,
  Fingerprint,
  PhoneCall,
  Workflow,
  Code2,
  Cpu,
  Layers,
  ArrowRight,
  LucideIcon,
} from 'lucide-react';
import { SEO } from '../../components/SEO/SEO';
import { Breadcrumbs } from '../../components/Breadcrumbs/Breadcrumbs';
import { ServiceCard } from '../../components/ServiceCard/ServiceCard';
import { CTASection } from '../../components/CTA/CTASection';
import { ALL_SOLUTIONS } from '../../data/solutions';

const breadcrumbs = [
  { name: 'Home', path: '/' },
  { name: 'IT Solutions', path: '/solutions/' },
];

const ICON_MAP: Record<string, LucideIcon> = {
  'epbx-intercommunication': PhoneCall,
  'networking-solutions': Network,
  'it-security': ShieldCheck,
  'structured-lan-cabling': Workflow,
  'server-management': Server,
  'data-backup': HardDrive,
  'cctv-surveillance': Camera,
  'biometric-attendance': Fingerprint,
  'web-application-customization': Code2,
  'business-automation': Layers,
  'software-solutions': Cpu,
};

const GROUPS = [
  {
    title: 'Connectivity, Cabling & Voice Systems',
    description: 'Physical layer cabling, managed switching, multi-WAN routing, Wi-Fi, and internal office telephony.',
    slugs: ['networking-solutions', 'structured-lan-cabling', 'epbx-intercommunication'],
  },
  {
    title: 'Security, Compute, Backup & Physical Surveillance',
    description: 'Perimeter firewall defense, server governance, 3-2-1 backup resilience, IP CCTV, and biometric time-attendance.',
    slugs: ['it-security', 'server-management', 'data-backup', 'cctv-surveillance', 'biometric-attendance'],
  },
  {
    title: 'Applications, Customization & Workflow Automation',
    description: 'Tailored internal web portals, repetitive process automation, and connected business software deployments.',
    slugs: ['web-application-customization', 'business-automation', 'software-solutions'],
  },
];

export function SolutionsOverviewPage() {
  return (
    <>
      <SEO
        title="IT Infrastructure & Technology Solutions in Pune & India | LNK IT INFRA"
        description="Explore all 11 IT solutions from LNK IT INFRA across Pune, Maharashtra, Gujarat, Karnataka, Telangana, Andhra Pradesh & India: networking, IT security, LAN cabling, servers, backups, CCTV, biometrics, EPBX & automation."
        path="/solutions/"
        breadcrumbs={breadcrumbs}
      />

      <section className="bg-navy text-white border-b border-slate-800 py-14 lg:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} dark />
          <p className="text-xs font-bold uppercase tracking-widest text-cyanBrand">
            IT Infrastructure &amp; Systems Architecture
          </p>
          <h1 className="mt-2 max-w-3xl font-display text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
            IT Solutions Built for Operational Stability
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-300 sm:text-lg">
            From physical structured cabling and managed firewalls to automated data backups and custom business portals, each solution is planned around real office workloads, clear documentation, and long-term maintainability.
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-16 bg-surface">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
          {GROUPS.map((group) => {
            const items = group.slugs
              .map((slug) => ALL_SOLUTIONS.find((s) => s.slug === slug))
              .filter((s): s is NonNullable<typeof s> => Boolean(s));

            return (
              <div key={group.title}>
                <div className="max-w-2xl pb-6 border-b border-slate-200">
                  <h2 className="font-display text-2xl font-bold text-navy">{group.title}</h2>
                  <p className="mt-1.5 text-sm text-muted sm:text-base">{group.description}</p>
                </div>
                <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {items.map((item) => (
                    <ServiceCard
                      key={item.slug}
                      title={item.title}
                      description={item.heroSummary}
                      to={item.path}
                      icon={ICON_MAP[item.slug] || Network}
                      tag={item.heroEyebrow}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-white border-t border-slate-200 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-xl font-bold text-navy">
              Need an Assessment Before Upgrading Existing Infrastructure?
            </h2>
            <p className="mt-1 text-sm text-muted">
              Start with an IT Infrastructure Checkup to identify physical cabling, firewall, or backup bottlenecks first.
            </p>
          </div>
          <Link
            to="/it-support/it-infrastructure-checkup/"
            className="inline-flex items-center gap-2 rounded-md border border-navy px-5 py-2.5 text-sm font-semibold text-navy hover:bg-navy hover:text-white transition-colors shrink-0"
          >
            Request Infrastructure Checkup
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <CTASection variant="navy" />
    </>
  );
}
