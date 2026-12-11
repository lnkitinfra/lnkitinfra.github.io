import { FAQSchemaItem } from '../utils/seo';

export interface ProductCategoryItem {
  slug: string;
  path: string;
  title: string;
  shortTitle: string;
  seoTitle: string;
  metaDescription: string;
  eyebrow: string;
  heroSummary: string;
  introParagraphs: string[];
  offerings: {
    name: string;
    scope: string;
    useCases: string[];
  }[];
  selectionGuidance: { criterion: string; guidance: string }[];
  deploymentIncluded: string[];
  relatedSlugs: string[];
  faqs: FAQSchemaItem[];
}

export const PRODUCT_CATEGORIES: ProductCategoryItem[] = [
  {
    slug: 'it-infrastructure',
    path: '/products/it-infrastructure/',
    title: 'IT Infrastructure Hardware Products',
    shortTitle: 'IT Infrastructure',
    seoTitle: 'IT Infrastructure Hardware & Equipment | LNK IT INFRA',
    metaDescription:
      'Business-grade servers, networking switches, routers, firewalls, CCTV surveillance, biometric attendance devices, and office computer systems.',
    eyebrow: 'Hardware & Physical Systems',
    heroSummary:
      'Requirement-matched enterprise hardware spanning servers, network switches, perimeter firewalls, CCTV systems, biometric terminals, and office workstations.',
    introParagraphs: [
      'Selecting IT hardware without checking workload concurrency, PoE power budgets, rack airflow, and future expansion often leaves businesses either overpaying for unused capacity or hitting bottlenecks within a year.',
      'LNK IT INFRA supplies and configures business-grade infrastructure components sized strictly around your user count, floor layout, security rules, and backup needs—without inflated vendor hype or mismatched consumer gear.',
    ],
    offerings: [
      {
        name: 'Servers & Network-Attached Storage (NAS)',
        scope: 'Tower and rack-mounted compute hosts plus multi-bay storage enclosures configured for hardware RAID and centralized file or ERP hosting.',
        useCases: [
          'Central accounting, ERP, and shared project file repositories',
          'Virtualization hosts isolating internal applications cleanly',
          'Dedicated local backup targets supporting 3-2-1 retention',
        ],
      },
      {
        name: 'Networking Devices, Routers & Managed Switches',
        scope: 'Multi-WAN business routers, Layer-2/Layer-3 managed switches, PoE+ distribution switches, and commercial ceiling Wi-Fi access points.',
        useCases: [
          'Dual-ISP automated failover across primary office internet lines',
          'VLAN traffic separation between staff, voice, surveillance, and guests',
          'PoE powering for access points, IP phones, and security cameras',
        ],
      },
      {
        name: 'Perimeter Firewall Equipment',
        scope: 'Hardware security appliances engineered for stateful packet filtering, intrusion prevention, web controls, and encrypted remote VPN tunnels.',
        useCases: [
          'Protecting office servers and endpoints from exposed WAN attacks',
          'Providing encrypted SSL/IPsec VPN access for hybrid and branch teams',
        ],
      },
      {
        name: 'CCTV & Biometric Attendance Equipment',
        scope: 'High-definition IP cameras, surveillance NVR units, PoE injectors/switches, and contactless facial or fingerprint attendance terminals.',
        useCases: [
          'Continuous multi-week entry, warehouse, and server-room monitoring',
          'Automated workforce attendance tracking and door access relays',
        ],
      },
      {
        name: 'Business Computer Systems & Peripherals',
        scope: 'Commercial desktops, business laptops, dual-monitor workstation setups, and line-interactive or online UPS units.',
        useCases: [
          'Standardized employee workstation rollouts across new offices',
          'Dedicated power protection for server racks and networking cabinets',
        ],
      },
    ],
    selectionGuidance: [
      { criterion: 'Sizing by Concurrency', guidance: 'Hardware specs are recommended based on simultaneous users, camera streams, or database I/O—not guesswork.' },
      { criterion: 'Power & Rack Planning', guidance: 'We verify PoE budgets, cabinet depth, earthing, and UPS runtime alongside equipment procurement.' },
      { criterion: 'Warranty & Lifecycle Clarity', guidance: 'Clear specification sheets, standard manufacturer warranty terms, and post-installation support readiness.' },
    ],
    deploymentIncluded: [
      'Pre-delivery requirement & capacity validation',
      'Bench staging, firmware updates, and base security configuration',
      'Physical rack mounting, clean cabling termination, and port labeling',
      'Administrator documentation and direct post-deployment handover',
    ],
    relatedSlugs: ['software-solutions', 'support', 'software-customization'],
    faqs: [
      {
        question: 'Why are product prices and model numbers not listed online?',
        answer:
          'Business infrastructure configurations vary widely depending on user headcount, port density, redundancy requirements, and current hardware supply. We prepare transparent, itemized quotations tailored to your verified requirement.',
      },
      {
        question: 'Do you configure and install the hardware you supply?',
        answer:
          'Yes. Rather than simply shipping boxed hardware, we stage, rack-mount, secure, label, and verify equipment inside your working environment.',
      },
      {
        question: 'Can we procure hardware alone for an internal IT team to deploy?',
        answer:
          'Yes. If you already have an internal IT team, we can supply verified hardware matched to your specification list alongside optional staging or configuration support.',
      },
    ],
  },
  {
    slug: 'software-solutions',
    path: '/products/software-solutions/',
    title: 'Software Solutions Products',
    shortTitle: 'Software Solutions',
    seoTitle: 'Business Software & Security Tools | LNK IT INFRA',
    metaDescription:
      'Business productivity applications, security and endpoint software, backup utilities, and infrastructure management tools tailored to operational workflows.',
    eyebrow: 'Applications & Security Licensing',
    heroSummary:
      'Productivity suites, endpoint security platforms, automated backup software, and infrastructure monitoring tools provisioned cleanly across your business.',
    introParagraphs: [
      'Licensing software piecemeal on individual employee credit cards creates shadow IT, lost accounts when staff leave, and security gaps across endpoints.',
      'We help organizations standardize on genuine business software categories—productivity and email collaboration, centralized endpoint security, backup orchestration, and network monitoring—with structured admin governance and renewal visibility.',
    ],
    offerings: [
      {
        name: 'Business Productivity & Collaboration Software',
        scope: 'Cloud email hosting on custom domains, shared document suites, calendar collaboration, and structured team communication platforms.',
        useCases: [
          'Professional @company.in email identity with SPF/DKIM/DMARC security',
          'Centralized document access controls across departments',
        ],
      },
      {
        name: 'Endpoint & Perimeter Security Software',
        scope: 'Centrally managed anti-malware, ransomware behavior protection, device control, and firewall security subscription modules.',
        useCases: [
          'Unified visibility across office desktops and remote employee laptops',
          'Enforcing USB restrictions and web protection policies centrally',
        ],
      },
      {
        name: 'Backup & Data Protection Software',
        scope: 'Automated file, server image, and cloud workload backup engines supporting versioned retention and encryption.',
        useCases: [
          'Daily automated snapshots for servers, accounting data, and laptops',
          'Off-site encrypted backup replication with failure notifications',
        ],
      },
      {
        name: 'Infrastructure Management & Remote Administration Tools',
        scope: 'Asset inventory, patch distribution, remote troubleshooting agents, and service uptime monitoring utilities.',
        useCases: [
          'Tracking OS patch status and hardware health across distributed workstations',
          'Authorized remote helpdesk access with clear session audit logs',
        ],
      },
    ],
    selectionGuidance: [
      { criterion: 'Right-Sized Tier Selection', guidance: 'Avoid paying for enterprise features your team never uses while securing core compliance and backup capabilities.' },
      { criterion: 'Central Ownership', guidance: 'All admin consoles and billing records remain registered under your organization’s primary domain.' },
      { criterion: 'Renewal Tracking', guidance: 'Structured renewal schedules prevent sudden security or email service expirations.' },
    ],
    deploymentIncluded: [
      'License count optimization against active staff roster',
      'Tenant creation, DNS domain verification, and admin hardening',
      'Client agent deployment and policy standardization across endpoints',
      'Administrator walkthrough and recovery-key documentation',
    ],
    relatedSlugs: ['software-customization', 'it-infrastructure', 'support'],
    faqs: [
      {
        question: 'Can you audit whether we are overpaying for unused software seats?',
        answer:
          'Yes. Before recommending renewals or new tools, we review active user lists, duplicate subscriptions, and actual feature usage so licensing matches real headcount.',
      },
      {
        question: 'Do we keep full administrative control of cloud software tenants?',
        answer:
          'Yes. Your company holds primary administrator ownership while we assist with setup, security hardening, and ongoing configuration.',
      },
      {
        question: 'Can you help configure security policies alongside software installation?',
        answer:
          'Yes. Installing software without configuring multi-factor authentication, role limits, and backup rules leaves gaps—we configure baseline security policies as standard practice.',
      },
    ],
  },
  {
    slug: 'software-customization',
    path: '/products/software-customization/',
    title: 'Software Customization Products & Modules',
    shortTitle: 'Software Customization',
    seoTitle: 'Software Customization, API & Workflow Modules | LNK IT INFRA',
    metaDescription:
      'Targeted software configuration, custom API integrations, workflow automation modules, and tailored web extensions built around your business stack.',
    eyebrow: 'Tailored Modules & Integrations',
    heroSummary:
      'Bridge functional gaps across your existing business software with focused customizations, API connectors, custom reports, and workflow modules.',
    introParagraphs: [
      'When two business applications refuse to share customer or order records automatically, staff compensate through repetitive manual exports and fragile spreadsheets.',
      'Our software customization category delivers focused configuration layers, middleware API bridges, custom data-entry portals, and reporting dashboards that extend what your existing stack can do cleanly.',
    ],
    offerings: [
      {
        name: 'Software Configuration & Rule Tuning',
        scope: 'Customizing fields, approval stages, user permission matrices, validation scripts, and printable templates inside existing platforms.',
        useCases: [
          'Aligning CRM stages and quote layouts with real sales approvals',
          'Enforcing mandatory fields so operations never receive incomplete job cards',
        ],
      },
      {
        name: 'API Integration Connectors',
        scope: 'Secure REST API and webhook integrations synchronizing data between websites, CRMs, inventory tools, and notification channels.',
        useCases: [
          'Automatically creating CRM enquiries from custom website forms',
          'Syncing attendance or order milestones across reporting databases',
        ],
      },
      {
        name: 'Workflow Integration & Automation Scripts',
        scope: 'Scheduled data sync jobs, automated alert digests, and rule-based task routing replacing repetitive spreadsheet steps.',
        useCases: [
          'Automated daily exception alerts for pending dispatches or renewals',
          'Structured PDF summary generation triggered from approved records',
        ],
      },
      {
        name: 'Custom Web Application Modules',
        scope: 'Lightweight React/TypeScript portals built specifically for dealer requests, service tracking, or internal operations.',
        useCases: [
          'External customer/vendor submission portals connected to internal records',
          'Department-specific tracking views simplified for rapid daily use',
        ],
      },
    ],
    selectionGuidance: [
      { criterion: 'Extend Before Rebuilding', guidance: 'We preserve core reliable systems and customize only the missing workflow or integration layer.' },
      { criterion: 'Clean API Hygiene', guidance: 'Authenticated endpoints, rate-limit handling, validation checks, and explicit error logs.' },
      { criterion: 'Maintainable Ownership', guidance: 'Readable, modular TypeScript/code deliverables documented cleanly for future internal or vendor teams.' },
    ],
    deploymentIncluded: [
      'Scoping workshop mapping existing software APIs and data schemas',
      'Staging/sandbox validation prior to live cutover',
      'Automated logging and failure notification setup',
      'Technical documentation covering fields, endpoints, and maintenance',
    ],
    relatedSlugs: ['software-solutions', 'support', 'it-infrastructure'],
    faqs: [
      {
        question: 'How do you determine if an existing software tool can be customized or integrated?',
        answer:
          'We examine its official API documentation, webhook capabilities, database access permissions, and export/import formats before committing to an architecture.',
      },
      {
        question: 'Will custom API bridges break if one software platform updates?',
        answer:
          'Using versioned official APIs, defensive schema validation, and failure alerts minimizes upgrade friction and notifies administrators immediately if an endpoint changes.',
      },
      {
        question: 'Can customization start with a single small integration before expanding?',
        answer:
          'Yes. Starting with one high-impact workflow lets your team validate real productivity gains before adding additional modules.',
      },
    ],
  },
  {
    slug: 'support',
    path: '/products/support/',
    title: 'Product Installation, Configuration & Lifecycle Support',
    shortTitle: 'Product Support',
    seoTitle: 'IT Product Installation & Lifecycle Support | LNK IT INFRA',
    metaDescription:
      'Professional installation, configuration, preventive maintenance, and responsive technical assistance for office hardware and business software.',
    eyebrow: 'Deployment & Technical Care',
    heroSummary:
      'End-to-end installation, configuration, preventive health maintenance, and technical troubleshooting ensuring supplied hardware and software perform reliably.',
    introParagraphs: [
      'Even well-chosen servers, firewalls, CCTV recorders, and business applications underperform if installed with factory default passwords, unorganized cables, or zero backup monitoring.',
      'LNK IT INFRA backs hardware and software deployments with disciplined setup, clear documentation, warranty coordination, and ongoing technical support options—both onsite and remotely.',
    ],
    offerings: [
      {
        name: 'Product Installation & Commissioning',
        scope: 'Physical rack installation, structured port termination, power/UPS verification, and neat workstation deployment.',
        useCases: [
          'Commissioning new office networks, servers, firewalls, and biometric units',
          'Safe cutover replacements of aging switches or routers with minimal interruption',
        ],
      },
      {
        name: 'Security & Policy Configuration',
        scope: 'Replacing factory defaults, establishing VLAN isolation, configuring firewall rules, and setting automated backup alerts.',
        useCases: [
          'Hardening newly purchased NVR, NAS, and gateway devices prior to go-live',
          'Standardizing workstation user profiles and endpoint security policies',
        ],
      },
      {
        name: 'Preventive Maintenance & Firmware Hygiene',
        scope: 'Scheduled hardware health inspections, thermal/fan checks, RAID status verification, and tested firmware updates.',
        useCases: [
          'Preventing silent disk degradation or overheating in office cabinets',
          'Keeping edge firewalls and Wi-Fi access points patched responsibly',
        ],
      },
      {
        name: 'Warranty Coordination & Technical Assistance',
        scope: 'Diagnostic troubleshooting to isolate faulty components, log vendor RMA claims cleanly, and minimize office disruption.',
        useCases: [
          'Rapid remote diagnosis for software, VPN, or printer configuration errors',
          'Hardware fault isolation and standby replacement planning under AMC',
        ],
      },
    ],
    selectionGuidance: [
      { criterion: 'Documented Handover', guidance: 'Every installed system comes with labeled ports, IP logs, and clear admin records owned by your company.' },
      { criterion: 'Remote + Field Flexibility', guidance: 'Fast remote diagnosis for software issues paired with dispatched onsite checks for physical faults.' },
      { criterion: 'Preventive Focus', guidance: 'Detecting failing fans, full disks, or skipped backups before sudden workdays halt.' },
    ],
    deploymentIncluded: [
      'Post-installation operational sign-off checklist',
      'User/administrator orientation for day-to-day handling',
      'Direct escalation paths via phone, email, and support request portal',
      'Optional transition into ongoing IT AMC maintenance plans',
    ],
    relatedSlugs: ['it-infrastructure', 'software-solutions', 'software-customization'],
    faqs: [
      {
        question: 'Can LNK IT INFRA support hardware we already purchased previously?',
        answer:
          'Yes. Through our IT Infrastructure Checkup and IT AMC Services, we regularly audit, document, and maintain existing multi-vendor office equipment.',
      },
      {
        question: 'Do we receive configuration backups and admin credentials after installation?',
        answer:
          'Always. Your business owns its infrastructure—we provide exported configuration backups, port maps, and administrative credentials upon completion.',
      },
      {
        question: 'How do we log a technical issue for installed equipment?',
        answer:
          'You can submit a ticket anytime using the IT Support Request Form on our IT Support page, email enquiry@lnkitinfra.in, or call +91 7796852335.',
      },
    ],
  },
];

export function getProductCategoryBySlug(slug: string): ProductCategoryItem | undefined {
  return PRODUCT_CATEGORIES.find((p) => p.slug === slug);
}
