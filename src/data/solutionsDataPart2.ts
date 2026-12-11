import { SolutionService } from './solutionTypes';

export const SOLUTIONS_PART_2: SolutionService[] = [
  {
    slug: 'cctv-surveillance',
    path: '/solutions/cctv-surveillance/',
    title: 'CCTV Surveillance Systems',
    shortTitle: 'CCTV Surveillance Systems',
    seoTitle: 'Commercial IP CCTV Surveillance Systems | LNK IT INFRA',
    metaDescription:
      'High-definition IP CCTV camera networks, NVR storage sizing, PoE cabling, and secure multi-site remote viewing for offices and facilities.',
    heroEyebrow: 'Physical Security & Monitoring',
    heroSummary:
      'Engineered IP camera coverage, isolated PoE surveillance switching, calculated retention storage, and secure authorized remote monitoring.',
    overviewParagraphs: [
      'A surveillance camera system only helps when recorded footage is actually clear, searchable, and available when an incident needs review. Blind spots at entry gates, washed-out glare at loading bays, and undersized hard drives that overwrite footage after four days defeat the purpose of installation.',
      'We design commercial IP CCTV architectures around exact coverage angles, lighting dynamics, PoE network isolation, and multi-week NVR retention budgets. Cameras sit on a dedicated surveillance VLAN separated from office computers, while authorized managers view live or archived feeds securely.',
    ],
    variant: 'security',
    specPanelTitle: 'Surveillance Planning Parameters',
    specPanelSubtitle: 'Technical checks calculated before camera and NVR deployment.',
    specRows: [
      { label: 'Camera Optics & Placement', detail: 'Wide-dynamic-range (WDR) IP cameras matched to indoor corridors, gates, and low-light yards.' },
      { label: 'PoE Power & Cabling', detail: 'Dedicated PoE switching with UPS backup keeping cameras recording through power fluctuations.' },
      { label: 'Retention Calculation', detail: 'Surveillance-grade drive capacity sized for target days of continuous or motion-indexed recording.' },
      { label: 'Network Isolation', detail: 'Surveillance traffic segregated on its own VLAN with restricted remote viewing credentials.' },
    ],
    problemsAddressed: [
      {
        title: 'Blurry Entryway or Backlit Footage',
        detail: 'Incorrect lens focal lengths or lack of WDR compensation turn faces and license plates into unreadable silhouettes.',
      },
      {
        title: 'Short or Missing Video History',
        detail: 'Desktop-grade hard drives fail prematurely under 24/7 writes or overwrite footage sooner than compliance requires.',
      },
      {
        title: 'Insecure Default Camera Passwords',
        detail: 'Cameras connected directly to office routers with factory credentials create major security liabilities.',
      },
    ],
    capabilities: [
      {
        title: 'Site Field-of-View Mapping',
        detail: 'Walk entry gates, reception desks, server racks, corridors, and perimeter zones to specify exact dome or bullet angles.',
      },
      {
        title: 'NVR & Storage Architecture',
        detail: 'Configure multi-bay network video recorders with SMART alerts, RAID options where required, and clean rack mounting.',
      },
      {
        title: 'Secure Mobile & Guard-Desk Viewing',
        detail: 'Set up local monitor walls for security teams and encrypted mobile/desktop viewing for authorized management.',
      },
      {
        title: 'Existing Analog-to-IP Upgrades',
        detail: 'Assess legacy DVR/coaxial wiring and transition critical monitoring points smoothly to structured IP surveillance.',
      },
    ],
    keyFeatures: [
      'Structured Cat6 PoE cabling terminated inside lockable NVR racks',
      'Separate surveillance VLAN blocking unauthorized LAN access',
      'UPS backup protection covering both NVR and PoE switches',
      'Custom motion zones and smart playback event markers',
      'Role-based viewing permissions protecting employee privacy',
      'Periodic health checks verifying drive status and camera focus',
    ],
    businessApplications: [
      {
        sector: 'Warehouses & Dispatch Centers',
        useCase: 'Monitor loading docks, packing stations, and inventory aisles with crisp resolution for order verification.',
      },
      {
        sector: 'Offices & Server Rooms',
        useCase: 'Track visitor reception, main exits, and restricted server cabinet doors with timestamped retention.',
      },
      {
        sector: 'Showrooms & Clinics',
        useCase: 'Cover cash counters, waiting areas, and parking approaches clearly in varying daylight conditions.',
      },
    ],
    implementationApproach: [
      {
        phase: '01',
        title: 'Blind-Spot & Lighting Survey',
        detail: 'Inspect entrances, glare sources, mounting heights, and storage retention goals across the premises.',
      },
      {
        phase: '02',
        title: 'Conduit Cabling & Mounting',
        detail: 'Install weather-sealed outdoor conduits, mount cameras cleanly, and terminate PoE drops in the NVR rack.',
      },
      {
        phase: '03',
        title: 'NVR Hardening & Playback Verification',
        detail: 'Set unique admin credentials, calibrate motion zones, verify retention estimates, and demonstrate export tools.',
      },
    ],
    relatedSlugs: ['structured-lan-cabling', 'biometric-attendance', 'it-security'],
    faqs: [
      {
        question: 'Can we view office cameras remotely without opening unsafe router ports?',
        answer:
          'Yes. We configure encrypted VPN access or secure authenticated relay channels rather than leaving raw NVR ports exposed on the public internet.',
      },
      {
        question: 'How many days of recording can an NVR retain?',
        answer:
          'Retention depends on camera count, resolution, frame rate, codec compression, and drive capacity. We calculate exact storage requirements before procurement so you hit your target retention window (such as 30 or 60 days).',
      },
      {
        question: 'Do surveillance cameras stay active if someone unplugs office Wi-Fi?',
        answer:
          'Hardwired PoE IP cameras connect directly to dedicated PoE switches and the NVR on UPS backup, continuing local recording even if the internet link drops.',
      },
    ],
  },
  {
    slug: 'biometric-attendance',
    path: '/solutions/biometric-attendance/',
    title: 'Biometric Attendance Solutions',
    shortTitle: 'Biometric Attendance',
    seoTitle: 'Biometric Time-Attendance & Access Control | LNK IT INFRA',
    metaDescription:
      'Contactless facial, fingerprint, and RFID biometric attendance terminals integrated with shift rules, multi-branch sync, and payroll exports.',
    heroEyebrow: 'Workforce Time & Access Tracking',
    heroSummary:
      'Accurate employee punch capture, shift and overtime rules, and centralized multi-location attendance synchronization ready for HR payroll.',
    overviewParagraphs: [
      'Manual sign-in registers and disconnected USB attendance devices create repetitive payroll errors, delayed month-end reconciliation, and disputes over shift timings. When branches operate across multiple offices or sites, collecting attendance logs manually via pen drives slows down HR teams.',
      'LNK IT INFRA deploys networked biometric attendance systems combining contactless facial recognition, fingerprint, or RFID card verification with centralized attendance software. Punch logs sync directly over LAN or secure WAN links into a unified HR dashboard with customizable shift rosters and payroll export formats.',
    ],
    variant: 'infrastructure',
    specPanelTitle: 'Attendance Deployment Scope',
    specPanelSubtitle: 'Hardware, software, and network touchpoints in a biometric setup.',
    specRows: [
      { label: 'Verification Modes', detail: 'Facial recognition, optical/capacitive fingerprint, RFID proximity card, or PIN fallback.' },
      { label: 'Network Sync', detail: 'Static LAN IP or push-cloud sync connecting single or multi-branch terminals automatically.' },
      { label: 'Access Integration', detail: 'Optional electromagnetic door lock and exit-button relay integration at entry doors.' },
      { label: 'Payroll Export', detail: 'Structured CSV, Excel, or API feeds mapped to standard HR and payroll software formats.' },
    ],
    problemsAddressed: [
      {
        title: 'Buddy Punching & Register Inaccuracy',
        detail: 'Paper attendance sheets and shared RFID cards without biometric checks invite proxy check-ins.',
      },
      {
        title: 'Manual Pen-Drive Log Transfers',
        detail: 'HR staff spend hours every month downloading logs manually from disconnected devices at each door.',
      },
      {
        title: 'Complex Shift & Overtime Rules',
        detail: 'Rotational shifts, late-grace thresholds, and half-day deductions require tedious manual spreadsheet math.',
      },
    ],
    capabilities: [
      {
        title: 'Terminal Mounting & PoE/Power Wiring',
        detail: 'Install terminals at ergonomic heights near entry doors with concealed data/power conduits and battery backup.',
      },
      {
        title: 'Multi-Branch Real-Time Consolidation',
        detail: 'Route punches from satellite offices or warehouses directly into one central HR administration server.',
      },
      {
        title: 'Shift & Leave Policy Configuration',
        detail: 'Configure standard shifts, flexible hours, grace periods, weekly offs, and overtime calculation rules.',
      },
      {
        title: 'Door Access & Fail-Safe Locking',
        detail: 'Pair biometric terminals with electromagnetic locks, exit buttons, and emergency fire-alarm release integration.',
      },
    ],
    keyFeatures: [
      'Real-time punch synchronization over wired Ethernet or Wi-Fi',
      'Support for multi-shift, rotational, and flexible attendance policies',
      'Clean employee enrollment workflow with duplicate-prevention checks',
      'Automated daily/monthly summary reports for HR & payroll',
      'Offline device buffer storing thousands of logs during temporary LAN drops',
      'Optional integration with door access controllers and HR APIs',
    ],
    businessApplications: [
      {
        sector: 'Corporate & IT Offices',
        useCase: 'Combine reception door access control with automated daily attendance logs across departments.',
      },
      {
        sector: 'Factories & Shift-Based Units',
        useCase: 'Handle high-speed morning shift check-ins with contactless face/card recognition and shift overtime exports.',
      },
      {
        sector: 'Multi-Branch Clinics & Retail',
        useCase: 'Monitor staff punctuality across branch locations centrally from head-office HR dashboards.',
      },
    ],
    implementationApproach: [
      {
        phase: '01',
        title: 'Entry Flow & Shift Policy Mapping',
        detail: 'Confirm daily headcount per entry door, internet/LAN availability, and exact HR attendance calculation rules.',
      },
      {
        phase: '02',
        title: 'Device Installation & Network Setup',
        detail: 'Mount biometric terminals, wire door relays where required, and assign clean LAN connectivity.',
      },
      {
        phase: '03',
        title: 'Software Rules, Enrollment & Testing',
        detail: 'Import employee master list, enroll test users, verify payroll report outputs, and train HR administrators.',
      },
    ],
    relatedSlugs: ['cctv-surveillance', 'structured-lan-cabling', 'software-solutions'],
    faqs: [
      {
        question: 'What happens to attendance punches if our office internet goes down?',
        answer:
          'Biometric terminals store punches in internal non-volatile memory and automatically push buffered logs to the server as soon as connectivity returns.',
      },
      {
        question: 'Can attendance logs export directly into our existing payroll or HR system?',
        answer:
          'Yes. Standard Excel/CSV export templates can be matched to most payroll software, or automated API/database connectors can be built through our software customization team.',
      },
      {
        question: 'Which biometric method works best for dusty workshops or laboratories?',
        answer:
          'Contactless facial recognition combined with RFID card backup avoids fingerprint sensor wear and handles staff wearing gloves or working in industrial environments cleanly.',
      },
    ],
  },
  {
    slug: 'web-application-customization',
    path: '/solutions/web-application-customization/',
    title: 'Web Application Customization',
    shortTitle: 'Web App Customization',
    seoTitle: 'Custom Web Application & Portal Development | LNK IT INFRA',
    metaDescription:
      'Tailored internal web portals, customer dashboards, role-based workflows, and custom module extensions built cleanly for real business operations.',
    heroEyebrow: 'Custom Portals & Business Web Apps',
    heroSummary:
      'Adapt existing web systems or build focused internal portals, vendor dashboards, and client workflows tailored to how your team actually works.',
    overviewParagraphs: [
      'Off-the-shelf web tools often force teams to adapt their real operations around rigid screens, or leave staff exporting spreadsheets back and forth between systems. Conversely, building an oversized custom suite from scratch when only specific modules are needed wastes time and budget.',
      'We build focused web application customizations—role-based internal dashboards, dealer or client portals, custom approval screens, reporting modules, and clean front-end extensions—that integrate with your existing databases and APIs without unnecessary complexity.',
    ],
    variant: 'software',
    specPanelTitle: 'Application Engineering Focus',
    specPanelSubtitle: 'Core software engineering standards applied to custom web modules.',
    specRows: [
      { label: 'Frontend Architecture', detail: 'Responsive React / TypeScript interfaces with clear forms, tables, and accessible controls.' },
      { label: 'Access Control', detail: 'Role-based permissions separating admin, operations, accounts, and external partner views.' },
      { label: 'API & Data Integration', detail: 'REST/webhook integrations synchronizing records cleanly with ERP, CRM, or database backends.' },
      { label: 'Maintainable Codebase', detail: 'Clean modular structure, input validation, audit trails, and clear deployment documentation.' },
    ],
    problemsAddressed: [
      {
        title: 'Spreadsheet-Driven Operational Tracking',
        detail: 'Sales approvals, service tickets, or dispatch updates live inside fragile shared spreadsheets with version conflicts.',
      },
      {
        title: 'Rigid Off-The-Shelf Dashboards',
        detail: 'Existing software handles accounting well but lacks custom customer portals, quotation builders, or field-update forms.',
      },
      {
        title: 'Duplicate Manual Data Entry',
        detail: 'Staff re-key identical customer and order details manually across two disconnected web portals.',
      },
    ],
    capabilities: [
      {
        title: 'Internal Operations & Admin Portals',
        detail: 'Build browser-based workspaces for job tracking, dispatch logs, document verification, and management visibility.',
      },
      {
        title: 'Client, Dealer & Vendor Dashboards',
        detail: 'Give external partners secure logins to submit requests, track order status, or download approved documents.',
      },
      {
        title: 'Custom Form & Approval Modules',
        detail: 'Design multi-step digital forms with conditional logic, PDF/print summaries, and clear manager sign-off logs.',
      },
      {
        title: 'Legacy Web Interface Modernization',
        detail: 'Refresh slow, non-responsive internal web tools into clean, mobile-friendly interfaces without disrupting core data.',
      },
    ],
    keyFeatures: [
      'Responsive browser experience across desktop, tablet, and field mobile screens',
      'Strict client and server-side form validation preventing incomplete entries',
      'Exportable structured reports (CSV/PDF) aligned with operational workflows',
      'Clean authentication and permission boundaries per user role',
      'REST API & webhook integrations with existing business tools',
      'Clear source organization and handover documentation',
    ],
    businessApplications: [
      {
        sector: 'B2B Distributors & Vendors',
        useCase: 'Provide dealer login portals for bulk order requests, invoice lookups, and warranty claim submissions.',
      },
      {
        sector: 'Service & Field-Operations Teams',
        useCase: 'Replace paper job sheets with a mobile-friendly web app capturing site checklists and completion updates.',
      },
      {
        sector: 'Training & Consulting Firms',
        useCase: 'Manage client onboarding forms, document uploads, and milestone tracking inside one branded web portal.',
      },
    ],
    implementationApproach: [
      {
        phase: '01',
        title: 'Workflow & Data Model Mapping',
        detail: 'Document user roles, current bottlenecks, existing APIs, and exact screen-by-screen functional scope.',
      },
      {
        phase: '02',
        title: 'UI Prototyping & Modular Build',
        detail: 'Design clean screens, build validated components, and wire database or API connections incrementally.',
      },
      {
        phase: '03',
        title: 'UAT Testing, Deployment & Handover',
        detail: 'Validate edge cases with your team on staging before deploying to production with user guidance.',
      },
    ],
    relatedSlugs: ['business-automation', 'software-solutions', 'networking-solutions'],
    faqs: [
      {
        question: 'Can you customize modules around an existing database or ERP instead of rebuilding everything?',
        answer:
          'Yes. Most web application customizations connect via APIs or clean middleware tables to your existing backend so core accounting and historical records remain untouched.',
      },
      {
        question: 'How do you handle user permissions in custom portals?',
        answer:
          'We design explicit role definitions during scoping so staff, managers, and external partners only see and edit the records relevant to their responsibilities.',
      },
      {
        question: 'Will custom web portals work properly on mobile devices for field staff?',
        answer:
          'Yes. Every interface is developed mobile-first with accessible form inputs, responsive tables, and clean touch targets.',
      },
    ],
  },
  {
    slug: 'business-automation',
    path: '/solutions/business-automation/',
    title: 'Business Automation Solutions',
    shortTitle: 'Business Automation',
    seoTitle: 'Business Process & Workflow Automation | LNK IT INFRA',
    metaDescription:
      'Automate repetitive lead routing, approvals, invoice notifications, data sync, and operational alerts across your business software stack.',
    heroEyebrow: 'Process & Workflow Automation',
    heroSummary:
      'Eliminate manual copy-pasting, delayed handoffs, and missed follow-ups by connecting forms, email, CRM, and internal tools into reliable automated flows.',
    overviewParagraphs: [
      'Growing teams often lose hours every day to routine coordination tasks: copying website enquiries into spreadsheets, emailing managers for routine approvals, generating recurring status reminders, or updating billing teams when a job completes.',
      'LNK IT INFRA designs practical workflow automations connecting your web forms, CRM, accounting notifications, internal chat, and document tools. Every automation includes error logging and clear human fallback so processes remain transparent and controllable.',
    ],
    variant: 'software',
    specPanelTitle: 'Automation Design Principles',
    specPanelSubtitle: 'How reliable operational workflows are structured and monitored.',
    specRows: [
      { label: 'Trigger & Event Capture', detail: 'Website enquiry forms, status updates, scheduled timers, or webhook events.' },
      { label: 'Conditional Routing', detail: 'Route requests automatically by department, product line, region, or urgency level.' },
      { label: 'Cross-System Sync', detail: 'Push clean structured payloads between CRM, spreadsheets, email alerts, and ERP tools.' },
      { label: 'Audit & Failure Alerts', detail: 'Execution logs and instant error notifications if any external API stops responding.' },
    ],
    problemsAddressed: [
      {
        title: 'Delayed Enquiry Follow-Ups',
        detail: 'Website or ad enquiries sit inside an inbox unnoticed instead of reaching the right sales person immediately.',
      },
      {
        title: 'Manual Copy-Paste Across Apps',
        detail: 'Operations staff re-type identical customer, order, and invoice details across three different tools.',
      },
      {
        title: 'No Visibility Into Bottlenecks',
        detail: 'Approvals stall in long email threads with no timestamped record of pending tasks.',
      },
    ],
    capabilities: [
      {
        title: 'Lead & Enquiry Routing Pipelines',
        detail: 'Capture enquiries from websites and forms, assign owners automatically, log CRM records, and trigger instant alerts.',
      },
      {
        title: 'Document & Approval Workflows',
        detail: 'Automate quote generation, purchase approval requests, and signed-off status notifications.',
      },
      {
        title: 'Scheduled Reporting & Digests',
        detail: 'Compile daily or weekly operational summaries from live system records and deliver them automatically to management.',
      },
      {
        title: 'API & Webhook Integration',
        detail: 'Connect SaaS platforms and on-premise web tools securely using authenticated REST APIs and scheduled jobs.',
      },
    ],
    keyFeatures: [
      'Automated validation and deduplication before writing records',
      'Clean separation between business rules and system connectors',
      'Failure notifications ensuring silent workflow drops never go unnoticed',
      'Human-in-the-loop approval checkpoints where judgment is needed',
      'Clear documentation mapping every trigger, filter, and destination',
      'Incremental rollout starting with highest-time-saving workflows first',
    ],
    businessApplications: [
      {
        sector: 'Sales & Service Organizations',
        useCase: 'Route inbound customer requests immediately to the relevant specialist with automated acknowledgement.',
      },
      {
        sector: 'Operations & Logistics Teams',
        useCase: 'Trigger dispatch alerts, status notifications, and invoice readiness checklists automatically upon milestone updates.',
      },
      {
        sector: 'HR & Administration',
        useCase: 'Standardize employee onboarding checklists across IT account setup, biometric enrollment, and hardware issuance.',
      },
    ],
    implementationApproach: [
      {
        phase: '01',
        title: 'Manual Bottleneck Audit',
        detail: 'Shadow existing repetitive tasks, map tool APIs available, and prioritize high-return automations.',
      },
      {
        phase: '02',
        title: 'Pipeline Build & Edge-Case Handling',
        detail: 'Construct integrations with retry logic, input sanitation, and non-destructive test runs.',
      },
      {
        phase: '03',
        title: 'Live Deployment & Monitoring',
        detail: 'Activate production triggers, validate real record flow, and establish failure-alert routing.',
      },
    ],
    relatedSlugs: ['web-application-customization', 'software-solutions', 'it-security'],
    faqs: [
      {
        question: 'Do we have to replace our existing CRM or accounting software to automate workflows?',
        answer:
          'No. We inspect the APIs, webhooks, or structured export/import capabilities of your existing tools first and build integrations around them.',
      },
      {
        question: 'What happens if an automated workflow encounters missing or malformed data?',
        answer:
          'Every workflow includes validation rules and an alert path that flags incomplete payloads for human review instead of writing corrupted records.',
      },
      {
        question: 'How should a business start with automation without disrupting daily work?',
        answer:
          'Start with one self-contained, repetitive bottleneck—such as enquiry capture and routing—verify stability in production, and then expand step by step.',
      },
    ],
  },
  {
    slug: 'software-solutions',
    path: '/solutions/software-solutions/',
    title: 'Software Solutions & Integration',
    shortTitle: 'Software Solutions',
    seoTitle: 'Business Software Solutions & Integration | LNK IT INFRA',
    metaDescription:
      'Evaluation, deployment, configuration, and cross-system integration of business productivity, CRM, ERP, and operational software.',
    heroEyebrow: 'Business Applications & Integration',
    heroSummary:
      'Aligning business software tools—email suites, CRM, billing, inventory, and collaboration platforms—into a cohesive operational stack.',
    overviewParagraphs: [
      'Buying business software licenses is only the first step. Without structured configuration, user permission mapping, data import cleanup, and integration with your existing IT infrastructure, teams end up using a fraction of what they pay for.',
      'LNK IT INFRA helps businesses select, deploy, configure, and connect software solutions cleanly across endpoints and departments. From email and collaboration suites to billing, inventory, CRM, and endpoint tools, we align software behavior with your actual operational rules.',
    ],
    variant: 'software',
    specPanelTitle: 'Software Implementation Scope',
    specPanelSubtitle: 'Key layers managed across business software rollouts.',
    specRows: [
      { label: 'Environment Readiness', detail: 'Verify workstation specs, server/cloud prerequisites, and network firewall rules prior to install.' },
      { label: 'Configuration & Migration', detail: 'Cleanly import master data, configure user roles, and establish structured folder/record hierarchies.' },
      { label: 'System Integration', detail: 'Connect email notifications, authentication, backup jobs, and reporting exports across apps.' },
      { label: 'User Adoption Support', detail: 'Provide clear role-based usage guides and post-deployment troubleshooting assistance.' },
    ],
    problemsAddressed: [
      {
        title: 'Disconnected Software Silos',
        detail: 'Sales, inventory, billing, and support teams work inside separate tools that never share customer context.',
      },
      {
        title: 'Underutilized Subscriptions',
        detail: 'Businesses pay for overlapping software features because nobody mapped actual requirements before onboarding.',
      },
      {
        title: 'Messy Data Migrations',
        detail: 'Switching tools leaves behind duplicate contacts, broken formatting, and missing historical invoices.',
      },
    ],
    capabilities: [
      {
        title: 'Requirement-Led Software Evaluation',
        detail: 'Assess workflow fit, user count licensing, local vs cloud hosting trade-offs, and integration paths objectively.',
      },
      {
        title: 'Clean Rollout & Data Import',
        detail: 'Cleanse CSV/spreadsheet master records, map fields accurately, and run parallel validation checks before cutover.',
      },
      {
        title: 'Cross-Tool Integration',
        detail: 'Link email authentication (SPF/DKIM/DMARC), calendar sync, form capture, and backup policies reliably.',
      },
      {
        title: 'Ongoing Configuration & Support',
        detail: 'Handle permission updates, new employee onboarding templates, and periodic configuration reviews.',
      },
    ],
    keyFeatures: [
      'Unbiased evaluation focused on workflow fit rather than unnecessary complexity',
      'Clean authentication and domain DNS configuration for business email suites',
      'Structured user role templates for fast team onboarding and offboarding',
      'Integration readiness with backup, firewall, and endpoint policies',
      'Clear handover documentation covering admin controls and billing tiers',
      'Coordination with custom development when standard features need extension',
    ],
    businessApplications: [
      {
        sector: 'Growing SMEs Consolidating Spreadsheets',
        useCase: 'Transition disconnected customer and billing spreadsheets into structured CRM and accounting applications.',
      },
      {
        sector: 'Distributed Teams & Remote Staff',
        useCase: 'Standardize secure business email, shared document repositories, and access permissions across locations.',
      },
      {
        sector: 'Multi-Department Businesses',
        useCase: 'Align sales enquiry tracking, project delivery checklists, and accounts invoicing smoothly.',
      },
    ],
    implementationApproach: [
      {
        phase: '01',
        title: 'Stack Audit & Gap Analysis',
        detail: 'Inventory current software tools, overlapping licenses, data formats, and daily user pain points.',
      },
      {
        phase: '02',
        title: 'Structured Setup & Migration',
        detail: 'Configure permissions, clean master datasets, set domain/security policies, and link adjacent tools.',
      },
      {
        phase: '03',
        title: 'Team Handover & Stabilization',
        detail: 'Walk key department leads through workflows and refine configurations during initial production weeks.',
      },
    ],
    relatedSlugs: ['business-automation', 'web-application-customization', 'data-backup'],
    faqs: [
      {
        question: 'Can you help clean up messy customer spreadsheets before importing into new software?',
        answer:
          'Yes. Data normalization—deduplicating contacts, standardizing phone/email formats, and verifying required fields—is a standard part of our implementation workflow.',
      },
      {
        question: 'Do you assist with configuring business email domains and authentication records?',
        answer:
          'Yes. We configure MX, SPF, DKIM, and DMARC records carefully so business emails deliver reliably without landing in recipient spam folders.',
      },
      {
        question: 'What if standard software handles 85% of our needs and misses one specific workflow?',
        answer:
          'We bridge that remaining gap through targeted API integrations or lightweight custom web modules rather than forcing an expensive full-custom rebuild.',
      },
    ],
  },
];
