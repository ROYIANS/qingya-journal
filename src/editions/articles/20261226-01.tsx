import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';

function FrostedCabbageMarketWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass =
    fontSize === 'sm' ? 'reader-sm' : fontSize === 'lg' ? 'reader-lg' : 'reader-md';

  return (
    <div className="sw-w2601">
      <header className="sw2601-split-hero">
        <div className="sw2601-hero-copy">
          <div className="sw2601-badge">
            NO. 007 · 市井散文 · 东北大寒纪事
          </div>
          <div className="sw2601-counter tabular-nums">
            一九 · 第五天 · 零下十七度
          </div>
          <h1 className="sw2601-title" style={{ maxWidth: '20ch', textWrap: 'balance' }}>
            {article.title}
          </h1>
          <p className="sw2601-sub">{article.subtitle}</p>
          <div className="sw2601-lead">
            {article.excerpt}
          </div>
          <div className="sw2601-meta">
            <span>仿 {article.inspiredAuthor}</span>
            <span>{article.inspiredWork}</span>
            <span className="tabular-nums">{article.wordCount} 字</span>
          </div>
        </div>

        <figure className="sw2601-hero-photo">
          <img
            src={resolveAssetPath(article.image)}
            alt={article.imageCaption || article.title}
          />
          {article.imageCaption && (
            <figcaption className="sw01-photo-caption">
              {article.imageCaption}
            </figcaption>
          )}
        </figure>
      </header>

      {/* Part 1: Morning Market & Coal Stove */}
      <article className={`sw-prose-col book-prose ${sizeClass}`}>
        {article.blocks.slice(0, 3).map((b, i) => (
          <p key={`p1-${i}`} className={i === 0 ? 'sw-dropcap' : undefined}>
            {b.text}
          </p>
        ))}
      </article>

      {/* Atmospheric Smoke Band */}
      <section className="sw2601-smoke-band" aria-label="散文留白">
        <blockquote>
          “人跟牲口一样，冬天也得在风里站一站，骨头才硬实。”
        </blockquote>
        <cite>—— 街对过修自行车的驼背老张</cite>
      </section>

      {/* Part 2: Repair Stall, Sun, and Steaming Tea */}
      <article className={`sw-prose-col book-prose ${sizeClass}`}>
        {article.blocks.slice(3).map((b, i) => (
          <p key={`p2-${i}`}>{b.text}</p>
        ))}
      </article>
    </div>
  );
}

FrostedCabbageMarketWorld.editionMeta = {
  articleId: '20261226-01',
  editionBadge: '',
  editionTitle: '北地冻土白菜深冬版',
  fullBleed: true,
  surfaceTone: 'light',
};

export default FrostedCabbageMarketWorld;
