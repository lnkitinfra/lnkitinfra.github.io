import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, FileText, Cpu, Users } from 'lucide-react';
import { SEO } from '../../components/SEO/SEO';
import { Breadcrumbs } from '../../components/Breadcrumbs/Breadcrumbs';
import { CTASection } from '../../components/CTA/CTASection';
import { ServiceCoverageSection } from '../../components/ServiceCoverage/ServiceCoverageSection';
import { SITE_INFO } from '../../data/site';

const breadcrumbs = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about-us/' },
];

const BUSINESS_AREAS = [
  {
    title: 'IT Infrastructure & Technology Solutions',
    detail: 'Structured LAN cabling, enterprise networking, perimeter IT security, server management, 3-2-1 backups, CCTV, biometric attendance, and office EPBX voice.',
    to: '/solutions/',
  },
  {
    title: 'Digital Marketing Solutions',
    detail: 'Technical SEO, Google Ads & PPC, social media communication, content marketing, local SEO, conversion-focused web design, video, GEO, and AIO readiness.',
    to: '/digital-marketing/',
  },
  {
    title: 'Business Solutions & Automation',
    detail: 'Process consulting, workflow automation, custom internal web portals, API integrations, and IT infrastructure planning.',
    to: '/business-solutions/',
  },
  {
    title: 'Products & Software Solutions',
    detail: 'Requirement-matched hardware provisioning, genuine business software licensing, customization modules, and lifecycle installation support.',
    to: '/products/',
  },
  {
    title: 'IT Technical Support',
    detail: 'Diagnostic IT infrastructure checkups, software licensing governance, computer sales & upgrades, hardware rentals, IT AMC plans, and remote/onsite helpdesk.',
    to: '/it-support/',
  },
  {
    title: 'Website Design & Development',
    detail: 'Fast, responsive, SEO-ready corporate and product catalogue websites backed by proper hosting, SSL hygiene, and structured enquiry routing.',
    to: '/website-development/',
  },
];

export function AboutPage() {
  return (
    <>
      <SEO
        title="About LNK IT INFRA | IT, Software & Digital Solutions in Pune & India"
        description="Learn how LNK IT INFRA helps businesses in Pune, Maharashtra, Gujarat, Karnataka, Telangana, Andhra Pradesh & across India build dependable IT infrastructure, websites, and digital visibility."
        path="/about-us/"
        breadcrumbs={breadcrumbs}
      />

      <section className="border-b border-slate-200 bg-surface py-14 lg:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />
          <p className="text-xs font-bold uppercase tracking-widest text-primary">About Us</p>
          <h1 className="mt-2 max-w-3xl font-display text-3xl font-extrabold text-navy sm:text-4xl lg:text-5xl">
            Engineering Clarity Across Business Technology and Digital Presence
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted sm:text-lg">
            LNK IT INFRA is a corporate technology and digital solutions provider focused on helping businesses operate reliably internally while communicating clearly with buyers online.
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-16 bg-white border-b border-slate-200">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8 lg:items-center">
          <div className="lg:col-span-6 space-y-4">
            <h2 className="font-display text-2xl font-bold text-navy sm:text-3xl">
              One Accountable Team Instead of Disconnected Vendors
            </h2>
            <p className="text-base leading-relaxed text-muted">
              Modern business operations depend on layers that constantly intersect: physical office cabling affects VoIP and Wi-Fi stability; firewall policies govern remote ERP access; website architecture shapes both customer trust and CRM lead capture.
            </p>
            <p className="text-base leading-relaxed text-muted">
              When those responsibilities sit scattered across unconnected contractors, small issues bounce back and forth without resolution. LNK IT INFRA aligns physical IT infrastructure, software integration, technical support, website engineering, and digital marketing under coherent engineering standards.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-lg border border-slate-200 bg-surface">
              <img
                src="/images/office-engineering.webp"
                srcSet="/images/office-engineering-640.webp 640w, /images/office-engineering.webp 960w"
                sizes="(max-width: 1023px) 100vw, 590px"
                alt="Corporate office desks and wall-mounted structured network switch cabinets"
                width={1200}
                height={675}
                decoding="async"
                className="aspect-video w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-16 bg-surface border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-primary">How We Work</p>
            <h2 className="mt-2 font-display text-2xl font-bold text-navy sm:text-3xl">
              Operating Principles
            </h2>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: ShieldCheck,
                title: 'Factually Grounded Advice',
                detail: 'We recommend tools and architectures matched to actual requirements without inflated promises or invented benchmarks.',
              },
              {
                icon: FileText,
                title: 'Documented Handovers',
                detail: 'Port schedules, configuration exports, DNS records, and admin credentials stay organized and owned by your company.',
              },
              {
                icon: Cpu,
                title: 'Maintainable Standards',
                detail: 'Whether dressing a 24-port rack or structuring React components, everything is built to stay clean and serviceable.',
              },
              {
                icon: Users,
                title: 'Direct Communication',
                detail: 'Speak directly with people who understand your technical scope—via phone, email, or structured ticket portals.',
              },
            ].map((item) => (
              <div key={item.title} className="rounded-lg border border-slate-200 bg-white p-6">
                <item.icon className="h-6 w-6 text-primary" aria-hidden="true" />
                <h3 className="mt-4 font-display text-lg font-bold text-navy">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-16 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-primary">Core Scope</p>
            <h2 className="mt-2 font-display text-2xl font-bold text-navy sm:text-3xl">
              Six Main Business Areas
            </h2>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {BUSINESS_AREAS.map((area) => (
              <div key={area.title} className="flex flex-col justify-between rounded-lg border border-slate-200 bg-surface p-6">
                <div>
                  <h3 className="font-display text-lg font-bold text-navy">{area.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{area.detail}</p>
                </div>
                <div className="mt-5 pt-4 border-t border-slate-200">
                  <Link
                    to={area.to}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-navy"
                  >
                    Explore practice
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 bg-surface">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-lg border border-slate-200 bg-white p-6 sm:p-8 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="font-display text-xl font-bold text-navy">Official Business Contact Details</h2>
              <p className="mt-1 text-sm text-muted">
                Reach our team directly regarding new infrastructure projects, websites, marketing programs, or technical support.
              </p>
            </div>
            <div className="flex flex-wrap gap-6 text-sm">
              <div>
                <span className="block text-xs font-semibold uppercase tracking-wider text-muted">Phone</span>
                <a href={SITE_INFO.phoneHref} className="font-semibold text-primary hover:underline">
                  {SITE_INFO.phoneDisplay}
                </a>
              </div>
              <div>
                <span className="block text-xs font-semibold uppercase tracking-wider text-muted">Email</span>
                <a href={SITE_INFO.emailHref} className="font-semibold text-primary hover:underline">
                  {SITE_INFO.email}
                </a>
              </div>
              <div>
                <span className="block text-xs font-semibold uppercase tracking-wider text-muted">Website</span>
                <a href={SITE_INFO.domain} className="font-semibold text-navy hover:text-primary">
                  www.lnkitinfra.in
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ServiceCoverageSection variant="white" />

      <CTASection variant="navy" />
    </>
  );
}
