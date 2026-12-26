import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';

function WinterWithoutReconciliationWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass =
    fontSize === 'sm' ? 'reader-sm' : fontSize === 'lg' ? 'reader-lg' : 'reader-md';

  return (
    <div className="sw-w2604">
      <header className="sw2604-hero">
        <div className="sw2604-kicker">
          EXISTENTIAL ESSAY · MEDITERRANEAN AUSTERITY · NO. 007
        </div>
        <h1 className="sw2604-title" style={{ maxWidth: '20ch', textWrap: 'balance' }}>
          {article.title}
        </h1>
        <p className="sw2604-sub">{article.subtitle}</p>
        <div className="sw2604-meta">
          <span>仿 {article.inspiredAuthor}</span>
          <span>{article.inspiredWork}</span>
          <span className="tabular-nums">{article.wordCount} 字</span>
        </div>
      </header>

      <figure className="sw-full-plate" style={{ backgroundColor: '#E4E7EB' }}>
        <img
          src={resolveAssetPath(article.image)}
          alt={article.imageCaption || article.title}
        />
        {article.imageCaption && (
          <figcaption style={{ color: '#4E5660', paddingBottom: '1.25rem' }}>
            {article.imageCaption}
          </figcaption>
        )}
      </figure>

      {/* Part 1: Sisyphus and the Illusion of Reconciliation */}
      <article className={`sw-prose-col book-prose ${sizeClass}`}>
        {article.blocks.slice(0, 5).map((b, i) => (
          <p key={`p1-${i}`} className={i === 0 ? 'sw-dropcap' : undefined}>
            {b.text}
          </p>
        ))}
      </article>

      {/* Stark Limestone Quote Interlude */}
      <section className="sw2604-stone-band" aria-label="加缪冬日命题">
        <blockquote>
          “在隆冬，我终于知道，我身上有一个不可战胜的夏天。”
        </blockquote>
      </section>

      {/* Part 2: Discarding false hope, standing like a stone wall */}
      <article className={`sw-prose-col book-prose ${sizeClass}`}>
        {article.blocks.slice(5).map((b, i) => (
          <p key={`p2-${i}`}>{b.text}</p>
        ))}
      </article>
    </div>
  );
}

WinterWithoutReconciliationWorld.editionMeta = {
  articleId: '20261226-04',
  editionBadge: '',
  editionTitle: '地中海冬岩冷冽极白版',
  fullBleed: true,
  surfaceTone: 'light',
};

export default WinterWithoutReconciliationWorld;
