import type { CSSProperties } from 'react';
import { useCallback } from 'react';
import { resolveAssetPath } from '../../utils/text';
import {
  Reveal,
  readerSizeClass,
  useActiveStep,
  useMounted,
  useReducedMotion,
  useSpanProgress,
} from '../kit';
import type { ExperimentalEditionProps } from '../types';
import './20261225-08.css';

// Indices of digressive / wandering-thought paragraphs in issue-006.json (20261225-08)
const RAMBLE_LABELS: Record<number, string> = {
  2: '旁游 · 塔楼里的牢骚',
  7: '旁游 · 酸橘子与最优路径',
  8: '旁游 · 脱缰老马般的思绪',
  12: '旁游 · 蒙田的「心灵后屋」',
};

const CHAPTER_STOPS = [
  { step: 0, blockIndex: 0, id: 'w20261225-08-ch0', hour: '13:30', short: '玄关赌气' },
  { step: 1, blockIndex: 4, id: 'w20261225-08-ch1', hour: '14:30', short: '无导航半日' },
  { step: 2, blockIndex: 9, id: 'w20261225-08-ch2', hour: '16:30', short: '心灵后屋' },
];

function polarPoint(cx: number, cy: number, r: number, degFromTop: number): [number, number] {
  const rad = ((degFromTop - 90) * Math.PI) / 180;
  return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
}

function ClockFace({
  elapsedMinutes,
  compact = false,
}: {
  elapsedMinutes: number;
  compact?: boolean;
}) {
  // Start at 13:30 (1:30 PM), advance up to +180 minutes (16:30 / 4:30 PM)
  const totalMin = 13 * 60 + 30 + elapsedMinutes;
  const hourDeg = ((totalMin / 60) % 12) * 30;
  const minDeg = (totalMin % 60) * 6;

  // Sweep arc from 1:30 (45deg) to current hourDeg
  const startDeg = 45;
  const sweepDeg = Math.max(1, hourDeg - startDeg);
  const [sx, sy] = polarPoint(60, 60, 44, startDeg);
  const [ex, ey] = polarPoint(60, 60, 44, startDeg + sweepDeg);
  const largeArc = sweepDeg > 180 ? 1 : 0;

  if (compact) {
    return (
      <svg className="w20261225-08-mini-dial" viewBox="0 0 40 40" aria-hidden="true">
        <circle cx="20" cy="20" r="17" fill="none" stroke="rgba(247,240,226,0.45)" strokeWidth="1.5" />
        <g transform={`rotate(${hourDeg} 20 20)`}>
          <line x1="20" y1="20" x2="20" y2="10" stroke="#f3b37a" strokeWidth="2" strokeLinecap="round" />
        </g>
        <g transform={`rotate(${minDeg} 20 20)`}>
          <line x1="20" y1="20" x2="20" y2="6" stroke="#f7f0e2" strokeWidth="1.4" strokeLinecap="round" />
        </g>
        <circle cx="20" cy="20" r="2" fill="#f3b37a" />
      </svg>
    );
  }

  const ticks = Array.from({ length: 12 }, (_, i) => i * 30);

  return (
    <svg className="w20261225-08-clock-svg" viewBox="0 0 120 120" aria-hidden="true">
      <circle cx="60" cy="60" r="54" fill="#fbf6ec" stroke="#b99c6b" strokeWidth="1.5" />
      <circle cx="60" cy="60" r="49" fill="none" stroke="#e4d9c3" strokeWidth="1" />

      {/* 13:30 到当前时刻的橘色午后扇区 */}
      <path
        d={`M 60 60 L ${sx.toFixed(1)} ${sy.toFixed(1)} A 44 44 0 ${largeArc} 1 ${ex.toFixed(1)} ${ey.toFixed(1)} Z`}
        fill="rgba(196, 87, 24, 0.16)"
      />

      {ticks.map((deg) => {
        const [x1, y1] = polarPoint(60, 60, 44, deg);
        const [x2, y2] = polarPoint(60, 60, deg % 90 === 0 ? 37 : 40, deg);
        return (
          <line
            key={deg}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke={deg % 90 === 0 ? '#251d16' : '#9f8f79'}
            strokeWidth={deg % 90 === 0 ? 1.8 : 1}
          />
        );
      })}

      <text x="60" y="27" textAnchor="middle" fontSize="8" fill="#5b4d3f">
        XII
      </text>
      <text x="95" y="63" textAnchor="middle" fontSize="8" fill="#c45718">
        III
      </text>
      <text x="60" y="99" textAnchor="middle" fontSize="8" fill="#5b4d3f">
        VI
      </text>
      <text x="25" y="63" textAnchor="middle" fontSize="8" fill="#5b4d3f">
        IX
      </text>

      {/* Hour hand */}
      <g transform={`rotate(${hourDeg} 60 60)`}>
        <line x1="60" y1="64" x2="60" y2="33" stroke="#251d16" strokeWidth="2.4" strokeLinecap="round" />
      </g>

      {/* Minute hand */}
      <g transform={`rotate(${minDeg} 60 60)`}>
        <line x1="60" y1="66" x2="60" y2="21" stroke="#c45718" strokeWidth="1.6" strokeLinecap="round" />
      </g>

      <circle cx="60" cy="60" r="3.2" fill="#251d16" />
      <circle cx="60" cy="60" r="1.4" fill="#fbf6ec" />
    </svg>
  );
}

function MontaigneOfflineHoursWorld({ article, fontSize }: ExperimentalEditionProps) {
  const mounted = useMounted();
  const reducedMotion = useReducedMotion();
  const [spanRef, progress] = useSpanProgress<HTMLDivElement>();
  const [stepRef, activeStep] = useActiveStep<HTMLDivElement>();

  const sizeClass = readerSizeClass(fontSize);
  const p = mounted ? progress : 0;
  const elapsedMinutes = Math.round(p * 180); // 0..180 min -> 13:30..16:30
  const absoluteMinutes = 13 * 60 + 30 + elapsedMinutes;
  const hh = String(Math.floor(absoluteMinutes / 60)).padStart(2, '0');
  const mm = String(absoluteMinutes % 60).padStart(2, '0');
  const clockString = `${hh}:${mm}`;

  const phoneState =
    elapsedMinutes < 35
      ? '手机反扣玄关木柜'
      : elapsedMinutes < 150
        ? '离线漫步 · 无导航'
        : '归家 · 回到厨房烧水';

  const currentChapter = mounted ? activeStep : 0;

  const jumpToChapter = useCallback((id: string) => {
    if (typeof document === 'undefined') return;
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const rootStyle = {
    '--sun-progress': reducedMotion ? 0.25 : p,
  } as CSSProperties;

  // Group blocks into the 3 chapters so data-step covers each full section cleanly
  const chapters = CHAPTER_STOPS.map((stop, idx) => {
    const start = stop.blockIndex;
    const end = idx + 1 < CHAPTER_STOPS.length ? CHAPTER_STOPS[idx + 1].blockIndex : article.blocks.length;
    return {
      ...stop,
      blocks: article.blocks.slice(start, end).map((block, offset) => ({
        block,
        globalIndex: start + offset,
      })),
    };
  });

  return (
    <div ref={spanRef} className="w20261225-08" style={rootStyle}>
      <div className="w20261225-08-sunlight" aria-hidden="true" />

      <header className="w20261225-08-hero">
        <div className="w20261225-08-hero-inner">
          <div>
            <div className="w20261225-08-folio-rule">
              <span>ESSAI · {article.issueNumber}</span>
              <span>{article.genre}</span>
            </div>

            <h1 className="w20261225-08-title">{article.title}</h1>
            <p className="w20261225-08-subtitle">{article.subtitle}</p>

            <div className="w20261225-08-span-badge">
              <span className="w20261225-08-span-hours">13:30 — 16:30 · 离线三小时</span>
              <span>仿 {article.inspiredAuthor} · {article.inspiredWork}</span>
              <span className="tabular-nums">{article.wordCount} 字</span>
            </div>
          </div>

          <figure className="w20261225-08-plate">
            <div className="w20261225-08-plate-frame">
              <img
                src={resolveAssetPath(article.image)}
                alt={article.imageCaption || article.title}
                className="w20261225-08-plate-img"
              />
            </div>
            {article.imageCaption && (
              <figcaption className="w20261225-08-plate-cap">
                <span>{article.imageCaption}</span>
              </figcaption>
            )}
          </figure>
        </div>
      </header>

      <div ref={stepRef} className="w20261225-08-body">
        <aside className="w20261225-08-clock-rail" aria-label="三小时离线时钟">
          <div className="w20261225-08-clock-card">
            <ClockFace elapsedMinutes={elapsedMinutes} />
            <div className="w20261225-08-clock-digital">{clockString}</div>
            <div className="w20261225-08-clock-status">{phoneState}</div>

            <nav className="w20261225-08-clock-stops" aria-label="三段时辰定位">
              {CHAPTER_STOPS.map((stop) => (
                <button
                  key={stop.id}
                  type="button"
                  className={`w20261225-08-stop-btn ${
                    currentChapter === stop.step ? 'w20261225-08-stop-btn--active' : ''
                  }`}
                  aria-label={`前往 ${stop.hour} ${stop.short}`}
                  onClick={() => jumpToChapter(stop.id)}
                >
                  <span>{stop.short}</span>
                  <span className="w20261225-08-stop-time">{stop.hour}</span>
                </button>
              ))}
            </nav>
          </div>
        </aside>

        <article className="w20261225-08-essay">
          {chapters.map((chapter) => (
            <section
              key={chapter.id}
              id={chapter.id}
              data-step={chapter.step}
              aria-label={chapter.short}
            >
              {chapter.blocks.map(({ block, globalIndex }) => {
                if (block.type === 'section') {
                  return (
                    <div
                      key={`sec-${globalIndex}`}
                      className={`w20261225-08-section-head ${
                        globalIndex === 0 ? 'w20261225-08-section-head--first' : ''
                      }`}
                    >
                      <h2 className="w20261225-08-section-title">{block.text}</h2>
                      <span className="w20261225-08-section-hour">{chapter.hour}</span>
                    </div>
                  );
                }

                const rambleTag = RAMBLE_LABELS[globalIndex];
                if (rambleTag) {
                  return (
                    <Reveal key={`r-${globalIndex}`} as="aside" className="w20261225-08-ramble" variant="w20261225-08-drift" threshold={0.01}>
                      <div className="w20261225-08-ramble-tag">
                        <span aria-hidden="true">↻</span>
                        <span>{rambleTag}</span>
                      </div>
                      <div className={`w20261225-08-ramble-prose book-prose ${sizeClass}`}>
                        <p>{block.text}</p>
                      </div>
                    </Reveal>
                  );
                }

                return (
                  <Reveal
                    key={`p-${globalIndex}`}
                    as="div"
                    className={`w20261225-08-main-p book-prose ${sizeClass}`}
                    variant="w20261225-08-drift" threshold={0.01}
                  >
                    <p className={globalIndex === 1 ? 'w20261225-08-lead' : undefined}>
                      {block.text}
                    </p>
                  </Reveal>
                );
              })}
            </section>
          ))}

          <div className="w20261225-08-end-note">
            <span>13:30 → 16:30 · 水壶重新滋滋作响</span>
            <span>蒙田《论独处》· 心灵后屋</span>
          </div>
        </article>
      </div>

      <div className="w20261225-08-mobile-clock" aria-label="午后三小时行进钟">
        <span className="w20261225-08-mobile-left">
          <ClockFace elapsedMinutes={elapsedMinutes} compact />
          <span className="w20261225-08-mobile-time">{clockString}</span>
        </span>
        <span>{phoneState}</span>
      </div>
    </div>
  );
}

MontaigneOfflineHoursWorld.editionMeta = {
  articleId: '20261225-08',
  editionBadge: '',
  editionTitle: '三小时钟面与离题漫游书卷版',
  fullBleed: true,
  surfaceTone: 'light',
};

export default MontaigneOfflineHoursWorld;
