import { FAQSchemaItem } from '../utils/seo';

export interface SupportServiceItem {
  slug: string;
  path: string;
  title: string;
  shortTitle: string;
  seoTitle: string;
  metaDescription: string;
  eyebrow: string;
  heroSummary: string;
  overviewParagraphs: string[];
  scopeAreas: { title: string; detail: string }[];
  deliverables: string[];
  engagementProcess: { step: string; title: string; detail: string }[];
  idealFor: string[];
  formCategoryDefault: string;
  relatedSlugs: string[];
  faqs: FAQSchemaItem[];
}

export const SUPPORT_SERVICES: SupportServiceItem[] = [
  {
    slug: 'it-infrastructure-checkup',
    path: '/it-support/it-infrastructure-checkup/',
    title: 'IT Infrastructure Checkup & Audit',
    shortTitle: 'IT Infrastructure Checkup',
    seoTitle: 'IT Infrastructure Health Checkup & Network Audit | LNK IT INFRA',
    metaDescription:
      'Comprehensive IT infrastructure checkup reviewing cabling, switching, firewall exposure, server disks, UPS capacity, and backup recoverability.',
    eyebrow: 'Diagnostic Infrastructure Audit',
    heroSummary:
      'A structured physical and logical assessment uncovering single points of failure, security exposure, cabling bottlenecks, and silent backup gaps across your office.',
    overviewParagraphs: [
      'Most severe IT disruptions—failed server drives, unverified backups, exposed remote ports, or overheating network cabinets—show clear warning signs weeks or months before an outage occurs.',
      'Our IT Infrastructure Checkup inspects your physical server rack, switching topology, Wi-Fi coverage, firewall exposure, workstation hygiene, UPS capacity, and backup restores, delivering a prioritized, plain-English remediation roadmap.',
    ],
    scopeAreas: [
      {
        title: 'Physical Rack, Cabling & Power Inspection',
        detail: 'Inspect rack airflow, patch termination health, port labeling, cable neatness, and UPS battery load readiness.',
      },
      {
        title: 'Network & Wi-Fi Bottleneck Review',
        detail: 'Check switch port errors, IP conflicts, DHCP exhaustion, dual-ISP failover behavior, and wireless interference.',
      },
      {
        title: 'Security & Open-Port Assessment',
        detail: 'Verify external firewall posture, exposed RDP/SMB ports, VPN authentication, and workstation antivirus coverage.',
      },
      {
        title: 'Backup & Storage Health Verification',
        detail: 'Inspect server RAID arrays, SMART disk warnings, available disk headroom, and run an actual sample file restore test.',
      },
    ],
    deliverables: [
      'Written Infrastructure Health Report grouped by Critical, High, and Routine priorities',
      'Clean IP and active device inventory snapshot across the LAN',
      'Backup verification summary documenting what actually restores cleanly',
      'Practical stabilization plan without unnecessary hardware replacement pressure',
    ],
    engagementProcess: [
      { step: '01', title: 'Discovery Briefing', detail: 'Understand current recurring complaints, business-critical apps, and office layout.' },
      { step: '02', title: 'Onsite & System Inspection', detail: 'Review network racks, gateway configs, server logs, endpoints, and backup jobs.' },
      { step: '03', title: 'Findings Walkthrough', detail: 'Present clear remediation priorities with practical immediate and phased fixes.' },
    ],
    idealFor: [
      'Growing offices experiencing frequent slowness or unexplained Wi-Fi drops',
      'Organizations taking over legacy office IT with zero documentation',
      'Businesses preparing for expansion, audits, or AMC onboarding',
    ],
    formCategoryDefault: 'IT Infrastructure Checkup',
    relatedSlugs: ['it-amc-services', 'onsite-offsite-support', 'software-licensing'],
    faqs: [
      {
        question: 'Does an IT Infrastructure Checkup disrupt active office work?',
        answer:
          'No. Visual rack inspections, read-only configuration reviews, and log diagnostics run passively without interrupting staff workflows. Any intrusive failover testing is scheduled after work hours.',
      },
      {
        question: 'Are we obligated to buy hardware or sign an AMC after the checkup?',
        answer:
          'No. The checkup delivers an independent findings report and prioritized action plan that your internal team or any vendor can execute.',
      },
      {
        question: 'How long does a typical office infrastructure checkup take?',
        answer:
          'Depending on seat count and branch complexity, onsite inspection and configuration review typically take half a day to one full day, followed by report delivery.',
      },
    ],
  },
  {
    slug: 'software-licensing',
    path: '/it-support/software-licensing/',
    title: 'Software Licensing & Compliance Support',
    shortTitle: 'Software Licensing',
    seoTitle: 'Business Software Licensing & Renewal Management | LNK IT INFRA',
    metaDescription:
      'Compliant business software licensing guidance covering operating systems, productivity suites, endpoint security, and centralized renewal tracking.',
    eyebrow: 'Licensing Governance & Renewals',
    heroSummary:
      'Structured licensing alignment, genuine license provisioning, seat optimization, and renewal tracking so your software stack stays compliant and uninterrupted.',
    overviewParagraphs: [
      'Ad-hoc software purchases leave companies managing mismatched license keys across personal emails, paying for departed employees’ subscriptions, or running unlicensed workstations that expose the business to malware and audit risks.',
      'LNK IT INFRA helps align operating system licenses, office productivity suites, accounting tools, endpoint security seats, and server access licenses under clear organizational ownership.',
    ],
    scopeAreas: [
      {
        title: 'Seat & Usage Reconciliation',
        detail: 'Compare active employee counts and device roles against current paid subscriptions to remove unused licenses.',
      },
      {
        title: 'Genuine License Provisioning',
        detail: 'Assist with commercial OS, productivity suite, security, and utility licensing aligned to vendor terms.',
      },
      {
        title: 'Central Tenant & Key Documentation',
        detail: 'Consolidate activation records, tenant portals, and administrative contacts under company ownership.',
      },
      {
        title: 'Proactive Renewal Scheduling',
        detail: 'Track annual and monthly renewal dates cleanly so critical firewall, email, or antivirus coverage never lapses unexpectedly.',
      },
    ],
    deliverables: [
      'Normalized software and license register mapped by user/device',
      'Tier optimization recommendations reducing redundant feature overlap',
      'Clean administrator portal governance and credential handover',
      'Advance renewal reminders ahead of subscription expiry windows',
    ],
    engagementProcess: [
      { step: '01', title: 'License Inventory Audit', detail: 'Gather current active devices, invoices, portals, and user seat counts.' },
      { step: '02', title: 'Gap & Overlap Analysis', detail: 'Identify unlicensed endpoints, expired security subscriptions, and unused seats.' },
      { step: '03', title: 'Provisioning & Register Setup', detail: 'Provision required seats cleanly and establish an ongoing renewal schedule.' },
    ],
    idealFor: [
      'Offices standardizing employee laptops prior to IT audits',
      'Teams migrating away from fragmented personal-email software accounts',
      'Growing companies adding new staff and requiring predictable seat onboarding',
    ],
    formCategoryDefault: 'Software Licensing',
    relatedSlugs: ['computer-sales-support', 'it-amc-services', 'it-infrastructure-checkup'],
    faqs: [
      {
        question: 'Can you help consolidate licenses currently scattered under former employees’ emails?',
        answer:
          'Yes. We help audit ownership, migrate billing and primary admin rights to a dedicated company admin address, and secure accounts with multi-factor authentication.',
      },
      {
        question: 'How do we prevent firewall or endpoint protection licenses from lapsing silently?',
        answer:
          'We maintain a unified expiry calendar and verify primary billing contacts so alerts arrive well before expiration dates.',
      },
      {
        question: 'Do you support both subscription cloud suites and perpetual workstation licensing?',
        answer:
          'Yes. We advise objectively on subscription versus perpetual licensing trade-offs based on hardware refresh cycles and feature requirements.',
      },
    ],
  },
  {
    slug: 'computer-sales-support',
    path: '/it-support/computer-sales-support/',
    title: 'Computer Sales & Workstation Support',
    shortTitle: 'Computer Sales & Support',
    seoTitle: 'Business Computer Sales, Upgrades & Support | LNK IT INFRA',
    metaDescription:
      'Business desktops, laptops, RAM/SSD performance upgrades, workstation imaging, and responsive hardware diagnostics and maintenance.',
    eyebrow: 'Workstations & Endpoint Care',
    heroSummary:
      'Role-matched business desktops and laptops, targeted component upgrades, clean OS deployment, and practical workstation repair and support.',
    overviewParagraphs: [
      'Buying consumer laptops with fragile hinges or undersized memory slows down staff productivity and drives frequent repair disruptions. Conversely, over-specifying every administrative desk wastes capital unnecessarily.',
      'We supply business-grade desktops, laptops, monitors, and peripherals matched to each department’s workload—and support existing machines through RAM/SSD upgrades, thermal servicing, OS standardization, and hardware troubleshooting.',
    ],
    scopeAreas: [
      {
        title: 'Workload-Matched Procurement',
        detail: 'Recommend commercial desktops, laptops, and multi-monitor workstations balanced for accounts, engineering, CAD, or field sales.',
      },
      {
        title: 'Standardized Onboarding Setup',
        detail: 'Prepare new systems with clean OS builds, required business apps, disk encryption readiness, and endpoint security before desk delivery.',
      },
      {
        title: 'Targeted Hardware Upgrades',
        detail: 'Extend productive lifespan of healthy office computers using NVMe SSD migrations, memory expansion, and thermal cleaning.',
      },
      {
        title: 'Diagnostics & Fault Resolution',
        detail: 'Troubleshoot boot errors, battery degradation, storage failures, printer sharing glitches, and peripheral issues.',
      },
    ],
    deliverables: [
      'Role-based workstation specification guidance tailored to daily applications',
      'Ready-to-work desk deployment with data migration from old machines',
      'Clear asset serial tracking and warranty claim coordination',
      'Fast remote or bench diagnostics for recurring system errors',
    ],
    engagementProcess: [
      { step: '01', title: 'Role & Application Check', detail: 'Confirm software tools, portability needs, display ergonomics, and budget priorities.' },
      { step: '02', title: 'Supply, Imaging & Data Transfer', detail: 'Configure user accounts, essential apps, security tools, and migrate existing work files safely.' },
      { step: '03', title: 'Ongoing Maintenance', detail: 'Support warranty claims, periodic cleanups, and smooth staff handovers.' },
    ],
    idealFor: [
      'Companies onboarding batches of new employees cleanly',
      'Offices looking to speed up sluggish workstations via targeted upgrades',
      'Businesses wanting one accountable team for both supply and ongoing support',
    ],
    formCategoryDefault: 'Computer Sales & Support',
    relatedSlugs: ['it-infrastructure-rental', 'software-licensing', 'onsite-offsite-support'],
    faqs: [
      {
        question: 'Can you migrate user files and email settings safely from old laptops to new ones?',
        answer:
          'Yes. We verify local folders, browser bookmarks, Outlook/mail profiles, and key application settings before wiping or retiring legacy machines.',
      },
      {
        question: 'When is upgrading an older computer better than buying a new one?',
        answer:
          'If a workstation has a capable multi-core processor and solid build quality, adding RAM and upgrading from a spinning HDD to an SSD often restores strong office performance at lower cost.',
      },
      {
        question: 'Do supplied commercial systems include standard warranty coordination?',
        answer:
          'Yes. We document serial numbers, verify standard warranty terms, and assist with fault diagnosis if a vendor claim is needed.',
      },
    ],
  },
  {
    slug: 'it-infrastructure-rental',
    path: '/it-support/it-infrastructure-rental/',
    title: 'IT Infrastructure on Rent',
    shortTitle: 'IT Infrastructure on Rent',
    seoTitle: 'Corporate Laptops, Desktops & IT Hardware Rental | LNK IT INFRA',
    metaDescription:
      'Flexible IT infrastructure rentals including business laptops, desktops, servers, and temporary networking setups for projects, training, and events.',
    eyebrow: 'Flexible Short & Long-Term Rentals',
    heroSummary:
      'Pre-configured laptops, workstations, servers, and temporary office network gear available on flexible rental terms for project spikes, training, and transitions.',
    overviewParagraphs: [
      'Project-based hiring, seasonal audit teams, employee training workshops, and temporary branch offices rarely justify immediate capital hardware purchases.',
      'Our IT Infrastructure Rental service delivers clean, tested workstations, laptops, networking equipment, or interim server hardware configured to your required software baseline—scaling up or returning smoothly as project timelines shift.',
    ],
    scopeAreas: [
      {
        title: 'Project & Contractor Laptop Fleets',
        detail: 'Pre-imaged business laptops prepared with uniform security policies and rapid replacement readiness for project teams.',
      },
      {
        title: 'Training & Workshop Desktops',
        detail: 'Matched sets of desktops or laptops plus temporary Wi-Fi/switch setups for classroom cohorts and technical onboarding.',
      },
      {
        title: 'Bridge & Transition Infrastructure',
        detail: 'Interim routers, switches, or servers keeping operations online while permanent hardware orders or office relocations complete.',
      },
      {
        title: 'Clean Offboarding & Data Wipe',
        detail: 'Verified secure erasure of temporary rental drives upon return to protect corporate project confidentiality.',
      },
    ],
    deliverables: [
      'Uniform, pre-tested hardware ready for immediate team use',
      'Flexible monthly or event-duration rental structures',
      'Swap-out support in case of hardware malfunction during the rental term',
      'Secure post-return data sanitization confirmation',
    ],
    engagementProcess: [
      { step: '01', title: 'Quantity, Spec & Duration Request', detail: 'Share required device count, minimum RAM/CPU profile, software baseline, and duration.' },
      { step: '02', title: 'Staging & Delivery', detail: 'Systems are stress-tested, imaged cleanly, and delivered ready for team login.' },
      { step: '03', title: 'Support & Flexible Return', detail: 'Active technical assistance throughout the rental period and smooth pickup or extension at close.' },
    ],
    idealFor: [
      'Short-term consulting, audit, or seasonal project cohorts',
      'Startups preserving capital during early team scaling',
      'Training sessions, assessment centers, and temporary site offices',
    ],
    formCategoryDefault: 'IT Infrastructure on Rent',
    relatedSlugs: ['computer-sales-support', 'it-amc-services', 'onsite-offsite-support'],
    faqs: [
      {
        question: 'Can rented laptops arrive pre-configured with our company security software or standard image?',
        answer:
          'Yes. Provide your baseline software requirements or onboarding guide in advance and we prepare units prior to delivery.',
      },
      {
        question: 'What happens if a rented machine develops a hardware fault mid-project?',
        answer:
          'We diagnose the fault quickly and arrange a replacement unit so your project staff do not lose days waiting on repairs.',
      },
      {
        question: 'Can rental periods be extended or reduced if a project timeline changes?',
        answer:
          'Yes. Rental schedules can be structured flexibly with clear extension or partial-return terms agreed upfront.',
      },
    ],
  },
  {
    slug: 'it-amc-services',
    path: '/it-support/it-amc-services/',
    title: 'IT Annual Maintenance Contract (AMC) Services',
    shortTitle: 'IT AMC Services',
    seoTitle: 'Corporate IT AMC Services & Preventive Maintenance | LNK IT INFRA',
    metaDescription:
      'Structured IT Annual Maintenance Contracts (AMC) covering preventive checkups, endpoint upkeep, network monitoring, and priority remote/onsite support.',
    eyebrow: 'Predictable Annual IT Care',
    heroSummary:
      'Proactive IT Annual Maintenance Contracts (AMC) combining scheduled preventive visits, remote helpdesk responsiveness, asset tracking, and predictable upkeep.',
    overviewParagraphs: [
      'Calling emergency technicians only after a server crashes or office Wi-Fi fails creates unpredictable repair bills, lost work hours, and frustrated employees who repeat the same problems to different vendors.',
      'An LNK IT INFRA Annual Maintenance Contract gives your organization one accountable technical partner overseeing workstations, servers, switches, firewalls, backups, and printers through scheduled preventive hygiene plus priority incident resolution.',
    ],
    scopeAreas: [
      {
        title: 'Scheduled Preventive Maintenance',
        detail: 'Routine quarterly or monthly inspections covering disk health, OS patches, antivirus status, thermal cleaning, and backup checks.',
      },
      {
        title: 'Priority Remote & Onsite Incident Support',
        detail: 'Structured ticket escalation combining rapid remote screen diagnosis with dispatched onsite engineering when hardware requires physical attention.',
      },
      {
        title: 'Network, Firewall & Backup Oversight',
        detail: 'Ongoing monitoring of WAN failover health, security rule hygiene, switch reliability, and restore verification.',
      },
      {
        title: 'Asset Register & Onboarding Support',
        detail: 'Maintain clean inventory records, handle new hire workstation setup, and manage secure account deprovisioning on exits.',
      },
    ],
    deliverables: [
      'Comprehensive or Non-Comprehensive AMC scopes matched cleanly to budget',
      'Initial baseline cleanup and full IT documentation at AMC onboarding',
      'Monthly/quarterly maintenance log summarizing resolved tickets and system health',
      'Dedicated escalation contacts across phone, email, and portal',
    ],
    engagementProcess: [
      { step: '01', title: 'Asset & Environment Survey', detail: 'Count workstations, servers, network racks, printers, and existing pain points.' },
      { step: '02', title: 'AMC Scope Alignment', detail: 'Define coverage boundaries, preventive visit cadence, and response expectations clearly.' },
      { step: '03', title: 'Baseline Stabilization & Care', detail: 'Document current configs, resolve backlog issues, and start scheduled preventive support.' },
    ],
    idealFor: [
      'Small and mid-sized companies without a full-time internal IT department',
      'Internal IT managers needing extra field hands and specialist network/server backup',
      'Multi-workstation offices prioritizing uninterrupted daily operations',
    ],
    formCategoryDefault: 'IT AMC Services',
    relatedSlugs: ['onsite-offsite-support', 'it-infrastructure-checkup', 'computer-sales-support'],
    faqs: [
      {
        question: 'What is the difference between Comprehensive and Non-Comprehensive IT AMC?',
        answer:
          'Non-Comprehensive AMC covers labor, preventive visits, diagnostics, and remote/onsite engineering while replacement spare parts are billed separately upon approval. Comprehensive AMC includes agreed spare replacements within defined hardware categories.',
      },
      {
        question: 'Do we have to clean up our messy IT setup before starting an AMC?',
        answer:
          'No—we begin every AMC engagement with a structured baseline audit and documentation pass to stabilize recurring bottlenecks first.',
      },
      {
        question: 'Can AMC coverage include CCTV, biometric attendance, and firewall administration?',
        answer:
          'Yes. Because we handle core infrastructure as well as desktop endpoints, AMC agreements can cover networking, firewalls, servers, CCTV, biometrics, and workstations under one roof.',
      },
    ],
  },
  {
    slug: 'onsite-offsite-support',
    path: '/it-support/onsite-offsite-support/',
    title: 'Onsite & Offsite / Remote IT Support',
    shortTitle: 'Onsite & Offsite Support',
    seoTitle: 'Onsite Field Engineering & Offsite Remote IT Support | LNK IT INFRA',
    metaDescription:
      'Dual-mode IT technical support combining instant secure offsite remote troubleshooting with scheduled and emergency onsite field visits.',
    eyebrow: 'Hybrid Helpdesk & Field Engineering',
    heroSummary:
      'Fast remote troubleshooting for daily software, email, and network configuration issues paired with disciplined onsite field engineers for physical hardware and cabling work.',
    overviewParagraphs: [
      'Not every IT problem needs a technician traveling across town—and not every hardware fault can be solved remotely over a screen share. Effective business support combines both models cleanly.',
      'Our Offsite / Remote Support resolves email synchronization, VPN logins, printer drivers, application errors, and firewall adjustments quickly over encrypted remote sessions, while our Onsite Support team steps in whenever cabling, rack switches, desktop repairs, or physical installations require hands-on presence.',
    ],
    scopeAreas: [
      {
        title: 'Offsite / Remote Support Scope',
        detail: 'Encrypted session-based assistance for workstation errors, business email setup, software troubleshooting, firewall rule checks, and user access changes.',
      },
      {
        title: 'Onsite Field Engineering Scope',
        detail: 'Physical inspections, desktop/laptop hardware swaps, structured cabling fault tracing, router/switch replacements, and UPS/printer setup.',
      },
      {
        title: 'Authorized Session Governance',
        detail: 'Remote connections run only with explicit user consent or governed admin policies—preserving clear accountability.',
      },
      {
        title: 'Single-Point Escalation & Logging',
        detail: 'When a remote call uncovers a damaged cable or failed drive, full diagnostic context transfers smoothly to the onsite engineer.',
      },
    ],
    deliverables: [
      'Quick remote diagnosis minimizing employee wait times on software issues',
      'Scheduled onsite maintenance windows and field dispatch when physical work is required',
      'Transparent ticket notes recording root cause and resolution steps',
      'Direct intake via our IT Support Request Form, phone (+91 7796852335), or email',
    ],
    engagementProcess: [
      { step: '01', title: 'Ticket Intake & Triage', detail: 'Log your issue via phone, email, or the support form selecting remote or onsite preference.' },
      { step: '02', title: 'Remote First or Field Dispatch', detail: 'Resolve configuration issues remotely right away or dispatch an engineer for hardware/network faults.' },
      { step: '03', title: 'Verification & Root-Cause Note', detail: 'Confirm normal staff operation and share preventive notes if recurring triggers appear.' },
    ],
    idealFor: [
      'Hybrid and multi-location teams needing rapid remote helpdesk assistance',
      'Offices requiring reliable physical engineers for rack, desktop, and cabling interventions',
      'Businesses comparing ad-hoc support calls before moving onto structured AMC plans',
    ],
    formCategoryDefault: 'Onsite Technical Support',
    relatedSlugs: ['it-amc-services', 'it-infrastructure-checkup', 'computer-sales-support'],
    faqs: [
      {
        question: 'How do I know whether my issue needs Onsite Support or Offsite Remote Support?',
        answer:
          'Software crashes, Outlook/email errors, VPN drops, permission changes, and shared printer setups almost always resolve fastest remotely. No-power PCs, broken network jacks, switch failures, and cabling moves require an onsite engineer.',
      },
      {
        question: 'Is offsite remote support safe for sensitive accounting or HR systems?',
        answer:
          'Yes. Remote support uses encrypted sessions initiated with explicit user authorization and visible screen activity, so staff see every action performed in real time.',
      },
      {
        question: 'Can we request one-off onsite or remote support without an existing AMC?',
        answer:
          'Yes. You can log ad-hoc support requests using our IT Support Request Form or by calling +91 7796852335 directly.',
      },
    ],
  },
];

export function getSupportServiceBySlug(slug: string): SupportServiceItem | undefined {
  return SUPPORT_SERVICES.find((s) => s.slug === slug);
}
