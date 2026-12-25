import { useEffect } from 'react';
import { useLocation } from 'react-router';
import { getRuntimeConfig } from '../config/runtimeConfig';

/**
 * Loads Umami once (native SPA history tracking) and refreshes the Busuanzi / Vercount
 * counter script on every client-side route navigation.
 */
export function AnalyticsScripts() {
  const location = useLocation();

  // Mount Umami analytics script once on client
  useEffect(() => {
    if (typeof document === 'undefined') return;
    const { umami } = getRuntimeConfig();
    if (!umami.enabled) return;

    const existing = document.querySelector<HTMLScriptElement>('script[data-qingya-umami="true"]');
    if (existing) return;

    const script = document.createElement('script');
    script.defer = true;
    script.src = umami.scriptUrl;
    script.setAttribute('data-website-id', umami.websiteId);
    if (umami.domains) {
      script.setAttribute('data-domains', umami.domains);
    }
    script.setAttribute('data-qingya-umami', 'true');
    document.head.appendChild(script);
  }, []);

  // Re-trigger Busuanzi / Vercount script on each SPA route change
  useEffect(() => {
    if (typeof document === 'undefined' || typeof window === 'undefined') return;
    const { busuanzi } = getRuntimeConfig();
    if (!busuanzi.enabled) return;

    let scriptEl: HTMLScriptElement | null = null;
    const rafId = window.requestAnimationFrame(() => {
      document
        .querySelectorAll('script[data-qingya-busuanzi="true"]')
        .forEach((node) => node.remove());

      scriptEl = document.createElement('script');
      scriptEl.async = true;
      scriptEl.defer = true;
      scriptEl.src = busuanzi.scriptUrl;
      scriptEl.setAttribute('data-qingya-busuanzi', 'true');
      document.body.appendChild(scriptEl);
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      if (scriptEl && scriptEl.parentNode) {
        scriptEl.parentNode.removeChild(scriptEl);
      }
    };
  }, [location.pathname]);

  return null;
}
