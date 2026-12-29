import { useState } from 'react';
import type { CSSProperties } from 'react';
import {
  Reveal,
  readerSizeClass,
  useActiveStep,
  usePointer,
  useReducedMotion,
  useSpanProgress,
} from '../kit';
import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';
import './20261224-01.css';

const DIALOGUE_INDICES = new Set([2, 3, 7, 8, 9]);

const SCENE_BREAKS: Record<number, string> = {
  0: 'I · 21:30 · 百老汇街尾红砖公寓门厅',
  4: 'II · 四零二号黄铜信箱 · 虚掩两指宽',
  6: 'III · 楼梯间来客与“咔嗒”落锁',
};

function EmptyMailboxNoirWorld({ article, fontSize }: ExperimentalEditionProps) {
  const reducedMotion = useReducedMotion();
  const [rootRef, spanProgress] = useSpanProgress<HTMLDivElement>();
  const [heroRef, pointer] = usePointer<HTMLElement>();
  const [stepsRef, activeStep] = useActiveStep<HTMLElement>();
  const [manualToggle, setManualToggle] = useState<boolean | null>(null);

  // Venetian-blind light slat angle shifts with pointer X on desktop or scroll progress on mobile
  const rawAngle = pointer.active
    ? -28 + pointer.x * 16
    : -25 + spanProgress * 12;
  const slatAngle = reducedMotion ? -22 : rawAngle;
  const slatShift = reducedMotion ? 0 : (spanProgress * 28 - 14);

  // Mailbox #402 naturally clicks shut at final paragraph (idx >= 10), unless user toggles it manually
  const autoClosed = activeStep >= 10 || spanProgress > 0.88;
  const isClosed = manualToggle !== null ? manualToggle : autoClosed;

  const rootStyle = {
    '--slat-angle': `${slatAngle.toFixed(1)}deg`,
    '--slat-shift': `${slatShift.toFixed(1)}px`,
  } as CSSProperties;

  return (
    <div ref={rootRef} className="w20261224-01" style={rootStyle}>
      {/* Noir Venetian-Blind Shadow Hero */}
      <header ref={heroRef} className="w01-hero">
        <div className="w01-blinds" aria-hidden="true" />
        <div className="w01-rain-veil" aria-hidden="true" />

        <div className="w01-hero-inner">
          <div className="w01-dossier-card">
            <div className="w01-typewriter-kicker">
              <span>CASE FILE #402 · {article.issueNumber}</span>
              <span>12.24 · 21:30 · 冻雨</span>
            </div>

            <h1 className="w01-title">{article.title}</h1>
            <p className="w01-subtitle">{article.subtitle}</p>

            <div className="w01-case-fee">
              <span>委托费 $100</span>
              <span>·</span>
              <span>黄铜小钥匙 1 把</span>
              <span>·</span>
              <span>25W 裸灯泡</span>
            </div>

            <div className="w01-dossier-meta">
              <span>仿 {article.inspiredAuthor} · {article.inspiredWork}</span>
              <span>{article.genre}</span>
              <span className="tabular-nums">{article.wordCount} 字</span>
            </div>
          </div>

          <figure className="w01-plate-figure">
            <div className="w01-plate-frame">
              <img
                src={resolveAssetPath(article.image)}
                alt={article.imageCaption || article.title}
                className="w01-plate-img"
              />
            </div>
            <figcaption className="w01-plate-caption">
              <span>{article.imageCaption}</span>
              <span className="w01-plate-code">EXHIBIT 402 · 门厅</span>
            </figcaption>
          </figure>
        </div>
      </header>

      <div className="w01-checker-strip" aria-hidden="true" />

      {/* Main Noir Body + Sticky Brass Mailbox #402 */}
      <section className="w01-body" aria-label="四零二号信箱与侦探手记正文">
        <aside className="w01-mailbox-rail" aria-label="四零二号黄铜信箱状态">
          <div className="w01-rail-head">
            <span>BOX #402 · 黄铜信箱</span>
            <span>{isClosed ? '已落锁' : '虚掩两指'}</span>
          </div>

          <button
            type="button"
            className="w01-box-btn"
            aria-pressed={isClosed}
            aria-label={isClosed ? '拉开四零二号空信箱查看盒底薄灰' : '投入黄铜钥匙并合上四零二号信箱'}
            onClick={() => setManualToggle((prev) => (prev === null ? !autoClosed : !prev))}
          >
            <svg
              className="w01-box-svg"
              viewBox="0 0 240 148"
              role="img"
              aria-label="四零二号黄铜信箱示意图"
            >
              {/* Neighboring brass boxes 401 & 403 */}
              <rect x="8" y="16" width="52" height="116" fill="#3a2f1d" stroke="#7a5c28" strokeWidth="1.2" />
              <text x="34" y="42" textAnchor="middle" fill="#8f7546" fontSize="11" fontFamily="monospace">
                401
              </text>
              <rect x="20" y="54" width="28" height="4" fill="#18130c" />

              <rect x="180" y="16" width="52" height="116" fill="#3a2f1d" stroke="#7a5c28" strokeWidth="1.2" />
              <text x="206" y="42" textAnchor="middle" fill="#8f7546" fontSize="11" fontFamily="monospace">
                403
              </text>
              <rect x="192" y="54" width="28" height="4" fill="#18130c" />

              {/* Center Box #402 Dark Hollow Interior */}
              <rect x="64" y="14" width="112" height="120" fill="#090a0c" stroke="#c8a15a" strokeWidth="1.5" />
              {/* Thin layer of dust & dime-sized round impression */}
              <rect x="68" y="118" width="104" height="12" fill="#23201b" />
              <ellipse cx="116" cy="124" rx="11" ry="3.5" fill="none" stroke="#857862" strokeWidth="1" strokeDasharray="3 2" />
              {/* Brass key lying inside when closed/dropped */}
              {isClosed && (
                <g opacity="0.8">
                  <circle cx="138" cy="124" r="3.5" fill="none" stroke="#d9b26a" strokeWidth="1.2" />
                  <line x1="142" y1="124" x2="156" y2="124" stroke="#d9b26a" strokeWidth="1.4" />
                </g>
              )}

              {/* Hinged Brass Door Leaf (swings ajar when open, snaps flush when closed) */}
              <g
                className="w01-door-leaf"
                style={{
                  transform: isClosed ? 'scaleX(1)' : 'translateX(12px) scaleX(0.42)',
                }}
              >
                <rect x="64" y="14" width="112" height="120" fill="#6b5128" stroke="#d4ae6a" strokeWidth="1.5" />
                <rect x="74" y="24" width="92" height="100" fill="none" stroke="#a68142" strokeWidth="0.9" />
                <text x="120" y="48" textAnchor="middle" fill="#f3dfc0" fontSize="15" fontWeight="700" fontFamily="monospace">
                  402
                </text>
                <rect x="92" y="60" width="56" height="5" rx="1" fill="#1b1409" />
                <circle cx="84" cy="84" r="4" fill="#d9b26a" stroke="#2c200e" strokeWidth="1" />
                <line x1="84" y1="82" x2="84" y2="86" stroke="#1b1409" strokeWidth="1.2" />
              </g>
            </svg>
          </button>

          <div className="w01-box-status">
            {isClosed
              ? '黄铜钥匙已丢入空信箱，锁舌“咔嗒”咬住。（点击信箱可再拉开察看）'
              : '小铁门虚掩两指宽，盒底只剩薄灰与一枚一角硬币大小的浅圆印。（点击可合上落锁）'}
          </div>

          <div className="w01-clue-list">
            <div className={`w01-clue-row ${activeStep >= 1 ? 'is-found' : ''}`}>
              <span>线索 01</span>
              <span>驼色羊绒大衣 · $100</span>
            </div>
            <div className={`w01-clue-row ${activeStep >= 5 ? 'is-found' : ''}`}>
              <span>线索 02</span>
              <span>地砖浅纹湿脚印</span>
            </div>
            <div className={`w01-clue-row ${activeStep >= 7 ? 'is-found' : ''}`}>
              <span>线索 03</span>
              <span>周先生十月退租</span>
            </div>
            <div className={`w01-clue-row ${activeStep >= 9 ? 'is-found' : ''}`}>
              <span>线索 04</span>
              <span>半小时前发呆十分钟</span>
            </div>
          </div>
        </aside>

        <article ref={stepsRef} className="w01-prose-col">
          {article.blocks.map((block, idx) => {
            const sceneHeading = SCENE_BREAKS[idx];
            const isDialogue = DIALOGUE_INDICES.has(idx);

            return (
              <div key={`p-${idx}`}>
                {sceneHeading && (
                  <div className="w01-scene-break" aria-hidden="true">
                    <span>{sceneHeading}</span>
                    <span className="w01-scene-line" />
                  </div>
                )}

                <Reveal variant="w01-cue" threshold={0.05}>
                  <div
                    data-step={idx}
                    className={[
                      'w01-prose',
                      'book-prose',
                      readerSizeClass(fontSize),
                      idx === 0 ? 'w01-lead' : '',
                      isDialogue ? 'w01-dialogue' : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                  >
                    <p>{block.text}</p>
                  </div>
                </Reveal>
              </div>
            );
          })}

          <div className="w01-latch-close">
            <span className="w01-latch-sound">CLICK · “咔嗒” · 结案</span>
            <span>雨停了 · 仿 {article.inspiredAuthor}《漫长的告别》</span>
          </div>
        </article>
      </section>
    </div>
  );
}

EmptyMailboxNoirWorld.editionMeta = {
  articleId: '20261224-01',
  editionBadge: '',
  editionTitle: '黑色电影百叶窗光影与四零二号信箱版',
  fullBleed: true,
  surfaceTone: 'dark',
};

export default EmptyMailboxNoirWorld;
