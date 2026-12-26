import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';

interface MovementGroup {
  roman: string;
  title: string;
  paragraphs: string[];
}

function parseMovements(blocks: ExperimentalEditionProps['article']['blocks']): MovementGroup[] {
  const groups: MovementGroup[] = [];
  const romans = ['I', 'II', 'III', 'IV', 'V'];

  for (const b of blocks) {
    if (b.type === 'section') {
      const idx = groups.length;
      groups.push({
        roman: romans[idx] || String(idx + 1),
        title: b.text.replace(/^[第0-9一二三四五六七八九十]+乐章[：:]?\s*/, ''),
        paragraphs: [],
      });
    } else if (groups.length > 0) {
      groups[groups.length - 1].paragraphs.push(b.text);
    } else {
      groups.push({ roman: 'I', title: '序章', paragraphs: [b.text] });
    }
  }
  return groups;
}

function BoxingDayMovementsWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass =
    fontSize === 'sm' ? 'reader-sm' : fontSize === 'lg' ? 'reader-lg' : 'reader-md';
  const movements = parseMovements(article.blocks);

  return (
    <div className="sw-w2602">
      <header className="sw2602-hero">
        <div className="sw-wide-wrap">
          <div className="sw2602-kicker">
            BOXING DAY · FOUR MOVEMENTS · KITSCH DISSECTION · NO. 007
          </div>
          <h1 className="sw2602-title" style={{ textWrap: 'balance' }}>
            {article.title}
          </h1>
          <p className="sw2602-sub">{article.subtitle}</p>
          <div className="sw2602-meta">
            <span>仿 {article.inspiredAuthor}</span>
            <span>{article.inspiredWork}</span>
            <span className="tabular-nums">{article.wordCount} 字</span>
          </div>
        </div>
      </header>

      <figure className="sw-full-plate" style={{ backgroundColor: '#141416' }}>
        <img
          src={resolveAssetPath(article.image)}
          alt={article.imageCaption || article.title}
        />
        {article.imageCaption && (
          <figcaption style={{ color: '#C8A97E', paddingBottom: '1.25rem' }}>
            {article.imageCaption}
          </figcaption>
        )}
      </figure>

      <div className="sw2602-paper-grid">
        {/* Movements 1 & 2 */}
        {movements.slice(0, 2).map((mvt) => (
          <section key={`mvt-${mvt.roman}`} className="sw2602-movement-block">
            <div className="sw2602-movement-head">
              <span className="sw2602-mvt-num tabular-nums" aria-hidden="true">
                {mvt.roman}
              </span>
              <h2 className="sw2602-mvt-title">{mvt.title}</h2>
            </div>
            <article className={`book-prose ${sizeClass}`}>
              {mvt.paragraphs.map((text, pIdx) => (
                <p key={`p-${mvt.roman}-${pIdx}`} className={pIdx === 0 ? 'sw-dropcap' : undefined}>
                  {text}
                </p>
              ))}
            </article>
          </section>
        ))}

        {/* Carmine Interlude on Kitsch */}
        <section className="sw2602-red-band" aria-label="昆德拉媚俗命题">
          <blockquote>
            “媚俗引起两滴感动的眼泪：第一滴眼泪说我把过往扔掉了，我好轻盈；第二滴眼泪说看着我扔掉九十件衣服并在网上获赞，全人类和我一起被感动，多美啊！”
          </blockquote>
        </section>

        {/* Movements 3 & 4 */}
        {movements.slice(2).map((mvt) => (
          <section key={`mvt-${mvt.roman}`} className="sw2602-movement-block">
            <div className="sw2602-movement-head">
              <span className="sw2602-mvt-num tabular-nums" aria-hidden="true">
                {mvt.roman}
              </span>
              <h2 className="sw2602-mvt-title">{mvt.title}</h2>
            </div>
            <article className={`book-prose ${sizeClass}`}>
              {mvt.paragraphs.map((text, pIdx) => (
                <p key={`p-${mvt.roman}-${pIdx}`}>{text}</p>
              ))}
            </article>
          </section>
        ))}
      </div>
    </div>
  );
}

BoxingDayMovementsWorld.editionMeta = {
  articleId: '20261226-02',
  editionBadge: '',
  editionTitle: '中欧激进红白黑大字报四乐章版',
  fullBleed: true,
  surfaceTone: 'dark',
};

export default BoxingDayMovementsWorld;
