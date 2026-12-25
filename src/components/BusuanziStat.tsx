import { useEffect, useRef, useState } from 'react';
import { getRuntimeConfig } from '../config/runtimeConfig';

export type BusuanziMetric = 'site_pv' | 'site_uv' | 'page_pv';

interface BusuanziStatProps {
  metric: BusuanziMetric;
  prefix?: string;
  suffix?: string;
  className?: string;
}

/**
 * Quietly renders a Busuanzi / Vercount statistic span.
 * Stays hidden until a valid numeric value is populated by the external counter script,
 * preventing empty placeholders or broken UI when blocked or offline.
 */
export function BusuanziStat({ metric, prefix = '', suffix = '', className }: BusuanziStatProps) {
  const valueRef = useRef<HTMLSpanElement | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const node = valueRef.current;
    if (!node || typeof MutationObserver === 'undefined') return;
    const { busuanzi } = getRuntimeConfig();
    if (!busuanzi.enabled) return;

    const checkValue = () => {
      const text = (node.textContent || '').trim();
      if (text !== '' && /\d/.test(text)) {
        setReady(true);
      }
    };

    const observer = new MutationObserver(checkValue);
    observer.observe(node, { childList: true, characterData: true, subtree: true });

    // Also poll once shortly after mount in case the script populated synchronously before observing
    const timer = window.setTimeout(checkValue, 250);

    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <span
      className={`busuanzi-stat tabular-nums${className ? ` ${className}` : ''}`}
      data-ready={ready ? 'true' : 'false'}
      aria-hidden={!ready}
    >
      {prefix}
      <span ref={valueRef} id={`busuanzi_value_${metric}`} />
      {suffix}
    </span>
  );
}
