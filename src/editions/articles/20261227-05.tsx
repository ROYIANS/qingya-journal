import { useEffect, useMemo, useRef, useState } from 'react';
import { readerSizeClass, useReducedMotion, useSpanProgress } from '../kit';
import { resolveAssetPath } from '../../utils/text';
import type { ContentBlock } from '../../types/journal';
import type { ExperimentalEditionProps } from '../types';
import './20261227-05.css';

interface HaibunStop {
  index: number;
  heading: string;
  prose: string[];
  haiku: string[];
  shortName: string;
  distance: string;
  seal: string;
  seasonNote: string;
}

const STOP_META = [
  { shortName: '一 晨站', distance: '〇里 · 黎明前', seal: '茶', seasonNote: '铁皮亭 · 零下三度' },
  { shortName: '二 山口', distance: '七里 · 过午', seal: '面', seasonNote: '靛蓝布帘 · 热荞麦' },
  { shortName: '三 柿树', distance: '十四里 · 午后', seal: '柿', seasonNote: '焦墨枯枝 · 双鸦' },
  { shortName: '四 空亭', distance: '廿二里 · 申时', seal: '票', seasonNote: '旧渡口 · 绿锈硬币' },
  { shortName: '五 杉林', distance: '三十里 · 日落', seal: '炭', seasonNote: '山麓客栈 · 空页手账' },
];

function parseStops(blocks: ContentBlock[]): HaibunStop[] {
  const stops: HaibunStop[] = [];
  let current: HaibunStop | null = null;

  for (const b of blocks) {
    if (b.type === 'section') {
      const idx = stops.length;
      const meta = STOP_META[idx] ?? {
        shortName: `第${idx + 1}驿`,
        distance: `${idx * 7}里`,
        seal: '冬',
        seasonNote: '岁暮行脚',
      };
      current = {
        index: idx,
        heading: b.text,
        prose: [],
        haiku: [],
        ...meta,
      };
      stops.push(current);
    } else if (b.type === 'p') {
      if (!current) {
        current = {
          index: 0,
          heading: '',
          prose: [],
          haiku: [],
          ...STOP_META[0],
        };
        stops.push(current);
      }
      current.prose.push(b.text);
    } else if (b.type === 'poem') {
      if (!current) {
        current = {
          index: 0,
          heading: '',
          prose: [],
          haiku: [],
          ...STOP_META[0],
        };
        stops.push(current);
      }
      current.haiku.push(b.text);
    }
  }
  return stops;
}

function StopMotifSvg({ index }: { index: number }) {
  if (index === 0) {
    return (
      <svg viewBox="0 0 44 22" className="w20261227-05-motif-svg" aria-hidden="true">
        <path d="M12 18 L14 8 L26 8 L28 18 Z" fill="none" stroke="#201e1b" strokeWidth="1.2" />
        <path d="M18 6 C17 3 21 3 20 0" fill="none" stroke="#56524b" strokeWidth="1" />
        <path d="M23 6 C22 3 26 3 25 1" fill="none" stroke="#56524b" strokeWidth="1" />
      </svg>
    );
  }
  if (index === 1) {
    return (
      <svg viewBox="0 0 44 22" className="w20261227-05-motif-svg" aria-hidden="true">
        <line x1="6" y1="4" x2="38" y2="4" stroke="#201e1b" strokeWidth="1.2" />
        <rect x="10" y="4" width="10" height="14" fill="#2c465e" opacity="0.82" />
        <rect x="23" y="4" width="10" height="14" fill="#2c465e" opacity="0.65" />
      </svg>
    );
  }
  if (index === 2) {
    return (
      <svg viewBox="0 0 44 22" className="w20261227-05-motif-svg" aria-hidden="true">
        <path d="M4 16 Q18 10 38 6" fill="none" stroke="#201e1b" strokeWidth="1.4" />
        <circle cx="24" cy="14" r="4.5" fill="#c33d1f" />
      </svg>
    );
  }
  if (index === 3) {
    return (
      <svg viewBox="0 0 44 22" className="w20261227-05-motif-svg" aria-hidden="true">
        <rect x="10" y="5" width="24" height="12" fill="none" stroke="#56524b" strokeWidth="1.1" strokeDasharray="3 2" />
        <circle cx="22" cy="11" r="2.2" fill="#4f7465" opacity="0.7" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 44 22" className="w20261227-05-motif-svg" aria-hidden="true">
      <path d="M8 18 L15 4 L22 18 M20 18 L28 3 L36 18" fill="none" stroke="#201e1b" strokeWidth="1.2" />
      <circle cx="22" cy="16" r="2.5" fill="#c33d1f" />
    </svg>
  );
}

function HaibunHandscrollWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass = readerSizeClass(fontSize);
  const reduced = useReducedMotion();
  const [trackRef, trackProgress] = useSpanProgress<HTMLElement>();
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const ribbonRef = useRef<HTMLDivElement | null>(null);
  const [layoutMetrics, setLayoutMetrics] = useState({ isWide: false, maxShift: 0 });

  const stops = useMemo(() => parseStops(article.blocks), [article.blocks]);

  // 通过 ResizeObserver 测量桌面端横向长卷总移距，避免任何裁切或溢出
  useEffect(() => {
    const vp = viewportRef.current;
    const rb = ribbonRef.current;
    if (!vp || !rb || typeof ResizeObserver === 'undefined') return;

    const measure = () => {
      const isWide = window.innerWidth >= 960;
      const maxShift = isWide ? Math.max(0, rb.scrollWidth - vp.clientWidth) : 0;
      setLayoutMetrics((prev) =>
        prev.isWide === isWide && Math.abs(prev.maxShift - maxShift) < 2
          ? prev
          : { isWide, maxShift },
      );
    };

    const ro = new ResizeObserver(measure);
    ro.observe(vp);
    ro.observe(rb);
    window.addEventListener('resize', measure);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [stops.length]);

  const useHorizontal = layoutMetrics.isWide && !reduced;
  const shiftX = useHorizontal ? -(trackProgress * layoutMetrics.maxShift) : 0;
  const activeStopIndex = Math.min(
    stops.length - 1,
    Math.max(0, Math.round(trackProgress * Math.max(1, stops.length - 1))),
  );

  // 旅人朱点沿三十里小道路径横移（x: 36 → 964）
  const travelerX = 36 + trackProgress * 928;
  const travelerY = 12 + Math.sin(trackProgress * Math.PI * 3) * 4.5;

  const jumpToStop = (idx: number) => {
    if (useHorizontal && trackRef.current) {
      const rect = trackRef.current.getBoundingClientRect();
      const trackTop = window.scrollY + rect.top;
      const span = Math.max(1, rect.height - window.innerHeight);
      const frac = stops.length > 1 ? idx / (stops.length - 1) : 0;
      window.scrollTo({ top: trackTop + span * frac, behavior: 'smooth' });
    } else {
      const el = document.getElementById(`w20261227-05-stop-${idx}`);
      if (el) {
        el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
      }
    }
  };

  return (
    <div className="w20261227-05">
      {/* 卷首水墨画页与题签 */}
      <header className="w20261227-05-hero">
        <div className="w20261227-05-frontispiece">
          <figure className="w20261227-05-painting-frame">
            <img
              src={resolveAssetPath(article.image)}
              alt={article.imageCaption || article.title}
              className="w20261227-05-hero-img"
            />
            {article.imageCaption && (
              <figcaption className="w20261227-05-painting-cap">
                <span>{article.imageCaption}</span>
                <span>三十里</span>
              </figcaption>
            )}
          </figure>

          <div className="w20261227-05-slip">
            <div className="w20261227-05-kicker">
              <span className="w20261227-05-persimmon-dot" aria-hidden="true" />
              <span>丙午冬月十九 · 一九第六日</span>
              <span>·</span>
              <span>{article.genre}</span>
            </div>
            <h1 className="w20261227-05-title">{article.title}</h1>
            <p className="w20261227-05-subtitle">{article.subtitle}</p>
            <div className="w20261227-05-meta">
              <span>
                仿 <strong>{article.inspiredAuthor}</strong>
              </span>
              <span>{article.inspiredWork}</span>
              <span className="tabular-nums">{article.wordCount} 字</span>
            </div>
            <div className="w20261227-05-scroll-cue" aria-hidden="true">
              <span>{useHorizontal ? '向下缓滚 · 展卷行三十里 →' : '循岁暮小道缓行 ↓'}</span>
            </div>
          </div>
        </div>
      </header>

      {/* 长卷主体：桌面端纵向滚动驱动横向展卷，移动端自动转为纵向卷轴 */}
      <section
        ref={trackRef}
        className={`w20261227-05-track ${!reduced ? 'w20261227-05-track-horizontal' : ''}`}
        aria-label="岁暮小道俳文五则长卷"
      >
        <div className="w20261227-05-sticky">
          {/* 远山淡墨剪影背景 */}
          <svg
            viewBox="0 0 1200 150"
            className="w20261227-05-mountain-bg"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M0 150 L0 105 Q120 48 260 92 T540 76 T840 96 T1080 62 L1200 88 L1200 150 Z"
              fill="#b8b1a3"
            />
            <path
              d="M0 150 L0 122 Q180 86 380 118 T760 102 T1120 116 L1200 104 L1200 150 Z"
              fill="#8f897d"
              opacity="0.55"
            />
          </svg>

          <div ref={viewportRef} className="w20261227-05-viewport">
            <div
              ref={ribbonRef}
              className="w20261227-05-ribbon"
              style={
                useHorizontal
                  ? { transform: `translate3d(${shiftX.toFixed(1)}px, 0, 0)` }
                  : undefined
              }
            >
              {stops.map((stop) => (
                <article
                  key={stop.index}
                  id={`w20261227-05-stop-${stop.index}`}
                  className="w20261227-05-stop"
                  aria-label={stop.heading}
                >
                  <div className="w20261227-05-stop-head">
                    <h2 className="w20261227-05-stop-title">{stop.heading}</h2>
                    <span className="w20261227-05-stop-li">{stop.distance}</span>
                  </div>

                  <div className="w20261227-05-haibun-grid">
                    <div className={`w20261227-05-prose book-prose ${sizeClass}`}>
                      {stop.prose.map((pText, pIdx) => (
                        <p key={pIdx}>{pText}</p>
                      ))}
                    </div>

                    {stop.haiku.length > 0 && (
                      <div className="w20261227-05-haiku-card" aria-label="俳句">
                        <span className="w20261227-05-hanko" aria-hidden="true">
                          {stop.seal}
                        </span>
                        <div className="w20261227-05-haiku-cols">
                          {stop.haiku.map((line, hIdx) => (
                            <p key={hIdx} className="w20261227-05-haiku-line">
                              {line}
                            </p>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="w20261227-05-stop-foot">
                    <span>{stop.seasonNote}</span>
                    <StopMotifSvg index={stop.index} />
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* 底部三十里冬旅路线点 */}
          <nav className="w20261227-05-route-bar" aria-label="岁暮小道五驿路线">
            <div className="w20261227-05-route-svg-wrap" aria-hidden="true">
              <svg viewBox="0 0 1000 24" className="w20261227-05-route-svg" preserveAspectRatio="none">
                <path
                  d="M36 12 Q190 4 345 13 T655 11 T964 12"
                  fill="none"
                  stroke="#56524b"
                  strokeWidth="1.2"
                  strokeDasharray="4 4"
                  opacity="0.5"
                />
                {stops.map((s) => {
                  const cx = 36 + (s.index / Math.max(1, stops.length - 1)) * 928;
                  return <circle key={s.index} cx={cx} cy="12" r="3" fill="#201e1b" opacity="0.45" />;
                })}
                <circle
                  cx={travelerX.toFixed(1)}
                  cy={travelerY.toFixed(1)}
                  r="5.5"
                  fill="#c33d1f"
                />
              </svg>
            </div>

            <div className="w20261227-05-route-stops">
              {stops.map((stop) => (
                <button
                  key={stop.index}
                  type="button"
                  className="w20261227-05-route-btn"
                  aria-current={activeStopIndex === stop.index ? 'step' : undefined}
                  aria-label={`前往${stop.heading}`}
                  onClick={() => jumpToStop(stop.index)}
                >
                  <span>{stop.shortName}</span>
                </button>
              ))}
            </div>
          </nav>
        </div>
      </section>
    </div>
  );
}

HaibunHandscrollWorld.editionMeta = {
  articleId: '20261227-05',
  editionBadge: '',
  editionTitle: '岁暮小道：和纸横向长卷与竖排俳句',
  fullBleed: true,
  surfaceTone: 'light',
};

export default HaibunHandscrollWorld;
