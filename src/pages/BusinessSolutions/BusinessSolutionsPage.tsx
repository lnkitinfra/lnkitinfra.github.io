import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Compass,
  RefreshCw,
  Workflow,
  AppWindow,
  Sliders,
  Link2,
  ServerCog,
  TrendingUp,
} from 'lucide-react';
import { SEO } from '../../components/SEO/SEO';
import { Breadcrumbs } from '../../components/Breadcrumbs/Breadcrumbs';
import { FAQAccordion } from '../../components/FAQ/FAQAccordion';
import { CTASection } from '../../components/CTA/CTASection';
import { FAQSchemaItem } from '../../utils/seo';

const breadcrumbs = [
  { name: 'Home', path: '/' },
  { name: 'Business Solutions', path: '/business-solutions/' },
];

const FOCUS_AREAS = [
  {
    icon: Compass,
    title: 'Business Process Consulting',
    detail: 'Map operational steps across sales, procurement, dispatch, and billing to uncover manual bottlenecks and redundant handoffs before buying software.',
  },
  {
    icon: RefreshCw,
    title: 'Digital Transformation',
    detail: 'Transition paper registers, siloed Excel trackers, and email-thread approvals into structured, searchable digital workflows at a manageable pace.',
  },
  {
    icon: Workflow,
    title: 'Workflow Automation',
    detail: 'Automate enquiry routing, notification triggers, approval reminders, and scheduled operational digests across your existing tools.',
  },
  {
    icon: AppWindow,
    title: 'Software Implementation',
    detail: 'Configure CRM, productivity, billing, and collaboration systems with clean master-data imports and role-based user access.',
  },
  {
    icon: Sliders,
    title: 'Application Customization',
    detail: 'Build tailored forms, dealer/client portals, custom approval screens, and reporting exports extending off-the-shelf software.',
  },
  {
    icon: Link2,
    title: 'Technology Integration',
    detail: 'Connect websites, forms, authentication directories, attendance logs, and databases securely via documented APIs and webhooks.',
  },
  {
    icon: ServerCog,
    title: 'IT Infrastructure Planning',
    detail: 'Ensure network bandwidth, VPN access, backup storage, and endpoint hardware are sized properly to support business software reliably.',
  },
  {
    icon: TrendingUp,
    title: 'Business Productivity Solutions',
    detail: 'Standardize shared document storage, business email authentication, and remote team workflows so staff spend time on core work.',
  },
];

const DELIVERY_PROCESS = [
  {
    step: '01',
    name: 'Requirements',
    detail: 'Map current bottlenecks, team roles, existing software licenses, and exact operational goals.',
  },
  {
    step: '02',
    name: 'Planning',
    detail: 'Define system architecture, integration interfaces, data cleanup steps, and phased rollout milestones.',
  },
  {
    step: '03',
    name: 'Implementation',
    detail: 'Configure applications, build custom modules or API workflows, and align supporting infrastructure.',
  },
  {
    step: '04',
    name: 'Testing',
    detail: 'Validate edge cases, permissions, error alerts, and parallel user acceptance testing with key staff.',
  },
  {
    step: '05',
    name: 'Deployment',
    detail: 'Execute clean production cutover with verified data migration and minimal operational disruption.',
  },
  {
    step: '06',
    name: 'Support',
    detail: 'Provide user walkthroughs, technical documentation, monitoring, and ongoing refinements.',
  },
];

const BUSINESS_SOLUTIONS_FAQS: FAQSchemaItem[] = [
  {
    question: 'Do we need to overhaul our entire IT stack at once for digital transformation?',
    answer:
      'No. In fact, phased rollouts work best: begin with the single workflow causing the biggest manual bottleneck—such as enquiry routing or order tracking—stabilize it, and then connect adjacent processes.',
  },
  {
    question: 'How do IT infrastructure planning and business software solutions fit together?',
    answer:
      'New ERP, CRM, or internal portals often fail to perform when local networks drop, VPNs aren’t configured cleanly, or backup policies lag behind. Planning software alongside underlying networking and security prevents operational friction.',
  },
  {
    question: 'Can you integrate our existing website enquiries into our internal tools?',
    answer:
      'Yes. We connect web forms, WhatsApp prompts, CRM records, and team email notifications so customer requests flow straight into structured internal tracking.',
  },
];

export function BusinessSolutionsPage() {
  return (
    <>
      <SEO
        title="Business Solutions & Process Automation in Pune & India | LNK IT INFRA"
        description="Business process consulting, digital transformation, workflow automation, software implementation, application customization, and technology integration across Pune, Maharashtra & All India."
        path="/business-solutions/"
        breadcrumbs={breadcrumbs}
        serviceSchema={{
          name: 'Business Solutions & Automation',
          description: 'Process consulting, workflow automation, software implementation, and IT planning.',
          serviceType: 'Business Technology Consulting',
        }}
        faqs={BUSINESS_SOLUTIONS_FAQS}
      />

      {/* Hero */}
      <section className="bg-navy text-white border-b border-slate-800 py-14 lg:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} dark />
          <p className="text-xs font-bold uppercase tracking-widest text-cyanBrand">
            Business Technology &amp; Automation
          </p>
          <h1 className="mt-2 max-w-3xl font-display text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
            Business Solutions That Connect People, Software &amp; Infrastructure
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Replace disconnected spreadsheets, manual re-entry, and fragmented software setups with cohesive workflows, practical automation, and properly sized underlying IT systems.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              to="/contact-us/"
              className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Discuss Business Requirements
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/solutions/business-automation/"
              className="inline-flex items-center gap-2 rounded-md border border-slate-600 px-5 py-3 text-sm font-semibold text-white hover:border-cyanBrand hover:text-cyanBrand"
            >
              View Automation Services
            </Link>
          </div>
        </div>
      </section>

      {/* 8 Capabilities Grid */}
      <section className="py-14 lg:py-16 bg-surface border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-primary">
              Core Capabilities
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-navy sm:text-3xl">
              How We Modernize Day-to-Day Operations
            </h2>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {FOCUS_AREAS.map((area) => (
              <div key={area.title} className="rounded-lg border border-slate-200 bg-white p-6">
                <area.icon className="h-6 w-6 text-primary" aria-hidden="true" />
                <h3 className="mt-4 font-display text-base font-bold text-navy">{area.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{area.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visual Process: Requirements -> Planning -> Implementation -> Testing -> Deployment -> Support */}
      <section className="py-14 lg:py-16 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-primary">
              Delivery Architecture
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-navy sm:text-3xl">
              Structured End-to-End Execution Process
            </h2>
            <p className="mt-2 text-base text-muted">
              Requirements → Planning → Implementation → Testing → Deployment → Support.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {DELIVERY_PROCESS.map((stage, idx) => (
              <div
                key={stage.step}
                className="relative flex flex-col justify-between rounded-lg border border-slate-200 bg-surface p-5"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded bg-navy text-xs font-bold text-cyanBrand">
                      {stage.step}
                    </span>
                    {idx < DELIVERY_PROCESS.length - 1 && (
                      <ArrowRight
                        className="hidden h-4 w-4 text-slate-400 lg:block"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <h3 className="mt-3 font-display text-base font-bold text-navy">{stage.name}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted">{stage.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Deep-Dive Pages */}
      <section className="py-12 bg-surface border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-xl font-bold text-navy">
            Related Implementation Services
          </h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-3">
            <Link
              to="/solutions/business-automation/"
              className="rounded-lg border border-slate-200 bg-white p-5 hover:border-primary transition-colors"
            >
              <div className="font-display text-base font-bold text-navy">Business Automation</div>
              <p className="mt-1 text-sm text-muted">
                Trigger-driven notifications, lead routing, and cross-system integrations.
              </p>
            </Link>
            <Link
              to="/solutions/web-application-customization/"
              className="rounded-lg border border-slate-200 bg-white p-5 hover:border-primary transition-colors"
            >
              <div className="font-display text-base font-bold text-navy">
                Web Application Customization
              </div>
              <p className="mt-1 text-sm text-muted">
                Custom operational dashboards, client portals, and role-based workflows.
              </p>
            </Link>
            <Link
              to="/solutions/software-solutions/"
              className="rounded-lg border border-slate-200 bg-white p-5 hover:border-primary transition-colors"
            >
              <div className="font-display text-base font-bold text-navy">
                Software Solutions &amp; Integration
              </div>
              <p className="mt-1 text-sm text-muted">
                Business software onboarding, clean migrations, and system integration.
              </p>
            </Link>
          </div>
        </div>
      </section>

      <FAQAccordion items={BUSINESS_SOLUTIONS_FAQS} eyebrow="Business Solutions" />

      <CTASection
        eyebrow="Start Mapping Your Workflow"
        heading="Simplify Internal Operations With Right-Sized Automation"
        description="Tell us which manual tasks, spreadsheets, or software handoffs slow your team down most."
        whatsappContext="Hello LNK IT INFRA, I would like to discuss business solutions and workflow automation."
      />
    </>
  );
}
