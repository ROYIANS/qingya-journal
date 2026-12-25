import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';

function ReturnedLetterParchmentWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass =
    fontSize === 'sm' ? 'reader-sm' : fontSize === 'lg' ? 'reader-lg' : 'reader-md';

  return (
    <div className="sw-w2303">
      <header className="sw2303-hero">
        <div className="sw2303-stamp" aria-hidden="true">
          <div style={{ fontSize: '1.35rem', letterSpacing: '0.28em', fontWeight: 600 }}>
            查无此人
          </div>
          <div style={{ fontSize: '0.68rem', letterSpacing: '0.22em', marginTop: '0.3rem' }}>
            RETURN TO SENDER
          </div>
        </div>

        <div className="sw-wide-wrap" style={{ position: 'relative', zIndex: 1, width: '100%' }}>
          <div className="sw-kicker">EPISTOLARY · SEVEN WINTERS UNSENT</div>
          <h1 className="sw-display-title" style={{ maxWidth: '14ch' }}>
            {article.title}
          </h1>
          <p className="sw-sub">{article.subtitle}</p>
          <div className="sw-meta-line">
            <span>仿 {article.inspiredAuthor}</span>
            <span>{article.inspiredWork}</span>
            <span className="tabular-nums">{article.wordCount} 字</span>
          </div>
        </div>
      </header>

      <figure className="sw-full-plate">
        <img
          src={resolveAssetPath(article.image)}
          alt={article.imageCaption || article.title}
        />
        {article.imageCaption && <figcaption>{article.imageCaption}</figcaption>}
      </figure>

      <article className={`sw-prose-col book-prose ${sizeClass}`}>
        {article.blocks.slice(0, 3).map((b, i) => (
          <p key={`p1-${i}`} className={i === 0 ? 'sw-dropcap' : undefined}>
            {b.text}
          </p>
        ))}
      </article>

      <section className="sw2303-purple-band" aria-label="书信节选">
        <blockquote
          style={{
            maxWidth: '46rem',
            margin: '0 auto',
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(1.2rem, 2.6vw, 1.8rem)',
            lineHeight: 1.9,
          }}
        >
          “我想，只要我不问，那扇绿漆百叶窗后面就永远还留着半截未拉完的乐句。”
        </blockquote>
      </section>

      <article className={`sw-prose-col book-prose ${sizeClass}`}>
        {article.blocks.slice(3).map((b, i) => (
          <p key={`p2-${i}`}>{b.text}</p>
        ))}
      </article>
    </div>
  );
}

ReturnedLetterParchmentWorld.editionMeta = {
  articleId: '20261223-03',
  editionBadge: '',
  editionTitle: '维也纳羊皮纸绛紫退信戳版',
  fullBleed: true,
  surfaceTone: 'light',
};

export default ReturnedLetterParchmentWorld;
