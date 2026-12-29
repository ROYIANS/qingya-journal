import type { CSSProperties } from 'react';
import {
  Reveal,
  readerSizeClass,
  useActiveStep,
  useMounted,
  usePointer,
  useReducedMotion,
  useScrollProgress,
  useSpanProgress,
} from '../kit';
import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';
import './20261224-06.css';

const FRAME_LABELS = [
  '贺岁排片',
  '认命乐呵',
  '掏钱买票',
  '鞋里沙子',
  '情绪代工',
  '走出商场',
  '年度画像',
  '散场清醒',
];

function SiliconValleyCinemaWorld({ article, fontSize }: ExperimentalEditionProps) {
  const mounted = useMounted();
  const reducedMotion = useReducedMotion();
  const [rootRef, spanProgress] = useSpanProgress<HTMLDivElement>();
  const [heroRef, pointer] = usePointer<HTMLElement>();
  const [plateRef, plateProgress] = useScrollProgress<HTMLDivElement>();
  const [stepsRef, activeStep] = useActiveStep<HTMLDivElement>();

  // Hero velvet curtains glide open on early scroll (0 -> 0.22)
  const curtainOpen = reducedMotion || !mounted ? 0 : Math.min(1, spanProgress / 0.22);

  // House lights gradually come up after Reel 2 begins (0.58 -> 0.94)
  const houseLights =
    reducedMotion || !mounted ? 0.2 : Math.min(1, Math.max(0, (spanProgress - 0.55) / 0.38));

  // Mid-article proscenium curtains part wide open once plate approaches viewport center
  // On SSR / reduced motion they stay wide open (only thin velvet framing on edges)
  const plateCurtainShift =
    !mounted || reducedMotion
      ? 86
      : 32 + Math.min(1, Math.max(0, (plateProgress - 0.08) / 0.34)) * 56;

  const phaseLabel =
    activeStep <= 3
      ? '第一场 · 暗场放映'
      : activeStep <= 5
        ? '第二场 · 情绪代工厂'
        : '场灯大亮 · 散场清醒';

  const houseLightPercent = Math.round(houseLights * 100);

  const rootStyle = {
    '--curtain-open': curtainOpen.toFixed(3),
    '--house-lights': houseLights.toFixed(3),
    '--beam-x': reducedMotion ? '0.5' : pointer.x.toFixed(3),
    '--beam-y': reducedMotion ? '0.25' : pointer.y.toFixed(3),
  } as CSSProperties;

  const jumpToFrame = (idx: number) => {
    const root = stepsRef.current;
    if (!root) return;
    const el = root.querySelector<HTMLElement>(`[data-step="${idx}"]`);
    if (el) {
      el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'center' });
    }
  };

  const reelOne = article.blocks.slice(0, 4);
  const reelTwo = article.blocks.slice(4);

  return (
    <div ref={rootRef} className="w20261224-06" style={rootStyle}>
      <div className="w06-house-glow" aria-hidden="true" />

      {/* Opening 2.39:1 Proscenium Screen */}
      <header ref={heroRef} className="w06-hero">
        <div className="w06-booth-lens" aria-hidden="true" />
        <div className="w06-projector-cone" aria-hidden="true" />

        <div className="w06-proscenium">
          <div className="w06-proscenium-crest" aria-hidden="true">
            <span className="w06-crest-rule" />
            <span>CINEMASCOPE 2.39:1 · DOUBLE FEATURE · {article.issueNumber}</span>
            <span className="w06-crest-rule" />
          </div>

          <div className="w06-screen-frame">
            <div className="w06-valance" aria-hidden="true" />
            <div className="w06-curtain w06-curtain-left" aria-hidden="true" />
            <div className="w06-curtain w06-curtain-right" aria-hidden="true" />

            <div className="w06-screen-inner">
              <div className="w06-double-bill">
                <span>第一场 · 末日连映</span>
                <span className="w06-bill-dot" aria-hidden="true" />
                <span>第二场 · 硅谷示众</span>
                <span className="w06-bill-dot" aria-hidden="true" />
                <span>2026.12.24</span>
              </div>

              <h1 className="w06-title">{article.title}</h1>
              <p className="w06-subtitle">{article.subtitle}</p>

              <div className="w06-aspect-strip">
                <span>仿 {article.inspiredAuthor} · {article.inspiredWork}</span>
                <span>{article.genre}</span>
                <span className="tabular-nums">{article.wordCount} 字</span>
              </div>
            </div>
          </div>
        </div>

        {/* Vintage Perforated Ticket Stub */}
        <div className="w06-ticket" aria-label="电影票根信息">
          <div className="w06-ticket-main">
            <span className="w06-ticket-label">ADMIT ONE · 贺岁档</span>
            <span className="w06-ticket-meta">
              {article.category} · {article.genre}
            </span>
            <span className="w06-ticket-meta">仿 {article.inspiredAuthor}</span>
          </div>
          <div className="w06-ticket-stub">
            <span>2026.12.24 · 1 号厅</span>
            <span className="w06-ticket-seat tabular-nums">7 排 12 座</span>
          </div>
        </div>
      </header>

      {/* Main Auditorium with Sticky 35mm Sprocket Rail */}
      <div ref={stepsRef}>
        <section className="w06-auditorium" aria-label="第一场正文">
          <aside className="w06-filmrail" aria-label="放映胶片进度">
            <div className="w06-rail-head">35MM REEL · 场次</div>
            <div className="w06-rail-phase">{phaseLabel}</div>
            <nav className="w06-frames" aria-label="段落帧跳转">
              {FRAME_LABELS.map((label, idx) => (
                <button
                  key={label}
                  type="button"
                  className={`w06-frame-btn ${activeStep === idx ? 'is-active' : ''}`}
                  aria-label={`跳至第 ${idx + 1} 帧：${label}`}
                  aria-current={activeStep === idx ? 'step' : undefined}
                  onClick={() => jumpToFrame(idx)}
                >
                  <span className="w06-frame-num">0{idx + 1}</span>
                  <span className="w06-frame-tag">{label}</span>
                </button>
              ))}
            </nav>
            <div className="w06-dimmer-readout">
              <div className="tabular-nums">场灯亮度 · {houseLightPercent}%</div>
              <div className="w06-dimmer-bar" aria-hidden="true">
                <div
                  className="w06-dimmer-fill"
                  style={{ transform: `scaleX(${Math.max(0.08, houseLights)})` }}
                />
              </div>
            </div>
          </aside>

          <article className={`w06-column w06-prose book-prose ${readerSizeClass(fontSize)}`}>
            <div className="w06-reel-marker" aria-hidden="true">
              <span>REEL 01 · 暗场放映</span>
              <span className="w06-reel-line" />
              <span className="tabular-nums">01 — 04</span>
            </div>

            {reelOne.map((b, idx) => (
              <Reveal key={`r1-${idx}`} variant="w06-cue" threshold={0.05}>
                <p
                  data-step={idx}
                  className={idx === 0 ? 'w06-lead-p' : undefined}
                >
                  {b.text}
                </p>
              </Reveal>
            ))}
          </article>
        </section>

        {/* Widescreen Intermission Proscenium Plate */}
        <section ref={plateRef} className="w06-plate-stage" aria-label="老影院银幕插图">
          <div className="w06-plate-shell">
            <figure>
              <div className="w06-plate-viewport">
                <img
                  src={resolveAssetPath(article.image)}
                  alt={article.imageCaption || article.title}
                  className="w06-plate-img"
                />
                <div
                  className="w06-plate-drape w06-plate-drape-l"
                  style={{ transform: `translateX(-${plateCurtainShift.toFixed(1)}%)` }}
                  aria-hidden="true"
                />
                <div
                  className="w06-plate-drape w06-plate-drape-r"
                  style={{ transform: `translateX(${plateCurtainShift.toFixed(1)}%)` }}
                  aria-hidden="true"
                />
              </div>
              <figcaption className="w06-plate-caption-bar">
                <span>{article.imageCaption}</span>
                <span className="w06-plate-ratio">ANAMORPHIC · 幕布随滚动开合</span>
              </figcaption>
            </figure>

            <div className="w06-subtitle-bar" aria-label="文中金句字幕">
              <blockquote>
                “在银幕上，所有模糊不清的焦虑都被捏成了具体的、有鼻子有眼的活人——电影院就成了最便宜的情绪代工厂。”
              </blockquote>
            </div>
          </div>
        </section>

        {/* Reel 2: House Lights Coming Up */}
        <section className="w06-auditorium" aria-label="第二场与散场正文">
          <aside className="w06-filmrail" aria-label="散场照明状态">
            <div className="w06-rail-head">REEL 02 · 散场</div>
            <div className="w06-rail-phase">
              {houseLights > 0.55 ? '场灯大亮 · 走出影院' : '字幕升起 · 准备散场'}
            </div>
            <div className="w06-dimmer-readout">
              <div className="tabular-nums">红绒座椅照明 · {houseLightPercent}%</div>
              <div className="w06-dimmer-bar" aria-hidden="true">
                <div
                  className="w06-dimmer-fill"
                  style={{ transform: `scaleX(${Math.max(0.08, houseLights)})` }}
                />
              </div>
            </div>
          </aside>

          <article className={`w06-column w06-prose book-prose ${readerSizeClass(fontSize)}`}>
            <div className="w06-reel-marker" aria-hidden="true">
              <span>REEL 02 · 场灯大亮</span>
              <span className="w06-reel-line" />
              <span className="tabular-nums">05 — 08</span>
            </div>

            {reelTwo.map((b, idx) => (
              <Reveal key={`r2-${idx}`} variant="w06-cue" threshold={0.05}>
                <p data-step={idx + 4}>{b.text}</p>
              </Reveal>
            ))}

            <div className="w06-exit-band">
              <span className="w06-exit-sign">
                <span className="w06-exit-lamp" aria-hidden="true" />
                EXIT · 安全出口 · 本场放映结束
              </span>
              <span className="w06-exit-note">
                仿 {article.inspiredAuthor}《沉默的大多数》
              </span>
            </div>
          </article>
        </section>
      </div>
    </div>
  );
}

SiliconValleyCinemaWorld.editionMeta = {
  articleId: '20261224-06',
  editionBadge: '',
  editionTitle: '宽银幕双场放映与散场场灯版',
  fullBleed: true,
  surfaceTone: 'dark',
};

export default SiliconValleyCinemaWorld;
