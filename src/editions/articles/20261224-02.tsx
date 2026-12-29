import { useMemo } from 'react';
import {
  Reveal,
  readerSizeClass,
  seeded,
  useActiveStep,
  useReducedMotion,
} from '../kit';
import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';
import './20261224-02.css';

interface RepairStep {
  code: string;
  label: string;
  caption: string;
  tiltDeg: number;
  tiltText: string;
}

const REPAIR_STEPS: RepairStep[] = [
  {
    code: '01',
    label: '歪着入冬',
    caption: '左半边往雪地里沉，右半边翘着，全靠冻成铁棍的粗麻绳拴着。',
    tiltDeg: -6.5,
    tiltText: '左倾 -6.5°',
  },
  {
    code: '02',
    label: '干风散架',
    caption: '夜里干风过后，两根横木斜插在雪堆里，羊在墙根正襟危坐。',
    tiltDeg: -8.5,
    tiltText: '散架雪堆',
  },
  {
    code: '03',
    label: '九十度弯钉',
    caption: '第一根横木扶上去，铁钉先对着冻硬的落叶松木弯成了九十度鞠躬。',
    tiltDeg: -4,
    tiltText: '落叶松冻硬',
  },
  {
    code: '04',
    label: '两羊围观',
    caption: '第二根横木架稳，两只大尾羊踱到门边，诚恳又空洞地验收施工。',
    tiltDeg: -1.5,
    tiltText: '围观验收中',
  },
  {
    code: '05',
    label: '铁丝死结',
    caption: '放弃讲道理，铁丝缠四五圈用老虎钳拧紧，麻绳打个明天解不开的死结。',
    tiltDeg: 2,
    tiltText: '铁丝加固',
  },
  {
    code: '06',
    label: '略微右仰',
    caption: '门还是歪的，从往左歪变成了略微往右仰，透风缝隙小了两寸。',
    tiltDeg: 3.5,
    tiltText: '右仰 +3.5°',
  },
];

function SheepfoldGateWorld({ article, fontSize }: ExperimentalEditionProps) {
  const reducedMotion = useReducedMotion();
  const [stepsRef, activeStep] = useActiveStep<HTMLElement>();

  // Deterministic blowing snow streaks across the Altai winter sky (SSR safe)
  const snowStreaks = useMemo(() => {
    const rand = seeded(2026122402);
    return Array.from({ length: 18 }, (_, i) => ({
      id: i,
      top: `${(4 + rand() * 88).toFixed(1)}%`,
      width: `${(45 + rand() * 95).toFixed(0)}px`,
      duration: `${(3.8 + rand() * 4.4).toFixed(2)}s`,
      delay: `-${(rand() * 7).toFixed(2)}s`,
    }));
  }, []);

  const stepMeta = REPAIR_STEPS[Math.min(activeStep, REPAIR_STEPS.length - 1)] || REPAIR_STEPS[0];

  const jumpToStep = (idx: number) => {
    const root = stepsRef.current;
    if (!root) return;
    const el = root.querySelector<HTMLElement>(`[data-step="${idx}"]`);
    if (el) {
      el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'center' });
    }
  };

  // Progressive assembly visibility & position by paragraph progress
  const railTopIn = activeStep >= 2;
  const railMidIn = activeStep >= 3;
  const railBotIn = activeStep >= 4;
  const braceIn = activeStep >= 4;
  const wireIn = activeStep >= 4;
  const bentNailIn = activeStep >= 2 && activeStep < 4;
  const sheepWatching = activeStep >= 3;

  return (
    <div className="w20261224-02">
      {/* Panoramic Altai Snowfield Hero */}
      <header className="w02-hero">
        <div className="w02-wind-layer" aria-hidden="true">
          {snowStreaks.map((s) => (
            <span
              key={s.id}
              className="w02-snow-streak"
              style={{
                top: s.top,
                width: s.width,
                animationDuration: s.duration,
                animationDelay: s.delay,
              }}
            />
          ))}
        </div>

        <div className="w02-hero-wrap">
          <div className="w02-masthead">
            <div>
              <div className="w02-kicker">
                {article.issueNumber} · 2026.12.24 · {article.genre}
              </div>
              <h1 className="w02-title">{article.title}</h1>
              <p className="w02-subtitle">{article.subtitle}</p>
            </div>

            <div className="w02-meta-box">
              <strong>仿 {article.inspiredAuthor}</strong>
              <div>{article.inspiredWork}</div>
              <div className="tabular-nums">{article.wordCount} 字 · 冬牧场午后</div>
            </div>
          </div>

          <figure className="w02-panoramic-fig">
            <div className="w02-panoramic-frame">
              <img
                src={resolveAssetPath(article.image)}
                alt={article.imageCaption || article.title}
                className="w02-panoramic-img"
              />
            </div>
            <figcaption className="w02-panoramic-cap">
              <span>{article.imageCaption}</span>
              <span>北疆冬窝子 · 落叶松木与粗麻绳</span>
            </figcaption>
          </figure>
        </div>
      </header>

      {/* Main Workspace: Sticky Progressive Wooden Gate Assembly + 6 Prose Blocks */}
      <section className="w02-workspace" aria-label="修补羊圈门图示与正文">
        <aside className="w02-gate-panel" aria-label="随段落一根根钉上的羊圈门">
          <div className="w02-gate-head">
            <span className="w02-gate-title">羊圈木栅栏门 · 施工实况</span>
            <span className="w02-gate-tilt">{stepMeta.tiltText}</span>
          </div>

          <div className="w02-gate-canvas">
            <svg
              className="w02-gate-svg"
              viewBox="0 0 300 176"
              role="img"
              aria-label={`羊圈门修补进度：${stepMeta.label}`}
            >
              {/* Snow drift ground */}
              <path
                d="M 0 144 Q 75 136 150 144 T 300 140 L 300 176 L 0 176 Z"
                fill="#ffffff"
                stroke="#cfe0ee"
                strokeWidth="1"
              />

              {/* Left & Right fixed snow-buried fence posts */}
              <rect x="26" y="42" width="16" height="106" rx="2" fill="#6b4b31" stroke="#4a3320" strokeWidth="1.2" />
              <rect x="250" y="34" width="18" height="114" rx="2" fill="#6b4b31" stroke="#4a3320" strokeWidth="1.2" />

              {/* Gate assembly tilting from left-sinking to slightly right-tilted */}
              <g
                className="w02-gate-assembly"
                style={{
                  transform: `rotate(${reducedMotion ? 0 : stepMeta.tiltDeg}deg)`,
                }}
              >
                {/* Gate side stiles */}
                <rect x="48" y="48" width="12" height="94" rx="2" fill="#8b6443" stroke="#533924" strokeWidth="1.2" />
                <rect x="230" y="46" width="12" height="96" rx="2" fill="#8b6443" stroke="#533924" strokeWidth="1.2" />

                {/* Plank 1 (Top Rail) */}
                <g
                  className="w02-plank"
                  style={{
                    transform: railTopIn ? 'translate(0px, 0px)' : 'translate(-14px, 34px) rotate(-14deg)',
                    opacity: railTopIn ? 1 : 0.45,
                  }}
                >
                  <rect x="44" y="58" width="202" height="11" rx="2" fill="#9c734d" stroke="#5a3f28" strokeWidth="1.2" />
                </g>

                {/* Plank 2 (Middle Rail) */}
                <g
                  className="w02-plank"
                  style={{
                    transform: railMidIn ? 'translate(0px, 0px)' : 'translate(18px, 32px) rotate(11deg)',
                    opacity: railMidIn ? 1 : 0.35,
                  }}
                >
                  <rect x="44" y="88" width="202" height="11" rx="2" fill="#916844" stroke="#5a3f28" strokeWidth="1.2" />
                </g>

                {/* Plank 3 (Bottom Rail) */}
                <g
                  className="w02-plank"
                  style={{
                    transform: railBotIn ? 'translate(0px, 0px)' : 'translate(-8px, 24px) rotate(-6deg)',
                    opacity: railBotIn ? 1 : 0.3,
                  }}
                >
                  <rect x="44" y="118" width="202" height="11" rx="2" fill="#855e3c" stroke="#5a3f28" strokeWidth="1.2" />
                </g>

                {/* Diagonal Cross-Brace */}
                <g
                  className="w02-plank"
                  style={{
                    transform: braceIn ? 'translate(0px, 0px)' : 'translate(0px, -18px)',
                    opacity: braceIn ? 1 : 0,
                  }}
                >
                  <line x1="56" y1="126" x2="232" y2="62" stroke="#7c5636" strokeWidth="9" strokeLinecap="round" />
                  <line x1="56" y1="126" x2="232" y2="62" stroke="#a67e58" strokeWidth="2" strokeLinecap="round" />
                </g>

                {/* Bent 90-degree iron nail on step 2-3 */}
                {bentNailIn && (
                  <path
                    d="M 142 57 L 142 48 L 154 48"
                    fill="none"
                    stroke="#4c5560"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                )}

                {/* Rusty iron wire & hemp dead-knot lashing on steps 4-5 */}
                {wireIn && (
                  <g stroke="#9a4a2c" strokeWidth="2" fill="none">
                    <path d="M 46 54 Q 56 64 46 72 M 52 54 Q 62 64 52 72" />
                    <path d="M 232 54 Q 246 62 232 72 M 238 52 Q 254 62 238 74" />
                    <path d="M 244 62 Q 260 58 268 68 Q 256 76 244 70" stroke="#c49b54" strokeWidth="2.8" />
                  </g>
                )}
              </g>

              {/* Two deadpan watching sheep silhouettes on steps 3-5 */}
              {sheepWatching && (
                <g opacity={activeStep === 5 ? 0.55 : 0.92}>
                  <ellipse cx="274" cy="136" rx="14" ry="9" fill="#f7f4ec" stroke="#8f8778" strokeWidth="1.2" />
                  <circle cx="264" cy="131" r="5" fill="#e9e2d2" stroke="#8f8778" strokeWidth="1" />
                  <circle cx="262.5" cy="130" r="1" fill="#2c2924" />
                </g>
              )}
            </svg>
          </div>

          <nav className="w02-step-list" aria-label="跳转修补段落">
            {REPAIR_STEPS.map((s, idx) => (
              <button
                key={s.code}
                type="button"
                className={[
                  'w02-step-btn',
                  idx < activeStep ? 'is-done' : '',
                  idx === activeStep ? 'is-active' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
                aria-label={`跳至第 ${idx + 1} 段：${s.label}`}
                aria-current={idx === activeStep ? 'step' : undefined}
                onClick={() => jumpToStep(idx)}
              >
                <span className="tabular-nums">{s.code}</span>
                <span>{s.label}</span>
              </button>
            ))}
          </nav>

          <p className="w02-gate-caption">{stepMeta.caption}</p>
        </aside>

        <article ref={stepsRef} className="w02-article">
          {article.blocks.map((block, idx) => {
            const meta = REPAIR_STEPS[idx] || REPAIR_STEPS[REPAIR_STEPS.length - 1];
            return (
              <Reveal key={`s-${idx}`} variant="w02-cue" threshold={0.05}>
                <div data-step={idx} className="w02-para-card">
                  <div className="w02-para-head">
                    <span className="w02-para-num">{meta.code}</span>
                    <span>{meta.label}</span>
                  </div>
                  <div
                    className={`w02-prose book-prose ${readerSizeClass(fontSize)} ${idx === 0 ? 'w02-lead' : ''}`}
                  >
                    <p>{block.text}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}

          <div className="w02-dugout-end">
            <span>地窝子里的牛粪炉快烧透了，茶壶正冒着白汽。</span>
            <span>仿 {article.inspiredAuthor}《冬牧场》</span>
          </div>
        </article>
      </section>
    </div>
  );
}

SheepfoldGateWorld.editionMeta = {
  articleId: '20261224-02',
  editionBadge: '',
  editionTitle: '北疆风雪与逐条钉合羊圈门版',
  fullBleed: true,
  surfaceTone: 'light',
};

export default SheepfoldGateWorld;
