import { useState } from 'react';
import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';

function PlatformThreePlayEdition({ article, fontSize }: ExperimentalEditionProps) {
  const [stageLayout, setStageLayout] = useState<'spatial' | 'script'>('spatial');
  const sizeClass =
    fontSize === 'sm' ? 'reader-sm' : fontSize === 'lg' ? 'reader-lg' : 'reader-md';

  return (
    <div>
      <header className="ed-station-board">
        <div>
          <div className="ed-mini-label">三号公交站台 · 空白铁皮告示牌</div>
          <h1 className="reader-title" style={{ marginTop: '0.35rem' }}>
            {article.title}
          </h1>
          <p className="reader-subtitle">
            {article.subtitle} · 仿 {article.inspiredAuthor}
          </p>
        </div>

        <div className="ed-pessoa-modebar">
          <button
            type="button"
            className={`ed-persp-btn ${stageLayout === 'spatial' ? 'active' : ''}`}
            onClick={() => setStageLayout('spatial')}
          >
            左右站位
          </button>
          <button
            type="button"
            className={`ed-persp-btn ${stageLayout === 'script' ? 'active' : ''}`}
            onClick={() => setStageLayout('script')}
          >
            标准台本
          </button>
        </div>
      </header>

      <figure className="reader-plate-measure reader-figure">
        <img
          src={resolveAssetPath(article.image)}
          alt={article.imageCaption || article.title}
          className="plate-img"
        />
        <figcaption className="reader-figcaption">{article.imageCaption}</figcaption>
      </figure>

      <article className={`ed-script-flow ${sizeClass}`}>
        {article.blocks.map((block, idx) => {
          if (block.type === 'stage') {
            return (
              <div key={idx} className="ed-script-stage">
                {block.text}
              </div>
            );
          }

          const speakerMatch = block.text.match(/^([甲乙])：([\s\S]*)$/);
          const speaker = speakerMatch?.[1];
          const spoken = speakerMatch?.[2] ?? block.text;

          const alignClass =
            stageLayout === 'spatial'
              ? speaker === '乙'
                ? 'ed-script-b'
                : 'ed-script-a'
              : 'reader-measure';

          return (
            <div key={idx} className={`ed-script-line ${alignClass}`}>
              {speaker && <span className="ed-speaker-tag">〔{speaker}〕</span>}
              <span>{spoken}</span>
            </div>
          );
        })}
      </article>
    </div>
  );
}

PlatformThreePlayEdition.editionMeta = {
  articleId: '20261223-04',
  editionBadge: '实验版 · 站台剧场台本',
  editionTitle: '左右舞台站位独幕剧版',
};

export default PlatformThreePlayEdition;
