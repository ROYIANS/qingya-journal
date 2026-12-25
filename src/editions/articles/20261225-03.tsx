import { useState } from 'react';
import type { ExperimentalEditionProps } from '../types';
import { resolveAssetPath } from '../../utils/text';

function SeventhStreetEdition({ article, fontSize }: ExperimentalEditionProps) {
  const [perspective, setPerspective] = useState<'both' | 'linchuan' | 'suqing'>('both');

  const sizeClass =
    fontSize === 'sm' ? 'reader-sm' : fontSize === 'lg' ? 'reader-lg' : 'reader-md';
  const blocks = article.blocks;

  return (
    <div className="ed-seventh">
      {/* Top Opening: Cold Winter Math Ledger + Title */}
      <header className="ed-seventh-header">
        <div className="ed-ledger-strip" aria-label="圣诞夜账目">
          <div className="ed-ledger-cell">
            <span className="ed-ledger-k">可用预算</span>
            <span className="ed-ledger-v tabular-nums">¥ 240.60</span>
          </div>
          <div className="ed-ledger-cell">
            <span className="ed-ledger-k">栗色羊皮手套</span>
            <span className="ed-ledger-v tabular-nums">¥ 464.00</span>
          </div>
          <div className="ed-ledger-cell">
            <span className="ed-ledger-k">差额鸿沟</span>
            <span className="ed-ledger-v ed-ledger-accent tabular-nums">- ¥ 223.40</span>
          </div>
        </div>

        <div className="ed-seventh-title-grid">
          <div className="ed-seventh-title-main">
            <div className="ed-tin-kicker">
              <span>{article.genre}</span>
              <span>·</span>
              <span>仿 {article.inspiredAuthor}</span>
            </div>
            <h1 className="ed-seventh-title">{article.title}</h1>
            <p className="ed-seventh-sub">{article.subtitle}</p>
          </div>
          <div className="ed-seventh-vert" aria-hidden="true">
            第七街 · 六楼一居室 · 冬夜
          </div>
        </div>
      </header>

      {/* Act 1 */}
      <article className={`reader-measure book-prose ${sizeClass}`}>
        {blocks.slice(0, 8).map((b, i) => (
          <p key={`s1-${i}`}>{b.text}</p>
        ))}
      </article>

      {/* Climax Centerpiece: The Mismatched Gift Exchange (Two Physical Artifacts Side by Side) */}
      <section className="ed-exchange-stage" aria-label="错位礼物物证对开">
        <div className="ed-exchange-head">
          <span className="ed-mini-label">下午五点十分 · 餐桌中央的错位交换</span>
          <div className="ed-perspective-tabs" role="group" aria-label="视角切换">
            <button
              type="button"
              className={`ed-persp-btn ${perspective === 'both' ? 'active' : ''}`}
              onClick={() => setPerspective('both')}
            >
              全览
            </button>
            <button
              type="button"
              className={`ed-persp-btn ${perspective === 'linchuan' ? 'active' : ''}`}
              onClick={() => setPerspective('linchuan')}
            >
              林川侧
            </button>
            <button
              type="button"
              className={`ed-persp-btn ${perspective === 'suqing' ? 'active' : ''}`}
              onClick={() => setPerspective('suqing')}
            >
              苏晴侧
            </button>
          </div>
        </div>

        <div className="ed-exchange-cards">
          {/* Left: Kraft parcel tag (Sold watch strap -> bought sheepskin gloves) */}
          <div
            className={`ed-parcel-card ${
              perspective === 'suqing' ? 'dimmed' : perspective === 'linchuan' ? 'focused' : ''
            }`}
          >
            <div className="ed-parcel-tag">牛皮纸麻绳包 · 林川赠</div>
            <div className="ed-parcel-item">栗色羊皮手套（一副）</div>
            <div className="ed-parcel-trade">代价：卖掉手工植鞣牛皮表带（得 ¥250）</div>
            <p className="ed-parcel-whisper">
              “回家路上把光秃秃的表头揣进兜里，手腕空落落的，冷风一吹，倒真有点像割了块肉。”
            </p>
          </div>

          {/* Right: Perforated Movie Ticket Stub (Sold indie band tickets -> bought watch clasp & oil) */}
          <div
            className={`ed-ticket-card ${
              perspective === 'linchuan' ? 'dimmed' : perspective === 'suqing' ? 'focused' : ''
            }`}
          >
            <div className="ed-ticket-stub-top">
              <span>ADMIT TWO · 特价早场</span>
              <span className="tabular-nums">09:30 AM</span>
            </div>
            <div className="ed-parcel-item">瑞士马油护理膏 + 黄铜折叠扣</div>
            <div className="ed-parcel-trade">代价：转出两张绿底金字乐队前排站票</div>
            <p className="ed-parcel-whisper">
              “原压在书桌玻璃板底下的演出票不见了，原地只压着一张明天上午九点半的普通电影票。”
            </p>
          </div>
        </div>
      </section>

      {/* Act 2 + Window Plate */}
      <article className={`reader-measure book-prose ${sizeClass}`}>
        {blocks.slice(8, 17).map((b, i) => (
          <p key={`s2-${i}`}>{b.text}</p>
        ))}
      </article>

      <figure className="reader-plate-measure ed-seventh-plate">
        <img
          src={resolveAssetPath(article.image)}
          alt={article.imageCaption || article.title}
          className="plate-img"
        />
        <figcaption className="reader-figcaption">{article.imageCaption}</figcaption>
      </figure>

      {/* Warm Ending */}
      <article className={`reader-measure book-prose ${sizeClass}`}>
        {blocks.slice(17).map((b, i) => (
          <p key={`s3-${i}`}>{b.text}</p>
        ))}
      </article>
    </div>
  );
}

SeventhStreetEdition.editionMeta = {
  articleId: '20261225-03',
  editionBadge: '实验版 · 冬夜错位账本',
  editionTitle: '冬夜账单与撕裂票根版',
};

export default SeventhStreetEdition;
