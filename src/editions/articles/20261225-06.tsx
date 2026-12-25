import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';

function CassetteVsPendantWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass =
    fontSize === 'sm' ? 'reader-sm' : fontSize === 'lg' ? 'reader-lg' : 'reader-md';

  return (
    <div>
      <header className="sw2506-hero">
        <div className="sw2506-price-duel" aria-hidden="true">
          <span className="sw2506-price-hi tabular-nums">$999/MO</span>
          <span className="sw2506-price-vs">VS</span>
          <span className="sw2506-price-lo tabular-nums">¥210 DECK</span>
        </div>

        <div className="sw-wide-wrap">
          <div className="sw-kicker" style={{ color: '#F25C2A' }}>
            AI FATIGUE · ANALOG REVIVAL · NO. 006
          </div>
          <h1 className="sw-display-title" style={{ maxWidth: '24ch', textWrap: 'balance' }}>
            {article.title}
          </h1>
          <p className="sw-sub">{article.subtitle}</p>
          <div className="sw-meta-line">
            <span>仿 {article.inspiredAuthor}</span>
            <span>{article.genre}</span>
            <span className="tabular-nums">{article.wordCount} 字</span>
          </div>
        </div>
      </header>

      <figure className="sw-full-plate" style={{ backgroundColor: '#0E1C2D' }}>
        <img
          src={resolveAssetPath(article.image)}
          alt={article.imageCaption || article.title}
        />
        {article.imageCaption && (
          <figcaption style={{ color: '#B7C4D3', paddingBottom: '1.25rem' }}>
            {article.imageCaption}
          </figcaption>
        )}
      </figure>

      <section className="sw2506-paper">
        <article className={`sw-two-col book-prose ${sizeClass}`}>
          {article.blocks.slice(0, 4).map((b, i) => (
            <p key={`p1-${i}`} className={i === 0 ? 'sw-dropcap' : undefined}>
              {b.text}
            </p>
          ))}
        </article>

        <section className="sw2506-orange-band" aria-label="评论摘句">
          <blockquote>
            “要跟算法抢回自己的脑子，恐怕没法靠下单解决，只能靠我们在某几个平平无奇的傍晚里，硬着头皮多忍受一会儿无聊、迟疑和没人点赞的安静。”
          </blockquote>
        </section>

        <article className={`sw-two-col book-prose ${sizeClass}`}>
          {article.blocks.slice(4).map((b, i) => (
            <p key={`p2-${i}`}>{b.text}</p>
          ))}
        </article>

        {article.footnotes && article.footnotes.length > 0 && (
          <aside className="sw2202-notes" aria-label="旁白注脚">
            <div className="sw2202-notes-label" style={{ color: '#D94B1E' }}>
              ENDNOTES · 华莱士式旁白注脚
            </div>
            {article.footnotes.map((note, idx) => (
              <p key={`fn-${idx}`} className="sw2202-note-item" style={{ color: '#485463' }}>
                {note}
              </p>
            ))}
          </aside>
        )}
      </section>
    </div>
  );
}

CassetteVsPendantWorld.editionMeta = {
  articleId: '20261225-06',
  editionBadge: '',
  editionTitle: '工业蓝磁带亮橙价格对峙版',
  fullBleed: true,
  surfaceTone: 'light',
};

export default CassetteVsPendantWorld;
