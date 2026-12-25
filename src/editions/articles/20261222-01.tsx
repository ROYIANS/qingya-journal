import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';

function WinterSolsticeRadishWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass =
    fontSize === 'sm' ? 'reader-sm' : fontSize === 'lg' ? 'reader-lg' : 'reader-md';

  return (
    <div className="sw-w2201">
      <header className="sw-split-hero">
        <div className="sw-split-copy">
          <div className="sw-kicker">WINTER SOLSTICE · NO. 001 · 创刊号</div>
          <h1 className="sw-display-title">{article.title}</h1>
          <p className="sw-sub">{article.subtitle}</p>
          <div className="sw-meta-line">
            <span>仿 {article.inspiredAuthor}</span>
            <span>{article.genre}</span>
            <span className="tabular-nums">{article.wordCount} 字</span>
          </div>
        </div>

        <div className="sw-split-art">
          <img
            src={resolveAssetPath(article.image)}
            alt={article.imageCaption || article.title}
          />
        </div>
      </header>

      <article className={`sw-prose-col book-prose ${sizeClass}`}>
        {article.blocks.slice(0, 4).map((b, i) => (
          <p key={`p1-${i}`} className={i === 0 ? 'sw-dropcap' : undefined}>
            {b.text}
          </p>
        ))}
      </article>

      <section className="sw2201-green-band" aria-label="市井余味">
        <blockquote
          style={{
            maxWidth: '46rem',
            margin: '0 auto',
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(1.2rem, 2.6vw, 1.85rem)',
            lineHeight: 1.9,
          }}
        >
          “坐了一天，心里燥。吃这个，压一压。”
        </blockquote>
      </section>

      <article className={`sw-prose-col book-prose ${sizeClass}`}>
        {article.blocks.slice(4).map((b, i) => (
          <p key={`p2-${i}`}>{b.text}</p>
        ))}
      </article>
    </div>
  );
}

WinterSolsticeRadishWorld.editionMeta = {
  articleId: '20261222-01',
  editionBadge: '',
  editionTitle: '青灰瓷纸与冬至青绿版',
  fullBleed: true,
  surfaceTone: 'light',
};

export default WinterSolsticeRadishWorld;
