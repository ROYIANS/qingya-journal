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
import './20261230-01.css';

interface SpoonPhase {
  label: string;
  place: string;
  state: string;
}

const SPOON_PHASES: SpoonPhase[] = [
  { label: '沉水 · 咬手', place: '江南冬晨 · 青瓷盆底', state: '06:30 · 水凉彻骨，柄上忍冬刻花磨平半厘' },
  { label: '裁片 · 算筹', place: '街市橱窗 · 二进制岁末', state: '日历裁成三百六十五片，肉身暗哑难以折算' },
  { label: '捞出 · 青晕', place: '乌镇铜铫 → 曼哈顿东九街', state: '十块钱称一磅旧刀叉，独挑这一把轻而自持' },
  { label: '异乡 · 清点', place: '百老汇雪夜 · 煤油取暖器', state: '广厦锦衣随风去，犹存一笔、两卷与小银匙' },
  { label: '自持 · 体面', place: '百年街道 · 晨御寒暮敛神', state: '希望向外，体面向内：拭亮窗玻璃与昨夜器皿' },
  { label: '拭干 · 暗光', place: '粗亚麻布 · 运河慢水', state: '吸干水珠，银质浮出不刺眼的柔和暗光' },
  { label: '合盒 · 完满', place: '丝绒小盒 · 锁扣微响', state: '咔哒一声收回盒中，心智尚无锈迹' },
];

function MuXinSilverSpoonWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass = readerSizeClass(fontSize);
  const reduced = useReducedMotion();
  const [rootRef, progress] = useSpanProgress<HTMLDivElement>();
  const [stepsRef, activeStep] = useActiveStep<HTMLDivElement>();
  const [basinRef, pointer] = usePointer<HTMLDivElement>();

  const [chimeRing, setChimeRing] = useState(0);
  const [showFiligree, setShowFiligree] = useState(false);

  const triggerChime = useCallback(() => {
    setChimeRing((c) => c + 1);
    setShowFiligree((prev) => !prev);
  }, []);

  const phaseIdx = Math.min(SPOON_PHASES.length - 1, Math.max(0, activeStep));
  const currentPhase = SPOON_PHASES[phaseIdx];

  // Physical silver sheen evolves with reading progress: wet -> tarnished -> linen-dried -> boxed
  const stageCode =
    progress < 0.28
      ? 'submerged'
      : progress < 0.58
        ? 'tarnish'
        : progress < 0.86
          ? 'dried'
          : 'boxed';

  const rippleX = pointer.active && !reduced ? `${(pointer.x * 100).toFixed(1)}%` : '52%';
  const rippleY = pointer.active && !reduced ? `${(pointer.y * 100).toFixed(1)}%` : '62%';

  return (
    <div
      className={`w20261230-01 w20261230-01-stage-${stageCode}`}
      ref={rootRef}
    >
      {/* HERO: Asymmetric Celadon Basin Split */}
      <header className="w20261230-01-hero">
        <div className="w20261230-01-hero-inner">
          <div className="w20261230-01-hero-text">
            <div className="w20261230-01-folio">
              <span className="w20261230-01-chop">冬月廿二</span>
              <span>一九第九日 · 06:30</span>
              <span>{article.genre}</span>
            </div>

            <h1 className="w20261230-01-title">{article.title}</h1>
            <p className="w20261230-01-subtitle">{article.subtitle}</p>

            <blockquote className="w20261230-01-lead">
              {article.excerpt}
            </blockquote>

            <div className="w20261230-01-meta">
              <span>仿 {article.inspiredAuthor}</span>
              <span>{article.inspiredWork}</span>
              <span className="tabular-nums">{article.wordCount} 字</span>
            </div>
          </div>

          <figure className="w20261230-01-basin-figure">
            <div
              className="w20261230-01-basin-frame"
              ref={basinRef}
              style={
                {
                  '--rx': rippleX,
                  '--ry': rippleY,
                } as React.CSSProperties
              }
            >
              <img
                src={resolveAssetPath(article.image)}
                alt={article.imageCaption || article.title}
                className="w20261230-01-basin-img"
              />
              <div
                className={`w20261230-01-water-sheen ${pointer.active && !reduced ? 'is-rippling' : ''}`}
                aria-hidden="true"
              />
              <span className="w20261230-01-water-hint" aria-hidden="true">
                {pointer.active ? '水波漾开 · 冷水咬手' : '轻拂盆面 · 观冷水银光'}
              </span>
            </div>
            {article.imageCaption && (
              <figcaption className="w20261230-01-caption">
                <span>{article.imageCaption}</span>
                <span>乌镇 · 东九街</span>
              </figcaption>
            )}
          </figure>
        </div>
      </header>

      {/* BODY: Two-column editorial stage (Sticky Silver Spoon Artifact + Prose) */}
      <section className="w20261230-01-stage" ref={stepsRef}>
        <aside className="w20261230-01-rail" aria-label="旧银匙器物状态">
          <div className="w20261230-01-artifact-card">
            <div className="w20261230-01-artifact-head">
              <span className="w20261230-01-artifact-kicker">器物清点 · SILVER SPOON</span>
              <span className="w20261230-01-artifact-pct tabular-nums">
                {Math.round(progress * 100)}%
              </span>
            </div>

            <button
              type="button"
              className={`w20261230-01-spoon-btn ${showFiligree ? 'is-filigree' : ''}`}
              onClick={triggerChime}
              aria-label="轻叩银匙听丁冬瓷瓯清响，并细观柄上缠枝忍冬刻花"
            >
              <svg
                className="w20261230-01-spoon-svg"
                viewBox="0 0 220 96"
                role="img"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="mx-silver-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop
                      offset="0%"
                      stopColor={
                        stageCode === 'tarnish'
                          ? '#7B808E'
                          : stageCode === 'dried'
                            ? '#D8DFDD'
                            : '#B7C4C1'
                      }
                    />
                    <stop
                      offset="52%"
                      stopColor={stageCode === 'boxed' ? '#E6E2D8' : '#F4F7F6'}
                    />
                    <stop
                      offset="100%"
                      stopColor={stageCode === 'tarnish' ? '#5E6470' : '#8E9B98'}
                    />
                  </linearGradient>
                </defs>
                {/* Chime ripple rings */}
                <circle
                  key={`ring-a-${chimeRing}`}
                  cx="52"
                  cy="48"
                  r="24"
                  className={`w20261230-01-chime-ring ${chimeRing > 0 ? 'is-ping' : ''}`}
                />
                <circle
                  key={`ring-b-${chimeRing}`}
                  cx="52"
                  cy="48"
                  r="36"
                  className={`w20261230-01-chime-ring w20261230-01-chime-ring-b ${chimeRing > 0 ? 'is-ping' : ''}`}
                />
                {/* Spoon bowl */}
                <ellipse
                  cx="52"
                  cy="48"
                  rx="36"
                  ry="20"
                  fill="url(#mx-silver-grad)"
                  stroke="#5B6966"
                  strokeWidth="1.2"
                />
                <ellipse
                  cx="50"
                  cy="46"
                  rx="26"
                  ry="12"
                  fill="none"
                  stroke="rgba(255,255,255,0.65)"
                  strokeWidth="1"
                />
                {/* Spoon stem */}
                <path
                  d="M 88 45 C 122 44, 156 42, 198 39 C 206 38.5, 208 57.5, 198 57 C 156 54, 122 52, 88 51 Z"
                  fill="url(#mx-silver-grad)"
                  stroke="#5B6966"
                  strokeWidth="1.2"
                />
                {/* Worn honeysuckle filigree along handle */}
                <path
                  d="M 118 48 Q 130 43, 142 48 T 166 48 T 192 48"
                  fill="none"
                  stroke={showFiligree ? '#385C56' : 'rgba(91,105,102,0.28)'}
                  strokeWidth={showFiligree ? '1.5' : '0.85'}
                  strokeDasharray={showFiligree ? 'none' : '3 3'}
                />
              </svg>
              <span className="w20261230-01-spoon-action">
                {showFiligree ? '缠枝忍冬残纹 · 触瓷「丁冬」' : '轻叩银匙 · 显露旧刻花'}
              </span>
            </button>

            <div className="w20261230-01-phase-box">
              <div className="w20261230-01-phase-badge">{currentPhase.label}</div>
              <div className="w20261230-01-phase-place">{currentPhase.place}</div>
              <p className="w20261230-01-phase-note">{currentPhase.state}</p>
            </div>

            <ol className="w20261230-01-steps-mini" aria-hidden="true">
              {SPOON_PHASES.map((ph, idx) => (
                <li
                  key={ph.label}
                  className={idx === phaseIdx ? 'is-active' : idx < phaseIdx ? 'is-past' : ''}
                >
                  <span className="w20261230-01-step-dot" />
                  <span>{ph.label}</span>
                </li>
              ))}
            </ol>
          </div>
        </aside>

        <article className={`w20261230-01-prose book-prose ${sizeClass}`}>
          {article.blocks.map((block, idx) => {
            const marginNote =
              idx === 2
                ? '乌镇冬晨 · 铜铫杭菊茶 → 曼哈顿东九街红砖公寓'
                : idx === 4
                  ? '一九二六 · 一九八六 · 二零二六'
                  : idx === 5
                    ? '粗亚麻布吸干水珠 · 运河慢水抚平涟漪'
                    : null;

            return (
              <div key={`mx-p-${idx}`} data-step={idx} className="w20261230-01-para-wrap">
                {marginNote && (
                  <div className="w20261230-01-inline-note" aria-hidden="true">
                    <span>{marginNote}</span>
                  </div>
                )}
                <Reveal
                  as="p"
                  variant="w20261230-01-rise"
                  className={idx === 0 ? 'w20261230-01-dropcap' : undefined}
                  threshold={0.02}
                >
                  {block.text}
                </Reveal>
              </div>
            );
          })}
        </article>
      </section>

      {/* CLOSING: Velvet Box Lid Closure */}
      <section className="w20261230-01-velvet-close" aria-label="丝绒小盒收束">
        <div className="w20261230-01-velvet-box">
          <span className="w20261230-01-velvet-clasp" aria-hidden="true" />
          <div className="w20261230-01-velvet-label">VELVET CASE · LOCKED</div>
          <p className="w20261230-01-velvet-line">
            只要心智尚无锈迹，这便是不可剥夺的完满。
          </p>
        </div>
      </section>
    </div>
  );
}

MuXinSilverSpoonWorld.editionMeta = {
  articleId: '20261230-01',
  editionBadge: '',
  editionTitle: '青瓷冷水银匙清点版',
  fullBleed: true,
  surfaceTone: 'light' as const,
};

export default MuXinSilverSpoonWorld;
