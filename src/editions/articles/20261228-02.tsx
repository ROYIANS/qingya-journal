import { useCallback, useState } from 'react';
import {
  Reveal,
  readerSizeClass,
  useActiveStep,
  useMounted,
  useReducedMotion,
} from '../kit';
import type { ExperimentalEditionProps } from '../types';
import { resolveAssetPath } from '../../utils/text';
import './20261228-02.css';

interface SlipMeta {
  num: string;
  title: string;
  sub: string;
  seasonNote: string;
  tiltDeg: number;
  motif: 'cabbage' | 'bamboo' | 'persimmon' | 'stove' | 'mustard' | 'kettle' | 'egg';
}

const SEVEN_SLIPS: SlipMeta[] = [
  { num: '壹', title: '冬储大白菜', sub: '菜市口 · 霜打青白帮', seasonNote: '砂锅五花肉滚白汤', tiltDeg: -1.1, motif: 'cabbage' },
  { num: '贰', title: '浙南鲜冬笋', sub: '毛竹冻泥 · 象牙玉肉', seasonNote: '不放酱油，三钱黄酒', tiltDeg: 0.9, motif: 'bamboo' },
  { num: '叁', title: '凉水拔冻柿', sub: '玻璃冰壳 · 蜜汁冰沙', seasonNote: '井水浸半个钟头', tiltDeg: -0.8, motif: 'persimmon' },
  { num: '肆', title: '黑铁炉焦馒头', sub: '老马修车铺 · 麦香青烟', seasonNote: '冷透了，开春麦苗才旺', tiltDeg: 1.0, motif: 'stove' },
  { num: '伍', title: '大缸雪里蕻', sub: '粗海盐 · 青石压冬底', seasonNote: '切末爆冬笋肉丝', tiltDeg: -0.9, motif: 'mustard' },
  { num: '陆', title: '橄榄炭紫砂壶', sub: '小泥炉 · 窗花小圆镜', seasonNote: '麻雀缩脖等落雪', tiltDeg: 0.8, motif: 'kettle' },
  { num: '柒', title: '高邮双黄鸭蛋', sub: '筷头一扎 · 吱冒红油', seasonNote: '一钵热汤，一味清欢', tiltDeg: -0.6, motif: 'egg' },
];

function FoodWoodblockSvg({ motif }: { motif: SlipMeta['motif'] }) {
  return (
    <svg viewBox="0 0 72 56" className="w20261228-02-motif-svg" fill="none" aria-hidden="true">
      {motif === 'cabbage' && (
        <g stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
          <path d="M22 46 C14 34, 16 14, 36 10 C56 14, 58 34, 50 46 Z" />
          <path d="M36 10 L36 46 M26 22 Q36 28 46 22 M23 33 Q36 39 49 33" opacity="0.7" />
        </g>
      )}
      {motif === 'bamboo' && (
        <g stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
          <path d="M18 46 C22 30, 32 16, 46 10 C48 24, 44 38, 34 48 Z" />
          <path d="M22 36 Q34 34 42 28 M26 27 Q36 25 44 20" opacity="0.7" />
        </g>
      )}
      {motif === 'persimmon' && (
        <g stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
          <ellipse cx="36" cy="31" rx="18" ry="15" />
          <path d="M29 17 L36 13 L43 17 M36 13 L36 9" />
          <path d="M22 31 C26 37, 46 37, 50 31" opacity="0.45" strokeDasharray="2 3" />
        </g>
      )}
      {motif === 'stove' && (
        <g stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
          <rect x="20" y="22" width="32" height="24" rx="3" />
          <path d="M16 22 L56 22" />
          <path d="M27 16 Q30 11 33 16 M39 16 Q42 11 45 16" stroke="#C95D28" />
          <circle cx="36" cy="34" r="4.5" stroke="#B93D22" />
        </g>
      )}
      {motif === 'mustard' && (
        <g stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
          <path d="M22 18 L50 18 L46 46 L26 46 Z" />
          <ellipse cx="36" cy="18" rx="14" ry="4" />
          <path d="M30 10 C32 14, 40 14, 42 10" stroke="#53715D" />
        </g>
      )}
      {motif === 'kettle' && (
        <g stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
          <ellipse cx="36" cy="34" rx="15" ry="11" />
          <path d="M51 31 Q59 26 57 34 Q55 40 50 38" />
          <path d="M21 32 L13 24" />
          <path d="M29 22 Q36 18 43 22" />
          <path d="M13 18 Q11 12 15 8" opacity="0.65" />
        </g>
      )}
      {motif === 'egg' && (
        <g stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
          <ellipse cx="36" cy="30" rx="19" ry="14" />
          <circle cx="30" cy="30" r="5" fill="rgba(201, 93, 40, 0.35)" stroke="#B93D22" />
          <circle cx="42" cy="30" r="5" fill="rgba(201, 93, 40, 0.35)" stroke="#B93D22" />
        </g>
      )}
    </svg>
  );
}

function SevenWinterSlipsWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass = readerSizeClass(fontSize);
  const mounted = useMounted();
  const reducedMotion = useReducedMotion();
  const [tableRef, activeSlip] = useActiveStep<HTMLDivElement>();
  const [stokedCount, setStokedCount] = useState(0);

  const handleStokeCharcoal = useCallback(() => {
    setStokedCount((c) => c + 1);
  }, []);

  const isStoked = stokedCount % 2 === 1;

  return (
    <div className="w20261228-02">
      {/* HERO: Scholar's Winter Kitchen Table Spread */}
      <header className="w20261228-02-hero">
        <div className="w20261228-02-hero-grid">
          <div className="w20261228-02-hero-copy">
            <div className="w20261228-02-seal-row">
              <span className="w20261228-02-red-seal">岁暮食单 · 七笺</span>
              <span className="w20261228-02-genre">
                {article.category} · {article.genre}
              </span>
            </div>

            <h1 className="w20261228-02-title">{article.title}</h1>
            <p className="w20261228-02-subtitle">{article.subtitle}</p>

            <div className="w20261228-02-brush-rule" aria-hidden="true" />

            <p className="w20261228-02-excerpt">{article.excerpt}</p>

            <div className="w20261228-02-byline">
              <span>仿 {article.inspiredAuthor}</span>
              <span>·</span>
              <span>{article.inspiredWork}</span>
              <span>·</span>
              <span className="tabular-nums">{article.wordCount} 字</span>
            </div>
          </div>

          <figure className="w20261228-02-plate">
            <div className="w20261228-02-plate-mat">
              <img
                src={resolveAssetPath(article.image)}
                alt={article.imageCaption || article.title}
                className="w20261228-02-hero-img"
              />
            </div>
            {article.imageCaption && (
              <figcaption className="w20261228-02-figcaption">{article.imageCaption}</figcaption>
            )}
          </figure>
        </div>
      </header>

      {/* TABLETOP SPREAD: SEVEN UNFOLDING MENU SLIPS + BREATHING CHARCOAL BRAZIER */}
      <section className="w20261228-02-tabletop" aria-label="岁暮七张食单笺纸">
        <div className="w20261228-02-table-grid">
          {/* Desktop Sticky Charcoal Brazier & Seven-Slip Index */}
          <aside className="w20261228-02-brazier-rail">
            <div className="w20261228-02-brazier-sticky">
              {/* Breathing Olive-Charcoal Brazier Button */}
              <button
                type="button"
                className={`w20261228-02-brazier-btn ${isStoked ? 'is-stoked' : ''}`}
                onClick={handleStokeCharcoal}
                aria-pressed={isStoked}
                aria-label="轻拨小泥炉里的橄榄炭火"
              >
                <div className="w20261228-02-brazier-glow" aria-hidden="true">
                  <svg viewBox="0 0 112 112" className="w20261228-02-brazier-svg">
                    <circle cx="56" cy="56" r="46" fill="#2A201B" stroke="#8C6D4F" strokeWidth="2.5" />
                    <circle cx="56" cy="56" r="36" fill="#3A1C13" stroke="#A6825F" strokeWidth="1" strokeDasharray="3 3" />
                    {/* Glowing olive charcoal pieces */}
                    <ellipse cx="44" cy="52" rx="11" ry="7" fill="#D94B26" className="w20261228-02-coal c1" />
                    <ellipse cx="64" cy="48" rx="10" ry="6.5" fill="#EA6A32" className="w20261228-02-coal c2" />
                    <ellipse cx="56" cy="64" rx="12" ry="7" fill="#C93F1E" className="w20261228-02-coal c3" />
                    <circle cx="56" cy="56" r="18" fill="none" stroke="rgba(245, 198, 128, 0.35)" strokeWidth="1" />
                  </svg>
                </div>
                <span className="w20261228-02-brazier-label">
                  {stokedCount > 0 ? '炭火微爆 · 橄榄炭正旺' : '小泥炉 · 拨一拨橄榄炭'}
                </span>
              </button>

              {/* Seven-Slip Table Menu Progress */}
              <ol className="w20261228-02-slip-index" aria-label="食单七笺目录">
                {SEVEN_SLIPS.map((sl, i) => {
                  const isCurrent = mounted && activeSlip === i;
                  return (
                    <li key={sl.num} className={isCurrent ? 'is-current' : undefined}>
                      <span className="w20261228-02-idx-num">{sl.num}</span>
                      <span>{sl.title}</span>
                    </li>
                  );
                })}
              </ol>
            </div>
          </aside>

          {/* Seven Ruled Menu Letter-Slips Unfolding Down the Wooden Table */}
          <div className="w20261228-02-slips-column" ref={tableRef}>
            {/* Mobile Compact Brazier Toggle */}
            <div className="w20261228-02-mobile-brazier">
              <button
                type="button"
                className={`w20261228-02-mobile-coal-btn ${isStoked ? 'is-stoked' : ''}`}
                onClick={handleStokeCharcoal}
                aria-pressed={isStoked}
                aria-label="轻拨小泥炉里的橄榄炭火"
              >
                <span className="w20261228-02-coal-dot" aria-hidden="true" />
                <span>{stokedCount > 0 ? '橄榄炭打了个小小的爆花 · 炉火正红' : '书房小泥炉 · 点按拨一拨炭火'}</span>
              </button>
            </div>

            {article.blocks.map((block, idx) => {
              const slip = SEVEN_SLIPS[idx] ?? {
                num: String(idx + 1),
                title: '岁暮清供',
                sub: '冬月二十',
                seasonNote: '人间烟火',
                tiltDeg: 0,
                motif: 'kettle' as const,
              };
              const isCurrent = mounted && activeSlip === idx;
              const transformStyle =
                mounted && !reducedMotion
                  ? { transform: isCurrent ? 'rotate(0deg) translateY(0)' : `rotate(${slip.tiltDeg}deg)` }
                  : undefined;

              return (
                <div key={`slip-${idx}`} data-step={idx} className="w20261228-02-slip-slot">
                  <Reveal
                    as="article"
                    variant="w20261228-02-reveal"
                    threshold={0.01}
                    className={`w20261228-02-slip-paper ${isCurrent ? 'is-active' : ''}`}
                    style={transformStyle}
                  >
                    {/* Traditional Vermilion-Ruled Slip Header (朱丝栏笺头) */}
                    <div className="w20261228-02-slip-head">
                      <div className="w20261228-02-slip-meta">
                        <span className="w20261228-02-slip-stamp">{slip.num}</span>
                        <div>
                          <h2 className="w20261228-02-slip-title">{slip.title}</h2>
                          <span className="w20261228-02-slip-sub">{slip.sub}</span>
                        </div>
                      </div>
                      <FoodWoodblockSvg motif={slip.motif} />
                    </div>

                    {/* Ruled Paper Body */}
                    <div className={`w20261228-02-prose book-prose ${sizeClass}`}>
                      <p className={idx === 0 ? 'w20261228-02-dropcap' : undefined}>{block.text}</p>
                    </div>

                    <div className="w20261228-02-slip-foot">
                      <span>{slip.seasonNote}</span>
                      <span>丙午冬月二十</span>
                    </div>
                  </Reveal>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {article.footnotes && article.footnotes.length > 0 && (
        <section className="w20261228-02-footnotes" aria-label="注释">
          <div className="w20261228-02-footnotes-inner">
            {article.footnotes.map((fn, idx) => (
              <p key={`fn-${idx}`}>{fn}</p>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

SevenWinterSlipsWorld.editionMeta = {
  articleId: '20261228-02',
  editionBadge: '',
  editionTitle: '岁暮七日食单笺纸与炭火炉',
  fullBleed: true,
  surfaceTone: 'light' as const,
};

export default SevenWinterSlipsWorld;
