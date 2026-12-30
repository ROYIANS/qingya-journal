import { useMemo, useState } from 'react';
import {
  Reveal,
  readerSizeClass,
  seeded,
  useActiveStep,
  useReducedMotion,
  useSpanProgress,
} from '../kit';
import type { ExperimentalEditionProps } from '../types';
import { resolveAssetPath } from '../../utils/text';
import './20261230-05.css';

interface StelaPoem {
  numeral: string;
  heading: string;
  stanzas: string[][];
}

const STELA_GLYPHS = ['door', 'vessel', 'plumb', 'watch', 'cygnus'] as const;

function StelaGlyph({ kind }: { kind: (typeof STELA_GLYPHS)[number] }) {
  switch (kind) {
    case 'door':
      return (
        <svg viewBox="0 0 48 48" className="w20261230-05-glyph" aria-hidden="true">
          <rect x="11" y="7" width="26" height="34" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <line x1="24" y1="7" x2="24" y2="41" stroke="currentColor" strokeWidth="0.9" strokeDasharray="3 3" />
        </svg>
      );
    case 'vessel':
      return (
        <svg viewBox="0 0 48 48" className="w20261230-05-glyph" aria-hidden="true">
          <circle cx="24" cy="24" r="15" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <ellipse cx="24" cy="20" rx="11" ry="4" fill="none" stroke="currentColor" strokeWidth="0.9" />
        </svg>
      );
    case 'plumb':
      return (
        <svg viewBox="0 0 48 48" className="w20261230-05-glyph" aria-hidden="true">
          <line x1="24" y1="6" x2="24" y2="33" stroke="currentColor" strokeWidth="1.2" />
          <polygon points="19,33 29,33 24,42" fill="currentColor" />
        </svg>
      );
    case 'watch':
      return (
        <svg viewBox="0 0 48 48" className="w20261230-05-glyph" aria-hidden="true">
          <circle cx="24" cy="24" r="16" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2 3" />
          <circle cx="24" cy="24" r="4" fill="currentColor" />
        </svg>
      );
    case 'cygnus':
      return (
        <svg viewBox="0 0 48 48" className="w20261230-05-glyph" aria-hidden="true">
          <line x1="24" y1="8" x2="24" y2="40" stroke="currentColor" strokeWidth="1.1" />
          <line x1="10" y1="22" x2="38" y2="22" stroke="currentColor" strokeWidth="1.1" />
          <circle cx="24" cy="8" r="2.2" fill="currentColor" />
          <circle cx="24" cy="22" r="2.5" fill="currentColor" />
          <circle cx="10" cy="22" r="1.8" fill="currentColor" />
          <circle cx="38" cy="22" r="1.8" fill="currentColor" />
          <circle cx="24" cy="40" r="2" fill="currentColor" />
        </svg>
      );
  }
}

function groupRilkePoems(blocks: ExperimentalEditionProps['article']['blocks']): StelaPoem[] {
  const result: StelaPoem[] = [];
  let current: StelaPoem | null = null;

  for (const b of blocks) {
    if (b.type === 'section') {
      const m = b.text.match(/^([ⅠⅡⅢⅣⅤ]+)\.\s*(.*)$/);
      current = {
        numeral: m ? m[1] : String(result.length + 1),
        heading: m ? m[2] : b.text,
        stanzas: [],
      };
      result.push(current);
    } else if (b.type === 'poem') {
      if (!current) {
        current = { numeral: 'Ⅰ', heading: '', stanzas: [] };
        result.push(current);
      }
      const parts = b.text.split(/\n\s*\n/).map((chunk) =>
        chunk
          .split('\n')
          .map((l) => l.trim())
          .filter(Boolean),
      );
      current.stanzas.push(...parts);
    }
  }
  return result;
}

const STARS = (() => {
  const rnd = seeded(2026123005);
  return Array.from({ length: 42 }, (_, i) => ({
    id: i,
    x: Number((rnd() * 100).toFixed(2)),
    y: Number((rnd() * 100).toFixed(2)),
    r: Number((0.7 + rnd() * 1.3).toFixed(2)),
    o: Number((0.25 + rnd() * 0.65).toFixed(2)),
  }));
})();

function RilkeCelestialStelaWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass = readerSizeClass(fontSize);
  const reduced = useReducedMotion();
  const [rootRef, progress] = useSpanProgress<HTMLDivElement>();
  const [stelaeRef, activeStep] = useActiveStep<HTMLDivElement>();
  const [gravityWeighted, setGravityWeighted] = useState(false);

  const poems = useMemo(() => groupRilkePoems(article.blocks), [article.blocks]);

  // Cygnus meridian crossing angle: -18° -> +18° across reading
  const meridianDeg = Number((-18 + progress * 36).toFixed(1));
  const starRotation = reduced ? 0 : progress * 14;

  return (
    <div
      className={`w20261230-05 ${gravityWeighted ? 'w20261230-05-weighted' : ''}`}
      ref={rootRef}
    >
      {/* HERO: Subarctic Night Sky & Marble Monoliths */}
      <header className="w20261230-05-hero">
        <img
          src={resolveAssetPath(article.image)}
          alt={article.imageCaption || article.title}
          className="w20261230-05-hero-img"
        />
        <div className="w20261230-05-hero-mask" aria-hidden="true" />

        {/* Subtle rotating Cygnus starfield overlay */}
        <svg
          className="w20261230-05-sky-svg"
          viewBox="0 0 100 100"
          preserveAspectRatio="xMidYMid slice"
          style={{ transform: `rotate(${starRotation.toFixed(2)}deg)` }}
          aria-hidden="true"
        >
          {STARS.map((s) => (
            <circle key={s.id} cx={s.x} cy={s.y} r={s.r * 0.08} fill="#dfe9fa" opacity={s.o} />
          ))}
        </svg>

        <div className="w20261230-05-hero-body">
          <div className="w20261230-05-kicker">
            CYGNUS MERIDIAN · {meridianDeg >= 0 ? `+${meridianDeg}°` : `${meridianDeg}°`} · {article.genre}
          </div>
          <h1 className="w20261230-05-title">{article.title}</h1>
          <p className="w20261230-05-subtitle">{article.subtitle}</p>
          <p className="w20261230-05-excerpt">{article.excerpt}</p>
          <div className="w20261230-05-meta">
            <span>仿 {article.inspiredAuthor}</span>
            <span>{article.inspiredWork}</span>
            <span className="tabular-nums">{article.wordCount} 字</span>
          </div>
          {article.imageCaption && (
            <p className="w20261230-05-caption">{article.imageCaption}</p>
          )}
        </div>
      </header>

      {/* MERIDIAN BAR */}
      <div className="w20261230-05-meridian-bar">
        <div className="w20261230-05-meridian-inner">
          <span className="tabular-nums">
            天鹅座子午线 {meridianDeg >= 0 ? `+${meridianDeg}°` : `${meridianDeg}°`}
          </span>
          <span className="w20261230-05-meridian-active">
            第 {poems[Math.min(activeStep, poems.length - 1)]?.numeral || 'Ⅰ'} 碑 ·{' '}
            {poems[Math.min(activeStep, poems.length - 1)]?.heading || ''}
          </span>
          <button
            type="button"
            className="w20261230-05-plumb-btn"
            onClick={() => setGravityWeighted((v) => !v)}
            aria-pressed={gravityWeighted}
            aria-label="切换碑铭重力沉降留白"
          >
            {gravityWeighted ? '释放重力间距' : '称量沉默重力'}
          </button>
        </div>
      </div>

      {/* FIVE MARBLE STELAE */}
      <section className="w20261230-05-temple" ref={stelaeRef} aria-label="五首形而上组诗石碑">
        <div className="w20261230-05-plumb-line" aria-hidden="true" />

        {poems.map((poem, idx) => {
          const isActive = idx === activeStep;
          const glyphKind = STELA_GLYPHS[idx % STELA_GLYPHS.length];
          return (
            <Reveal
              as="article"
              key={`stela-${poem.numeral}`}
              variant="w20261230-05-rise"
              className={`w20261230-05-stela ${isActive ? 'is-active' : ''}`}
              threshold={0.02}
            >
              <div data-step={idx} className="w20261230-05-stela-inner">
                <div className="w20261230-05-stela-head">
                  <StelaGlyph kind={glyphKind} />
                  <div>
                    <div className="w20261230-05-stela-kicker">STELA {poem.numeral}</div>
                    <h2 className="w20261230-05-stela-title">
                      {poem.numeral}. {poem.heading}
                    </h2>
                  </div>
                </div>

                <div className={`w20261230-05-poem-body book-prose ${sizeClass}`}>
                  {poem.stanzas.map((stanza, sIdx) => (
                    <div key={`stz-${idx}-${sIdx}`} className="w20261230-05-stanza">
                      {stanza.map((line, lIdx) => (
                        <p key={`ln-${idx}-${sIdx}-${lIdx}`} className="w20261230-05-line">
                          {line}
                        </p>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          );
        })}
      </section>
    </div>
  );
}

RilkeCelestialStelaWorld.editionMeta = {
  articleId: '20261230-05',
  editionBadge: '',
  editionTitle: '极夜星轨大理石五碑版',
  fullBleed: true,
  surfaceTone: 'dark' as const,
};

export default RilkeCelestialStelaWorld;
