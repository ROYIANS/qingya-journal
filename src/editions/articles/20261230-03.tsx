import { useState } from 'react';
import {
  Reveal,
  readerSizeClass,
  useActiveStep,
  useReducedMotion,
  useSpanProgress,
} from '../kit';
import type { ExperimentalEditionProps } from '../types';
import { resolveAssetPath } from '../../utils/text';
import './20261230-03.css';

const CONCOURSE_CHANNELS = [
  { tag: '17:40 · 电梯下沉', sense: '湿羊毛大衣 · 温热铁锈味' },
  { tag: '17:40 · 手机冷蓝切面', sense: '黑色风衣后摆 · 白色毛球' },
  { tag: '17:41 · 闸机蜂鸣', sense: '康沃尔防波堤灯塔 · 地下四十米' },
  { tag: '17:41 · 导览屏光弧', sense: '薄荷口香糖低语 · 进站风吼' },
  { tag: '17:42 · 三毫米曲面玻璃', sense: '全息数字人 ↔ 眼角真实皱纹' },
  { tag: '17:42 · 退后半步', sense: '冰冷大理石方柱 · 车窗内众生' },
  { tag: '17:43 · 跨过黑色空隙', sense: '大钟跳格 · 下一班明亮车厢' },
];

function WoolfTransitWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass = readerSizeClass(fontSize);
  const reduced = useReducedMotion();
  const [rootRef, progress] = useSpanProgress<HTMLDivElement>();
  const [flowRef, activeStep] = useActiveStep<HTMLDivElement>();
  const [glassFocus, setGlassFocus] = useState<'reflection' | 'hologram'>('reflection');

  // Exact story time: 17:40:00 -> 17:43:00 (180 seconds)
  const totalSec = Math.round(progress * 180);
  const mins = 40 + Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  const clockLabel = `17:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

  // Clock hand angles
  const minuteDeg = (mins + secs / 60) * 6;
  const hourDeg = (5 + (mins + secs / 60) / 60) * 30;
  const secondDeg = secs * 6;

  // Platform door opening at bottom (progress 0.74 -> 1.0)
  const doorGap = reduced ? 88 : Math.round(Math.max(0, (progress - 0.74) / 0.26) * 88);
  const currentChannel =
    CONCOURSE_CHANNELS[Math.min(CONCOURSE_CHANNELS.length - 1, Math.max(0, activeStep))];

  return (
    <div className="w20261230-03" ref={rootRef}>
      {/* FULL-BLEED VAULTED CONCOURSE HERO */}
      <header className="w20261230-03-hero">
        <img
          src={resolveAssetPath(article.image)}
          alt={article.imageCaption || article.title}
          className="w20261230-03-hero-bg"
        />
        <div className="w20261230-03-hero-veil" aria-hidden="true" />

        <div className="w20261230-03-hero-content">
          {/* Brass Vault Clock */}
          <div className="w20261230-03-dome-clock" aria-hidden="true">
            <svg viewBox="0 0 120 120" className="w20261230-03-clock-svg">
              <circle cx="60" cy="60" r="54" fill="rgba(14, 21, 42, 0.78)" stroke="#e8b962" strokeWidth="2.5" />
              <circle cx="60" cy="60" r="47" fill="none" stroke="rgba(232,185,98,0.35)" strokeWidth="1" />
              {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
                <line
                  key={deg}
                  x1="60"
                  y1="14"
                  x2="60"
                  y2="20"
                  stroke="#e8b962"
                  strokeWidth={deg % 90 === 0 ? '2' : '1'}
                  transform={`rotate(${deg} 60 60)`}
                />
              ))}
              <line
                x1="60"
                y1="60"
                x2="60"
                y2="34"
                stroke="#f5e3ba"
                strokeWidth="2.6"
                strokeLinecap="round"
                transform={`rotate(${hourDeg} 60 60)`}
              />
              <line
                x1="60"
                y1="60"
                x2="60"
                y2="22"
                stroke="#e8b962"
                strokeWidth="1.8"
                strokeLinecap="round"
                transform={`rotate(${minuteDeg} 60 60)`}
              />
              <line
                x1="60"
                y1="68"
                x2="60"
                y2="19"
                stroke="#6fb8e8"
                strokeWidth="1"
                transform={`rotate(${secondDeg} 60 60)`}
              />
              <circle cx="60" cy="60" r="3" fill="#e8b962" />
            </svg>
            <div className="w20261230-03-clock-readout tabular-nums">{clockLabel}</div>
          </div>

          <div className="w20261230-03-kicker">
            UNDERGROUND CONCOURSE · -40M · {article.genre}
          </div>
          <h1 className="w20261230-03-title">{article.title}</h1>
          <p className="w20261230-03-subtitle">{article.subtitle}</p>

          <div className="w20261230-03-meta">
            <span>仿 {article.inspiredAuthor}</span>
            <span>{article.inspiredWork}</span>
            <span className="tabular-nums">{article.wordCount} 字</span>
          </div>

          {article.imageCaption && (
            <p className="w20261230-03-caption">{article.imageCaption}</p>
          )}
        </div>
      </header>

      {/* STICKY TRANSIT SIGNAL RIBBON */}
      <div className="w20261230-03-signal-bar" aria-hidden="true">
        <div className="w20261230-03-signal-inner">
          <span className="w20261230-03-signal-time tabular-nums">{clockLabel}</span>
          <span className="w20261230-03-signal-tag">{currentChannel.tag}</span>
          <span className="w20261230-03-signal-sense">{currentChannel.sense}</span>
        </div>
      </div>

      {/* DRIFTING CONSCIOUSNESS STREAM */}
      <section className="w20261230-03-stream" ref={flowRef}>
        <article className={`w20261230-03-prose book-prose ${sizeClass}`}>
          {article.blocks.map((block, idx) => {
            const isGlassMoment = idx === 4;
            const driftClass = idx % 2 === 0 ? 'w20261230-03-drift-left' : 'w20261230-03-drift-right';
            const channel = CONCOURSE_CHANNELS[Math.min(idx, CONCOURSE_CHANNELS.length - 1)];

            return (
              <div
                key={`wf-${idx}`}
                data-step={idx}
                className={`w20261230-03-wave ${driftClass} ${isGlassMoment ? `w20261230-03-glass-${glassFocus}` : ''}`}
              >
                <div className="w20261230-03-wave-head" aria-hidden="true">
                  <span className="w20261230-03-wave-idx tabular-nums">
                    0{idx + 1}
                  </span>
                  <span>{channel.tag}</span>
                </div>

                {isGlassMoment && (
                  <div className="w20261230-03-glass-lens">
                    <div className="w20261230-03-glass-state">
                      {glassFocus === 'reflection'
                        ? '当前焦距：三毫米玻璃反光 · 克莱尔眼角的细密皱纹'
                        : '当前焦距：广告牌全息层 · 完美无暇的虚拟微笑'}
                    </div>
                    <button
                      type="button"
                      className="w20261230-03-lens-btn"
                      onClick={() =>
                        setGlassFocus((f) => (f === 'reflection' ? 'hologram' : 'reflection'))
                      }
                      aria-label="在全息广告层与玻璃真实倒影之间切换焦距"
                    >
                      {glassFocus === 'reflection' ? '调焦至全息广告' : '收回至玻璃倒影'}
                    </button>
                  </div>
                )}

                <Reveal as="p" variant="w20261230-03-rise" threshold={0.02}>
                  {block.text}
                </Reveal>
              </div>
            );
          })}
        </article>
      </section>

      {/* PLATFORM DOORS OPENING INTO BRIGHT CARRIAGE */}
      <section className="w20261230-03-platform-end" aria-label="站台车门开启">
        <div className="w20261230-03-doors">
          <div
            className="w20261230-03-door w20261230-03-door-l"
            style={{ transform: `translateX(-${doorGap}%)` }}
            aria-hidden="true"
          />
          <div
            className="w20261230-03-door w20261230-03-door-r"
            style={{ transform: `translateX(${doorGap}%)` }}
            aria-hidden="true"
          />
          <div className="w20261230-03-carriage-light">
            <span className="w20261230-03-carriage-time tabular-nums">17:43 · 车门开启</span>
            <p className="w20261230-03-carriage-quote">
              跨过那道黑色的站台空隙，走进属于自己的明亮车厢。
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

WoolfTransitWorld.editionMeta = {
  articleId: '20261230-03',
  editionBadge: '',
  editionTitle: '五点四十分换乘穹顶时钟版',
  fullBleed: true,
  surfaceTone: 'dark' as const,
};

export default WoolfTransitWorld;
