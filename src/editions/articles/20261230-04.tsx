import { useState } from 'react';
import {
  Reveal,
  readerSizeClass,
  useActiveStep,
  useSpanProgress,
} from '../kit';
import type { ExperimentalEditionProps } from '../types';
import { resolveAssetPath } from '../../utils/text';
import './20261230-04.css';

const ILLUSION_LEDGER = [
  {
    slogan: '通用智能元年 · 羽化登仙',
    reality: '老孙露在破线手套外冻肿的紫红手指',
    step: 1,
  },
  {
    slogan: '词元翻十倍 · 熔化雪山',
    reality: '永定门外拉一车炭，抵不上一杯跨年特调',
    step: 2,
  },
  {
    slogan: '辞旧迎新 · 摔门换客栈',
    reality: '旧债不因公历翻页而免，脚印犹在泥潭',
    step: 3,
  },
  {
    slogan: '换新算法 · 陈疾不药而愈',
    reality: '技术原是死的，活的只有操弄技术的人心',
    step: 4,
  },
];

function LuXunStudyLampWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass = readerSizeClass(fontSize);
  const [rootRef, progress] = useSpanProgress<HTMLDivElement>();
  const [bodyRef, activeStep] = useActiveStep<HTMLDivElement>();
  const [coalFed, setCoalFed] = useState(0);

  const struckCount = Math.min(
    ILLUSION_LEDGER.length,
    ILLUSION_LEDGER.filter((item) => activeStep >= item.step || progress > item.step * 0.19)
      .length,
  );

  return (
    <div
      className={`w20261230-04 ${coalFed > 0 ? 'w20261230-04-stoked' : ''}`}
      ref={rootRef}
    >
      {/* WOODCUT BROADSHEET HERO */}
      <header className="w20261230-04-hero">
        <div className="w20261230-04-masthead">
          <span>冬月廿二 · 一九尽 · 明日交二九</span>
          <span>粗纸木刻杂文栏 · 焦墨批红</span>
        </div>

        <div className="w20261230-04-hero-grid">
          <figure className="w20261230-04-woodcut-frame">
            <img
              src={resolveAssetPath(article.image)}
              alt={article.imageCaption || article.title}
              className="w20261230-04-woodcut-img"
            />
            {article.imageCaption && (
              <figcaption className="w20261230-04-woodcut-cap">
                {article.imageCaption}
              </figcaption>
            )}
          </figure>

          <div className="w20261230-04-title-panel">
            <div className="w20261230-04-seal-row">
              <span className="w20261230-04-seal">二九将交</span>
              <span className="w20261230-04-genre">{article.genre}</span>
            </div>

            <div className="w20261230-04-title-box">
              <h1 className="w20261230-04-title">{article.title}</h1>
              <div className="w20261230-04-vertical-note" aria-hidden="true">
                <span>风吼纸窗</span>
                <span>灯下自剖</span>
              </div>
            </div>

            <p className="w20261230-04-subtitle">{article.subtitle}</p>
            <p className="w20261230-04-excerpt">{article.excerpt}</p>

            <div className="w20261230-04-meta">
              <span>仿 {article.inspiredAuthor}</span>
              <span>{article.inspiredWork}</span>
              <span className="tabular-nums">{article.wordCount} 字</span>
            </div>
          </div>
        </div>
      </header>

      {/* BODY: Main Broadsheet Essay + Red-Brush Counter-Ledger */}
      <section className="w20261230-04-columns" ref={bodyRef}>
        <article className={`w20261230-04-prose book-prose ${sizeClass}`}>
          {article.blocks.map((block, idx) => (
            <div key={`lx-${idx}`} data-step={idx} className="w20261230-04-para">
              <span className="w20261230-04-numeral" aria-hidden="true">
                {['壹', '贰', '叁', '肆', '伍', '陆', '柒'][idx] || String(idx + 1)}
              </span>
              <Reveal as="p" variant="w20261230-04-rise" threshold={0.02}>
                {block.text}
              </Reveal>
            </div>
          ))}
        </article>

        <aside className="w20261230-04-ledger" aria-label="幻词与冻土对账单">
          <div className="w20261230-04-ledger-box">
            <div className="w20261230-04-ledger-head">
              <span>岁暮批红对账</span>
              <span className="tabular-nums">已剔 {struckCount}/4</span>
            </div>

            <ul className="w20261230-04-ledger-list">
              {ILLUSION_LEDGER.map((item, idx) => {
                const struck = idx < struckCount;
                return (
                  <li key={item.slogan} className={struck ? 'is-struck' : ''}>
                    <div className="w20261230-04-slogan">{item.slogan}</div>
                    <div className="w20261230-04-reality">{item.reality}</div>
                  </li>
                );
              })}
            </ul>

            <div className="w20261230-04-lamp-box">
              <div className="w20261230-04-flame-wrap" aria-hidden="true">
                <span className={`w20261230-04-flame ${coalFed > 0 ? 'is-bright' : ''}`} />
                <span className="w20261230-04-flame-note">
                  {coalFed === 0
                    ? '清油灯灯芯结花 · 斗室阴冷'
                    : `已添焦炭 ${coalFed} 块 · 青烟不灭，铁骨不塌`}
                </span>
              </div>

              <button
                type="button"
                className="w20261230-04-coal-btn"
                onClick={() => setCoalFed((n) => n + 1)}
                aria-label="挑亮清油灯芯并给煤炉添一块焦炭"
              >
                {coalFed === 0 ? '挑灯芯 · 添老孙拉来的焦炭' : '再添一块焦炭'}
              </button>
            </div>
          </div>
        </aside>
      </section>
    </div>
  );
}

LuXunStudyLampWorld.editionMeta = {
  articleId: '20261230-04',
  editionBadge: '',
  editionTitle: '木刻粗纸批红对账版',
  fullBleed: true,
  surfaceTone: 'light' as const,
};

export default LuXunStudyLampWorld;
