import { useMemo } from 'react';
import { readerSizeClass, useActiveStep, useReducedMotion } from '../kit';
import { resolveAssetPath } from '../../utils/text';
import type { ContentBlock } from '../../types/journal';
import type { ExperimentalEditionProps } from '../types';
import './20261226-02.css';

interface Movement {
  index: number;
  roman: string;
  shortLabel: string;
  tempo: string;
  weightTag: string;
  noteY: number;
  heading: string;
  paragraphs: string[];
}

const MOVEMENT_META = [
  { roman: 'I', shortLabel: '纸板峡谷', tempo: 'I · PESANTE', weightTag: '重 · 瓦楞', noteY: 34 },
  { roman: 'II', shortLabel: '撕开胶带', tempo: 'II · LEGGIERO', weightTag: '轻 · 幻觉', noteY: 16 },
  { roman: 'III', shortLabel: '媚俗之泪', tempo: 'III · KITSCH', weightTag: '极轻 · 纯白', noteY: 10 },
  { roman: 'IV', shortLabel: '轻与重', tempo: 'IV · GRAVE', weightTag: '重 · 归地', noteY: 38 },
];

function parseMovements(blocks: ContentBlock[]): Movement[] {
  const list: Movement[] = [];
  let current: Movement | null = null;

  for (const b of blocks) {
    if (b.type === 'section') {
      const idx = list.length;
      const meta = MOVEMENT_META[idx] ?? {
        roman: `${idx + 1}`,
        shortLabel: `乐章 ${idx + 1}`,
        tempo: `MOV ${idx + 1}`,
        weightTag: '变奏',
        noteY: 22,
      };
      current = {
        index: idx,
        heading: b.text,
        paragraphs: [],
        ...meta,
      };
      list.push(current);
    } else if (b.type === 'p') {
      if (!current) {
        current = {
          index: 0,
          heading: '',
          paragraphs: [],
          ...MOVEMENT_META[0],
        };
        list.push(current);
      }
      current.paragraphs.push(b.text);
    }
  }
  return list;
}

function FourMovementsWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass = readerSizeClass(fontSize);
  const reduced = useReducedMotion();
  const [stepsRef, activeStep] = useActiveStep<HTMLDivElement>();

  const movements = useMemo(() => parseMovements(article.blocks), [article.blocks]);
  const currentMov = movements[activeStep] ?? movements[0];
  const isDarkRail = activeStep === 3;

  const jumpToMovement = (idx: number) => {
    const target = document.getElementById(`w20261226-02-mov-${idx}`);
    if (target) {
      target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <div ref={stepsRef} className="w20261226-02">
      {/* 宽屏左侧固定：五线谱乐章导航 */}
      <aside
        className={`w20261226-02-score-rail ${isDarkRail ? 'w20261226-02-score-rail-dark' : ''}`}
        aria-label="四乐章乐谱导航"
      >
        <div className="w20261226-02-score-head">
          <span>PARTITUR</span>
          {currentMov && <span className="w20261226-02-weight-pill">{currentMov.weightTag}</span>}
        </div>

        {/* 五线谱音高折线：随当前乐章点亮重（低音）或轻（高音） */}
        <svg viewBox="0 0 156 44" className="w20261226-02-staff-svg" aria-hidden="true">
          {[8, 15, 22, 29, 36].map((y) => (
            <line
              key={y}
              x1="4"
              y1={y}
              x2="152"
              y2={y}
              stroke="currentColor"
              strokeWidth="0.7"
              opacity="0.28"
            />
          ))}
          <path
            d="M22 34 L62 16 L102 10 L138 38"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="2 3"
            opacity="0.45"
          />
          {movements.map((m, idx) => {
            const cx = [22, 62, 102, 138][idx] ?? 22 + idx * 36;
            const isActive = activeStep === idx;
            return (
              <g key={m.index}>
                <ellipse
                  cx={cx}
                  cy={m.noteY}
                  rx={isActive ? 5.2 : 3.8}
                  ry={isActive ? 3.8 : 2.8}
                  fill={isActive ? (isDarkRail ? '#e4b87d' : '#a63428') : 'currentColor'}
                  opacity={isActive ? 1 : 0.48}
                />
                <line
                  x1={cx + 3.5}
                  y1={m.noteY}
                  x2={cx + 3.5}
                  y2={m.noteY > 22 ? m.noteY - 14 : m.noteY + 14}
                  stroke={isActive ? (isDarkRail ? '#e4b87d' : '#a63428') : 'currentColor'}
                  strokeWidth="1.1"
                  opacity={isActive ? 1 : 0.45}
                />
              </g>
            );
          })}
        </svg>

        <nav className="w20261226-02-score-list" aria-label="跳转乐章">
          {movements.map((m) => (
            <button
              key={m.index}
              type="button"
              className="w20261226-02-score-btn"
              aria-current={activeStep === m.index ? 'step' : undefined}
              aria-label={`跳至${m.heading}`}
              onClick={() => jumpToMovement(m.index)}
            >
              <span className="w20261226-02-score-num">{m.roman}.</span>
              <span>{m.shortLabel}</span>
            </button>
          ))}
        </nav>
      </aside>

      {/* 首屏：现代主义复调书衣 */}
      <header className="w20261226-02-hero">
        <div className="w20261226-02-hero-grid">
          <div>
            <div className="w20261226-02-clef-row">
              <span>BOXING DAY · 2026.12.26</span>
              <span>·</span>
              <span>{article.genre}</span>
            </div>
            <h1 className="w20261226-02-title">{article.title}</h1>
            <p className="w20261226-02-subtitle">{article.subtitle}</p>

            <div className="w20261226-02-polarity" aria-hidden="true">
              <span className="w20261226-02-pol-light">LEGGIERO · 轻与媚俗</span>
              <span className="w20261226-02-pol-heavy">重与现实 · GRAVE</span>
            </div>

            <div className="w20261226-02-meta">
              <span>
                仿 <strong>{article.inspiredAuthor}</strong>
              </span>
              <span>{article.inspiredWork}</span>
              <span className="tabular-nums">{article.wordCount} 字</span>
            </div>
          </div>

          <figure className="w20261226-02-figure">
            <img
              src={resolveAssetPath(article.image)}
              alt={article.imageCaption || article.title}
              className="w20261226-02-hero-img"
            />
            {article.imageCaption && (
              <figcaption className="w20261226-02-caption">{article.imageCaption}</figcaption>
            )}
          </figure>
        </div>
      </header>

      {/* 移动端乐章导航条 */}
      <nav className="w20261226-02-mobile-score" aria-label="四乐章快捷跳转">
        {movements.map((m) => (
          <button
            key={m.index}
            type="button"
            className="w20261226-02-mobile-pill"
            aria-current={activeStep === m.index ? 'step' : undefined}
            aria-label={`跳至${m.heading}`}
            onClick={() => jumpToMovement(m.index)}
          >
            {m.roman}. {m.shortLabel}
          </button>
        ))}
      </nav>

      {/* 四个轻/重交替变奏乐章 */}
      {movements.map((mov) => (
        <section
          key={mov.index}
          id={`w20261226-02-mov-${mov.index}`}
          data-step={mov.index}
          className={`w20261226-02-movement w20261226-02-mov-${mov.index}`}
          aria-label={mov.heading}
        >
          <div className="w20261226-02-mov-inner">
            <div className="w20261226-02-mov-bar">
              <span>{mov.tempo}</span>
              <span>{mov.weightTag}</span>
            </div>

            {mov.heading && <h2 className="w20261226-02-mov-title">{mov.heading}</h2>}

            {mov.index === 1 && (
              <svg
                viewBox="0 0 600 18"
                className="w20261226-02-tape-divider"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <rect x="0" y="3" width="286" height="12" fill="rgba(202, 165, 108, 0.28)" />
                <rect x="314" y="3" width="286" height="12" fill="rgba(202, 165, 108, 0.28)" />
                <path d="M286 3 L294 9 L286 15 M314 3 L306 9 L314 15" fill="none" stroke="#9a6c3a" strokeWidth="1.2" />
              </svg>
            )}

            {mov.index === 2 && (
              <div className="w20261226-02-tears-badge" aria-hidden="true">
                <span>KITSCH · 两次眼泪的重叠</span>
              </div>
            )}

            <article className={`w20261226-02-prose book-prose ${sizeClass}`}>
              {mov.paragraphs.map((text, pIdx) => (
                <p key={pIdx}>{text}</p>
              ))}
            </article>
          </div>
        </section>
      ))}
    </div>
  );
}

FourMovementsWorld.editionMeta = {
  articleId: '20261226-02',
  editionBadge: '',
  editionTitle: '四乐章变奏：轻与重的乐谱',
  fullBleed: true,
  surfaceTone: 'light',
};

export default FourMovementsWorld;
