import { useState } from 'react';
import { resolveAssetPath } from '../../utils/text';
import {
  Reveal,
  readerSizeClass,
  useActiveStep,
  useReducedMotion,
  useSpanProgress,
} from '../kit';
import type { ExperimentalEditionProps } from '../types';
import './20261223-02.css';

function RadiatorLeakWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass = readerSizeClass(fontSize);
  const reducedMotion = useReducedMotion();
  const [rootRef, spanProgress] = useSpanProgress<HTMLDivElement>();
  const [streamRef, activeStep] = useActiveStep<HTMLDivElement>();
  const [valveTwisted, setValveTwisted] = useState(false);

  // Drip accelerates either when reader twists the valve or scrolls past the valve paragraph (index 8)
  const fastDrip = valveTwisted || activeStep >= 8;
  const dripDuration = fastDrip ? '2.6s' : '4.4s';

  // Subtle twilight cooling across the 20 minutes (17:40 -> 18:00), preserving crisp >11:1 text contrast
  const minuteOffset = Math.min(20, Math.round(spanProgress * 20));
  const clockHour = minuteOffset === 20 ? 18 : 17;
  const clockMin = minuteOffset === 20 ? '00' : String(40 + minuteOffset).padStart(2, '0');
  const bgR = Math.round(248 - spanProgress * 26);
  const bgG = Math.round(247 - spanProgress * 22);
  const bgB = Math.round(244 - spanProgress * 15);
  const dynamicBg = reducedMotion ? '#F8F7F4' : `rgb(${bgR}, ${bgG}, ${bgB})`;

  // Growing water puddle & enamel basin fill driven by reading progress
  const waterPercent = Math.round(14 + spanProgress * 86);
  const puddleRx = 115 + spanProgress * 195;
  const puddleRy = 18 + spanProgress * 24;
  const basinWaterRx = 86 + spanProgress * 28;
  const basinWaterRy = 13 + spanProgress * 7;

  const mainBlocks = article.blocks.slice(0, -1);
  const finalBlock = article.blocks[article.blocks.length - 1];

  return (
    <div
      ref={rootRef}
      className="w20261223-02"
      style={{ backgroundColor: dynamicBg }}
    >
      {/* ── Minimalist Gallery Opening ── */}
      <header className="w20261223-02-hero">
        <div className="w20261223-02-hero-grid">
          <div>
            <div className="w20261223-02-kicker">
              <span className="w20261223-02-kicker-dot" aria-hidden="true" />
              <span>{article.genre}</span>
              <span>·</span>
              <span>仿 {article.inspiredAuthor}</span>
            </div>
            <h1 className="w20261223-02-title">{article.title}</h1>
            <p className="w20261223-02-subtitle">{article.subtitle}</p>
            <div className="w20261223-02-meta">
              <span>{article.inspiredWork}</span>
              <span className="tabular-nums">{article.wordCount} 字</span>
              <span className="tabular-nums">约 {article.readMinutes} 分钟</span>
            </div>
          </div>

          <figure className="w20261223-02-plate">
            <div className="w20261223-02-plate-frame">
              <img
                src={resolveAssetPath(article.image)}
                alt={article.imageCaption || article.title}
                className="w20261223-02-plate-img"
              />
            </div>
            <figcaption className="w20261223-02-plate-cap">
              <span>{article.imageCaption}</span>
              <span className="tabular-nums">{clockHour}:{clockMin}</span>
            </figcaption>
          </figure>
        </div>
      </header>

      {/* Mobile compact drip readout */}
      <div className="w20261223-02-mobile-meter" aria-hidden="true">
        <span className="tabular-nums">天光 {clockHour}:{clockMin}</span>
        <span>{fastDrip ? '阀门松动 · 每 2.6 秒一滴' : '搪瓷盆积水 · 每 4.4 秒一滴'}</span>
        <span className="tabular-nums">积水 {waterPercent}%</span>
        <div className="w20261223-02-mobile-bar">
          <div
            className="w20261223-02-mobile-fill"
            style={{ transform: `scaleX(${Math.max(0.12, spanProgress)})` }}
          />
        </div>
      </div>

      {/* ── Main Body + Left Plumbing Drip Rail ── */}
      <div className="w20261223-02-body-wrap">
        <aside className="w20261223-02-rail" aria-hidden="true">
          <div className="w20261223-02-rail-sticky">
            <div>
              <div className="w20261223-02-clock-label">周二傍晚</div>
              <div className="w20261223-02-clock-time tabular-nums">
                {clockHour}:{clockMin}
              </div>
            </div>

            <div className="w20261223-02-drip-chute">
              {/* Brass radiator valve top */}
              <svg width="46" height="28" viewBox="0 0 46 28" fill="none">
                <rect x="6" y="4" width="34" height="5" rx="2" fill={fastDrip ? '#8F4B32' : '#535B64'} />
                <rect x="20" y="9" width="6" height="11" fill="#464E57" />
                <path d="M17 20 H29 L26 26 H20 Z" fill={fastDrip ? '#8F4B32' : '#3C444D'} />
              </svg>

              <div className="w20261223-02-pipe-line" />

              {/* Falling water droplet */}
              <svg
                className="w20261223-02-drop"
                viewBox="0 0 10 14"
                style={{ animationDuration: dripDuration }}
              >
                <path
                  d="M5 0 C5 0 9.5 6.2 9.5 9.4 C9.5 11.9 7.5 13.8 5 13.8 C2.5 13.8 0.5 11.9 0.5 9.4 C0.5 6.2 5 0 5 0 Z"
                  fill="#2D4C6B"
                />
              </svg>

              {/* Mini enamel basin at rail foot */}
              <svg
                width="62"
                height="26"
                viewBox="0 0 62 26"
                style={{ position: 'absolute', bottom: 0 }}
              >
                <ellipse cx="31" cy="14" rx="26" ry="7" fill="#EAECEB" stroke="#2D4C6B" strokeWidth="1.4" />
                <ellipse
                  cx="31"
                  cy="14"
                  rx={8 + spanProgress * 15}
                  ry={2.2 + spanProgress * 3.6}
                  fill="rgba(45, 76, 107, 0.28)"
                />
                <ellipse
                  cx="31"
                  cy="14"
                  rx="11"
                  ry="3"
                  fill="none"
                  stroke="#2D4C6B"
                  strokeWidth="1"
                  className="w20261223-02-mini-ripple"
                  style={{ animationDuration: dripDuration }}
                />
              </svg>
            </div>

            <div
              className={`w20261223-02-cadence ${fastDrip ? 'w20261223-02-cadence-fast' : ''}`}
            >
              <div>{fastDrip ? '脆响「嗒」' : '旧抹布闷响'}</div>
              <div className="tabular-nums">{fastDrip ? '2.6 秒 / 滴' : '4.4 秒 / 滴'}</div>
              <div className="tabular-nums">盆中积水 {waterPercent}%</div>
            </div>
          </div>
        </aside>

        <article ref={streamRef} className="w20261223-02-stream" aria-label="正文">
          {mainBlocks.map((block, index) => {
            const isDialogue = block.text.startsWith('“');
            const isHallway = index === 5;
            const isValveBlock = index === 8;

            return (
              <div key={`b-${index}`} data-step={index}>
                <Reveal
                  as="div"
                  className={[
                    'w20261223-02-block',
                    'book-prose',
                    sizeClass,
                    isDialogue ? 'w20261223-02-dialogue' : '',
                    isHallway ? 'w20261223-02-hallway' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                >
                  {isHallway && (
                    <div className="w20261223-02-hallway-tag" aria-hidden="true">
                      玄关 · 未被提及之物
                    </div>
                  )}
                  <p>{block.text}</p>
                </Reveal>

                {isValveBlock && (
                  <div className="w20261223-02-valve-box">
                    <span className="w20261223-02-valve-note">
                      {valveTwisted
                        ? '铸铁阀门纹丝不动，铁锈沾手，滴水反而加快。'
                        : '试试把生锈的铸铁阀门往右拧半圈。'}
                    </span>
                    <button
                      type="button"
                      className="w20261223-02-valve-btn"
                      aria-pressed={valveTwisted}
                      aria-label={valveTwisted ? '松开生锈的暖气片阀门' : '把暖气片阀门往右拧半圈'}
                      onClick={() => setValveTwisted((prev) => !prev)}
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        className="w20261223-02-valve-wheel"
                        style={{ transform: valveTwisted ? 'rotate(24deg)' : 'rotate(0deg)' }}
                        aria-hidden="true"
                      >
                        <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.4" />
                        <line x1="8" y1="2" x2="8" y2="14" stroke="currentColor" strokeWidth="1.2" />
                        <line x1="2" y1="8" x2="14" y2="8" stroke="currentColor" strokeWidth="1.2" />
                      </svg>
                      <span>{valveTwisted ? '已拧半圈 · 滴得更快' : '向右拧半圈阀门'}</span>
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </article>
      </div>

      {/* ── Darkness Finale & Expanding Enamel Basin Pool ── */}
      {finalBlock && (
        <section className="w20261223-02-darkroom" aria-label="夜色彻底落下与搪瓷盆积水">
          <div className="w20261223-02-darkroom-inner">
            <div className="w20261223-02-darkroom-kicker">18:00 · 顶灯未开</div>

            <Reveal as="div" className={`w20261223-02-darkroom-prose book-prose ${sizeClass}`}>
              <p>{finalBlock.text}</p>
            </Reveal>

            <div className="w20261223-02-basin-stage">
              <svg
                className="w20261223-02-basin-svg"
                viewBox="0 0 720 175"
                role="img"
                aria-label={`白色搪瓷盆与随阅读扩张的积水，当前积水约 ${waterPercent}%`}
              >
                <defs>
                  <radialGradient id="w20261223-02-puddle-grad" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#4A6D8A" stopOpacity="0.46" />
                    <stop offset="68%" stopColor="#2D4C6B" stopOpacity="0.24" />
                    <stop offset="100%" stopColor="#121519" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Expanding dark water puddle on wooden floorboards */}
                <ellipse
                  cx="360"
                  cy="126"
                  rx={puddleRx.toFixed(1)}
                  ry={puddleRy.toFixed(1)}
                  fill="url(#w20261223-02-puddle-grad)"
                />

                {/* Floorboard faint joints */}
                <line x1="20" y1="118" x2="700" y2="118" stroke="#FFFFFF" strokeOpacity="0.06" />
                <line x1="20" y1="146" x2="700" y2="146" stroke="#FFFFFF" strokeOpacity="0.05" />

                {/* White enamel basin body with dark cobalt rim */}
                <path
                  d="M242 86 L266 134 C284 146 436 146 454 134 L478 86 Z"
                  fill="#DDE0DF"
                  opacity="0.92"
                />
                <ellipse cx="360" cy="86" rx="118" ry="22" fill="#ECEEEB" stroke="#2D4C6B" strokeWidth="3" />

                {/* Water surface inside enamel basin growing with progress */}
                <ellipse
                  cx="360"
                  cy="88"
                  rx={basinWaterRx.toFixed(1)}
                  ry={basinWaterRy.toFixed(1)}
                  fill="#5A7E9C"
                  opacity="0.58"
                />
                {/* Floating corner of the soaked rag */}
                <path
                  d="M398 86 Q418 78 432 88 Q414 96 394 92 Z"
                  fill="#B4B8B4"
                  opacity={0.35 + spanProgress * 0.45}
                />

                {/* Concentric drip ripple */}
                <ellipse
                  cx="360"
                  cy="88"
                  rx="24"
                  ry="5.5"
                  fill="none"
                  stroke="#DCE7F0"
                  strokeWidth="1.2"
                  className="w20261223-02-mini-ripple"
                  style={{ animationDuration: dripDuration }}
                />

                {/* Vertical faint drip track descending into basin */}
                <line
                  x1="360"
                  y1="0"
                  x2="360"
                  y2="84"
                  stroke="#8EA5B8"
                  strokeWidth="1"
                  strokeDasharray="2 7"
                  opacity="0.35"
                />
              </svg>

              <div className="w20261223-02-basin-meta">
                <span>白色搪瓷盆 · 底部垫着吸饱水的旧抹布</span>
                <span className="tabular-nums">
                  {fastDrip ? '每隔三秒 · 嗒' : '每隔四五秒 · 闷响'} · 水洼扩张 {waterPercent}%
                </span>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

RadiatorLeakWorld.editionMeta = {
  articleId: '20261223-02',
  editionBadge: '',
  editionTitle: '极简白滴水搪瓷盆版',
  fullBleed: true,
  surfaceTone: 'light',
};

export default RadiatorLeakWorld;
