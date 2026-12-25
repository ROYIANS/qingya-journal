import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';

function OldStreetBarbershopWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass =
    fontSize === 'sm' ? 'reader-sm' : fontSize === 'lg' ? 'reader-lg' : 'reader-md';

  return (
    <div className="sw-w2507">
      <header className="sw2507-hero">
        <img
          src={resolveAssetPath(article.image)}
          alt={article.imageCaption || article.title}
        />
        <div className="sw2507-mask" aria-hidden="true" />
        <div
          className="sw-wide-wrap"
          style={{ position: 'relative', zIndex: 1, width: '100%', paddingBottom: '4.5rem' }}
        >
          <div className="sw-kicker" style={{ color: '#DF9B8E' }}>
            SHORT FICTION · TWENTY YEARS FOLDED
          </div>
          <h1 className="sw-display-title" style={{ maxWidth: '20ch', textWrap: 'balance' }}>
            {article.title}
          </h1>
          <p className="sw-sub">{article.subtitle}</p>
          <div className="sw-meta-line">
            <span>仿 {article.inspiredAuthor}</span>
            <span>{article.inspiredWork}</span>
            <span className="tabular-nums">{article.wordCount} 字</span>
          </div>
        </div>
      </header>

      {/* Present 2026 Winter */}
      <article className={`sw-prose-col book-prose ${sizeClass}`}>
        {article.blocks.slice(0, 8).map((b, i) => (
          <p key={`now1-${i}`} className={i === 0 ? 'sw-dropcap' : undefined}>
            {b.text}
          </p>
        ))}
      </article>

      {/* Time Fold: Summer 2006 */}
      <section className="sw2507-time-band" aria-label="二零零六年夏末回溯">
        <div className="sw2507-era-mark tabular-nums" aria-hidden="true">
          2006 · 夏末
        </div>
        <article className={`sw-prose-col book-prose ${sizeClass}`} style={{ paddingTop: 0, paddingBottom: 0 }}>
          {article.blocks.slice(8, 11).map((b, i) => (
            <p key={`past-${i}`}>{b.text}</p>
          ))}
        </article>
      </section>

      {/* Return to Present Barbershop */}
      <article className={`sw-prose-col book-prose ${sizeClass}`}>
        {article.blocks.slice(11, 18).map((b, i) => (
          <p key={`now2-${i}`}>{b.text}</p>
        ))}
      </article>

      <section className="sw2507-clay-band" aria-label="小说微光">
        <blockquote>
          “人生压根不存在什么「逃出去的人」和「留下来的人」——她们不过是各自挑了一条同样会起风湿、同样要在四十岁时操心暖气片和老房子的路，只是车厢编号不同罢了。”
        </blockquote>
      </section>

      <article className={`sw-prose-col book-prose ${sizeClass}`}>
        {article.blocks.slice(18).map((b, i) => (
          <p key={`now3-${i}`}>{b.text}</p>
        ))}
      </article>
    </div>
  );
}

OldStreetBarbershopWorld.editionMeta = {
  articleId: '20261225-07',
  editionBadge: '',
  editionTitle: '冬雨青石二十年时间断层版',
  fullBleed: true,
  surfaceTone: 'light',
};

export default OldStreetBarbershopWorld;
