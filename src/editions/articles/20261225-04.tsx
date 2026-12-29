import { useCallback, useState } from 'react';
import { resolveAssetPath } from '../../utils/text';
import {
  Reveal,
  readerSizeClass,
  seeded,
  useActiveStep,
  useMounted,
  usePointer,
} from '../kit';
import type { ExperimentalEditionProps } from '../types';
import './20261225-04.css';

// Deterministic dry alkali wind dust motes (SSR safe)
const WIND_MOTES = (() => {
  const rand = seeded(2026122504);
  return Array.from({ length: 24 }, (_, i) => ({
    id: i,
    top: `${(4 + rand() * 90).toFixed(1)}%`,
    size: `${(1.8 + rand() * 2.6).toFixed(1)}px`,
    duration: `${(11 + rand() * 14).toFixed(1)}s`,
    delay: `-${(rand() * 18).toFixed(1)}s`,
  }));
})();

/** Split an interlude string into individual quoted voices without modifying a single character. */
function splitVoicesVerbatim(text: string): string[] {
  const parts = text.split(/(?=“)/).filter(Boolean);
  return parts.length > 0 ? parts : [text];
}

function GhostWhisperSlab({
  stepIndex,
  label,
  text,
  near,
  pinned,
  onTogglePin,
  sizeClass,
}: {
  stepIndex: number;
  label: string;
  text: string;
  near: boolean;
  pinned: boolean;
  onTogglePin: () => void;
  sizeClass: string;
}) {
  const [slabRef, pointer] = usePointer<HTMLDivElement>();
  const illuminated = near || pinned || pointer.active;
  const voices = splitVoicesVerbatim(text);

  const gx = pointer.active ? Math.round(pointer.x * 100) : 45;
  const gy = pointer.active ? Math.round(pointer.y * 100) : 50;

  return (
    <aside
      ref={slabRef}
      data-step={stepIndex}
      className={`w20261225-04-whisper ${illuminated ? 'w20261225-04-whisper--near' : ''}`}
      aria-label={`复调低语：${label}`}
    >
      <div
        className="w20261225-04-whisper-glow"
        style={{
          background: `radial-gradient(circle 280px at ${gx}% ${gy}%, rgba(219, 227, 237, 0.16), transparent 72%)`,
        }}
        aria-hidden="true"
      />

      <div className="w20261225-04-whisper-top">
        <span className="w20261225-04-whisper-tag">POLYPHONY · {label}</span>
        <button
          type="button"
          className="w20261225-04-listen-btn"
          aria-label={pinned ? `松开${label}的细听聚焦` : `贴近细听${label}`}
          aria-pressed={pinned}
          onClick={onTogglePin}
        >
          {pinned ? '正在细听' : '贴近细听'}
        </button>
      </div>

      <div className={`w20261225-04-voices book-prose ${sizeClass}`}>
        {voices.map((voice, vIdx) => (
          <span
            key={vIdx}
            className={`w20261225-04-voice ${vIdx % 2 === 1 ? 'w20261225-04-voice--alt' : ''}`}
          >
            {voice}
          </span>
        ))}
      </div>
    </aside>
  );
}

function RulfoGraySaltTownWorld({ article, fontSize }: ExperimentalEditionProps) {
  const mounted = useMounted();
  const [stageRef, activeStep] = useActiveStep<HTMLDivElement>();
  const [pinnedWhispers, setPinnedWhispers] = useState<Record<number, boolean>>({});

  const sizeClass = readerSizeClass(fontSize);
  const currentStep = mounted ? activeStep : -1;

  const togglePin = useCallback((idx: number) => {
    setPinnedWhispers((prev) => ({ ...prev, [idx]: !prev[idx] }));
  }, []);

  // Split blocks cleanly before the moonlit abandoned cinema (block index 13)
  const townEntries = article.blocks.slice(0, 13).map((block, idx, arr) => ({
    block,
    idx,
    whisperOrdinal:
      block.type === 'interlude'
        ? arr.slice(0, idx).filter((b) => b.type === 'interlude').length
        : -1,
  }));
  const cinemaBlocks = article.blocks.slice(13);

  return (
    <div className="w20261225-04">
      <div className="w20261225-04-wind" aria-hidden="true">
        {WIND_MOTES.map((m) => (
          <span
            key={m.id}
            className="w20261225-04-mote"
            style={{
              top: m.top,
              width: m.size,
              height: m.size,
              animationDuration: m.duration,
              animationDelay: m.delay,
            }}
          />
        ))}
      </div>

      <header className="w20261225-04-hero">
        <div className="w20261225-04-hero-inner">
          <figure className="w20261225-04-plate">
            <img
              src={resolveAssetPath(article.image)}
              alt={article.imageCaption || article.title}
              className="w20261225-04-plate-img"
            />
            {article.imageCaption && (
              <figcaption className="w20261225-04-plate-cap">
                <span>{article.imageCaption}</span>
                <span>12.25 · 盐碱沟</span>
              </figcaption>
            )}
          </figure>

          <div className="w20261225-04-title-block">
            <div className="w20261225-04-kicker">
              <span>{article.issueNumber}</span>
              <span>·</span>
              <span>{article.genre}</span>
              <span>·</span>
              <span>半匹蓝布</span>
            </div>
            <h1 className="w20261225-04-title">{article.title}</h1>
            <p className="w20261225-04-subtitle">{article.subtitle}</p>
            <div className="w20261225-04-meta">
              <span>仿 {article.inspiredAuthor} · {article.inspiredWork}</span>
              <span className="tabular-nums">{article.wordCount} 字</span>
            </div>
          </div>
        </div>
      </header>

      <div ref={stageRef} className="w20261225-04-stage">
        <article className="w20261225-04-stream">
          {townEntries.map(({ block, idx, whisperOrdinal }) => {
            if (block.type === 'interlude') {
              const stepId = whisperOrdinal + 1;
              const label = whisperOrdinal === 0 ? '风中低语 · 碱壳脚步' : '墙缝回声 · 旧胶片';
              return (
                <GhostWhisperSlab
                  key={`w-${idx}`}
                  stepIndex={stepId}
                  label={label}
                  text={block.text}
                  near={currentStep === stepId}
                  pinned={Boolean(pinnedWhispers[stepId])}
                  onTogglePin={() => togglePin(stepId)}
                  sizeClass={sizeClass}
                />
              );
            }

            return (
              <Reveal
                key={`t-${idx}`}
                as="div"
                className={`w20261225-04-prose book-prose ${sizeClass}`}
                variant="w20261225-04-drift"
                threshold={0.01}
              >
                <p className={idx === 0 ? 'w20261225-04-lead' : undefined}>{block.text}</p>
              </Reveal>
            );
          })}

          <section
            data-step="3"
            className="w20261225-04-cinema-zone"
            aria-label="镇西老电影院与月光银幕"
          >
            <div className="w20261225-04-cinema-head">
              <span>镇西 · 白石灰老电影院</span>
              <span>月光银幕 · 放映台</span>
            </div>

            <div className={`w20261225-04-prose book-prose ${sizeClass}`}>
              {cinemaBlocks.map((block, idx) => (
                <Reveal
                  key={`c-${idx}`}
                  as="div"
                  variant="w20261225-04-drift"
                  threshold={0.01}
                >
                  <p>{block.text}</p>
                </Reveal>
              ))}
            </div>

            <div className="w20261225-04-cloth-mark">
              <span>旧报纸解开 · 半匹蓝布平放放映台</span>
              <span>灰盐镇 · 风声不止</span>
            </div>
          </section>
        </article>
      </div>
    </div>
  );
}

RulfoGraySaltTownWorld.editionMeta = {
  articleId: '20261225-04',
  editionBadge: '',
  editionTitle: '风沙微粒与墙缝复调低语版',
  fullBleed: true,
  surfaceTone: 'dark',
};

export default RulfoGraySaltTownWorld;
