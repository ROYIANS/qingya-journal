import { useMemo, useState } from 'react';
import {
  Reveal,
  readerSizeClass,
  seeded,
  useReducedMotion,
  useSpanProgress,
} from '../kit';
import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';
import './20261227-03.css';

interface ShoalStone {
  label: string;
  paraIndex: number;
  tone: string;
}

const SHOAL_STONES: ShoalStone[] = [
  { label: '二十几级青石阶', paraIndex: 0, tone: '#586c67' },
  { label: '三根黑杉木桩', paraIndex: 1, tone: '#4d463e' },
  { label: '老杨头与桐油桨', paraIndex: 3, tone: '#7c6449' },
  { label: '退潮后的底石', paraIndex: 6, tone: '#8f5c43' },
  { label: '待清明春水', paraIndex: 8, tone: '#3f6a63' },
];

function RecedingRiverWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass = readerSizeClass(fontSize);
  const reduced = useReducedMotion();
  const [rootRef, spanProgress] = useSpanProgress<HTMLDivElement>();
  const [selectedStone, setSelectedStone] = useState<number | null>(null);

  // 确定性生成河床鹅卵石分布（青、灰、赭红铁锈斑）
  const riverPebbles = useMemo(() => {
    const rng = seeded(2026122703);
    const palette = ['#6d7c77', '#8b887e', '#9a7057', '#5d6b66', '#a59e90', '#7a6655'];
    return Array.from({ length: 34 }, (_, i) => ({
      id: i,
      cx: Math.round(rng() * 1400),
      cy: Math.round(135 + rng() * 195),
      rx: Math.round(14 + rng() * 26),
      ry: Math.round(8 + rng() * 14),
      rot: Math.round((rng() - 0.5) * 34),
      fill: palette[Math.floor(rng() * palette.length)],
      opacity: +(0.32 + rng() * 0.34).toFixed(2),
    }));
  }, []);

  // 水位随滚动从 16vh 退落到 88vh（降级静态时停在枯水线 72vh）
  const effectiveProgress = reduced ? 0.78 : spanProgress;
  const waterTranslateVh = 16 + effectiveProgress * 72;
  const exposedSteps = Math.min(24, Math.max(1, Math.round(effectiveProgress * 24)));
  const waterDepthZhang = (2.4 - effectiveProgress * 2.1).toFixed(1);

  const firstHalf = article.blocks.slice(0, 4);
  const secondHalf = article.blocks.slice(4);

  const jumpToParagraph = (idx: number) => {
    setSelectedStone(idx);
    const target = document.getElementById(`w20261227-03-p-${idx}`);
    if (target) {
      target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
    }
  };

  // 配图水幕在页面初段（0 → 0.28）随水退淡出，让岸石逐渐清晰
  const plateWashOpacity = Math.max(0, 1 - effectiveProgress * 3.2);

  return (
    <div ref={rootRef} className="w20261227-03">
      {/* 固定背景层：水底鹅卵石 + 随滚动下降的青玉水体 */}
      <div className="w20261227-03-river-backdrop" aria-hidden="true">
        <svg
          viewBox="0 0 1400 340"
          className="w20261227-03-bed-svg"
          preserveAspectRatio="xMidYMax slice"
        >
          {/* 河岸三根黑黝黝的杉木桩 */}
          <g opacity="0.46">
            <rect x="1140" y="96" width="16" height="145" rx="3" fill="#3a332b" />
            <rect x="1178" y="114" width="14" height="128" rx="3" fill="#2e2822" />
            <rect x="1214" y="138" width="13" height="106" rx="3" fill="#463d33" />
          </g>
          {/* 浅滩鹅卵石群 */}
          {riverPebbles.map((p) => (
            <ellipse
              key={p.id}
              cx={p.cx}
              cy={p.cy}
              rx={p.rx}
              ry={p.ry}
              fill={p.fill}
              opacity={p.opacity}
              transform={`rotate(${p.rot} ${p.cx} ${p.cy})`}
            />
          ))}
        </svg>

        <div
          className="w20261227-03-water-body"
          style={{ transform: `translate3d(0, ${waterTranslateVh.toFixed(1)}vh, 0)` }}
        >
          <svg
            viewBox="0 0 1440 24"
            className="w20261227-03-water-meniscus"
            preserveAspectRatio="none"
          >
            <path
              d="M0,14 C180,2 360,22 540,12 C720,2 900,20 1080,10 C1260,2 1360,18 1440,12 L1440,24 L0,24 Z"
              fill="rgba(116, 152, 144, 0.42)"
            />
            <path
              d="M0,14 C180,2 360,22 540,12 C720,2 900,20 1080,10 C1260,2 1360,18 1440,12"
              fill="none"
              stroke="rgba(248, 250, 248, 0.65)"
              strokeWidth="1.5"
            />
          </svg>
        </div>
      </div>

      {/* 宽屏左侧：二十四级青石阶退水尺 */}
      <aside className="w20261227-03-steps-rail" aria-label="青石阶水位标尺">
        <span className="w20261227-03-gauge-title">枯水石阶</span>
        <span className="w20261227-03-gauge-val">水位 {waterDepthZhang} 丈</span>
        <div className="w20261227-03-steps-list" aria-hidden="true">
          {Array.from({ length: 24 }, (_, idx) => {
            const isExposed = idx < exposedSteps;
            const widthPct = 42 + ((idx * 7) % 52);
            return (
              <span
                key={idx}
                className={`w20261227-03-step-bar ${isExposed ? 'w20261227-03-step-bar-dry' : ''}`}
                style={{ width: `${widthPct}%` }}
              />
            );
          })}
        </div>
        <span className="w20261227-03-gauge-foot tabular-nums">
          露出 {exposedSteps}/24 级
        </span>
      </aside>

      {/* 前景文章内容 */}
      <div className="w20261227-03-foreground">
        <header className="w20261227-03-hero">
          <div className="w20261227-03-header-card">
            <div className="w20261227-03-kicker">
              <span>丙午冬月十九</span>
              <span>·</span>
              <span>数九一九第六天</span>
              <span>·</span>
              <span>{article.genre}</span>
            </div>
            <h1 className="w20261227-03-title">{article.title}</h1>
            <p className="w20261227-03-subtitle">{article.subtitle}</p>
            <div className="w20261227-03-meta">
              <span>
                仿 <strong>{article.inspiredAuthor}</strong>
              </span>
              <span>{article.inspiredWork}</span>
              <span className="tabular-nums">{article.wordCount} 字</span>
            </div>
          </div>

          <figure className="w20261227-03-plate">
            <div className="w20261227-03-plate-media">
              <img
                src={resolveAssetPath(article.image)}
                alt={article.imageCaption || article.title}
                className="w20261227-03-plate-img"
              />
              <div
                className="w20261227-03-plate-wash"
                style={{
                  opacity: plateWashOpacity,
                  transform: `scaleY(${Math.max(0.05, plateWashOpacity).toFixed(3)})`,
                }}
                aria-hidden="true"
              />
            </div>
            <figcaption className="w20261227-03-plate-cap">
              <span>{article.imageCaption}</span>
              <span className="w20261227-03-mobile-depth">
                当前水位 {waterDepthZhang} 丈 · 露石阶 {exposedSteps} 级
              </span>
            </figcaption>
          </figure>
        </header>

        <section className="w20261227-03-stream" aria-label="冬河随笔正文">
          <div className="w20261227-03-sheet">
            <article className={`w20261227-03-prose book-prose ${sizeClass}`}>
              {firstHalf.map((block, idx) => (
                <Reveal
                  key={`r1-${idx}`}
                  as="p"
                  variant="w20261227-03-settle"
                  className={idx === 0 ? 'w20261227-03-lead-p' : ''}
                >
                  <span id={`w20261227-03-p-${idx}`}>{block.text}</span>
                </Reveal>
              ))}

              {/* 枯水转折带：老木桩与退水线 */}
              <div className="w20261227-03-pilings-band" aria-hidden="true">
                <svg viewBox="0 0 360 62" className="w20261227-03-pilings-svg">
                  <line x1="12" y1="42" x2="348" y2="42" stroke="#5a827a" strokeWidth="1.2" strokeDasharray="5 4" />
                  <rect x="134" y="10" width="11" height="44" rx="2" fill="#463e35" />
                  <rect x="172" y="18" width="10" height="36" rx="2" fill="#594f44" />
                  <rect x="208" y="24" width="9" height="30" rx="2" fill="#6a5e52" />
                  <ellipse cx="92" cy="49" rx="16" ry="6" fill="#7c8782" opacity="0.65" />
                  <ellipse cx="264" cy="48" rx="18" ry="6.5" fill="#94684f" opacity="0.58" />
                </svg>
                <span className="w20261227-03-pilings-note">
                  水退两丈 · 暗礁与石阶俱清
                </span>
              </div>

              {secondHalf.map((block, idx) => {
                const realIdx = idx + 4;
                return (
                  <Reveal key={`r2-${realIdx}`} as="p" variant="w20261227-03-settle">
                    <span id={`w20261227-03-p-${realIdx}`}>{block.text}</span>
                  </Reveal>
                );
              })}
            </article>

            {/* 卷尾可点按河床底石索引 */}
            <div className="w20261227-03-shoal" aria-label="浅滩底石回看">
              <div className="w20261227-03-shoal-head">
                <h2 className="w20261227-03-shoal-title">水退尽处 · 浅滩五石</h2>
                <span className="w20261227-03-shoal-hint">点按任一鹅卵石，回看岸边旧景</span>
              </div>
              <div className="w20261227-03-stones">
                {SHOAL_STONES.map((stone) => (
                  <button
                    key={stone.paraIndex}
                    type="button"
                    className="w20261227-03-stone-btn"
                    aria-current={selectedStone === stone.paraIndex ? 'true' : undefined}
                    aria-label={`跳至段落：${stone.label}`}
                    onClick={() => jumpToParagraph(stone.paraIndex)}
                  >
                    <span
                      className="w20261227-03-stone-pebble"
                      style={{ backgroundColor: stone.tone }}
                      aria-hidden="true"
                    />
                    <span>{stone.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

RecedingRiverWorld.editionMeta = {
  articleId: '20261227-03',
  editionBadge: '',
  editionTitle: '枯水退潮与青石河床',
  fullBleed: true,
  surfaceTone: 'light',
};

export default RecedingRiverWorld;
