import { useState } from 'react';
import { resolveAssetPath } from '../../utils/text';
import {
  Reveal,
  readerSizeClass,
  usePointer,
  useReducedMotion,
  useSpanProgress,
} from '../kit';
import type { ExperimentalEditionProps } from '../types';
import './20261222-03.css';

const TIER_META = [
  { label: '东崖 · 悬挑织布坊', elev: '海拔 +240m', align: 'left', depth: 7 },
  { label: '地下盐洞 · 声学风道', elev: '深度 -180m', align: 'right', depth: -9 },
  { label: '白色石拱桥 · 桥头立誓', elev: '延迟 30 年', align: 'center', depth: 5 },
  { label: '枯井与低矮门廊 · 黄昏', elev: '上升气流', align: 'left', depth: -6 },
  { label: '西崖石桥 · 卖杏仁的老妇', elev: '渡口回声', align: 'right', depth: 8 },
] as const;

function LightCitySalviaWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass = readerSizeClass(fontSize);
  const reducedMotion = useReducedMotion();
  const [rootRef, spanProgress] = useSpanProgress<HTMLDivElement>();
  const [chasmRef, pointer] = usePointer<HTMLDivElement>();
  const [echoPulse, setEchoPulse] = useState(0);

  // Subtle featherweight suspension sway driven by pointer on desktop, or gentle scroll drift on touch
  const swayX = reducedMotion
    ? 0
    : pointer.active
      ? (pointer.x - 0.5) * 2
      : Math.sin(spanProgress * Math.PI * 2) * 0.45;
  const swayY = reducedMotion ? 0 : pointer.active ? (pointer.y - 0.5) * 1.4 : 0;

  const echoYears = Math.round(spanProgress * 30);

  return (
    <div ref={rootRef} className="w20261222-03">
      {/* ── 悬于盐矿风道之上的萨尔维亚扉页 ── */}
      <header className="w20261222-03-hero">
        <div className="w20261222-03-hero-head">
          <div className="w20261222-03-kicker">
            <span>{article.genre}</span>
            <span>·</span>
            <span>仿 {article.inspiredAuthor}</span>
            <span>{article.inspiredWork}</span>
          </div>

          <h1 className="w20261222-03-title">{article.title}</h1>
          <p className="w20261222-03-subtitle">{article.subtitle}</p>

          <div className="w20261222-03-meta">
            <span>盐晶风道 · 回声延迟三十年</span>
            <span className="tabular-nums">{article.wordCount} 字</span>
          </div>
        </div>

        <div className="w20261222-03-plate-rig">
          {/* Catenary suspension cable lines */}
          <svg
            className="w20261222-03-catenary-svg"
            viewBox="0 0 900 44"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M0 4 Q450 42 900 4" fill="none" stroke="rgba(70, 105, 122, 0.34)" strokeWidth="1.2" />
            <path d="M90 0 Q450 34 810 0" fill="none" stroke="rgba(70, 105, 122, 0.18)" strokeWidth="1" />
            <line x1="160" y1="15" x2="160" y2="44" stroke="rgba(70, 105, 122, 0.4)" strokeWidth="1" />
            <line x1="740" y1="15" x2="740" y2="44" stroke="rgba(70, 105, 122, 0.4)" strokeWidth="1" />
            <circle cx="160" cy="15" r="2.6" fill="#46697A" />
            <circle cx="740" cy="15" r="2.6" fill="#46697A" />
          </svg>

          <figure
            className="w20261222-03-plate"
            style={{
              transform: reducedMotion
                ? undefined
                : `translate3d(${(swayX * 6).toFixed(1)}px, ${(swayY * 4).toFixed(1)}px, 0)`,
            }}
          >
            <div className="w20261222-03-plate-frame">
              <img
                src={resolveAssetPath(article.image)}
                alt={article.imageCaption || article.title}
                className="w20261222-03-plate-img"
              />
            </div>
            <figcaption className="w20261222-03-plate-cap">
              <span>{article.imageCaption}</span>
              <span className="tabular-nums">上升气流 · 回声跨度 {echoYears} / 30 年</span>
            </figcaption>
          </figure>
        </div>
      </header>

      {/* ── 悬于绳网之上的五座城市悬挑块 ── */}
      <div ref={chasmRef} className="w20261222-03-chasm">
        {/* Background architectural suspension web */}
        <svg
          className="w20261222-03-web-bg"
          viewBox="0 0 1000 1400"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <line x1="180" y1="0" x2="180" y2="1400" stroke="rgba(70, 105, 122, 0.14)" strokeWidth="1" />
          <line x1="500" y1="0" x2="500" y2="1400" stroke="rgba(70, 105, 122, 0.2)" strokeDasharray="4 6" strokeWidth="1" />
          <line x1="820" y1="0" x2="820" y2="1400" stroke="rgba(70, 105, 122, 0.14)" strokeWidth="1" />
          <path d="M180 240 Q500 320 820 240" fill="none" stroke="rgba(70, 105, 122, 0.16)" strokeWidth="1" />
          <path d="M180 680 Q500 760 820 680" fill="none" stroke="rgba(70, 105, 122, 0.16)" strokeWidth="1" />
          <path d="M180 1100 Q500 1180 820 1100" fill="none" stroke="rgba(70, 105, 122, 0.16)" strokeWidth="1" />
        </svg>

        <article className="w20261222-03-blocks" aria-label="萨尔维亚城志正文">
          {article.blocks.map((block, index) => {
            const tier = TIER_META[index] ?? {
              label: `悬挑块 ${index + 1}`,
              elev: '盐矿风道',
              align: 'center' as const,
              depth: 5,
            };
            const tx = reducedMotion ? 0 : swayX * tier.depth;
            const ty = reducedMotion ? 0 : swayY * Math.abs(tier.depth) * 0.45;

            return (
              <div key={`tier-${index}`}>
                <div
                  className={`w20261222-03-tier w20261222-03-tier-${tier.align}`}
                  style={{
                    transform: reducedMotion
                      ? undefined
                      : `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0)`,
                  }}
                >
                  <Reveal
                    as="section"
                    className={`w20261222-03-city-block book-prose ${sizeClass}`}
                  >
                    <div className="w20261222-03-tier-head">
                      <span>{tier.label}</span>
                      <span className="w20261222-03-elev tabular-nums">{tier.elev}</span>
                    </div>
                    <p>{block.text}</p>
                  </Reveal>
                </div>

                {/* Insert 30-Year Acoustic Wind-Shaft Interaction before the final bridge encounter */}
                {index === 3 && (
                  <div className="w20261222-03-echo-chamber" aria-live="polite">
                    <div>
                      <div className="w20261222-03-echo-kicker">盐矿声学风道 · 三十年折返</div>
                      <p className="w20261222-03-echo-status tabular-nums">
                        {echoPulse > 0
                          ? `第 ${echoPulse} 声轻语已顺风道下沉，三十年后由谷底上升气流托回桥洞。`
                          : '凡在城中开口说出的话语，顺盐晶风道盘旋下沉，三十年后原样归来。'}
                      </p>
                      <button
                        type="button"
                        className="w20261222-03-echo-btn"
                        aria-label="向地下盐矿风道发出一声轻语并观察三十年回声折返"
                        onClick={() => setEchoPulse((n) => n + 1)}
                      >
                        <span>向风道轻语 · 听三十年回声</span>
                      </button>
                    </div>

                    <svg
                      className="w20261222-03-shaft-svg"
                      viewBox="0 0 220 120"
                      role="img"
                      aria-label="盐矿风道声波下沉与三十年上升气流折返示意图"
                    >
                      {/* Limestone arch bridge */}
                      <path
                        d="M16 26 H204 M44 26 Q110 56 176 26"
                        stroke="#46697A"
                        strokeWidth="1.6"
                        fill="none"
                      />
                      {/* Deep cavern walls */}
                      <path
                        d="M44 26 L66 112 M176 26 L154 112"
                        stroke="#46697A"
                        strokeWidth="1"
                        strokeDasharray="3 4"
                        opacity="0.55"
                      />
                      {/* Vertical updraft line */}
                      <line x1="110" y1="28" x2="110" y2="108" stroke="#6C8997" strokeWidth="1" opacity="0.45" />

                      {/* Echo ring traveling down and returning up */}
                      <ellipse
                        key={`ring-${echoPulse}`}
                        cx="110"
                        cy="38"
                        rx="28"
                        ry="7"
                        fill="none"
                        stroke="#46697A"
                        strokeWidth="1.6"
                        className={echoPulse > 0 ? 'w20261222-03-wave-ring' : undefined}
                      />
                      <text x="110" y="106" textAnchor="middle" fill="#46697A" fontSize="9.5">
                        {echoPulse > 0 ? '1996 ↓ 盐洞折返 ↑ 2026' : '盐晶风道 · 延迟 30 年'}
                      </text>
                    </svg>
                  </div>
                )}
              </div>
            );
          })}
        </article>
      </div>
    </div>
  );
}

LightCitySalviaWorld.editionMeta = {
  articleId: '20261222-03',
  editionBadge: '',
  editionTitle: '悬挑绳网轻城视差版',
  fullBleed: true,
  surfaceTone: 'light',
};

export default LightCitySalviaWorld;
