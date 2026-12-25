import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';

function TinBoxArtBookWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass =
    fontSize === 'sm' ? 'reader-sm' : fontSize === 'lg' ? 'reader-lg' : 'reader-md';

  return (
    <div className="sw-world-01">
      {/* Full-viewport 50/50 Split Art-Book Cover Spread */}
      <header className="sw01-split-hero">
        <div className="sw01-hero-photo">
          <img
            src={resolveAssetPath(article.image)}
            alt={article.imageCaption || article.title}
          />
          <span className="sw01-photo-caption">{article.imageCaption}</span>
        </div>

        <div className="sw01-hero-copy">
          <div className="sw01-kicker">1998 — 2026 · ARCHIVE MONOGRAPH</div>
          <h1 className="sw01-title">{article.title}</h1>
          <p className="sw01-sub">{article.subtitle}</p>
          <p className="sw01-lead">{article.excerpt}</p>
          <div className="sw01-meta">
            <span>仿 {article.inspiredAuthor}</span>
            <span>·</span>
            <span>{article.inspiredWork}</span>
          </div>
        </div>
      </header>

      {/* Part 1: Generous Art-Book Single Column */}
      <section className={`sw01-prose-section book-prose ${sizeClass}`}>
        {article.blocks.slice(0, 5).map((b, i) => (
          <p key={`a-${i}`} className={i === 0 ? 'sw01-dropcap' : undefined}>
            {b.text}
          </p>
        ))}
      </section>

      {/* Full-Bleed Deep Espresso Typographic Interlude Band */}
      <section className="sw01-bleed-quote" aria-label="卷中摘句">
        <div className="sw01-bleed-inner">
          <div className="sw01-glass-buttons" aria-hidden="true">
            <span className="sw01-glass-dot" />
            <span className="sw01-glass-dot" />
          </div>
          <blockquote>
            真正把人稳住的，反而是这些说不上嘴的小事——别人随手递过来的一对浅青玻璃扣，雨天借过的一把断骨旧伞，或某回自己做得不够体面的小亏心事。
          </blockquote>
          <div className="sw01-bleed-note">一九九八年煤气押金单 · 周大妈的玻璃扣 · 对折明信片</div>
        </div>
      </section>

      {/* Part 2: Asymmetric Offset Closing Spread */}
      <section className={`sw01-prose-section book-prose ${sizeClass}`}>
        {article.blocks.slice(5).map((b, i) => (
          <p key={`b-${i}`}>{b.text}</p>
        ))}
      </section>
    </div>
  );
}

TinBoxArtBookWorld.editionMeta = {
  articleId: '20261225-01',
  editionBadge: '',
  editionTitle: '全屏暖陶分屏画册',
  fullBleed: true,
  surfaceTone: 'light',
};

export default TinBoxArtBookWorld;
