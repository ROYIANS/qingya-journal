import { useState } from 'react';
import {
  Reveal,
  readerSizeClass,
  usePointer,
  useReducedMotion,
  useScrollProgress,
  useSpanProgress,
} from '../kit';
import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';
import './20261227-01.css';

function BarberPoleSvg({
  progress,
  reduced,
  className,
  idSuffix,
}: {
  progress: number;
  reduced: boolean;
  className: string;
  idSuffix: string;
}) {
  // 随阅读滚动连续旋动灯柱斜纹
  const shift = reduced ? 0 : ((progress * 260) % 36);
  const clipId = `w20261227-01-pole-clip-${idSuffix}`;

  return (
    <svg
      viewBox="0 0 38 220"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <clipPath id={clipId}>
          <rect x="6" y="24" width="26" height="172" rx="3" />
        </clipPath>
        <linearGradient id={`w20261227-01-glass-${idSuffix}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#000000" stopOpacity="0.34" />
          <stop offset="28%" stopColor="#ffffff" stopOpacity="0.24" />
          <stop offset="56%" stopColor="#ffffff" stopOpacity="0.02" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.4" />
        </linearGradient>
        <linearGradient id={`w20261227-01-brass-${idSuffix}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#7a5e2f" />
          <stop offset="38%" stopColor="#dec082" />
          <stop offset="70%" stopColor="#9c7a40" />
          <stop offset="100%" stopColor="#5d441f" />
        </linearGradient>
      </defs>

      {/* 顶部氧化黄铜球冠 */}
      <circle cx="19" cy="11" r="7" fill={`url(#w20261227-01-brass-${idSuffix})`} />
      <rect x="3" y="17" width="32" height="8" rx="2" fill={`url(#w20261227-01-brass-${idSuffix})`} />

      {/* 玻璃管身与旋转螺旋条纹 */}
      <rect x="6" y="24" width="26" height="172" rx="3" fill="#efe4d0" />
      <g clipPath={`url(#${clipId})`}>
        <g transform={`translate(0, ${-shift.toFixed(1)})`}>
          {Array.from({ length: 12 }, (_, idx) => {
            const y = idx * 36 - 36;
            return (
              <g key={idx}>
                <polygon
                  points={`0,${y + 12} 40,${y - 4} 40,${y + 6} 0,${y + 22}`}
                  fill="#a63b32"
                />
                <polygon
                  points={`0,${y + 30} 40,${y + 14} 40,${y + 24} 0,${y + 40}`}
                  fill="#175860"
                />
              </g>
            );
          })}
        </g>
      </g>
      <rect
        x="6"
        y="24"
        width="26"
        height="172"
        rx="3"
        fill={`url(#w20261227-01-glass-${idSuffix})`}
      />

      {/* 底部黄铜托座 */}
      <rect x="3" y="195" width="32" height="8" rx="2" fill={`url(#w20261227-01-brass-${idSuffix})`} />
      <path d="M10 203 L28 203 L22 214 L16 214 Z" fill={`url(#w20261227-01-brass-${idSuffix})`} />
    </svg>
  );
}

function SalonMirrorWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass = readerSizeClass(fontSize);
  const reduced = useReducedMotion();
  const [rootRef, spanProgress] = useSpanProgress<HTMLDivElement>();
  const [heroMirrorRef, pointer] = usePointer<HTMLElement>();
  const [hoodRef, hoodProgress] = useScrollProgress<HTMLElement>();
  const [amberCellophane, setAmberCellophane] = useState(false);

  const imgSrc = resolveAssetPath(article.image);
  const actOneBlocks = article.blocks.slice(0, 7);
  const hoodBlocks = article.blocks.slice(7, 9);
  const actThreeBlocks = article.blocks.slice(9);

  // 下午时刻从 14:30 推门走到 16:30 菜场买笋
  const totalMinutes = Math.round(14 * 60 + 30 + spanProgress * 120);
  const hh = String(Math.floor(totalMinutes / 60)).padStart(2, '0');
  const mm = String(totalMinutes % 60).padStart(2, '0');
  const stageLabel =
    spanProgress < 0.42
      ? '铜镜前'
      : spanProgress < 0.72
        ? '铝罩封锁'
        : '四点半风起';

  // 镜面斜光随指针轻移（触屏/降级时随滚动缓移）
  const glintShift = reduced
    ? 0
    : pointer.active
      ? (pointer.x - 0.5) * 28
      : (spanProgress - 0.5) * 24;

  // 烘发铝罩随进入视口缓缓落低
  const domeDrop = reduced ? 0 : Math.min(1, Math.max(0, (hoodProgress - 0.12) * 2.2)) * 18 - 14;

  return (
    <div
      ref={rootRef}
      className={`w20261227-01 ${amberCellophane ? 'w20261227-01-amber' : ''}`}
    >
      <div className="w20261227-01-cellophane-veil" aria-hidden="true" />

      {/* 宽屏右侧固定：旋转灯柱与理发馆时刻刻度 */}
      <aside className="w20261227-01-rail" aria-label="理发馆时刻与灯柱">
        <span className="w20261227-01-rail-time">
          {hh}:{mm}
        </span>
        <BarberPoleSvg
          progress={spanProgress}
          reduced={reduced}
          className="w20261227-01-pole-svg"
          idSuffix="rail"
        />
        <span className="w20261227-01-rail-stage">{stageLabel}</span>
      </aside>

      {/* 首屏：镜中镜构图（大铜镜 + 旋转灯柱 + 月份牌内镜匾） */}
      <header className="w20261227-01-hero">
        <div className="w20261227-01-hero-grid">
          <figure ref={heroMirrorRef} className="w20261227-01-mirror-outer">
            <div className="w20261227-01-mirror-bevel">
              <img
                src={imgSrc}
                alt={article.imageCaption || article.title}
                className="w20261227-01-hero-img"
              />
              <div
                className="w20261227-01-mirror-glint"
                style={{ transform: `translate3d(${glintShift.toFixed(1)}px, 0, 0)` }}
                aria-hidden="true"
              />
            </div>

            {article.imageCaption && (
              <figcaption className="w20261227-01-mirror-echo">
                <span className="w20261227-01-caption">{article.imageCaption}</span>
                <span className="w20261227-01-echo-seal" aria-hidden="true">
                  美华
                </span>
              </figcaption>
            )}
          </figure>

          <div className="w20261227-01-hero-pole" aria-hidden="true">
            <BarberPoleSvg
              progress={spanProgress}
              reduced={reduced}
              className="w20261227-01-hero-pole-svg"
              idSuffix="hero"
            />
            <span className="w20261227-01-hero-pole-label">MEIHUA</span>
          </div>

          <div className="w20261227-01-title-mirror">
            <div className="w20261227-01-kicker">
              <span>{article.category}</span>
              <span className="w20261227-01-kicker-dot" aria-hidden="true" />
              <span>{article.genre}</span>
              <span className="w20261227-01-kicker-dot" aria-hidden="true" />
              <span className="tabular-nums">2026.12.27</span>
            </div>

            <h1 className="w20261227-01-title">{article.title}</h1>
            <p className="w20261227-01-subtitle">{article.subtitle}</p>

            <div className="w20261227-01-brass-hairline" aria-hidden="true" />

            <div className="w20261227-01-meta">
              <span>
                仿 <strong>{article.inspiredAuthor}</strong>
              </span>
              <span>{article.inspiredWork}</span>
              <span className="tabular-nums">{article.wordCount} 字</span>
            </div>

            <div className="w20261227-01-mobile-stripe" aria-hidden="true">
              <div
                className="w20261227-01-mobile-stripe-inner"
                style={{
                  transform: reduced
                    ? undefined
                    : `translate3d(${-((spanProgress * 220) % 48)}px, 0, 0)`,
                }}
              />
            </div>
          </div>
        </div>
      </header>

      {/* 第一幕：水磨石台面与氧化黄铜镜前（Blocks 0–6） */}
      <section className="w20261227-01-salon-section" aria-label="理发馆镜前">
        <div className="w20261227-01-mirror-sheet">
          <div className="w20261227-01-sheet-head">
            <span className="w20261227-01-sheet-tag">第一镜 · 推门与冷烫杠子</span>
            <span className="tabular-nums">美华理发馆 · 14:30</span>
          </div>

          <article className={`w20261227-01-prose book-prose ${sizeClass}`}>
            {actOneBlocks.map((block, idx) => {
              if (idx === 4) {
                return (
                  <Reveal variant="w20261227-01-settle" key={`b-${idx}`} className="w20261227-01-buzz-block">
                    <div className="w20261227-01-buzz-label">
                      <span className="w20261227-01-buzz-dot" aria-hidden="true" />
                      <span>水磨石台面 · 屏幕震动两下</span>
                    </div>
                    <p>{block.text}</p>
                  </Reveal>
                );
              }
              return (
                <Reveal variant="w20261227-01-settle" key={`b-${idx}`} as="p" className={idx === 0 ? 'w20261227-01-dropcap' : ''}>
                  {block.text}
                </Reveal>
              );
            })}
          </article>
        </div>
      </section>

      {/* 第二幕：立式铝壳烘发罩降下——四十分钟临时封锁（Blocks 7–8） */}
      <section ref={hoodRef} className="w20261227-01-hood-stage" aria-label="铝壳烘发机封锁时刻">
        <div className="w20261227-01-hood-shell">
          <div
            className="w20261227-01-dome-wrap"
            style={{ transform: `translate3d(0, ${domeDrop.toFixed(1)}px, 0)` }}
            aria-hidden="true"
          >
            <svg viewBox="0 0 540 120" className="w20261227-01-dome-svg">
              <defs>
                <linearGradient id="w20261227-01-alum" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#6c6d69" />
                  <stop offset="26%" stopColor="#d8d6cc" />
                  <stop offset="50%" stopColor="#a7a69f" />
                  <stop offset="76%" stopColor="#e3e0d5" />
                  <stop offset="100%" stopColor="#5c5e5b" />
                </linearGradient>
              </defs>
              <rect x="256" y="0" width="28" height="22" fill="#8e8e88" />
              <path
                d="M78 106 C86 38, 160 14, 270 14 C380 14, 454 38, 462 106 Z"
                fill="url(#w20261227-01-alum)"
                stroke="#494a47"
                strokeWidth="2"
              />
              {/* 烘发机散热孔点阵 */}
              {Array.from({ length: 9 }, (_, i) => (
                <circle
                  key={i}
                  cx={162 + i * 27}
                  cy={52}
                  r="3.2"
                  fill="#3a3b38"
                  opacity="0.7"
                />
              ))}
              <rect
                x="62"
                y="98"
                width="416"
                height="16"
                rx="8"
                fill="#c2a060"
                stroke="#6b5125"
                strokeWidth="1.5"
              />
            </svg>
          </div>

          <div className="w20261227-01-hood-chamber">
            <div className="w20261227-01-hood-bar">
              <span>第二镜 · 铝壳罩下的四十分钟</span>
              <span className="tabular-nums">中档热风 · 15:10 — 15:50</span>
            </div>

            <article className={`w20261227-01-prose book-prose ${sizeClass}`}>
              {hoodBlocks.map((block, idx) => (
                <Reveal variant="w20261227-01-settle" key={`hood-${idx}`} as="p">
                  {block.text}
                </Reveal>
              ))}
            </article>

            <div className="w20261227-01-candy-bar">
              <span className="w20261227-01-candy-note">
                {amberCellophane
                  ? '满屋瓷砖与镜影已蒙上一层淡黄玻璃纸色。'
                  : '像小时候坐在暖气片旁，把透明话梅糖纸举到眼睛前面。'}
              </span>
              <button
                type="button"
                className="w20261227-01-candy-btn"
                aria-pressed={amberCellophane}
                aria-label={amberCellophane ? '放下话梅糖玻璃纸滤镜' : '透过话梅糖玻璃纸观看理发馆'}
                onClick={() => setAmberCellophane((prev) => !prev)}
              >
                <span className="w20261227-01-candy-swatch" aria-hidden="true" />
                <span>{amberCellophane ? '放下话梅糖玻璃纸' : '举起话梅糖玻璃纸'}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 第三幕：定时器“叮”与四点半推门买笋（Blocks 9–12） */}
      <section className="w20261227-01-salon-section" aria-label="散场与四点半街景">
        <div className="w20261227-01-ding-divider" aria-hidden="true">
          <span className="w20261227-01-ding-line" />
          <span className="w20261227-01-ding-bell">40:00 · 叮</span>
          <span className="w20261227-01-ding-line" />
        </div>

        <div className="w20261227-01-mirror-sheet">
          <div className="w20261227-01-sheet-head">
            <span className="w20261227-01-sheet-tag">第三镜 · 假账与四点半的梧桐风</span>
            <span className="tabular-nums">¥ 168.00 · 16:30</span>
          </div>

          <article className={`w20261227-01-prose book-prose ${sizeClass}`}>
            {actThreeBlocks.slice(0, 3).map((block, idx) => (
              <Reveal variant="w20261227-01-settle" key={`b3-${idx}`} as="p">
                {block.text}
              </Reveal>
            ))}

            {/* 钢窗与梧桐枝影细部镜景 */}
            <figure className="w20261227-01-window-plate">
              <div className="w20261227-01-window-crop">
                <img
                  src={imgSrc}
                  alt="理发馆高大钢窗外凝着水汽的冬日梧桐枝桠"
                  className="w20261227-01-window-img"
                />
              </div>
              <figcaption className="w20261227-01-window-note">
                <span>钢窗凝汽 · 法国梧桐</span>
                <span className="tabular-nums">2026.12.27 · 16:30</span>
              </figcaption>
            </figure>

            {actThreeBlocks.slice(3).map((block, idx) => (
              <Reveal variant="w20261227-01-settle" key={`b3-end-${idx}`} as="p">
                {block.text}
              </Reveal>
            ))}
          </article>
        </div>
      </section>
    </div>
  );
}

SalonMirrorWorld.editionMeta = {
  articleId: '20261227-01',
  editionBadge: '',
  editionTitle: '镜中镜与旋转灯柱：美华理发馆',
  fullBleed: true,
  surfaceTone: 'dark',
};

export default SalonMirrorWorld;
