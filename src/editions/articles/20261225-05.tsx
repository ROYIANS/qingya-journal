import { useEffect, useRef, useState } from 'react';
import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';

interface SlipScene {
  numeral: string;
  time: string;
  weather: string;
  skyTop: string;
  skyBottom: string;
  rainIntensity: number;
  lampOn: boolean;
  sunsetSlit: boolean;
}

const SLIP_SCENES: SlipScene[] = [
  {
    numeral: '壹',
    time: '13:15',
    weather: '五金店拉下铁闸 · 清冷阴天',
    skyTop: '#C9CDD1',
    skyBottom: '#E3E2DD',
    rainIntensity: 0,
    lampOn: false,
    sunsetSlit: false,
  },
  {
    numeral: '贰',
    time: '14:00',
    weather: '极细冷雨 · 铅灰石板路',
    skyTop: '#9AA5AF',
    skyBottom: '#C7CDD2',
    rainIntensity: 1,
    lampOn: false,
    sunsetSlit: false,
  },
  {
    numeral: '叁',
    time: '14:40',
    weather: '细雨未歇 · 静默旁观',
    skyTop: '#8A96A2',
    skyBottom: '#B8C0C7',
    rainIntensity: 0.75,
    lampOn: false,
    sunsetSlit: false,
  },
  {
    numeral: '肆',
    time: '15:20',
    weather: '窗台钢笔 · 第三笔洇开深蓝',
    skyTop: '#7D8B99',
    skyBottom: '#AAB4BE',
    rainIntensity: 0.5,
    lampOn: false,
    sunsetSlit: false,
  },
  {
    numeral: '伍',
    time: '16:05',
    weather: '灰蓝薄雾 · 铸铁路灯早亮十分钟',
    skyTop: '#566478',
    skyBottom: '#8C97A8',
    rainIntensity: 0.45,
    lampOn: true,
    sunsetSlit: false,
  },
  {
    numeral: '陆',
    time: '16:40',
    weather: '石板路与港口念头 · 暮色渐沉',
    skyTop: '#455164',
    skyBottom: '#788496',
    rainIntensity: 0.2,
    lampOn: true,
    sunsetSlit: false,
  },
  {
    numeral: '柒',
    time: '17:15',
    weather: '雨停 · 云层裂开一线冷淡晚霞',
    skyTop: '#3C4658',
    skyBottom: '#A68372',
    rainIntensity: 0,
    lampOn: true,
    sunsetSlit: true,
  },
];

function LisbonRainCanvas({ intensity }: { intensity: number }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const count = Math.round(intensity * 65);
    const drops = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      len: 10 + Math.random() * 14,
      speed: 3.2 + Math.random() * 2.8,
    }));

    let rafId = 0;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (count > 0) {
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.34)';
        ctx.lineWidth = 0.85;
        for (const d of drops) {
          ctx.beginPath();
          ctx.moveTo(d.x, d.y);
          ctx.lineTo(d.x - 2.4, d.y + d.len);
          ctx.stroke();
          d.y += d.speed;
          d.x -= 0.7;
          if (d.y > canvas.height) {
            d.y = -d.len;
            d.x = Math.random() * (canvas.width + 40);
          }
        }
      }
      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);
    return () => window.cancelAnimationFrame(rafId);
  }, [intensity]);

  return (
    <canvas
      ref={canvasRef}
      width={800}
      height={160}
      className="exp-rain-canvas"
      aria-hidden="true"
    />
  );
}

function PessoaDuskDeskEdition({ article, fontSize }: ExperimentalEditionProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [viewMode, setViewMode] = useState<'desk' | 'scroll'>('desk');
  const [penStrokes, setPenStrokes] = useState(0);

  const sizeClass =
    fontSize === 'sm' ? 'reader-sm' : fontSize === 'lg' ? 'reader-lg' : 'reader-md';

  const paragraphs = article.blocks.filter((b) => b.type === 'p').map((b) => b.text);
  const activeScene = SLIP_SCENES[activeIdx] ?? SLIP_SCENES[0];
  const activeText = paragraphs[activeIdx] ?? paragraphs[0] ?? '';

  const handlePenTest = () => {
    setPenStrokes((s) => (s >= 3 ? 0 : s + 1));
  };

  return (
    <div className="exp-pessoa-page">
      {/* Header with compact multi-column vertical epigraph */}
      <header className="ed-pessoa-header">
        <div className="ed-pessoa-head-left">
          <div className="ed-pessoa-rubric">
            LIVRO DO DESASSOSSEGO · 道拉多雷斯街账房 · 12.25
          </div>
          <h1 className="ed-pessoa-title">{article.title}</h1>
          <p className="ed-pessoa-sub">
            {article.subtitle} · 仿 {article.inspiredAuthor}
          </p>
          <div className="ed-pessoa-modebar">
            <button
              type="button"
              className={`ed-persp-btn ${viewMode === 'desk' ? 'active' : ''}`}
              onClick={() => setViewMode('desk')}
            >
              天色木箱案台
            </button>
            <button
              type="button"
              className={`ed-persp-btn ${viewMode === 'scroll' ? 'active' : ''}`}
              onClick={() => setViewMode('scroll')}
            >
              七笺整卷连读
            </button>
          </div>
        </div>

        <aside className="ed-pessoa-vert" aria-hidden="true">
          一页空白的纸，和一下午不被打扰的微光。
        </aside>
      </header>

      {/* Dynamic Lisbon Afternoon Sky & Rain Window */}
      <section
        className="exp-lisbon-sky"
        style={{
          background: `linear-gradient(180deg, ${activeScene.skyTop} 0%, ${activeScene.skyBottom} 100%)`,
        }}
        aria-label="里斯本冬日午后天色窗"
      >
        <LisbonRainCanvas intensity={activeScene.rainIntensity} />
        {activeScene.sunsetSlit && <div className="exp-sunset-slit" aria-hidden="true" />}
        {activeScene.lampOn && <div className="exp-streetlamp-glow" aria-hidden="true" />}

        <div className="exp-sky-content">
          <div className="exp-sky-meta">
            <span className="exp-sky-clock tabular-nums">{activeScene.time}</span>
            <span className="exp-sky-weather">{activeScene.weather}</span>
          </div>

          <div className="exp-sky-timeline" role="tablist" aria-label="选择七则碎笔时辰">
            {SLIP_SCENES.map((scene, idx) => (
              <button
                key={scene.numeral}
                type="button"
                role="tab"
                aria-selected={idx === activeIdx}
                className={`exp-sky-tab ${idx === activeIdx ? 'active' : ''}`}
                onClick={() => setActiveIdx(idx)}
              >
                <span className="exp-sky-tab-num">{scene.numeral}</span>
                <span className="exp-sky-tab-time tabular-nums">{scene.time}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {viewMode === 'desk' ? (
        <section className="exp-manuscript-stage">
          {/* Active Illuminated Manuscript Slip */}
          <article className={`exp-active-slip book-prose ${sizeClass}`}>
            <div className="exp-active-slip-top">
              <span className="ed-slip-num">{activeScene.numeral}</span>
              <span className="ed-slip-time tabular-nums">
                {activeScene.time} · {activeScene.weather}
              </span>
            </div>

            <p>{activeText}</p>

            {/* Interactive 3-Stroke Fountain Pen Ink Blot on Slip IV (15:20) */}
            {activeIdx === 3 && (
              <div className="exp-ink-test-pad">
                <button type="button" className="exp-pen-btn" onClick={handlePenTest}>
                  {penStrokes === 0 && '拿窗台钢笔在纸角划第一笔'}
                  {penStrokes === 1 && '第一笔干涩不出水 · 再划第二笔'}
                  {penStrokes === 2 && '第二笔仍是划痕 · 划下第三笔'}
                  {penStrokes === 3 && '第三笔猛地洇开一小团深蓝（点此换一张纸角）'}
                </button>
                <svg viewBox="0 0 260 54" className="exp-ink-svg" aria-hidden="true">
                  {penStrokes >= 1 && (
                    <path
                      d="M 24 34 Q 58 20 82 28"
                      fill="none"
                      stroke="rgba(75, 86, 102, 0.28)"
                      strokeWidth="1"
                      strokeDasharray="3 4"
                    />
                  )}
                  {penStrokes >= 2 && (
                    <path
                      d="M 96 36 Q 128 18 156 29"
                      fill="none"
                      stroke="rgba(55, 72, 98, 0.45)"
                      strokeWidth="1.2"
                      strokeDasharray="6 3"
                    />
                  )}
                  {penStrokes >= 3 && (
                    <>
                      <path
                        d="M 168 32 Q 196 16 218 26"
                        fill="none"
                        stroke="#233D66"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                      />
                      <circle cx="222" cy="27" r="10.5" fill="#233D66" fillOpacity="0.72" />
                      <circle cx="231" cy="22" r="4.5" fill="#233D66" fillOpacity="0.45" />
                      <circle cx="215" cy="35" r="3.2" fill="#233D66" fillOpacity="0.38" />
                    </>
                  )}
                </svg>
              </div>
            )}

            <div className="exp-slip-nav">
              <button
                type="button"
                className="exp-slip-navbtn"
                disabled={activeIdx <= 0}
                onClick={() => setActiveIdx((i) => Math.max(0, i - 1))}
              >
                ← 上一笺
              </button>
              <span className="ed-mini-sub tabular-nums">
                第 {activeIdx + 1} / {paragraphs.length} 笺
              </span>
              <button
                type="button"
                className="exp-slip-navbtn"
                disabled={activeIdx >= paragraphs.length - 1}
                onClick={() => setActiveIdx((i) => Math.min(paragraphs.length - 1, i + 1))}
              >
                下一笺 →
              </button>
            </div>
          </article>

          <figure className="ed-pessoa-plate" style={{ marginTop: '2.25rem', marginBottom: 0 }}>
            <img
              src={resolveAssetPath(article.image)}
              alt={article.imageCaption || article.title}
              className="plate-img"
            />
            <figcaption className="reader-figcaption">{article.imageCaption}</figcaption>
          </figure>
        </section>
      ) : (
        <div className={`ed-slips-desk book-prose ${sizeClass}`}>
          {paragraphs.map((text, idx) => {
            const scene = SLIP_SCENES[idx] ?? SLIP_SCENES[0];
            const align = idx % 3 === 1 ? 'right' : idx % 3 === 2 ? 'center' : 'left';
            return (
              <section
                key={scene.numeral}
                className={`ed-slip ed-slip-${align} ${scene.lampOn ? 'ed-slip-lamp-glow' : ''}`}
              >
                <div className="ed-slip-head">
                  <span className="ed-slip-num">{scene.numeral}</span>
                  <span className="ed-slip-time tabular-nums">
                    {scene.time} · {scene.weather}
                  </span>
                </div>
                <p>{text}</p>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}

PessoaDuskDeskEdition.editionMeta = {
  articleId: '20261225-05',
  editionBadge: '里斯本天色案台',
  editionTitle: '动态冬雨天色、三笔洇墨与七笺案台版',
};

export default PessoaDuskDeskEdition;
