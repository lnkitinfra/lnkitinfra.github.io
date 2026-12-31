import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Network,
  ShieldCheck,
  Server,
  HardDrive,
  Camera,
  Fingerprint,
  PhoneCall,
  Workflow,
  Search,
  Megaphone,
  Sparkles,
  Globe,
  Cpu,
  Wrench,
  CheckCircle2,
  Building2,
} from 'lucide-react';
import { SEO } from '../../components/SEO/SEO';
import { CTASection } from '../../components/CTA/CTASection';
import { FAQAccordion } from '../../components/FAQ/FAQAccordion';
import { ServiceCard } from '../../components/ServiceCard/ServiceCard';
import { ServiceCoverageSection } from '../../components/ServiceCoverage/ServiceCoverageSection';
import {
  HOME_FAQS,
  INDUSTRIES_SERVED,
  WHY_CHOOSE_POINTS,
  WORKING_PROCESS_STEPS,
} from '../../data/home';
import heroInfraImg from '../../assets/images/hero-infrastructure.webp';
import heroInfraImg640 from '../../assets/images/hero-infrastructure-640.webp';
import digitalWorkspaceImg from '../../assets/images/digital-workspace.webp';
import digitalWorkspaceImg640 from '../../assets/images/digital-workspace-640.webp';
import itEngineerImg from '../../assets/images/it-engineer-support.webp';
import itEngineerImg640 from '../../assets/images/it-engineer-support-640.webp';

export function HomePage() {
  return (
    <>
      <SEO
        title="LNK IT INFRA | IT Infrastructure, Web & Digital Solutions in Pune & India"
        description="LNK IT INFRA provides IT infrastructure, network security, business automation, website development, IT AMC support, and digital marketing across Pune, Maharashtra, Gujarat, Karnataka, Telangana, Andhra Pradesh & India."
        path="/"
        faqs={HOME_FAQS}
      />

      {/* 2. Hero Section */}
      <section className="bg-navy text-white border-b border-slate-800">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <p className="inline-flex items-center gap-2 rounded border border-slate-700 bg-slate-900/60 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-cyanBrand">
                Enterprise IT &amp; Digital Systems Partner
              </p>
              <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-[1.12]">
                Technology Solutions That Keep Your Business Moving.
              </h1>
              <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
                From IT infrastructure and business automation to website development and digital marketing, LNK IT INFRA helps businesses manage technology, improve operations and strengthen their online presence.
              </p>

              <div className="mt-8 flex flex-wrap gap-3.5">
                <Link
                  to="/solutions/"
                  className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
                >
                  Explore Our Services
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/contact-us/"
                  className="inline-flex items-center gap-2 rounded-md border border-slate-600 bg-slate-900/40 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-cyanBrand hover:text-cyanBrand"
                >
                  Discuss Your Requirements
                </Link>
              </div>

              <div className="mt-10 grid grid-cols-2 gap-4 border-t border-slate-800 pt-6 sm:grid-cols-3 text-xs text-slate-300">
                <div>
                  <div className="font-display text-sm font-bold text-white">Infrastructure</div>
                  <div className="mt-0.5 text-slate-400">Networks, Cabling &amp; Security</div>
                </div>
                <div>
                  <div className="font-display text-sm font-bold text-white">Automation &amp; Web</div>
                  <div className="mt-0.5 text-slate-400">Software, Workflows &amp; Sites</div>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <div className="font-display text-sm font-bold text-white">Growth &amp; Care</div>
                  <div className="mt-0.5 text-slate-400">SEO, GEO/AIO &amp; IT Support</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-lg border border-slate-700 bg-slate-900">
                <img
                  src={heroInfraImg}
                  srcSet={`${heroInfraImg640} 640w, ${heroInfraImg} 1280w`}
                  sizes="(max-width: 1023px) 100vw, 586px"
                  alt="Structured enterprise server cabinet and Cat6A network rack cabling"
                  width={1280}
                  height={720}
                  fetchPriority="high"
                  decoding="async"
                  className="aspect-video w-full object-cover"
                />
                <div className="grid grid-cols-3 divide-x divide-slate-800 border-t border-slate-800 bg-slate-950/90 px-4 py-3 text-xs">
                  <div className="pr-3">
                    <span className="block font-semibold text-cyanBrand">Core Infra</span>
                    <span className="text-slate-400">LAN, Firewall &amp; Servers</span>
                  </div>
                  <div className="px-3">
                    <span className="block font-semibold text-cyanBrand">Business Apps</span>
                    <span className="text-slate-400">Automation &amp; Portals</span>
                  </div>
                  <div className="pl-3">
                    <span className="block font-semibold text-cyanBrand">Online Presence</span>
                    <span className="text-slate-400">Web, SEO &amp; AI Search</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Company Introduction */}
      <section className="bg-white py-16 lg:py-20 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="overflow-hidden rounded-lg border border-slate-200 bg-surface">
                <img
                  src="/images/office-engineering.webp"
                  srcSet="/images/office-engineering-640.webp 640w, /images/office-engineering.webp 960w"
                  sizes="(max-width: 1023px) 100vw, 590px"
                  alt="Modern corporate office workstations alongside wall-mounted structured network switch cabinets"
                  width={1200}
                  height={675}
                  loading="lazy"
                  decoding="async"
                  className="aspect-video w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2">
              <p className="text-xs font-bold uppercase tracking-widest text-primary">
                About LNK IT INFRA
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-navy sm:text-3xl lg:text-4xl">
                Practical Engineering Across Physical IT, Software, and Digital Growth
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted">
                Growing businesses often manage fragmented vendors—one supplier for office cabling, another for software licensing, an agency for websites, and ad-hoc technicians whenever systems slow down. When problems cross boundaries, teams lose time coordinating handoffs.
              </p>
              <p className="mt-3 text-base leading-relaxed text-muted">
                LNK IT INFRA brings these technical disciplines together with clear ownership, structured documentation, and straightforward engineering advice—helping businesses stabilize internal systems and present themselves accurately online.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <Link
                  to="/about-us/"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-navy transition-colors"
                >
                  Read more about LNK IT INFRA
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <span className="text-slate-300" aria-hidden="true">|</span>
                <Link
                  to="/contact-us/"
                  className="text-sm font-semibold text-navy hover:text-primary transition-colors"
                >
                  Schedule a technical discussion
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Main IT Solutions */}
      <section id="services-overview" className="bg-surface py-16 lg:py-20 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-primary">
                IT Infrastructure &amp; Systems
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-navy sm:text-3xl">
                Core IT Solutions for Reliable Operations
              </h2>
              <p className="mt-2 text-base text-muted">
                Structured physical cabling, resilient networking, perimeter security, surveillance, and operational software built for everyday business continuity.
              </p>
            </div>
            <Link
              to="/solutions/"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-navy shrink-0"
            >
              View all 11 solutions
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <ServiceCard
              title="Networking Solutions"
              description="Managed switching, VLAN segmentation, dual-ISP failover, and commercial office Wi-Fi planning."
              to="/solutions/networking-solutions/"
              icon={Network}
              tag="Connectivity"
            />
            <ServiceCard
              title="IT Security Solutions"
              description="Next-gen perimeter firewalls, encrypted remote VPN access, and centrally managed endpoint protection."
              to="/solutions/it-security/"
              icon={ShieldCheck}
              tag="Security"
            />
            <ServiceCard
              title="Structured LAN Cabling"
              description="Labeled Cat6/Cat6A copper drops, fiber uplinks, patch panels, and organized server rack dressing."
              to="/solutions/structured-lan-cabling/"
              icon={Workflow}
              tag="Physical Layer"
            />
            <ServiceCard
              title="Server Management"
              description="RAID storage setup, directory access policies, patch scheduling, and ongoing resource monitoring."
              to="/solutions/server-management/"
              icon={Server}
              tag="Compute"
            />
            <ServiceCard
              title="Data Backup Solutions"
              description="Automated 3-2-1 backup architectures with immutable snapshots, off-site sync, and restore testing."
              to="/solutions/data-backup/"
              icon={HardDrive}
              tag="Recovery"
            />
            <ServiceCard
              title="CCTV Surveillance Systems"
              description="Commercial IP camera coverage, isolated PoE switching, calculated retention storage, and secure viewing."
              to="/solutions/cctv-surveillance/"
              icon={Camera}
              tag="Surveillance"
            />
            <ServiceCard
              title="Biometric Attendance"
              description="Contactless facial, fingerprint, and RFID time-attendance synced across branches for payroll export."
              to="/solutions/biometric-attendance/"
              icon={Fingerprint}
              tag="Workforce"
            />
            <ServiceCard
              title="EPBX Intercommunication"
              description="Office desk extension routing, auto-attendant menus, and multi-floor voice connectivity."
              to="/solutions/epbx-intercommunication/"
              icon={PhoneCall}
              tag="Telephony"
            />
          </div>
        </div>
      </section>

      {/* 5. Digital Marketing Services */}
      <section className="bg-white py-16 lg:py-20 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-widest text-primary">
                Digital Marketing &amp; Search Visibility
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-navy sm:text-3xl">
                Search, Paid Campaigns, Content &amp; AI-Ready Visibility
              </h2>
              <p className="mt-3 text-base leading-relaxed text-muted">
                We approach digital marketing like technical architecture: clean website crawlability, intent-matched Google Ads, transparent GA4 measurement, original buyer content, and structured GEO/AIO clarity—without unrealistic ranking guarantees.
              </p>
              <div className="mt-6 overflow-hidden rounded-lg border border-slate-200 bg-surface">
                <img
                  src={digitalWorkspaceImg}
                  srcSet={`${digitalWorkspaceImg640} 640w, ${digitalWorkspaceImg} 1280w`}
                  sizes="(max-width: 1023px) 100vw, 481px"
                  alt="Desktop workstation showing clean website wireframes and search analytics trend chart"
                  width={1280}
                  height={720}
                  loading="lazy"
                  decoding="async"
                  className="aspect-video w-full object-cover"
                />
              </div>
              <div className="mt-6">
                <Link
                  to="/digital-marketing/"
                  className="inline-flex items-center gap-2 rounded-md bg-navy px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary"
                >
                  Explore Digital Marketing Services
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 grid gap-5 sm:grid-cols-2">
              <ServiceCard
                title="SEO Management"
                description="Technical crawl health, Core Web Vitals, internal linking, and Search Console hygiene for durable organic discovery."
                to="/digital-marketing/seo-management/"
                icon={Search}
              />
              <ServiceCard
                title="Google Ads & PPC"
                description="High-intent search campaigns built around exact/phrase discipline, negative keywords, and conversion tracking."
                to="/digital-marketing/google-ads/"
                icon={Megaphone}
              />
              <ServiceCard
                title="GEO Optimization"
                description="Structure business facts, services, and Q&A clarity for accurate discovery in generative AI search experiences."
                to="/digital-marketing/geo-optimization/"
                icon={Sparkles}
              />
              <ServiceCard
                title="AI Search Optimization (AIO)"
                description="Improve semantic HTML structure, entity consistency, and technical accessibility for AI-powered discovery tools."
                to="/digital-marketing/ai-search-optimization/"
                icon={Cpu}
              />
              <ServiceCard
                title="Local SEO"
                description="Align company details, regional service clarity, and business profile accuracy across local search."
                to="/digital-marketing/local-seo/"
                icon={Building2}
              />
              <ServiceCard
                title="Content, Social & Analytics"
                description="Original B2B articles, credible social positioning, video explainers, and transparent GA4 reporting."
                to="/digital-marketing/content-marketing/"
                icon={Workflow}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6. Business Solutions & 9. Website Development Split */}
      <section className="bg-surface py-16 lg:py-20 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2">
            {/* Business Solutions */}
            <div className="flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-8">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-primary">
                  Business Solutions &amp; Automation
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold text-navy">
                  Streamline Internal Workflows &amp; Technology Integration
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                  Connect fragmented spreadsheets, forms, CRM tools, and internal approvals into predictable digital workflows tailored to your operations.
                </p>
                <ul className="mt-5 grid gap-2.5 sm:grid-cols-2 text-sm text-ink">
                  {[
                    'Business process consulting',
                    'Digital transformation planning',
                    'Workflow & enquiry automation',
                    'Software implementation',
                    'Web application customization',
                    'API & cross-system integration',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-7 flex flex-wrap gap-4 border-t border-slate-100 pt-5">
                <Link
                  to="/business-solutions/"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-navy"
                >
                  Explore Business Solutions
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/solutions/business-automation/"
                  className="text-sm font-medium text-muted hover:text-primary"
                >
                  Workflow Automation
                </Link>
                <Link
                  to="/solutions/web-application-customization/"
                  className="text-sm font-medium text-muted hover:text-primary"
                >
                  Web App Customization
                </Link>
              </div>
            </div>

            {/* Website Development */}
            <div className="flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-8">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-primary">
                  Website Design &amp; Development
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold text-navy">
                  Fast, Crawlable Corporate Websites Engineered Properly
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                  Custom React and modern web builds focused on clean architecture, responsive accessibility, SSL security, search readiness, and reliable enquiry forms.
                </p>
                <ul className="mt-5 grid gap-2.5 sm:grid-cols-2 text-sm text-ink">
                  {[
                    'Corporate & business websites',
                    'Product catalogue websites',
                    'Website redesign & speed fixes',
                    'Hosting, DNS & SSL security',
                    'Enquiry form integration',
                    'Ongoing maintenance & updates',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Globe className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-7 flex flex-wrap gap-4 border-t border-slate-100 pt-5">
                <Link
                  to="/website-development/"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-navy"
                >
                  Explore Website Development
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/digital-marketing/website-design/"
                  className="text-sm font-medium text-muted hover:text-primary"
                >
                  Conversion Optimization
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Products & Software + 8. IT Technical Support */}
      <section className="bg-white py-16 lg:py-20 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-8">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-primary">
                  Products &amp; Technical Support
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold text-navy sm:text-3xl">
                  Hardware Procurement, Software Provisioning &amp; Reliable IT Care
                </h2>
                <p className="mt-3 text-base text-muted">
                  From sizing office servers, switches, firewalls, and computers to keeping systems healthy through Infrastructure Checkups, IT AMC contracts, rentals, and hybrid remote/onsite support.
                </p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="rounded-lg border border-slate-200 bg-surface p-5">
                  <div className="flex items-center gap-2.5 text-navy font-display font-bold">
                    <Cpu className="h-5 w-5 text-primary" aria-hidden="true" />
                    <span>Products &amp; Software</span>
                  </div>
                  <ul className="mt-3 space-y-2 text-sm text-muted">
                    <li>
                      <Link to="/products/it-infrastructure/" className="hover:text-primary font-medium text-ink">
                        IT Infrastructure Equipment →
                      </Link>
                    </li>
                    <li>
                      <Link to="/products/software-solutions/" className="hover:text-primary font-medium text-ink">
                        Business &amp; Security Software →
                      </Link>
                    </li>
                    <li>
                      <Link to="/products/software-customization/" className="hover:text-primary font-medium text-ink">
                        Software &amp; API Customization →
                      </Link>
                    </li>
                    <li>
                      <Link to="/products/support/" className="hover:text-primary font-medium text-ink">
                        Installation &amp; Product Support →
                      </Link>
                    </li>
                  </ul>
                </div>

                <div className="rounded-lg border border-slate-200 bg-surface p-5">
                  <div className="flex items-center gap-2.5 text-navy font-display font-bold">
                    <Wrench className="h-5 w-5 text-primary" aria-hidden="true" />
                    <span>IT Technical Support</span>
                  </div>
                  <ul className="mt-3 space-y-2 text-sm text-muted">
                    <li>
                      <Link to="/it-support/it-infrastructure-checkup/" className="hover:text-primary font-medium text-ink">
                        IT Infrastructure Checkup →
                      </Link>
                    </li>
                    <li>
                      <Link to="/it-support/it-amc-services/" className="hover:text-primary font-medium text-ink">
                        IT AMC Maintenance Plans →
                      </Link>
                    </li>
                    <li>
                      <Link to="/it-support/it-infrastructure-rental/" className="hover:text-primary font-medium text-ink">
                        IT Infrastructure on Rent →
                      </Link>
                    </li>
                    <li>
                      <Link to="/it-support/onsite-offsite-support/" className="hover:text-primary font-medium text-ink">
                        Onsite &amp; Offsite Support →
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="flex flex-wrap gap-4">
                <Link
                  to="/it-support/"
                  className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
                >
                  Open IT Support Portal
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/products/"
                  className="inline-flex items-center gap-2 rounded-md border border-slate-300 px-5 py-3 text-sm font-semibold text-navy hover:border-navy transition-colors"
                >
                  Browse Product Categories
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-lg border border-slate-200 bg-surface">
                <img
                  src={itEngineerImg}
                  srcSet={`${itEngineerImg640} 640w, ${itEngineerImg} 1280w`}
                  sizes="(max-width: 1023px) 100vw, 500px"
                  alt="IT engineer inspecting wall-mounted office network switch cabinet with diagnostic laptop"
                  width={1280}
                  height={720}
                  loading="lazy"
                  decoding="async"
                  className="aspect-video w-full object-cover"
                />
                <div className="border-t border-slate-200 bg-white p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                    Direct Technical Helpdesk
                  </p>
                  <p className="mt-1 text-sm text-muted">
                    Need immediate assistance with licensing, workstation faults, or network audits? Log a request directly from our IT Support page.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Why Choose LNK IT INFRA */}
      <section className="bg-surface py-16 lg:py-20 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-primary">
              Engineering Standards
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-navy sm:text-3xl">
              Why Businesses Choose LNK IT INFRA
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_POINTS.map((point) => (
              <div key={point.title} className="rounded-lg border border-slate-200 bg-white p-6">
                <h3 className="font-display text-lg font-bold text-navy">{point.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">{point.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Our Working Process */}
      <section className="bg-navy text-white py-16 lg:py-20 border-b border-slate-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-cyanBrand">
              Execution Methodology
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
              Our Working Process
            </h2>
            <p className="mt-2 text-base text-slate-300">
              Consistent scoping, verified execution, and documented handovers across both infrastructure and digital projects.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WORKING_PROCESS_STEPS.map((item) => (
              <div key={item.step} className="rounded-lg border border-slate-800 bg-slate-900/50 p-6">
                <span className="font-display text-xs font-bold uppercase tracking-widest text-cyanBrand">
                  Step {item.step}
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Industries & Business Applications */}
      <section className="bg-surface py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-primary">
              Sector Applications
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-navy sm:text-3xl">
              Industries &amp; Business Applications
            </h2>
            <p className="mt-2 text-base text-muted">
              Adapting network reliability, compliance controls, automation, and digital discovery to distinct operating environments.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES_SERVED.map((ind) => (
              <div key={ind.name} className="rounded-lg border border-slate-200 bg-white p-6">
                <h3 className="font-display text-lg font-bold text-navy">{ind.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{ind.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 13. Service Coverage */}
      <ServiceCoverageSection variant="white" />

      {/* 14. FAQs */}
      <FAQAccordion items={HOME_FAQS} eyebrow="Common Questions" />

      {/* 14. Contact CTA */}
      <CTASection
        eyebrow="Ready to Plan Your Next Upgrade?"
        heading="Discuss Your IT, Automation, Web, or Marketing Goals"
        description="Speak directly with our team at +91 7796852335 or send your requirements to enquiry@lnkitinfra.in for a clear technical consultation."
      />
    </>
  );
}
