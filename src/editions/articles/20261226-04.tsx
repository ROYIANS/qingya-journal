import { Fragment } from 'react';
import { readerSizeClass, useReducedMotion, useSpanProgress } from '../kit';
import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';
import './20261226-04.css';

const LAST_DAYS = ['12.26', '12.27', '12.28', '12.29', '12.30', '12.31'];
const CYCLE_ROMAN = ['I', 'II', 'III'];

function SisyphusCliffWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass = readerSizeClass(fontSize);
  const reduced = useReducedMotion();
  const [rootRef, spanProgress] = useSpanProgress<HTMLDivElement>();

  // 将整篇滚动拆为 3 轮完整的西西弗上坡→登顶前滚落循环
  const rawCycle = reduced ? 0.52 : spanProgress * 3;
  const cycleIdx = Math.min(2, Math.floor(rawCycle));
  const phase = rawCycle >= 3 ? 0.08 : rawCycle - Math.floor(rawCycle);

  // 0.00 -> 0.82 吃力推上坡；0.82 -> 1.00 登顶前轰然滚落山脚
  const isFalling = !reduced && phase >= 0.82;
  const slopePos = isFalling
    ? Math.max(0, 1 - Math.pow((phase - 0.82) / 0.18, 1.55))
    : phase / 0.82;

  // 巨石沿斜坡 (14, 98) → (118, 22) 的坐标与翻滚角度
  const rockX = 18 + slopePos * 96;
  const rockY = 92 - slopePos * 68;
  const rockRot = reduced ? 0 : slopePos * 320;

  return (
    <div ref={rootRef} className="w20261226-04">
      {/* 宽屏左侧固定：西西弗推巨石上坡与滚落循环装置 */}
      <aside className="w20261226-04-sisyphus-rail" aria-label="西西弗巨石推坡循环">
        <div className="w20261226-04-rail-head">
          <span>SISYPHUS</span>
          <span>第 {CYCLE_ROMAN[cycleIdx]} 轮</span>
        </div>

        <svg viewBox="0 0 140 112" className="w20261226-04-slope-svg" aria-hidden="true">
          {/* 陡峭石灰岩山坡 */}
          <polygon points="8,104 132,14 132,104" fill="#e5e8e6" stroke="#14171a" strokeWidth="1.2" />
          <line x1="8" y1="104" x2="132" y2="104" stroke="#14171a" strokeWidth="1.4" />
          {/* 登顶界线刻度 */}
          <line x1="118" y1="12" x2="118" y2="28" stroke="#8f2d24" strokeWidth="1.1" strokeDasharray="2 2" />

          {/* 随滚动上推并周期性滚落的棱角巨石 */}
          <g transform={`translate(${rockX.toFixed(1)}, ${rockY.toFixed(1)}) rotate(${rockRot.toFixed(0)})`}>
            <polygon
              points="-11,-4 -5,-12 7,-10 12,0 6,10 -6,11 -12,4"
              fill={isFalling ? '#8f2d24' : '#262b30'}
              stroke="#14171a"
              strokeWidth="1.2"
            />
            <line x1="-4" y1="-6" x2="4" y2="4" stroke="#d9dedc" strokeWidth="1" opacity="0.6" />
          </g>
        </svg>

        <div
          className={`w20261226-04-rail-state ${isFalling ? 'w20261226-04-rail-state-fall' : ''}`}
        >
          {isFalling ? '登顶前滚落 · 再度下山' : `推石上坡 ${Math.round(slopePos * 100)}%`}
        </div>
      </aside>

      {/* 首屏：公历最后五页撕纸带 + 石灰岩碑刻标题 + 寒海悬崖图 */}
      <header className="w20261226-04-hero">
        <div className="w20261226-04-calendar-strip" aria-label="岁末最后五日日历">
          {LAST_DAYS.map((day, idx) => (
            <div
              key={day}
              className={`w20261226-04-cal-day ${idx === 0 ? 'w20261226-04-cal-day-active' : ''}`}
            >
              {day}
            </div>
          ))}
        </div>

        <div className="w20261226-04-hero-grid">
          <div className="w20261226-04-monolith">
            <div>
              <div className="w20261226-04-kicker">
                {article.category} · {article.genre} · 2026.12.26
              </div>
              <h1 className="w20261226-04-title">{article.title}</h1>
              <p className="w20261226-04-subtitle">{article.subtitle}</p>
            </div>

            <div className="w20261226-04-meta">
              <span>
                仿 <strong>{article.inspiredAuthor}</strong>
              </span>
              <span>{article.inspiredWork}</span>
              <span className="tabular-nums">{article.wordCount} 字</span>
            </div>
          </div>

          <figure className="w20261226-04-figure">
            <img
              src={resolveAssetPath(article.image)}
              alt={article.imageCaption || article.title}
              className="w20261226-04-hero-img"
            />
            {article.imageCaption && (
              <figcaption className="w20261226-04-caption">{article.imageCaption}</figcaption>
            )}
          </figure>
        </div>

        {/* 移动端西西弗斜坡状态条 */}
        <div className="w20261226-04-mobile-slope" aria-hidden="true">
          <span>第 {CYCLE_ROMAN[cycleIdx]} 轮</span>
          <div className="w20261226-04-mobile-bar">
            <span
              className="w20261226-04-mobile-rock"
              style={{ left: `${Math.round(6 + slopePos * 88)}%` }}
            />
          </div>
          <span>{isFalling ? '滚落重来' : '推石上坡'}</span>
        </div>
      </header>

      {/* 正文：海风吹拂的粗石墙 */}
      <section className="w20261226-04-body" aria-label="存在主义随笔正文">
        <div className="w20261226-04-wall">
          <article className={`w20261226-04-prose book-prose ${sizeClass}`}>
            {article.blocks.map((block, idx) => {
              const isThesis = idx === 1;
              const isSummer = idx === 7;

              return (
                <Fragment key={idx}>
                  {idx === 3 && (
                    <div className="w20261226-04-cycle-break" aria-hidden="true">
                      <span className="w20261226-04-cycle-tag">第一轮滚落 · 直面荒谬</span>
                      <span>CYCLE I → II</span>
                    </div>
                  )}
                  {idx === 6 && (
                    <div className="w20261226-04-cycle-break" aria-hidden="true">
                      <span className="w20261226-04-cycle-tag">第二轮滚落 · 摆脱虚妄希望</span>
                      <span>CYCLE II → III</span>
                    </div>
                  )}
                  <p
                    className={
                      isThesis
                        ? 'w20261226-04-thesis'
                        : isSummer
                          ? 'w20261226-04-summer'
                          : undefined
                    }
                  >
                    {block.text}
                  </p>
                </Fragment>
              );
            })}
          </article>
        </div>
      </section>
    </div>
  );
}

SisyphusCliffWorld.editionMeta = {
  articleId: '20261226-04',
  editionBadge: '',
  editionTitle: '石灰岩悬崖与西西弗巨石',
  fullBleed: true,
  surfaceTone: 'light',
};

export default SisyphusCliffWorld;
