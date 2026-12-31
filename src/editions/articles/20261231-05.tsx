import { useCallback, useState } from 'react';
import {
  Reveal,
  readerSizeClass,
  useActiveStep,
  useReducedMotion,
  useSpanProgress,
} from '../kit';
import type { ExperimentalEditionProps } from '../types';
import { resolveAssetPath } from '../../utils/text';
import './20261231-05.css';

interface PoemGroup {
  id: number;
  title: string;
  blocks: { type: string; text: string }[];
}

function groupPoemBlocks(blocks: { type: string; text: string }[]): PoemGroup[] {
  const groups: PoemGroup[] = [];
  let currentGroup: PoemGroup | null = null;

  for (const b of blocks) {
    if (b.type === 'section') {
      currentGroup = {
        id: groups.length,
        title: b.text,
        blocks: [],
      };
      groups.push(currentGroup);
    } else {
      if (!currentGroup) {
        currentGroup = {
          id: 0,
          title: '一、二九的转辙器',
          blocks: [],
        };
        groups.push(currentGroup);
      }
      currentGroup.blocks.push(b);
    }
  }
  return groups;
}

const POEM_TITLES = [
  '一、二九的转辙器',
  '二、薄冰之书',
  '三、车窗上的指印',
  '四、避难所与算筹',
  '五、晨光在海角转身',
];

function TranstromerNordicWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass = readerSizeClass(fontSize);
  const reduced = useReducedMotion();
  const [rootRef, progress] = useSpanProgress<HTMLDivElement>();
  const [bodyRef, activeStep] = useActiveStep<HTMLDivElement>();

  const [sparkFlashes, setSparkFlashes] = useState(0);

  const triggerSpark = useCallback(() => {
    setSparkFlashes((prev) => prev + 1);
  }, []);

  const poemGroups = groupPoemBlocks(article.blocks);
  const currentPoemIdx = Math.min(poemGroups.length - 1, Math.max(0, activeStep % poemGroups.length));
  const currentTitle = POEM_TITLES[currentPoemIdx] || POEM_TITLES[0];

  const crackOpacity = reduced ? 0.75 : Math.min(1, 0.4 + (sparkFlashes % 5) * 0.12 + progress * 0.35);

  return (
    <div className="w20261231-05" ref={rootRef}>
      {/* HERO SECTION */}
      <header className="w20261231-05-hero">
        <div className="w20261231-05-hero-inner">
          <div className="w20261231-05-hero-text">
            <div className="w20261231-05-folio">
              <span className="w20261231-05-chop">斯德哥尔摩外海</span>
              <span>二九首日 · 零下七度</span>
              <span>{article.genre}</span>
            </div>

            <h1 className="w20261231-05-title">{article.title}</h1>
            <p className="w20261231-05-subtitle">{article.subtitle}</p>

            <blockquote className="w20261231-05-lead">{article.excerpt}</blockquote>

            <div className="w20261231-05-meta">
              <span>仿 {article.inspiredAuthor}</span>
              <span>{article.inspiredWork}</span>
              <span className="tabular-nums">{article.wordCount} 字</span>
            </div>
          </div>

          <figure className="w20261231-05-bay-frame">
            <img
              src={resolveAssetPath(article.image)}
              alt={article.imageCaption || article.title}
              className="w20261231-05-bay-img"
              width={1344}
              height={756}
              loading="eager"
            />
            <figcaption className="w20261231-05-bay-caption">
              <span>{article.imageCaption}</span>
              <span className="tabular-nums">北欧苍蓝极夜</span>
            </figcaption>
          </figure>
        </div>
      </header>

      {/* TROLLEY SPARK BAR */}
      <aside className="w20261231-05-spark-bar" aria-label="电车受电弓与薄冰火花标尺">
        <div className="w20261231-05-spark-inner">
          <div className="w20261231-05-current-stanza">
            <span>当前诗章：</span>
            <span className="w20261231-05-stanza-label">{currentTitle}</span>
          </div>

          <button
            type="button"
            className="w20261231-05-trolley-btn"
            onClick={triggerSpark}
            aria-label="触碰电车结霜车窗并点燃电火花"
          >
            <span>击发受电弓电弧</span>
            <span className="tabular-nums">（火花闪耀 {sparkFlashes} 次）</span>
          </button>
        </div>
      </aside>

      {/* BODY: NORDIC FLOE ASIDE & POETRY CANVASES */}
      <section className="w20261231-05-body">
        <aside className="w20261231-05-floe-aside" aria-label="海面薄冰结晶刻度">
          <div className="w20261231-05-floe-sticky">
            <div className="w20261231-05-floe-card">
              <div className="w20261231-05-card-head">
                <span>薄冰放射裂纹</span>
                <span className="tabular-nums">-7°C 静脉</span>
              </div>

              {/* Radial Ice Fracture SVG */}
              <svg viewBox="0 0 160 160" className="w20261231-05-ice-svg" aria-hidden="true">
                <circle cx="80" cy="80" r="75" fill="none" stroke="rgba(122, 193, 216, 0.2)" strokeWidth="1" />
                <circle cx="80" cy="80" r="45" fill="none" stroke="rgba(122, 193, 216, 0.25)" strokeWidth="1" strokeDasharray="3 3" />
                {/* Radial cracks */}
                <line x1="80" y1="80" x2="140" y2="35" stroke="#7ac1d8" strokeWidth="1.5" opacity={crackOpacity} />
                <line x1="80" y1="80" x2="25" y2="45" stroke="#a8eeff" strokeWidth="1.8" opacity={crackOpacity} />
                <line x1="80" y1="80" x2="40" y2="130" stroke="#7ac1d8" strokeWidth="1.5" opacity={crackOpacity} />
                <line x1="80" y1="80" x2="135" y2="120" stroke="#a8eeff" strokeWidth="1.2" opacity={crackOpacity} />
                <line x1="80" y1="80" x2="80" y2="15" stroke="#fff" strokeWidth="1.8" opacity={crackOpacity} />
                <circle cx="80" cy="80" r="4" fill="#a8eeff" />
              </svg>

              <ul className="w20261231-05-stanzas-nav">
                {POEM_TITLES.map((t, idx) => (
                  <li
                    key={t}
                    className={`w20261231-05-nav-row ${idx === currentPoemIdx ? 'is-active' : ''}`}
                  >
                    <span>{t}</span>
                    <span className="tabular-nums">0{idx + 1}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </aside>

        <article className={`w20261231-05-prose book-prose ${sizeClass}`} ref={bodyRef}>
          {poemGroups.map((group) => (
            <div
              key={`grp-${group.id}`}
              data-step={group.id}
              className="w20261231-05-poem-card"
            >
              <h2 className="w20261231-05-poem-heading">{group.title}</h2>
              {group.blocks.map((b, bIdx) => {
                if (b.type === 'poem_gap') {
                  return <hr key={`gap-${bIdx}`} className="w20261231-05-poem-gap" aria-hidden="true" />;
                }
                return (
                  <Reveal
                    as="p"
                    key={`line-${bIdx}`}
                    variant="w20261231-05-rise"
                    threshold={0.03}
                    className="w20261231-05-poem-line"
                  >
                    {b.text}
                  </Reveal>
                );
              })}
            </div>
          ))}
        </article>
      </section>

      {/* CLOSING ICE AWAKENING */}
      <footer className="w20261231-05-ice-close" aria-label="北欧海角晨曦终曲">
        <div className="w20261231-05-close-box">
          <div className="w20261231-05-close-label">· TRANSTRÖMER COLOPHON ·</div>
          <p className="w20261231-05-close-text">
            前面的冰层更厚，但光线也更亮。你所有的足迹，都在通往更辽阔的清醒。
          </p>
        </div>
      </footer>
    </div>
  );
}

TranstromerNordicWorld.editionMeta = {
  articleId: '20261231-05',
  editionBadge: '',
  editionTitle: '北欧薄冰裂纹与电车火花组诗版',
  fullBleed: true,
  surfaceTone: 'dark' as const,
};

export default TranstromerNordicWorld;
