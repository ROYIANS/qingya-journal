import { Reveal, readerSizeClass, useMounted, useSpanProgress } from '../kit';
import type { ExperimentalEditionProps } from '../types';
import { resolveAssetPath } from '../../utils/text';
import './20261230-02.css';

function CarverKitchenBillsWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass = readerSizeClass(fontSize);
  const mounted = useMounted();
  const [rootRef, scrollProgress] = useSpanProgress<HTMLDivElement>();

  return (
    <div className="w20261230-02" ref={rootRef} data-kit-ready={mounted ? 'true' : undefined}>
      {/* HERO: Night Kitchen Table & Ford F-150 Outside */}
      <header className="w20261230-02-hero">
        <div className="w20261230-02-hero-grid">
          <figure className="w20261230-02-hero-media">
            <div className="w20261230-02-media-frame">
              <img
                src={resolveAssetPath(article.image)}
                alt={article.imageCaption || article.title}
                className="w20261230-02-hero-img"
              />
            </div>
            {article.imageCaption && (
              <figcaption className="w20261230-02-media-caption">
                {article.imageCaption}
              </figcaption>
            )}
          </figure>

          <div className="w20261230-02-hero-copy">
            <div className="w20261230-02-tag-row">
              <span className="w20261230-02-gauge-badge">DEC-30 · 20:30</span>
              <span>{article.category}</span>
              <span>/</span>
              <span>{article.genre}</span>
            </div>

            <h1 className="w20261230-02-title">{article.title}</h1>
            <p className="w20261230-02-subtitle">{article.subtitle}</p>

            <div className="w20261230-02-excerpt-box">
              <p>{article.excerpt}</p>
            </div>

            <div className="w20261230-02-byline">
              <span>BY {article.inspiredAuthor} STYLE</span>
              <span className="w20261230-02-dot" aria-hidden="true" />
              <span>REF: {article.inspiredWork}</span>
              <span className="w20261230-02-dot" aria-hidden="true" />
              <span className="tabular-nums">{article.wordCount} WORDS</span>
            </div>
          </div>
        </div>

        {/* Status Line */}
        <div className="w20261230-02-status-bar" aria-hidden="true">
          <div>
            <span className="w20261230-02-led" />
            <span>化油器针阀就位 · 浮子室密封 · 零下十七度夜</span>
          </div>
          <span className="tabular-nums">
            {Math.round(scrollProgress * 100)}% READ
          </span>
        </div>
      </header>

      {/* PROSE ESSAY BODY */}
      <main className="w20261230-02-body">
        <article className={`w20261230-02-article-prose book-prose ${sizeClass}`}>
          {article.blocks.map((block, idx) => (
            <Reveal
              as="p"
              key={`carver-${idx}`}
              variant="w20261230-02-reveal"
              threshold={0.05}
            >
              {block.text}
            </Reveal>
          ))}
        </article>

        <footer className="w20261230-02-colophon">
          <p>
            [LOG] 2026-12-30 · ISSUE NO. 011 · IN THE MANNER OF RAYMOND CARVER
          </p>
          <p>
            修好一台旧化油器，算清最后一张账单，便可以在严冬里继续前行。
          </p>
        </footer>
      </main>
    </div>
  );
}

CarverKitchenBillsWorld.editionMeta = {
  articleId: '20261230-02',
  editionBadge: '',
  editionTitle: '厨房与化油器',
  fullBleed: true,
  surfaceTone: 'dark' as const,
};

export default CarverKitchenBillsWorld;
