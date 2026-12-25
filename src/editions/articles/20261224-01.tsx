import { useState } from 'react';
import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';

function EmptyMailboxEdition({ article, fontSize }: ExperimentalEditionProps) {
  const [clueLit, setClueLit] = useState(false);
  const sizeClass =
    fontSize === 'sm' ? 'reader-sm' : fontSize === 'lg' ? 'reader-lg' : 'reader-md';

  return (
    <div className="reader-measure">
      <header className="ed-noir-head">
        <div className="ed-critique-rubric" style={{ marginBottom: '0.75rem' }}>
          <span>CASE FILE #1224 · BROADWAY</span>
          <span>21:30 · FREEZING RAIN</span>
        </div>
        <h1 className="reader-title">{article.title}</h1>
        <p className="reader-subtitle">
          {article.subtitle} · 仿 {article.inspiredAuthor}
        </p>
      </header>

      <figure className="ed-noir-plate">
        <img
          src={resolveAssetPath(article.image)}
          alt={article.imageCaption || article.title}
          className="plate-img"
        />
        <figcaption className="reader-figcaption">{article.imageCaption}</figcaption>
      </figure>

      <article className={`book-prose ${sizeClass}`}>
        {article.blocks.slice(0, 6).map((b, i) => (
          <p key={`n1-${i}`}>{b.text}</p>
        ))}

        <button
          type="button"
          className={`ed-coin-clue ${clueLit ? 'lit' : ''}`}
          onClick={() => setClueLit((v) => !v)}
        >
          <span className="ed-coin-ring" aria-hidden="true" />
          <div>
            <div className="ed-mini-label">信箱底层薄灰 · 物理线索</div>
            <div style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)', marginTop: '0.25rem' }}>
              {clueLit
                ? '一枚一角硬币大小的浅圆印，灰尘边缘还利落——物件刚被人取走不久。'
                : '轻触打亮手电，查看空信箱底层薄灰里的浅圆印。'}
            </div>
          </div>
        </button>

        {article.blocks.slice(6).map((b, i) => (
          <p key={`n2-${i}`}>{b.text}</p>
        ))}
      </article>
    </div>
  );
}

EmptyMailboxEdition.editionMeta = {
  articleId: '20261224-01',
  editionBadge: '实验版 · 黑色电影卷宗',
  editionTitle: '硬汉派侦探档案与微光线索版',
};

export default EmptyMailboxEdition;
