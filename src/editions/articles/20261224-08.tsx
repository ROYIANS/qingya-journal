import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';

function ConvenienceStore2300World({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass =
    fontSize === 'sm' ? 'reader-sm' : fontSize === 'lg' ? 'reader-lg' : 'reader-md';

  return (
    <div className="sw-w2408">
      <header className="sw2408-hero">
        <img
          src={resolveAssetPath(article.image)}
          alt={article.imageCaption || article.title}
        />
        <div className="sw2408-hero-mask" aria-hidden="true" />
        <div className="sw2408-hero-inner">
          <div className="sw2408-clock tabular-nums" aria-hidden="true">
            23:00
          </div>
          <div className="sw-kicker">24H CONVENIENCE STORE · SHORT FICTION</div>
          <h1 className="sw-display-title">{article.title}</h1>
          <p className="sw-sub">{article.subtitle}</p>
          <div className="sw-meta-line">
            <span>仿 {article.inspiredAuthor}</span>
            <span>{article.genre}</span>
            <span className="tabular-nums">{article.wordCount} 字</span>
          </div>
        </div>
      </header>

      <article className={`sw-prose-col book-prose ${sizeClass}`}>
        {article.blocks.map((b, i) => {
          const isDialog = b.text.startsWith('“');
          const cls =
            i === 0 ? 'sw-dropcap' : isDialog ? 'sw2408-dialog' : undefined;
          return (
            <p key={`p-${i}`} className={cls}>
              {b.text}
            </p>
          );
        })}
      </article>
    </div>
  );
}

ConvenienceStore2300World.editionMeta = {
  articleId: '20261224-08',
  editionBadge: '',
  editionTitle: '深夜便利店荧光与暖汤版',
  fullBleed: true,
  surfaceTone: 'dark',
};

export default ConvenienceStore2300World;
