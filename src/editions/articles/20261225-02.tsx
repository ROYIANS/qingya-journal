import { useCallback } from 'react';
import { resolveAssetPath } from '../../utils/text';
import {
  Reveal,
  readerSizeClass,
  useActiveStep,
  useMounted,
  useReducedMotion,
  useSpanProgress,
} from '../kit';
import type { ExperimentalEditionProps } from '../types';
import './20261225-02.css';

function VinylTurntable({
  rotation,
  progress,
  side,
  compact = false,
}: {
  rotation: number;
  progress: number;
  side: 'A' | 'B';
  compact?: boolean;
}) {
  if (compact) {
    return (
      <svg className="w20261225-02-mini-disc" viewBox="0 0 36 36" aria-hidden="true">
        <g transform={`rotate(${rotation.toFixed(1)} 18 18)`}>
          <circle cx="18" cy="18" r="16" fill="#161a21" stroke="#5b7aa3" strokeWidth="1" />
          <circle cx="18" cy="18" r="11" fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="0.8" />
          <circle cx="18" cy="18" r="6" fill="#194b8c" />
          <line x1="18" y1="12" x2="18" y2="15" stroke="#ffffff" strokeWidth="1.2" />
          <circle cx="18" cy="18" r="1.6" fill="#f7f9fc" />
        </g>
      </svg>
    );
  }

  // Tonearm sweeps gently from outer groove (14deg) to inner run-out groove (34deg)
  const armDeg = 14 + progress * 20;

  return (
    <svg className="w20261225-02-turntable-svg" viewBox="0 0 220 205" aria-hidden="true">
      {/* Platter base */}
      <circle cx="96" cy="104" r="88" fill="#dfe7f2" />

      {/* Rotating vinyl record */}
      <g transform={`rotate(${rotation.toFixed(1)} 96 104)`}>
        <circle cx="96" cy="104" r="83" fill="#161a21" />
        <circle cx="96" cy="104" r="74" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="0.9" />
        <circle cx="96" cy="104" r="64" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="0.9" />
        <circle cx="96" cy="104" r="53" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="0.9" />
        <circle cx="96" cy="104" r="42" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="0.9" />

        {/* Subtle spinning specular wedge */}
        <path
          d="M 96 104 L 46 38 A 83 83 0 0 1 76 24 Z"
          fill="rgba(255, 255, 255, 0.08)"
        />
        <path
          d="M 96 104 L 146 170 A 83 83 0 0 1 116 184 Z"
          fill="rgba(255, 255, 255, 0.06)"
        />

        {/* Cobalt jazz center label */}
        <circle cx="96" cy="104" r="29" fill={side === 'A' ? '#194b8c' : '#243a59'} stroke="#f7f9fc" strokeWidth="1.5" />
        <text x="96" y="96" textAnchor="middle" fontSize="8" fill="#dbe9fb" letterSpacing="1.6">
          SIDE {side}
        </text>
        <text x="96" y="117" textAnchor="middle" fontSize="6.5" fill="#bdd4f2" letterSpacing="1">
          33⅓ RPM
        </text>
        <circle cx="96" cy="104" r="3.4" fill="#f7f9fc" />
      </g>

      {/* Tonearm pivot & swinging arm */}
      <circle cx="192" cy="36" r="11" fill="#edf3fa" stroke="#8aa1bf" strokeWidth="1.5" />
      <g transform={`rotate(${armDeg.toFixed(1)} 192 36)`}>
        <line x1="192" y1="36" x2="178" y2="142" stroke="#536680" strokeWidth="3.2" strokeLinecap="round" />
        <line x1="178" y1="142" x2="165" y2="154" stroke="#194b8c" strokeWidth="4" strokeLinecap="round" />
      </g>
      <circle cx="192" cy="36" r="4" fill="#194b8c" />
    </svg>
  );
}

function MurakamiVinylEssayWorld({ article, fontSize }: ExperimentalEditionProps) {
  const mounted = useMounted();
  const reducedMotion = useReducedMotion();
  const [spanRef, progress] = useSpanProgress<HTMLDivElement>();
  const [stageRef, activeStep] = useActiveStep<HTMLDivElement>();

  const sizeClass = readerSizeClass(fontSize);
  const p = mounted ? progress : 0;
  const rotation = reducedMotion ? 0 : p * 1080;
  const currentSide: 'A' | 'B' = mounted && activeStep === 1 ? 'B' : 'A';
  const atRunout = p >= 0.95;

  const sideABlocks = article.blocks.slice(0, 6);
  const sideBBlocks = article.blocks.slice(6);

  const jumpToSide = useCallback((id: string) => {
    if (typeof document === 'undefined') return;
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  return (
    <div ref={spanRef} className="w20261225-02">
      <header className="w20261225-02-hero">
        <div className="w20261225-02-hero-inner">
          <div>
            <div className="w20261225-02-catalog">
              <span>{article.issueNumber}</span>
              <span>·</span>
              <span>LP 33⅓ RPM</span>
              <span>·</span>
              <span>SIDE A / SIDE B</span>
            </div>

            <h1 className="w20261225-02-title">{article.title}</h1>
            <p className="w20261225-02-subtitle">{article.subtitle}</p>

            <div className="w20261225-02-meta">
              <span>{article.genre}</span>
              <span>仿 {article.inspiredAuthor} · {article.inspiredWork}</span>
              <span className="tabular-nums">{article.wordCount} 字</span>
            </div>
          </div>

          <figure className="w20261225-02-sleeve-wrap">
            <div className="w20261225-02-sleeve-box">
              <div className="w20261225-02-sleeve">
                <img
                  src={resolveAssetPath(article.image)}
                  alt={article.imageCaption || article.title}
                  className="w20261225-02-sleeve-img"
                />
              </div>
              <div className="w20261225-02-peek-disc" aria-hidden="true" />
            </div>
            {article.imageCaption && (
              <figcaption className="w20261225-02-plate-cap">{article.imageCaption}</figcaption>
            )}
          </figure>
        </div>
      </header>

      <div ref={stageRef} className="w20261225-02-stage">
        <aside className="w20261225-02-turntable-rail" aria-label="黑胶唱盘与 AB 面切换">
          <div className="w20261225-02-plinth">
            <VinylTurntable rotation={rotation} progress={p} side={currentSide} />

            <div className="w20261225-02-rpm-row">
              <span>{atRunout ? '内圈 · 沙、沙' : `SIDE ${currentSide} 播放中`}</span>
              <span>{Math.round(p * 100)}%</span>
            </div>

            <nav className="w20261225-02-side-nav" aria-label="唱片 A 面与 B 面">
              <button
                type="button"
                className={`w20261225-02-side-btn ${
                  currentSide === 'A' ? 'w20261225-02-side-btn--active' : ''
                }`}
                aria-label="前往 A 面：黑咖啡与纯手工广告竞赛"
                onClick={() => jumpToSide('w20261225-02-side-a')}
              >
                <span className="w20261225-02-side-code">SIDE A · 01–06</span>
                <span className="w20261225-02-side-desc">黑咖啡、黏土指纹与顺滑感</span>
              </button>

              <button
                type="button"
                className={`w20261225-02-side-btn ${
                  currentSide === 'B' ? 'w20261225-02-side-btn--active' : ''
                }`}
                aria-label="前往 B 面：唱片店机器人与唱针内圈"
                onClick={() => jumpToSide('w20261225-02-side-b')}
              >
                <span className="w20261225-02-side-code">SIDE B · 07–11</span>
                <span className="w20261225-02-side-desc">老牛仔、唱片店机器人与长音</span>
              </button>
            </nav>
          </div>
        </aside>

        <article className="w20261225-02-stream">
          <section id="w20261225-02-side-a" data-step="0" aria-label="A 面">
            <div className="w20261225-02-side-banner">
              <span className="w20261225-02-side-title">SIDE A · 33⅓ RPM</span>
              <span className="w20261225-02-side-sub">斯坦·盖茨旧黑胶与二零二六圣诞广告反转</span>
            </div>

            <div className={`w20261225-02-prose book-prose ${sizeClass}`}>
              {sideABlocks.map((b, i) => (
                <Reveal key={`a-${i}`} as="div" variant="w20261225-02-lift" threshold={0.01}>
                  <p className={i === 0 ? 'w20261225-02-lead' : undefined}>{b.text}</p>
                </Reveal>
              ))}
            </div>
          </section>

          <section id="w20261225-02-side-b" data-step="1" aria-label="B 面">
            <div className="w20261225-02-side-banner w20261225-02-side-banner--b">
              <span className="w20261225-02-side-title">SIDE B · FLIP RECORD</span>
              <span className="w20261225-02-side-sub">旧派手艺、自我拆穿与唱针落入内圈</span>
            </div>

            <div className={`w20261225-02-prose book-prose ${sizeClass}`}>
              {sideBBlocks.map((b, i) => {
                // Global index 8 (i === 2 in Side B) is the iconic record-shop robot self-irony
                if (i === 2) {
                  return (
                    <Reveal
                      key={`b-${i}`}
                      as="aside"
                      className="w20261225-02-liner-quote"
                      variant="w20261225-02-lift"
                      threshold={0.01}
                    >
                      <div className="w20261225-02-liner-tag">LINER NOTE · 唱片店里的自我坦白</div>
                      <p>{b.text}</p>
                    </Reveal>
                  );
                }

                return (
                  <Reveal key={`b-${i}`} as="div" variant="w20261225-02-lift" threshold={0.01}>
                    <p>{b.text}</p>
                  </Reveal>
                );
              })}
            </div>

            <div className="w20261225-02-runout">
              <span>STAN GETZ · 萨克斯风最后一个长音结束</span>
              <span>内圈 · 沙、沙</span>
            </div>
          </section>
        </article>
      </div>

      <div className="w20261225-02-mobile-vinyl" aria-label="黑胶播放面">
        <span className="w20261225-02-mobile-left">
          <VinylTurntable rotation={rotation} progress={p} side={currentSide} compact />
          <span>{atRunout ? '内圈 · 沙、沙' : `SIDE ${currentSide} · 33⅓ RPM`}</span>
        </span>
        <span className="tabular-nums">{Math.round(p * 100)}%</span>
      </div>
    </div>
  );
}

MurakamiVinylEssayWorld.editionMeta = {
  articleId: '20261225-02',
  editionBadge: '',
  editionTitle: '蓝白黑胶旋转唱盘与 AB 面版',
  fullBleed: true,
  surfaceTone: 'light',
};

export default MurakamiVinylEssayWorld;
