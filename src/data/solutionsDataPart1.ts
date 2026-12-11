import { SolutionService } from './solutionTypes';

export const SOLUTIONS_PART_1: SolutionService[] = [
  {
    slug: 'epbx-intercommunication',
    path: '/solutions/epbx-intercommunication/',
    title: 'EPBX Intercommunication Solutions',
    shortTitle: 'EPBX Intercommunication',
    seoTitle: 'EPBX Intercommunication Solutions for Offices | LNK IT INFRA',
    metaDescription:
      'Structured office EPBX and IP-PBX intercommunication systems for desk extensions, call routing, IVR, and multi-floor voice connectivity.',
    heroEyebrow: 'Voice & Internal Telephony',
    heroSummary:
      'Reliable internal and external voice routing designed for multi-desk offices, reception desks, warehouses, and multi-floor facilities.',
    overviewParagraphs: [
      'Even in organizations that rely heavily on email and chat, immediate voice communication remains essential for reception desks, operations teams, security gates, and customer support staff. An EPBX or hybrid IP-PBX system connects internal extensions across floors while managing incoming outside lines through predictable routing rules.',
      'LNK IT INFRA plans, installs, and configures office intercommunication networks tailored to your desk layout, analog or SIP trunk availability, and call-handling workflows. Instead of tangled desk phone wiring and dropped transfers, your staff work with clear extension numbering, call-forwarding rules, and reliable ring groups.',
    ],
    variant: 'infrastructure',
    specPanelTitle: 'Telephony Architecture Scope',
    specPanelSubtitle: 'Core components configured during an office EPBX deployment.',
    specRows: [
      { label: 'Extension Topology', detail: 'Analog desk extensions, IP desk phones, or softphone clients mapped to departments.' },
      { label: 'Trunk Connectivity', detail: 'Support for standard PSTN lines, PRI circuits, or SIP trunking depending on telecom provider.' },
      { label: 'Call Flow Controls', detail: 'Auto-attendant greeting (IVR), time-of-day routing, hunt groups, and call pickup.' },
      { label: 'Power Continuity', detail: 'Dedicated UPS sizing for the PBX chassis so internal voice remains active during outages.' },
    ],
    problemsAddressed: [
      {
        title: 'Unanswered Reception & Missed Transfers',
        detail: 'Incoming business calls ring at a single desk with no structured rollover when reception is busy or away.',
      },
      {
        title: 'Disconnected Floors or Warehouses',
        detail: 'Staff rely on personal mobile calls to reach the dispatch desk, warehouse floor, or security cabin.',
      },
      {
        title: 'Unorganized Voice Cabling',
        detail: 'Legacy telephone wires spliced into junction boxes create static noise, crosstalk, and time-consuming troubleshooting.',
      },
    ],
    capabilities: [
      {
        title: 'Hybrid & IP-PBX Provisioning',
        detail: 'Deployment of traditional analog intercom systems or IP-based voice systems integrated into your existing structured LAN.',
      },
      {
        title: 'Auto-Attendant & Department Routing',
        detail: 'Configure concise welcome menus and ring groups so callers reach accounts, sales, or support without manual bottlenecks.',
      },
      {
        title: 'Multi-Site Extension Linking',
        detail: 'Connect branch office phone extensions over secure VPN links where network bandwidth permits.',
      },
      {
        title: 'Call Logging & Extension Audits',
        detail: 'Clear numbering plans, labeled Krone or patch terminations, and basic call detail record reporting.',
      },
    ],
    keyFeatures: [
      'Departmental extension numbering and speed-dial directories',
      'Day and night routing profiles for after-hours call handling',
      'Call transfer, hold, conference bridging, and pickup groups',
      'Optional call recording storage aligned with internal policy',
      'Clean voice-grade termination inside central rack enclosures',
      'Battery backup integration for uninterrupted internal calling',
    ],
    businessApplications: [
      {
        sector: 'Corporate & Admin Offices',
        useCase: 'Connect executive cabins, reception, finance, and HR desks with automated call queuing.',
      },
      {
        sector: 'Clinics & Diagnostic Centers',
        useCase: 'Route appointment desk calls cleanly to labs, billing counters, and consultation rooms.',
      },
      {
        sector: 'Manufacturing & Warehouses',
        useCase: 'Link security gates, loading bays, shop-floor supervisors, and dispatch offices over dedicated extensions.',
      },
    ],
    implementationApproach: [
      {
        phase: '01',
        title: 'Call Flow & Extension Survey',
        detail: 'Document existing outside lines, required desk extensions, special ring rules, and physical cable routes.',
      },
      {
        phase: '02',
        title: 'Voice Cabling & Hardware Mounting',
        detail: 'Install PBX hardware inside ventilated cabinets and run labeled voice pairs or PoE data drops to each desk.',
      },
      {
        phase: '03',
        title: 'Dial-Plan Programming & Handover',
        detail: 'Configure IVR greetings, extension permissions, and failover routing, followed by extension directory documentation.',
      },
    ],
    relatedSlugs: ['structured-lan-cabling', 'networking-solutions', 'cctv-surveillance'],
    faqs: [
      {
        question: 'Can EPBX extensions work alongside existing Ethernet LAN cabling?',
        answer:
          'Yes. IP-PBX desk phones can share structured Cat6 cabling using PoE switches and separate voice VLANs, while traditional analog extensions use dedicated voice pairs terminated cleanly in the central rack.',
      },
      {
        question: 'Can we keep our existing landline numbers when upgrading to a modern PBX?',
        answer:
          'Yes. Your existing telecom lines or PRI/SIP trunks terminate directly into the PBX interface without requiring a change to your published customer phone numbers.',
      },
      {
        question: 'What happens to internal intercom calls during a power cut?',
        answer:
          'When connected to a dedicated UPS or office inverter circuit, the PBX unit keeps internal extensions operational so teams can communicate across floors even during utility outages.',
      },
    ],
  },
  {
    slug: 'networking-solutions',
    path: '/solutions/networking-solutions/',
    title: 'Enterprise Networking Solutions',
    shortTitle: 'Networking Solutions',
    seoTitle: 'Business Networking & Wi-Fi Solutions | LNK IT INFRA',
    metaDescription:
      'Managed switching, routing, VLAN segmentation, dual-ISP failover, and commercial office Wi-Fi engineered for stable business operations.',
    heroEyebrow: 'Switching, Routing & Wi-Fi',
    heroSummary:
      'Predictable wired and wireless connectivity built around proper subnetting, traffic isolation, dual-WAN resilience, and clean rack topology.',
    overviewParagraphs: [
      'Slow file transfers, intermittent video calls, and Wi-Fi dead zones usually stem from ad-hoc networking—daisy-chained consumer switches, flat IP subnets, and uncoordinated access points competing on the same wireless channels.',
      'We design office and multi-floor networks from the core outward. By combining managed switches, structured VLAN segmentation, dual-ISP failover routing, and properly surveyed wireless access points, your daily cloud applications, ERP tools, and VoIP sessions run without unexpected stalls.',
    ],
    variant: 'infrastructure',
    specPanelTitle: 'Network Design Baseline',
    specPanelSubtitle: 'Foundational layers implemented in commercial network deployments.',
    specRows: [
      { label: 'Core & Access Switching', detail: 'Managed Gigabit or multi-gigabit switches with PoE+ power budgets for phones, cameras, and APs.' },
      { label: 'VLAN Segmentation', detail: 'Separate logical networks for staff workstations, guest Wi-Fi, IP surveillance, and VoIP.' },
      { label: 'WAN & Failover Routing', detail: 'Multi-WAN load balancing and automatic failover across primary and secondary fiber links.' },
      { label: 'Wireless Coverage', detail: 'Ceiling-mounted business access points with non-overlapping channels and unified SSID roaming.' },
    ],
    problemsAddressed: [
      {
        title: 'Single-ISP Internet Outages',
        detail: 'A single fiber cut halts billing, cloud CRM access, and client calls across the entire office.',
      },
      {
        title: 'Broadcast Storms & Flat Networks',
        detail: 'Uncontrolled guest devices, printers, and CCTV cameras share the same subnet as finance and server workloads.',
      },
      {
        title: 'Wi-Fi Dropouts While Walking Between Rooms',
        detail: 'Consumer repeaters create duplicate SSIDs that force laptops and phones to drop connections between zones.',
      },
    ],
    capabilities: [
      {
        title: 'Managed Switch Fabric & Uplinks',
        detail: 'Configure link aggregation (LACP), Spanning Tree protection, and fiber SFP+ uplinks between floor racks.',
      },
      {
        title: 'Multi-WAN Load Balancing',
        detail: 'Combine two independent broadband or leased lines with automated health checks and traffic policies.',
      },
      {
        title: 'Commercial Wi-Fi Planning',
        detail: 'Map wall materials and seating density to place access points where signal-to-noise ratios stay strong.',
      },
      {
        title: 'Remote Branch Site-to-Site Connectivity',
        detail: 'Establish encrypted tunnels connecting headquarters servers with satellite offices or warehouses.',
      },
    ],
    keyFeatures: [
      'Role-based VLAN isolation for staff, guests, IoT, and servers',
      'Quality of Service (QoS) prioritization for voice and video meetings',
      'Centralized wireless controller management with seamless roaming',
      'Dual-ISP automated failover configuration',
      'Full IP allocation chart and rack port map delivered at handover',
      'SNMP readiness for proactive interface and uptime monitoring',
    ],
    businessApplications: [
      {
        sector: 'Multi-Team Offices & Coworking Floors',
        useCase: 'Handle high concurrent laptop and mobile sessions with isolated client VLANs and captive portals.',
      },
      {
        sector: 'Engineering & Design Studios',
        useCase: 'Deliver sustained Gigabit/10G local throughput between workstations and central NAS/file servers.',
      },
      {
        sector: 'Retail & Warehousing Facilities',
        useCase: 'Maintain uninterrupted barcode scanner, POS terminal, and billing desk connectivity across large floorplates.',
      },
    ],
    implementationApproach: [
      {
        phase: '01',
        title: 'Traffic & Floorplan Audit',
        detail: 'Evaluate ISP circuits, endpoint counts, wall attenuation, and internal server throughput requirements.',
      },
      {
        phase: '02',
        title: 'IP Schema & Rack Configuration',
        detail: 'Pre-configure switches, VLAN tables, and router failover rules off-site to minimize office downtime.',
      },
      {
        phase: '03',
        title: 'Cutover, RF Verification & Documentation',
        detail: 'Deploy hardware during scheduled windows, test failover paths, verify Wi-Fi roaming, and deliver topology records.',
      },
    ],
    relatedSlugs: ['structured-lan-cabling', 'it-security', 'server-management'],
    faqs: [
      {
        question: 'Why should we use managed switches instead of unmanaged plug-and-play switches?',
        answer:
          'Managed switches allow VLAN segmentation, loop protection, PoE port scheduling, and port-level diagnostics—preventing a single faulty cable or unauthorized device from taking down the entire office LAN.',
      },
      {
        question: 'Will dual-ISP failover happen automatically without someone unplugging cables?',
        answer:
          'Yes. When configured on a multi-WAN router or firewall, link health probes detect upstream drops within seconds and route outbound traffic through the backup ISP automatically.',
      },
      {
        question: 'Can our guest Wi-Fi be kept completely separate from internal servers?',
        answer:
          'Yes. Guest Wi-Fi runs on an isolated VLAN with client isolation enabled and firewall rules blocking any lateral traffic toward office computers, printers, or NAS storage.',
      },
    ],
  },
  {
    slug: 'it-security',
    path: '/solutions/it-security/',
    title: 'IT Security Solutions',
    shortTitle: 'IT Security Solutions',
    seoTitle: 'Business IT Security & Firewall Solutions | LNK IT INFRA',
    metaDescription:
      'Layered business cybersecurity covering perimeter firewalls, encrypted remote VPN access, endpoint protection, and network access policies.',
    heroEyebrow: 'Perimeter & Endpoint Defense',
    heroSummary:
      'Practical, layered security controls protecting company networks, remote employees, and sensitive files from unauthorized access and ransomware.',
    overviewParagraphs: [
      'Security incidents rarely exploit exotic vulnerabilities; most stem from exposed remote desktop ports, unsegmented Wi-Fi networks, weak employee credentials, or outdated endpoint protection. Relying solely on a basic ISP modem leaves internal business systems directly exposed.',
      'LNK IT INFRA implements practical defense-in-depth tailored to small and mid-sized businesses: next-generation perimeter firewalls, encrypted remote VPNs, centralized endpoint policy enforcement, and strict least-privilege network rules.',
    ],
    variant: 'security',
    specPanelTitle: 'Layered Risk & Control Matrix',
    specPanelSubtitle: 'Practical security boundaries enforced across office and remote endpoints.',
    specRows: [
      { label: 'Perimeter Inspection', detail: 'Stateful firewall policies, intrusion prevention, and outbound web category filtering.' },
      { label: 'Remote Access Security', detail: 'Encrypted SSL/IPsec VPNs replacing insecure public RDP port forwarding.' },
      { label: 'Endpoint Hygiene', detail: 'Centrally managed anti-malware, OS patch compliance, and USB storage control policies.' },
      { label: 'Internal Segmentation', detail: 'Firewall rules blocking lateral movement between guest zones, IoT cameras, and core servers.' },
    ],
    problemsAddressed: [
      {
        title: 'Exposed Remote Desktop & Server Ports',
        detail: 'Direct port forwarding for Tally, ERP, or file shares invites automated brute-force attacks and ransomware.',
      },
      {
        title: 'Unmanaged Personal Devices on Office Wi-Fi',
        detail: 'Unverified laptops and mobile phones connecting to the main office network introduce malware risks.',
      },
      {
        title: 'Lack of Visibility Into Security Alerts',
        detail: 'Individual antivirus installations on standalone PCs expire silently without notifying IT administrators.',
      },
    ],
    capabilities: [
      {
        title: 'Next-Gen Firewall Deployment',
        detail: 'Configure deep packet inspection, application controls, geo-IP filtering, and intrusion detection at your network edge.',
      },
      {
        title: 'Secure Remote Workforce VPN',
        detail: 'Enable encrypted remote access for hybrid staff and directors without exposing internal servers to the public internet.',
      },
      {
        title: 'Centralized Endpoint Management',
        detail: 'Roll out centrally monitored endpoint security policies with automated alert notifications and device quarantine controls.',
      },
      {
        title: 'Hardening & Access Reviews',
        detail: 'Audit open ports, disable unused services, enforce strong administrative credentials, and establish backup isolation.',
      },
    ],
    keyFeatures: [
      'Elimination of open public RDP and SMB ports',
      'Multi-factor authentication readiness for remote VPN access',
      'Web filtering and malicious domain blocking at gateway level',
      'Central dashboard visibility for workstation security status',
      'Isolated VLAN policies for CCTV, printers, and visitor Wi-Fi',
      'Alignment with regular offline/immutable data backup schedules',
    ],
    businessApplications: [
      {
        sector: 'Accounting, Legal & Advisory Firms',
        useCase: 'Protect client financial statements, tax filings, and confidential contracts from unauthorized access.',
      },
      {
        sector: 'Multi-Branch Organizations',
        useCase: 'Link headquarters and regional offices through encrypted site-to-site tunnels with consistent firewall rules.',
      },
      {
        sector: 'Hybrid Workforces',
        useCase: 'Provide travelling managers and remote staff controlled VPN access to internal ERP and document repositories.',
      },
    ],
    implementationApproach: [
      {
        phase: '01',
        title: 'Attack-Surface & Policy Assessment',
        detail: 'Inspect existing firewall rules, open ports, remote login methods, and endpoint protection status.',
      },
      {
        phase: '02',
        title: 'Firewall & Endpoint Rollout',
        detail: 'Deploy gateway security rules, migrate remote users onto VPN access, and standardize endpoint policies.',
      },
      {
        phase: '03',
        title: 'Rule Verification & Staff Briefing',
        detail: 'Test external port closure, verify VPN logins, and share clear security hygiene guidelines with your team.',
      },
    ],
    relatedSlugs: ['data-backup', 'networking-solutions', 'server-management'],
    faqs: [
      {
        question: 'Does installing a business firewall eliminate the need for endpoint antivirus?',
        answer:
          'No. A firewall inspects traffic crossing network boundaries, whereas endpoint protection guards individual laptops when users work from home, cafés, or plug in external USB drives. Both layers work together.',
      },
      {
        question: 'How should our staff access office accounting software from home safely?',
        answer:
          'Never expose Remote Desktop (port 3389) directly to the internet. Instead, staff connect through an encrypted VPN hosted on the office firewall before opening internal applications.',
      },
      {
        question: 'Will security policies slow down legitimate business browsing?',
        answer:
          'Properly sized gateway hardware and clean rule ordering add minimal latency while filtering out risky domains, bandwidth-heavy non-work streams, and unauthorized background connections.',
      },
    ],
  },
  {
    slug: 'structured-lan-cabling',
    path: '/solutions/structured-lan-cabling/',
    title: 'Structured LAN Cabling',
    shortTitle: 'Structured LAN Cabling',
    seoTitle: 'Structured LAN Cabling & Rack Dressing | LNK IT INFRA',
    metaDescription:
      'TIA/EIA-aligned Cat6 and Cat6A structured LAN cabling, fiber backbones, patch panel termination, and clean server rack organization.',
    heroEyebrow: 'Physical Layer Infrastructure',
    heroSummary:
      'Neatly routed, labeled, and tested copper and fiber cabling systems that eliminate physical bottlenecks and simplify daily IT maintenance.',
    overviewParagraphs: [
      'Every network outage caused by a loose RJ45 crimp or unlabeled cable bundle wastes hours of engineering time. Most recurring LAN instability originates at the physical layer: bent cables without conduits, unshielded runs next to high-voltage electrical lines, or tangled switches sitting unsecured on shelves.',
      'We execute structured cabling installations using organized PVC/GI conduits, modular wall faceplates, rack-mounted patch panels, horizontal cable managers, and numbered patch cords. Every drop is traced, labeled at both ends, and verified before handover.',
    ],
    variant: 'infrastructure',
    specPanelTitle: 'Physical Cabling Standards',
    specPanelSubtitle: 'Materials and workmanship standards applied across office cabling projects.',
    specRows: [
      { label: 'Horizontal Runs', detail: 'Cat6 or Cat6A UTP/STP copper runs terminated on keystone jacks and 24/48-port patch panels.' },
      { label: 'Floor Backbones', detail: 'Single-mode or multi-mode optical fiber links with LIU enclosures connecting inter-floor racks.' },
      { label: 'Pathway Protection', detail: 'Dedicated PVC trunking, GI conduits, or cable trays routed clear of AC power interference.' },
      { label: 'Rack Dressing', detail: 'Velcro bundling, front/rear cable managers, earthing, and machine-printed port labels.' },
    ],
    problemsAddressed: [
      {
        title: 'Intermittent 100Mbps Link Drops',
        detail: 'Field-crimped plugs and crushed cables behind desks degrade Gigabit links down to sluggish 100Mbps speeds.',
      },
      {
        title: 'Spaghetti Server Racks',
        detail: 'Unlabeled patch cables crossing directly over switch ports make replacing a single device risky and slow.',
      },
      {
        title: 'Unplanned Office Expansion',
        detail: 'Running loose surface cables whenever a new employee joins creates tripping hazards and visual clutter.',
      },
    ],
    capabilities: [
      {
        title: 'New Office Cabling Execution',
        detail: 'End-to-end workstation, conference room, ceiling AP, printer, and CCTV PoE drop cabling during interior fit-outs.',
      },
      {
        title: 'Server Rack Cleanup & Re-Dressing',
        detail: 'Audit existing messy cabinets, re-terminate faulty jacks onto patch panels, trace active ports, and organize patch leads.',
      },
      {
        title: 'Optical Fiber Backbone Links',
        detail: 'Install inter-floor or inter-building fiber links with fusion splicing and rack-mounted LIU trays.',
      },
      {
        title: 'Port Mapping & Verification',
        detail: 'Verify continuity, pinout wiring order, and link speed across every faceplate before team move-in.',
      },
    ],
    keyFeatures: [
      'Standardized T568B keystone termination at desk faceplates and patch panels',
      'Color-coded patch cords separating data, VoIP, uplinks, and cameras',
      'Dedicated wall-mount or floor-standing lockable network racks',
      'Proper separation from high-voltage electrical lines and fluorescent ballasts',
      'Permanent port numbering scheme matching office seating layout',
      'As-built port schedule handed over upon project completion',
    ],
    businessApplications: [
      {
        sector: 'New Office Fit-Outs & Relocations',
        useCase: 'Coordinate directly with electrical and interior teams so concealed conduits and floor boxes align with workstations.',
      },
      {
        sector: 'Legacy Offices Upgrading to High-Speed LAN',
        useCase: 'Replace failing Cat5/loose wires with tested Cat6/Cat6A runs and tidy lockable patch cabinets.',
      },
      {
        sector: 'Schools, Labs & Training Centers',
        useCase: 'Wire high-density desktop labs with organized power and data trunking along workstations.',
      },
    ],
    implementationApproach: [
      {
        phase: '01',
        title: 'Site Walk & Drop Count',
        detail: 'Mark desk nodes, ceiling AP points, CCTV positions, and optimal rack locations on the floorplan.',
      },
      {
        phase: '02',
        title: 'Conduiting, Pulling & Termination',
        detail: 'Install protective pathways, pull slack-managed cables, and punch down patch panels and modular faceplates.',
      },
      {
        phase: '03',
        title: 'Testing, Labeling & Rack Dressing',
        detail: 'Test every drop for continuity and Gigabit negotiation, apply printed labels, and dress the cabinet.',
      },
    ],
    relatedSlugs: ['networking-solutions', 'epbx-intercommunication', 'cctv-surveillance'],
    faqs: [
      {
        question: 'Should we choose Cat6 or Cat6A cabling for a new office?',
        answer:
          'Cat6 supports Gigabit and short-range 10G speeds cleanly for standard offices, while Cat6A provides stronger shielding and full 100-meter 10GbE performance—ideal for high-density APs, media workflows, or longer-term infrastructure.',
      },
      {
        question: 'Can you clean up our existing messy server rack without disrupting daytime work?',
        answer:
          'Yes. We trace and label existing cables beforehand, prepare matched-length patch cords, and schedule the physical re-dressing over a weekend or evening maintenance window.',
      },
      {
        question: 'Why use patch panels and keystone jacks instead of crimping plugs directly onto wall cables?',
        answer:
          'Solid-core installation cable breaks easily when flexed. Terminating solid cable into fixed patch panels and wall jacks, then using flexible stranded patch cords at both ends, prevents intermittent link faults.',
      },
    ],
  },
  {
    slug: 'server-management',
    path: '/solutions/server-management/',
    title: 'Server Management Solutions',
    shortTitle: 'Server Management',
    seoTitle: 'On-Premise & Cloud Server Management | LNK IT INFRA',
    metaDescription:
      'Structured server provisioning, RAID storage configuration, OS patching, user directory controls, and proactive health monitoring.',
    heroEyebrow: 'Compute, Storage & Identity',
    heroSummary:
      'Disciplined server setup, permission governance, storage redundancy, and routine maintenance to keep core business applications reliable.',
    overviewParagraphs: [
      'Local file servers, ERP databases, accounting hosts, and domain controllers hold the operational core of an organization. Yet in many offices, servers are set up once and left unmonitored until a silent hard-drive failure, full disk volume, or unpatched vulnerability causes sudden downtime.',
      'LNK IT INFRA manages on-premise rack/tower servers, NAS storage, and virtualized host environments with clear architectural discipline: hardware RAID redundancy, role-based user access, structured OS patching, and continuous resource health checks.',
    ],
    variant: 'infrastructure',
    specPanelTitle: 'Server Governance Checklist',
    specPanelSubtitle: 'Core operational practices established across managed server environments.',
    specRows: [
      { label: 'Storage & Redundancy', detail: 'Configured RAID arrays (RAID 1/5/6/10) with SMART health tracking and hot-spare readiness.' },
      { label: 'Identity & Permissions', detail: 'Active Directory or centralized user groups enforcing least-privilege folder and app access.' },
      { label: 'Patch & Update Cycles', detail: 'Scheduled security updates tested and applied during planned off-hours windows.' },
      { label: 'Resource Telemetry', detail: 'Alerts for disk saturation, CPU spikes, memory pressure, and thermal warnings.' },
    ],
    problemsAddressed: [
      {
        title: 'Silent Disk Degradation',
        detail: 'A degraded RAID drive goes unnoticed for months until a second drive fails and takes down business data.',
      },
      {
        title: 'Uncontrolled Shared Folder Permissions',
        detail: 'Every employee has read/write/delete rights on shared network drives, increasing accidental deletion and ransomware blast radius.',
      },
      {
        title: 'Unplanned Reboots & Patch Surprises',
        detail: 'Automatic updates interrupt mid-day operations or reboot critical ERP services during peak hours.',
      },
    ],
    capabilities: [
      {
        title: 'Server Provisioning & Virtualization',
        detail: 'Configure clean host servers with isolated virtual machines separating file sharing, ERP databases, and web tools.',
      },
      {
        title: 'Directory & File Permission Architecture',
        detail: 'Structure user accounts, password policies, and department-level shared drive permissions.',
      },
      {
        title: 'Routine Maintenance & Log Review',
        detail: 'Monitor event logs, disk capacity growth, UPS shutdown integration, and service availability.',
      },
      {
        title: 'Hardware Lifecycle & Migration',
        detail: 'Plan smooth transitions from aging tower servers to modern rack hardware or virtualized environments.',
      },
    ],
    keyFeatures: [
      'Structured VM segmentation for clean application isolation',
      'Granular NTFS/SMB folder permissions by department role',
      'Automated UPS graceful-shutdown configuration during prolonged outages',
      'Scheduled patch management with pre-update snapshots',
      'Clear server inventory, IP, and service documentation',
      'Tight integration with automated off-site backup workflows',
    ],
    businessApplications: [
      {
        sector: 'Finance & Accounting Teams',
        useCase: 'Host multi-user accounting databases with predictable daily snapshots and controlled user login logs.',
      },
      {
        sector: 'Manufacturing & ERP Operations',
        useCase: 'Maintain high availability for local inventory, billing, and shop-floor scheduling databases.',
      },
      {
        sector: 'Architecture & CAD Teams',
        useCase: 'Serve large project asset libraries over fast local storage with clear versioning and folder access control.',
      },
    ],
    implementationApproach: [
      {
        phase: '01',
        title: 'Workload & Storage Audit',
        detail: 'Assess compute utilization, disk growth rate, active applications, and current single points of failure.',
      },
      {
        phase: '02',
        title: 'Hardening & Architecture Alignment',
        detail: 'Standardize user accounts, RAID alerts, UPS connectivity, and scheduled backup verification.',
      },
      {
        phase: '03',
        title: 'Ongoing Health Monitoring & Patching',
        detail: 'Track storage headroom, critical error logs, and scheduled security updates each month.',
      },
    ],
    relatedSlugs: ['data-backup', 'it-security', 'networking-solutions'],
    faqs: [
      {
        question: 'If our server uses RAID storage, do we still need separate backups?',
        answer:
          'Yes. RAID protects only against physical drive failure—it does not protect against accidental file deletion, database corruption, theft, fire, or ransomware encryption. Independent versioned backups are mandatory.',
      },
      {
        question: 'Can you help transition an aging physical server onto virtual machines without losing data?',
        answer:
          'Yes. We audit installed services, build the target virtual hosts in parallel, verify application behavior, and perform a planned cutover after hours.',
      },
      {
        question: 'How do you manage servers located in an office without a dedicated IT room?',
        answer:
          'We evaluate ventilation, dust protection, physical lock security, and dedicated UPS coverage first, or advise on relocating critical workloads to properly conditioned racks or hosted environments.',
      },
    ],
  },
  {
    slug: 'data-backup',
    path: '/solutions/data-backup/',
    title: 'Data Backup Solutions',
    shortTitle: 'Data Backup Solutions',
    seoTitle: 'Automated Business Data Backup & Recovery | LNK IT INFRA',
    metaDescription:
      'Automated 3-2-1 business data backup strategies, immutable snapshots, NAS replication, and verified restore testing.',
    heroEyebrow: 'Resilience & Disaster Recovery',
    heroSummary:
      'Automated, versioned, and restore-tested backup architectures that protect your critical records against hardware failure, human error, and ransomware.',
    overviewParagraphs: [
      'Copying files manually onto a USB hard drive once a week—and leaving it plugged into the same server—is not a backup strategy. When a drive fails or ransomware encrypts mapped folders, any attached USB drive is encrypted along with the server.',
      'We implement structured 3-2-1 backup policies: three copies of important data, stored on two different media types, with at least one isolated or off-site copy protected by immutable snapshots. Equally important, we test actual restore workflows so recovery time is known before an emergency occurs.',
    ],
    variant: 'security',
    specPanelTitle: '3-2-1 Recovery Architecture',
    specPanelSubtitle: 'How business-critical records are preserved across local and isolated tiers.',
    specRows: [
      { label: 'Tier 1: Fast Local Snapshots', detail: 'Frequent point-in-time snapshots on dedicated backup storage for quick single-file restores.' },
      { label: 'Tier 2: Isolated / Immutable Copy', detail: 'Write-once or air-gapped retention windows that cannot be altered by compromised endpoints.' },
      { label: 'Tier 3: Off-Site Replication', detail: 'Encrypted off-site or cloud vault replication guarding against physical office fire, theft, or flood.' },
      { label: 'Restore Verification', detail: 'Periodic scheduled test restores confirming file integrity and database usability.' },
    ],
    problemsAddressed: [
      {
        title: 'Untested or Silently Failing Backups',
        detail: 'Backup software displays an error months ago, leaving teams with zero usable restore points when needed.',
      },
      {
        title: 'Ransomware Reaching Connected Drives',
        detail: 'Always-mounted network shares or USB drives get encrypted alongside primary user laptops.',
      },
      {
        title: 'No Backup for Endpoint & Cloud SaaS Data',
        detail: 'Critical local laptops or cloud mailbox/drive data are deleted by departing staff with no retention policy.',
      },
    ],
    capabilities: [
      {
        title: 'Server & Database Image Backups',
        detail: 'Application-aware backups for file servers, ERP data stores, and virtual machines.',
      },
      {
        title: 'Workstation & Laptop Auto-Sync',
        detail: 'Silent scheduled synchronization of critical executive and engineering laptop folders to central backup vaults.',
      },
      {
        title: 'Immutable Retention Configuration',
        detail: 'Configure lock windows preventing deletion or modification of recent backup points even by compromised credentials.',
      },
      {
        title: 'Recovery Time & Drill Planning',
        detail: 'Define practical Recovery Point Objectives (RPO) and Recovery Time Objectives (RTO) aligned with business impact.',
      },
    ],
    keyFeatures: [
      'Automated daily/hourly schedules requiring zero manual staff intervention',
      'AES encryption for data in transit and at rest off-site',
      'Email alert notifications on missed or failed backup jobs',
      'Granular single-file restore alongside full system image recovery',
      'Clear retention tiers (daily, weekly, monthly checkpoints)',
      'Documented recovery runbook and scheduled test-restore validation',
    ],
    businessApplications: [
      {
        sector: 'Tax, Audit & Legal Practices',
        useCase: 'Maintain multi-month version histories so inadvertently overwritten documents or spreadsheets can be rolled back cleanly.',
      },
      {
        sector: 'Manufacturing & Billing Offices',
        useCase: 'Back up daily invoicing and inventory databases automatically before close-of-business and off-site overnight.',
      },
      {
        sector: 'Medical & Diagnostics Clinics',
        useCase: 'Preserve patient records, imaging indexes, and billing logs safely against local workstation failures.',
      },
    ],
    implementationApproach: [
      {
        phase: '01',
        title: 'Critical Data Inventory',
        detail: 'Identify every server, database, SaaS account, and key user laptop holding irreplaceable operational files.',
      },
      {
        phase: '02',
        title: 'Backup Tier & Retention Setup',
        detail: 'Configure local NAS targets, isolated credentials, encryption keys, and off-site replication schedules.',
      },
      {
        phase: '03',
        title: 'Alerting & Test Restore Sign-Off',
        detail: 'Verify automated alerts and perform a live sandbox restore of key files and database folders.',
      },
    ],
    relatedSlugs: ['server-management', 'it-security', 'networking-solutions'],
    faqs: [
      {
        question: 'Is syncing folders to a cloud drive the same as having a proper backup?',
        answer:
          'No. Real-time file sync replicates deletions and ransomware encryption immediately to the cloud. Dedicated backup systems preserve isolated, timestamped snapshots that let you roll back to clean historical versions.',
      },
      {
        question: 'How much internet bandwidth does off-site replication consume?',
        answer:
          'After the initial seed backup, incremental forever/deduplicated transfers upload only changed data blocks—and can be throttled during work hours or scheduled overnight.',
      },
      {
        question: 'How often should backup restores be tested?',
        answer:
          'Automated job status should be reviewed daily via alerts, while a practical sample file and database restore drill should be performed at least quarterly.',
      },
    ],
  },
];
