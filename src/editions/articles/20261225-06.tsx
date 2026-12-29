import { Fragment, useCallback, useMemo, useState } from 'react';
import { resolveAssetPath } from '../../utils/text';
import {
  Reveal,
  readerSizeClass,
  useMounted,
  useReducedMotion,
  useSpanProgress,
} from '../kit';
import type { ExperimentalEditionProps } from '../types';
import './20261225-06.css';

interface FootnoteEntry {
  num: number;
  text: string;
}

function parseFootnoteNumber(note: string, fallbackIndex: number): number {
  const m = note.match(/^\[(\d+)\]/);
  return m ? Number(m[1]) : fallbackIndex + 1;
}

function CassetteReel({ angle, idSuffix }: { angle: number; idSuffix: string }) {
  return (
    <svg
      className="w20261225-06-reel-svg"
      viewBox="0 0 64 64"
      aria-hidden="true"
    >
      <circle cx="32" cy="32" r="29" fill="#182538" stroke="#8e9aad" strokeWidth="1.5" />
      <circle cx="32" cy="32" r="21" fill="none" stroke="rgba(242, 237, 226, 0.2)" strokeWidth="5" />
      <g transform={`rotate(${angle} 32 32)`}>
        <circle cx="32" cy="32" r="11" fill="#f1eadc" stroke="#182538" strokeWidth="1.5" />
        <line x1="32" y1="21" x2="32" y2="27" stroke="#d94a1c" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="22.5" y1="37.5" x2="27.5" y2="34.5" stroke="#182538" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="41.5" y1="37.5" x2="36.5" y2="34.5" stroke="#182538" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="32" cy="32" r="3.4" fill="#182538" />
        <title>{idSuffix}</title>
      </g>
    </svg>
  );
}

function WallacePendantDeckWorld({ article, fontSize }: ExperimentalEditionProps) {
  const mounted = useMounted();
  const reducedMotion = useReducedMotion();
  const [rootRef, progress] = useSpanProgress<HTMLDivElement>();
  const [activeNote, setActiveNote] = useState<number | null>(null);

  const sizeClass = readerSizeClass(fontSize);

  const footnotes = useMemo<FootnoteEntry[]>(() => {
    return (article.footnotes ?? []).map((text, idx) => ({
      num: parseFootnoteNumber(text, idx),
      text,
    }));
  }, [article.footnotes]);

  const { rowNotes, unmatchedNotes } = useMemo(() => {
    const byNum = new Map<number, FootnoteEntry>();
    for (const fn of footnotes) byNum.set(fn.num, fn);

    const matched = new Set<number>();
    const perRow: FootnoteEntry[][] = article.blocks.map((block) => {
      const found: FootnoteEntry[] = [];
      const matches = block.text.matchAll(/\[(\d+)\]/g);
      for (const match of matches) {
        const num = Number(match[1]);
        const entry = byNum.get(num);
        if (entry && !matched.has(num)) {
          matched.add(num);
          found.push(entry);
        }
      }
      return found;
    });

    const rest = footnotes.filter((fn) => !matched.has(fn.num));
    return { rowNotes: perRow, unmatchedNotes: rest };
  }, [article.blocks, footnotes]);

  const focusFootnote = useCallback((num: number) => {
    setActiveNote((prev) => (prev === num ? null : num));
    if (typeof document === 'undefined') return;
    const target = document.getElementById(`w20261225-06-fn-${num}`);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, []);

  const jumpBackToRef = useCallback((num: number) => {
    setActiveNote(num);
    if (typeof document === 'undefined') return;
    const target = document.getElementById(`w20261225-06-ref-${num}`);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      target.focus({ preventScroll: true });
    }
  }, []);

  // Tape Side-A progress: 00:00 -> 45:00; clicks STOP at 96%+
  const effectiveProgress = mounted ? progress : 0;
  const totalSeconds = Math.round(effectiveProgress * 45 * 60);
  const mins = String(Math.floor(totalSeconds / 60)).padStart(2, '0');
  const secs = String(totalSeconds % 60).padStart(2, '0');
  const tapeStopped = effectiveProgress >= 0.96;

  const leftReelAngle = reducedMotion ? 0 : effectiveProgress * 920;
  const rightReelAngle = reducedMotion ? 0 : effectiveProgress * 1240;

  // VU needle angle (-38deg resting -> lively deflection during reading -> -38deg at Side A stop)
  const vuWave =
    reducedMotion || tapeStopped || !mounted
      ? 0
      : 0.45 + 0.35 * Math.sin(effectiveProgress * 28) + 0.18 * Math.cos(effectiveProgress * 61);
  const vuAngle = -38 + vuWave * 64;

  const renderInlineWithRefs = (text: string) => {
    const parts = text.split(/(\[\d+\])/g);
    return parts.map((part, idx) => {
      const m = part.match(/^\[(\d+)\]$/);
      if (!m) return <Fragment key={idx}>{part}</Fragment>;
      const num = Number(m[1]);
      const isActive = activeNote === num;
      return (
        <button
          key={idx}
          id={`w20261225-06-ref-${num}`}
          type="button"
          className={`w20261225-06-fnref ${isActive ? 'w20261225-06-fnref--active' : ''}`}
          aria-label={`查看并高亮脚注 ${num}`}
          aria-pressed={isActive}
          aria-controls={`w20261225-06-fn-${num}`}
          onClick={() => focusFootnote(num)}
        >
          {part}
        </button>
      );
    });
  };

  return (
    <div ref={rootRef} className="w20261225-06">
      <header className="w20261225-06-hero">
        <div className="w20261225-06-hero-inner">
          <div className="w20261225-06-duel" aria-label="价格对峙标尺">
            <div className="w20261225-06-duel-side">
              <span className="w20261225-06-duel-tag">AI 陪伴电子挂坠 · 订阅月费</span>
              <span className="w20261225-06-duel-figure w20261225-06-duel-figure--ai">
                $999<span className="w20261225-06-duel-unit">/ 月</span>
              </span>
            </div>

            <div className="w20261225-06-duel-vs">
              <span className="w20261225-06-duel-vs-badge">VS</span>
              <span className="w20261225-06-duel-ratio">SIDE A · 45 MIN</span>
            </div>

            <div className="w20261225-06-duel-side w20261225-06-duel-side--right">
              <span className="w20261225-06-duel-tag">拉丝铝二手单卡录音座 · 包邮</span>
              <span className="w20261225-06-duel-figure w20261225-06-duel-figure--deck">
                ¥210<span className="w20261225-06-duel-unit">/ 买断</span>
              </span>
            </div>
          </div>

          <div className="w20261225-06-hero-grid">
            <div>
              <div className="w20261225-06-kicker">
                <span className="w20261225-06-kicker-dot" aria-hidden="true" />
                <span>{article.issueNumber}</span>
                <span>·</span>
                <span>{article.genre}</span>
                <span>·</span>
                <span>含 {footnotes.length} 则旁白脚注</span>
              </div>
              <h1 className="w20261225-06-title">{article.title}</h1>
              <p className="w20261225-06-subtitle">{article.subtitle}</p>
              <div className="w20261225-06-meta">
                <span>仿 {article.inspiredAuthor} · {article.inspiredWork}</span>
                <span className="tabular-nums">{article.wordCount} 字</span>
                <span>点按正文 [1]–[3] 可与侧注联动</span>
              </div>
            </div>

            <figure className="w20261225-06-plate">
              <div className="w20261225-06-plate-bar" aria-hidden="true">
                <span>DECK MONITOR · STEREO</span>
                <span>TDK D-90 · COBALT GRID</span>
              </div>
              <img
                src={resolveAssetPath(article.image)}
                alt={article.imageCaption || article.title}
                className="w20261225-06-plate-img"
              />
              {article.imageCaption && (
                <figcaption className="w20261225-06-plate-cap">
                  {article.imageCaption}
                </figcaption>
              )}
            </figure>
          </div>
        </div>
      </header>

      <section className="w20261225-06-stage">
        <div className="w20261225-06-layout">
          <aside className="w20261225-06-deck-rail" aria-label="磁带走带进度与脚注索引">
            <div className="w20261225-06-deck-box">
              <div className="w20261225-06-deck-head">
                <span>A 面走带</span>
                <span
                  className={`w20261225-06-deck-state ${
                    tapeStopped ? 'w20261225-06-deck-state--stopped' : ''
                  }`}
                >
                  {tapeStopped ? '■ STOP' : '▶ PLAY'}
                </span>
              </div>

              <div className="w20261225-06-reels">
                <CassetteReel angle={leftReelAngle} idSuffix="左轴" />
                <CassetteReel angle={rightReelAngle} idSuffix="右轴" />
              </div>

              <div className="w20261225-06-counter" aria-live="off">
                {mins}:{secs} / 45:00
              </div>

              <div className="w20261225-06-vu-wrap" aria-hidden="true">
                <svg className="w20261225-06-vu-svg" viewBox="0 0 140 68">
                  <path
                    d="M 18 54 A 56 56 0 0 1 122 54"
                    fill="none"
                    stroke="#6b5e47"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M 94 26 A 56 56 0 0 1 122 54"
                    fill="none"
                    stroke="#d94a1c"
                    strokeWidth="3"
                  />
                  <text x="16" y="42" fontSize="8" fill="#594c38">
                    -20
                  </text>
                  <text x="65" y="18" fontSize="8" fill="#594c38">
                    0
                  </text>
                  <text x="108" y="34" fontSize="8" fill="#d94a1c">
                    +3
                  </text>
                  <text x="61" y="45" fontSize="9" fontWeight="600" fill="#594c38">
                    VU
                  </text>
                  <g transform={`rotate(${vuAngle} 70 62)`}>
                    <line
                      x1="70"
                      y1="62"
                      x2="70"
                      y2="14"
                      stroke="#d94a1c"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                  </g>
                  <circle cx="70" cy="62" r="4" fill="#18212e" />
                </svg>
              </div>

              <div className="w20261225-06-rail-notes">
                <div className="w20261225-06-rail-label">旁白脚注定位</div>
                {footnotes.map((fn) => (
                  <button
                    key={fn.num}
                    type="button"
                    className={`w20261225-06-rail-jump ${
                      activeNote === fn.num ? 'w20261225-06-rail-jump--active' : ''
                    }`}
                    aria-label={`跳转到脚注 ${fn.num}`}
                    onClick={() => focusFootnote(fn.num)}
                  >
                    <span>注 [{fn.num}]</span>
                    <span>→</span>
                  </button>
                ))}
              </div>
            </div>
          </aside>

          <div className="w20261225-06-rows">
            {article.blocks.map((block, idx) => {
              const notesForRow = rowNotes[idx] ?? [];
              const showTurnRule = idx === 4;
              return (
                <Fragment key={`row-${idx}`}>
                  {showTurnRule && (
                    <div className="w20261225-06-row">
                      <div className="w20261225-06-turn" aria-hidden="true">
                        <span>SIDE A · 拆穿反讽的舒适区</span>
                        <span>05 / 08</span>
                      </div>
                      <div />
                    </div>
                  )}

                  <div className="w20261225-06-row">
                    <Reveal
                      as="div"
                      className={`w20261225-06-prose-col w20261225-06-prose book-prose ${sizeClass}`}
                      variant="w20261225-06-lift"
                      threshold={0.01}
                    >
                      <p className={idx === 0 ? 'w20261225-06-lead' : undefined}>
                        {renderInlineWithRefs(block.text)}
                      </p>
                    </Reveal>

                    <div className="w20261225-06-sidenote-slot">
                      {notesForRow.map((fn) => {
                        const isActive = activeNote === fn.num;
                        return (
                          <aside
                            key={`sn-${fn.num}`}
                            id={`w20261225-06-fn-${fn.num}`}
                            className={`w20261225-06-sidenote ${
                              isActive ? 'w20261225-06-sidenote--active' : ''
                            }`}
                            aria-label={`旁白脚注 ${fn.num}`}
                          >
                            <div className="w20261225-06-sidenote-head">
                              <span className="w20261225-06-sidenote-badge">
                                华莱士旁白 · NOTE 0{fn.num}
                              </span>
                              <button
                                type="button"
                                className="w20261225-06-sidenote-toggle"
                                aria-label={
                                  isActive
                                    ? `取消聚焦脚注 ${fn.num}`
                                    : `聚焦脚注 ${fn.num}`
                                }
                                aria-pressed={isActive}
                                onClick={() =>
                                  setActiveNote((prev) => (prev === fn.num ? null : fn.num))
                                }
                              >
                                {isActive ? '已聚焦' : '聚焦'}
                              </button>
                            </div>
                            <p className="w20261225-06-sidenote-body">{fn.text}</p>
                            {isActive && (
                              <div className="w20261225-06-sidenote-detail">
                                <span>已与正文锚点连线</span>
                                <button
                                  type="button"
                                  className="w20261225-06-sidenote-toggle"
                                  aria-label={`返回正文锚点 ${fn.num}`}
                                  onClick={() => jumpBackToRef(fn.num)}
                                >
                                  回正文 ↩
                                </button>
                              </div>
                            )}
                          </aside>
                        );
                      })}
                    </div>
                  </div>
                </Fragment>
              );
            })}

            {unmatchedNotes.length > 0 && (
              <div className="w20261225-06-row">
                <div className="w20261225-06-prose-col">
                  {unmatchedNotes.map((fn) => (
                    <aside
                      key={`unmatched-${fn.num}`}
                      id={`w20261225-06-fn-${fn.num}`}
                      className="w20261225-06-sidenote"
                      aria-label={`补充脚注 ${fn.num}`}
                    >
                      <p className="w20261225-06-sidenote-body">{fn.text}</p>
                    </aside>
                  ))}
                </div>
                <div />
              </div>
            )}

            <div className="w20261225-06-row">
              <div className="w20261225-06-stop-tag">
                <span>TDK A 面走带终 · 播放键已弹起</span>
                <span className="w20261225-06-stop-pill">■ AUTO STOP · 45:00</span>
              </div>
              <div />
            </div>
          </div>
        </div>
      </section>

      <div className="w20261225-06-mobile-deck" aria-label="磁带走带进度">
        <span>{tapeStopped ? '■ STOP' : '▶ SIDE A'}</span>
        <div className="w20261225-06-mobile-bar" aria-hidden="true">
          <div
            className="w20261225-06-mobile-fill"
            style={{ transform: `scaleX(${Math.max(0.03, effectiveProgress)})` }}
          />
        </div>
        <span className="w20261225-06-mobile-time">{mins}:{secs}</span>
      </div>
    </div>
  );
}

WallacePendantDeckWorld.editionMeta = {
  articleId: '20261225-06',
  editionBadge: '',
  editionTitle: '钴蓝网格磁带卡座与旁白脚注版',
  fullBleed: true,
  surfaceTone: 'light',
};

export default WallacePendantDeckWorld;
