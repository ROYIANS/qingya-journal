import { useState } from 'react';
import { resolveAssetPath } from '../../utils/text';
import { readerSizeClass, useActiveStep, useReducedMotion } from '../kit';
import type { ExperimentalEditionProps } from '../types';
import './20261223-04.css';

function parseDialogue(text: string): { speaker: string; body: string } | null {
  const match = text.match(/^(甲|乙)：([\s\S]*)$/);
  if (!match) return null;
  return { speaker: match[1], body: match[2] };
}

function PlatformThreePlayWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass = readerSizeClass(fontSize);
  const reducedMotion = useReducedMotion();
  const [scriptRef, activeStep] = useActiveStep<HTMLDivElement>();
  const [boardBack, setBoardBack] = useState(false);
  const [knockCount, setKnockCount] = useState(0);

  const activeBlock = article.blocks[activeStep] ?? article.blocks[0];
  const activeParsed = activeBlock?.type === 'p' ? parseDialogue(activeBlock.text) : null;
  const activeSpeaker = activeParsed?.speaker ?? null;
  const isFinalCurtain = activeStep >= article.blocks.length - 1;

  // Streetlamp spotlight swings toward 甲 (left bench), 乙 (right bench / signboard), or center during silence
  const beamAngle = reducedMotion
    ? 0
    : activeSpeaker === '甲'
      ? -15
      : activeSpeaker === '乙'
        ? 14
        : 0;

  const beamLabel =
    activeSpeaker === '甲'
      ? '追光 · 甲（长椅左端）'
      : activeSpeaker === '乙'
        ? '追光 · 乙（告示牌侧）'
        : isFinalCurtain
          ? '路灯微闪 · 幕落'
          : '舞台静默 · 苍白路灯';

  const handleBoardToggle = () => {
    setBoardBack((prev) => !prev);
    setKnockCount((c) => c + 1);
  };

  return (
    <div className="w20261223-04">
      {/* ── 黑匣子舞台启幕 ── */}
      <header className="w20261223-04-hero">
        <div className="w20261223-04-hero-inner">
          <div className="w20261223-04-playbill-meta">
            <span>{article.genre}</span>
            <span>·</span>
            <span>仿 {article.inspiredAuthor}</span>
            <span>{article.inspiredWork}</span>
            <span className="tabular-nums">{article.wordCount} 字</span>
          </div>

          <h1 className="w20261223-04-title">{article.title}</h1>
          <p className="w20261223-04-subtitle">{article.subtitle}</p>

          <figure className="w20261223-04-proscenium">
            <div className="w20261223-04-aperture">
              <img
                src={resolveAssetPath(article.image)}
                alt={article.imageCaption || article.title}
                className="w20261223-04-aperture-img"
              />
              <div className="w20261223-04-mist-veil" aria-hidden="true" />
            </div>
            <figcaption className="w20261223-04-aperture-cap">
              <span>{article.imageCaption}</span>
              <span>郊区公路 · 三号公交站台</span>
            </figcaption>
          </figure>
        </div>
      </header>

      {/* ── 剧场两栏：左侧粘性路灯舞台监视 × 右侧全本剧本 ── */}
      <div className="w20261223-04-theater">
        {/* Desktop Sticky Stage Diagram */}
        <aside className="w20261223-04-stage-rail" aria-label="三号站台舞台调度图">
          <div className="w20261223-04-monitor">
            <div className="w20261223-04-monitor-head">
              <span>舞台追光</span>
              <span className="w20261223-04-beam-badge">{beamLabel}</span>
            </div>

            <svg
              className="w20261223-04-stage-svg"
              viewBox="0 0 280 215"
              role="img"
              aria-label={`三号站台舞台示意图：${beamLabel}`}
            >
              <defs>
                <linearGradient id="w20261223-04-beam" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#E9EDE3" stopOpacity="0.45" />
                  <stop offset="65%" stopColor="#D6DDD1" stopOpacity="0.12" />
                  <stop offset="100%" stopColor="#101211" stopOpacity="0" />
                </linearGradient>
              </defs>

              {/* Streetlamp pole & fixture */}
              <rect x="137" y="22" width="5" height="162" fill="#4B504C" />
              <path d="M139 24 L154 18 L154 24 Z" fill="#636964" />
              <ellipse
                cx="148"
                cy="25"
                rx="8"
                ry="3.5"
                fill="#EEF2E8"
                className={isFinalCurtain ? 'w20261223-04-flicker' : undefined}
              />

              {/* Rotating spotlight cone driven by current speaking role */}
              <polygon
                points="148,26 68,186 228,186"
                fill="url(#w20261223-04-beam)"
                className={`w20261223-04-spotlight-cone ${isFinalCurtain ? 'w20261223-04-flicker' : ''}`}
                style={{ transform: `rotate(${beamAngle}deg)` }}
              />

              {/* Gravel road horizon */}
              <line x1="12" y1="184" x2="268" y2="184" stroke="#4D544E" strokeWidth="1.2" />

              {/* Peeling wooden bench */}
              <rect x="46" y="156" width="112" height="7" fill="#5A5349" />
              <rect x="46" y="144" width="112" height="6" fill="#4A443C" />
              <rect x="54" y="163" width="4" height="21" fill="#3D3831" />
              <rect x="146" y="163" width="4" height="21" fill="#3D3831" />

              {/* Role Markers 甲 & 乙 */}
              <g opacity={activeSpeaker === '甲' ? 1 : 0.45}>
                <circle cx="72" cy="134" r="6" fill="#DFE5DC" />
                <text x="72" y="122" textAnchor="middle" fill="#DFE5DC" fontSize="11">
                  甲
                </text>
              </g>
              <g opacity={activeSpeaker === '乙' ? 1 : 0.45}>
                <circle cx="192" cy="134" r="6" fill="#E4D6C3" />
                <text x="192" y="122" textAnchor="middle" fill="#E4D6C3" fontSize="11">
                  乙
                </text>
              </g>

              {/* Blank sheet-metal signboard (Front blank / Back rusted) */}
              <g>
                <rect x="208" y="140" width="3" height="44" fill="#555B56" />
                <rect x="241" y="140" width="3" height="44" fill="#555B56" />
                <rect
                  x="202"
                  y="108"
                  width="48"
                  height="34"
                  rx="2"
                  fill={boardBack ? '#5A3A28' : '#262B28'}
                  stroke={boardBack ? '#A36744' : '#8A938A'}
                  strokeWidth="1.4"
                />
                {boardBack ? (
                  <>
                    <circle cx="216" cy="122" r="4" fill="#7D4C32" opacity="0.7" />
                    <circle cx="234" cy="130" r="6" fill="#6F412A" opacity="0.65" />
                    <text x="226" y="129" textAnchor="middle" fill="#E6C6B0" fontSize="9">
                      全锈
                    </text>
                  </>
                ) : (
                  <text x="226" y="129" textAnchor="middle" fill="#7A827A" fontSize="9">
                    空白
                  </text>
                )}

                {knockCount > 0 && (
                  <circle
                    key={`knock-${knockCount}`}
                    cx="226"
                    cy="125"
                    r="14"
                    fill="none"
                    stroke="#DCE1D7"
                    strokeWidth="1.2"
                    className="w20261223-04-knock-wave"
                  />
                )}
              </g>
            </svg>

            <div className="w20261223-04-props">
              <div className="w20261223-04-prop-card">
                <div className="w20261223-04-prop-label">甲的表</div>
                <div className="w20261223-04-prop-val tabular-nums">06:50</div>
                <div className="w20261223-04-prop-sub">上周二起停走</div>
              </div>
              <div className="w20261223-04-prop-card">
                <div className="w20261223-04-prop-label">揉皱车票</div>
                <div className="w20261223-04-prop-val tabular-nums">07:15</div>
                <div className="w20261223-04-prop-sub">未注明早晚</div>
              </div>
            </div>

            <button
              type="button"
              className="w20261223-04-board-btn"
              aria-pressed={boardBack}
              aria-label={boardBack ? '转回铁皮告示牌空白正面' : '敲击铁皮告示牌并查看生锈背面'}
              onClick={handleBoardToggle}
            >
              <span>{boardBack ? '背面：全是锈' : '铁皮告示牌：空无一字'}</span>
              <span>{boardBack ? '看正面' : '绕去背面'}</span>
            </button>
          </div>
        </aside>

        {/* Main Play Script */}
        <div className="w20261223-04-script">
          {/* Mobile Compact Cue Header */}
          <div className="w20261223-04-mobile-cue">
            <div className="w20261223-04-mobile-cue-row">
              <span>{beamLabel}</span>
              <span className="tabular-nums">表 06:50 · 票 07:15</span>
            </div>
            <button
              type="button"
              className="w20261223-04-board-btn"
              style={{ marginTop: 0 }}
              aria-pressed={boardBack}
              aria-label={boardBack ? '转回铁皮告示牌空白正面' : '敲击铁皮告示牌并查看生锈背面'}
              onClick={handleBoardToggle}
            >
              <span>{boardBack ? '告示牌背面：全是锈' : '铁皮告示牌：空无一字'}</span>
              <span>{boardBack ? '看正面' : '绕去背面'}</span>
            </button>
          </div>

          <article ref={scriptRef} aria-label="独幕剧全本">
            {article.blocks.map((block, index) => {
              const isLit = index === activeStep;
              if (block.type === 'stage') {
                return (
                  <div
                    key={`s-${index}`}
                    data-step={index}
                    className={`w20261223-04-stage-dir book-prose ${sizeClass} ${isLit ? 'is-lit' : ''}`}
                  >
                    <p>{block.text}</p>
                  </div>
                );
              }

              const parsed = parseDialogue(block.text);
              return (
                <div
                  key={`d-${index}`}
                  data-step={index}
                  className={`w20261223-04-entry w20261223-04-dialogue book-prose ${sizeClass} ${isLit ? 'is-lit' : ''}`}
                >
                  {parsed ? (
                    <p>
                      <span
                        className={`w20261223-04-speaker ${
                          parsed.speaker === '甲'
                            ? 'w20261223-04-speaker-jia'
                            : 'w20261223-04-speaker-yi'
                        }`}
                      >
                        {parsed.speaker}：
                      </span>
                      <span>{parsed.body}</span>
                    </p>
                  ) : (
                    <p>{block.text}</p>
                  )}
                </div>
              );
            })}
          </article>

          <div className="w20261223-04-curtain" aria-hidden="true">
            <span>三号站台 · 全剧终</span>
            <span className="tabular-nums">表针仍指 06:50</span>
          </div>
        </div>
      </div>
    </div>
  );
}

PlatformThreePlayWorld.editionMeta = {
  articleId: '20261223-04',
  editionBadge: '',
  editionTitle: '黑匣子路灯追光剧场版',
  fullBleed: true,
  surfaceTone: 'dark',
};

export default PlatformThreePlayWorld;
