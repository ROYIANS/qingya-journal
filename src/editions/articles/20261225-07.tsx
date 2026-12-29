import { useCallback, useState } from 'react';
import { resolveAssetPath } from '../../utils/text';
import { Reveal, readerSizeClass, useActiveStep, useMounted } from '../kit';
import type { ExperimentalEditionProps } from '../types';
import './20261225-07.css';

interface EraSection {
  step: number;
  id: string;
  year: string;
  time: string;
  label: string;
  isPast?: boolean;
}

const ERA_SECTIONS: EraSection[] = [
  { step: 0, id: 'w20261225-07-s0', year: '2026', time: '14:07 · 顺城街', label: '交钥匙与冷雨' },
  {
    step: 1,
    id: 'w20261225-07-s1',
    year: '2006',
    time: '八月 · 折页倒叙',
    label: '河堤与拉杆箱',
    isPast: true,
  },
  { step: 2, id: 'w20261225-07-s2', year: '2026', time: '15:20 · 建新理发', label: '热水与镜中脸' },
  { step: 3, id: 'w20261225-07-s3', year: '2026', time: '18:20 · 返程前', label: '暖灯与远笛' },
];

function MunroFoldedStreetWorld({ article, fontSize }: ExperimentalEditionProps) {
  const mounted = useMounted();
  const [rootRef, activeStep] = useActiveStep<HTMLDivElement>();
  const [clearPhoto, setClearPhoto] = useState(false);

  const sizeClass = readerSizeClass(fontSize);
  const currentStep = mounted ? activeStep : 0;
  const activeEra = ERA_SECTIONS[currentStep] ?? ERA_SECTIONS[0];

  const eraClass =
    currentStep === 1
      ? 'w20261225-07--era-2006'
      : currentStep === 3
        ? 'w20261225-07--era-dusk'
        : '';

  const jumpToSection = useCallback((id: string) => {
    if (typeof document === 'undefined') return;
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  // Split 22 blocks faithfully along the story's exact temporal seams
  const partPresentOpen = article.blocks.slice(0, 8); // 2026: deed hall -> barbershop -> hot water pipe
  const partPast2006 = article.blocks.slice(8, 11); // 2006: August flashback (3 paragraphs)
  const partPresentWash = article.blocks.slice(11, 18); // 2026: warm shower -> mirror -> hairdryer realization
  const partPresentDusk = article.blocks.slice(18); // 2026: almond pastry -> umbrella -> dusk turnback

  return (
    <div ref={rootRef} className={`w20261225-07 ${eraClass}`}>
      <div className="w20261225-07-rain" aria-hidden="true" />

      <header className="w20261225-07-hero">
        <div className="w20261225-07-hero-grid">
          <div className="w20261225-07-deed-panel">
            <div>
              <div className="w20261225-07-era-pair">
                <span className="w20261225-07-era-chip">2026 · 十二月细雨</span>
                <span aria-hidden="true">⇄</span>
                <span className="w20261225-07-era-chip w20261225-07-era-chip--past">
                  2006 · 八月夏末
                </span>
              </div>

              <h1 className="w20261225-07-title">{article.title}</h1>
              <p className="w20261225-07-subtitle">{article.subtitle}</p>
            </div>

            <div className="w20261225-07-hero-meta">
              <span>
                {article.issueNumber} · {article.genre} · 仿 {article.inspiredAuthor}（{article.inspiredWork}）
              </span>
              <span className="tabular-nums">
                全文 {article.wordCount} 字 · 随阅读经由二零零六折页往返二十年
              </span>
            </div>
          </div>

          <figure className="w20261225-07-plate">
            <img
              src={resolveAssetPath(article.image)}
              alt={article.imageCaption || article.title}
              className="w20261225-07-plate-img"
            />
            {article.imageCaption && (
              <figcaption className="w20261225-07-plate-cap">
                <span>{article.imageCaption}</span>
              </figcaption>
            )}
          </figure>
        </div>
      </header>

      <div className="w20261225-07-stage">
        <aside className="w20261225-07-rail" aria-label="双时态折页导航">
          <div className="w20261225-07-rail-box">
            <div className="w20261225-07-rail-now">当前时层</div>
            <div className="w20261225-07-rail-year">{activeEra.year}</div>

            {ERA_SECTIONS.map((sec) => {
              const isActive = currentStep === sec.step;
              return (
                <button
                  key={sec.id}
                  type="button"
                  className={`w20261225-07-rail-btn ${
                    sec.isPast ? 'w20261225-07-rail-btn--past' : ''
                  } ${isActive ? 'w20261225-07-rail-btn--active' : ''}`}
                  aria-label={`跳至 ${sec.year} ${sec.label}`}
                  aria-current={isActive ? 'step' : undefined}
                  onClick={() => jumpToSection(sec.id)}
                >
                  <span className="w20261225-07-rail-time">
                    {sec.year} · {sec.time}
                  </span>
                  <span className="w20261225-07-rail-name">{sec.label}</span>
                </button>
              );
            })}
          </div>
        </aside>

        <article className="w20261225-07-stream">
          {/* 2026 第一段：交钥匙与重逢 */}
          <section
            id="w20261225-07-s0"
            data-step="0"
            className="w20261225-07-chapter"
            aria-label="二零二六年下午两点零七分"
          >
            <div className="w20261225-07-chapter-stamp">2026 · 14:07 · 政务中心至顺城街</div>
            <div className={`w20261225-07-prose book-prose ${sizeClass}`}>
              {partPresentOpen.map((b, i) => (
                <Reveal key={`p0-${i}`} as="div" variant="w20261225-07-lift" threshold={0.01}>
                  <p className={i === 0 ? 'w20261225-07-opening' : undefined}>{b.text}</p>
                </Reveal>
              ))}
            </div>
          </section>

          {/* 2006 折页夹页：二十年前的八月 */}
          <section
            id="w20261225-07-s1"
            data-step="1"
            className="w20261225-07-fold"
            aria-label="二零零六年八月折页回忆"
          >
            <div className="w20261225-07-fold-head">
              <div>
                <div className="w20261225-07-fold-kicker">
                  FOLDED MEMORY · 二零零六年八月（二十年前）
                </div>
                <div className="w20261225-07-fold-sub">
                  河堤石阶、两块钱的冰橘子水，与一只暗红色硬壳拉杆箱
                </div>
              </div>

              <button
                type="button"
                className="w20261225-07-photo-btn"
                aria-label={clearPhoto ? '恢复二零零六年褪色旧照色调' : '以二零二六年雨色对照旧街切片'}
                aria-pressed={clearPhoto}
                onClick={() => setClearPhoto((v) => !v)}
              >
                {clearPhoto ? '退回 2006 泛黄底色' : '对照 2026 雨街显色'}
              </button>
            </div>

            <div className="w20261225-07-fold-strip" aria-hidden="true">
              <img
                src={resolveAssetPath(article.image)}
                alt=""
                className={`w20261225-07-fold-photo ${
                  clearPhoto ? 'w20261225-07-fold-photo--clear' : ''
                }`}
              />
            </div>

            <div className={`w20261225-07-prose w20261225-07-fold-prose book-prose ${sizeClass}`}>
              {partPast2006.map((b, i) => (
                <Reveal key={`p1-${i}`} as="div" variant="w20261225-07-lift" threshold={0.01}>
                  <p>{b.text}</p>
                </Reveal>
              ))}
            </div>
          </section>

          {/* 2026 回到热水花洒与镜中 */}
          <section
            id="w20261225-07-s2"
            data-step="2"
            className="w20261225-07-chapter"
            aria-label="二零二六年建新理发店内"
          >
            <div className="w20261225-07-chapter-stamp">2026 · 建新理发 · 热水与镜中人</div>
            <div className={`w20261225-07-prose book-prose ${sizeClass}`}>
              {partPresentWash.map((b, i) => (
                <Reveal key={`p2-${i}`} as="div" variant="w20261225-07-lift" threshold={0.01}>
                  <p>{b.text}</p>
                </Reveal>
              ))}
            </div>
          </section>

          {/* 2026 暮色告别 */}
          <section
            id="w20261225-07-s3"
            data-step="3"
            className="w20261225-07-chapter"
            aria-label="二零二六年暮色离开旧街"
          >
            <div className="w20261225-07-chapter-stamp">2026 · 暮色将沉 · 顺城街口</div>
            <div className={`w20261225-07-prose book-prose ${sizeClass}`}>
              {partPresentDusk.map((b, i) => (
                <Reveal key={`p3-${i}`} as="div" variant="w20261225-07-lift" threshold={0.01}>
                  <p>{b.text}</p>
                </Reveal>
              ))}
            </div>

            <div className="w20261225-07-dusk-glow">
              <span>
                <span className="w20261225-07-dusk-dot" aria-hidden="true" />
                建新理发 · 暖黄台灯已拧亮
              </span>
              <span className="tabular-nums">18:20 省城高铁</span>
            </div>
          </section>
        </article>
      </div>

      <div className="w20261225-07-mobile-era" aria-label="当前时间线">
        <span>
          {activeEra.year} · {activeEra.label}
        </span>
        <button
          type="button"
          className="w20261225-07-mobile-jump"
          aria-label={currentStep === 1 ? '回到二零二六年理发店' : '翻看二零零六年折页'}
          onClick={() => jumpToSection(currentStep === 1 ? 'w20261225-07-s2' : 'w20261225-07-s1')}
        >
          {currentStep === 1 ? '回 2026 现时' : '翻至 2006 折页'}
        </button>
      </div>
    </div>
  );
}

MunroFoldedStreetWorld.editionMeta = {
  articleId: '20261225-07',
  editionBadge: '',
  editionTitle: '双时态折页旧照与冷雨青石版',
  fullBleed: true,
  surfaceTone: 'light',
};

export default MunroFoldedStreetWorld;
