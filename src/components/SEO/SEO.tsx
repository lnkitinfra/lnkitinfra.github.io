import { useContext, useEffect } from 'react';
import { SeoContext, SeoProps, buildSchemas } from '../../utils/seo';
import { SITE_INFO, buildCanonicalUrl } from '../../data/site';

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function SEO(props: SeoProps) {
  const { setSeo } = useContext(SeoContext);

  if (setSeo) {
    setSeo(props);
  }

  useEffect(() => {
    const canonicalUrl = buildCanonicalUrl(props.path);
    const ogImageUrl = `${SITE_INFO.domain}${SITE_INFO.ogImage}`;
    const robots = props.noindex
      ? 'noindex, nofollow'
      : 'index, follow, max-snippet:-1, max-image-preview:large';

    document.title = props.title;
    upsertMeta('name', 'description', props.description);
    upsertMeta('name', 'robots', robots);
    upsertMeta('property', 'og:type', props.ogType || 'website');
    upsertMeta('property', 'og:site_name', SITE_INFO.brandName);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:title', props.title);
    upsertMeta('property', 'og:description', props.description);
    upsertMeta('property', 'og:image', ogImageUrl);
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', props.title);
    upsertMeta('name', 'twitter:description', props.description);
    upsertMeta('name', 'twitter:image', ogImageUrl);

    let canonicalLink = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    document.head.querySelectorAll('script[data-seo-jsonld="true"]').forEach((node) => node.remove());
    const schemas = buildSchemas(props);
    schemas.forEach((schema) => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-seo-jsonld', 'true');
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    });
  }, [
    props.title,
    props.description,
    props.path,
    props.ogType,
    props.noindex,
    props.breadcrumbs,
    props.serviceSchema,
    props.faqs,
  ]);

  return null;
}
