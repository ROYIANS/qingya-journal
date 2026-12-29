import { useState } from 'react';
import type { CSSProperties } from 'react';
import {
  Reveal,
  readerSizeClass,
  useReducedMotion,
  useSpanProgress,
} from '../kit';
import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';
import './20261224-05.css';

const PLATE_NUMS = ['壹', '贰', '叁', '肆', '伍'];
const PLATE_MOTIFS = [
  '北窗外 · 两株无叶枯树',
  '冻土凹陷 · 两星暗红火光',
  '伏低又吐丝 · 橘黄芯子',
  '并无过路人 · 终归化灰',
  '拉上又拉开 · 静静烧完',
];

function FrozenEarthEmbersWorld({ article, fontSize }: ExperimentalEditionProps) {
  const reducedMotion = useReducedMotion();
  const [rootRef, spanProgress] = useSpanProgress<HTMLDivElement>();
  const [curtainClosed, setCurtainClosed] = useState(false);

  // Twin embers alternate brightness in opposite phase as you scroll through the night
  const wave = reducedMotion ? 0.72 : 0.5 + 0.5 * Math.sin(spanProgress * Math.PI * 4.5 + 0.7);
  const lampA = 0.28 + 0.72 * wave;
  const lampB = 0.28 + 0.72 * (1 - wave);
  const moonShiftX = reducedMotion ? 0 : -(spanProgress * 22);

  const rootStyle = {
    '--lamp-a': lampA.toFixed(3),
    '--lamp-b': lampB.toFixed(3),
  } as CSSProperties;

  return (
    <div ref={rootRef} className="w20261224-05" style={rootStyle}>
      {/* Carved Woodblock Broadsheet Hero */}
      <header className="w05-hero">
        <div className="w05-woodcut-box">
          <div className="w05-woodcut-inner">
            <figure className="w05-print-fig">
              <img
                src={resolveAssetPath(article.image)}
                alt={article.imageCaption || article.title}
                className="w05-print-img"
              />
              <figcaption className="w05-print-cap">
                <span>{article.imageCaption}</span>
                <span>木刻黑白 · 残月微火</span>
              </figcaption>
            </figure>

            <div className="w05-title-slab">
              <div className="w05-slab-top">
                <div className="w05-kicker">
                  {article.issueNumber} · 2026.12.24
                  <br />
                  {article.genre}
                </div>
                <div className="w05-vertical-seal" aria-hidden="true">
                  野草风骨
                  <br />
                  冻土微火
                </div>
              </div>

              <div className="w05-title-group">
                <h1 className="w05-title">{article.title}</h1>
                <p className="w05-subtitle">{article.subtitle}</p>
              </div>

              <div className="w05-byline">
                <span>仿 {article.inspiredAuthor} · {article.inspiredWork}</span>
                <span className="tabular-nums">{article.wordCount} 字 · 铁青寒夜</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Workspace: Sticky Alternating Twin Embers + 5 Carved Prose Plates */}
      <section className="w05-workspace" aria-label="冻土两盏灯与散文诗全文">
        <aside className="w05-ember-rail" aria-label="随滚动交替明暗的两星微火">
          <div className="w05-rail-head">
            <span>冻土余烬 · 一明一灭</span>
            <span className="tabular-nums">北窗外</span>
          </div>

          <div className="w05-ember-stage">
            <svg
              className="w05-ember-svg"
              viewBox="0 0 240 164"
              role="img"
              aria-label="木刻风格两株枯树与交替明暗的两点微火"
            >
              {/* Woodcut sky & thin bone crescent moon shifting west with scroll */}
              <rect x="0" y="0" width="240" height="164" fill="#060605" />
              <g transform={`translate(${moonShiftX.toFixed(1)}, 0)`}>
                <path
                  d="M 176 22 A 14 14 0 1 1 162 44 A 11 11 0 1 0 176 22 Z"
                  fill="#eee8da"
                />
              </g>

              {/* Two stark leafless carved tree silhouettes */}
              <g stroke="#e6dfd0" fill="none" strokeLinecap="round">
                <path d="M 68 134 L 66 92 L 42 52 M 66 92 L 88 48 M 56 74 L 30 68 M 74 72 L 96 66" strokeWidth="2.4" />
                <path d="M 166 134 L 164 94 L 142 56 M 164 94 L 190 52 M 154 78 L 132 72 M 174 76 L 198 70" strokeWidth="2.4" />
              </g>

              {/* Carved frozen earth ridge & deep root crack */}
              <path
                d="M 0 134 Q 60 128 118 136 T 240 132 L 240 164 L 0 164 Z"
                fill="#141311"
                stroke="#d6cfc0"
                strokeWidth="1.2"
              />
              <path d="M 98 138 L 116 146 L 136 139" fill="none" stroke="#050504" strokeWidth="3" />

              {/* Ember A (Left) */}
              <g className="w05-lamp-a">
                <circle cx="106" cy="142" r="18" fill="rgba(191, 53, 32, 0.34)" />
                <circle cx="106" cy="142" r="7" fill="#bf3520" />
                <path d="M 106 134 Q 110 140 106 145 Q 102 140 106 134 Z" fill="#f5b858" />
              </g>

              {/* Ember B (Right) */}
              <g className="w05-lamp-b">
                <circle cx="134" cy="144" r="16" fill="rgba(234, 136, 44, 0.34)" />
                <circle cx="134" cy="144" r="6" fill="#bf3520" />
                <path d="M 134 137 Q 138 142 134 147 Q 130 142 134 137 Z" fill="#f5b858" />
              </g>
            </svg>
          </div>

          <div className="w05-lamp-meters">
            <div className="w05-meter">
              <div className="w05-meter-title">
                <span>一星 · 暗红</span>
                <span className="tabular-nums">{Math.round(lampA * 100)}%</span>
              </div>
              <div className="w05-meter-bar">
                <div
                  className="w05-meter-fill-a"
                  style={{ transform: `scaleX(${lampA.toFixed(2)})` }}
                />
              </div>
            </div>
            <div className="w05-meter">
              <div className="w05-meter-title">
                <span>一星 · 暗红</span>
                <span className="tabular-nums">{Math.round(lampB * 100)}%</span>
              </div>
              <div className="w05-meter-bar">
                <div
                  className="w05-meter-fill-b"
                  style={{ transform: `scaleX(${lampB.toFixed(2)})` }}
                />
              </div>
            </div>
          </div>

          <p className="w05-rail-note">
            随阅读推进，残月微偏向西，冻土凹陷处的两星余烬一明一灭，风过又吐出一丝橘黄。
          </p>
        </aside>

        {/* Five Carved Woodcut Stanza Plates */}
        <article className="w05-plates">
          {article.blocks.map((block, idx) => {
            const isOdd = idx % 2 === 0;
            const dotOpacity = isOdd ? lampA : lampB;

            return (
              <div key={`p-${idx}`}>
                {/* Interactive North-Window Curtain Vignette right before final paragraph */}
                {idx === article.blocks.length - 1 && (
                  <div className="w05-curtain-panel" style={{ marginBottom: '2.25rem' }}>
                    <div className="w05-curtain-bar">
                      <span className="w05-curtain-label">北窗 · 拉上窗帘，又重新拉开</span>
                      <button
                        type="button"
                        className="w05-curtain-btn"
                        aria-pressed={curtainClosed}
                        aria-label={curtainClosed ? '重新拉开北窗窗帘' : '拉上北窗窗帘'}
                        onClick={() => setCurtainClosed((v) => !v)}
                      >
                        {curtainClosed ? '重新拉开窗帘' : '拉上窗帘'}
                      </button>
                    </div>
                    <div className="w05-window-sky" aria-hidden="true">
                      <svg viewBox="0 0 600 108" width="100%" height="108" preserveAspectRatio="xMidYMid meet">
                        <rect width="600" height="108" fill="#070809" />
                        <path d="M 382 14 A 11 11 0 1 1 371 32 A 8.5 8.5 0 1 0 382 14 Z" fill="#eee8da" />
                        <path d="M 192 92 L 190 54 L 166 22 M 190 54 L 214 20 M 181 40 L 154 36" stroke="#ded7c7" strokeWidth="2.1" fill="none" strokeLinecap="round" />
                        <path d="M 408 92 L 406 56 L 382 24 M 406 56 L 430 22 M 416 42 L 442 38" stroke="#ded7c7" strokeWidth="2.1" fill="none" strokeLinecap="round" />
                        <path d="M 0 92 Q 150 86 300 94 T 600 90 L 600 108 L 0 108 Z" fill="#131210" stroke="#7d776c" strokeWidth="1" />
                        <circle cx="284" cy="89" r="11" fill="rgba(191, 53, 32, 0.35)" opacity={lampA.toFixed(2)} />
                        <circle cx="284" cy="89" r="4.5" fill="#bf3520" opacity={lampA.toFixed(2)} />
                        <circle cx="284" cy="88" r="2" fill="#f7be60" opacity={lampA.toFixed(2)} />
                        <circle cx="316" cy="90" r="10" fill="rgba(234, 136, 44, 0.35)" opacity={lampB.toFixed(2)} />
                        <circle cx="316" cy="90" r="4" fill="#bf3520" opacity={lampB.toFixed(2)} />
                        <circle cx="316" cy="89" r="1.8" fill="#f7be60" opacity={lampB.toFixed(2)} />
                      </svg>
                      <div
                        className="w05-window-curtain w05-wc-left"
                        style={{ transform: curtainClosed ? 'translateX(0%)' : 'translateX(-86%)' }}
                      />
                      <div
                        className="w05-window-curtain w05-wc-right"
                        style={{ transform: curtainClosed ? 'translateX(0%)' : 'translateX(86%)' }}
                      />
                    </div>
                  </div>
                )}

                <Reveal variant="w05-cue" threshold={0.05}>
                  <section
                    className={`w05-plate ${isOdd ? 'w05-plate-odd' : 'w05-plate-even'}`}
                    aria-label={PLATE_MOTIFS[idx] || `第 ${idx + 1} 章`}
                  >
                    <div className="w05-plate-head">
                      <span className="w05-plate-num">{PLATE_NUMS[idx] || String(idx + 1)}</span>
                      <span className="w05-plate-spark">
                        <span
                          className="w05-spark-dot"
                          style={{ opacity: dotOpacity.toFixed(2) }}
                          aria-hidden="true"
                        />
                        <span>{PLATE_MOTIFS[idx] || ''}</span>
                      </span>
                    </div>

                    <div
                      className={`w05-prose book-prose ${readerSizeClass(fontSize)} ${idx === 0 ? 'w05-lead' : ''}`}
                    >
                      <p>{block.text}</p>
                    </div>

                    {idx === article.blocks.length - 1 && (
                      <div className="w05-colophon-seal">
                        <span>既不乞求风停，也不指望天明</span>
                        <span>仿 {article.inspiredAuthor} · {article.inspiredWork}</span>
                      </div>
                    )}
                  </section>
                </Reveal>
              </div>
            );
          })}
        </article>
      </section>
    </div>
  );
}

FrozenEarthEmbersWorld.editionMeta = {
  articleId: '20261224-05',
  editionBadge: '',
  editionTitle: '木刻黑白与一明一灭双火版',
  fullBleed: true,
  surfaceTone: 'dark',
};

export default FrozenEarthEmbersWorld;
