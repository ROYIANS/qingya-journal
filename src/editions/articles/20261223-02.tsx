import { useState } from 'react';
import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';

function LeakyRadiatorEdition({ article, fontSize }: ExperimentalEditionProps) {
  const [dripping, setDripping] = useState(true);
  const sizeClass =
    fontSize === 'sm' ? 'reader-sm' : fontSize === 'lg' ? 'reader-lg' : 'reader-md';

  return (
    <div className="reader-measure">
      <div className="ed-drip-bar">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <span className={`ed-drip-dot ${dripping ? '' : 'paused'}`} aria-hidden="true" />
          <span className="font-serif-cn">
            每隔四五秒，从阀门底下坠下来一滴，砸在白色搪瓷盆里
          </span>
        </div>
        <button
          type="button"
          className="ed-persp-btn"
          onClick={() => setDripping((v) => !v)}
        >
          {dripping ? '垫块抹布' : '撤去抹布'}
        </button>
      </div>

      <header style={{ marginBottom: '2.25rem' }}>
        <div className="ed-tin-kicker">
          <span>{article.genre}</span>
          <span>·</span>
          <span>仿 {article.inspiredAuthor}</span>
        </div>
        <h1 className="reader-title">{article.title}</h1>
        <p className="reader-subtitle">{article.subtitle}</p>
      </header>

      <article className={`book-prose ${sizeClass}`}>
        {article.blocks.slice(0, 6).map((b, i) => (
          <p key={`r1-${i}`}>{b.text}</p>
        ))}

        <figure className="reader-figure" style={{ margin: '2.5rem 0' }}>
          <img
            src={resolveAssetPath(article.image)}
            alt={article.imageCaption || article.title}
            className="plate-img"
          />
          <figcaption className="reader-figcaption">{article.imageCaption}</figcaption>
        </figure>

        {article.blocks.slice(6).map((b, i) => (
          <p key={`r2-${i}`}>{b.text}</p>
        ))}
      </article>
    </div>
  );
}

LeakyRadiatorEdition.editionMeta = {
  articleId: '20261223-02',
  editionBadge: '实验版 · 四秒一滴极简页',
  editionTitle: '卡佛式留白与水滴节拍版',
};

export default LeakyRadiatorEdition;
