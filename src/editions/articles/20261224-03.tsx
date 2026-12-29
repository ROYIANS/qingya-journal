import { useState } from 'react';
import {
  Reveal,
  readerSizeClass,
  useActiveStep,
  useReducedMotion,
  useSpanProgress,
} from '../kit';
import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';
import './20261224-03.css';

interface DiaryEntry {
  date: string;
  body: string;
  lintelLabel: string;
  clearance: string;
}

const ENTRY_SPECS = [
  { lintelLabel: '三楼走廊尽头 · 初见', clearance: '门高 ≈ 胸口' },
  { lintelLabel: '蹲身听门 · 每四秒翻一页', clearance: '蹲姿 · 门缝无光' },
  { lintelLabel: '卷尺实测 · 练习弯腰', clearance: '实测 115 CM' },
  { lintelLabel: '九点五十五分 · 钻入低门', clearance: '门后半尺 · 冰冷砖墙' },
];

function LowDoorCorridorWorld({ article, fontSize }: ExperimentalEditionProps) {
  const reducedMotion = useReducedMotion();
  const [rootRef, spanProgress] = useSpanProgress<HTMLDivElement>();
  const [diaryRef, activeStep] = useActiveStep<HTMLElement>();
  const [manualDoorOpen, setManualDoorOpen] = useState<boolean | null>(null);

  // Pair section headings and paragraphs cleanly (preserving every single block!)
  const entries: DiaryEntry[] = [];
  for (let i = 0; i < article.blocks.length; i++) {
    const b = article.blocks[i];
    if (b.type === 'section') {
      const next = article.blocks[i + 1];
      const spec = ENTRY_SPECS[entries.length] || ENTRY_SPECS[ENTRY_SPECS.length - 1];
      entries.push({
        date: b.text,
        body: next && next.type !== 'section' ? next.text : '',
        lintelLabel: spec.lintelLabel,
        clearance: spec.clearance,
      });
      if (next && next.type !== 'section') i++;
    } else {
      const spec = ENTRY_SPECS[entries.length] || ENTRY_SPECS[ENTRY_SPECS.length - 1];
      entries.push({
        date: '',
        body: b.text,
        lintelLabel: spec.lintelLabel,
        clearance: spec.clearance,
      });
    }
  }

  // Scrolling pushes deeper down the 1-point corridor while lowering the measured lintel height
  const depthScale = reducedMotion ? 1 : 0.72 + spanProgress * 0.42;
  const lintelCm = Math.round(185 - spanProgress * 70);
  const autoOpen = activeStep >= 3 || spanProgress > 0.84;
  const isDoorOpen = manualDoorOpen !== null ? manualDoorOpen : autoOpen;

  return (
    <div ref={rootRef} className="w20261224-03">
      {/* Bureaucratic Elevation & Corridor Etching Hero */}
      <header className="w03-hero">
        <div className="w03-elevation-card">
          <div className="w03-office-stamp">
            <span>{article.issueNumber} · 总务处三楼存档</span>
            <span>2026.12.18 — 12.24</span>
          </div>

          <h1 className="w03-title">{article.title}</h1>
          <p className="w03-subtitle">{article.subtitle}</p>

          <div className="w03-measure-bar">
            <span>位置：三楼走廊尽头</span>
            <span className="tabular-nums">门框标高：115 CM</span>
          </div>

          <div className="w03-byline">
            <span>仿 {article.inspiredAuthor} · {article.inspiredWork}</span>
            <span>{article.genre}</span>
            <span className="tabular-nums">{article.wordCount} 字</span>
          </div>
        </div>

        <figure className="w03-plate-fig">
          <div className="w03-recessed-frame">
            <img
              src={resolveAssetPath(article.image)}
              alt={article.imageCaption || article.title}
              className="w03-plate-img"
            />
          </div>
          <figcaption className="w03-plate-cap">
            <span>{article.imageCaption}</span>
            <span className="tabular-nums">1-POINT PERSPECTIVE</span>
          </figcaption>
        </figure>
      </header>

      {/* Main Workspace: Sticky 1-Point Perspective Corridor + 4 Compressing Entries */}
      <section className="w03-workspace" aria-label="透视走廊与四则十二月手记">
        <aside className="w03-corridor-rail" aria-label="三楼走廊尽头透视推进">
          <div className="w03-rail-top">
            <span>三楼尽头 · 透视推近</span>
            <span>{isDoorOpen ? '门已推开' : '门板紧闭'}</span>
          </div>

          <button
            type="button"
            className="w03-perspective-btn"
            aria-pressed={isDoorOpen}
            aria-label={isDoorOpen ? '重新合上走廊尽头的低门' : '转动黄铜把手，推开走廊尽头的低门'}
            onClick={() => setManualDoorOpen((prev) => (prev === null ? !autoOpen : !prev))}
          >
            <svg
              className="w03-corridor-svg"
              viewBox="0 0 280 200"
              role="img"
              aria-label="三楼走廊尽头低门透视图"
            >
              {/* Fixed outer corridor wall perspective lines */}
              <rect x="0" y="0" width="280" height="200" fill="#181512" />
              <line x1="0" y1="0" x2="100" y2="54" stroke="#625747" strokeWidth="1" />
              <line x1="280" y1="0" x2="180" y2="54" stroke="#625747" strokeWidth="1" />
              <line x1="0" y1="200" x2="100" y2="152" stroke="#625747" strokeWidth="1" />
              <line x1="280" y1="200" x2="180" y2="152" stroke="#625747" strokeWidth="1" />

              {/* Zooming corridor depth group driven by scroll */}
              <g
                className="w03-depth-group"
                style={{ transform: `scale(${depthScale.toFixed(3)})` }}
              >
                {/* Intermediate corridor frames */}
                <rect x="34" y="18" width="212" height="164" fill="none" stroke="#473f35" strokeWidth="1" />
                <rect x="66" y="36" width="148" height="128" fill="none" stroke="#5a5042" strokeWidth="1.2" />

                {/* End wall */}
                <rect x="92" y="50" width="96" height="104" fill="#2b251e" stroke="#7c6e5b" strokeWidth="1.2" />

                {/* Bare ceiling bulb */}
                <line x1="140" y1="50" x2="140" y2="66" stroke="#857866" strokeWidth="1" />
                <circle cx="140" cy="69" r="3.5" fill="#f5e3b3" />
                <circle cx="140" cy="69" r="14" fill="rgba(245, 227, 179, 0.14)" />

                {/* Low chest-high door opening — brick wall & stacked yellowed newspapers inside */}
                <rect x="112" y="96" width="56" height="58" fill="#1d1814" stroke="#8c734f" strokeWidth="1.4" />
                {/* Brick courses */}
                <g stroke="#4b3f35" strokeWidth="0.9">
                  <line x1="112" y1="108" x2="168" y2="108" />
                  <line x1="112" y1="120" x2="168" y2="120" />
                  <line x1="112" y1="132" x2="168" y2="132" />
                  <line x1="130" y1="96" x2="130" y2="108" />
                  <line x1="150" y1="108" x2="150" y2="120" />
                  <line x1="126" y1="120" x2="126" y2="132" />
                </g>
                {/* Neat bundles of yellowed old newspapers at alcove base */}
                <rect x="118" y="138" width="44" height="6" fill="#c9ba96" stroke="#6b5d44" strokeWidth="0.8" />
                <rect x="120" y="145" width="40" height="7" fill="#bfb08a" stroke="#6b5d44" strokeWidth="0.8" />

                {/* Dark pine low door leaf with bright brass handle */}
                <g
                  className="w03-low-door"
                  style={{
                    transform: isDoorOpen ? 'scaleX(0.24)' : 'scaleX(1)',
                  }}
                >
                  <rect x="112" y="96" width="56" height="58" fill="#4f3825" stroke="#a68551" strokeWidth="1.4" />
                  <line x1="126" y1="96" x2="126" y2="154" stroke="#362517" strokeWidth="0.9" />
                  <line x1="140" y1="96" x2="140" y2="154" stroke="#362517" strokeWidth="0.9" />
                  <line x1="154" y1="96" x2="154" y2="154" stroke="#362517" strokeWidth="0.9" />
                  {/* Bright polished brass handle */}
                  <circle cx="159" cy="126" r="2.8" fill="#e2be6c" />
                  <line x1="155" y1="126" x2="162" y2="126" stroke="#f6dfa0" strokeWidth="1.8" />
                </g>
              </g>
            </svg>
          </button>

          <div className="w03-gauge-row">
            <span>门楣当前净高</span>
            <span className="w03-gauge-val">{lintelCm} CM</span>
          </div>

          <p className="w03-rail-hint">
            {isDoorOpen
              ? '门后只有半尺深的壁龛，堆着几捆发黄的旧报纸与一面冰冷砖墙。（点击门板可重新合上）'
              : '随滚动向走廊深处推进，门越来越近、门楣越来越低。（点击门板可转动黄铜把手）'}
          </p>
        </aside>

        {/* Four Diary Entries Inside Progressively Lower Doorframe Lintels */}
        <article ref={diaryRef} className="w03-diary-col">
          {entries.map((entry, idx) => (
            <Reveal key={`entry-${idx}`} variant="w03-cue" threshold={0.05}>
              <section data-step={idx} className="w03-entry-frame" aria-label={entry.date || `手记 ${idx + 1}`}>
                <div className={`w03-lintel-beam w03-lintel-${Math.min(idx, 3)}`}>
                  <span>{entry.lintelLabel}</span>
                  <span>{entry.clearance}</span>
                </div>

                <div className="w03-entry-body">
                  {entry.date && <h2 className="w03-entry-date">{entry.date}</h2>}

                  {idx === 2 && (
                    <div className="w03-blue-slip" aria-label="浅蓝色无署名便条">
                      <div className="w03-slip-meta">
                        <span>浅蓝色便条 · 无署名</span>
                        <span>标高 115 CM</span>
                      </div>
                      <div>“周四上午十时，请携全年考勤册至三楼尽头核验。”</div>
                    </div>
                  )}

                  <div className={`w03-prose book-prose ${readerSizeClass(fontSize)}`}>
                    <p>{entry.body}</p>
                  </div>

                  {idx === 3 && (
                    <div className="w03-vanished-slip">
                      <span>[ 桌上那张浅蓝色便条已不见 ]</span>
                      <span>仿 {article.inspiredAuthor} · {article.inspiredWork}</span>
                    </div>
                  )}
                </div>
              </section>
            </Reveal>
          ))}
        </article>
      </section>
    </div>
  );
}

LowDoorCorridorWorld.editionMeta = {
  articleId: '20261224-03',
  editionBadge: '',
  editionTitle: '三楼透视走廊与115厘米低门版',
  fullBleed: true,
  surfaceTone: 'light',
};

export default LowDoorCorridorWorld;
