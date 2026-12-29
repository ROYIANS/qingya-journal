import { useCallback, useMemo } from 'react';
import { resolveAssetPath } from '../../utils/text';
import { Reveal, readerSizeClass, seeded, useActiveStep, useMounted } from '../kit';
import type { ContentBlock } from '../../types/journal';
import type { ExperimentalEditionProps } from '../types';
import './20261225-10.css';

interface PoemSuite {
  index: number;
  title: string;
  shortName: string;
  floorLabel: string;
  lines: ContentBlock[];
}

const ROOM_META = [
  { shortName: '水壶', floorLabel: '1F 左窗 · 厨房' },
  { shortName: '冰箱', floorLabel: '1F 右窗 · 客厅' },
  { shortName: '铅笔', floorLabel: '2F 左窗 · 书桌' },
  { shortName: '对窗', floorLabel: '3F 右窗 · 暖黄' },
  { shortName: '地球', floorLabel: '3F 左窗 · 开缝' },
];

// Deterministic winter stars (SSR safe)
const WINTER_STARS = (() => {
  const rand = seeded(2026122510);
  return Array.from({ length: 48 }, (_, i) => ({
    id: i,
    cx: (rand() * 100).toFixed(2),
    cy: (rand() * 100).toFixed(2),
    r: (0.45 + rand() * 0.9).toFixed(2),
    opacity: (0.24 + rand() * 0.58).toFixed(2),
  }));
})();

function TanikawaFiveWindowsWorld({ article, fontSize }: ExperimentalEditionProps) {
  const mounted = useMounted();
  const [stageRef, activeStep] = useActiveStep<HTMLDivElement>();

  const sizeClass = readerSizeClass(fontSize);

  const poems = useMemo<PoemSuite[]>(() => {
    const list: PoemSuite[] = [];
    let current: PoemSuite | null = null;

    for (const block of article.blocks) {
      if (block.type === 'section') {
        if (current) list.push(current);
        const idx = list.length;
        const meta = ROOM_META[idx] ?? { shortName: `窗 ${idx + 1}`, floorLabel: `第 ${idx + 1} 窗` };
        current = {
          index: idx,
          title: block.text,
          shortName: meta.shortName,
          floorLabel: meta.floorLabel,
          lines: [],
        };
      } else {
        if (!current) {
          current = {
            index: 0,
            title: '',
            shortName: ROOM_META[0].shortName,
            floorLabel: ROOM_META[0].floorLabel,
            lines: [],
          };
        }
        current.lines.push(block);
      }
    }
    if (current) list.push(current);
    return list;
  }, [article.blocks]);

  const activePoem = mounted ? activeStep : 0;

  const jumpToPoem = useCallback((idx: number) => {
    if (typeof document === 'undefined') return;
    const el = document.getElementById(`w20261225-10-poem-${idx}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, []);

  // Architectural window order from top (3F) to bottom (1F):
  // 3F Left = Poem 5 (Earth / cracked window), 3F Right = Poem 4 ("三楼靠右那扇暖黄的窗还亮着")
  // 2F Left = Poem 3 (Pencil), 2F Right = dark stairwell
  // 1F Left = Poem 1 (Kettle), 1F Right = Poem 2 (Fridge)
  const renderWindowButton = (poemIdx: number) => {
    const poem = poems[poemIdx];
    if (!poem) return null;
    const lit = activePoem === poemIdx;
    return (
      <button
        key={`win-${poemIdx}`}
        type="button"
        className={`w20261225-10-win ${poemIdx === 4 ? 'w20261225-10-win--earth' : ''} ${
          lit ? 'w20261225-10-win--lit' : ''
        }`}
        aria-label={`跳至第 ${poemIdx + 1} 首：${poem.title}`}
        aria-current={lit ? 'step' : undefined}
        onClick={() => jumpToPoem(poemIdx)}
      >
        <span className="w20261225-10-win-num">{poem.floorLabel.split(' · ')[0]}</span>
        <span className="w20261225-10-win-name">{poem.shortName}</span>
      </button>
    );
  };

  const activeSuite = poems[activePoem] ?? poems[0];

  return (
    <div className="w20261225-10">
      <svg
        className="w20261225-10-stars"
        viewBox="0 0 1200 500"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        {WINTER_STARS.map((star) => (
          <circle
            key={star.id}
            cx={Number(star.cx) * 12}
            cy={Number(star.cy) * 5}
            r={star.r}
            fill="#e5f0ff"
            opacity={star.opacity}
          />
        ))}
      </svg>

      <header className="w20261225-10-hero">
        <div className="w20261225-10-hero-inner">
          <div>
            <div className="w20261225-10-kicker">
              <span>DEC 25 · MIDNIGHT</span>
              <span>·</span>
              <span>{article.issueNumber}</span>
              <span>·</span>
              <span>五扇夜窗</span>
            </div>

            <h1 className="w20261225-10-title">{article.title}</h1>
            <p className="w20261225-10-subtitle">{article.subtitle}</p>

            <div className="w20261225-10-meta">
              <span>{article.genre}</span>
              <span>仿 {article.inspiredAuthor} · {article.inspiredWork}</span>
              <span className="tabular-nums">{article.wordCount} 字</span>
            </div>
          </div>

          <figure className="w20261225-10-plate">
            <img
              src={resolveAssetPath(article.image)}
              alt={article.imageCaption || article.title}
              className="w20261225-10-plate-img"
            />
            {article.imageCaption && (
              <figcaption className="w20261225-10-plate-cap">{article.imageCaption}</figcaption>
            )}
          </figure>
        </div>
      </header>

      <div ref={stageRef} className="w20261225-10-stage">
        <aside className="w20261225-10-building-rail" aria-label="冬夜公寓五扇窗导航">
          <div className="w20261225-10-facade-wrap">
            <div className="w20261225-10-facade-head">
              <span>冬夜公寓 · 立面</span>
              <span className="w20261225-10-facade-active">
                {activeSuite ? activeSuite.floorLabel : '亮灯中'}
              </span>
            </div>

            <div className="w20261225-10-roofline" aria-hidden="true">
              <span className="w20261225-10-chimney" />
              <span className="w20261225-10-antenna" />
            </div>

            <div className="w20261225-10-building">
              <div className="w20261225-10-win-grid">
                {/* 3F */}
                {renderWindowButton(4)}
                {renderWindowButton(3)}
                {/* 2F */}
                {renderWindowButton(2)}
                <div className="w20261225-10-stairwell" aria-hidden="true">
                  <span>2F</span>
                  <span>熄灯</span>
                </div>
                {/* 1F */}
                {renderWindowButton(0)}
                {renderWindowButton(1)}
              </div>
            </div>

            <div className="w20261225-10-facade-note">
              读到哪一首，对应的那扇夜窗便亮起来；点按任意一窗可直接前往。
            </div>
          </div>
        </aside>

        <article className="w20261225-10-poems">
          {poems.map((poem) => {
            const lit = activePoem === poem.index;
            return (
              <Reveal
                key={`poem-${poem.index}`}
                as="section"
                className={`w20261225-10-poem-card ${
                  lit ? 'w20261225-10-poem-card--lit' : ''
                }`}
                variant="w20261225-10-reveal"
                threshold={0.01}
              >
                <div
                  id={`w20261225-10-poem-${poem.index}`}
                  data-step={poem.index}
                  aria-label={poem.title}
                >
                  <header className="w20261225-10-poem-head">
                    {poem.title && (
                      <h2 className="w20261225-10-poem-title">{poem.title}</h2>
                    )}
                    <span className="w20261225-10-poem-room">
                      <span className="w20261225-10-room-bulb" aria-hidden="true" />
                      <span>{poem.floorLabel}</span>
                    </span>
                  </header>

                  <div className={`w20261225-10-verse book-prose ${sizeClass}`}>
                    {poem.lines.map((line, lIdx) => (
                      <p
                        key={`l-${poem.index}-${lIdx}`}
                        className={
                          line.type === 'poem_gap'
                            ? 'w20261225-10-gap'
                            : 'w20261225-10-line'
                        }
                      >
                        {line.text}
                      </p>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </article>
      </div>

      <nav className="w20261225-10-mobile-strip" aria-label="五扇夜窗快速切换">
        {poems.map((poem) => {
          const lit = activePoem === poem.index;
          return (
            <button
              key={`mw-${poem.index}`}
              type="button"
              className={`w20261225-10-mobile-win ${
                lit ? 'w20261225-10-mobile-win--lit' : ''
              }`}
              aria-label={`跳至第 ${poem.index + 1} 首：${poem.title}`}
              onClick={() => jumpToPoem(poem.index)}
            >
              {poem.shortName}
            </button>
          );
        })}
      </nav>
    </div>
  );
}

TanikawaFiveWindowsWorld.editionMeta = {
  articleId: '20261225-10',
  editionBadge: '',
  editionTitle: '冬夜星空与五扇亮灯公寓窗版',
  fullBleed: true,
  surfaceTone: 'dark',
};

export default TanikawaFiveWindowsWorld;
