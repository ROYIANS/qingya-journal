import { useState } from 'react';
import { resolveAssetPath } from '../../utils/text';
import {
  Reveal,
  readerSizeClass,
  useMounted,
  usePointer,
  useReducedMotion,
  useSpanProgress,
} from '../kit';
import type { ExperimentalEditionProps } from '../types';
import './20261223-01.css';

function BridgeCarpenterShadowWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass = readerSizeClass(fontSize);
  const mounted = useMounted();
  const reducedMotion = useReducedMotion();
  const [rootRef, spanProgress] = useSpanProgress<HTMLDivElement>();
  const [plateRef, platePointer] = usePointer<HTMLDivElement>();
  const [pierRef, pierPointer] = usePointer<HTMLDivElement>();
  const [timberReplaced, setTimberReplaced] = useState(false);

  // Pointer controls lantern & shadow angle; on touch/idle, scroll progress gently guides the shadow
  const lightX = reducedMotion
    ? 0.48
    : pierPointer.active
      ? pierPointer.x
      : 0.28 + spanProgress * 0.44;
  const lightY = reducedMotion ? 0.36 : pierPointer.active ? pierPointer.y : 0.35;

  const plateLightX = reducedMotion
    ? 50
    : platePointer.active
      ? Math.round(platePointer.x * 100)
      : Math.round(42 + spanProgress * 18);
  const plateLightY = reducedMotion
    ? 56
    : platePointer.active
      ? Math.round(platePointer.y * 100)
      : 56;

  // Compute dynamic shadow lean cast onto East 2nd Pier (center x=440 in 860x300 viewBox)
  const lanternSvgX = 180 + lightX * 480;
  const shadowSkew = Math.max(-34, Math.min(34, (440 - lanternSvgX) * 0.14));
  const shadowReachX = 440 + shadowSkew * 1.45;
  const plumbPercent = Math.round(spanProgress * 100);

  const openBlocks = article.blocks.slice(0, 2);
  const nightBlock = article.blocks[2];
  const morningBlock = article.blocks[3];
  const postscriptBlock = article.blocks[4];

  return (
    <div ref={rootRef} className="w20261223-01">
      {/* ── 清代刻本扉页 × 寒溪孤灯插图 ── */}
      <header className="w20261223-01-hero">
        <div className="w20261223-01-frame">
          <div className="w20261223-01-frame-inner">
            <div className="w20261223-01-plate-wrap">
              <figure className="w20261223-01-plate-figure">
                <div ref={plateRef} className="w20261223-01-plate-stage">
                  <img
                    src={resolveAssetPath(article.image)}
                    alt={article.imageCaption || article.title}
                    className="w20261223-01-plate-img"
                  />
                  {mounted && !reducedMotion && (
                    <>
                      <div
                        className="w20261223-01-plate-glow"
                        style={{
                          background: `radial-gradient(circle 190px at ${plateLightX}% ${plateLightY}%, rgba(238, 178, 88, 0.34), rgba(226, 162, 74, 0.08) 45%, transparent 72%)`,
                        }}
                        aria-hidden="true"
                      />
                      <div
                        className="w20261223-01-plate-shadow"
                        style={{
                          background: `radial-gradient(ellipse 140px 58px at ${Math.min(82, Math.max(20, 108 - plateLightX))}% 78%, rgba(8, 12, 16, 0.45), transparent 70%)`,
                        }}
                        aria-hidden="true"
                      />
                    </>
                  )}
                </div>
                <figcaption className="w20261223-01-plate-cap">
                  <span>{article.imageCaption}</span>
                  <span className="w20261223-01-plate-hint">移灯照溪，影随水动</span>
                </figcaption>
              </figure>
            </div>

            <div className="w20261223-01-title-leaf">
              <div className="w20261223-01-vertical-block">
                <h1 className="w20261223-01-col-title">{article.title}</h1>
                <p className="w20261223-01-col-sub">{article.subtitle}</p>
                <div className="w20261223-01-col-meta">
                  <span className="w20261223-01-seal">{article.genre}</span>
                  <span>仿 {article.inspiredAuthor}</span>
                  <span>{article.inspiredWork}</span>
                </div>
              </div>

              <div className="w20261223-01-leaf-footer">
                <span>景州南溪 · 腊月小寒</span>
                <span className="tabular-nums">{article.wordCount} 字</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* ── 正文前半：偷省工料与暮雾初起（附版心墨斗准绳） ── */}
      <section className="w20261223-01-sheet" aria-label="修桥记事">
        <article className={`w20261223-01-prose-col book-prose ${sizeClass}`}>
          {openBlocks.map((block, index) => (
            <Reveal key={`open-${index}`} as="p" className={index === 0 ? 'w20261223-01-lead' : ''}>
              {index === 0 ? (
                <>
                  <span className="w20261223-01-dropcap">{block.text.slice(0, 1)}</span>
                  {block.text.slice(1)}
                </>
              ) : (
                block.text
              )}
            </Reveal>
          ))}
        </article>

        {/* Woodblock Spine & Ink-line Plumb (版心 · 黑鱼尾 · 墨斗准绳) */}
        <aside className="w20261223-01-spine" aria-hidden="true">
          <div className="w20261223-01-spine-sticky">
            <svg width="26" height="14" viewBox="0 0 26 14" fill="none">
              <path d="M1 1H25V12L13 6.5L1 12V1Z" fill="#1E2124" />
            </svg>
            <div className="w20261223-01-spine-title">南溪修桥记</div>
            <div className="w20261223-01-plumb-track">
              <div
                className="w20261223-01-plumb-line"
                style={{
                  height: `${Math.max(8, plumbPercent)}%`,
                }}
              />
              <svg
                className="w20261223-01-plumb-bob"
                viewBox="0 0 10 14"
                style={{
                  transform: `translateY(${(spanProgress * 156).toFixed(1)}px)`,
                }}
              >
                <polygon points="5,0 10,6 5,14 0,6" fill="#9E3226" />
              </svg>
            </div>
            <div className="w20261223-01-spine-num tabular-nums">{plumbPercent}%</div>
            <svg width="26" height="14" viewBox="0 0 26 14" fill="none">
              <path d="M1 13H25V2L13 7.5L1 2V13Z" fill="#1E2124" />
            </svg>
          </div>
        </aside>
      </section>

      {/* ── 全出血寒溪黑水带：东侧第二墩互动夜影 × 第三段正文 ── */}
      {nightBlock && (
        <section className="w20261223-01-night-band" aria-label="夜见水影与东侧第二墩">
          <div className="w20261223-01-night-inner">
            <div className="w20261223-01-diorama-head">
              <div>
                <div className="w20261223-01-diorama-kicker">东侧第二墩 · 寒溪水影</div>
                <h2 className="w20261223-01-diorama-title">
                  {timberReplaced ? '柏木新桩既稳 · 唯余孤灯自照' : '铁箍束腐 · 墨斗长影指墩'}
                </h2>
              </div>

              <button
                type="button"
                className="w20261223-01-inspect-btn"
                aria-pressed={timberReplaced}
                aria-label={timberReplaced ? '切回夜见铁箍渗黑水状态' : '灯芯爆花并拆箍换柏木新桩'}
                onClick={() => setTimberReplaced((prev) => !prev)}
              >
                <span className="w20261223-01-inspect-dot" aria-hidden="true" />
                <span>{timberReplaced ? '复观初夜铁箍渗水' : '灯芯爆花 · 拆箍换柏木'}</span>
              </button>
            </div>

            <div ref={pierRef} className="w20261223-01-pier-stage">
              <svg
                className="w20261223-01-pier-svg"
                viewBox="0 0 860 310"
                role="img"
                aria-label={
                  timberReplaced
                    ? '寒溪木桥东侧第二墩已换柏木新桩，水面寒冰微结，唯余孤灯倒影'
                    : '寒溪木桥东侧第二墩裹着铁箍并渗出黑水，水面长影手持墨斗准绳指向铁箍'
                }
              >
                <defs>
                  <radialGradient
                    id="w20261223-01-lamp-halo"
                    cx={lanternSvgX / 860}
                    cy={0.28 + lightY * 0.14}
                    r={timberReplaced ? 0.36 : 0.44}
                  >
                    <stop offset="0%" stopColor="#F5C97B" stopOpacity={timberReplaced ? 0.5 : 0.36} />
                    <stop offset="45%" stopColor="#D6913A" stopOpacity="0.12" />
                    <stop offset="100%" stopColor="#0E151B" stopOpacity="0" />
                  </radialGradient>
                  <linearGradient id="w20261223-01-water" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#121C24" />
                    <stop offset="100%" stopColor="#060A0E" />
                  </linearGradient>
                  <linearGradient id="w20261223-01-pier-wood" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor={timberReplaced ? '#6E553C' : '#3A312A'} />
                    <stop offset="50%" stopColor={timberReplaced ? '#8D6E4E' : '#4E4137'} />
                    <stop offset="100%" stopColor={timberReplaced ? '#533F2B' : '#29231E'} />
                  </linearGradient>
                </defs>

                {/* Night sky & winter mist */}
                <rect x="0" y="0" width="860" height="190" fill="#121A21" />
                <ellipse cx="140" cy="48" rx="18" ry="18" fill="#D8D3C5" opacity="0.22" />

                {/* Creek water plane */}
                <rect x="0" y="186" width="860" height="124" fill="url(#w20261223-01-water)" />
                <line x1="0" y1="186" x2="860" y2="186" stroke="#3A4B56" strokeWidth="1" opacity="0.6" />

                {/* Dynamic lantern halo */}
                <rect x="0" y="0" width="860" height="310" fill="url(#w20261223-01-lamp-halo)" />

                {/* Wooden bridge deck & railing */}
                <line x1="20" y1="54" x2="840" y2="54" stroke="#53493E" strokeWidth="3" />
                <line x1="20" y1="78" x2="840" y2="78" stroke="#473E35" strokeWidth="2" />
                {[110, 270, 440, 610, 755].map((px) => (
                  <rect key={px} x={px - 5} y="44" width="10" height="54" fill="#3B332C" />
                ))}
                <rect x="0" y="92" width="860" height="16" fill="#463C32" />
                <line x1="0" y1="108" x2="860" y2="108" stroke="#1A1511" strokeWidth="2" />

                {/* Side piers (1st & 3rd) */}
                <rect x="172" y="108" width="22" height="132" fill="#2A2622" opacity="0.72" />
                <rect x="666" y="108" width="22" height="132" fill="#2A2622" opacity="0.72" />

                {/* East 2nd Pier (东侧第二墩) */}
                <g>
                  <rect x="422" y="108" width="36" height="168" fill="url(#w20261223-01-pier-wood)" />
                  {/* Cross brace */}
                  <line x1="422" y1="146" x2="458" y2="178" stroke="#2D251E" strokeWidth="4" />
                  {timberReplaced ? (
                    /* New Cypress Mortise-and-Tenon Pier (柏木新桩) */
                    <g>
                      <rect
                        x="424"
                        y="114"
                        width="32"
                        height="18"
                        fill="none"
                        stroke="#B89367"
                        strokeWidth="1.2"
                        opacity="0.7"
                      />
                      <line x1="432" y1="112" x2="432" y2="230" stroke="#A68259" strokeWidth="1" opacity="0.45" />
                      <line x1="448" y1="112" x2="448" y2="230" stroke="#463422" strokeWidth="1" opacity="0.55" />
                      {/* Thin morning frost line on water */}
                      <line x1="350" y1="188" x2="530" y2="188" stroke="#B7CDD8" strokeWidth="1.5" opacity="0.45" />
                      <line x1="385" y1="194" x2="495" y2="194" stroke="#B7CDD8" strokeWidth="1" opacity="0.3" />
                    </g>
                  ) : (
                    /* Rusted Iron Hoop & Black Ink-Water Ooze (铁箍与渗出黑水) */
                    <g>
                      <rect x="418" y="136" width="44" height="14" rx="1" fill="#202428" stroke="#7A523B" strokeWidth="1.4" />
                      <circle cx="424" cy="143" r="1.8" fill="#8C6247" />
                      <circle cx="456" cy="143" r="1.8" fill="#8C6247" />
                      {/* Thin black ink-like ooze trickling into creek */}
                      <path
                        d="M443 150 C444 162 442 174 443 188"
                        stroke="#050709"
                        strokeWidth="2.4"
                        fill="none"
                      />
                      <circle cx="443" cy="154" r="2.6" fill="#070A0D" className="w20261223-01-ooze-drop" />
                      <ellipse
                        cx="443"
                        cy="212"
                        rx="16"
                        ry="4.5"
                        fill="none"
                        stroke="#6C828F"
                        strokeWidth="1"
                        className="w20261223-01-ooze-ripple"
                      />
                    </g>
                  )}
                </g>

                {/* Bamboo Oil Lantern on Bridge Planks (moves with pointer / scroll) */}
                <g transform={`translate(${lanternSvgX.toFixed(1)}, 68)`}>
                  <rect x="-10" y="0" width="20" height="24" rx="2" fill="#2A2018" stroke="#A67A44" strokeWidth="1.2" />
                  <rect x="-6" y="4" width="12" height="15" fill="#F0B85A" className="w20261223-01-lantern-flame" />
                  <path d="M-12 0 L0 -8 L12 0 Z" fill="#3B2E22" />
                  {/* Lantern reflection in water */}
                  <ellipse
                    cx="0"
                    cy="152"
                    rx={timberReplaced ? 24 : 18}
                    ry="5"
                    fill="#E2A24A"
                    opacity={timberReplaced ? 0.34 : 0.24}
                  />
                  <ellipse cx="0" cy="168" rx="11" ry="3" fill="#E2A24A" opacity="0.16" />
                </g>

                {/* Night Shadow of Master Zhou holding the Carpenter's Ink-Line (水面长影，手持墨斗准绳指向铁箍) */}
                {!timberReplaced && (
                  <g opacity="0.88">
                    {/* Elongated dark reflection cast from the water toward the East 2nd Pier */}
                    <path
                      d={`M ${(shadowReachX + 82).toFixed(1)} 296
                          C ${(shadowReachX + 74).toFixed(1)} 258, ${(shadowReachX + 64).toFixed(1)} 228, ${(shadowReachX + 54).toFixed(1)} 206
                          C ${(shadowReachX + 46).toFixed(1)} 195, ${(shadowReachX + 64).toFixed(1)} 188, ${(shadowReachX + 72).toFixed(1)} 200
                          C ${(shadowReachX + 86).toFixed(1)} 226, ${(shadowReachX + 102).toFixed(1)} 262, ${(shadowReachX + 114).toFixed(1)} 296 Z`}
                      fill="#04070A"
                      stroke="#4E6573"
                      strokeWidth="1.1"
                      strokeOpacity="0.55"
                    />
                    {/* Outstretched shadow arm pointing directly to the iron hoop */}
                    <path
                      d={`M ${(shadowReachX + 56).toFixed(1)} 220 Q ${(shadowReachX + 26).toFixed(1)} 204 466 196`}
                      stroke="#4E6573"
                      strokeWidth="9"
                      strokeOpacity="0.32"
                      strokeLinecap="round"
                      fill="none"
                    />
                    <path
                      d={`M ${(shadowReachX + 56).toFixed(1)} 220 Q ${(shadowReachX + 26).toFixed(1)} 204 466 196`}
                      stroke="#04070A"
                      strokeWidth="7"
                      strokeLinecap="round"
                      fill="none"
                    />
                    {/* Ink-line plumb & taut chalk-line (墨斗准绳) held in the shadow's hand */}
                    <line
                      x1="466"
                      y1="196"
                      x2="466"
                      y2="143"
                      stroke="#D7CEBC"
                      strokeWidth="1.1"
                      strokeDasharray="3 3"
                      opacity="0.72"
                    />
                    <circle cx="466" cy="143" r="3.2" fill="none" stroke="#E2A24A" strokeWidth="1.2" opacity="0.85" />
                    <path
                      d="M462 198 L472 198 L474 206 L460 206 Z"
                      fill="#1B242B"
                      stroke="#7E8D96"
                      strokeWidth="0.9"
                    />
                  </g>
                )}

                {/* Subtle water ripple lines */}
                {[208, 228, 248, 272, 290].map((wy, idx) => (
                  <line
                    key={wy}
                    x1={60 + idx * 35}
                    y1={wy}
                    x2={790 - idx * 42}
                    y2={wy}
                    stroke="#617582"
                    strokeWidth="0.8"
                    strokeDasharray={`${24 + idx * 8} ${32 + idx * 6}`}
                    opacity="0.22"
                  />
                ))}
              </svg>

              <div className="w20261223-01-pier-caption">
                <span className="w20261223-01-pier-status">
                  {timberReplaced
                    ? '鸡鸣换桩毕 · 柏木新柱吃水稳固'
                    : '指针或滚动移灯，水面长影持墨斗准绳指向东侧第二墩铁箍'}
                </span>
                <span>景州南溪 · 东侧第二墩</span>
              </div>
            </div>

            <Reveal as="article" className={`w20261223-01-night-prose book-prose ${sizeClass}`}>
              <p>{nightBlock.text}</p>
            </Reveal>
          </div>
        </section>
      )}

      {/* ── 次日寒霜通车与阅微余论 ── */}
      <section className="w20261223-01-morning" aria-label="次日通车与余论">
        <div className="w20261223-01-morning-inner">
          <div className="w20261223-01-morning-kicker">次日 · 桥成通车</div>

          {morningBlock && (
            <Reveal as="article" className={`book-prose ${sizeClass}`}>
              <p>{morningBlock.text}</p>
            </Reveal>
          )}

          {postscriptBlock && (
            <Reveal as="aside" className="w20261223-01-postscript" aria-label="笔记评语">
              <div className="w20261223-01-postscript-head">
                <span className="w20261223-01-postscript-label">阅微余论</span>
                <span className="w20261223-01-postscript-seal">畏墨绳</span>
              </div>
              <div className={`book-prose ${sizeClass}`}>
                <p>{postscriptBlock.text}</p>
              </div>
            </Reveal>
          )}
        </div>
      </section>
    </div>
  );
}

BridgeCarpenterShadowWorld.editionMeta = {
  articleId: '20261223-01',
  editionBadge: '',
  editionTitle: '刻本寒溪照影版',
  fullBleed: true,
  surfaceTone: 'light',
};

export default BridgeCarpenterShadowWorld;
