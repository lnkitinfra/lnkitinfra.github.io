import { createContext } from 'react';
import { SITE_INFO, SERVICE_COVERAGE, buildCanonicalUrl } from '../data/site';

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface FAQSchemaItem {
  question: string;
  answer: string;
}

export interface SeoProps {
  title: string;
  description: string;
  path: string;
  ogType?: 'website' | 'article';
  noindex?: boolean;
  breadcrumbs?: BreadcrumbItem[];
  serviceSchema?: {
    name: string;
    description: string;
    serviceType: string;
  };
  faqs?: FAQSchemaItem[];
}

export interface CapturedSeo {
  headHtml: string;
}

export const SeoContext = createContext<{ setSeo?: (props: SeoProps) => void }>({});

export function buildOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'ProfessionalService'],
    '@id': `${SITE_INFO.domain}/#organization`,
    name: SITE_INFO.brandName,
    url: SITE_INFO.domain,
    logo: `${SITE_INFO.domain}${SITE_INFO.logoPath}`,
    email: SITE_INFO.email,
    telephone: SITE_INFO.phoneDisplay,
    address: {
      '@type': 'PostalAddress',
      addressLocality: SERVICE_COVERAGE.primaryCity,
      addressRegion: SERVICE_COVERAGE.primaryState,
      addressCountry: SERVICE_COVERAGE.countryCode,
    },
    areaServed: SERVICE_COVERAGE.areasServedSchema.map((name) => ({
      '@type': 'Place',
      name,
    })),
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: SITE_INFO.phoneDisplay,
      email: SITE_INFO.email,
      contactType: 'customer service',
      areaServed: SERVICE_COVERAGE.countryCode,
    },
    sameAs: [SITE_INFO.social.instagram, SITE_INFO.social.youtube],
  };
}

export function buildWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_INFO.domain}/#website`,
    name: SITE_INFO.brandName,
    url: SITE_INFO.domain,
    publisher: {
      '@id': `${SITE_INFO.domain}/#organization`,
    },
  };
}

export function buildSchemas(props: SeoProps): Record<string, unknown>[] {
  const canonicalUrl = buildCanonicalUrl(props.path);
  const schemas: Record<string, unknown>[] = [buildOrganizationSchema(), buildWebSiteSchema()];

  if (props.breadcrumbs && props.breadcrumbs.length > 0) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: props.breadcrumbs.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: crumb.name,
        item: buildCanonicalUrl(crumb.path),
      })),
    });
  }

  if (props.serviceSchema) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: props.serviceSchema.name,
      description: props.serviceSchema.description,
      serviceType: props.serviceSchema.serviceType,
      url: canonicalUrl,
      areaServed: SERVICE_COVERAGE.areasServedSchema,
      provider: {
        '@id': `${SITE_INFO.domain}/#organization`,
      },
    });
  }

  if (props.faqs && props.faqs.length > 0) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: props.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    });
  }

  return schemas;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function renderSeoHeadHtml(props: SeoProps): string {
  const canonicalUrl = buildCanonicalUrl(props.path);
  const ogImageUrl = `${SITE_INFO.domain}${SITE_INFO.ogImage}`;
  const robots = props.noindex
    ? 'noindex, nofollow'
    : 'index, follow, max-snippet:-1, max-image-preview:large';
  const schemas = buildSchemas(props);

  const schemaScripts = schemas
    .map((schema) => `<script type="application/ld+json" data-seo-jsonld="true">${JSON.stringify(schema)}</script>`)
    .join('\n    ');

  return [
    `<title>${escapeHtml(props.title)}</title>`,
    `<meta name="description" content="${escapeHtml(props.description)}" />`,
    `<meta name="robots" content="${robots}" />`,
    `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`,
    `<meta property="og:type" content="${props.ogType || 'website'}" />`,
    `<meta property="og:site_name" content="${escapeHtml(SITE_INFO.brandName)}" />`,
    `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
    `<meta property="og:title" content="${escapeHtml(props.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(props.description)}" />`,
    `<meta property="og:image" content="${escapeHtml(ogImageUrl)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(props.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(props.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(ogImageUrl)}" />`,
    schemaScripts,
  ].join('\n    ');
}
