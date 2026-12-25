import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';

function FilmNoirMailboxWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass =
    fontSize === 'sm' ? 'reader-sm' : fontSize === 'lg' ? 'reader-lg' : 'reader-md';

  return (
    <div className="sw-w2401">
      <header className="sw2401-hero">
        <img
          src={resolveAssetPath(article.image)}
          alt={article.imageCaption || article.title}
        />
        <div className="sw2401-mask" aria-hidden="true" />
        <div
          className="sw-wide-wrap"
          style={{ position: 'relative', zIndex: 1, width: '100%', paddingBottom: '4.5rem' }}
        >
          <div className="sw-kicker">FILM NOIR · CASE 402 · 21:30</div>
          <h1 className="sw-display-title">{article.title}</h1>
          <p className="sw-sub">{article.subtitle}</p>
          <div className="sw-meta-line">
            <span>仿 {article.inspiredAuthor}</span>
            <span>{article.genre}</span>
            <span className="tabular-nums">{article.wordCount} 字</span>
          </div>
        </div>
      </header>

      <article className={`sw-prose-col book-prose ${sizeClass}`}>
        {article.blocks.slice(0, 6).map((b, i) => (
          <p key={`p1-${i}`} className={i === 0 ? 'sw-dropcap' : undefined}>
            {b.text}
          </p>
        ))}
      </article>

      <section className="sw2401-band" aria-label="案件旁白">
        <p>
          “大多数人雇侦探，并不是为了找回丢掉的东西，只是想花一百美元，让一个陌生人替他们确认一遍：那扇门后面确实已经没人住了。”
        </p>
      </section>

      <article className={`sw-prose-col book-prose ${sizeClass}`}>
        {article.blocks.slice(6).map((b, i) => (
          <p key={`p2-${i}`}>{b.text}</p>
        ))}
      </article>
    </div>
  );
}

FilmNoirMailboxWorld.editionMeta = {
  articleId: '20261224-01',
  editionBadge: '',
  editionTitle: '1940s黑白雨夜硬汉电影版',
  fullBleed: true,
  surfaceTone: 'dark',
};

export default FilmNoirMailboxWorld;
