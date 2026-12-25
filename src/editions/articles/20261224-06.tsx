import { useState } from 'react';
import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';

function CinemaDoomsdayEdition({ article, fontSize }: ExperimentalEditionProps) {
  const [highlightSatire, setHighlightSatire] = useState(true);
  const sizeClass =
    fontSize === 'sm' ? 'reader-sm' : fontSize === 'lg' ? 'reader-lg' : 'reader-md';

  return (
    <div>
      <header className="reader-measure" style={{ marginBottom: '2rem' }}>
        <div className="ed-marquee">
          <div className="ed-exchange-head" style={{ marginBottom: '0.85rem' }}>
            <span className="ed-mini-label">DEC 2026 · 贺岁档排片表</span>
            <button
              type="button"
              className={`ed-persp-btn ${highlightSatire ? 'active' : ''}`}
              onClick={() => setHighlightSatire((v) => !v)}
            >
              {highlightSatire ? '反讽高亮：开' : '反讽高亮：关'}
            </button>
          </div>
          <div className="ed-marquee-row">
            <div className="ed-marquee-hall">
              <div className="ed-marquee-code">HALL 01 · 硅谷寓言</div>
              <div className="ed-marquee-name">把科技焦虑打包成贺岁档</div>
              <div className="ed-marquee-note">场次：十二月 · 满座</div>
            </div>
            <div className="ed-marquee-hall">
              <div className="ed-marquee-code">HALL 02 · 现实沙粒</div>
              <div className="ed-marquee-name">鞋里倒不出来的那粒沙</div>
              <div className="ed-marquee-note">场次：日常循环放映</div>
            </div>
          </div>
        </div>

        <div className="ed-tin-kicker">
          <span>{article.genre}</span>
          <span>·</span>
          <span>仿 {article.inspiredAuthor}</span>
        </div>
        <h1 className="reader-title">{article.title}</h1>
        <p className="reader-subtitle">{article.subtitle}</p>
      </header>

      <figure className="reader-plate-measure reader-figure">
        <img
          src={resolveAssetPath(article.image)}
          alt={article.imageCaption || article.title}
          className="plate-img"
        />
        <figcaption className="reader-figcaption">{article.imageCaption}</figcaption>
      </figure>

      <article className={`reader-measure book-prose ${sizeClass}`}>
        {article.blocks.map((block, idx) => (
          <p
            key={idx}
            className={highlightSatire && idx === 4 ? 'ed-satire-mark' : undefined}
          >
            {block.text}
          </p>
        ))}
      </article>
    </div>
  );
}

CinemaDoomsdayEdition.editionMeta = {
  articleId: '20261224-06',
  editionBadge: '实验版 · 贺岁档排片表',
  editionTitle: '影院排片表杂文版',
};

export default CinemaDoomsdayEdition;
