import { useCallback, useState } from 'react';
import {
  Reveal,
  readerSizeClass,
  useActiveStep,
  usePointer,
  useReducedMotion,
  useSpanProgress,
} from '../kit';
import type { ExperimentalEditionProps } from '../types';
import { resolveAssetPath } from '../../utils/text';
import './20261231-01.css';

const RADISH_STAGES = [
  { item: '大棚冬白萝卜', status: '连刀切片 · 霜染微泛白' },
  { item: '老毛竹悬竹竿', status: '冷风生吹 · 紧收水分' },
  { item: '朝天红辣椒串', status: '通红如玛瑙 · 挂满挑楼' },
  { item: '松木灶膛炊烟', status: '缕缕出黑瓦 · 香气入江' },
];

function ShenCongwenFerryWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass = readerSizeClass(fontSize);
  const reduced = useReducedMotion();
  const [rootRef, progress] = useSpanProgress<HTMLDivElement>();
  const [bodyRef, activeStep] = useActiveStep<HTMLDivElement>();
  const [pierRef, pointer] = usePointer<HTMLDivElement>();

  const [bellRings, setBellRings] = useState(0);

  const ringBell = useCallback(() => {
    setBellRings((prev) => prev + 1);
  }, []);

  const tensionPercent = Math.round(progress * 100);
  const ferryStage =
    progress < 0.3
      ? '南岸系缆 · 晨雾笼罩'
      : progress < 0.7
        ? '中流分水 · 木对子轧过'
        : '抵靠北岸 · 活结挽桩';

  const overlayX = pointer.active && !reduced ? `${(pointer.x * 100).toFixed(1)}%` : '50%';
  const overlayY = pointer.active && !reduced ? `${(pointer.y * 100).toFixed(1)}%` : '50%';

  return (
    <div className="w20261231-01" ref={rootRef}>
      {/* HERO SECTION */}
      <header className="w20261231-01-hero">
        <div className="w20261231-01-hero-inner">
          <div className="w20261231-01-hero-text">
            <div className="w20261231-01-folio">
              <span className="w20261231-01-chop">冬月廿三</span>
              <span>数九交二九 · 酉水渡口</span>
              <span>{article.genre}</span>
            </div>

            <h1 className="w20261231-01-title">{article.title}</h1>
            <p className="w20261231-01-subtitle">{article.subtitle}</p>

            <blockquote className="w20261231-01-lead">{article.excerpt}</blockquote>

            <div className="w20261231-01-meta">
              <span>仿 {article.inspiredAuthor}</span>
              <span>{article.inspiredWork}</span>
              <span className="tabular-nums">{article.wordCount} 字</span>
            </div>
          </div>

          <figure className="w20261231-01-pier-frame" ref={pierRef}>
            <img
              src={resolveAssetPath(article.image)}
              alt={article.imageCaption || article.title}
              className="w20261231-01-pier-img"
              width={1344}
              height={756}
              loading="eager"
            />
            <div
              className="w20261231-01-pier-overlay"
              style={
                {
                  '--px': overlayX,
                  '--py': overlayY,
                } as React.CSSProperties
              }
            />
            <figcaption className="w20261231-01-pier-caption">
              <span>{article.imageCaption}</span>
              <span className="tabular-nums">酉水水落两丈</span>
            </figcaption>
          </figure>
        </div>
      </header>

      {/* RIVERSIDE TENSION BAR */}
      <aside className="w20261231-01-tension-bar" aria-label="酉水渡江缆绳张力计">
        <div className="w20261231-01-tension-inner">
          <div className="w20261231-01-tension-status">
            <span>
              渡船水程：<strong>{ferryStage}</strong>
            </span>
            <div className="w20261231-0 rope-meter">
              <span className="tabular-nums">缆绳张力 {tensionPercent}%</span>
              <div className="w20261231-01-rope-track">
                <div
                  className="w20261231-01-rope-fill"
                  style={{ width: `${Math.min(100, Math.max(8, tensionPercent))}%` }}
                />
              </div>
            </div>
          </div>

          <button
            type="button"
            className="w20261231-01-bell-btn"
            onClick={ringBell}
            aria-label="系紧渡船麻缆并轻扣老铜钟"
          >
            <span>扣紧枣木对子</span>
            <span className="tabular-nums">（扣缆 {bellRings} 次）</span>
          </button>
        </div>
      </aside>

      {/* BODY: STILT ASIDE & PROSE */}
      <section className="w20261231-01-body">
        <aside className="w20261231-01-stilt-aside" aria-label="吊脚楼岁暮风物">
          <div className="w20261231-01-stilt-sticky">
            <div className="w20261231-01-stilt-card">
              <div className="w20261231-01-card-title">
                <span>吊脚楼檐角风物</span>
                <span>冬月廿三</span>
              </div>

              <div className="w20261231-01-radish-rack">
                {RADISH_STAGES.map((st, idx) => (
                  <div key={st.item} className="w20261231-01-rack-item">
                    <div>
                      <span
                        className={`w20261231-01-rack-dot ${idx === 2 ? 'is-chili' : ''}`}
                        aria-hidden="true"
                      />
                      <strong>{st.item}</strong>
                    </div>
                    <span>{st.status}</span>
                  </div>
                ))}
              </div>

              <div className="w20261231-01-river-log">
                <p>
                  老水手言：‘翻什么年哦，水还是往常德那头淌，凡人唯有把手里的麻绳攥结实。’
                </p>
              </div>
            </div>
          </div>
        </aside>

        <article className={`w20261231-01-prose book-prose ${sizeClass}`} ref={bodyRef}>
          {article.blocks.map((block, idx) => (
            <div
              key={`scw-${idx}`}
              data-step={idx}
              className={`w20261231-01-block ${activeStep === idx ? 'is-reading-focus' : ''}`}
            >
              <Reveal as="p" variant="w20261231-01-rise" threshold={0.03}>
                {block.text}
              </Reveal>
            </div>
          ))}
        </article>
      </section>

      {/* CLOSING STAMP */}
      <footer className="w20261231-01-colophon-stamp" aria-label="岁末酉水沉思">
        <div className="w20261231-01-stamp-box">
          <div className="w20261231-01-stamp-seal">· 酉水渡船记事结语 ·</div>
          <p className="w20261231-01-stamp-text">
            渡客散尽了，只有那截湿透的麻缆，依旧绷在江水与老树之间，静静受着两岸的风。
          </p>
        </div>
      </footer>
    </div>
  );
}

ShenCongwenFerryWorld.editionMeta = {
  articleId: '20261231-01',
  editionBadge: '',
  editionTitle: '酉水寒渡与白萝卜干岁暮风物版',
  fullBleed: true,
  surfaceTone: 'light' as const,
};

export default ShenCongwenFerryWorld;
