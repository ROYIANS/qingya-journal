import { useState } from 'react';
import { readerSizeClass, useReducedMotion, useSpanProgress } from '../kit';
import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';
import './20261226-03.css';

function mixRgb(a: [number, number, number], b: [number, number, number], t: number): string {
  const c = Math.min(1, Math.max(0, t));
  const r = Math.round(a[0] + (b[0] - a[0]) * c);
  const g = Math.round(a[1] + (b[1] - a[1]) * c);
  const bl = Math.round(a[2] + (b[2] - a[2]) * c);
  return `rgb(${r}, ${g}, ${bl})`;
}

function MagdalenaRiverWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass = readerSizeClass(fontSize);
  const reduced = useReducedMotion();
  const [rootRef, spanProgress] = useSpanProgress<HTMLDivElement>();
  const [burnedCount, setBurnedCount] = useState(0);

  const p = reduced ? 0.5 : spanProgress;

  // 随航程色相渐变：热带泥绿河岸 (#19241a) → 锅炉余温暗铜 (#261c15) → 冲入加勒比海深蓝 (#0d2b45)
  const bgColor =
    p < 0.62
      ? mixRgb([25, 36, 26], [38, 28, 21], p / 0.62)
      : mixRgb([38, 28, 21], [13, 43, 69], (p - 0.62) / 0.38);

  // 汽船沿马格达莱纳河曲折航道向河口推进
  const boatY = 20 + p * 172;
  const boatX = 52 + Math.sin(p * Math.PI * 2.4) * 18;
  const compassAngle = -38 + p * 54;

  const voyageStage =
    p < 0.25
      ? '干端码头'
      : p < 0.55
        ? '圣索非亚'
        : p < 0.78
          ? '内格拉弯道'
          : '加勒比海口';

  const beforeBreak = article.blocks.slice(0, 8);
  const afterBreak = article.blocks.slice(8);

  const currentLetterYear = Math.min(2026, 1974 + burnedCount);

  return (
    <div ref={rootRef} className="w20261226-03" style={{ backgroundColor: bgColor }}>
      {/* 宽屏右侧固定：马格达莱纳河航道图与黄铜罗盘 */}
      <aside className="w20261226-03-chart-rail" aria-label="马格达莱纳河航道进度">
        <svg viewBox="0 0 36 36" className="w20261226-03-compass-svg" aria-hidden="true">
          <circle cx="18" cy="18" r="15" fill="none" stroke="#5e9c89" strokeWidth="1.4" />
          <circle cx="18" cy="18" r="12" fill="none" stroke="#d4a656" strokeWidth="0.8" opacity="0.6" />
          <g transform={`rotate(${compassAngle.toFixed(1)} 18 18)`}>
            <polygon points="18,6 20.6,18 18,16.5 15.4,18" fill="#d4a656" />
            <polygon points="18,30 20.4,18 18,19.5 15.6,18" fill="#5e9c89" opacity="0.7" />
          </g>
          <circle cx="18" cy="18" r="1.8" fill="#f0e6d2" />
        </svg>

        <svg viewBox="0 0 110 215" className="w20261226-03-river-svg" aria-hidden="true">
          <defs>
            <linearGradient id="w20261226-03-rivgrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#4c6b53" />
              <stop offset="65%" stopColor="#7a6845" />
              <stop offset="100%" stopColor="#3c8cc8" />
            </linearGradient>
          </defs>
          {/* 蜿蜒河道与宽阔入海口 */}
          <path
            d="M52 14 C78 46, 26 78, 58 112 C86 142, 34 164, 52 194"
            fill="none"
            stroke="url(#w20261226-03-rivgrad)"
            strokeWidth="8"
            strokeLinecap="round"
            opacity="0.52"
          />
          <path
            d="M22 198 Q55 182 88 198 L104 214 L6 214 Z"
            fill="#2b75b3"
            opacity="0.5"
          />
          {/* 地标刻度 */}
          <text x="6" y="24" fill="#c6baa2" fontSize="8">干端</text>
          <text x="6" y="96" fill="#c6baa2" fontSize="8">圣索非亚</text>
          <text x="6" y="154" fill="#c6baa2" fontSize="8">内格拉</text>
          <text x="58" y="208" fill="#9cd0ff" fontSize="8.5" textAnchor="middle">加勒比海</text>

          {/* 随滚动下行的明轮汽船标记 */}
          <g transform={`translate(${boatX.toFixed(1)}, ${boatY.toFixed(1)})`}>
            <circle cx="0" cy="0" r="8" fill="#d4a656" opacity="0.22" />
            <rect x="-5.5" y="-3.5" width="11" height="6" rx="1.5" fill="#f0e6d2" stroke="#18241c" strokeWidth="0.9" />
            <rect x="-1.5" y="-7.5" width="3" height="4.5" fill="#d4a656" />
          </g>
        </svg>

        <div className="w20261226-03-chart-status">
          <div>{voyageStage}</div>
          <div className="tabular-nums">{Math.round(p * 100)}%</div>
        </div>
      </aside>

      {/* 首屏：新格拉纳达号与黄铜罗盘 */}
      <header className="w20261226-03-hero">
        <div className="w20261226-03-hero-frame">
          <figure className="w20261226-03-plate">
            <img
              src={resolveAssetPath(article.image)}
              alt={article.imageCaption || article.title}
              className="w20261226-03-hero-img"
            />
            {article.imageCaption && (
              <figcaption className="w20261226-03-caption">
                <span>{article.imageCaption}</span>
                <span className="tabular-nums">1974 — 2026 · 新格拉纳达号</span>
              </figcaption>
            )}
          </figure>
        </div>

        <div className="w20261226-03-title-deck">
          <div className="w20261226-03-kicker">
            <span>{article.category}</span>
            <span>·</span>
            <span>{article.genre}</span>
            <span>·</span>
            <span>马格达莱纳河</span>
          </div>
          <h1 className="w20261226-03-title">{article.title}</h1>
          <p className="w20261226-03-subtitle">{article.subtitle}</p>
          <div className="w20261226-03-meta">
            <span>
              仿 <strong>{article.inspiredAuthor}</strong>
            </span>
            <span>{article.inspiredWork}</span>
            <span className="tabular-nums">{article.wordCount} 字</span>
          </div>
        </div>

        {/* 移动端航道进尺 */}
        <div className="w20261226-03-mobile-river" aria-hidden="true">
          <span>{voyageStage}</span>
          <div className="w20261226-03-mobile-track">
            <div
              className="w20261226-03-mobile-fill"
              style={{ width: `${Math.round(p * 100)}%` }}
            />
          </div>
          <span>加勒比海</span>
        </div>
      </header>

      {/* 正文航程 */}
      <section className="w20261226-03-voyage" aria-label="马格达莱纳河短篇正文">
        <div className="w20261226-03-deck-sheet">
          <article className={`w20261226-03-prose book-prose ${sizeClass}`}>
            {beforeBreak.map((block, idx) => (
              <p key={`m1-${idx}`} className={idx === 0 ? 'w20261226-03-drop' : undefined}>
                {block.text}
              </p>
            ))}

            {/* 下午四点四十五分：系泊缆绳齐齐崩断 */}
            <div className="w20261226-03-rope-break" aria-hidden="true">
              <svg viewBox="0 0 380 28" className="w20261226-03-rope-svg">
                <path
                  d="M6 14 Q86 9 166 15"
                  fill="none"
                  stroke="#cfa362"
                  strokeWidth="3.2"
                  strokeDasharray="6 3"
                />
                <path
                  d="M214 13 Q294 19 374 14"
                  fill="none"
                  stroke="#cfa362"
                  strokeWidth="3.2"
                  strokeDasharray="6 3"
                />
                <path d="M166 15 L178 8 M166 15 L180 16 M166 15 L175 23" stroke="#e5bf7e" strokeWidth="1.2" />
                <path d="M214 13 L202 7 M214 13 L200 15 M214 13 L204 22" stroke="#e5bf7e" strokeWidth="1.2" />
              </svg>
              <div className="w20261226-03-rope-label">
                16:45 · 缆绳崩断 · 冲向加勒比海口
              </div>
            </div>

            {afterBreak.map((block, idx) => (
              <p key={`m2-${idx}`}>{block.text}</p>
            ))}
          </article>

          {/* 烧信炉膛互动区：投一封未寄之信入炉，绽放蓝光 */}
          <div className="w20261226-03-furnace" aria-label="雪茄木盒烧信炉膛">
            <div className="w20261226-03-furnace-stage" aria-live="polite">
              <div className="w20261226-03-blue-glow" aria-hidden="true" />
              <div
                key={burnedCount}
                className={`w20261226-03-letter-slip ${burnedCount > 0 ? 'w20261226-03-letter-burning' : ''}`}
              >
                <div>收件：卡塔赫纳港圣胡安修道院 · 玛格丽塔·埃雷拉修女</div>
                <div className="tabular-nums">
                  {burnedCount === 0
                    ? '1974—2026 · 雪茄木盒内五十二年未寄之信'
                    : `${currentLetterYear} 年旧信化作灰烬前，绽放一抹耀眼蓝光`}
                </div>
              </div>
            </div>

            <div className="w20261226-03-furnace-foot">
              <span className="w20261226-03-furnace-meta tabular-nums">
                {burnedCount === 0
                  ? '炉膛六百度愈疮木火 · 待投信纸'
                  : `已投入炉火 ${burnedCount} 封（至 ${currentLetterYear} 年）`}
              </span>
              <button
                type="button"
                className="w20261226-03-burn-btn"
                aria-label="将雪茄木盒里的一封未寄之信投入锅炉烈火"
                onClick={() => setBurnedCount((c) => c + 1)}
              >
                投一封旧信入炉
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

MagdalenaRiverWorld.editionMeta = {
  articleId: '20261226-03',
  editionBadge: '',
  editionTitle: '马格达莱纳河航道与蓝火炉膛',
  fullBleed: true,
  surfaceTone: 'dark',
};

export default MagdalenaRiverWorld;
