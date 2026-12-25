import { useEffect, useRef, useState } from 'react';
import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';

const TIMELINE_STEPS = [
  {
    time: '09:30',
    linchuan: '翻遍羽绒服、零钱袋与余额宝，确认圣诞预算正好 ¥240.60。',
    suqing: '早七点十五顶霜赶头班公交去出版社校对，右手食指关节冻出红肿。',
    balance: '¥ 240.60',
  },
  {
    time: '12:30',
    linchuan: '趁苏晴去印厂盯蓝纸，拆下机械表头，带手工植鞣牛皮表带直奔二手市集。',
    suqing: '在二手演出群发现年底独立乐队前排站票涨价，悄悄联系了一位想去的姑娘。',
    balance: '¥ 240.60 → +¥250',
  },
  {
    time: '14:40',
    linchuan: '攥着 ¥490.60 冲进商场买下 ¥464 栗色羊皮手套，用牛皮纸与麻绳包好。',
    suqing: '转掉两张绿底金字演出票，买了瑞士马油护理膏、麂皮布与黄铜表带折叠扣。',
    balance: '¥ 26.60',
  },
  {
    time: '17:10',
    linchuan: '拆开小方盒愣住——表带卖了，护皮膏与黄铜扣却齐活了。',
    suqing: '套上暖融融的栗色羊皮手套，书桌玻璃板下只剩一张明早 09:30 特价电影票。',
    balance: '餐桌相撞 · 笑出眼泪',
  },
];

function WipeableFogWindow({ imageSrc, caption }: { imageSrc: string; caption: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [wipedCount, setWipedCount] = useState(0);

  const initFog = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
    grad.addColorStop(0, 'rgba(232, 236, 240, 0.78)');
    grad.addColorStop(1, 'rgba(218, 224, 232, 0.86)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    // Subtle frost speckles
    for (let i = 0; i < 120; i += 1) {
      ctx.fillStyle = `rgba(255,255,255,${(Math.random() * 0.25).toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(
        Math.random() * canvas.width,
        Math.random() * canvas.height,
        Math.random() * 3 + 0.8,
        0,
        Math.PI * 2,
      );
      ctx.fill();
    }
    setWipedCount(0);
  };

  useEffect(() => {
    initFog();
  }, []);

  const wipeAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * canvas.width;
    const y = ((clientY - rect.top) / rect.height) * canvas.height;

    ctx.globalCompositeOperation = 'destination-out';
    const r = 46;
    const radial = ctx.createRadialGradient(x, y, 4, x, y, r);
    radial.addColorStop(0, 'rgba(0,0,0,0.85)');
    radial.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = radial;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    setWipedCount((c) => c + 1);
  };

  return (
    <figure className="exp-fog-window">
      <div className="exp-fog-frame">
        <img src={imageSrc} alt={caption} className="plate-img" />
        <canvas
          ref={canvasRef}
          width={760}
          height={570}
          className="exp-fog-canvas"
          onPointerMove={(e) => {
            if (e.buttons > 0 || e.pointerType === 'mouse') {
              wipeAt(e.clientX, e.clientY);
            }
          }}
          onPointerDown={(e) => wipeAt(e.clientX, e.clientY)}
        />
        <div className="exp-fog-overlay-hint">
          <span>
            {wipedCount > 3
              ? '窗雾已拭开 · 第七街六楼冬夜'
              : '用手指或鼠标擦开窗上的冬夜水雾'}
          </span>
          <button type="button" className="exp-fog-reset" onClick={initFog}>
            重新起雾
          </button>
        </div>
      </div>
      <figcaption className="reader-figcaption">{caption}</figcaption>
    </figure>
  );
}

function SeventhStreetTheaterEdition({ article, fontSize }: ExperimentalEditionProps) {
  const [stepIdx, setStepIdx] = useState(0);
  const [ticketTorn, setTicketTorn] = useState(false);

  const sizeClass =
    fontSize === 'sm' ? 'reader-sm' : fontSize === 'lg' ? 'reader-lg' : 'reader-md';
  const currentStep = TIMELINE_STEPS[stepIdx] ?? TIMELINE_STEPS[0];

  return (
    <div className="exp-seventh-page">
      {/* Header + Interactive Wipeable Frosted Window */}
      <header className="ed-seventh-header">
        <div className="ed-seventh-title-grid" style={{ maxWidth: 'var(--measure-journal)' }}>
          <div>
            <div className="exp-mono-kicker">
              7TH STREET · 6F APARTMENT · 仿 {article.inspiredAuthor}
            </div>
            <h1 className="exp-grand-title">{article.title}</h1>
            <p className="exp-grand-sub">{article.subtitle}</p>
          </div>
          <aside className="ed-seventh-vert" aria-hidden="true">
            第七街六楼冬夜，一锅番茄牛腩。
          </aside>
        </div>
      </header>

      <div className="reader-plate-measure">
        <WipeableFogWindow
          imageSrc={resolveAssetPath(article.image)}
          caption={article.imageCaption}
        />
      </div>

      {/* Act 1 */}
      <article className={`reader-measure book-prose ${sizeClass}`}>
        {article.blocks.slice(0, 8).map((b, i) => (
          <p key={`s1-${i}`} className={i === 0 ? 'ed-dropcap' : undefined}>
            {b.text}
          </p>
        ))}
      </article>

      {/* Interactive Dual-Reality Time Scrubber + Physically Tearable Ticket Stub */}
      <section className="exp-timeline-theater" aria-label="12月25日双线错位剧场">
        <div className="exp-theater-top">
          <div>
            <div className="ed-mini-label">双线平行时间轴 · 拖动推进这一天</div>
            <div className="exp-theater-clock tabular-nums">
              {currentStep.time} · <span>{currentStep.balance}</span>
            </div>
          </div>
          <input
            type="range"
            min={0}
            max={TIMELINE_STEPS.length - 1}
            step={1}
            value={stepIdx}
            onChange={(e) => setStepIdx(Number(e.target.value))}
            aria-label="拖动查看12月25日双线进展"
            className="exp-time-slider"
          />
        </div>

        <div className="exp-time-ticks">
          {TIMELINE_STEPS.map((st, idx) => (
            <button
              key={st.time}
              type="button"
              className={`exp-tick-btn tabular-nums ${idx === stepIdx ? 'active' : ''}`}
              onClick={() => setStepIdx(idx)}
            >
              {st.time}
            </button>
          ))}
        </div>

        <div className="exp-dual-tracks">
          <div className="exp-track-card">
            <div className="exp-track-who">林川 · 卖掉植鞣牛皮表带</div>
            <p>{currentStep.linchuan}</p>
          </div>
          <div className="exp-track-card">
            <div className="exp-track-who">苏晴 · 让出乐队前排站票</div>
            <p>{currentStep.suqing}</p>
          </div>
        </div>

        {/* Physically Tearable Concert Ticket revealing Morning Cinema Stub */}
        <div className="exp-tear-stage">
          <button
            type="button"
            className={`exp-tear-ticket ${ticketTorn ? 'is-torn' : ''}`}
            onClick={() => setTicketTorn((v) => !v)}
          >
            <span className="exp-ticket-left">
              <span className="exp-ticket-k">LIVEHOUSE · 前排站票 × 2</span>
              <span className="exp-ticket-big">年底独立乐队巡演</span>
              <span className="exp-ticket-sub">
                {ticketTorn ? '已转让给二手群里特别想去的姑娘' : '点击沿虚线齿撕开这张票根 →'}
              </span>
            </span>
            <span className="exp-ticket-right">
              <span className="exp-ticket-k">09:30 AM · 特价早场</span>
              <span className="exp-ticket-big">普通电影票</span>
              <span className="exp-ticket-sub">
                {ticketTorn ? '明早戴着栗色羊皮手套去挡风' : 'ADMIT TWO'}
              </span>
            </span>
          </button>
        </div>
      </section>

      {/* Act 2 & Warm Resolution */}
      <article className={`reader-measure book-prose ${sizeClass}`}>
        {article.blocks.slice(8).map((b, i) => (
          <p key={`s2-${i}`}>{b.text}</p>
        ))}
      </article>
    </div>
  );
}

SeventhStreetTheaterEdition.editionMeta = {
  articleId: '20261225-03',
  editionBadge: '冬夜窗雾剧场',
  editionTitle: '可拭雾冬窗、双线滑块与撕裂票根版',
};

export default SeventhStreetTheaterEdition;
