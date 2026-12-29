import { useCallback, useEffect, useRef, useState } from 'react';
import { readerSizeClass, useReducedMotion, useSpanProgress } from '../kit';
import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';
import './20261226-01.css';

function WinterMarketWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass = readerSizeClass(fontSize);
  const reduced = useReducedMotion();
  const [rootRef, spanProgress] = useSpanProgress<HTMLDivElement>();
  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);
  const [mistCleared, setMistCleared] = useState(false);
  const [wipedCount, setWipedCount] = useState(0);

  const paintFrostLayer = useCallback(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;
    const rect = stage.getBoundingClientRect();
    const w = Math.max(1, Math.round(rect.width));
    const h = Math.max(1, Math.round(rect.height));
    canvas.width = w;
    canvas.height = h;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, w, h);

    // 半透明北方冬晨霜雾层（未擦拭时仍隐约透出白菜堆与红炉火，绝不死白）
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, 'rgba(220, 230, 238, 0.72)');
    grad.addColorStop(0.55, 'rgba(212, 224, 234, 0.62)');
    grad.addColorStop(1, 'rgba(198, 212, 224, 0.56)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // 隐约哈气中心点，留出一隙炉膛红光
    ctx.globalCompositeOperation = 'destination-out';
    const hole = ctx.createRadialGradient(w * 0.58, h * 0.54, 8, w * 0.58, h * 0.54, w * 0.14);
    hole.addColorStop(0, 'rgba(0,0,0,0.65)');
    hole.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = hole;
    ctx.beginPath();
    ctx.arc(w * 0.58, h * 0.54, w * 0.14, 0, Math.PI * 2);
    ctx.fill();
  }, []);

  useEffect(() => {
    if (reduced) return;
    paintFrostLayer();
    const onResize = () => paintFrostLayer();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [paintFrostLayer, reduced]);

  const eraseAt = useCallback((clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / (rect.width || 1)) * canvas.width;
    const y = ((clientY - rect.top) / (rect.height || 1)) * canvas.height;
    const radius = Math.max(36, canvas.width * 0.085);

    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.globalCompositeOperation = 'destination-out';
    const brush = ctx.createRadialGradient(x, y, radius * 0.12, x, y, radius);
    brush.addColorStop(0, 'rgba(0,0,0,0.92)');
    brush.addColorStop(0.55, 'rgba(0,0,0,0.52)');
    brush.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = brush;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduced || mistCleared) return;
    drawingRef.current = true;
    eraseAt(e.clientX, e.clientY);
    setWipedCount((n) => n + 1);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduced || mistCleared) return;
    // 鼠标悬停轻拂即可呵开晨雾；触屏需按住拖动
    if (e.pointerType === 'mouse' || drawingRef.current) {
      eraseAt(e.clientX, e.clientY);
      if (wipedCount === 0) setWipedCount(1);
    }
  };

  const handlePointerUp = () => {
    drawingRef.current = false;
  };

  const toggleMist = () => {
    if (mistCleared) {
      setMistCleared(false);
      paintFrostLayer();
    } else {
      setMistCleared(true);
    }
  };

  // 煤球烟随滚动不断上升并顺寒风斜漂
  const smokeRiseY = reduced ? 0 : -(spanProgress * 220);
  const smokeDriftX = reduced ? 0 : spanProgress * 36;

  // 时辰从清晨 06:30 推向正午 12:10
  const mins = Math.round(6 * 60 + 30 + spanProgress * 340);
  const clockText = `${String(Math.floor(mins / 60)).padStart(2, '0')}:${String(mins % 60).padStart(2, '0')}`;

  const firstFour = article.blocks.slice(0, 4);
  const lastThree = article.blocks.slice(4);

  return (
    <div ref={rootRef} className="w20261226-01">
      {/* 随滚动升腾的铁皮炉煤球黑烟 */}
      <div className="w20261226-01-smoke-layer" aria-hidden="true">
        <svg
          viewBox="0 0 360 900"
          className="w20261226-01-smoke-svg"
          style={{
            transform: `translate3d(${smokeDriftX.toFixed(1)}px, ${smokeRiseY.toFixed(1)}px, 0)`,
          }}
        >
          <defs>
            <filter id="w20261226-01-blur">
              <feGaussianBlur stdDeviation="14" />
            </filter>
          </defs>
          <g filter="url(#w20261226-01-blur)" fill="#3b434b">
            <ellipse cx="220" cy="820" rx="46" ry="70" opacity="0.52" />
            <ellipse cx="195" cy="680" rx="64" ry="86" opacity="0.4" />
            <ellipse cx="240" cy="520" rx="78" ry="96" opacity="0.32" />
            <ellipse cx="185" cy="360" rx="88" ry="102" opacity="0.24" />
            <ellipse cx="230" cy="190" rx="96" ry="110" opacity="0.16" />
          </g>
        </svg>
      </div>

      <div className="w20261226-01-content">
        {/* 首屏：一九第五天菜市口报头 + 可呵雾互动相框 */}
        <header className="w20261226-01-hero">
          <div className="w20261226-01-masthead">
            <div>
              <div className="w20261226-01-kicker">
                <span className="w20261226-01-ember-dot" aria-hidden="true" />
                <span>数九一九第五天</span>
                <span>·</span>
                <span>{article.genre}</span>
                <span>·</span>
                <span className="tabular-nums">{clockText}</span>
              </div>
              <h1 className="w20261226-01-title">{article.title}</h1>
              <p className="w20261226-01-subtitle">{article.subtitle}</p>
            </div>

            <div className="w20261226-01-meta-box">
              <div>
                仿 <strong>{article.inspiredAuthor}</strong> · {article.inspiredWork}
              </div>
              <div>
                {article.category} · <span className="tabular-nums">{article.wordCount} 字</span>
              </div>
              <div>一九二九不出手 · 清晨六点半至正午</div>
            </div>
          </div>

          <figure className="w20261226-01-mist-figure">
            <div
              ref={stageRef}
              className="w20261226-01-mist-stage"
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
            >
              <img
                src={resolveAssetPath(article.image)}
                alt={article.imageCaption || article.title}
                className="w20261226-01-hero-img"
              />
              {!reduced && (
                <canvas
                  ref={canvasRef}
                  className={`w20261226-01-mist-canvas ${mistCleared ? 'w20261226-01-mist-canvas-cleared' : ''}`}
                  aria-hidden="true"
                />
              )}
              {!reduced && !mistCleared && (
                <span className="w20261226-01-mist-hint" aria-hidden="true">
                  {wipedCount > 0 ? '继续滑动呵开冬晨雾气' : '划过画面 · 呵开菜市口晨雾'}
                </span>
              )}
            </div>

            <figcaption className="w20261226-01-mist-bar">
              <span>{article.imageCaption}</span>
              {!reduced && (
                <button
                  type="button"
                  className="w20261226-01-mist-btn"
                  aria-pressed={mistCleared}
                  aria-label={mistCleared ? '重新覆上冬晨霜雾' : '一键呵散全部晨雾'}
                  onClick={toggleMist}
                >
                  {mistCleared ? '再覆一层晨雾' : '呵散全幅晨雾'}
                </button>
              )}
            </figcaption>
          </figure>
        </header>

        {/* 正文：草帘粗纸与煤炉烟火 */}
        <section className="w20261226-01-body-wrap" aria-label="市井散文正文">
          <div className="w20261226-01-sheet">
            <div className="w20261226-01-straw-rule">
              <span>清晨六点半 · 街角露天菜市口</span>
              <span className="tabular-nums">2026.12.26</span>
            </div>

            <article className={`w20261226-01-prose book-prose ${sizeClass}`}>
              {firstFour.map((block, idx) => (
                <p key={`p1-${idx}`} className={idx === 0 ? 'w20261226-01-drop' : undefined}>
                  {block.text}
                </p>
              ))}

              <div className="w20261226-01-hour-mark" aria-hidden="true">
                <span>上午九点 · 白生生像冻梨似的太阳露脸</span>
                <span>煤烟正顺风起</span>
              </div>

              {lastThree.map((block, idx) => (
                <p key={`p2-${idx}`}>{block.text}</p>
              ))}
            </article>

            {/* 卷尾铁皮炉膛红炭 */}
            <div className="w20261226-01-hearth">
              <div className="w20261226-01-hearth-left">
                <svg viewBox="0 0 48 36" className="w20261226-01-grate-svg" aria-hidden="true">
                  <rect x="4" y="4" width="40" height="28" rx="3" fill="#181412" stroke="#85523b" strokeWidth="1.5" />
                  <ellipse cx="24" cy="22" rx="14" ry="7" fill="#c7471e" opacity="0.88" />
                  <ellipse cx="24" cy="23" rx="8" ry="4" fill="#f39c4c" />
                  <line x1="14" y1="8" x2="14" y2="28" stroke="#2c221d" strokeWidth="2" />
                  <line x1="24" y1="8" x2="24" y2="28" stroke="#2c221d" strokeWidth="2" />
                  <line x1="34" y1="8" x2="34" y2="28" stroke="#2c221d" strokeWidth="2" />
                </svg>
                <div>
                  <div className="w20261226-01-hearth-title">正午封炉 · 炉膛红炭未灭</div>
                  <div className="w20261226-01-hearth-sub">搪瓷缸热茶一团白雾 · 冻不死的寻常日子</div>
                </div>
              </div>
              <span className="w20261226-01-smoke-meter">时辰 {clockText}</span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

WinterMarketWorld.editionMeta = {
  articleId: '20261226-01',
  editionBadge: '',
  editionTitle: '冬晨霜雾与煤球烟：菜市口',
  fullBleed: true,
  surfaceTone: 'light',
};

export default WinterMarketWorld;
