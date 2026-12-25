import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';

function LeakingRadiatorTuesdayWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass =
    fontSize === 'sm' ? 'reader-sm' : fontSize === 'lg' ? 'reader-lg' : 'reader-md';

  return (
    <div className="sw-w2302">
      <header className="sw2302-hero">
        <div className="sw2302-drop" aria-hidden="true" />
        <div className="sw-kicker">MINIMALIST FICTION · TUESDAY EVENING</div>
        <h1 className="sw-display-title">{article.title}</h1>
        <p className="sw-sub">{article.subtitle}</p>
        <div className="sw-meta-line" style={{ justifyContent: 'center' }}>
          <span>仿 {article.inspiredAuthor}</span>
          <span>{article.genre}</span>
          <span className="tabular-nums">{article.wordCount} 字</span>
        </div>
      </header>

      <article className={`sw-prose-col sw2302-prose book-prose ${sizeClass}`}>
        {article.blocks.slice(0, 7).map((b, i) => (
          <p key={`p1-${i}`} className={i === 0 ? 'sw-dropcap' : undefined}>
            {b.text}
          </p>
        ))}
      </article>

      <figure className="sw-full-plate">
        <img
          src={resolveAssetPath(article.image)}
          alt={article.imageCaption || article.title}
        />
        {article.imageCaption && <figcaption>{article.imageCaption}</figcaption>}
      </figure>

      <article className={`sw-prose-col sw2302-prose book-prose ${sizeClass}`}>
        {article.blocks.slice(7).map((b, i) => (
          <p key={`p2-${i}`}>{b.text}</p>
        ))}
      </article>
    </div>
  );
}

LeakingRadiatorTuesdayWorld.editionMeta = {
  articleId: '20261223-02',
  editionBadge: '',
  editionTitle: '搪瓷纯白极致留白版',
  fullBleed: true,
  surfaceTone: 'light',
};

export default LeakingRadiatorTuesdayWorld;
