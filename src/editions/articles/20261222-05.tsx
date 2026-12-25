import { useState } from 'react';
import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';

function BlackoutTestimonyEdition({ article, fontSize }: ExperimentalEditionProps) {
  const [selectedIdx, setSelectedIdx] = useState<number | 'all'>('all');
  const sizeClass =
    fontSize === 'sm' ? 'reader-sm' : fontSize === 'lg' ? 'reader-lg' : 'reader-md';

  const testimonies: { heading: string; text: string }[] = [];
  for (let i = 0; i < article.blocks.length; i += 2) {
    const sec = article.blocks[i];
    const body = article.blocks[i + 1];
    if (sec && body) {
      testimonies.push({ heading: sec.text, text: body.text });
    }
  }

  const visibleTestimonies =
    selectedIdx === 'all'
      ? testimonies.map((t, i) => ({ ...t, index: i }))
      : testimonies[selectedIdx]
        ? [{ ...testimonies[selectedIdx], index: selectedIdx }]
        : [];

  return (
    <div className="reader-measure">
      <header className="ed-dossier-head">
        <div className="ed-critique-rubric" style={{ marginBottom: '0.6rem' }}>
          <span>CASE 1219 · 永安里三号楼七楼</span>
          <span>21:04 — 21:26 · 停电二十二分钟</span>
        </div>
        <h1 className="reader-title">{article.title}</h1>
        <p className="reader-subtitle">
          {article.subtitle} · 仿 {article.inspiredAuthor}
        </p>

        <div className="ed-witness-tabs" role="group" aria-label="证人笔录筛选">
          <button
            type="button"
            className={`ed-persp-btn ${selectedIdx === 'all' ? 'active' : ''}`}
            onClick={() => setSelectedIdx('all')}
          >
            全部四份笔录
          </button>
          {testimonies.map((t, idx) => (
            <button
              key={t.heading}
              type="button"
              className={`ed-persp-btn ${selectedIdx === idx ? 'active' : ''}`}
              onClick={() => setSelectedIdx(idx)}
            >
              证人 {idx + 1}
            </button>
          ))}
        </div>
      </header>

      <figure className="reader-figure">
        <img
          src={resolveAssetPath(article.image)}
          alt={article.imageCaption || article.title}
          className="plate-img"
        />
        <figcaption className="reader-figcaption">{article.imageCaption}</figcaption>
      </figure>

      <article className={`book-prose ${sizeClass}`}>
        {visibleTestimonies.map((item) => (
          <section key={item.heading} className="ed-witness-card">
            <h2 className="ed-witness-title">{item.heading}</h2>
            <p style={{ marginBottom: 0 }}>{item.text}</p>
          </section>
        ))}
      </article>
    </div>
  );
}

BlackoutTestimonyEdition.editionMeta = {
  articleId: '20261222-05',
  editionBadge: '实验版 · 停电夜多视角卷宗',
  editionTitle: '芥川式罗生门证词案卷版',
};

export default BlackoutTestimonyEdition;
