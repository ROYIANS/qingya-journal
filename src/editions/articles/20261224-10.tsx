import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';

function OnionReceiptsGalleryWorld({ article }: ExperimentalEditionProps) {
  return (
    <div className="sw-w2410">
      <header className="sw2410-hero">
        <div className="sw2410-hero-text">
          <div className="sw-kicker">MODERN POETRY · GALLERY EDITION</div>
          <h1 className="sw-display-title">{article.title}</h1>
          <p className="sw-sub">{article.subtitle}</p>
          <div className="sw-meta-line">
            <span>仿 {article.inspiredAuthor}</span>
            <span>{article.inspiredWork}</span>
            <span className="tabular-nums">{article.wordCount} 字</span>
          </div>
        </div>

        <div className="sw2410-hero-art">
          <img
            src={resolveAssetPath(article.image)}
            alt={article.imageCaption || article.title}
          />
        </div>
      </header>

      <article className="sw2410-poem-gallery" aria-label="诗歌正文">
        {article.blocks.map((b, i) => (
          <p
            key={`poem-${i}`}
            className={b.type === 'poem_gap' ? 'sw2410-poem-gap' : 'sw2410-poem-line'}
          >
            {b.text}
          </p>
        ))}
      </article>
    </div>
  );
}

OnionReceiptsGalleryWorld.editionMeta = {
  articleId: '20261224-10',
  editionBadge: '',
  editionTitle: '极白美术馆诗集版',
  fullBleed: true,
  surfaceTone: 'light',
};

export default OnionReceiptsGalleryWorld;
