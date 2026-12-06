export interface RouteSeoMeta {
  title: string;
  desc: string;
  h1: string;
}

export const SITE_ORIGIN = 'https://lnkitinfra.github.io';

export const ROUTE_SEO: Record<string, RouteSeoMeta> = {
  home: {
    title: 'LNK IT Infra | Office IT Infrastructure, Structured Cabling & Networking Solutions Pune',
    desc: 'LNK IT Infra provides end-to-end office IT infrastructure solutions in Pune. Structured cabling, commercial Wi-Fi 6, Next-Gen firewalls, server rooms, CCTV, and IT AMC support.',
    h1: 'LNK IT Infra — Enterprise Office IT Infrastructure & Networking in Pune',
  },
  about: {
    title: 'About Us | LNK IT Infra - Office IT Infrastructure Setup & Support in Pune',
    desc: 'Meet LNK IT Infra — backed by practical experience in structured cabling, servers, cyber defense, and turnkey office IT setups in Pune.',
    h1: 'About LNK IT Infra Pune',
  },
  products: {
    title: 'Enterprise IT Hardware Products | Sophos, Fortinet, SonicWall & Syntel - LNK IT Infra',
    desc: 'Supplying, installing, and configuring genuine Sophos, Fortinet, SonicWall, Syntel, Dell, HPE, and Cisco hardware in Pune with official warranty.',
    h1: 'Enterprise IT Hardware & Networking Products',
  },
  hardware: {
    title: 'Enterprise IT Hardware Products | Sophos, Fortinet, SonicWall & Syntel - LNK IT Infra',
    desc: 'Supplying, installing, and configuring genuine Sophos, Fortinet, SonicWall, Syntel, Dell, HPE, and Cisco hardware in Pune with official warranty.',
    h1: 'Enterprise IT Hardware & Networking Products',
  },
  services: {
    title: 'Office IT Services & AMC | Infrastructure Setup, Audits & Support in Pune - LNK IT Infra',
    desc: 'Explore 7 core IT services in Pune: Turnkey Infrastructure, Health Checkups & Cable Audits, Software Licensing, Project Management, Laptop Rentals, and IT AMC.',
    h1: 'Office IT Infrastructure Services & AMC in Pune',
  },
  solutions: {
    title: '8 Core Enterprise IT Solutions | Server, Security, Cabling & CCTV - LNK IT Infra',
    desc: '8 turnkey IT solutions in Pune: Server & Storage, IT Security Firewalls, Networking, Structured Cabling, Backup, CCTV, Biometric Attendance & Door Access.',
    h1: 'Enterprise IT Solutions in Pune',
  },
  'our-clients': {
    title: 'Our Clients & Recent IT Installations | LNK IT Infra Pune',
    desc: 'Discover how LNK IT Infra engineers reliable office networks, commercial Wi-Fi setups, and firewall defense for growing businesses in Pune.',
    h1: 'LNK IT Infra Client Case Studies & Installations',
  },
  'case-studies': {
    title: 'Our Clients & Recent IT Installations | LNK IT Infra Pune',
    desc: 'Discover how LNK IT Infra engineers reliable office networks, commercial Wi-Fi setups, and firewall defense for growing businesses in Pune.',
    h1: 'LNK IT Infra Client Case Studies & Installations',
  },
  amc: {
    title: 'Annual Maintenance Contracts (IT AMC) | Technical Support & Maintenance in Pune - LNK IT Infra',
    desc: 'Comprehensive office IT AMC plans in Pune with dedicated engineers, prompt on-site dispatch, preventive maintenance, and standby hardware support.',
    h1: 'IT Annual Maintenance Contracts (AMC) in Pune',
  },
  contact: {
    title: 'Contact LNK IT Infra | Pune Office & IT Support Hotline',
    desc: 'Contact LNK IT Infra engineers in Pune at +91 7796852335 or lnkitinfra@gmail.com for free office site surveys, network audits, and quotes.',
    h1: 'Contact LNK IT Infra Pune',
  },
  'services/cabling': {
    title: 'Structured Network Cabling Solutions Pune | Cat6, Cat6A & Fiber - LNK IT Infra',
    desc: 'Fluke-certified Cat6, Cat6A, and fiber optic structured cabling services for offices, IT parks, and commercial spaces in Pune.',
    h1: 'Structured Network Cabling Solutions in Pune',
  },
  'services/wifi': {
    title: 'Commercial Office Wi-Fi 6 Deployment Pune | Enterprise Wireless - LNK IT Infra',
    desc: 'Seamless high-density commercial Wi-Fi 6 setup, heat-mapping, guest captive portals, and VLAN wireless security for Pune offices.',
    h1: 'Commercial Office Wi-Fi 6 Solutions in Pune',
  },
  'services/firewall': {
    title: 'Next-Gen Firewall Setup Pune | Sophos XGS, Fortinet & SonicWall - LNK IT Infra',
    desc: 'Enterprise firewall configuration, VPN setup, intrusion prevention, and bandwidth management using Sophos, Fortinet, and SonicWall in Pune.',
    h1: 'Next-Gen Firewall & Network Security in Pune',
  },
  'services/datacenter': {
    title: 'Server Room & Datacenter Architecture Pune | Racks & UPS - LNK IT Infra',
    desc: 'End-to-end server room setup, rack dressing, APC Online UPS backup, cooling, and virtualization for Pune offices.',
    h1: 'Server Room & Datacenter Architecture in Pune',
  },
  'services/cctv': {
    title: '4K IP CCTV Surveillance Solutions Pune | Commercial Security - LNK IT Infra',
    desc: 'High-definition IP CCTV camera installation, NVR recording, and mobile monitoring for offices, warehouses, and IT facilities in Pune.',
    h1: 'Commercial IP CCTV Surveillance in Pune',
  },
  'services/biometrics': {
    title: 'Biometric Attendance & Door Access Control Pune | LNK IT Infra',
    desc: 'AI face recognition attendance terminals, RFID cards, and electromagnetic door access control systems for modern offices in Pune.',
    h1: 'Biometric Attendance & Access Control in Pune',
  },
};

export const SITEMAP_PATHS = [
  'home',
  'about',
  'products',
  'services',
  'solutions',
  'our-clients',
  'amc',
  'contact',
  'services/cabling',
  'services/wifi',
  'services/firewall',
  'services/datacenter',
  'services/cctv',
  'services/biometrics',
];

/** Converts an internal route token (e.g. "services#it-audit", "products?brand=sophos") to a clean root path URL. */
export function routeToUrl(route: string): string {
  const raw = (route || '').replace(/^#\/?/, '').replace(/^\/+/, '');
  if (!raw || raw === 'home') return '/';

  const hashIdx = raw.indexOf('#');
  const queryIdx = raw.indexOf('?');
  let splitIdx = -1;
  if (hashIdx !== -1 && queryIdx !== -1) splitIdx = Math.min(hashIdx, queryIdx);
  else splitIdx = Math.max(hashIdx, queryIdx);

  const pathPart = (splitIdx === -1 ? raw : raw.slice(0, splitIdx)).replace(/\/+$/, '');
  const suffix = splitIdx === -1 ? '' : raw.slice(splitIdx);

  if (!pathPart || pathPart === 'home') return `/${suffix}`;
  return `/${pathPart}/${suffix}`;
}
