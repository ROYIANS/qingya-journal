import { useCallback, useEffect, useRef, useState } from 'react';
import type { CSSProperties, PointerEvent } from 'react';
import { Reveal, readerSizeClass, seeded, useMounted, useReducedMotion, useSpanProgress } from '../kit';
import type { ExperimentalEditionProps } from '../types';
import { resolveAssetPath } from '../../utils/text';
import './20261229-04.css';

function paintFrostLayer(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  // Translucent hoarfrost base so the warm cabin & frozen pears remain softly visible
  const grad = ctx.createRadialGradient(w * 0.5, h * 0.5, w * 0.14, w * 0.5, h * 0.5, w * 0.68);
  grad.addColorStop(0, 'rgba(205, 228, 244, 0.34)');
  grad.addColorStop(0.55, 'rgba(216, 236, 250, 0.62)');
  grad.addColorStop(1, 'rgba(232, 244, 254, 0.84)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Deterministic peacock-tail & antler ice-crystal ferns around panes
  const rnd = seeded(2026122904);
  ctx.strokeStyle = 'rgba(242, 250, 255, 0.44)';
  ctx.lineCap = 'round';

  const drawFern = (x: number, y: number, angle: number, length: number, depth: number) => {
    if (depth <= 0 || length < 5) return;
    const midX = x + Math.cos(angle) * (length * 0.55);
    const midY = y + Math.sin(angle) * (length * 0.55);
    const x2 = x + Math.cos(angle) * length;
    const y2 = y + Math.sin(angle) * length;
    ctx.lineWidth = Math.max(0.5, depth * 0.34);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    // Fine feather needles along stem
    for (const side of [-1, 1]) {
      const fAng = angle + side * (0.55 + rnd() * 0.25);
      ctx.lineWidth = 0.5;
      ctx.beginPath();
      ctx.moveTo(midX, midY);
      ctx.lineTo(midX + Math.cos(fAng) * length * 0.42, midY + Math.sin(fAng) * length * 0.42);
      ctx.stroke();
    }

    for (let i = 0; i < 2; i++) {
      const spread = (i === 0 ? -1 : 1) * (0.34 + rnd() * 0.26);
      drawFern(x2, y2, angle + spread, length * (0.62 + rnd() * 0.12), depth - 1);
    }
  };

  // Perimeter frost clusters growing inward from window mullions & sash
  const origins: [number, number, number][] = [
    [0, 0, 0.72],
    [w, 0, 2.42],
    [0, h, -0.72],
    [w, h, -2.42],
    [w * 0.5, 0, Math.PI * 0.5],
    [w * 0.5, h, -Math.PI * 0.5],
    [0, h * 0.5, 0],
    [w, h * 0.5, Math.PI],
    [w * 0.25, 0, 1.15],
    [w * 0.75, 0, 1.98],
    [w * 0.25, h, -1.15],
    [w * 0.75, h, -1.98],
  ];

  for (const [ox, oy, ang] of origins) {
    drawFern(ox, oy, ang + (rnd() - 0.5) * 0.22, Math.min(w, h) * (0.1 + rnd() * 0.05), 4);
  }

  // Fine ice crystal speckles
  for (let i = 0; i < 160; i++) {
    const sx = rnd() * w;
    const sy = rnd() * h;
    const r = 0.6 + rnd() * 1.8;
    ctx.fillStyle = `rgba(245, 251, 255, ${(0.22 + rnd() * 0.42).toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(sx, sy, r, 0, Math.PI * 2);
    ctx.fill();
  }
}

function FrostFernCornerSvg({ side }: { side: 'left' | 'right' }) {
  return (
    <svg
      viewBox="0 0 120 260"
      className={`w20261229-04-fern-svg is-${side}`}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4 256 C22 210, 48 175, 86 130 M32 198 C56 196, 82 182, 108 164 M20 226 C42 228, 72 224, 98 210 M52 164 C66 132, 74 96, 98 58 M68 122 C84 114, 102 104, 114 88 M4 140 C26 118, 38 78, 54 24"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M86 130 L102 120 M86 130 L94 146 M98 58 L112 46 M98 58 L84 44 M54 24 L68 14 M54 24 L40 12"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeLinecap="round"
        opacity="0.72"
      />
    </svg>
  );
}

function MinusThirtyFiveWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass = readerSizeClass(fontSize);
  const mounted = useMounted();
  const reducedMotion = useReducedMotion();
  const [rootRef, pageProgress] = useSpanProgress<HTMLDivElement>();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const wipingRef = useRef(false);
  const [frostCleared, setFrostCleared] = useState(false);
  const [pearCracked, setPearCracked] = useState(false);

  const progress = mounted && !reducedMotion ? pageProgress : 0.35;
  const temperature = Math.round(-5 - progress * 30); // -5°C → -35°C
  const mercuryPct = Math.max(12, Math.round(88 - progress * 74));

  // Paint initial frosted window canvas inside rAF callback after mount
  useEffect(() => {
    if (!mounted || reducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rafId = window.requestAnimationFrame(() => {
      paintFrostLayer(canvas);
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [mounted, reducedMotion]);

  const wipeAtPoint = useCallback((clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / (rect.width || 1)) * canvas.width;
    const y = ((clientY - rect.top) / (rect.height || 1)) * canvas.height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.save();
    ctx.globalCompositeOperation = 'destination-out';
    const radius = Math.max(38, canvas.width * 0.085);
    const brush = ctx.createRadialGradient(x, y, radius * 0.15, x, y, radius);
    brush.addColorStop(0, 'rgba(0, 0, 0, 0.92)');
    brush.addColorStop(0.6, 'rgba(0, 0, 0, 0.45)');
    brush.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = brush;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }, []);

  const handlePointerDown = useCallback(
    (e: PointerEvent<HTMLCanvasElement>) => {
      wipingRef.current = true;
      wipeAtPoint(e.clientX, e.clientY);
    },
    [wipeAtPoint],
  );

  const handlePointerMove = useCallback(
    (e: PointerEvent<HTMLCanvasElement>) => {
      if (e.pointerType === 'mouse' || wipingRef.current) {
        wipeAtPoint(e.clientX, e.clientY);
      }
    },
    [wipeAtPoint],
  );

  const handlePointerUp = useCallback(() => {
    wipingRef.current = false;
  }, []);

  const handleMeltAll = useCallback(() => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      ctx?.clearRect(0, 0, canvas.width, canvas.height);
    }
    setFrostCleared(true);
  }, []);

  const handleRefrost = useCallback(() => {
    const canvas = canvasRef.current;
    if (canvas) {
      paintFrostLayer(canvas);
    }
    setFrostCleared(false);
  }, []);

  const handleCrackPear = useCallback(() => {
    setPearCracked((prev) => !prev);
  }, []);

  const b = article.blocks;
  const openingBlocks = b.slice(0, 3);
  const tallyBlock = b[3];
  const pearPrepBlock = b[4];
  const pearBiteBlocks = b.slice(5, 7);
  const closingBlocks = b.slice(7);

  const rootStyle = {
    '--chill': progress.toFixed(3),
    '--frost-creep': `${(0.18 + progress * 0.82).toFixed(2)}`,
  } as CSSProperties;

  return (
    <div className="w20261229-04" ref={rootRef} style={rootStyle}>
      {/* HERO: Frosted Four-Pane Log Cabin Window */}
      <header className="w20261229-04-hero">
        <div className="w20261229-04-hero-inner">
          <div className="w20261229-04-hero-head">
            <div className="w20261229-04-kicker">
              <span className="w20261229-04-temp-pill tabular-nums">{temperature}°C</span>
              <span>呼玛河畔 · 大兴安岭年根</span>
              <span>·</span>
              <span>{article.genre}</span>
            </div>

            <h1 className="w20261229-04-title">{article.title}</h1>
            <p className="w20261229-04-subtitle">{article.subtitle}</p>

            <div className="w20261229-04-byline">
              <span>仿 {article.inspiredAuthor}</span>
              <span>·</span>
              <span>{article.inspiredWork}</span>
              <span>·</span>
              <span className="tabular-nums">{article.wordCount} 字</span>
            </div>
          </div>

          {/* Interactive Frosted Log-Cabin Window */}
          <figure className="w20261229-04-window-frame">
            <div className="w20261229-04-window-sash">
              <img
                src={resolveAssetPath(article.image)}
                alt={article.imageCaption || article.title}
                className="w20261229-04-window-img"
              />

              {/* Wooden four-pane mullion bars */}
              <div className="w20261229-04-mullion-v" aria-hidden="true" />
              <div className="w20261229-04-mullion-h" aria-hidden="true" />

              {/* Interactive Frost Canvas (mounted & motion-enabled only) */}
              {mounted && !reducedMotion && (
                <canvas
                  ref={canvasRef}
                  width={960}
                  height={560}
                  className="w20261229-04-frost-canvas"
                  onPointerDown={handlePointerDown}
                  onPointerMove={handlePointerMove}
                  onPointerUp={handlePointerUp}
                  onPointerCancel={handlePointerUp}
                  aria-label="结满冰花的木格窗，移动指针或拖动手指擦开窗霜"
                />
              )}
            </div>

            <div className="w20261229-04-sill-bar">
              <span className="w20261229-04-wipe-hint">
                {frostCleared
                  ? '窗霜已化开 · 见搪瓷盆冻梨与红松铁皮炉'
                  : '在木格窗上划过指针 / 手指，擦开铜钱厚的冰花'}
              </span>
              {mounted && !reducedMotion && (
                <div className="w20261229-04-sill-actions">
                  <button
                    type="button"
                    className="w20261229-04-sill-btn"
                    onClick={frostCleared ? handleRefrost : handleMeltAll}
                    aria-label={frostCleared ? '重新在窗玻璃上凝结冰花' : '一口热气化开整扇窗霜'}
                  >
                    {frostCleared ? '再结冰花' : '哈气化霜'}
                  </button>
                </div>
              )}
            </div>

            {article.imageCaption && (
              <figcaption className="w20261229-04-figcaption">{article.imageCaption}</figcaption>
            )}
          </figure>
        </div>
      </header>

      {/* BODY: SCROLL-DRIVEN FREEZING TEMPERATURE RAIL + CABIN HEARTH CHAPTERS */}
      <section className="w20261229-04-body-wrap" aria-label="呼玛河林场岁暮记事">
        {/* Creeping frost ferns along outer desktop viewport edges (never touching text) */}
        <div className="w20261229-04-edge-frost is-left" aria-hidden="true">
          <FrostFernCornerSvg side="left" />
        </div>
        <div className="w20261229-04-edge-frost is-right" aria-hidden="true">
          <FrostFernCornerSvg side="right" />
        </div>

        <div className="w20261229-04-layout">
          {/* Sticky Mercury/Alcohol Thermometer Rail (Desktop) */}
          <aside className="w20261229-04-thermo-rail" aria-hidden="true">
            <div className="w20261229-04-thermo-sticky">
              <div className="w20261229-04-thermo-readout tabular-nums">{temperature}°C</div>
              <div className="w20261229-04-thermo-tube">
                <div className="w20261229-04-thermo-ticks">
                  <span>-5°</span>
                  <span>-15°</span>
                  <span>-25°</span>
                  <span>-35°</span>
                </div>
                <div className="w20261229-04-thermo-glass">
                  <div
                    className="w20261229-04-thermo-liquid"
                    style={{ height: `${mercuryPct}%` }}
                  />
                </div>
              </div>
              <div className="w20261229-04-thermo-bulb" />
              <div className="w20261229-04-thermo-status">
                {temperature > -15
                  ? '日落起霜'
                  : temperature > -26
                    ? '封江酷寒'
                    : '泼水成冰'}
              </div>
            </div>
          </aside>

          {/* Main Reading Column */}
          <div className="w20261229-04-column">
            {/* Compact Thermal Strip for Mobile */}
            <div className="w20261229-04-mobile-thermo" aria-hidden="true">
              <span className="w20261229-04-mobile-label">呼玛河气温</span>
              <div className="w20261229-04-mobile-bar">
                <span
                  className="w20261229-04-mobile-fill"
                  style={{ width: `${Math.round(progress * 100)}%` }}
                />
              </div>
              <span className="w20261229-04-mobile-val tabular-nums">{temperature}°C</span>
            </div>

            {/* Lead Excerpt */}
            <div className="w20261229-04-excerpt-card">
              <p>{article.excerpt}</p>
            </div>

            {/* Opening Blocks (P0 - P2): Deep Snow, Red Pine Stove & Big Liu's Entrance */}
            <article className={`w20261229-04-prose book-prose ${sizeClass}`}>
              {openingBlocks.map((block, idx) => (
                <Reveal
                  as="p"
                  key={`op-${idx}`}
                  variant="w20261229-04-reveal"
                  threshold={0.01}
                  className={idx === 0 ? 'w20261229-04-dropcap' : ''}
                >
                  {block.text}
                </Reveal>
              ))}
            </article>

            {/* P3: Frozen Oil-Paper Logging Tally Sheet with Blue-Black Seal */}
            {tallyBlock && (
              <Reveal
                as="section"
                variant="w20261229-04-reveal"
                threshold={0.01}
                className="w20261229-04-tally-sheet"
                aria-label="二十六号山头原木结算单"
              >
                <div className="w20261229-04-tally-head">
                  <div>
                    <span className="w20261229-04-tally-tag">二十六号山头 · 年终归楞单</span>
                    <div className="w20261229-04-tally-items tabular-nums">
                      <span>特级原木 120方</span>
                      <span>·</span>
                      <span>落叶松 80方</span>
                      <span>·</span>
                      <span>柴油 300L</span>
                      <span>·</span>
                      <span>防冻机油 4桶</span>
                    </div>
                  </div>
                  <span className="w20261229-04-blue-seal" aria-hidden="true">
                    关印
                    <br />
                    妥了
                  </span>
                </div>

                <div className={`w20261229-04-tally-prose book-prose ${sizeClass}`}>
                  <p>{tallyBlock.text}</p>
                </div>
              </Reveal>
            )}

            {/* P4: Cold Well Water & Frozen Autumn Pears */}
            {pearPrepBlock && (
              <article className={`w20261229-04-prose book-prose ${sizeClass}`}>
                <Reveal as="p" variant="w20261229-04-reveal" threshold={0.01}>
                  {pearPrepBlock.text}
                </Reveal>
              </article>
            )}

            {/* Interactive Frozen Pear Ice-Shell Stage */}
            <div className={`w20261229-04-pear-stage ${pearCracked ? 'is-cracked' : ''}`}>
              <button
                type="button"
                className="w20261229-04-pear-btn"
                onClick={handleCrackPear}
                aria-pressed={pearCracked}
                aria-label="轻敲双喜搪瓷盆里冻秋梨的透明冰壳"
              >
                <svg viewBox="0 0 220 148" className="w20261229-04-pear-svg" aria-hidden="true">
                  {/* Enamel basin rim */}
                  <ellipse cx="110" cy="108" rx="92" ry="26" fill="#203140" stroke="#DCE7F0" strokeWidth="3" />
                  <ellipse cx="110" cy="106" rx="82" ry="20" fill="#182B3A" stroke="#7AA5C2" strokeWidth="1" />
                  {/* Glossy jet-black frozen pear */}
                  <path
                    d="M110 38 C126 38, 146 66, 144 90 C142 110, 128 118, 110 118 C92 118, 78 110, 76 90 C74 66, 94 38, 110 38 Z"
                    fill={pearCracked ? '#2E1E16' : '#161414'}
                    stroke={pearCracked ? '#E5A254' : '#4C6B82'}
                    strokeWidth="1.6"
                  />
                  {/* Pear stem */}
                  <path d="M110 38 C110 28, 115 22, 120 18" stroke="#8C6E4E" strokeWidth="2.4" fill="none" strokeLinecap="round" />
                  {/* Translucent crystal ice shell intact vs cracked shards */}
                  {!pearCracked ? (
                    <path
                      d="M110 30 C132 30, 154 64, 152 92 C150 114, 132 124, 110 124 C88 124, 70 114, 68 92 C66 64, 88 30, 110 30 Z"
                      fill="rgba(196, 232, 252, 0.22)"
                      stroke="#CFEAFD"
                      strokeWidth="1.8"
                    />
                  ) : (
                    <g stroke="#D9F0FF" strokeWidth="1.6" fill="rgba(205, 236, 255, 0.28)">
                      <polygon points="74,56 54,78 66,94 82,74" />
                      <polygon points="146,56 168,76 154,96 138,76" />
                      <polygon points="94,32 112,24 122,40 100,44" />
                      <circle cx="110" cy="84" r="14" fill="rgba(242, 174, 84, 0.32)" stroke="none" />
                    </g>
                  )}
                </svg>

                <span className="w20261229-04-pear-cue">
                  {pearCracked
                    ? '喀嚓——冰壳脱落，冰凉酸甜的汁水化开了一整年的寒气'
                    : '轻敲冻梨水晶冰壳 · 水拔五分钟'}
                </span>
              </button>
            </div>

            {/* P5 - P6: Cracking the Ice Shell & Sipping the Sweet Cold Juice */}
            <article className={`w20261229-04-prose book-prose ${sizeClass}`}>
              {pearBiteBlocks.map((block, idx) => (
                <Reveal as="p" key={`pb-${idx}`} variant="w20261229-04-reveal" threshold={0.01}>
                  {block.text}
                </Reveal>
              ))}
            </article>

            {/* P7: Red Pine Charcoal Hearth Closing */}
            <section className="w20261229-04-hearth-box" aria-label="屋里红松炭火不灭">
              <div className="w20261229-04-hearth-header">
                <span className="w20261229-04-hearth-dot" aria-hidden="true" />
                <span>屋里火不灭 · 骨头里有热气</span>
              </div>
              <article className={`w20261229-04-hearth-prose book-prose ${sizeClass}`}>
                {closingBlocks.map((block, idx) => (
                  <Reveal as="p" key={`cl-${idx}`} variant="w20261229-04-reveal" threshold={0.01}>
                    {block.text}
                  </Reveal>
                ))}
              </article>
            </section>
          </div>
        </div>
      </section>

      {article.footnotes && article.footnotes.length > 0 && (
        <section className="w20261229-04-footnotes" aria-label="注释">
          <div className="w20261229-04-footnotes-inner">
            {article.footnotes.map((fn, idx) => (
              <p key={`fn-${idx}`}>{fn}</p>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

MinusThirtyFiveWorld.editionMeta = {
  articleId: '20261229-04',
  editionBadge: '',
  editionTitle: '零下三十五度窗霜与冻梨',
  fullBleed: true,
  surfaceTone: 'dark' as const,
};

export default MinusThirtyFiveWorld;
