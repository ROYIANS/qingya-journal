import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';

function WinterRiverCeladonWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass =
    fontSize === 'sm' ? 'reader-sm' : fontSize === 'lg' ? 'reader-lg' : 'reader-md';

  const bandOne = article.blocks.slice(0, 3);
  const bandTwo = article.blocks.slice(3, 6);
  const bandThree = article.blocks.slice(6);

  return (
    <div className="sw-w2703">
      {/* Full-Bleed Misty Winter River Panorama Hero */}
      <header className="sw2703-hero">
        <img
          src={resolveAssetPath(article.image)}
          alt={article.imageCaption || article.title}
          className="sw2703-hero-img"
        />
        <div className="sw2703-hero-mist" aria-hidden="true" />

        <div className="sw2703-hero-content">
          <div className="sw2703-kicker">丙午冬月十九 · 一九第六天 · 枯水河纪事</div>
          <h1 className="sw2703-title">{article.title}</h1>
          <p className="sw2703-sub">{article.subtitle}</p>
          <div className="sw2703-meta">
            <span>仿 {article.inspiredAuthor}</span>
            <span>·</span>
            <span>{article.inspiredWork}</span>
            <span>·</span>
            <span className="tabular-nums">{article.wordCount} 字</span>
          </div>
        </div>
      </header>

      {/* Band 1: Pale Morning River-Mist Celadon */}
      <section className="sw2703-band sw2703-band-mist">
        {article.imageCaption && (
          <p className="sw2703-caption-bar">{article.imageCaption}</p>
        )}
        <article className={`sw2703-prose book-prose ${sizeClass}`}>
          {bandOne.map((b, i) => (
            <p key={`b1-${i}`} className={i === 0 ? 'sw2703-dropcap' : undefined}>
              {b.text}
            </p>
          ))}
        </article>
      </section>

      {/* Band 2: Exposed River-Stone Warm Grey */}
      <section className="sw2703-band sw2703-band-stone">
        <div className="sw2703-waterline" aria-label="渡工原话">
          <blockquote>
            “水总不能一年到头都涨着。河要喘口气，两岸的石头也要见见风，不然青苔捂厚了，开春人踩上去全得滑进水里。”
          </blockquote>
          <cite>老杨 · 青石码头木渡船</cite>
        </div>

        <article className={`sw2703-prose book-prose ${sizeClass}`}>
          {bandTwo.map((b, i) => (
            <p key={`b2-${i}`}>{b.text}</p>
          ))}
        </article>
      </section>

      {/* Band 3: Deep Ink-Blue River Dusk */}
      <section className="sw2703-band sw2703-band-dusk">
        <article className={`sw2703-prose book-prose ${sizeClass}`}>
          {bandThree.map((b, i) => (
            <p key={`b3-${i}`}>{b.text}</p>
          ))}
        </article>
        <div className="sw2703-dusk-signoff" aria-hidden="true">
          春水自会漫回青石阶
        </div>
      </section>
    </div>
  );
}

WinterRiverCeladonWorld.editionMeta = {
  articleId: '20261227-03',
  editionBadge: '',
  editionTitle: '枯水冬河青瓷暮色渐变长卷',
  fullBleed: true,
  surfaceTone: 'light',
};

export default WinterRiverCeladonWorld;
