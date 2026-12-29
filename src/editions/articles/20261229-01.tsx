import { useCallback, useMemo, useState } from 'react';
import type { CSSProperties, PointerEvent } from 'react';
import { Reveal, readerSizeClass, seeded, useMounted, useReducedMotion, useSpanProgress } from '../kit';
import type { ExperimentalEditionProps } from '../types';
import { resolveAssetPath } from '../../utils/text';
import './20261229-01.css';

interface SparkSpec {
  id: string;
  dx: number;
  dy: number;
  len: number;
  angle: number;
  delay: number;
  color: string;
}

interface ShavingSpec {
  id: number;
  threshold: number;
  xPct: number;
  rotate: number;
  scale: number;
  tone: string;
}

function buildShavings(): ShavingSpec[] {
  const rnd = seeded(2026122901);
  const tones = ['#DFB15B', '#C99542', '#E8C57A', '#B88235', '#D6A34E'];
  return Array.from({ length: 14 }, (_, idx) => ({
    id: idx,
    threshold: 0.08 + (idx / 14) * 0.84,
    xPct: 6 + ((idx * 17 + Math.floor(rnd() * 11)) % 84),
    rotate: Math.round((rnd() - 0.5) * 90),
    scale: Number((0.76 + rnd() * 0.44).toFixed(2)),
    tone: tones[idx % tones.length],
  }));
}

function buildSparks(strikeCount: number): SparkSpec[] {
  if (strikeCount === 0) return [];
  const rnd = seeded(2026122901 + strikeCount * 97);
  const palette = ['#FFF3C4', '#FFBA52', '#F27D2C', '#FFD97D', '#E85D22'];
  return Array.from({ length: 18 }, (_, i) => {
    const spread = -155 + (i / 17) * 130 + (rnd() - 0.5) * 18;
    const rad = (spread * Math.PI) / 180;
    const dist = 62 + rnd() * 115;
    return {
      id: `${strikeCount}-${i}`,
      dx: Math.round(Math.cos(rad) * dist),
      dy: Math.round(Math.sin(rad) * dist - 14),
      len: Math.round(10 + rnd() * 18),
      angle: Math.round(spread),
      delay: Number((rnd() * 0.07).toFixed(3)),
      color: palette[i % palette.length],
    };
  });
}

function ShavingCurlSvg({ tone }: { tone: string }) {
  return (
    <svg viewBox="0 0 64 36" fill="none" aria-hidden="true">
      <path
        d="M4 28 C14 26, 20 8, 34 8 C46 8, 52 17, 47 25 C43 31, 32 30, 31 22 C30 16, 37 14, 41 18"
        stroke={tone}
        strokeWidth="3.2"
        strokeLinecap="round"
        opacity="0.92"
      />
      <path
        d="M8 29 C19 27, 24 12, 35 11 C44 11, 48 18, 44 23"
        stroke="#F6DDA2"
        strokeWidth="1.1"
        strokeLinecap="round"
        opacity="0.65"
      />
    </svg>
  );
}

function WoodcraftAndAnvilWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass = readerSizeClass(fontSize);
  const mounted = useMounted();
  const reducedMotion = useReducedMotion();
  const [benchRef, benchProgress] = useSpanProgress<HTMLElement>();
  const [strikeCount, setStrikeCount] = useState(0);
  const [oilShine, setOilShine] = useState(0.5);

  const shavings = useMemo(() => buildShavings(), []);
  const sparks = useMemo(() => buildSparks(strikeCount), [strikeCount]);

  const effectiveBenchProgress = mounted && !reducedMotion ? benchProgress : 0.72;
  const visibleShavingCount = shavings.filter((s) => effectiveBenchProgress >= s.threshold).length;

  const handleStrikeAnvil = useCallback(() => {
    setStrikeCount((c) => c + 1);
  }, []);

  const handleStoneMove = useCallback((e: PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = (e.clientX - rect.left) / (rect.width || 1);
    setOilShine(Math.min(1, Math.max(0, ratio)));
  }, []);

  const b = article.blocks;
  const beforeCut = b.slice(0, 3);
  const cutBlock = b[3];
  const afterCut = b[4];
  const ironBlocks = b.slice(5, 7);
  const stoneBlock = b[7];
  const eveningBlocks = b.slice(8);

  return (
    <div className="w20261229-01">
      {/* HERO: Split Mortise-and-Tenon Workshop Plate */}
      <header className="w20261229-01-hero">
        <div className="w20261229-01-hero-grid">
          <figure className="w20261229-01-hero-plate">
            <div className="w20261229-01-tenon-frame">
              <img
                src={resolveAssetPath(article.image)}
                alt={article.imageCaption || article.title}
                className="w20261229-01-hero-img"
              />
              <span className="w20261229-01-plate-corner tl" aria-hidden="true" />
              <span className="w20261229-01-plate-corner br" aria-hidden="true" />
            </div>
            {article.imageCaption && (
              <figcaption className="w20261229-01-figcaption">{article.imageCaption}</figcaption>
            )}
          </figure>

          <div className="w20261229-01-hero-copy">
            <div className="w20261229-01-hero-meta-top">
              <span className="w20261229-01-seal">丙午 · 冬月廿一</span>
              <span className="w20261229-01-genre">
                {article.category} / {article.genre}
              </span>
            </div>

            <h1 className="w20261229-01-title">{article.title}</h1>
            <p className="w20261229-01-subtitle">{article.subtitle}</p>

            <div className="w20261229-01-bevel-rule" aria-hidden="true">
              <span className="w20261229-01-bevel-edge" />
              <span className="w20261229-01-bevel-deg">30° 锰钢刃口</span>
            </div>

            <p className="w20261229-01-excerpt">{article.excerpt}</p>

            <div className="w20261229-01-byline">
              <span>仿 {article.inspiredAuthor}</span>
              <span className="w20261229-01-dot" aria-hidden="true" />
              <span>{article.inspiredWork}</span>
              <span className="w20261229-01-dot" aria-hidden="true" />
              <span className="tabular-nums">{article.wordCount} 字</span>
            </div>
          </div>
        </div>
      </header>

      {/* ACT I: WOODCRAFT BENCH & SCROLL-DRIVEN HAND PLANE */}
      <section className="w20261229-01-wood-act" ref={benchRef} aria-label="柏木案与平刨">
        <div className="w20261229-01-wood-layout">
          {/* Sticky Desktop Hand Plane Rail */}
          <aside className="w20261229-01-plane-rail" aria-hidden="true">
            <div className="w20261229-01-plane-sticky">
              <div className="w20261229-01-rail-label">
                <span>寸二分平刨</span>
                <span className="tabular-nums">{Math.round(effectiveBenchProgress * 100)}%</span>
              </div>

              <div className="w20261229-01-beam-track">
                {/* Raw weathered bark vs freshly planed golden cypress */}
                <div
                  className="w20261229-01-beam-planed"
                  style={{ height: `${effectiveBenchProgress * 100}%` }}
                />

                {/* Moving Jujube-Wood Hand Plane SVG */}
                <div
                  className="w20261229-01-plane-carriage"
                  style={{ top: `calc(${effectiveBenchProgress * 84}% + 4%)` }}
                >
                  <svg viewBox="0 0 88 124" className="w20261229-01-plane-svg">
                    {/* Curling fresh shaving rising out of mouth */}
                    <path
                      d="M44 54 C58 46, 76 32, 74 17 C72 6, 56 6, 54 16 C52 24, 62 28, 65 21"
                      fill="none"
                      stroke="#E5B964"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                    />
                    {/* Jujube wood body */}
                    <rect
                      x="24"
                      y="18"
                      width="36"
                      height="88"
                      rx="5"
                      fill="#5A331C"
                      stroke="#2B150A"
                      strokeWidth="2"
                    />
                    {/* Cross handles (刨耳) */}
                    <rect x="6" y="54" width="72" height="12" rx="4" fill="#6F3F22" stroke="#2B150A" strokeWidth="1.8" />
                    {/* Manganese steel blade at 30 deg */}
                    <polygon points="31,42 53,42 50,74 34,74" fill="#8FA3B2" stroke="#243039" strokeWidth="1.5" />
                    <line x1="33" y1="71" x2="51" y2="71" stroke="#E5F1FA" strokeWidth="2" />
                    {/* Wooden wedge */}
                    <polygon points="36,34 48,34 46,56 38,56" fill="#3B2010" />
                  </svg>
                </div>

                {/* Shaving curls peeling along the track */}
                {shavings.slice(0, 8).map((sh) => {
                  const active = effectiveBenchProgress >= sh.threshold;
                  return (
                    <span
                      key={sh.id}
                      className={`w20261229-01-track-curl ${active ? 'is-peeled' : ''}`}
                      style={{
                        top: `${sh.threshold * 86}%`,
                        transform: `translateX(${sh.id % 2 === 0 ? '14px' : '-10px'}) rotate(${sh.rotate}deg) scale(${sh.scale})`,
                      }}
                    >
                      <ShavingCurlSvg tone={sh.tone} />
                    </span>
                  );
                })}
              </div>

              <div className="w20261229-01-rail-foot">
                顺着纹理理
                <br />
                它就依了你
              </div>
            </div>
          </aside>

          {/* Woodcraft Prose Column */}
          <div className="w20261229-01-wood-body">
            <div className="w20261229-01-act-kicker">
              <span className="w20261229-01-act-num">壹</span>
              <span>老榆木案 · 柏木房梁与枣木平刨</span>
            </div>

            <article className={`w20261229-01-prose book-prose ${sizeClass}`}>
              {beforeCut.map((block, idx) => (
                <Reveal
                  as="p"
                  key={`w1-${idx}`}
                  variant="w20261229-01-reveal"
                  threshold={0.01}
                  className={idx === 0 ? 'w20261229-01-dropcap' : ''}
                >
                  {block.text}
                </Reveal>
              ))}
            </article>

            {/* Mobile horizontal plane progress bar */}
            <div className="w20261229-01-mobile-plane" aria-hidden="true">
              <div className="w20261229-01-mobile-beam">
                <div
                  className="w20261229-01-mobile-beam-cut"
                  style={{ width: `${effectiveBenchProgress * 100}%` }}
                />
              </div>
              <div className="w20261229-01-mobile-beam-meta">
                <span>柏木去灰见新肉</span>
                <span className="tabular-nums">刨花 {visibleShavingCount} 卷</span>
              </div>
            </div>

            {/* P3 Climax: ‘嗞——’ Razor Cut Across Woodgrain */}
            {cutBlock && (
              <Reveal variant="w20261229-01-reveal" threshold={0.01} className="w20261229-01-cut-slash">
                <div className="w20261229-01-cut-grain" aria-hidden="true" />
                <p className="w20261229-01-cut-sound">{cutBlock.text}</p>
                <span className="w20261229-01-cut-tag" aria-hidden="true">
                  薄如蝉翼 · 金黄泛绿的新肉
                </span>
              </Reveal>
            )}

            {afterCut && (
              <article className={`w20261229-01-prose book-prose ${sizeClass}`}>
                <Reveal as="p" variant="w20261229-01-reveal" threshold={0.01}>
                  {afterCut.text}
                </Reveal>
              </article>
            )}

            {/* Shaving Pile accumulating at base of workbench */}
            <div className="w20261229-01-shaving-floor" aria-hidden="true">
              <div className="w20261229-01-shaving-pile">
                {shavings.map((sh) => {
                  const fallen = effectiveBenchProgress >= sh.threshold;
                  return (
                    <span
                      key={`pile-${sh.id}`}
                      className={`w20261229-01-pile-curl ${fallen ? 'is-settled' : ''}`}
                      style={{
                        left: `${sh.xPct}%`,
                        bottom: `${(sh.id % 4) * 7}px`,
                        transform: `rotate(${sh.rotate}deg) scale(${sh.scale})`,
                      }}
                    >
                      <ShavingCurlSvg tone={sh.tone} />
                    </span>
                  );
                })}
              </div>
              <span className="w20261229-01-shaving-caption">
                灰砖地上 · 已卷出 {visibleShavingCount} 卷柏木刨花
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ACT II: FORGED IRON ANVIL & OILSTONE */}
      <section className="w20261229-01-iron-act" aria-label="清末宣纸裁刀与生铁铁砧">
        <div className="w20261229-01-iron-inner">
          <div className="w20261229-01-act-kicker is-iron">
            <span className="w20261229-01-act-num">贰</span>
            <span>生铁铁砧 · 清光绪双刃宣纸裁刀</span>
          </div>

          {/* Interactive Cast-Iron Anvil Strike Stage */}
          <div className="w20261229-01-anvil-stage">
            <div className="w20261229-01-anvil-visual">
              {/* Spark shower layer */}
              <div className="w20261229-01-spark-field" aria-hidden="true">
                {!reducedMotion &&
                  sparks.map((sp) => (
                    <span
                      key={sp.id}
                      className="w20261229-01-spark"
                      style={
                        {
                          '--dx': `${sp.dx}px`,
                          '--dy': `${sp.dy}px`,
                          '--len': `${sp.len}px`,
                          '--ang': `${sp.angle}deg`,
                          '--delay': `${sp.delay}s`,
                          backgroundColor: sp.color,
                        } as CSSProperties
                      }
                    />
                  ))}
                {strikeCount > 0 && (
                  <span key={`ring-${strikeCount}`} className="w20261229-01-ring-echo">
                    铮——
                  </span>
                )}
              </div>

              <button
                type="button"
                className={`w20261229-01-anvil-btn ${strikeCount > 0 ? 'has-struck' : ''}`}
                onClick={handleStrikeAnvil}
                aria-label="轻叩生铁铁砧，试清末宣纸裁刀火候并迸出火星"
              >
                <svg viewBox="0 0 280 128" className="w20261229-01-anvil-svg" aria-hidden="true">
                  {/* Double-edged Qing knife resting across anvil face */}
                  <g className="w20261229-01-knife-blade">
                    <path
                      d="M66 36 L218 28 L236 36 L218 44 L66 42 Z"
                      fill="#9EB0BE"
                      stroke="#2B353D"
                      strokeWidth="1.5"
                    />
                    <line x1="74" y1="36" x2="226" y2="36" stroke="#E4EEF5" strokeWidth="1.2" opacity="0.85" />
                    <rect x="34" y="33" width="34" height="10" rx="2" fill="#633D26" stroke="#24150C" strokeWidth="1.5" />
                  </g>
                  {/* Forged Iron Anvil Silhouette */}
                  <path
                    d="M28 54 L82 48 L224 48 L254 58 L224 66 L196 68 L186 96 L212 106 L212 114 L68 114 L68 106 L94 96 L86 68 L48 64 Z"
                    fill="#343B42"
                    stroke="#56626D"
                    strokeWidth="2"
                  />
                  <line x1="82" y1="53" x2="224" y2="53" stroke="#8596A6" strokeWidth="2.5" opacity="0.55" />
                </svg>
                <span className="w20261229-01-anvil-prompt">
                  {strikeCount === 0
                    ? '点按铁砧 · 试裁刀淬火之声'
                    : `铁鸣第 ${strikeCount} 响 · 白洋淀苇水淬火`}
                </span>
              </button>
            </div>

            <blockquote className="w20261229-01-iron-maxim">
              <p>人能哄得了人，哄不了铁，更哄不了木头。</p>
              <cite>宣纸六百捶 · 裁刀三千锤</cite>
            </blockquote>
          </div>

          <article className={`w20261229-01-prose is-iron book-prose ${sizeClass}`}>
            {ironBlocks.map((block, idx) => (
              <Reveal as="p" key={`ir-${idx}`} variant="w20261229-01-reveal" threshold={0.01}>
                {block.text}
              </Reveal>
            ))}
          </article>

          {/* Deep Cyan Oilstone Honing Block (P7) */}
          {stoneBlock && (
            <div
              className="w20261229-01-oilstone"
              onPointerMove={handleStoneMove}
              style={{ '--shine': `${Math.round(oilShine * 100)}%` } as CSSProperties}
            >
              <div className="w20261229-01-oilstone-head">
                <span>深青老油石 · 细金刚砂与井水</span>
                <span className="w20261229-01-oilstone-rhythm">沙 · 沙 · 沙</span>
              </div>
              <article className={`w20261229-01-prose is-stone book-prose ${sizeClass}`}>
                <Reveal as="p" variant="w20261229-01-reveal" threshold={0.01}>
                  {stoneBlock.text}
                </Reveal>
              </article>
            </div>
          )}
        </div>
      </section>

      {/* ACT III: COAL STOVE, LAOBAIGAN & STILL WATER WELL */}
      <section className="w20261229-01-hearth-act" aria-label="煤炉滚水与岁末清静">
        <div className="w20261229-01-hearth-inner">
          <div className="w20261229-01-ember-ring" aria-hidden="true">
            <span className="w20261229-01-ember-core" />
          </div>
          <div className="w20261229-01-act-kicker is-hearth">
            <span className="w20261229-01-act-num">叁</span>
            <span>小煤炉 · 通州老白干与油炸五香蚕豆</span>
          </div>

          <article className={`w20261229-01-prose is-hearth book-prose ${sizeClass}`}>
            {eveningBlocks.map((block, idx) => (
              <Reveal as="p" key={`ev-${idx}`} variant="w20261229-01-reveal" threshold={0.01}>
                {block.text}
              </Reveal>
            ))}
          </article>

          <div className="w20261229-01-colophon-seal" aria-hidden="true">
            <span>二零二六年余三日</span>
            <span>·</span>
            <span>一九第八天</span>
            <span>·</span>
            <span>井水无波</span>
          </div>
        </div>
      </section>

      {article.footnotes && article.footnotes.length > 0 && (
        <section className="w20261229-01-footnotes" aria-label="注释">
          <div className="w20261229-01-footnotes-inner">
            {article.footnotes.map((fn, idx) => (
              <p key={`fn-${idx}`}>{fn}</p>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

WoodcraftAndAnvilWorld.editionMeta = {
  articleId: '20261229-01',
  editionBadge: '',
  editionTitle: '柏木刨花与生铁铁砧工坊',
  fullBleed: true,
  surfaceTone: 'dark' as const,
};

export default WoodcraftAndAnvilWorld;
