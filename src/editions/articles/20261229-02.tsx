import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';

function SubarcticIceRiverWorld({
  article,
  fontSize,
}: ExperimentalEditionProps) {
  const sizeClass =
    fontSize === 'sm'
      ? 'reader-sm'
      : fontSize === 'lg'
        ? 'reader-lg'
        : 'reader-md';

  const firstHalf = article.blocks.slice(0, 5);
  const secondHalf = article.blocks.slice(5);

  return (
    <div className="sw-w2902">
      {/* 100vw Severe Minimalist Ice Hero */}
      <header className="sw2902-hero">
        <div className="sw2902-hero-inner">
          <div className="sw2902-kicker">
            NO. 010 · TUESDAY · DECEMBER 29, 2026 · SUBARCTIC ICE SHEET
          </div>
          <h1 className="sw2902-title">{article.title}</h1>
          <p className="sw2902-sub">{article.subtitle}</p>

          <figure className="sw2902-stage">
            <div className="sw2902-frame">
              <img
                src={resolveAssetPath(article.image)}
                alt={article.imageCaption || article.title}
              />
            </div>
            {article.imageCaption && (
              <figcaption className="sw2902-caption">
                {article.imageCaption}
              </figcaption>
            )}
          </figure>

          <div className="sw2902-meta">
            <span>仿 {article.inspiredAuthor}</span>
            <span>·</span>
            <span>{article.inspiredWork}</span>
            <span>·</span>
            <span className="tabular-nums">{article.wordCount} 字</span>
          </div>

          <p className="sw2902-lead">{article.excerpt}</p>
        </div>
      </header>

      {/* Part 1: Hard Ice River Prose */}
      <section className="sw2902-sheet">
        <article className={`sw2902-prose book-prose ${sizeClass}`}>
          {firstHalf.map((b, i) => (
            <p
              key={`p1-${i}`}
              className={i === 0 ? 'sw2902-dropcap' : undefined}
            >
              {b.text}
            </p>
          ))}
        </article>
      </section>

      {/* Centerpiece: Iceberg Threshold */}
      <section className="sw2902-threshold" aria-label="急流深水冰山语录">
        <div className="sw2902-threshold-inner">
          <div className="sw2902-ice-coordinates">
            46°18′N, 84°21′W · MINUS 17°C · 30 LBS BRAIDED LINE
          </div>
          <blockquote>
            冰面上很干净，一个人只要还握得住铁凿和钓竿，就什么都不必认输。
          </blockquote>
          <cite>密歇根河北部河湾 · 越冬急流深潭 · 丙午冬月廿一</cite>
        </div>
      </section>

      {/* Part 2: The Strike & Unyielding Strength */}
      <section className="sw2902-sheet">
        <article className={`sw2902-prose book-prose ${sizeClass}`}>
          {secondHalf.map((b, i) => (
            <p key={`p2-${i}`}>{b.text}</p>
          ))}
        </article>
      </section>
    </div>
  );
}

SubarcticIceRiverWorld.editionMeta = {
  articleId: '20261229-02',
  editionBadge: '',
  editionTitle: '极北冻河与生铅白荒原',
  fullBleed: true,
  surfaceTone: 'light' as const,
};

export default SubarcticIceRiverWorld;
