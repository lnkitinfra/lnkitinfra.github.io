import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  Briefcase,
  Package,
  Smartphone,
  RefreshCw,
  Server,
  Lock,
  Wrench,
  Code2,
  ClipboardCheck,
  Info,
} from 'lucide-react';
import { SEO } from '../../components/SEO/SEO';
import { Breadcrumbs } from '../../components/Breadcrumbs/Breadcrumbs';
import { FAQAccordion } from '../../components/FAQ/FAQAccordion';
import { CTASection } from '../../components/CTA/CTASection';
import { FAQSchemaItem } from '../../utils/seo';
import digitalWorkspaceImg from '../../assets/images/digital-workspace.webp';
import digitalWorkspaceImg640 from '../../assets/images/digital-workspace-640.webp';

const breadcrumbs = [
  { name: 'Home', path: '/' },
  { name: 'Website Development', path: '/website-development/' },
];

const WEB_SERVICES = [
  {
    icon: Building2,
    title: 'Corporate Website Development',
    detail: 'Structured multi-page websites built cleanly around services, company credentials, technical clarity, and accessible navigation.',
  },
  {
    icon: Briefcase,
    title: 'Business Website Design',
    detail: 'Custom visual interfaces aligned to brand typography and colors—never generic cookie-cutter templates.',
  },
  {
    icon: Package,
    title: 'Product Catalogue Websites',
    detail: 'Organized category and product specification pages with search-friendly URLs and request-for-quote enquiry flows.',
  },
  {
    icon: Smartphone,
    title: 'Responsive Website Development',
    detail: 'Mobile-first layouts verified cleanly across 360px phones, tablets, laptops, and large widescreen monitors.',
  },
  {
    icon: RefreshCw,
    title: 'Website Redesign',
    detail: 'Modernize slow, outdated, or non-mobile sites while preserving existing search equity through clean 301 redirects.',
  },
  {
    icon: Server,
    title: 'Website Hosting',
    detail: 'Configure reliable static CDN or managed server hosting tuned for fast TTFB, uptime stability, and clean DNS routing.',
  },
  {
    icon: Lock,
    title: 'SSL Security',
    detail: 'Enforce strict HTTPS encryption, clean canonical domain redirects, and protective HTTP security headers.',
  },
  {
    icon: Wrench,
    title: 'Website Maintenance',
    detail: 'Ongoing content updates, broken-link checks, dependency security updates, and periodic uptime monitoring.',
  },
  {
    icon: Code2,
    title: 'Website Customization',
    detail: 'Extend existing web applications with custom interactive calculators, service selectors, or specialized page modules.',
  },
  {
    icon: ClipboardCheck,
    title: 'Enquiry Form Integration',
    detail: 'Build validated contact and support forms wired to real email routing, CRM webhooks, and WhatsApp escalation.',
  },
];

const WEB_PROCESS = [
  {
    step: '01',
    name: 'Requirement Discussion',
    detail: 'Define target pages, business goals, content scope, and integration needs.',
  },
  {
    step: '02',
    name: 'UI/UX Design',
    detail: 'Plan page hierarchy, navigation structure, responsive wireframes, and visual system.',
  },
  {
    step: '03',
    name: 'Development',
    detail: 'Write semantic, modular TypeScript/React or static HTML code with technical SEO.',
  },
  {
    step: '04',
    name: 'Testing',
    detail: 'Check responsive breakpoints, forms, accessibility, broken links, and Core Web Vitals.',
  },
  {
    step: '05',
    name: 'Deployment',
    detail: 'Publish with HTTPS/SSL, XML sitemap, robots.txt, and canonical domain redirects.',
  },
  {
    step: '06',
    name: 'Support',
    detail: 'Handle post-launch content updates, monitoring, backups, and iterative refinements.',
  },
];

const WEB_FAQS: FAQSchemaItem[] = [
  {
    question: 'Does launching a new business website automatically generate leads or sales?',
    answer:
      'No website automatically produces leads on its own. A well-built site removes technical, speed, and clarity barriers so visitors who find you via search, ads, or referrals trust your business and can enquire easily.',
  },
  {
    question: 'Will our business retain ownership of the domain name, hosting account, and website code?',
    answer:
      'Yes. Your organization keeps full ownership of your domain registrar account, hosting/CDN setup, and production codebase.',
  },
  {
    question: 'Can you redesign our old website without losing existing Google indexed pages?',
    answer:
      'Yes. We inventory existing live URLs before launch and implement clean 301 permanent redirects from changed legacy paths to matching new pages.',
  },
];

export function WebsiteDevelopmentPage() {
  return (
    <>
      <SEO
        title="Corporate Website Design & Development in Pune & India | LNK IT INFRA"
        description="Custom corporate websites, business web design, product catalogues, hosting, SSL security, maintenance, and enquiry integration in Pune, Maharashtra & across India."
        path="/website-development/"
        breadcrumbs={breadcrumbs}
        serviceSchema={{
          name: 'Website Design & Development',
          description: 'Corporate website development, product catalogues, hosting, SSL, maintenance, and form integration.',
          serviceType: 'Web Engineering & Design',
        }}
        faqs={WEB_FAQS}
      />

      {/* Hero */}
      <section className="bg-navy text-white border-b border-slate-800 py-14 lg:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} dark />
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <p className="text-xs font-bold uppercase tracking-widest text-cyanBrand">
                Website Design &amp; Engineering
              </p>
              <h1 className="mt-2 font-display text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
                Custom Corporate Websites Built for Clarity, Speed &amp; Search Readiness
              </h1>
              <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
                From corporate presence and product catalogue sites to redesigns, SSL hosting, and validated enquiry integrations, we build maintainable websites structured properly from the code up.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to="/contact-us/"
                  className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700"
                >
                  Discuss Website Project
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/digital-marketing/seo-management/"
                  className="inline-flex items-center gap-2 rounded-md border border-slate-600 px-5 py-3 text-sm font-semibold text-white hover:border-cyanBrand hover:text-cyanBrand"
                >
                  See Technical SEO
                </Link>
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-lg border border-slate-700 bg-slate-900">
                <img
                  src={digitalWorkspaceImg}
                  srcSet={`${digitalWorkspaceImg640} 640w, ${digitalWorkspaceImg} 1280w`}
                  sizes="(max-width: 1023px) 100vw, 590px"
                  alt="Desktop monitor displaying clean UI wireframes and search analytics line graph"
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

      {/* 10 Core Website Services */}
      <section className="py-14 lg:py-16 bg-surface border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-primary">
              Capabilities
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-navy sm:text-3xl">
              Complete Website Development Services
            </h2>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {WEB_SERVICES.map((item) => (
              <div key={item.title} className="rounded-lg border border-slate-200 bg-white p-5">
                <item.icon className="h-5 w-5 text-primary" aria-hidden="true" />
                <h3 className="mt-3 font-display text-base font-bold text-navy">{item.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6-Stage Process */}
      <section className="py-14 lg:py-16 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-primary">
              Workflow
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-navy sm:text-3xl">
              Website Development Process
            </h2>
            <p className="mt-2 text-base text-muted">
              Requirement Discussion → UI/UX Design → Development → Testing → Deployment → Support.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {WEB_PROCESS.map((stage) => (
              <div
                key={stage.step}
                className="rounded-lg border border-slate-200 bg-surface p-5"
              >
                <span className="inline-flex h-7 w-7 items-center justify-center rounded bg-navy text-xs font-bold text-cyanBrand">
                  {stage.step}
                </span>
                <h3 className="mt-3 font-display text-sm font-bold text-navy">{stage.name}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted">{stage.detail}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex items-start gap-3 rounded-lg border border-blue-200 bg-surface p-4 text-sm text-ink">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
            <p>
              <strong>Honest expectations:</strong> Good engineering ensures your website is fast, secure, mobile-ready, and crawlable—providing a credible foundation for SEO, Google Ads, and direct business referrals, without unrealistic promises of automatic sales or traffic.
            </p>
          </div>
        </div>
      </section>

      <FAQAccordion items={WEB_FAQS} eyebrow="Website Development" />

      <CTASection
        eyebrow="Start Your Website Project"
        heading="Need a Fast, Maintainable Website Built Properly?"
        description="Tell us whether you need a new corporate site, product catalogue, or redesign of an existing property."
        whatsappContext="Hello LNK IT INFRA, I would like to discuss a website design and development project."
      />
    </>
  );
}
