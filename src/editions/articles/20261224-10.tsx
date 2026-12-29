import { useState } from 'react';
import type { CSSProperties } from 'react';
import {
  Reveal,
  readerSizeClass,
  useMounted,
  useReducedMotion,
  useScrollProgress,
} from '../kit';
import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';
import './20261224-10.css';

interface OnionLayer {
  r: number;
  fill: string;
  stroke: string;
  dx: number;
  dy: number;
  rot: number;
  threshold: number;
}

const ONION_LAYERS: OnionLayer[] = [
  { r: 124, fill: '#d28246', stroke: '#9f4a1d', dx: -34, dy: -22, rot: -14, threshold: 0.14 },
  { r: 105, fill: '#e5a96b', stroke: '#b45c2a', dx: 30, dy: -16, rot: 12, threshold: 0.28 },
  { r: 86, fill: '#f1cc99', stroke: '#c5783d', dx: -24, dy: 20, rot: -9, threshold: 0.42 },
  { r: 67, fill: '#f8e4c5', stroke: '#cf8e55', dx: 18, dy: 16, rot: 7, threshold: 0.56 },
  { r: 48, fill: '#fbf0de', stroke: '#d6a472', dx: -10, dy: -10, rot: -4, threshold: 0.7 },
  { r: 28, fill: '#fffaf0', stroke: '#c78a52', dx: 0, dy: 0, rot: 0, threshold: 1 },
];

function OnionReceiptsPoemWorld({ article, fontSize }: ExperimentalEditionProps) {
  const mounted = useMounted();
  const reducedMotion = useReducedMotion();
  const [onionRef, onionScroll] = useScrollProgress<HTMLElement>();
  const [receiptsRef, receiptsScroll] = useScrollProgress<HTMLElement>();
  const [extraPeel, setExtraPeel] = useState(0);

  // Split poem blocks into 4 stanzas using poem_gap boundaries (preserving every line's text!)
  const stanzas: { text: string; isGap: boolean }[][] = [];
  let current: { text: string; isGap: boolean }[] = [];
  for (const b of article.blocks) {
    const isGap = b.type === 'poem_gap';
    current.push({ text: b.text, isGap });
    if (isGap) {
      stanzas.push(current);
      current = [];
    }
  }
  if (current.length > 0) stanzas.push(current);

  const stanza1 = stanzas[0] || [];
  const stanza2 = stanzas[1] || [];
  const stanza3 = stanzas[2] || [];
  const stanza4 = stanzas[3] || [];

  // Combine scroll peel (0..1) and optional tap-to-peel steps (0..5)
  const scrollPeel = !mounted || reducedMotion ? 0.35 : Math.min(1, Math.max(0, (onionScroll - 0.1) / 0.65));
  const combinedPeel = Math.min(1, Math.max(scrollPeel, extraPeel / 5));

  const peeledLayersCount = ONION_LAYERS.filter(
    (l, i) => i < ONION_LAYERS.length - 1 && combinedPeel >= l.threshold,
  ).length;

  const fadeThermal = !mounted || reducedMotion ? 0.25 : Math.min(1, Math.max(0, (receiptsScroll - 0.15) / 0.65));

  const rootStyle = {
    '--peel': combinedPeel.toFixed(3),
    '--fade-thermal': fadeThermal.toFixed(3),
  } as CSSProperties;

  const handlePeelTap = () => {
    setExtraPeel((prev) => (prev >= 5 ? 0 : prev + 1));
  };

  return (
    <div className="w20261224-10" style={rootStyle}>
      {/* Hero: Sunlit Watercolor Kitchen Still Life */}
      <header className="w10-hero">
        <div className="w10-hero-copy">
          <div className="w10-kicker">
            {article.issueNumber} · 2026.12.24 · {article.genre}
          </div>
          <h1 className="w10-title">{article.title}</h1>
          <p className="w10-subtitle">{article.subtitle}</p>
          <div className="w10-meta">
            <span>仿 {article.inspiredAuthor} · {article.inspiredWork}</span>
            <span className="tabular-nums">{article.wordCount} 字</span>
          </div>
        </div>

        <figure className="w10-still-life">
          <img
            src={resolveAssetPath(article.image)}
            alt={article.imageCaption || article.title}
            className="w10-plate-img"
          />
          <figcaption className="w10-plate-cap">
            <span>{article.imageCaption}</span>
            <span>厨房台面 · 岁末</span>
          </figcaption>
        </figure>
      </header>

      {/* Act I: Concentric Onion Cross-Section Peeling Alongside Stanza 1 */}
      <section ref={onionRef} className="w10-onion-stage" aria-label="第一诗节：一颗洋葱">
        <div className="w10-onion-widget">
          <button
            type="button"
            className="w10-onion-btn"
            aria-label={`剥开洋葱同心层（当前已剥开 ${peeledLayersCount} 层，再剥里面还是它自己）`}
            onClick={handlePeelTap}
          >
            <svg
              className="w10-onion-svg"
              viewBox="0 0 300 300"
              role="img"
              aria-label="洋葱同心圆切面图"
            >
              {ONION_LAYERS.map((layer, idx) => {
                const factor =
                  idx === ONION_LAYERS.length - 1
                    ? 0
                    : Math.min(1, Math.max(0, (combinedPeel - layer.threshold + 0.14) / 0.24));
                const tx = reducedMotion ? layer.dx * 0.22 : layer.dx * factor;
                const ty = reducedMotion ? layer.dy * 0.22 : layer.dy * factor;
                const rot = reducedMotion ? 0 : layer.rot * factor;

                return (
                  <g
                    key={layer.r}
                    className="w10-ring"
                    style={{
                      transform: `translate(${tx.toFixed(1)}px, ${ty.toFixed(1)}px) rotate(${rot.toFixed(1)}deg)`,
                      opacity: idx === 0 ? 1 - factor * 0.28 : 1,
                    }}
                  >
                    <circle
                      cx="150"
                      cy="150"
                      r={layer.r}
                      fill={layer.fill}
                      stroke={layer.stroke}
                      strokeWidth={idx === 0 ? 2 : 1.3}
                      strokeDasharray={idx === 0 ? '14 4 6 3' : undefined}
                    />
                  </g>
                );
              })}
              <circle cx="150" cy="150" r="10" fill="#e8c394" stroke="#b95e2b" strokeWidth="1" />
            </svg>
          </button>
          <div className="w10-onion-caption tabular-nums">
            同心层已剥开 {peeledLayersCount} / 5 层 · 剥开，里面还是它自己（点按或滚动剥层）
          </div>
        </div>

        <Reveal variant="w10-cue" threshold={0.05}>
          <div className={`w10-poem book-prose ${readerSizeClass(fontSize)}`}>
            <span className="w10-stanza-label">I · 一颗洋葱</span>
            {stanza1.map((line, i) => (
              <p key={`s1-${i}`} className={line.isGap ? 'w10-stanza-end' : undefined}>
                {line.text}
              </p>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Act II: Two Serrated Thermal Paper Receipts on Kitchen Countertop */}
      <section ref={receiptsRef} className="w10-countertop" aria-label="第二与第三诗节：两张超市热敏纸发票">
        <div className="w10-receipts-wrap">
          {/* Receipt 1: October Faded Thermal Receipt */}
          <Reveal variant="w10-cue" threshold={0.05}>
            <article className="w10-receipt w10-receipt-faded" aria-label="十月褪色热敏纸小票">
              <div className="w10-receipt-head">
                <div className="w10-receipt-title">
                  <span>RECEIPT #01 · 十月</span>
                  <span>热敏纸</span>
                </div>
                <div>DATE: 2026-10-?? · 存根已淡化</div>
              </div>

              <div className={`w10-poem book-prose ${readerSizeClass(fontSize)}`}>
                {stanza2.map((line, i) => (
                  <p key={`s2-${i}`} className={line.isGap ? 'w10-stanza-end' : undefined}>
                    {line.text}
                  </p>
                ))}
              </div>

              <div className="w10-decimal-ghost" aria-hidden="true">
                <span>仅存字符 · 模糊小数点</span>
                <span className="w10-decimal-dot">.</span>
              </div>
            </article>
          </Reveal>

          {/* Receipt 2: Last Tuesday 17:00 Clear Receipt (¥36.40) */}
          <Reveal variant="w10-cue" threshold={0.05}>
            <article className="w10-receipt w10-receipt-fresh" aria-label="上周二下午五点清晰小票">
              <div className="w10-receipt-head">
                <div className="w10-receipt-title">
                  <span>RECEIPT #02 · 上周二</span>
                  <span>17:00</span>
                </div>
                <div className="w10-receipt-items" aria-hidden="true">
                  <div className="w10-receipt-row">
                    <span>青菜 × 2 把</span>
                    <span>12.00</span>
                  </div>
                  <div className="w10-receipt-row">
                    <span>鸡蛋 × 1 盒</span>
                    <span>16.50</span>
                  </div>
                  <div className="w10-receipt-row">
                    <span>垃圾袋 × 1 卷</span>
                    <span>7.90</span>
                  </div>
                </div>
              </div>

              <div className={`w10-poem book-prose ${readerSizeClass(fontSize)}`}>
                {stanza3.map((line, i) => (
                  <p key={`s3-${i}`} className={line.isGap ? 'w10-stanza-end' : undefined}>
                    {line.text}
                  </p>
                ))}
              </div>

              <div className="w10-receipt-total">
                <span>合计 / TOTAL</span>
                <span className="w10-receipt-sum">¥ 36.40</span>
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      {/* Act III: Final Stanza — Quiet Countertop Exhale */}
      <section className="w10-finale" aria-label="第四诗节：尾声">
        <Reveal variant="w10-cue" threshold={0.05}>
          <div className="w10-finale-frame">
            <div className="w10-teardrops" aria-hidden="true">
              <svg className="w10-drop-svg" viewBox="0 0 28 18" fill="none">
                <path
                  d="M7 2 C7 2 12 8.5 12 12 C12 14.8 9.8 17 7 17 C4.2 17 2 14.8 2 12 C2 8.5 7 2 7 2 Z"
                  fill="rgba(53, 103, 67, 0.2)"
                  stroke="#356743"
                  strokeWidth="1.2"
                />
                <path
                  d="M21 4 C21 4 25 9.5 25 12.5 C25 14.7 23.2 16.5 21 16.5 C18.8 16.5 17 14.7 17 12.5 C17 9.5 21 4 21 4 Z"
                  fill="rgba(185, 94, 43, 0.18)"
                  stroke="#b95e2b"
                  strokeWidth="1.2"
                />
              </svg>
              <span>IV · 懒得存档的世界</span>
            </div>

            <div className={`w10-poem book-prose ${readerSizeClass(fontSize)}`}>
              {stanza4.map((line, i) => (
                <p
                  key={`s4-${i}`}
                  className={i === stanza4.length - 1 ? 'w10-stanza-end' : undefined}
                >
                  {line.text}
                </p>
              ))}
            </div>

            <div className="w10-end-note">
              <span>仿 {article.inspiredAuthor} · {article.inspiredWork}</span>
              <span>三十六元四角 · 一把新鲜青菜</span>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}

OnionReceiptsPoemWorld.editionMeta = {
  articleId: '20261224-10',
  editionBadge: '',
  editionTitle: '剥层洋葱与两张热敏纸小票诗集版',
  fullBleed: true,
  surfaceTone: 'light',
};

export default OnionReceiptsPoemWorld;
