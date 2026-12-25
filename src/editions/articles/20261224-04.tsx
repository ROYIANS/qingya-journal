import { useState } from 'react';
import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';

function NestedGlassPageEdition({ article, fontSize }: ExperimentalEditionProps) {
  const [revealFrame, setRevealFrame] = useState(true);
  const sizeClass =
    fontSize === 'sm' ? 'reader-sm' : fontSize === 'lg' ? 'reader-lg' : 'reader-md';
  const blocks = article.blocks;

  return (
    <div>
      <header className="reader-measure" style={{ marginBottom: '2rem' }}>
        <div className="ed-exchange-head" style={{ marginBottom: '0.65rem' }}>
          <span className="ed-mini-label">METAFICTION · 叙事嵌套 · 仿 {article.inspiredAuthor}</span>
          <button
            type="button"
            className={`ed-persp-btn ${revealFrame ? 'active' : ''}`}
            onClick={() => setRevealFrame((v) => !v)}
          >
            {revealFrame ? '显影嵌套边界' : '隐去边界'}
          </button>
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

      {/* Nested Russian-doll book pages mirroring the story's metafictional loop */}
      <article className={`book-prose ${sizeClass}`}>
        <div className={revealFrame ? 'ed-nest-outer' : 'reader-measure'}>
          {revealFrame && <div className="ed-nest-label">第一重 · 窗边墨绿天鹅绒扶手椅上的读者</div>}
          {blocks[0] && <p>{blocks[0].text}</p>}

          <div className={revealFrame ? 'ed-nest-mid' : undefined}>
            {revealFrame && <div className="ed-nest-label">第二重 · 折了角的那一页平装书</div>}
            {blocks[1] && <p>{blocks[1].text}</p>}
            {blocks[2] && <p>{blocks[2].text}</p>}

            <div className={revealFrame ? 'ed-nest-inner' : undefined}>
              {revealFrame && <div className="ed-nest-label">第三重 · 玻璃窗外与纸页交汇处</div>}
              {blocks.slice(3).map((b, idx) => (
                <p key={idx} style={{ marginBottom: idx === blocks.slice(3).length - 1 ? 0 : undefined }}>
                  {b.text}
                </p>
              ))}
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}

NestedGlassPageEdition.editionMeta = {
  articleId: '20261224-04',
  editionBadge: '实验版 · 叙事嵌套书页',
  editionTitle: '三重画中画元小说版',
};

export default NestedGlassPageEdition;
