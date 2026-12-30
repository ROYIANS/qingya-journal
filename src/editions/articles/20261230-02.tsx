import { useState } from 'react';
import {
  Reveal,
  readerSizeClass,
  useActiveStep,
  useSpanProgress,
} from '../kit';
import type { ExperimentalEditionProps } from '../types';
import { resolveAssetPath } from '../../utils/text';
import './20261230-02.css';

function classifyBlock(text: string): 'martha' | 'jack' | 'narration' {
  const trimmed = text.trim();
  if (!trimmed.startsWith('‘') && !trimmed.startsWith('“')) {
    return 'narration';
  }
  if (trimmed.includes('玛莎')) return 'martha';
  if (trimmed.includes('杰克')) return 'jack';
  if (trimmed.includes('她说')) return 'martha';
  return 'narration';
}

const BILLS = [
  { id: 'power', label: '电力公司催缴单', tag: '黄色信封 · 逾期提醒' },
  { id: 'tire', label: '雪地胎分期收据', tag: '上月换胎 · 分期余额' },
  { id: 'clinic', label: '镇诊所 X 光片账单', tag: '锁骨拍片 · 一周加班费' },
];

const CARB_STEPS = [
  '拆开浮子室底壳',
  '递过黄铜浮子针阀',
  '裁硬纸板新垫片',
  '扳手旋紧就位',
];

function CarverKitchenBillsWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass = readerSizeClass(fontSize);
  const [rootRef, progress] = useSpanProgress<HTMLDivElement>();
  const [bodyRef, activeStep] = useActiveStep<HTMLDivElement>();
  const [wrenchClicks, setWrenchClicks] = useState(0);

  // Carburetor assembly progress tied to actual story beats (blocks 0..16)
  const carbStage =
    activeStep >= 15 || wrenchClicks >= 2
      ? 4
      : activeStep >= 10
        ? 3
        : activeStep >= 8
          ? 2
          : activeStep >= 0
            ? 1
            : 0;

  // Bills stacked neatly under the coffee tin at the ending (block 16)
  const billsStacked = activeStep >= 16 || progress > 0.92;
  const dripCount = Math.max(1, Math.round(progress * 42));

  return (
    <div className="w20261230-02" ref={rootRef}>
      {/* HERO: Cold Fluorescent Kitchen Table */}
      <header className="w20261230-02-hero">
        <div className="w20261230-02-tube-glow" aria-hidden="true" />
        <div className="w20261230-02-hero-wrap">
          <div className="w20261230-02-newspaper-strip">
            <span>DEC 30 · 22:15 · -17°C</span>
            <span>FORD F-150 (1998) · 厨房旧报纸工作台</span>
            <span className="tabular-nums">水槽滴水 · 第 {dripCount} 滴</span>
          </div>

          <div className="w20261230-02-hero-grid">
            <div className="w20261230-02-hero-copy">
              <h1 className="w20261230-02-title">{article.title}</h1>
              <p className="w20261230-02-subtitle">{article.subtitle}</p>
              <p className="w20261230-02-excerpt">{article.excerpt}</p>
              <div className="w20261230-02-meta">
                <span>仿 {article.inspiredAuthor}</span>
                <span>{article.inspiredWork}</span>
                <span className="tabular-nums">{article.wordCount} 字</span>
              </div>
            </div>

            <figure className="w20261230-02-figure">
              <div className="w20261230-02-photo-wrap">
                <img
                  src={resolveAssetPath(article.image)}
                  alt={article.imageCaption || article.title}
                  className="w20261230-02-photo"
                />
                <span className="w20261230-02-oil-stain" aria-hidden="true" />
              </div>
              {article.imageCaption && (
                <figcaption className="w20261230-02-caption">
                  {article.imageCaption}
                </figcaption>
              )}
            </figure>
          </div>
        </div>
      </header>

      {/* THREE-LANE TABLETOP: Left Carburetor | Center Dialogue & Prose | Right Bills */}
      <section className="w20261230-02-tabletop" ref={bodyRef}>
        {/* Left Bench: Jack's Carburetor */}
        <aside className="w20261230-02-bench" aria-label="杰克的化油器零件台">
          <div className="w20261230-02-panel">
            <div className="w20261230-02-panel-head">
              <span>杰克一侧 · 化油器</span>
              <span className="tabular-nums">{carbStage}/4</span>
            </div>

            <svg
              className="w20261230-02-carb-svg"
              viewBox="0 0 180 110"
              role="img"
              aria-hidden="true"
            >
              {/* Newspaper oil patch */}
              <ellipse cx="90" cy="64" rx="74" ry="34" fill="rgba(10,12,14,0.45)" />
              {/* Float bowl base */}
              <rect
                x="42"
                y="46"
                width="96"
                height="40"
                rx="4"
                fill="#2b3138"
                stroke="#6b7784"
                strokeWidth="1.5"
              />
              {/* Cardboard gasket */}
              <rect
                x="40"
                y="40"
                width="100"
                height="6"
                fill={carbStage >= 3 ? '#b59260' : 'rgba(181,146,96,0.22)'}
              />
              {/* Brass needle valve */}
              <g
                style={{
                  transform: carbStage >= 2 ? 'translateY(0px)' : 'translateY(-14px)',
                  transition: 'transform 0.5s ease',
                }}
              >
                <rect x="85" y="20" width="10" height="24" rx="2" fill="#d4a553" />
                <polygon points="85,44 95,44 90,54" fill="#e5be75" />
              </g>
              {/* Top seal indicator */}
              <circle
                cx="126"
                cy="66"
                r="6"
                fill={carbStage >= 4 ? '#7da98c' : '#58626d'}
              />
            </svg>

            <ul className="w20261230-02-checklist">
              {CARB_STEPS.map((label, idx) => (
                <li key={label} className={idx < carbStage ? 'is-done' : ''}>
                  <span className="w20261230-02-bullet" aria-hidden="true" />
                  <span>{label}</span>
                </li>
              ))}
            </ul>

            <button
              type="button"
              className="w20261230-02-wrench-btn"
              onClick={() => setWrenchClicks((c) => c + 1)}
              aria-label="拧紧化油器黄铜针阀"
            >
              {carbStage >= 4
                ? '针阀已就位 · 明日拧钥匙能响'
                : wrenchClicks > 0
                  ? '再拧半圈 · 涂密封胶'
                  : '用扳手旋紧针阀'}
            </button>
          </div>
        </aside>

        {/* Center Narrative & Sparing Dialogue */}
        <article className={`w20261230-02-prose book-prose ${sizeClass}`}>
          {article.blocks.map((block, idx) => {
            const role = classifyBlock(block.text);
            const isClosing = idx === article.blocks.length - 1;
            return (
              <div
                key={`cv-${idx}`}
                data-step={idx}
                className={`w20261230-02-block w20261230-02-role-${role} ${isClosing ? 'w20261230-02-closing-block' : ''}`}
              >
                {role !== 'narration' && (
                  <span className="w20261230-02-speaker" aria-hidden="true">
                    {role === 'martha' ? '玛莎 · 圆珠笔' : '杰克 · 扳手'}
                  </span>
                )}
                <Reveal as="p" variant="w20261230-02-rise" threshold={0.02}>
                  {block.text}
                </Reveal>
              </div>
            );
          })}
        </article>

        {/* Right Bench: Martha's Bills */}
        <aside className="w20261230-02-bills" aria-label="玛莎一侧的岁末账单">
          <div className={`w20261230-02-panel ${billsStacked ? 'is-stacked' : ''}`}>
            <div className="w20261230-02-panel-head">
              <span>玛莎一侧 · 信封叠</span>
              <span className="w20261230-02-sum tabular-nums">$3,400+</span>
            </div>

            <div className="w20261230-02-bill-stack">
              {BILLS.map((bill, idx) => (
                <div
                  key={bill.id}
                  className="w20261230-02-bill"
                  style={{ '--bidx': idx } as React.CSSProperties}
                >
                  <div className="w20261230-02-bill-name">{bill.label}</div>
                  <div className="w20261230-02-bill-tag">{bill.tag}</div>
                </div>
              ))}
            </div>

            <div className="w20261230-02-tin-status">
              {billsStacked
                ? '已叠齐 · 压在空咖啡罐底下'
                : '圆珠笔在信封背面咔哒戳着'}
            </div>
          </div>

          <div className="w20261230-02-sink-card" aria-hidden="true">
            <span className="w20261230-02-sink-drop" />
            <span>水槽水龙头 · 一下，又一下</span>
          </div>
        </aside>
      </section>
    </div>
  );
}

CarverKitchenBillsWorld.editionMeta = {
  articleId: '20261230-02',
  editionBadge: '',
  editionTitle: '厨房化油器与账单对桌版',
  fullBleed: true,
  surfaceTone: 'dark' as const,
};

export default CarverKitchenBillsWorld;
