import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';

function MidnightCinemaWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass =
    fontSize === 'sm' ? 'reader-sm' : fontSize === 'lg' ? 'reader-lg' : 'reader-md';

  return (
    <div className="sw-world-03">
      {/* Full-Bleed Widescreen Cinema Scope Hero */}
      <header className="sw03-cinema-hero">
        <img
          src={resolveAssetPath(article.image)}
          alt={article.imageCaption || article.title}
          className="sw03-hero-bg"
        />
        <div className="sw03-hero-vignette" aria-hidden="true" />

        <div className="sw03-hero-overlay">
          <div className="sw03-amber-kicker">
            7TH STREET · 6F · WINTER NIGHT · 仿 {article.inspiredAuthor}
          </div>
          <h1 className="sw03-hero-title">{article.title}</h1>
          <p className="sw03-hero-sub">{article.subtitle}</p>
        </div>
      </header>

      {/* Architectural Giant Numeral Divider 1: ¥240.60 */}
      <div className="sw03-numeral-stage" aria-hidden="true">
        <span className="sw03-huge-num tabular-nums">240.60</span>
        <span className="sw03-huge-label">十二月二十五日 · 全部可支配预算</span>
      </div>

      <section className={`sw03-prose book-prose ${sizeClass}`}>
        {article.blocks.slice(0, 8).map((b, i) => (
          <p key={`a-${i}`} className={i === 0 ? 'sw03-dropcap' : undefined}>
            {b.text}
          </p>
        ))}
      </section>

      {/* Warm Amber Full-Bleed Climax Spread: 464.00 / 09:30 */}
      <section className="sw03-amber-spread" aria-label="错位礼物对开">
        <div className="sw03-amber-inner">
          <div className="sw03-exchange-col">
            <div className="sw03-amber-num tabular-nums">¥464</div>
            <div className="sw03-amber-title">栗色羊皮手套</div>
            <p className="sw03-amber-desc">
              拆下爷爷留下的老机械表头，卖掉天天擦得油光发亮的手工植鞣牛皮表带，换一双能护住冻红指节的暖和。
            </p>
          </div>
          <div className="sw03-exchange-col">
            <div className="sw03-amber-num tabular-nums">09:30</div>
            <div className="sw03-amber-title">黄铜折叠扣与早场票</div>
            <p className="sw03-amber-desc">
              转出攒了半年稿费才抢到的绿底金字乐队前排站票，换一瓶瑞士马油膏与那副他说“能再戴十年”的铜扣。
            </p>
          </div>
        </div>
      </section>

      <section className={`sw03-prose book-prose ${sizeClass}`}>
        {article.blocks.slice(8).map((b, i) => (
          <p key={`b-${i}`}>{b.text}</p>
        ))}
      </section>
    </div>
  );
}

MidnightCinemaWorld.editionMeta = {
  articleId: '20261225-03',
  editionBadge: '',
  editionTitle: '午夜冷蓝宽银幕电影长卷',
  fullBleed: true,
  surfaceTone: 'dark',
};

export default MidnightCinemaWorld;
