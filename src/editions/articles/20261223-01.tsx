import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';

function BridgeCarpenterShadowWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass =
    fontSize === 'sm' ? 'reader-sm' : fontSize === 'lg' ? 'reader-lg' : 'reader-md';

  return (
    <div className="sw-w2301">
      <header className="sw-split-hero">
        <div className="sw-split-copy">
          <div>
            <span className="sw2301-seal">景州笔记 · 志怪</span>
          </div>
          <h1 className="sw-display-title">{article.title}</h1>
          <p className="sw-sub">{article.subtitle}</p>
          <div className="sw-meta-line">
            <span>仿 {article.inspiredAuthor}</span>
            <span>{article.inspiredWork}</span>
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
        {article.blocks.slice(0, 2).map((b, i) => (
          <p key={`p1-${i}`} className={i === 0 ? 'sw-dropcap' : undefined}>
            {b.text}
          </p>
        ))}
      </article>

      {article.blocks[2] && (
        <section className="sw2301-black-band" aria-label="夜见水影">
          <div className={`sw-prose-col book-prose ${sizeClass}`} style={{ padding: 0 }}>
            <p
              style={{
                color: '#EFE7D8',
                textAlign: 'left',
              }}
            >
              {article.blocks[2].text}
            </p>
          </div>
        </section>
      )}

      <article className={`sw-prose-col book-prose ${sizeClass}`}>
        {article.blocks.slice(3).map((b, i) => (
          <p key={`p2-${i}`}>{b.text}</p>
        ))}
      </article>
    </div>
  );
}

BridgeCarpenterShadowWorld.editionMeta = {
  articleId: '20261223-01',
  editionBadge: '',
  editionTitle: '古籍黄宣徽墨印泥版',
  fullBleed: true,
  surfaceTone: 'light',
};

export default BridgeCarpenterShadowWorld;
