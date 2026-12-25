import { useEffect } from 'react';
import { SITE_CONFIG } from '../config/site';
import type { SeoMeta } from '../types/journal';
import { toAbsoluteUrl } from '../utils/text';

function upsertMeta(selector: string, attrs: Record<string, string>, content: string): void {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    for (const [k, v] of Object.entries(attrs)) {
      el.setAttribute(k, v);
    }
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function useDocumentMeta(meta: SeoMeta): void {
  useEffect(() => {
    if (typeof document === 'undefined') return;

    document.title = meta.title;
    upsertMeta('meta[name="description"]', { name: 'description' }, meta.description);
    upsertMeta('meta[property="og:title"]', { property: 'og:title' }, meta.title);
    upsertMeta('meta[property="og:description"]', { property: 'og:description' }, meta.description);
    upsertMeta(
      'meta[property="og:type"]',
      { property: 'og:type' },
      meta.type || 'website',
    );
    upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title' }, meta.title);
    upsertMeta(
      'meta[name="twitter:description"]',
      { name: 'twitter:description' },
      meta.description,
    );

    const origin = SITE_CONFIG.siteUrl || window.location.origin;
    const canonicalUrl = toAbsoluteUrl(origin, meta.path);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);
    upsertMeta('meta[property="og:url"]', { property: 'og:url' }, canonicalUrl);

    if (meta.image) {
      const absImg = toAbsoluteUrl(origin, meta.image);
      upsertMeta('meta[property="og:image"]', { property: 'og:image' }, absImg);
      upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image' }, absImg);
    }

    const existingJsonLd = document.getElementById('qingya-jsonld');
    if (meta.jsonLd) {
      const script = existingJsonLd ?? document.createElement('script');
      script.id = 'qingya-jsonld';
      script.setAttribute('type', 'application/ld+json');
      script.textContent = JSON.stringify(meta.jsonLd);
      if (!existingJsonLd) {
        document.head.appendChild(script);
      }
    } else if (existingJsonLd) {
      existingJsonLd.remove();
    }
  }, [meta]);
}
