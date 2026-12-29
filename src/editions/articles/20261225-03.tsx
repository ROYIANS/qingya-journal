import { useCallback } from 'react';
import { resolveAssetPath } from '../../utils/text';
import {
  Reveal,
  readerSizeClass,
  seeded,
  useActiveStep,
  useMounted,
  useSpanProgress,
} from '../kit';
import type { ExperimentalEditionProps } from '../types';
import './20261225-03.css';

// Alternating speaker/POV ownership during the 17:10 gift-unwrapping duet (blocks 8..15)
const DUET_SPEAKERS: ('he' | 'she')[] = ['she', 'she', 'he', 'she', 'he', 'he', 'she', 'he'];

const SNOWFLAKES = (() => {
  const rand = seeded(2026122503);
  return Array.from({ length: 42 }, (_, i) => ({
    id: i,
    cx: (rand() * 1200).toFixed(1),
    cy: (rand() * 520).toFixed(1),
    r: (0.7 + rand() * 1.4).toFixed(2),
    opacity: (0.2 + rand() * 0.5).toFixed(2),
  }));
})();

const ACTS = [
  { step: 0, id: 'w20261225-03-act1', label: '一 · 各自奔走' },
  { step: 1, id: 'w20261225-03-act2', label: '二 · 餐桌拆礼' },
  { step: 2, id: 'w20261225-03-act3', label: '三 · 中线合拢' },
];

function OHenrySplitGiftsWorld({ article, fontSize }: ExperimentalEditionProps) {
  const mounted = useMounted();
  const [spanRef, progress] = useSpanProgress<HTMLDivElement>();
  const [stageRef, activeStep] = useActiveStep<HTMLDivElement>();

  const sizeClass = readerSizeClass(fontSize);
  const currentAct = mounted ? activeStep : 0;
  const p = mounted ? progress : 0;

  const actOneBlocks = article.blocks.slice(0, 8); // Lin Chuan (left lane)
  const actTwoBlocks = article.blocks.slice(8, 16); // Alternating duet converging to centerline
  const actThreeBlocks = article.blocks.slice(16); // Centerline convergence & O. Henry twist

  const jumpToAct = useCallback((id: string) => {
    if (typeof document === 'undefined') return;
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const mergePercent = Math.min(100, Math.round(p * 100));
  const convergenceStatus =
    currentAct === 0
      ? '双线并行 · 各自瞒着对方'
      : currentAct === 1
        ? '17:10 · 同时拆开桌上的礼盒'
        : '中线合拢 · 亏本买卖算得最准';

  // Mobile gauge dots glide inward from edges to center as scroll advances
  const offsetPct = Math.max(0, 42 * (1 - Math.min(1, p * 1.25)));

  return (
    <div ref={spanRef} className="w20261225-03">
      <svg
        className="w20261225-03-snow"
        viewBox="0 0 1200 520"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        {SNOWFLAKES.map((flake) => (
          <circle
            key={flake.id}
            cx={flake.cx}
            cy={flake.cy}
            r={flake.r}
            fill="#eef2fb"
            opacity={flake.opacity}
          />
        ))}
      </svg>

      <header className="w20261225-03-hero">
        <div className="w20261225-03-hero-inner">
          <div>
            <div className="w20261225-03-kicker">
              <span>SEVENTH STREET · 6F</span>
              <span>·</span>
              <span>{article.issueNumber}</span>
              <span>·</span>
              <span>双线合拢</span>
            </div>

            <h1 className="w20261225-03-title">{article.title}</h1>
            <p className="w20261225-03-subtitle">{article.subtitle}</p>

            <div className="w20261225-03-ledger-pair" aria-label="双线开篇设定">
              <div className="w20261225-03-ledger-chip">
                <div className="w20261225-03-ledger-who">左线 · 林川</div>
                <div className="w20261225-03-ledger-item">
                  手头预算 ¥240.6 · 机械表与手工植鞣牛皮表带
                </div>
              </div>
              <div className="w20261225-03-ledger-chip w20261225-03-ledger-chip--she">
                <div className="w20261225-03-ledger-who">右线 · 苏晴</div>
                <div className="w20261225-03-ledger-item">
                  城东出版社校对 · 书桌玻璃板下的乐队巡演票
                </div>
              </div>
            </div>

            <div className="w20261225-03-meta">
              <span>{article.genre}</span>
              <span>仿 {article.inspiredAuthor} · {article.inspiredWork}</span>
              <span className="tabular-nums">{article.wordCount} 字</span>
            </div>
          </div>

          <figure className="w20261225-03-plate">
            <img
              src={resolveAssetPath(article.image)}
              alt={article.imageCaption || article.title}
              className="w20261225-03-plate-img"
            />
            {article.imageCaption && (
              <figcaption className="w20261225-03-plate-cap">{article.imageCaption}</figcaption>
            )}
          </figure>
        </div>
      </header>

      <div ref={stageRef} className="w20261225-03-stage">
        <div className="w20261225-03-convergence-bar" aria-label="双线叙事进程">
          <div className="w20261225-03-conv-tracks">
            <span className="w20261225-03-dot-he" aria-hidden="true" />
            <span>{convergenceStatus}</span>
            <span className="w20261225-03-dot-she" aria-hidden="true" />
          </div>

          <nav className="w20261225-03-conv-nav" aria-label="三幕跳转">
            {ACTS.map((act) => (
              <button
                key={act.id}
                type="button"
                className={`w20261225-03-act-btn ${
                  currentAct === act.step ? 'w20261225-03-act-btn--active' : ''
                }`}
                aria-label={`跳至${act.label}`}
                onClick={() => jumpToAct(act.id)}
              >
                {act.label}
              </button>
            ))}
          </nav>
        </div>

        {/* 幕一：左线林川 × 右侧苏晴平行线提示 */}
        <section
          id="w20261225-03-act1"
          data-step="0"
          className="w20261225-03-split-act"
          aria-label="第一幕：林川的冬日奔走"
        >
          <div>
            <div className="w20261225-03-lane-head">
              <span className="w20261225-03-dot-he" aria-hidden="true" />
              <span>左线 · 林川 · 12:00 卖掉手工牛皮表带</span>
            </div>

            <div className={`w20261225-03-prose book-prose ${sizeClass}`}>
              {actOneBlocks.map((b, i) => (
                <Reveal key={`a1-${i}`} as="div" variant="w20261225-03-lift" threshold={0.01}>
                  <p className={i === 0 ? 'w20261225-03-lead' : undefined}>{b.text}</p>
                </Reveal>
              ))}
            </div>
          </div>

          <aside className="w20261225-03-parallel-rail" aria-label="右线平行时刻">
            <div className="w20261225-03-lane-head w20261225-03-lane-head--she">
              <span className="w20261225-03-dot-she" aria-hidden="true" />
              <span>右线 · 同一时刻的苏晴</span>
            </div>

            <div className="w20261225-03-parallel-list">
              <div className="w20261225-03-parallel-item">
                <div className="w20261225-03-parallel-time">07:15 · 城东公交</div>
                <div className="w20261225-03-parallel-note">出版社校对 · 旧毛线手套</div>
              </div>
              <div className="w20261225-03-parallel-item">
                <div className="w20261225-03-parallel-time">12:00 · 印厂蓝纸</div>
                <div className="w20261225-03-parallel-note">加班盯印厂 · 约定五点归家</div>
              </div>
              <div className="w20261225-03-parallel-item">
                <div className="w20261225-03-parallel-time">17:10 · 六楼门外</div>
                <div className="w20261225-03-parallel-note">番茄牛腩 · 扁方礼盒</div>
              </div>
            </div>
          </aside>
        </section>

        {/* 幕二：17:10 餐桌拆礼 · 左右交替逼近中线 */}
        <section
          id="w20261225-03-act2"
          data-step="1"
          className="w20261225-03-duet-act"
          aria-label="第二幕：餐桌拆礼与错位显现"
        >
          <div className="w20261225-03-duet-banner">
            17:10 · 六楼餐桌中央 · 双线交替拆封
          </div>

          <div className="w20261225-03-duet-list">
            {actTwoBlocks.map((b, i) => {
              const side = DUET_SPEAKERS[i] ?? 'he';
              return (
                <div key={`a2-${i}`} className="w20261225-03-duet-row">
                  <Reveal
                    as="div"
                    className={`w20261225-03-duet-card w20261225-03-duet-card--${side} w20261225-03-prose book-prose ${sizeClass}`}
                    variant="w20261225-03-lift"
                    threshold={0.01}
                  >
                    <div className="w20261225-03-duet-who">
                      {side === 'he' ? '林川 · 手腕空落' : '苏晴 · 礼盒推来'}
                    </div>
                    <p>{b.text}</p>
                  </Reveal>
                </div>
              );
            })}
          </div>
        </section>

        {/* 幕三：中线合拢 · 满屋笑声与番茄牛腩 */}
        <section
          id="w20261225-03-act3"
          data-step="2"
          className="w20261225-03-converged"
          aria-label="第三幕：双线在中线合拢"
        >
          <div className="w20261225-03-converged-knot">
            <div className="w20261225-03-knot-dots" aria-hidden="true">
              <span className="w20261225-03-dot-he" />
              <span>×</span>
              <span className="w20261225-03-dot-she" />
            </div>
            <div className="w20261225-03-knot-title">CONVERGENCE · 双线合拢于第七街六楼</div>
            <div className="w20261225-03-knot-sub">
              光表头、黄铜表扣、栗色羊皮手套，与明天上午九点半的早场电影
            </div>
          </div>

          <div className={`w20261225-03-prose book-prose ${sizeClass}`}>
            {actThreeBlocks.map((b, i) => (
              <Reveal key={`a3-${i}`} as="div" variant="w20261225-03-lift" threshold={0.01}>
                <p>{b.text}</p>
              </Reveal>
            ))}
          </div>
        </section>
      </div>

      <div className="w20261225-03-mobile-merge" aria-label="双线合拢进度">
        <span>{currentAct === 2 ? '中线已合拢' : '他 ⇄ 她'}</span>
        <div className="w20261225-03-merge-gauge" aria-hidden="true">
          <span className="w20261225-03-merge-line" />
          <span
            className="w20261225-03-dot-he"
            style={{ transform: `translateX(${(42 - offsetPct).toFixed(1)}px)` }}
          />
          <span
            className="w20261225-03-dot-she"
            style={{ transform: `translateX(-${(42 - offsetPct).toFixed(1)}px)` }}
          />
        </div>
        <span className="tabular-nums">{mergePercent}%</span>
      </div>
    </div>
  );
}

OHenrySplitGiftsWorld.editionMeta = {
  articleId: '20261225-03',
  editionBadge: '',
  editionTitle: '他与她双线分屏及中线合拢版',
  fullBleed: true,
  surfaceTone: 'dark',
};

export default OHenrySplitGiftsWorld;
