import { useMemo } from 'react';
import {
  readerSizeClass,
  seeded,
  useActiveStep,
  usePointer,
  useReducedMotion,
  useSpanProgress,
} from '../kit';
import { resolveAssetPath } from '../../utils/text';
import type { ContentBlock } from '../../types/journal';
import type { ExperimentalEditionProps } from '../types';
import './20261226-05.css';

interface PoemSection {
  index: number;
  heading: string;
  shortLabel: string;
  coord: string;
  lines: string[];
}

const POEM_META = [
  { shortLabel: 'I. 渡口', coord: '60°02′N · 05:40' },
  { shortLabel: 'II. 车灯', coord: '60°04′N · 06:15' },
  { shortLabel: 'III. 壁炉', coord: '60°00′N · 06:50' },
  { shortLabel: 'IV. 海图', coord: '59°58′N · 07:20' },
  { shortLabel: 'V. 积雪', coord: '60°00′N · 12:00' },
];

function parsePoems(blocks: ContentBlock[]): PoemSection[] {
  const list: PoemSection[] = [];
  let current: PoemSection | null = null;

  for (const b of blocks) {
    if (b.type === 'section') {
      const idx = list.length;
      const meta = POEM_META[idx] ?? { shortLabel: `第 ${idx + 1} 首`, coord: '60°00′N' };
      current = {
        index: idx,
        heading: b.text,
        lines: [],
        ...meta,
      };
      list.push(current);
    } else if (b.type === 'poem') {
      if (!current) {
        current = {
          index: 0,
          heading: '',
          lines: [],
          ...POEM_META[0],
        };
        list.push(current);
      }
      current.lines.push(b.text);
    }
  }
  return list;
}

function PolarNightPoemsWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass = readerSizeClass(fontSize);
  const reduced = useReducedMotion();
  const [rootRef, spanProgress] = useSpanProgress<HTMLDivElement>();
  const [fieldRef, pointer] = usePointer<HTMLElement>();
  const [stepsRef, activeStep] = useActiveStep<HTMLDivElement>();

  const poems = useMemo(() => parsePoems(article.blocks), [article.blocks]);

  // 第五首《迟到的积雪》确定性雪粒分布
  const snowflakes = useMemo(() => {
    const rng = seeded(2026122605);
    return Array.from({ length: 22 }, (_, i) => ({
      id: i,
      left: `${Math.round(rng() * 96 + 2)}%`,
      topStatic: `${Math.round(rng() * 88 + 6)}%`,
      size: +(2 + rng() * 2.4).toFixed(1),
      duration: `${(7 + rng() * 7).toFixed(1)}s`,
      delay: `${-(rng() * 10).toFixed(1)}s`,
    }));
  }, []);

  // 卡车大灯光束焦点：桌面跟随指针，手机或指针未悬停时随滚动平滑扫过五首诗
  const beamX = reduced
    ? 50
    : pointer.active
      ? pointer.x * 100
      : 50 + Math.sin(spanProgress * Math.PI * 3) * 26;
  const beamY = reduced
    ? 36
    : pointer.active
      ? pointer.y * 100
      : 10 + spanProgress * 82;

  const jumpToPoem = (idx: number) => {
    const target = document.getElementById(`w20261226-05-poem-${idx}`);
    if (target) {
      target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
    }
  };

  return (
    <div ref={rootRef} className="w20261226-05">
      {/* 首屏：冰封群岛与低垂冬星 */}
      <header className="w20261226-05-hero">
        <div className="w20261226-05-hero-stage">
          <div className="w20261226-05-hero-media">
            <img
              src={resolveAssetPath(article.image)}
              alt={article.imageCaption || article.title}
              className="w20261226-05-hero-img"
            />
            <div className="w20261226-05-hero-fade" aria-hidden="true" />
          </div>

          <div className="w20261226-05-hero-overlay">
            <div className="w20261226-05-lat-row">
              <span className="w20261226-05-star" aria-hidden="true" />
              <span>60°00′N · BALTIC ARCHIPELAGO</span>
              <span>·</span>
              <span>{article.genre}</span>
            </div>

            <h1 className="w20261226-05-title">{article.title}</h1>
            <p className="w20261226-05-subtitle">{article.subtitle}</p>

            <div className="w20261226-05-hero-foot">
              <span>
                仿 <strong>{article.inspiredAuthor}</strong> · {article.inspiredWork}
              </span>
              <span className="tabular-nums">
                {article.category} · {article.wordCount} 字
              </span>
            </div>
            {article.imageCaption && (
              <div className="w20261226-05-caption">{article.imageCaption}</div>
            )}
          </div>
        </div>
      </header>

      {/* 极夜五首组诗与卡车双光束扫描区 */}
      <section ref={fieldRef} className="w20261226-05-field" aria-label="北纬六十度组诗五首">
        {/* 两束外科手术刀般的卡车大灯光锥 */}
        <div className="w20261226-05-beam-layer" aria-hidden="true">
          <div
            className="w20261226-05-beam-glow"
            style={{
              background: `radial-gradient(ellipse 36rem 20rem at ${beamX.toFixed(1)}% ${beamY.toFixed(1)}%, rgba(255, 246, 220, 0.16), rgba(140, 184, 232, 0.05) 48%, transparent 74%)`,
            }}
          />
          <svg
            viewBox="0 0 1000 1000"
            className="w20261226-05-beam-svg"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="w20261226-05-cone" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#fff6dc" stopOpacity="0.16" />
                <stop offset="100%" stopColor="#fff6dc" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="w20261226-05-red" x1="100%" y1="0%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="#c43d38" stopOpacity="0.16" />
                <stop offset="100%" stopColor="#c43d38" stopOpacity="0" />
              </linearGradient>
            </defs>
            {/* 左束与右束大灯光锥从左侧林缘切向当前阅读点 */}
            <polygon
              points={`0,${Math.max(40, beamY * 10 - 90).toFixed(0)} ${(beamX * 10 + 180).toFixed(0)},${(beamY * 10 - 110).toFixed(0)} ${(beamX * 10 + 180).toFixed(0)},${(beamY * 10 + 10).toFixed(0)}`}
              fill="url(#w20261226-05-cone)"
            />
            <polygon
              points={`0,${Math.min(960, beamY * 10 + 60).toFixed(0)} ${(beamX * 10 + 210).toFixed(0)},${(beamY * 10 - 15).toFixed(0)} ${(beamX * 10 + 210).toFixed(0)},${(beamY * 10 + 115).toFixed(0)}`}
              fill="url(#w20261226-05-cone)"
            />
            {/* 右侧尾灯猩红缝合余晕 */}
            <polygon
              points={`1000,${(beamY * 10).toFixed(0)} ${(beamX * 10 + 40).toFixed(0)},${(beamY * 10 - 40).toFixed(0)} ${(beamX * 10 + 40).toFixed(0)},${(beamY * 10 + 40).toFixed(0)}`}
              fill="url(#w20261226-05-red)"
            />
          </svg>
        </div>

        {/* 五首诗坐标索引 */}
        <nav className="w20261226-05-nav" aria-label="五首组诗定位">
          {poems.map((p) => (
            <button
              key={p.index}
              type="button"
              className="w20261226-05-nav-btn"
              aria-current={activeStep === p.index ? 'step' : undefined}
              aria-label={`定位到${p.heading}`}
              onClick={() => jumpToPoem(p.index)}
            >
              <span>{p.shortLabel}</span>
            </button>
          ))}
        </nav>

        {/* 五首组诗主体 */}
        <div ref={stepsRef} className="w20261226-05-poems">
          {poems.map((poem) => {
            const isLit = activeStep === poem.index;
            const isSnowPoem = poem.index === 4;

            return (
              <article
                key={poem.index}
                id={`w20261226-05-poem-${poem.index}`}
                data-step={poem.index}
                className={`w20261226-05-poem-card ${isLit ? 'w20261226-05-poem-lit' : ''}`}
                aria-label={poem.heading}
              >
                <span className="w20261226-05-suture" aria-hidden="true" />

                {isSnowPoem && (
                  <div className="w20261226-05-snow-layer" aria-hidden="true">
                    {snowflakes.map((f) => (
                      <span
                        key={f.id}
                        className="w20261226-05-flake"
                        style={{
                          left: f.left,
                          top: reduced ? f.topStatic : undefined,
                          width: `${f.size}px`,
                          height: `${f.size}px`,
                          animationDuration: f.duration,
                          animationDelay: f.delay,
                        }}
                      />
                    ))}
                  </div>
                )}

                <div className="w20261226-05-poem-head">
                  <h2 className="w20261226-05-poem-title">{poem.heading}</h2>
                  <span className="w20261226-05-poem-coord">{poem.coord}</span>
                </div>

                <div className={`w20261226-05-stanza book-prose ${sizeClass}`}>
                  {poem.lines.map((line, lIdx) => (
                    <p key={lIdx} className="w20261226-05-line">
                      {line}
                    </p>
                  ))}
                </div>
              </article>
            );
          })}
        </div>

        <div className="w20261226-05-beam-note" aria-hidden="true">
          <span>移动指针或缓步滚动 · 卡车大灯光束扫过极夜冷杉</span>
          <span>60°00′N · 12月26日</span>
        </div>
      </section>
    </div>
  );
}

PolarNightPoemsWorld.editionMeta = {
  articleId: '20261226-05',
  editionBadge: '',
  editionTitle: '北纬六十度：极夜大灯与五首诗',
  fullBleed: true,
  surfaceTone: 'dark',
};

export default PolarNightPoemsWorld;
