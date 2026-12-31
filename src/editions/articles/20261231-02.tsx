import { useCallback, useState } from 'react';
import {
  Reveal,
  readerSizeClass,
  useActiveStep,
  useReducedMotion,
  useSpanProgress,
} from '../kit';
import type { ExperimentalEditionProps } from '../types';
import { resolveAssetPath } from '../../utils/text';
import './20261231-02.css';

interface GearSpeed {
  id: string;
  name: string;
  sub: string;
  ratio: string;
}

const GEAR_SPEEDS: GearSpeed[] = [
  { id: 'water', name: '水钟之速', sub: '暗河驱动 · 麻木不可逆', ratio: '1:1' },
  { id: 'leaf', name: '落叶之速', sub: '云雀羽管 · 瞬息与飞旋', ratio: '12:1' },
  { id: 'regret', name: '悔恨之速', sub: '重铅铸造 · 岁末滞涩下坠', ratio: '1:365' },
  { id: 'memory', name: '记忆之速', sub: '羊皮纸天井 · 纹丝不动', ratio: '0:1' },
  { id: 'blind', name: '盲目之速', sub: '黄铜面具 · 虚妄清零重启', ratio: '60:1' },
  { id: 'star', name: '星辰之速', sub: '天体黄道 · 宏大俯瞰循环', ratio: '1:25920' },
  { id: 'void', name: '空无之轮', sub: '脱离咬合 · 允许轻逸呼吸', ratio: '∞' },
];

function CalvinoClockTowerWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass = readerSizeClass(fontSize);
  const reduced = useReducedMotion();
  const [rootRef, progress] = useSpanProgress<HTMLDivElement>();
  const [bodyRef, activeStep] = useActiveStep<HTMLDivElement>();

  const [manualSpeedOffset, setManualSpeedOffset] = useState(0);

  const cycleEscapement = useCallback(() => {
    setManualSpeedOffset((prev) => prev + 1);
  }, []);

  const totalSpeeds = GEAR_SPEEDS.length;
  const currentSpeedIdx = (activeStep + manualSpeedOffset) % totalSpeeds;
  const currentSpeed = GEAR_SPEEDS[currentSpeedIdx];

  // Rotation angles for gears
  const gearAngle1 = reduced ? 0 : (progress * 360 * 2 + manualSpeedOffset * 45) % 360;
  const gearAngle2 = reduced ? 0 : (-progress * 360 * 3 - manualSpeedOffset * 60) % 360;
  const gearAngle3 = reduced ? 0 : (progress * 360 * 0.8 + manualSpeedOffset * 25) % 360;

  return (
    <div className="w20261231-02" ref={rootRef}>
      {/* HERO SECTION */}
      <header className="w20261231-02-hero">
        <div className="w20261231-02-hero-inner">
          <div className="w20261231-02-hero-text">
            <div className="w20261231-02-folio">
              <span className="w20261231-02-chop">克洛诺波利斯</span>
              <span>第365道齿轮 · 岁末终曲</span>
              <span>{article.genre}</span>
            </div>

            <h1 className="w20261231-02-title">{article.title}</h1>
            <p className="w20261231-02-subtitle">{article.subtitle}</p>

            <blockquote className="w20261231-02-lead">{article.excerpt}</blockquote>

            <div className="w20261231-02-meta">
              <span>仿 {article.inspiredAuthor}</span>
              <span>{article.inspiredWork}</span>
              <span className="tabular-nums">{article.wordCount} 字</span>
            </div>
          </div>

          <figure className="w20261231-02-tower-frame">
            <img
              src={resolveAssetPath(article.image)}
              alt={article.imageCaption || article.title}
              className="w20261231-02-tower-img"
              width={1344}
              height={756}
              loading="eager"
            />
            <figcaption className="w20261231-02-tower-caption">
              <span>{article.imageCaption}</span>
              <span className="tabular-nums">垂直钟楼千尺</span>
            </figcaption>
          </figure>
        </div>
      </header>

      {/* HOROLOGICAL SPEED BAR */}
      <aside className="w20261231-02-horo-bar" aria-label="克洛诺波利斯天体转速计">
        <div className="w20261231-02-horo-inner">
          <div className="w20261231-02-current-speed">
            <span>当前主轴转速：</span>
            <span className="w20261231-02-speed-badge">
              {currentSpeed.name} · {currentSpeed.sub}
            </span>
            <span className="tabular-nums">（齿比 {currentSpeed.ratio}）</span>
          </div>

          <button
            type="button"
            className="w20261231-02-escapement-btn"
            onClick={cycleEscapement}
            aria-label="拨动黄铜天体擒纵器"
          >
            <span>拨动擒纵器</span>
            <span className="tabular-nums">（校准 {manualSpeedOffset} 次）</span>
          </button>
        </div>
      </aside>

      {/* BODY: GEAR APPARATUS & PROSE */}
      <section className="w20261231-02-body">
        <aside className="w20261231-02-gear-aside" aria-label="黄铜齿轮擒纵装置">
          <div className="w20261231-02-gear-sticky">
            <div className="w20261231-02-apparatus-box">
              <div className="w20261231-02-box-head">
                <span>七重转速擒纵仪</span>
                <span className="tabular-nums">
                  {currentSpeedIdx + 1}/{totalSpeeds}
                </span>
              </div>

              {/* Dynamic SVG Gears */}
              <svg viewBox="0 0 160 160" className="w20261231-02-dial-svg" aria-hidden="true">
                <circle
                  cx="80"
                  cy="80"
                  r="74"
                  fill="none"
                  stroke="rgba(217, 177, 91, 0.25)"
                  strokeWidth="1.5"
                  strokeDasharray="3 3"
                />
                {/* Main Sun Wheel */}
                <g style={{ transform: `rotate(${gearAngle1}deg)`, transformOrigin: '80px 80px' }}>
                  <circle
                    cx="80"
                    cy="80"
                    r="48"
                    fill="none"
                    stroke="#d9b15b"
                    strokeWidth="2.5"
                  />
                  {Array.from({ length: 12 }, (_, i) => (
                    <line
                      key={i}
                      x1="80"
                      y1="28"
                      x2="80"
                      y2="34"
                      stroke="#d9b15b"
                      strokeWidth="3"
                      transform={`rotate(${i * 30} 80 80)`}
                    />
                  ))}
                </g>
                {/* Secondary Planetary Gear */}
                <g style={{ transform: `rotate(${gearAngle2}deg)`, transformOrigin: '80px 80px' }}>
                  <circle
                    cx="80"
                    cy="80"
                    r="28"
                    fill="none"
                    stroke="#c47d48"
                    strokeWidth="2"
                  />
                  {Array.from({ length: 8 }, (_, i) => (
                    <circle
                      key={i}
                      cx="80"
                      cy="54"
                      r="2"
                      fill="#f3cf7a"
                      transform={`rotate(${i * 45} 80 80)`}
                    />
                  ))}
                </g>
                {/* Center Escapement Arbor */}
                <g style={{ transform: `rotate(${gearAngle3}deg)`, transformOrigin: '80px 80px' }}>
                  <polygon points="80,68 85,80 80,92 75,80" fill="#7cb5d2" />
                  <circle cx="80" cy="80" r="4" fill="#0c1017" stroke="#7cb5d2" strokeWidth="1.5" />
                </g>
              </svg>

              <ul className="w20261231-02-speeds-list">
                {GEAR_SPEEDS.map((sp, idx) => (
                  <li
                    key={sp.id}
                    className={`w20261231-02-speed-row ${idx === currentSpeedIdx ? 'is-active' : ''}`}
                  >
                    <span>{sp.name}</span>
                    <span className="tabular-nums">{sp.ratio}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </aside>

        <article className={`w20261231-02-prose book-prose ${sizeClass}`} ref={bodyRef}>
          {article.blocks.map((block, idx) => (
            <div
              key={`cal-${idx}`}
              data-step={idx}
              className={`w20261231-02-block ${activeStep === idx ? 'is-focus' : ''}`}
            >
              <Reveal as="p" variant="w20261231-02-rise" threshold={0.03}>
                {block.text}
              </Reveal>
            </div>
          ))}
        </article>
      </section>

      {/* CLOSING VAULT */}
      <footer className="w20261231-02-vault-close" aria-label="克洛诺波利斯钟楼终曲">
        <div className="w20261231-02-vault-box">
          <div className="w20261231-02-vault-label">· CHRONOPOLIS COLOPHON ·</div>
          <p className="w20261231-02-vault-text">
            所谓的跨年，从来不是机械表盘赐予的赦免，而是人类在无法停歇的重力运转中，允许自己拥有一次轻逸的呼吸。
          </p>
        </div>
      </footer>
    </div>
  );
}

CalvinoClockTowerWorld.editionMeta = {
  articleId: '20261231-02',
  editionBadge: '',
  editionTitle: '克洛诺波利斯垂直钟楼几何手稿版',
  fullBleed: true,
  surfaceTone: 'dark' as const,
};

export default CalvinoClockTowerWorld;
