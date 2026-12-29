import { useRef, useState } from 'react';
import type { CSSProperties, KeyboardEvent, PointerEvent } from 'react';
import {
  Reveal,
  readerSizeClass,
  useReducedMotion,
  useScrollProgress,
} from '../kit';
import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';
import './20261224-04.css';

function FrostedGlassMetalepsisWorld({ article, fontSize }: ExperimentalEditionProps) {
  const reducedMotion = useReducedMotion();
  const [stageRef, stageScroll] = useScrollProgress<HTMLDivElement>();
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const topRef = useRef<HTMLElement | null>(null);
  const draggingRef = useRef(false);

  // null = auto-glide with scroll (32% -> 52%); number = user-dragged glass sash position (14..86)
  const [manualPct, setManualPct] = useState<number | null>(null);

  const autoPct = reducedMotion ? 50 : 32 + stageScroll * 20;
  const glassPct = manualPct !== null ? manualPct : autoPct;

  const updateFromClientX = (clientX: number) => {
    const el = viewportRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / (rect.width || 1)) * 100;
    setManualPct(Math.min(86, Math.max(14, raw)));
  };

  const handlePointerDown = (e: PointerEvent<HTMLButtonElement>) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: PointerEvent<HTMLButtonElement>) => {
    if (!draggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: PointerEvent<HTMLButtonElement>) => {
    if (draggingRef.current) {
      draggingRef.current = false;
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setManualPct((prev) => Math.max(14, (prev ?? glassPct) - 8));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setManualPct((prev) => Math.min(86, (prev ?? glassPct) + 8));
    }
  };

  const loopToOpening = () => {
    topRef.current?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
  };

  const b0 = article.blocks[0];
  const b1 = article.blocks[1];
  const b2 = article.blocks[2];
  const b3 = article.blocks[3];
  const extraBlocks = article.blocks.slice(4);

  const stageStyle = {
    '--glass-pos': `${glassPct.toFixed(1)}%`,
  } as CSSProperties;

  return (
    <div className="w20261224-04">
      {/* Velvet Armchair & Frosted Study Window Hero */}
      <header ref={topRef} className="w04-hero">
        <div className="w04-title-pane">
          <div className="w04-kicker">
            {article.issueNumber} · 2026.12.24 · {article.genre}
          </div>
          <h1 className="w04-title">{article.title}</h1>
          <p className="w04-subtitle">{article.subtitle}</p>

          <div className="w04-layer-legend" aria-label="双层叙事对照">
            <div className="w04-legend-chip w04-legend-study">
              <strong>内层 · 书房之中</strong>
              <div>墨绿天鹅绒扶手椅 · 壁炉木柴</div>
            </div>
            <div className="w04-legend-chip w04-legend-book">
              <strong>外层 · 书页之内</strong>
              <div>暮色冻雪小径 · 铜钥匙与路灯</div>
            </div>
          </div>

          <div className="w04-byline">
            <span>仿 {article.inspiredAuthor} · {article.inspiredWork}</span>
            <span className="tabular-nums">{article.wordCount} 字</span>
          </div>
        </div>

        <figure className="w04-plate-fig">
          <div className="w04-plate-frame">
            <img
              src={resolveAssetPath(article.image)}
              alt={article.imageCaption || article.title}
              className="w04-plate-img"
            />
          </div>
          <figcaption className="w04-plate-cap">
            <span>{article.imageCaption}</span>
            <span>METALEPSIS · 嵌套闭环</span>
          </figcaption>
        </figure>
      </header>

      {/* Dual-Layer Narrative & Draggable Frosted Glass Seam */}
      <article className="w04-narrative">
        {/* Paragraph 0: Reader in the Study */}
        {b0 && (
          <Reveal variant="w04-cue" threshold={0.05}>
            <section className="w04-layer-card w04-layer-study" aria-label="第一层：书房读者">
              <div className="w04-layer-tag">
                <span>LAYER A · 书房之内</span>
                <span>壁炉与墨绿扶手椅</span>
              </div>
              <div className={`w04-prose w04-lead book-prose ${readerSizeClass(fontSize)}`}>
                <p>{b0.text}</p>
              </div>
            </section>
          </Reveal>
        )}

        {/* Paragraph 1: Visitor inside the Book */}
        {b1 && (
          <Reveal variant="w04-cue" threshold={0.05}>
            <section className="w04-layer-card w04-layer-book" aria-label="第二层：书中来访者">
              <div className="w04-layer-tag">
                <span>LAYER B · 书页之中</span>
                <span>暮色林间与铜钥匙</span>
              </div>
              <div className={`w04-prose book-prose ${readerSizeClass(fontSize)}`}>
                <p>{b1.text}</p>
              </div>
            </section>
          </Reveal>
        )}

        {/* Interactive Draggable Frosted Glass Sash Merging Both Worlds */}
        <section
          ref={stageRef}
          className="w04-glass-stage"
          style={stageStyle}
          aria-label="可拖动霜窗玻璃层：书房与书中世界重合"
        >
          <div className="w04-glass-header">
            <span>霜窗玻璃层 · 拖动窗棂铜钮或滚动查看两重现实重合</span>
            <span className="tabular-nums">玻璃覆层 {Math.round(glassPct)}%</span>
          </div>

          <div ref={viewportRef} className="w04-glass-viewport">
            {/* Base layer: Inside the book */}
            <div className="w04-pane-under">
              <div className="w04-pane-side">
                <div className="w04-pane-eyebrow">窗外 · 书页里的冻雪小径</div>
                <h2 className="w04-pane-heading">迟到的来访者</h2>
                <ul className="w04-pane-list">
                  <li>口袋里攥着冰凉的铜钥匙</li>
                  <li>绕过雪地里孤零零的铁艺路灯</li>
                  <li>踏上通往后廊的三级石阶</li>
                </ul>
              </div>
              <div className="w04-pane-side">
                <div className="w04-pane-eyebrow">门缝 · 紧靠荒园的书房</div>
                <h2 className="w04-pane-heading">一线安静的暖光</h2>
                <ul className="w04-pane-list">
                  <li>十年前借走之物放回门廊矮桌</li>
                  <li>不落栓的边门极轻一声低吟</li>
                  <li>将书房门推开一道极窄的缝</li>
                </ul>
              </div>
            </div>

            {/* Draggable frosted glass overlay (backdrop-filter!) */}
            <div className="w04-pane-glass" aria-hidden="true">
              <div className="w04-pane-side">
                <div className="w04-pane-eyebrow">窗内 · 隔着霜花的书房</div>
                <div className="w04-pane-heading">读着平装书的人</div>
                <ul className="w04-pane-list">
                  <li>壁炉里添了两块木柴，炭火轻爆</li>
                  <li>陷进墨绿色天鹅绒扶手椅</li>
                  <li>左肘撑在深色木扶手上</li>
                </ul>
              </div>
              <div className="w04-pane-side">
                <div className="w04-pane-eyebrow">重合 · 椅背正对着房门</div>
                <div className="w04-pane-heading">折了角的最后一页</div>
                <ul className="w04-pane-list">
                  <li>霜窗映出枯枝与铁艺路灯</li>
                  <li>纸页间的寒意渗过指尖</li>
                  <li>门外与门内严丝合缝</li>
                </ul>
              </div>
            </div>

            {/* Accessible Draggable Wooden Mullion Handle */}
            <button
              type="button"
              className="w04-sash-handle"
              aria-label={`拖动霜窗玻璃层，当前覆盖 ${Math.round(glassPct)}%，可用左右方向键移动`}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              onKeyDown={handleKeyDown}
            >
              <span className="w04-sash-bar" aria-hidden="true" />
              <span className="w04-sash-knob" aria-hidden="true">
                ⇄
              </span>
            </button>
          </div>
        </section>

        {/* Paragraph 2: The Seam / Convergence */}
        {b2 && (
          <Reveal variant="w04-cue" threshold={0.05}>
            <section className="w04-layer-card w04-layer-seam" aria-label="双层缝合">
              <div className="w04-layer-tag">
                <span>SEAM · 内外缝合线</span>
                <span>铅字河流与门缝暖光</span>
              </div>
              <div className={`w04-prose book-prose ${readerSizeClass(fontSize)}`}>
                <p>{b2.text}</p>
              </div>
            </section>
          </Reveal>
        )}

        {/* Paragraph 3: Metalepsis Closure */}
        {b3 && (
          <Reveal variant="w04-cue" threshold={0.05}>
            <section className="w04-layer-card w04-layer-loop" aria-label="闭环结局">
              <div className="w04-layer-tag">
                <span>CLOSURE · 门缝之后</span>
                <span>最后一页回到第一页</span>
              </div>
              <div className={`w04-prose book-prose ${readerSizeClass(fontSize)}`}>
                <p>{b3.text}</p>
              </div>

              <div className="w04-loop-footer">
                <span>霜窗 · 枯树 · 路灯 · 墨绿天鹅绒扶手椅 · 最后一页</span>
                <button
                  type="button"
                  className="w04-loop-btn"
                  aria-label="回到开篇重新翻开折了角的那一页"
                  onClick={loopToOpening}
                >
                  回到折角第一页 ↑
                </button>
              </div>
            </section>
          </Reveal>
        )}

        {extraBlocks.map((b, i) => (
          <div key={`ex-${i}`} className={`w04-prose book-prose ${readerSizeClass(fontSize)}`}>
            <p>{b.text}</p>
          </div>
        ))}
      </article>
    </div>
  );
}

FrostedGlassMetalepsisWorld.editionMeta = {
  articleId: '20261224-04',
  editionBadge: '',
  editionTitle: '墨绿扶手椅与可拖动霜窗玻璃层版',
  fullBleed: true,
  surfaceTone: 'dark',
};

export default FrostedGlassMetalepsisWorld;
