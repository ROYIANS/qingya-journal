import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';

function SiliconValleyCinemaWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass =
    fontSize === 'sm' ? 'reader-sm' : fontSize === 'lg' ? 'reader-lg' : 'reader-md';

  return (
    <div className="sw-w2406">
      <header className="sw2406-hero">
        <div className="sw2406-watermark" aria-hidden="true">
          DUNESDAY · 2026
        </div>
        <div className="sw-wide-wrap" style={{ position: 'relative', zIndex: 1, width: '100%' }}>
          <div className="sw2406-tag">BOX OFFICE SATIRE · NO. 004 · 2026.12.24</div>
          <h1 className="sw2406-title">{article.title}</h1>
          <p className="sw-sub" style={{ maxWidth: '38rem' }}>
            {article.subtitle}
          </p>
          <div className="sw-meta-line">
            <span>仿 {article.inspiredAuthor}</span>
            <span>{article.genre}</span>
            <span className="tabular-nums">{article.wordCount} 字</span>
          </div>
        </div>
      </header>

      <article className={`sw-prose-col book-prose ${sizeClass}`}>
        {article.blocks.slice(0, 4).map((b, i) => (
          <p key={`p1-${i}`} className={i === 0 ? 'sw-dropcap' : undefined}>
            {b.text}
          </p>
        ))}
      </article>

      <section className="sw2406-band" aria-label="影评金句">
        <blockquote>
          “在银幕上，所有模糊不清的焦虑都被捏成了具体的、有鼻子有眼的活人——电影院成了最便宜的情绪代工厂。”
        </blockquote>
      </section>

      <figure className="sw-full-plate" style={{ paddingTop: '4.5rem' }}>
        <img
          src={resolveAssetPath(article.image)}
          alt={article.imageCaption || article.title}
        />
        {article.imageCaption && <figcaption>{article.imageCaption}</figcaption>}
      </figure>

      <article className={`sw-prose-col book-prose ${sizeClass}`}>
        {article.blocks.slice(4).map((b, i) => (
          <p key={`p2-${i}`}>{b.text}</p>
        ))}
      </article>
    </div>
  );
}

SiliconValleyCinemaWorld.editionMeta = {
  articleId: '20261224-06',
  editionBadge: '',
  editionTitle: '影院黑与荧光黄海报版',
  fullBleed: true,
  surfaceTone: 'dark',
};

export default SiliconValleyCinemaWorld;
