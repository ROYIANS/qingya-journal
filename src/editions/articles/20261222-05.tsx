import { useState } from 'react';
import { resolveAssetPath } from '../../utils/text';
import {
  readerSizeClass,
  useActiveStep,
  useMounted,
  usePointer,
  useReducedMotion,
} from '../kit';
import type { ContentBlock } from '../../types/journal';
import type { ExperimentalEditionProps } from '../types';
import './20261222-05.css';

interface WitnessMeta {
  shortName: string;
  time: string;
  lightName: string;
  lightType: 'torch' | 'candle' | 'lighter' | 'phone';
  lightColor: string;
  corridorClaim: string;
  watchClaim: string;
  detailClaim: string;
}

const WITNESS_META: WitnessMeta[] = [
  {
    shortName: '老郑',
    time: '21:16',
    lightName: '强光手电',
    lightType: 'torch',
    lightColor: '#C6DCF2',
    corridorClaim: '701、702 门皆紧闭',
    watchClaim: '已碎于转角水泥地',
    detailClaim: '闻到极淡烟味',
  },
  {
    shortName: '顾某',
    time: '21:04 / 21:26',
    lightName: '火柴与蜡烛',
    lightType: 'candle',
    lightColor: '#E6A84C',
    corridorClaim: '黑影冲上楼撞肩闪往 701',
    watchClaim: '被撞滑出马甲口袋摔碎',
    detailClaim: '点亮蜡烛再开门已来电',
  },
  {
    shortName: '周某',
    time: '21:04',
    lightName: '打火机火苗',
    lightType: 'lighter',
    lightColor: '#E47F3D',
    corridorClaim: '无上楼者，仅顾某蹲煤气表箱旁',
    watchClaim: '顾某受惊猛起手抖摔落',
    detailClaim: '顾某拿手机亮光找东西',
  },
  {
    shortName: '小胡',
    time: '21:13',
    lightName: '手机电筒',
    lightType: 'phone',
    lightColor: '#7EB8E8',
    corridorClaim: '走廊无人，702 门缝透蜡烛黄光',
    watchClaim: '脚尖踢到已裂铜表磕护栏',
    detailClaim: '表链旁蓝色纸条下楼时不见',
  },
];

interface TestimonyPair {
  sectionText: string;
  bodyText: string;
  meta: WitnessMeta;
}

function groupTestimonies(blocks: ContentBlock[]): TestimonyPair[] {
  const pairs: TestimonyPair[] = [];
  let idx = 0;
  for (let i = 0; i < blocks.length; i++) {
    const b = blocks[i];
    if (b.type === 'section') {
      const next = blocks[i + 1];
      pairs.push({
        sectionText: b.text,
        bodyText: next ? next.text : '',
        meta: WITNESS_META[idx] ?? WITNESS_META[0],
      });
      idx += 1;
      if (next && next.type !== 'section') i += 1;
    }
  }
  return pairs;
}

function BlackoutTestimonyWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass = readerSizeClass(fontSize);
  const mounted = useMounted();
  const reducedMotion = useReducedMotion();
  const [plateRef, platePointer] = usePointer<HTMLDivElement>();
  const [chambersRef, activeStep] = useActiveStep<HTMLDivElement>();
  const [pinnedWitness, setPinnedWitness] = useState<number | null>(null);

  const pairs = groupTestimonies(article.blocks);
  const currentIdx = pinnedWitness !== null ? pinnedWitness : Math.min(pairs.length - 1, activeStep);
  const currentMeta = pairs[currentIdx]?.meta ?? WITNESS_META[0];

  const beamX = reducedMotion || !platePointer.active ? 34 : Math.round(platePointer.x * 100);
  const beamY = reducedMotion || !platePointer.active ? 76 : Math.round(platePointer.y * 100);

  return (
    <div className="w20261222-05">
      {/* ── 永安里三号楼停电黑页扉页 ── */}
      <header className="w20261222-05-hero">
        <div className="w20261222-05-hero-grid">
          <div>
            <div className="w20261222-05-case-tag">
              <span className="w20261222-05-case-pill">停电 22 分钟</span>
              <span>{article.genre}</span>
              <span>·</span>
              <span>仿 {article.inspiredAuthor}</span>
            </div>

            <h1 className="w20261222-05-title">{article.title}</h1>
            <p className="w20261222-05-subtitle">{article.subtitle}</p>

            <div className="w20261222-05-incident tabular-nums">
              <span>21:04 跳闸 — 21:26 复电</span>
              <span>{article.inspiredWork}</span>
              <span>{article.wordCount} 字 · 四份陈述</span>
            </div>
          </div>

          <figure className="w20261222-05-plate">
            <div ref={plateRef} className="w20261222-05-plate-stage">
              <img
                src={resolveAssetPath(article.image)}
                alt={article.imageCaption || article.title}
                className="w20261222-05-plate-img"
              />
              {mounted && !reducedMotion && (
                <div
                  className="w20261222-05-plate-beam"
                  style={{
                    background: `radial-gradient(circle 180px at ${beamX}% ${beamY}%, rgba(230, 168, 76, 0.24), transparent 70%)`,
                  }}
                  aria-hidden="true"
                />
              )}
            </div>
            <figcaption className="w20261222-05-plate-cap">
              <span>{article.imageCaption}</span>
              <span>永安里三号楼 · 七楼楼梯转角</span>
            </figcaption>
          </figure>
        </div>
      </header>

      {/* ── 左侧七楼转角光源对照板 × 右侧四份烛光/手电笔录 ── */}
      <div className="w20261222-05-dossier">
        <aside className="w20261222-05-board" aria-label="七楼停电夜现场光源与证词对照">
          <div className="w20261222-05-board-head">
            <span>七楼转角光源</span>
            <span className="tabular-nums">
              {currentMeta.shortName} · {currentMeta.time}
            </span>
          </div>

          <svg
            className="w20261222-05-floorplan-svg"
            viewBox="0 0 300 185"
            role="img"
            aria-label={`永安里三号楼七楼转角示意图：当前光源为${currentMeta.shortName}的${currentMeta.lightName}`}
          >
            <defs>
              <radialGradient id="w20261222-05-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor={currentMeta.lightColor} stopOpacity="0.48" />
                <stop offset="100%" stopColor="#0B0D10" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Doors 701 & 702 */}
            <rect x="16" y="16" width="84" height="44" fill="#171A20" stroke="#4D5460" strokeWidth="1" />
            <text x="58" y="42" textAnchor="middle" fill="#B8B3A8" fontSize="10.5">
              701 室（周某）
            </text>

            <rect x="200" y="16" width="84" height="44" fill="#171A20" stroke="#4D5460" strokeWidth="1" />
            <text x="242" y="42" textAnchor="middle" fill="#B8B3A8" fontSize="10.5">
              702 室（顾某）
            </text>

            {/* Gas meter box near 701 */}
            <rect x="108" y="20" width="32" height="14" fill="#232832" stroke="#758090" strokeWidth="0.9" />
            <text x="124" y="46" textAnchor="middle" fill="#848179" fontSize="8">
              煤气表箱
            </text>

            {/* Stairwell landing & steps */}
            <rect x="16" y="76" width="268" height="92" fill="#111419" stroke="#3A404B" strokeWidth="1" />
            {[92, 108, 124, 140, 156].map((sy) => (
              <line key={sy} x1="18" y1={sy} x2="96" y2={sy} stroke="#2A303A" strokeWidth="1" />
            ))}
            <text x="56" y="116" textAnchor="middle" fill="#6F7682" fontSize="8.5">
              楼梯台阶
            </text>

            {/* Witness-specific light cone */}
            {currentMeta.lightType === 'torch' && (
              <polygon points="56,162 152,88 228,150" fill="url(#w20261222-05-glow)" />
            )}
            {currentMeta.lightType === 'candle' && (
              <>
                <line x1="208" y1="60" x2="274" y2="60" stroke="#E6A84C" strokeWidth="2.5" />
                <circle cx="240" cy="86" r="54" fill="url(#w20261222-05-glow)" />
              </>
            )}
            {currentMeta.lightType === 'lighter' && (
              <circle cx="96" cy="78" r="56" fill="url(#w20261222-05-glow)" />
            )}
            {currentMeta.lightType === 'phone' && (
              <>
                <polygon points="52,164 134,82 222,138" fill="url(#w20261222-05-glow)" />
                {/* 702 door crack yellow candlelight seen by Xiao Hu at 21:13 */}
                <line x1="208" y1="60" x2="274" y2="60" stroke="#E6A84C" strokeWidth="2" opacity="0.85" />
                {/* Half-folded blue paper slip */}
                <rect x="192" y="128" width="12" height="8" rx="1" fill="#6292C4" stroke="#B6D4F2" strokeWidth="0.8" />
              </>
            )}

            {/* Shattered brass pocket watch at landing corner */}
            <circle cx="176" cy="126" r="7.5" fill="#2A2317" stroke="#C99D4E" strokeWidth="1.4" />
            <path d="M172 123 L179 129 M179 122 L173 129" stroke="#E8C984" strokeWidth="0.8" />
            <text x="176" y="148" textAnchor="middle" fill="#D5B26E" fontSize="8.5">
              碎裂黄铜怀表
            </text>
          </svg>

          <div className="w20261222-05-clues">
            <div className="w20261222-05-clues-row">
              <span className="w20261222-05-clues-key">光源</span>
              <span>{currentMeta.lightName}</span>
            </div>
            <div className="w20261222-05-clues-row">
              <span className="w20261222-05-clues-key">走廊所见</span>
              <span>{currentMeta.corridorClaim}</span>
            </div>
            <div className="w20261222-05-clues-row">
              <span className="w20261222-05-clues-key">怀表经过</span>
              <span>{currentMeta.watchClaim}</span>
            </div>
            <div className="w20261222-05-clues-row">
              <span className="w20261222-05-clues-key">异处细节</span>
              <span>{currentMeta.detailClaim}</span>
            </div>
          </div>

          <nav className="w20261222-05-witness-nav" aria-label="切换照亮四份证词">
            {pairs.map((pair, idx) => (
              <a
                key={`nav-${idx}`}
                href={`#w20261222-05-w-${idx}`}
                className={`w20261222-05-nav-link ${currentIdx === idx ? 'is-active' : ''}`}
                aria-label={`照亮并跳转至${pair.sectionText}`}
                onClick={() => setPinnedWitness(idx)}
              >
                <span>
                  {idx + 1}. {pair.meta.shortName} · {pair.meta.lightName}
                </span>
                <span className="w20261222-05-nav-time tabular-nums">{pair.meta.time}</span>
              </a>
            ))}
          </nav>
        </aside>

        {/* Four Sequential Witness Chambers */}
        <article ref={chambersRef} className="w20261222-05-chambers" aria-label="四份证词笔录全文">
          {pairs.map((pair, idx) => {
            const isLit = currentIdx === idx;
            const litClass = isLit ? `is-lit-${pair.meta.lightType}` : 'is-dimmed';
            return (
              <section
                key={`w-${idx}`}
                id={`w20261222-05-w-${idx}`}
                data-step={idx}
                className={`w20261222-05-chamber ${litClass}`}
                onMouseEnter={() => setPinnedWitness(null)}
              >
                <div className="w20261222-05-chamber-head">
                  <h2 className="w20261222-05-chamber-title">{pair.sectionText}</h2>
                  <span className="w20261222-05-light-badge">
                    <span
                      className="w20261222-05-flame-dot"
                      style={{
                        backgroundColor: pair.meta.lightColor,
                        boxShadow: isLit ? `0 0 10px ${pair.meta.lightColor}` : 'none',
                      }}
                      aria-hidden="true"
                    />
                    <span className="tabular-nums">
                      {pair.meta.time} · {pair.meta.lightName}
                    </span>
                  </span>
                </div>

                <div className={`w20261222-05-chamber-prose book-prose ${sizeClass}`}>
                  <p>{pair.bodyText}</p>
                </div>

                <div className="w20261222-05-chamber-foot">
                  <span>陈述录号 · NO.0{idx + 1}</span>
                  <span>{pair.meta.detailClaim}</span>
                </div>
              </section>
            );
          })}
        </article>
      </div>
    </div>
  );
}

BlackoutTestimonyWorld.editionMeta = {
  articleId: '20261222-05',
  editionBadge: '',
  editionTitle: '停电夜四光源笔录版',
  fullBleed: true,
  surfaceTone: 'dark',
};

export default BlackoutTestimonyWorld;
