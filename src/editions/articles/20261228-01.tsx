import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { Reveal, readerSizeClass, useMounted, useReducedMotion } from '../kit';
import type { ExperimentalEditionProps } from '../types';
import { resolveAssetPath } from '../../utils/text';
import './20261228-01.css';

const SLOPE_STATIONS = [
  { meters: '0.0 m', label: '西门铁栅栏 · 第七节脊椎' },
  { meters: '0.5 m', label: '十二度水泥坡 · 摩擦力' },
  { meters: '1.0 m', label: '三级青石台阶 · 母亲与重力' },
  { meters: '1.5 m', label: '友谊医院天花板 · 不可逆之律' },
  { meters: '2.0 m', label: '单向绳索 · 每一个结' },
  { meters: '2.5 m', label: '破洞线手套 · 冲上平台' },
  { meters: '3.0 m', label: '地坛南祭台 · 冬月廿日晨光' },
];

function WheelchairSlopeWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass = readerSizeClass(fontSize);
  const mounted = useMounted();
  const reducedMotion = useReducedMotion();
  const trackRef = useRef<HTMLElement | null>(null);

  // Monotonic irreversible progress (only moves forward, never retreats when scrolling back up)
  const [maxProgress, setMaxProgress] = useState(0);
  const [liveProgress, setLiveProgress] = useState(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    let rafId = 0;

    const measure = () => {
      rafId = 0;
      const el = trackRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const span = Math.max(1, rect.height - vh * 0.72);
      const p = Math.min(1, Math.max(0, (vh * 0.25 - rect.top) / span));

      setLiveProgress((prev) => (Math.abs(prev - p) > 0.003 ? p : prev));
      setMaxProgress((prev) => (p > prev + 0.002 ? p : prev));
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(measure);
      }
    };

    rafId = window.requestAnimationFrame(measure);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const wheelProgress = mounted && !reducedMotion ? maxProgress : 0.22;
  const tryingToReverse = mounted && !reducedMotion && maxProgress - liveProgress > 0.05;
  const metersCovered = (wheelProgress * 3.0).toFixed(2);
  const wheelRotDeg = Math.round(wheelProgress * 900);

  const b = article.blocks;
  const slopeBlocks = b.slice(0, 5);
  const terraceBlocks = b.slice(5);

  const slopeStyle = {
    '--wheel-p': wheelProgress.toFixed(4),
    '--wheel-pct': `${(wheelProgress * 100).toFixed(2)}%`,
    '--wheel-rot': `${wheelRotDeg}deg`,
  } as CSSProperties;

  return (
    <div className="w20261228-01" style={slopeStyle}>
      {/* HERO: Ancient Courtyard Ramp & 12° Incline Geometry */}
      <header className="w20261228-01-hero">
        <div className="w20261228-01-hero-inner">
          <div className="w20261228-01-hero-head">
            <div className="w20261228-01-kicker">
              <span className="w20261228-01-angle-tag tabular-nums">12° 倾角 · 3.0 m 缓坡</span>
              <span>一九第七天 · 冬至后第七日</span>
              <span>·</span>
              <span>{article.genre}</span>
            </div>

            <h1 className="w20261228-01-title">{article.title}</h1>
            <p className="w20261228-01-subtitle">{article.subtitle}</p>

            <div className="w20261228-01-byline">
              <span>仿 {article.inspiredAuthor}</span>
              <span>·</span>
              <span>{article.inspiredWork}</span>
              <span>·</span>
              <span className="tabular-nums">{article.wordCount} 字</span>
            </div>
          </div>

          <figure className="w20261228-01-plate">
            <div className="w20261228-01-photo-frame">
              <img
                src={resolveAssetPath(article.image)}
                alt={article.imageCaption || article.title}
                className="w20261228-01-hero-img"
              />
              {/* 12-degree geometric incline rule overlaid subtly at lower edge */}
              <svg
                viewBox="0 0 800 90"
                preserveAspectRatio="none"
                className="w20261228-01-incline-svg"
                aria-hidden="true"
              >
                <polygon points="0,90 800,12 800,90" fill="rgba(236, 235, 231, 0.92)" />
                <line x1="0" y1="90" x2="800" y2="12" stroke="#923E2E" strokeWidth="2.2" />
              </svg>
            </div>
            {article.imageCaption && (
              <figcaption className="w20261228-01-figcaption">{article.imageCaption}</figcaption>
            )}
          </figure>
        </div>
      </header>

      {/* EXCERPT THRESHOLD */}
      <section className="w20261228-01-epigraph" aria-label="卷首引语">
        <div className="w20261228-01-epigraph-inner">
          <p>{article.excerpt}</p>
        </div>
      </section>

      {/* MAIN SLOPE CORRIDOR: IRREVERSIBLE WHEEL & 12° TRACK */}
      <section className="w20261228-01-slope-section" ref={trackRef} aria-label="十二度斜坡与不可逆车轮">
        {/* Mobile compact irreversible odometer bar */}
        <div className="w20261228-01-mobile-ramp" aria-hidden="true">
          <div className="w20261228-01-mobile-ramp-top">
            <span>不可逆单向轮迹</span>
            <span className="tabular-nums">
              {tryingToReverse ? `不肯退回 · 最远 ${metersCovered} m` : `已行 ${metersCovered} / 3.00 m`}
            </span>
          </div>
          <div className="w20261228-01-mobile-track">
            <div className="w20261228-01-mobile-fill" style={{ width: `${wheelProgress * 100}%` }} />
          </div>
        </div>

        <div className="w20261228-01-slope-grid">
          {/* Desktop Sticky 12° Irreversible Wheel Slope Rail */}
          <aside className="w20261228-01-wheel-rail" aria-hidden="true">
            <div className="w20261228-01-wheel-sticky">
              <div className="w20261228-01-rail-header">
                <span className="w20261228-01-rail-tag">不可逆坡道</span>
                <span className="w20261228-01-rail-meter tabular-nums">{metersCovered} m</span>
              </div>

              {/* Vertical-to-diagonal 12° ramp graphic */}
              <div className="w20261228-01-ramp-canvas">
                <svg viewBox="0 0 130 420" className="w20261228-01-ramp-svg">
                  {/* Frosted stone slab ramp line tilted ~12° from top-left to bottom-right */}
                  <line x1="28" y1="20" x2="102" y2="395" stroke="#B7B3AA" strokeWidth="10" strokeLinecap="round" />
                  <line x1="28" y1="20" x2="102" y2="395" stroke="#6E6A63" strokeWidth="1.5" strokeDasharray="4 5" />

                  {/* Permanent rubber tire track in frost up to maxProgress */}
                  <line
                    x1="28"
                    y1="20"
                    x2={28 + wheelProgress * 74}
                    y2={20 + wheelProgress * 375}
                    stroke="#923E2E"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />

                  {/* Spoked Wheelchair Wheel positioned strictly at maxProgress */}
                  <g
                    transform={`translate(${28 + wheelProgress * 74}, ${20 + wheelProgress * 375})`}
                  >
                    <g transform={`rotate(${wheelRotDeg})`}>
                      {/* Outer rubber tire */}
                      <circle cx="0" cy="0" r="21" fill="rgba(236,235,231,0.94)" stroke="#23272B" strokeWidth="3.2" />
                      {/* Steel handrim */}
                      <circle cx="0" cy="0" r="15.5" fill="none" stroke="#923E2E" strokeWidth="1.4" />
                      {/* Eight steel spokes */}
                      <line x1="-15" y1="0" x2="15" y2="0" stroke="#4F555B" strokeWidth="1" />
                      <line x1="0" y1="-15" x2="0" y2="15" stroke="#4F555B" strokeWidth="1" />
                      <line x1="-10.6" y1="-10.6" x2="10.6" y2="10.6" stroke="#4F555B" strokeWidth="1" />
                      <line x1="10.6" y1="-10.6" x2="-10.6" y2="10.6" stroke="#4F555B" strokeWidth="1" />
                      {/* Bearing hub */}
                      <circle cx="0" cy="0" r="3.2" fill="#23272B" />
                    </g>
                  </g>
                </svg>
              </div>

              <div className={`w20261228-01-rail-note ${tryingToReverse ? 'is-locked' : ''}`}>
                {tryingToReverse ? (
                  <>
                    <strong>车轮不肯退回</strong>
                    <span>往回滚亦停驻于最远处</span>
                  </>
                ) : (
                  <>
                    <strong>单向重力</strong>
                    <span>每推一寸，即结一寸绳结</span>
                  </>
                )}
              </div>
            </div>
          </aside>

          {/* Prose Column Along the Slope (P0 - P4) */}
          <div className="w20261228-01-prose-col">
            {slopeBlocks.map((block, idx) => {
              const station = SLOPE_STATIONS[idx];
              const passed = wheelProgress >= idx * 0.16;
              return (
                <Reveal
                  as="article"
                  key={`sl-${idx}`}
                  variant="w20261228-01-reveal"
                  threshold={0.01}
                  className={`w20261228-01-stone-block ${passed ? 'is-passed' : ''}`}
                >
                  <div className="w20261228-01-station-bar">
                    <span className="w20261228-01-knot-dot" aria-hidden="true" />
                    <span className="w20261228-01-station-m tabular-nums">{station?.meters}</span>
                    <span className="w20261228-01-station-label">{station?.label}</span>
                  </div>
                  <div className={`w20261228-01-prose book-prose ${sizeClass}`}>
                    <p className={idx === 0 ? 'w20261228-01-dropcap' : undefined}>{block.text}</p>
                  </div>
                </Reveal>
              );
            })}

            {/* P5 - P6: Cresting the 12° Slope into the Winter Dawn South Altar Terrace */}
            <section className="w20261228-01-terrace" aria-label="地坛南祭台晨光">
              <div className="w20261228-01-sun-header">
                <span className="w20261228-01-winter-sun" aria-hidden="true" />
                <div>
                  <span className="w20261228-01-terrace-kicker">3.00 m · 登台豁然展开</span>
                  <div className="w20261228-01-terrace-sub">冬月二十 · 太庙后升起的微红圆盘</div>
                </div>
              </div>

              <div className={`w20261228-01-prose is-terrace book-prose ${sizeClass}`}>
                {terraceBlocks.map((block, idx) => (
                  <Reveal
                    as="p"
                    key={`tr-${idx}`}
                    variant="w20261228-01-reveal"
                    threshold={0.01}
                  >
                    {block.text}
                  </Reveal>
                ))}
              </div>

              <div className="w20261228-01-final-tally tabular-nums">
                <span>二零二六年余四日</span>
                <span>·</span>
                <span>单向最远轮迹 {metersCovered} m</span>
              </div>
            </section>
          </div>
        </div>
      </section>

      {article.footnotes && article.footnotes.length > 0 && (
        <section className="w20261228-01-footnotes" aria-label="注释">
          <div className="w20261228-01-footnotes-inner">
            {article.footnotes.map((fn, idx) => (
              <p key={`fn-${idx}`}>{fn}</p>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

WheelchairSlopeWorld.editionMeta = {
  articleId: '20261228-01',
  editionBadge: '',
  editionTitle: '十二度斜坡与不可逆车轮',
  fullBleed: true,
  surfaceTone: 'light' as const,
};

export default WheelchairSlopeWorld;
