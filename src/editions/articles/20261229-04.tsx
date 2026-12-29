import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';

function KhinganHearthFrostPearWorld({
  article,
  fontSize,
}: ExperimentalEditionProps) {
  const sizeClass =
    fontSize === 'sm'
      ? 'reader-sm'
      : fontSize === 'lg'
        ? 'reader-lg'
        : 'reader-md';

  const firstHalf = article.blocks.slice(0, 4);
  const secondHalf = article.blocks.slice(4);

  return (
    <div className="sw-w2904">
      {/* 100vw Forest Cabin Twilight Hero */}
      <header className="sw2904-hero">
        <div className="sw2904-hero-banner">
          <div className="sw2904-kicker">
            NO. 010 · TUESDAY · DECEMBER 29, 2026 · 大兴安岭呼玛河林场 · 零下35℃
          </div>
          <h1 className="sw2904-title">{article.title}</h1>
          <p className="sw2904-sub">{article.subtitle}</p>

          <figure className="sw2904-stage">
            <div className="sw2904-frame">
              <img
                src={resolveAssetPath(article.image)}
                alt={article.imageCaption || article.title}
              />
            </div>
            {article.imageCaption && (
              <figcaption className="sw2904-caption">
                {article.imageCaption}
              </figcaption>
            )}
          </figure>

          <div className="sw2904-meta">
            <span>仿 {article.inspiredAuthor}</span>
            <span>·</span>
            <span>{article.inspiredWork}</span>
            <span>·</span>
            <span className="tabular-nums">{article.wordCount} 字</span>
          </div>

          <p className="sw2904-lead">{article.excerpt}</p>
        </div>
      </header>

      {/* Part 1: Blizzard & Red Pine Firewood */}
      <section className="sw2904-hearth-sheet">
        <article className={`sw2904-prose book-prose ${sizeClass}`}>
          {firstHalf.map((b, i) => (
            <p
              key={`p1-${i}`}
              className={i === 0 ? 'sw2904-dropcap' : undefined}
            >
              {b.text}
            </p>
          ))}
        </article>
      </section>

      {/* Centerpiece: Timber Accounts & Thawed Pears */}
      <section className="sw2904-hearth-monument" aria-label="年根红松炭火沉思">
        <div className="sw2904-monument-inner">
          <div className="sw2904-stove-flare" aria-hidden="true">🔥</div>
          <blockquote>
            大雪尽管下吧，只要屋里火不灭，骨头里有热气，来年开春冰排化开的时候，黑土地上又是一片蓬蓬勃勃的新绿。
          </blockquote>
          <cite>呼玛河林场调度室 · 地炉子与水拔冻梨 · 丙午冬月廿一</cite>
        </div>
      </section>

      {/* Part 2: Sweet Frost Water & Clean Accounts */}
      <section className="sw2904-hearth-sheet">
        <article className={`sw2904-prose book-prose ${sizeClass}`}>
          {secondHalf.map((b, i) => (
            <p key={`p2-${i}`}>{b.text}</p>
          ))}
        </article>
      </section>
    </div>
  );
}

KhinganHearthFrostPearWorld.editionMeta = {
  articleId: '20261229-04',
  editionBadge: '',
  editionTitle: '大兴安岭雪夜、松烟与冻梨金石',
  fullBleed: true,
  surfaceTone: 'dark' as const,
};

export default KhinganHearthFrostPearWorld;
