import { useState } from 'react';
import { resolveAssetPath } from '../../utils/text';
import {
  Reveal,
  readerSizeClass,
  useActiveStep,
  usePointer,
  useReducedMotion,
  useSpanProgress,
} from '../kit';
import type { ExperimentalEditionProps } from '../types';
import './20261223-03.css';

function ReturnedLetterWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass = readerSizeClass(fontSize);
  const reducedMotion = useReducedMotion();
  const [rootRef, spanProgress] = useSpanProgress<HTMLDivElement>();
  const [letterRef, activeStep] = useActiveStep<HTMLDivElement>();
  const [fernRef, fernPointer] = usePointer<HTMLDivElement>();
  const [bleedInspect, setBleedInspect] = useState(false);
  const [twineTied, setTwineTied] = useState(false);

  // Envelope flap gently opens & fold creases soften as the reader scrolls into the letter
  const flapAngle = reducedMotion ? 0 : Math.min(28, spanProgress * 95);
  const creaseOpacity = reducedMotion ? 0.55 : Math.max(0.18, 0.92 - spanProgress * 0.72);
  const fernShiftX = reducedMotion || !fernPointer.active ? 0 : (fernPointer.x - 0.5) * 14;
  const fernShiftY = reducedMotion || !fernPointer.active ? 0 : (fernPointer.y - 0.5) * 10;

  return (
    <div ref={rootRef} className="w20261223-03">
      {/* ── 胡桃木书案与退回牛皮信封 ── */}
      <header className="w20261223-03-desk-hero">
        <div className="w20261223-03-hero-layout">
          <div className="w20261223-03-envelope">
            <svg
              className="w20261223-03-flap"
              viewBox="0 0 600 44"
              preserveAspectRatio="none"
              style={{ transform: `perspective(600px) rotateX(${flapAngle.toFixed(1)}deg)` }}
              aria-hidden="true"
            >
              <path
                d="M0 0 L300 40 L600 0 Z"
                fill="rgba(182, 155, 118, 0.42)"
                stroke="rgba(56, 38, 24, 0.22)"
                strokeWidth="1"
              />
            </svg>

            <div className="w20261223-03-postal-top">
              <div className="w20261223-03-route">
                <div>退回原址 · 旧公寓三楼东侧</div>
                <div className="w20261223-03-route-addr">
                  {article.genre} · 仿 {article.inspiredAuthor}
                </div>
              </div>

              <button
                type="button"
                className="w20261223-03-stamp-btn"
                aria-pressed={bleedInspect}
                aria-label={
                  bleedInspect
                    ? '关闭紫色查无此人邮戳的信纸背面透墨效果'
                    : '细察紫色查无此人邮戳透墨晕痕'
                }
                onClick={() => setBleedInspect((prev) => !prev)}
              >
                <span className="w20261223-03-stamp-main">查无此人</span>
                <span className="w20261223-03-stamp-sub">
                  {bleedInspect ? '透墨显现 · 点击复原' : '点按细察透墨晕痕'}
                </span>
              </button>
            </div>

            <h1 className="w20261223-03-title">{article.title}</h1>
            <p className="w20261223-03-subtitle">{article.subtitle}</p>

            <div className="w20261223-03-meta">
              <span>{article.inspiredWork}</span>
              <span>第三封 · 未重寄</span>
              <span className="tabular-nums">{article.wordCount} 字</span>
            </div>
          </div>

          <figure className="w20261223-03-plate">
            <div className="w20261223-03-plate-frame">
              <img
                src={resolveAssetPath(article.image)}
                alt={article.imageCaption || article.title}
                className="w20261223-03-plate-img"
              />
            </div>
            <figcaption className="w20261223-03-plate-cap">
              <span>{article.imageCaption}</span>
              <span>二零一九 — 二零二六</span>
            </figcaption>
          </figure>
        </div>
      </header>

      {/* ── 展开的本白麻线信笺（预渲染即完整可见） ── */}
      <section className="w20261223-03-letter-stage" aria-label="退信正文">
        <div className="w20261223-03-sheet">
          {/* Reverse-side purple stamp bleed watermark */}
          <div
            className="w20261223-03-bleed-mark"
            style={{
              opacity: bleedInspect ? 0.34 : 0.11,
              filter: bleedInspect ? 'blur(0.4px)' : 'blur(1.4px)',
            }}
            aria-hidden="true"
          >
            <div className="w20261223-03-bleed-box">查无此人</div>
          </div>

          <div className="w20261223-03-sheet-grid">
            {/* Bookbinding Linen Stitch Rail (本白麻线锁线) */}
            <aside className="w20261223-03-stitch-rail" aria-hidden="true">
              <div className="w20261223-03-stitch-sticky">
                <div className="w20261223-03-stitch-label">本白麻线 · 七冬</div>
                <div className="w20261223-03-stitch-dots">
                  <div className="w20261223-03-stitch-line" />
                  {article.blocks.map((_, idx) => (
                    <span
                      key={`st-${idx}`}
                      className={`w20261223-03-stitch-node ${idx <= activeStep ? 'is-sewn' : ''}`}
                    />
                  ))}
                </div>
              </div>
            </aside>

            <div className="w20261223-03-letter-body">
              <div className="w20261223-03-salutation">
                <span>致 绿漆百叶窗后的拉琴人</span>
                <span>{bleedInspect ? '紫墨已透牛皮纸背' : '展笺读信 · 三折旧纸'}</span>
              </div>

              <article ref={letterRef} className="w20261223-03-prose-stack">
                {article.blocks.map((block, index) => (
                  <div key={`p-${index}`} data-step={index}>
                    <Reveal as="div" className={`w20261223-03-para-wrap book-prose ${sizeClass}`}>
                      <p>{block.text}</p>
                    </Reveal>
                    {(index === 1 || index === 3) && (
                      <div
                        className="w20261223-03-crease"
                        style={{ opacity: creaseOpacity }}
                        aria-hidden="true"
                      />
                    )}
                  </div>
                ))}
              </article>
            </div>
          </div>

          {/* ── 书桌底层抽屉：干枯冬蕨与麻绳归档 ── */}
          <div className="w20261223-03-drawer">
            <div className="w20261223-03-drawer-inner">
              <div>
                <div className="w20261223-03-drawer-kicker">
                  {twineTied ? '麻绳已扎妥 · 归入书桌最底层抽屉' : '旧乐谱书脊夹页 · 干枯冬蕨'}
                </div>
                <p className="w20261223-03-drawer-note">
                  {twineTied
                    ? '状态：麻绳扎束 · 书桌最底层抽屉'
                    : '附物：勃拉姆斯奏鸣曲谱书脊冬蕨标本'}
                </p>
                <button
                  type="button"
                  className="w20261223-03-tie-btn"
                  aria-pressed={twineTied}
                  aria-label={twineTied ? '解开旧麻绳再次查看冬蕨' : '用旧麻绳连同冬蕨重新扎束'}
                  onClick={() => setTwineTied((prev) => !prev)}
                >
                  <span>{twineTied ? '解开旧麻绳 · 细看冬蕨' : '以旧麻绳扎束 · 夹入冬蕨'}</span>
                </button>
              </div>

              <div ref={fernRef} className="w20261223-03-fern-box">
                <svg
                  className="w20261223-03-fern-svg"
                  viewBox="0 0 220 150"
                  style={{
                    transform: `translate3d(${fernShiftX.toFixed(1)}px, ${fernShiftY.toFixed(1)}px, 0)`,
                  }}
                  role="img"
                  aria-label="压平的干枯冬蕨叶脉标本"
                >
                  {/* Pressed winter fern stem & pinnae */}
                  <path
                    d="M36 132 Q96 86 184 20"
                    stroke="#B89B74"
                    strokeWidth="2"
                    fill="none"
                    strokeLinecap="round"
                  />
                  {[
                    [58, 114, -22, -16, 16, 22],
                    [78, 98, -26, -15, 22, 22],
                    [98, 82, -28, -14, 24, 20],
                    [118, 66, -24, -13, 22, 18],
                    [138, 52, -20, -11, 18, 15],
                    [156, 39, -15, -9, 13, 12],
                    [171, 29, -10, -7, 9, 8],
                  ].map(([cx, cy, lx, ly, rx, ry], idx) => (
                    <g key={idx} opacity={0.85 - idx * 0.04}>
                      <path
                        d={`M${cx} ${cy} Q${cx + lx * 0.55} ${cy + ly - 5} ${cx + lx} ${cy + ly} Q${cx + lx * 0.45} ${cy + ly + 7} ${cx} ${cy}`}
                        fill="#8A6E4E"
                        stroke="#CBB088"
                        strokeWidth="0.7"
                      />
                      <path
                        d={`M${cx} ${cy} Q${cx + rx * 0.55} ${cy + ry - 5} ${cx + rx} ${cy + ry} Q${cx + rx * 0.45} ${cy + ry + 6} ${cx} ${cy}`}
                        fill="#785E41"
                        stroke="#CBB088"
                        strokeWidth="0.7"
                      />
                    </g>
                  ))}

                  {/* Hemp twine cross-band appears when tied */}
                  {twineTied && (
                    <g>
                      <line x1="0" y1="76" x2="220" y2="76" stroke="#D3B68B" strokeWidth="2.4" strokeDasharray="5 2" />
                      <line x1="110" y1="0" x2="110" y2="150" stroke="#D3B68B" strokeWidth="2.4" strokeDasharray="5 2" />
                      <circle cx="110" cy="76" r="5.5" fill="#A38256" stroke="#F0DFC2" strokeWidth="1.2" />
                    </g>
                  )}
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

ReturnedLetterWorld.editionMeta = {
  articleId: '20261223-03',
  editionBadge: '',
  editionTitle: '退信紫戳冬蕨展笺版',
  fullBleed: true,
  surfaceTone: 'dark',
};

export default ReturnedLetterWorld;
