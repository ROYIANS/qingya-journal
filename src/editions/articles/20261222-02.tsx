import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';

function MissingIndexCodexWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass =
    fontSize === 'sm' ? 'reader-sm' : fontSize === 'lg' ? 'reader-lg' : 'reader-md';

  return (
    <div>
      <header className="sw-w2202-cover">
        <div className="sw2202-gold-num tabular-nums" aria-hidden="true">
          p.142
        </div>
        <div className="sw-kicker" style={{ color: '#CEA86B' }}>
          MONTEVIDEO CODEX · 1978 · PSEUDO-PHILOLOGY
        </div>
        <h1 className="sw-display-title" style={{ maxWidth: '16ch' }}>
          {article.title}
        </h1>
        <p className="sw-sub">{article.subtitle}</p>
        <div className="sw-meta-line" style={{ justifyContent: 'center' }}>
          <span>仿 {article.inspiredAuthor}</span>
          <span>{article.inspiredWork}</span>
          <span className="tabular-nums">{article.wordCount} 字</span>
        </div>
      </header>

      <section className="sw-w2202-body">
        <article className={`sw-two-col book-prose ${sizeClass}`}>
          {article.blocks.slice(0, 4).map((b, i) => (
            <p key={`p1-${i}`} className={i === 0 ? 'sw-dropcap' : undefined}>
              {b.text}
            </p>
          ))}
        </article>

        <figure className="sw-full-plate" style={{ margin: '1.5rem 0' }}>
          <img
            src={resolveAssetPath(article.image)}
            alt={article.imageCaption || article.title}
          />
          {article.imageCaption && <figcaption>{article.imageCaption}</figcaption>}
        </figure>

        <article className={`sw-two-col book-prose ${sizeClass}`}>
          {article.blocks.slice(4).map((b, i) => (
            <p key={`p2-${i}`}>{b.text}</p>
          ))}
        </article>

        {article.footnotes && article.footnotes.length > 0 && (
          <aside className="sw2202-notes" aria-label="考据补注">
            <div className="sw2202-notes-label">ARCHIVAL FOOTNOTES · 文献补注</div>
            {article.footnotes.map((note, idx) => (
              <p key={`fn-${idx}`} className="sw2202-note-item">
                {note}
              </p>
            ))}
          </aside>
        )}
      </section>
    </div>
  );
}

MissingIndexCodexWorld.editionMeta = {
  articleId: '20261222-02',
  editionBadge: '',
  editionTitle: '暗褐亚麻珍本双栏注疏版',
  fullBleed: true,
  surfaceTone: 'light',
};

export default MissingIndexCodexWorld;
