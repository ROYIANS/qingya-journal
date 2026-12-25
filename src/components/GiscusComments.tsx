import { useEffect, useRef, useState } from 'react';
import { getRuntimeConfig } from '../config/runtimeConfig';

interface GiscusCommentsProps {
  articleId: string;
  articleTitle: string;
  tone?: 'light' | 'dark';
}

function GiscusEmbed({ tone }: { tone: 'light' | 'dark' }) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const host = containerRef.current;
    if (!host) return;
    const { giscus } = getRuntimeConfig();
    if (!giscus.enabled) return;

    host.replaceChildren();

    const script = document.createElement('script');
    script.src = 'https://giscus.app/client.js';
    script.async = true;
    script.crossOrigin = 'anonymous';
    script.setAttribute('data-repo', giscus.repo);
    script.setAttribute('data-repo-id', giscus.repoId);
    script.setAttribute('data-category', giscus.category);
    script.setAttribute('data-category-id', giscus.categoryId);
    script.setAttribute('data-mapping', giscus.mapping);
    script.setAttribute('data-strict', '0');
    script.setAttribute('data-reactions-enabled', giscus.reactionsEnabled);
    script.setAttribute('data-emit-metadata', '0');
    script.setAttribute('data-input-position', 'top');
    script.setAttribute('data-theme', tone === 'dark' ? 'noborder_dark' : 'noborder_light');
    script.setAttribute('data-lang', giscus.lang);
    script.setAttribute('data-loading', 'lazy');

    host.appendChild(script);

    return () => {
      host.replaceChildren();
    };
  }, [tone]);

  return <div ref={containerRef} className="giscus-embed-wrap" />;
}

/**
 * Editorial collapsible Giscus discussion panel.
 * Collapsed by default to preserve zero initial overhead and quiet publication aesthetics;
 * mounts the Giscus iframe on demand and matches each standalone world's light/dark tone.
 */
export function GiscusComments({
  articleId,
  articleTitle,
  tone = 'light',
}: GiscusCommentsProps) {
  const [openArticleId, setOpenArticleId] = useState<string | null>(null);
  const [configEnabled, setConfigEnabled] = useState(false);

  useEffect(() => {
    const { giscus } = getRuntimeConfig();
    if (!giscus.enabled) return;
    const id = window.requestAnimationFrame(() => setConfigEnabled(true));
    return () => window.cancelAnimationFrame(id);
  }, []);

  if (!configEnabled) {
    return null;
  }

  const isOpen = openArticleId === articleId;

  return (
    <section className="craft-panel giscus-panel" aria-label="读者评论">
      <button
        type="button"
        id="toggle-comments-btn"
        className="craft-toggle-btn"
        aria-expanded={isOpen}
        onClick={() => setOpenArticleId((prev) => (prev === articleId ? null : articleId))}
      >
        <div>
          <div className="craft-label">READER COMMENTS · 读者评论</div>
          <div className="craft-heading">围绕《{articleTitle}》的讨论</div>
        </div>
        <span className="accent-action" style={{ fontSize: '0.76rem', flexShrink: 0 }}>
          {isOpen ? '收起' : '展开评论'}
        </span>
      </button>

      {isOpen && (
        <div className="giscus-body">
          <GiscusEmbed key={`${articleId}-${tone}`} tone={tone} />
        </div>
      )}
    </section>
  );
}
