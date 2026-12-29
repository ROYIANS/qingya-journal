import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import {
  Reveal,
  readerSizeClass,
  useReducedMotion,
  useSpanProgress,
} from '../kit';
import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';
import './20261224-07.css';

interface ScheduleDay {
  dayNum: string;
  dateLabel: string;
  note: string;
  holiday?: string;
}

const SCHEDULE_DAYS: ScheduleDay[] = [
  { dayNum: '17', dateLabel: '12月17日', note: '红格子任务', holiday: '节前' },
  { dayNum: '18', dateLabel: '12月18日', note: '尺子量排期' },
  { dayNum: '19', dateLabel: '12月19日', note: '台灯下自问' },
  { dayNum: '20', dateLabel: '12月20日', note: '旧客厅松动' },
  { dayNum: '21', dateLabel: '12月21日', note: '泡三遍的茶' },
  { dayNum: '22', dateLabel: '12月22日', note: '不肯签字' },
  { dayNum: '23', dateLabel: '12月23日', note: '排期表之外' },
  { dayNum: '24', dateLabel: '12月24日', note: '窗雾与橘子', holiday: '平安夜' },
];

// Slightly varied organic hand-drawn perimeter loops framing the date & note cleanly
const HAND_CIRCLE_PATHS = [
  'M 12,4 C 46,1 108,2 118,12 C 123,24 122,48 112,55 C 92,59 30,59 10,54 C 2,46 2,18 9,8 C 14,3 28,2 42,3',
  'M 16,3 C 54,1 112,3 119,14 C 123,28 121,49 110,56 C 88,59 26,58 9,52 C 2,44 3,16 10,7 C 16,2 32,2 48,4',
  'M 10,5 C 44,2 110,1 118,11 C 123,25 122,47 113,55 C 94,59 28,59 11,53 C 2,45 2,19 8,9 C 13,4 26,2 40,3',
  'M 14,4 C 50,1 109,3 118,13 C 122,27 121,48 111,55 C 90,59 27,58 10,53 C 2,44 3,17 9,8 C 15,3 30,2 45,3',
];

function ScheduleCalendarWorld({ article, fontSize }: ExperimentalEditionProps) {
  const reducedMotion = useReducedMotion();
  const [rootRef, spanProgress] = useSpanProgress<HTMLDivElement>();
  const entriesRef = useRef<HTMLDivElement | null>(null);

  // Irreversible bitmask of read days: once a day is entered, it stays circled even if scrolling back up
  const [circledMask, setCircledMask] = useState(1);
  const [currentDay, setCurrentDay] = useState(0);

  useEffect(() => {
    const container = entriesRef.current;
    if (!container || typeof IntersectionObserver === 'undefined') return;
    const nodes = Array.from(container.querySelectorAll<HTMLElement>('[data-day-step]'));
    if (nodes.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number((entry.target as HTMLElement).dataset.dayStep);
            if (!Number.isNaN(idx)) {
              setCurrentDay(idx);
              // Mark every day up to idx as permanently circled (irreversible passage of days)
              setCircledMask((prev) => prev | ((1 << (idx + 1)) - 1));
            }
          }
        }
      },
      { rootMargin: '-32% 0px -38% 0px', threshold: 0 },
    );

    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);

  const circledCount = SCHEDULE_DAYS.reduce(
    (acc, _day, idx) => acc + ((circledMask & (1 << idx)) !== 0 ? 1 : 0),
    0,
  );

  const jumpToDay = (idx: number) => {
    const container = entriesRef.current;
    if (!container) return;
    const target = container.querySelector<HTMLElement>(`[data-day-step="${idx}"]`);
    if (target) {
      target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'center' });
    }
  };

  const rootStyle = {
    '--frost-progress': reducedMotion ? '0.35' : spanProgress.toFixed(3),
  } as CSSProperties;

  return (
    <div ref={rootRef} className="w20261224-07" style={rootStyle}>
      {/* Asymmetric Desk Spread Hero: Tear-off Wall Calendar + Frosted Window */}
      <header className="w07-hero">
        <div className="w07-sheet">
          <div className="w07-sheet-top">
            <div className="w07-punches" aria-hidden="true">
              <span className="w07-punch" />
              <span className="w07-punch" />
            </div>
            <span>2026 · DECEMBER · {article.issueNumber}</span>
          </div>

          <div className="w07-sheet-body">
            <div className="w07-date-row">
              <div className="w07-big-day" aria-hidden="true">
                24
              </div>
              <div className="w07-date-meta">
                <span className="w07-date-holiday">十二月二十四日 · 平安夜</span>
                <span className="w07-date-sub">红格子里的排期表与手写旧账</span>
              </div>
            </div>

            <h1 className="w07-title">{article.title}</h1>
            <p className="w07-subtitle">{article.subtitle}</p>

            <div className="w07-byline">
              <span>仿 {article.inspiredAuthor} · {article.inspiredWork}</span>
              <span>{article.genre}</span>
              <span className="tabular-nums">{article.wordCount} 字</span>
            </div>
          </div>
        </div>

        <figure className="w07-window-figure">
          <div className="w07-window-frame">
            <div className="w07-window-glass">
              <img
                src={resolveAssetPath(article.image)}
                alt={article.imageCaption || article.title}
                className="w07-window-img"
              />
              <div className="w07-window-frost" aria-hidden="true" />
            </div>
          </div>
          <figcaption className="w07-window-caption">
            <span>{article.imageCaption}</span>
            <span className="w07-window-tag">冬夜窗台</span>
          </figcaption>
        </figure>
      </header>

      {/* Main Two-Column Planner Workspace */}
      <section className="w07-workspace" aria-label="排期表与正文">
        {/* Sticky Irreversible Hand-Circled December Calendar */}
        <aside className="w07-calendar-rail" aria-label="十二月手写圈定排期表">
          <div className="w07-cal-head">
            <span className="w07-cal-month">2026 · 十二月</span>
            <span className="w07-cal-note">读过即圈定</span>
          </div>

          <nav className="w07-cal-grid" aria-label="按日期跳转段落">
            {SCHEDULE_DAYS.map((day, idx) => {
              const isCircled = (circledMask & (1 << idx)) !== 0;
              const isCurrent = currentDay === idx;
              const pathD = HAND_CIRCLE_PATHS[idx % HAND_CIRCLE_PATHS.length];
              return (
                <button
                  key={day.dayNum}
                  type="button"
                  className={[
                    'w07-day-cell',
                    day.holiday ? 'is-holiday' : '',
                    isCircled ? 'is-circled' : '',
                    isCurrent ? 'is-current' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  aria-label={`跳至 ${day.dateLabel}：${day.note}${isCircled ? '（已圈住）' : ''}`}
                  aria-current={isCurrent ? 'step' : undefined}
                  onClick={() => jumpToDay(idx)}
                >
                  <svg
                    className="w07-circle-svg"
                    viewBox="0 0 124 60"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path className="w07-circle-path" d={pathD} />
                  </svg>
                  <span className="w07-day-top">
                    <span className="w07-day-num">{day.dayNum}</span>
                    {day.holiday && <span className="w07-day-badge">{day.holiday}</span>}
                  </span>
                  <span className="w07-day-label">{day.note}</span>
                </button>
              );
            })}
          </nav>

          <div className="w07-cal-upcoming" aria-hidden="true">
            <span className="w07-cal-redmark">31 跨年夜</span>
            <span className="w07-cal-redmark">除夕</span>
            <span>情人节</span>
          </div>

          <div className="w07-cal-status tabular-nums">
            已手写圈住 <strong>{circledCount} / {SCHEDULE_DAYS.length}</strong> 日——往回翻页，圈过的日子也不肯退回。
          </div>
        </aside>

        {/* Ruled Notebook Prose Column */}
        <article ref={entriesRef} className="w07-notebook">
          {article.blocks.map((block, idx) => {
            const meta = SCHEDULE_DAYS[idx] || SCHEDULE_DAYS[SCHEDULE_DAYS.length - 1];
            const isLampTurn = idx === 2;
            const isUnscheduled = idx === 6;

            return (
              <Reveal key={`day-${idx}`} variant="w07-cue" threshold={0.05}>
                <div
                  data-day-step={idx}
                  className={[
                    'w07-entry',
                    idx === 0 ? 'w07-entry-first' : '',
                    isLampTurn ? 'w07-entry-lamp' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                >
                  <div className="w07-entry-kicker">
                    <span className="w07-entry-date">{meta.dateLabel}</span>
                    <span>·</span>
                    <span>{meta.note}</span>
                  </div>

                  <div className={`w07-prose book-prose ${readerSizeClass(fontSize)}`}>
                    <p>{block.text}</p>
                  </div>

                  {isUnscheduled && (
                    <div className="w07-unscheduled-slips" aria-label="不在排期表里的两个瞬间">
                      <div className="w07-slip">
                        <span className="w07-slip-time">19:00 · 排期之外</span>
                        楼下卖烤红薯的老头收摊前，多送的一个小烤橘子
                      </div>
                      <div className="w07-slip">
                        <span className="w07-slip-time">20:30 · 排期之外</span>
                        半年没联系的老同学发来：“平安夜别加班了，早点睡”
                      </div>
                    </div>
                  )}
                </div>
              </Reveal>
            );
          })}

          <div className="w07-frost-seal">
            <span>十二月二十四日夜 · 窗雾渐厚</span>
            <span>仿 {article.inspiredAuthor}《病隙碎笔》</span>
          </div>
        </article>
      </section>
    </div>
  );
}

ScheduleCalendarWorld.editionMeta = {
  articleId: '20261224-07',
  editionBadge: '',
  editionTitle: '台灯排期表与不可退回手写日历版',
  fullBleed: true,
  surfaceTone: 'light',
};

export default ScheduleCalendarWorld;
