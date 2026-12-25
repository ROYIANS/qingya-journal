import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';

function ConvenienceStoreEdition({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass =
    fontSize === 'sm' ? 'reader-sm' : fontSize === 'lg' ? 'reader-lg' : 'reader-md';

  return (
    <div>
      <header className="reader-measure" style={{ marginBottom: '2.25rem' }}>
        <div className="ed-store-banner">
          <span className="tabular-nums">23:00 · 24H 便利店窗前</span>
          <span>窗外残雪 · 窗内热汤</span>
        </div>
        <div className="ed-tin-kicker">
          <span>{article.genre}</span>
          <span>·</span>
          <span>仿 {article.inspiredAuthor}</span>
        </div>
        <h1 className="reader-title">{article.title}</h1>
        <p className="reader-subtitle">{article.subtitle}</p>
      </header>

      <article className={`reader-measure book-prose ${sizeClass}`}>
        {article.blocks.map((block, idx) => {
          const isDialog = block.text.startsWith('“');
          if (idx === 11) {
            return (
              <div key={idx}>
                <figure className="reader-figure" style={{ margin: '2.25rem 0' }}>
                  <img
                    src={resolveAssetPath(article.image)}
                    alt={article.imageCaption || article.title}
                    className="plate-img"
                  />
                  <figcaption className="reader-figcaption">{article.imageCaption}</figcaption>
                </figure>
                <p>{block.text}</p>
              </div>
            );
          }
          return (
            <p key={idx} className={isDialog ? 'ed-store-dialog' : undefined}>
              {block.text}
            </p>
          );
        })}
      </article>
    </div>
  );
}

ConvenienceStoreEdition.editionMeta = {
  articleId: '20261224-08',
  editionBadge: '实验版 · 深夜便利店',
  editionTitle: '冷暖窗雾对话版',
};

export default ConvenienceStoreEdition;
