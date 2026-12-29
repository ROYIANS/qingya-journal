import { useCallback, useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { Reveal, readerSizeClass, useMounted, useReducedMotion, useSpanProgress } from '../kit';
import type { ExperimentalEditionProps } from '../types';
import { resolveAssetPath } from '../../utils/text';
import './20261229-02.css';

const DEPTH_MARKS = [
  '0 FT · 冰面无风',
  '1.5 FT · 硬冰底层',
  '1.5 FT · 铁凿落冰',
  '4 FT · 冰孔涌水 1°C',
  '12 FT · 七号铅坠下沉',
  '30 FT · 触底悬停八寸',
  '30 FT · 零下十七度静候',
];

function IceFractureSvg({ flip }: { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 640 36"
      preserveAspectRatio="none"
      className={`w20261229-02-fracture-svg ${flip ? 'is-flip' : ''}`}
      aria-hidden="true"
    >
      <path
        d="M0 18 L112 16 L168 23 L244 12 L318 20 L398 14 L468 25 L556 15 L640 19"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      <path
        d="M168 23 L194 34 M318 20 L296 32 M468 25 L498 8"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.7"
        opacity="0.55"
      />
    </svg>
  );
}

function WinterRapidsIcebergWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass = readerSizeClass(fontSize);
  const mounted = useMounted();
  const reducedMotion = useReducedMotion();
  const [rootRef, pageProgress] = useSpanProgress<HTMLDivElement>();
  const [flowSpeed, setFlowSpeed] = useState(0);
  const [tautPull, setTautPull] = useState(false);

  const lastScrollYRef = useRef(0);
  const lastTimeRef = useRef(0);
  const smoothSpeedRef = useRef(0);

  // Measure real scroll velocity inside rAF callbacks to drive underwater rapid current
  useEffect(() => {
    if (typeof window === 'undefined' || reducedMotion) return;
    lastScrollYRef.current = window.scrollY;
    lastTimeRef.current = performance.now();

    let rafId = 0;
    const tick = () => {
      rafId = 0;
      const now = performance.now();
      const dt = Math.max(16, now - lastTimeRef.current);
      const dy = Math.abs(window.scrollY - lastScrollYRef.current);
      lastScrollYRef.current = window.scrollY;
      lastTimeRef.current = now;

      const rawVel = Math.min(1, dy / (dt * 1.4));
      const next = Math.max(rawVel, smoothSpeedRef.current * 0.88);
      smoothSpeedRef.current = next < 0.008 ? 0 : next;

      setFlowSpeed((prev) =>
        Math.abs(prev - smoothSpeedRef.current) > 0.01 ? smoothSpeedRef.current : prev,
      );

      if (smoothSpeedRef.current > 0) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  const handleToggleTension = useCallback(() => {
    setTautPull((v) => !v);
  }, []);

  const progress = mounted && !reducedMotion ? pageProgress : 0;
  const activeFlow = mounted && !reducedMotion ? flowSpeed : 0;
  const currentDepthFt = Math.min(30, Math.round(progress * 38));
  const surfaceBlocks = article.blocks.slice(0, 7);
  const strikeBlock = article.blocks[7];
  const duelBlocks = article.blocks.slice(8, 10);
  const closingBlocks = article.blocks.slice(10);

  const rootStyle = {
    '--flow': activeFlow.toFixed(3),
    '--flow-shift': `${(activeFlow * 34).toFixed(1)}px`,
    '--line-progress': `${(progress * 100).toFixed(1)}%`,
  } as CSSProperties;

  return (
    <div className="w20261229-02" ref={rootRef} style={rootStyle}>
      {/* HERO: Stark Glacial Horizon + Ice-Hole Cut */}
      <header className="w20261229-02-hero">
        <div className="w20261229-02-hero-top">
          <div className="w20261229-02-telemetry">
            <span>-17°C / 2°F</span>
            <span className="w20261229-02-sep" aria-hidden="true">
              /
            </span>
            <span>风速 0 m/s</span>
            <span className="w20261229-02-sep" aria-hidden="true">
              /
            </span>
            <span>{article.genre}</span>
          </div>

          <h1 className="w20261229-02-title">{article.title}</h1>
          <p className="w20261229-02-subtitle">{article.subtitle}</p>

          <div className="w20261229-02-author-row">
            <span>仿 {article.inspiredAuthor}</span>
            <span>·</span>
            <span>{article.inspiredWork}</span>
            <span>·</span>
            <span className="tabular-nums">{article.wordCount} 字</span>
          </div>
        </div>

        <figure className="w20261229-02-ice-panorama">
          <div className="w20261229-02-photo-wrap">
            <img
              src={resolveAssetPath(article.image)}
              alt={article.imageCaption || article.title}
              className="w20261229-02-hero-img"
            />
            <div className="w20261229-02-ice-glare" aria-hidden="true" />
          </div>
          {article.imageCaption && (
            <figcaption className="w20261229-02-figcaption">{article.imageCaption}</figcaption>
          )}
        </figure>
      </header>

      {/* WATERLINE / ICEBERG PRINCIPLE ZONE (P0 - P6) */}
      <section className="w20261229-02-iceberg-zone" aria-label="冰面与水下暗流">
        {/* Continuous vertical nylon fishing line piercing the ice sheet */}
        <div className="w20261229-02-nylon-axis" aria-hidden="true">
          <div className="w20261229-02-nylon-line" />
          <div className="w20261229-02-nylon-sinker" style={{ top: `${Math.min(94, progress * 110)}%` }}>
            <span className="w20261229-02-sinker-dot" />
          </div>
        </div>

        {/* Sticky subtle hydrological margin readout (desktop) */}
        <aside className="w20261229-02-hydro-rail" aria-hidden="true">
          <div className="w20261229-02-hydro-sticky">
            <div className="w20261229-02-hydro-item">
              <span className="w20261229-02-hydro-k">水深</span>
              <span className="w20261229-02-hydro-v tabular-nums">{currentDepthFt} FT</span>
            </div>
            <div className="w20261229-02-hydro-item">
              <span className="w20261229-02-hydro-k">冰下急流</span>
              <span className="w20261229-02-hydro-v tabular-nums">
                {activeFlow > 0.08 ? `${(1.2 + activeFlow * 4.6).toFixed(1)} m/s` : '静默暗涌'}
              </span>
            </div>
            <div className="w20261229-02-hydro-bars">
              <span className="w20261229-02-current-bar b1" />
              <span className="w20261229-02-current-bar b2" />
              <span className="w20261229-02-current-bar b3" />
            </div>
          </div>
        </aside>

        {/* Iceberg Excerpt Lead */}
        <div className="w20261229-02-column">
          <div className="w20261229-02-lead-ice">
            <span className="w20261229-02-lead-tag">冰山之上 1/8 · 冰山之下 7/8</span>
            <p>{article.excerpt}</p>
          </div>

          {/* Narrow floating cold-white slabs with blurred underwater ghost text beneath */}
          {surfaceBlocks.map((block, idx) => (
            <div key={`ice-${idx}`} className="w20261229-02-ice-slab-wrap">
              <div className="w20261229-02-depth-stamp" aria-hidden="true">
                <span>{DEPTH_MARKS[idx] ?? '30 FT'}</span>
                <span className="w20261229-02-depth-idx tabular-nums">0{idx + 1}</span>
              </div>

              <div className="w20261229-02-iceberg-pair">
                {/* Visible, razor-sharp above-ice prose */}
                <Reveal
                  as="article"
                  variant="w20261229-02-reveal"
                  threshold={0.01}
                  className={`w20261229-02-surface-card book-prose ${sizeClass}`}
                >
                  <p className={idx === 0 ? 'w20261229-02-first-p' : undefined}>{block.text}</p>
                </Reveal>

                {/* Submerged blurred shadow echo beneath the ice plane */}
                <div className="w20261229-02-submerged-echo" aria-hidden="true">
                  <div className="w20261229-02-undercurrent-streaks" />
                  <p>{block.text}</p>
                </div>
              </div>

              {idx < surfaceBlocks.length - 1 && (
                <div className="w20261229-02-crevasse" aria-hidden="true">
                  <IceFractureSvg flip={idx % 2 === 1} />
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* DEEP ABYSSAL WATER TRENCH: THE STRIKE & 10-MINUTE DUEL (P7 - P9) */}
      <section
        className={`w20261229-02-abyss ${tautPull ? 'is-taut' : ''}`}
        aria-label="冰下三十英尺的对峙"
      >
        {/* Underwater current lines SVG */}
        <svg
          className="w20261229-02-abyss-currents"
          viewBox="0 0 1200 420"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M-40 80 Q320 42 640 94 T1240 76" fill="none" stroke="rgba(142,201,214,0.14)" strokeWidth="1.5" />
          <path d="M-40 190 Q360 230 700 176 T1240 202" fill="none" stroke="rgba(142,201,214,0.1)" strokeWidth="1" />
          <path d="M-40 315 Q280 280 620 330 T1240 300" fill="none" stroke="rgba(142,201,214,0.12)" strokeWidth="1.2" />
        </svg>

        <div className="w20261229-02-abyss-inner">
          {/* Interactive Short Fiberglass Rod Arc & Vortex Button */}
          <div className="w20261229-02-rod-stage">
            <button
              type="button"
              className="w20261229-02-rod-btn"
              onClick={handleToggleTension}
              aria-pressed={tautPull}
              aria-label="绷紧三十磅尼龙钓线，感受冰下重鲈下拉的弧度与漩涡"
            >
              <svg viewBox="0 0 320 120" className="w20261229-02-rod-svg" aria-hidden="true">
                {/* Water hole vortex ellipses */}
                <ellipse
                  cx="236"
                  cy="96"
                  rx={tautPull ? 56 : 44}
                  ry={tautPull ? 14 : 10}
                  fill="none"
                  stroke="#68B2C2"
                  strokeWidth="1.2"
                  opacity="0.55"
                />
                <ellipse
                  cx="236"
                  cy="96"
                  rx={tautPull ? 32 : 24}
                  ry={tautPull ? 8 : 5}
                  fill="none"
                  stroke="#9EDAE6"
                  strokeWidth="1"
                  opacity="0.7"
                />
                {/* Cork handle */}
                <rect x="26" y="72" width="44" height="10" rx="3" fill="#B58E63" />
                {/* Fiberglass rod bending dynamically */}
                <path
                  d={tautPull ? 'M70 76 Q172 18 238 66' : 'M70 76 Q158 54 236 52'}
                  fill="none"
                  stroke="#E5F1F6"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  className="w20261229-02-rod-arc"
                />
                {/* Taut braided nylon line plunging into vortex */}
                <line
                  x1={tautPull ? 238 : 236}
                  y1={tautPull ? 66 : 52}
                  x2="236"
                  y2="116"
                  stroke="#D05344"
                  strokeWidth="1.6"
                  strokeDasharray={tautPull ? 'none' : '3 3'}
                />
              </svg>
              <span className="w20261229-02-rod-cue">
                {tautPull ? '三十磅编织线绷死 · 水下重鲈向河心狂奔' : '按住 / 点按试线 · 感受冰下三十英尺下拉张力'}
              </span>
            </button>
          </div>

          {/* P7: Single Electric Line */}
          {strikeBlock && (
            <Reveal variant="w20261229-02-reveal" threshold={0.01} className="w20261229-02-strike-line">
              <p>{strikeBlock.text}</p>
            </Reveal>
          )}

          {/* P8 - P9: The 10-minute Standoff */}
          <article className={`w20261229-02-abyss-prose book-prose ${sizeClass}`}>
            {duelBlocks.map((block, idx) => (
              <Reveal as="p" key={`duel-${idx}`} variant="w20261229-02-reveal" threshold={0.01}>
                {block.text}
              </Reveal>
            ))}
          </article>
        </div>
      </section>

      {/* RETURN TO CLEAN WHITE ICE: CLOSING (P10) */}
      <section className="w20261229-02-closing" aria-label="回到干净的冰面">
        <div className="w20261229-02-closing-inner">
          <div className="w20261229-02-closing-rule" aria-hidden="true">
            <span className="w20261229-02-red-buoy" />
            <span>二零二六年余七十二小时 · 冰面干净</span>
          </div>

          <article className={`w20261229-02-closing-prose book-prose ${sizeClass}`}>
            {closingBlocks.map((block, idx) => (
              <Reveal as="p" key={`end-${idx}`} variant="w20261229-02-reveal" threshold={0.01}>
                {block.text}
              </Reveal>
            ))}
          </article>
        </div>
      </section>

      {article.footnotes && article.footnotes.length > 0 && (
        <section className="w20261229-02-footnotes" aria-label="注释">
          <div className="w20261229-02-footnotes-inner">
            {article.footnotes.map((fn, idx) => (
              <p key={`fn-${idx}`}>{fn}</p>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

WinterRapidsIcebergWorld.editionMeta = {
  articleId: '20261229-02',
  editionBadge: '',
  editionTitle: '零下十七度冰山急流',
  fullBleed: true,
  surfaceTone: 'light' as const,
};

export default WinterRapidsIcebergWorld;
