import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Cog,
  Laptop,
  LucideIcon,
  Wrench,
  Zap,
} from 'lucide-react';
import { SEO } from '../../components/SEO/SEO';
import { Breadcrumbs } from '../../components/Breadcrumbs/Breadcrumbs';
import { CTASection } from '../../components/CTA/CTASection';

const breadcrumbs = [
  { name: 'Home', path: '/' },
  { name: 'Customers', path: '/customers/' },
];

interface CustomerItem {
  name: string;
  category: string;
  icon: LucideIcon;
  summary: string;
  logo?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
}

const CUSTOMERS: CustomerItem[] = [
  {
    name: 'Shinde Electricals',
    category: 'Electrical & Industrial Services',
    icon: Zap,
    logo: {
      src: '/images/customers/shinde-electricals.png',
      alt: 'Shinde Electricals logo',
      width: 486,
      height: 263,
    },
    summary:
      'Supported with dependable business technology, structured digital presence, and ongoing operational IT assistance.',
  },
  {
    name: 'SKS Engineering Solutions',
    category: 'Engineering & Technical Services',
    icon: Cog,
    logo: {
      src: '/images/customers/sks-engineering-solutions.png',
      alt: 'SKS Engineering Solutions logo',
      width: 961,
      height: 692,
    },
    summary:
      'Partnering on practical IT systems, workflow reliability, and technology support tailored to engineering operations.',
  },
  {
    name: 'Laptop Fixers',
    category: 'Computer & Hardware Repair',
    icon: Laptop,
    logo: {
      src: '/images/customers/laptop-fixers.webp',
      alt: 'Laptop Fixers logo',
      width: 160,
      height: 139,
    },
    summary:
      'Collaborating across hardware support, digital visibility, and streamlined customer enquiry workflows.',
  },
  {
    name: 'Mac Apple Repair',
    category: 'Apple Device & Specialist Repair',
    icon: Wrench,
    logo: {
      src: '/images/customers/laptop-fixers.webp',
      alt: 'Mac Apple Repair logo',
      width: 160,
      height: 139,
    },
    summary:
      'Strengthening online discoverability, structured web presence, and technical operations support.',
  },
];

const SUPPORT_PILLARS = [
  {
    title: 'IT Infrastructure & Security',
    detail: 'Structured cabling, business networking, firewalls, servers, and reliable backup systems.',
    to: '/solutions/',
  },
  {
    title: 'Website Design & Development',
    detail: 'Fast, responsive, SEO-ready websites built for clear service presentation and lead capture.',
    to: '/website-development/',
  },
  {
    title: 'Digital Marketing & Local SEO',
    detail: 'Structured search visibility, Google Ads management, and regional discoverability.',
    to: '/digital-marketing/',
  },
  {
    title: 'IT Technical Support & AMC',
    detail: 'Responsive remote and onsite engineering support, system upgrades, and preventive checkups.',
    to: '/it-support/',
  },
];

export function CustomersPage() {
  return (
    <>
      <SEO
        title="Our Customers in Pune, Maharashtra & India | LNK IT INFRA"
        description="Explore businesses supported by LNK IT INFRA across Pune, Maharashtra & India, including Shinde Electricals, SKS Engineering Solutions, Laptop Fixers, and Mac Apple Repair."
        path="/customers/"
        breadcrumbs={breadcrumbs}
      />

      {/* Hero */}
      <section className="border-b border-slate-200 bg-surface py-14 lg:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />
          <p className="text-xs font-bold uppercase tracking-widest text-primary">Our Customers</p>
          <h1 className="mt-2 max-w-3xl font-display text-3xl font-extrabold text-navy sm:text-4xl lg:text-5xl">
            Trusted by Growing Businesses and Technical Teams
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted sm:text-lg">
            LNK IT INFRA works alongside service providers, engineering firms, and specialist repair businesses to keep core IT infrastructure dependable and digital channels clear.
          </p>
        </div>
      </section>

      {/* Featured Customers Grid */}
      <section className="py-14 lg:py-16 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-primary">Client Roster</p>
              <h2 className="mt-2 font-display text-2xl font-bold text-navy sm:text-3xl">
                Businesses We Work With
              </h2>
            </div>
            <Link
              to="/contact-us/"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-navy"
            >
              Become a customer
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {CUSTOMERS.map((customer) => (
              <article
                key={customer.name}
                className="flex flex-col justify-between rounded-lg border border-slate-200 bg-surface p-6 transition-colors hover:border-primary/40"
              >
                <div>
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    {customer.logo ? (
                      <div className="inline-flex h-14 items-center justify-center rounded-lg border border-slate-200 bg-white px-3 py-1.5">
                        <img
                          src={customer.logo.src}
                          alt={customer.logo.alt}
                          width={customer.logo.width}
                          height={customer.logo.height}
                          className="h-10 w-auto max-w-[180px] object-contain"
                        />
                      </div>
                    ) : (
                      <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 bg-white text-primary">
                        <customer.icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                    )}
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-navy">
                      <Building2 className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                      {customer.category}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-navy">
                    {customer.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {customer.summary}
                  </p>
                </div>

                <div className="mt-5 flex items-center gap-2 border-t border-slate-200 pt-4 text-xs font-semibold text-navy">
                  <CheckCircle2 className="h-4 w-4 text-primary" aria-hidden="true" />
                  <span>Active LNK IT INFRA Client</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How We Support Customers */}
      <section className="py-14 lg:py-16 bg-surface border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-primary">Capabilities</p>
            <h2 className="mt-2 font-display text-2xl font-bold text-navy sm:text-3xl">
              How We Support Our Customers
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              Every organization works with us around clear, practical deliverables—without unnecessary complexity.
            </p>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SUPPORT_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-6"
              >
                <div>
                  <h3 className="font-display text-lg font-bold text-navy">{pillar.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{pillar.detail}</p>
                </div>
                <div className="mt-5 pt-4 border-t border-slate-100">
                  <Link
                    to={pillar.to}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-navy"
                  >
                    Learn more
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        heading="Looking for a Dependable Technology Partner?"
        description="Tell us about your business infrastructure, website, or IT support goals. We will review your requirements directly and propose a practical path forward."
        whatsappContext="Hello LNK IT INFRA, I reviewed your Customers page and would like to discuss our business IT and digital requirements."
        variant="navy"
      />
    </>
  );
}
