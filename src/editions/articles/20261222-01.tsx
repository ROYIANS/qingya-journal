import { useState } from 'react';
import { resolveAssetPath } from '../../utils/text';
import { Reveal, readerSizeClass, useSpanProgress } from '../kit';
import type { ExperimentalEditionProps } from '../types';
import './20261222-01.css';

function GreyRadishWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass = readerSizeClass(fontSize);
  const [rootRef, spanProgress] = useSpanProgress<HTMLDivElement>();
  const [sliced, setSliced] = useState(false);
  const [lightsOff, setLightsOff] = useState(false);

  const rawSaltBlocks = article.blocks.slice(0, 2);
  const claypotBlocks = article.blocks.slice(2, 4);
  const watchshopBlocks = article.blocks.slice(4);

  const simmerMinutes = Math.round(spanProgress * 120);

  return (
    <div ref={rootRef} className="w20261222-01">
      {/* ── 灶间水墨淡彩扉页 ── */}
      <header className="w20261222-01-hero">
        <div className="w20261222-01-hero-grid">
          <figure className="w20261222-01-plate">
            <div className="w20261222-01-plate-box">
              <img
                src={resolveAssetPath(article.image)}
                alt={article.imageCaption || article.title}
                className="w20261222-01-plate-img"
              />
            </div>
            <figcaption className="w20261222-01-plate-cap">
              <span>{article.imageCaption}</span>
              <span>小雪至冬至 · 运河旧城</span>
            </figcaption>
          </figure>

          <div className="w20261222-01-masthead">
            <div className="w20261222-01-kicker-row">
              <span className="w20261222-01-seal" aria-hidden="true">
                脆
              </span>
              <span className="w20261222-01-kicker">
                冬至食单 · {article.genre} · 仿 {article.inspiredAuthor}
              </span>
            </div>

            <h1 className="w20261222-01-title">{article.title}</h1>
            <p className="w20261222-01-subtitle">{article.subtitle}</p>

            <div className="w20261222-01-meta">
              <span>{article.inspiredWork}</span>
              <span className="tabular-nums">{article.wordCount} 字</span>
              <span>食法三则</span>
            </div>
          </div>
        </div>
      </header>

      {/* ── 三则菜谱笺与南街口修表铺 ── */}
      <div className="w20261222-01-slips" aria-label="灰萝卜食单三则">
        {/* 第一笺：生切蘸粗盐 */}
        <section className="w20261222-01-slip w20261222-01-slip-salt" aria-label="食单其一：生切蘸粗盐">
          <div className="w20261222-01-slip-head">
            <span className="w20261222-01-slip-index">食单其一 · 生切蘸粗盐</span>
            <span className="w20261222-01-slip-ingredients">北窗西北风 · 青瓷小碟 · 日晒粗盐</span>
          </div>

          <div className={`w20261222-01-prose book-prose ${sizeClass}`}>
            {rawSaltBlocks.map((block, idx) => (
              <Reveal key={`s1-${idx}`} as="p">
                {block.text}
              </Reveal>
            ))}
          </div>

          <div className="w20261222-01-knife-bar">
            <svg
              className="w20261222-01-slice-svg"
              viewBox="0 0 180 48"
              role="img"
              aria-label={sliced ? '灰萝卜干脆切开两半，沁出清冽汁水' : '未切的灰萝卜与青瓷盐碟'}
            >
              {/* Left half */}
              <g
                className="w20261222-01-slice-half"
                style={{ transform: sliced ? 'translateX(-8px) rotate(-4deg)' : 'none' }}
              >
                <ellipse cx="48" cy="26" rx="28" ry="13" fill="#E8ECE6" stroke="#5E7E6F" strokeWidth="1.2" />
                <path d="M20 26 Q10 18 6 24 Q12 31 20 26 Z" fill="#6F8D7E" />
              </g>
              {/* Right half */}
              <g
                className="w20261222-01-slice-half"
                style={{ transform: sliced ? 'translateX(10px) rotate(5deg)' : 'none' }}
              >
                <ellipse cx="86" cy="26" rx="24" ry="12" fill="#F2F4EF" stroke="#5E7E6F" strokeWidth="1.2" />
              </g>
              {/* Crisp juice sparkle when sliced */}
              {sliced && (
                <g fill="#5E7E6F">
                  <circle cx="66" cy="11" r="1.8" />
                  <circle cx="72" cy="16" r="1.3" />
                  <circle cx="62" cy="39" r="1.5" />
                </g>
              )}
              {/* Celadon coarse salt dish */}
              <ellipse cx="146" cy="28" rx="22" ry="11" fill="#D5E3DB" stroke="#5E7E6F" strokeWidth="1.2" />
              <circle cx="142" cy="27" r="2" fill="#FFFFFF" />
              <circle cx="148" cy="25" r="2.2" fill="#FFFFFF" />
              <circle cx="151" cy="30" r="1.8" fill="#FFFFFF" />
              <circle cx="144" cy="31" r="1.6" fill="#FFFFFF" />
            </svg>

            <button
              type="button"
              className="w20261222-01-slice-btn"
              aria-pressed={sliced}
              aria-label={sliced ? '合拢灰萝卜切口' : '落刀切开灰萝卜听嚓的一声'}
              onClick={() => setSliced((prev) => !prev)}
            >
              <span>{sliced ? '「嚓」· 断口清冽干脆' : '落刀试切 · 听「嚓」一声'}</span>
            </button>
          </div>
        </section>

        {/* 第二笺：砂锅煨咸肉 */}
        <section className="w20261222-01-slip w20261222-01-slip-pot" aria-label="食单其二：砂锅煨咸肉">
          <div className="w20261222-01-slip-head">
            <span className="w20261222-01-slip-index">食单其二 · 砂锅煨咸肉</span>
            <span className="w20261222-01-slip-ingredients">麻将牌咸肉 · 滚刀块 · 姜葱青蒜 · 忌味精</span>
          </div>

          <div className={`w20261222-01-prose book-prose ${sizeClass}`}>
            {claypotBlocks.map((block, idx) => (
              <Reveal key={`s2-${idx}`} as="p">
                {block.text}
              </Reveal>
            ))}
          </div>

          <div className="w20261222-01-pot-strip" aria-hidden="true">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
              <svg width="52" height="36" viewBox="0 0 52 36" fill="none">
                <path
                  d="M18 12 Q16 7 20 3"
                  stroke="#9D513B"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  className="w20261222-01-steam-curl"
                />
                <path
                  d="M28 11 Q31 6 27 2"
                  stroke="#9D513B"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  className="w20261222-01-steam-curl-2"
                />
                {/* Slightly cracked lid */}
                <path d="M12 16 Q26 10 40 16" stroke="#9D513B" strokeWidth="1.6" fill="#F2E2D8" />
                <path d="M10 19 H42 L38 31 C35 34 17 34 14 31 Z" fill="#9D513B" opacity="0.88" />
              </svg>
              <span>砂锅盖留一条缝 · 文火慢煨</span>
            </div>
            <span className="tabular-nums">火候约 {Math.max(15, simmerMinutes)} 分钟</span>
          </div>
        </section>

        {/* 第三笺：南街口修表老周与拉绳熄灯 */}
        <section
          className={`w20261222-01-watchshop ${lightsOff ? 'is-lights-off' : ''}`}
          aria-label="食单其三：修表匠老周的冬至下午"
        >
          <div className="w20261222-01-slip-head">
            <span className="w20261222-01-slip-index">食单其三 · 修表铺与小折刀</span>
            <div className="w20261222-01-watch-head-right">
              <span className="w20261222-01-slip-ingredients">南街口 · 冬至下午四点</span>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.2" opacity="0.55" />
                <line
                  x1="12"
                  y1="12"
                  x2="12"
                  y2="6"
                  stroke="currentColor"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                  className="w20261222-01-escapement"
                />
                <circle cx="12" cy="12" r="1.5" fill="currentColor" />
              </svg>
            </div>
          </div>

          <div className={`w20261222-01-prose book-prose ${sizeClass}`}>
            {watchshopBlocks.map((block, idx) => (
              <Reveal key={`s3-${idx}`} as="p">
                {block.text}
              </Reveal>
            ))}
          </div>

          <div className="w20261222-01-cord-footer">
            <span className="w20261222-01-cord-status">
              {lightsOff
                ? '铺子里暗下来 · 街灯斜斜照进门缝'
                : '旧报纸包着半截灰萝卜 · 搁在窗台背阴处'}
            </span>
            <button
              type="button"
              className="w20261222-01-cord-btn"
              aria-pressed={lightsOff}
              aria-label={lightsOff ? '重新拉亮修表铺电灯' : '拉下修表铺电灯拉绳'}
              onClick={() => setLightsOff((prev) => !prev)}
            >
              <svg width="14" height="20" viewBox="0 0 14 20" fill="none" aria-hidden="true">
                <line x1="7" y1="0" x2="7" y2="14" stroke="currentColor" strokeWidth="1.4" />
                <circle cx="7" cy="16" r="2.8" fill="currentColor" />
              </svg>
              <span>{lightsOff ? '拉绳复明' : '拉下电灯拉绳'}</span>
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}

GreyRadishWorld.editionMeta = {
  articleId: '20261222-01',
  editionBadge: '',
  editionTitle: '灶间水墨食单三笺版',
  fullBleed: true,
  surfaceTone: 'light',
};

export default GreyRadishWorld;
