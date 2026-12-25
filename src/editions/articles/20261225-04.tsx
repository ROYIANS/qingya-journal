import { useEffect, useRef, useState } from 'react';
import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';

const TITLE_SCATTER = [
  { char: '灰', shift: 0 },
  { char: '盐', shift: 16 },
  { char: '镇', shift: 4 },
  { char: '的', shift: 24 },
  { char: '十', shift: 8 },
  { char: '二', shift: 28 },
  { char: '月', shift: 10 },
  { char: '没', shift: 30 },
  { char: '有', shift: 14 },
  { char: '雪', shift: 2 },
];

function AlkaliWindCanvas({ active }: { active: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const grains = Array.from({ length: 48 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: 0.55 + Math.random() * 1.4,
      vy: (Math.random() - 0.5) * 0.25,
      r: 0.7 + Math.random() * 1.5,
      a: 0.1 + Math.random() * 0.22,
    }));

    let rafId = 0;
    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (active) {
        for (const g of grains) {
          g.x += g.vx;
          g.y += g.vy;
          if (g.x > canvas.width) {
            g.x = -4;
            g.y = Math.random() * canvas.height;
          }
          ctx.fillStyle = `rgba(148, 140, 128, ${g.a.toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(g.x, g.y, g.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);
    return () => window.cancelAnimationFrame(rafId);
  }, [active]);

  return (
    <canvas
      ref={canvasRef}
      width={900}
      height={260}
      className="exp-dust-canvas"
      aria-hidden="true"
    />
  );
}

function GraySaltCinemaEdition({ article, fontSize }: ExperimentalEditionProps) {
  const [projectorOn, setProjectorOn] = useState(true);
  const [windOn, setWindOn] = useState(true);
  const [reelSoundOn, setReelSoundOn] = useState(false);
  const timerRef = useRef<number | null>(null);

  const sizeClass =
    fontSize === 'sm' ? 'reader-sm' : fontSize === 'lg' ? 'reader-lg' : 'reader-md';

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearInterval(timerRef.current);
    };
  }, []);

  const toggleReelSound = () => {
    if (reelSoundOn) {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
      setReelSoundOn(false);
      return;
    }

    setReelSoundOn(true);
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const click = () => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(160, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(48, ctx.currentTime + 0.025);
        gain.gain.setValueAtTime(0.055, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.03);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.035);
      };
      click();
      timerRef.current = window.setInterval(click, 240);
    } catch {
      // Visual projector still runs cleanly
    }
  };

  return (
    <div className="exp-rulfo-page">
      {/* Wind-blown Alkali Dust Header Stage */}
      <header className="exp-rulfo-banner">
        <AlkaliWindCanvas active={windOn} />
        <div className="exp-rulfo-banner-inner">
          <div className="ed-rulfo-head" style={{ marginBottom: 0 }}>
            <div className="ed-rulfo-title-stage">
              <div className="ed-rulfo-kicker">
                <span>COMALA ECHO · 仿 {article.inspiredAuthor}</span>
                <div className="exp-mini-switches">
                  <button
                    type="button"
                    className="ed-wind-toggle"
                    onClick={() => setWindOn((v) => !v)}
                  >
                    {windOn ? '碱风：吹拂中' : '碱风：已停'}
                  </button>
                  <button
                    type="button"
                    className="ed-wind-toggle"
                    onClick={toggleReelSound}
                  >
                    {reelSoundOn ? '放映机哒哒声：开' : '听老放映机声'}
                  </button>
                </div>
              </div>

              <h1 className="ed-rulfo-title" aria-label={article.title}>
                {TITLE_SCATTER.map((item, idx) => (
                  <span
                    key={idx}
                    className="ed-scatter-char"
                    style={{ transform: `translateY(${windOn ? item.shift : 0}px)` }}
                    aria-hidden="true"
                  >
                    {item.char}
                  </span>
                ))}
              </h1>

              <p className="ed-rulfo-sub">{article.subtitle}</p>
            </div>

            <aside className="ed-rulfo-vert-echo" aria-hidden="true">
              身子没回来，念头早回来了。
            </aside>
          </div>
        </div>
      </header>

      {/* Act 1: Entering the Alkali Town (Living voice left, Ghost voices drifting right) */}
      <article className={`ed-rulfo-stream book-prose ${sizeClass}`}>
        {article.blocks.slice(0, 14).map((block, idx) => {
          if (block.type === 'interlude') {
            return (
              <aside key={`g-${idx}`} className="ed-voice-ghost" aria-label="风中回声">
                <span className="ed-ghost-tag">〔风声 · 墙缝回声〕</span>
                <p>{block.text}</p>
              </aside>
            );
          }
          return (
            <p key={`l-${idx}`} className="ed-voice-living">
              {block.text}
            </p>
          );
        })}
      </article>

      {/* Act 2: Immersive 16mm Old Cinema Darkroom Projection Stage */}
      <section
        className={`exp-cinema-room ${projectorOn ? 'is-darkroom' : ''}`}
        aria-label="老电影院月光放映室"
      >
        <div className="exp-cinema-beam" aria-hidden="true" />

        <div className="exp-cinema-bar">
          <span className="exp-cinema-label">
            16MM OLD CINEMA · 塌了一角的白石灰墙
          </span>
          <button
            type="button"
            className="exp-cinema-toggle"
            onClick={() => setProjectorOn((v) => !v)}
          >
            {projectorOn ? '切回日光纸页' : '进入暗室月光放映'}
          </button>
        </div>

        <figure className="exp-cinema-plate">
          <img
            src={resolveAssetPath(article.image)}
            alt={article.imageCaption || article.title}
            className="plate-img"
          />
          <figcaption className="exp-cinema-caption">{article.imageCaption}</figcaption>
        </figure>

        <div className={`exp-cinema-prose book-prose ${sizeClass}`}>
          {article.blocks.slice(14, 21).map((block, i) => {
            const idx = i + 14;
            const isSpectral = idx === 16 || idx === 19;
            return (
              <p key={idx} className={isSpectral ? 'exp-cinema-spectral' : undefined}>
                {block.text}
              </p>
            );
          })}
        </div>
      </section>

      {/* Epilogue: Stepping back into the night wind */}
      <article className={`ed-rulfo-stream book-prose ${sizeClass}`} style={{ marginTop: '2.5rem' }}>
        {article.blocks.slice(21).map((block, i) => (
          <p key={`end-${i}`} className="ed-voice-living">
            {block.text}
          </p>
        ))}
      </article>
    </div>
  );
}

GraySaltCinemaEdition.editionMeta = {
  articleId: '20261225-04',
  editionBadge: '风蚀暗室放映',
  editionTitle: '碱风粒子、16mm月光暗室与复调回声版',
};

export default GraySaltCinemaEdition;
