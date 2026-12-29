import { useCallback, useMemo, useState } from 'react';
import type { CSSProperties } from 'react';
import {
  Reveal,
  readerSizeClass,
  seeded,
  useMounted,
  usePointer,
  useReducedMotion,
  useSpanProgress,
} from '../kit';
import type { ExperimentalEditionProps } from '../types';
import { resolveAssetPath } from '../../utils/text';
import './20261229-03.css';

interface SpecimenMeta {
  code: string;
  year: string;
  label: string;
  angle: string;
  motif: 'prism' | 'tweed' | 'coin' | 'amber' | 'anchor' | 'mirror';
}

const SPECIMENS: SpecimenMeta[] = [
  { code: 'SP-01', year: '2026 · 15:45', label: '悬浮尘埃与蓝荧光微粒', angle: '42.0°', motif: 'prism' },
  { code: 'SP-02', year: 'HARRIS TWEED', label: '粗花呢大衣与樟脑气息', angle: '41.4°', motif: 'tweed' },
  { code: 'SP-03', year: '1994 · 华北平原', label: '铝镁合金一角菊花硬币', angle: '42.2°', motif: 'coin' },
  { code: 'SP-04', year: '16:00 · 琥珀', label: '六角复眼晶格与入射光', angle: '42.0°', motif: 'amber' },
  { code: 'SP-05', year: 'BRASS BUTTON', label: '展翅之锚黄铜纽扣', angle: '42.6°', motif: 'anchor' },
  { code: 'SP-06', year: '1994 ⇄ 2026', label: '三十二年叠影与黑珊瑚暮霭', angle: '43.1°', motif: 'mirror' },
];

interface DustMote {
  id: number;
  left: number;
  top: number;
  size: number;
  hue: string;
}

function buildDustMotes(): DustMote[] {
  const rnd = seeded(2026122903);
  const hues = ['#7CE8F2', '#F7C96B', '#F07E9C', '#E8E3D5', '#9BC8F5'];
  return Array.from({ length: 24 }, (_, idx) => ({
    id: idx,
    left: Math.round(rnd() * 94 + 3),
    top: Math.round(rnd() * 88 + 6),
    size: Number((1.6 + rnd() * 2.6).toFixed(1)),
    hue: hues[idx % hues.length],
  }));
}

function SpecimenWingSvg({ motif }: { motif: SpecimenMeta['motif'] }) {
  return (
    <svg viewBox="0 0 112 72" className="w20261229-03-wing-svg" aria-hidden="true">
      {/* Delicate pinned butterfly wing geometry unique per specimen */}
      <g stroke="currentColor" fill="none" strokeWidth="1.1">
        <path d="M56 12 L56 60" strokeWidth="1.5" />
        <circle cx="56" cy="24" r="2.2" fill="#C9A45C" stroke="none" />
        {motif === 'prism' && (
          <>
            <path d="M56 26 C38 8, 12 12, 16 32 C19 44, 38 42, 56 38" opacity="0.85" />
            <path d="M56 26 C74 8, 100 12, 96 32 C93 44, 74 42, 56 38" opacity="0.85" />
            <path d="M56 38 C40 44, 24 62, 36 62 C46 62, 52 52, 56 46" opacity="0.65" />
            <path d="M56 38 C72 44, 88 62, 76 62 C66 62, 60 52, 56 46" opacity="0.65" />
            <line x1="22" y1="22" x2="90" y2="50" stroke="#4FD4DE" strokeWidth="0.9" opacity="0.7" />
            <line x1="20" y1="25" x2="88" y2="53" stroke="#E86284" strokeWidth="0.9" opacity="0.65" />
          </>
        )}
        {motif === 'tweed' && (
          <>
            <path d="M56 24 C36 10, 14 18, 18 36 C21 48, 42 46, 56 40" />
            <path d="M56 24 C76 10, 98 18, 94 36 C91 48, 70 46, 56 40" />
            <path d="M26 24 L36 34 M32 20 L42 30 M76 20 L66 30 M82 24 L72 34" stroke="#6E8B74" />
            <path d="M56 40 C42 46, 32 60, 42 60 C50 60, 53 50, 56 46" opacity="0.7" />
            <path d="M56 40 C70 46, 80 60, 70 60 C62 60, 59 50, 56 46" opacity="0.7" />
          </>
        )}
        {motif === 'coin' && (
          <>
            <circle cx="56" cy="36" r="22" stroke="#9EA7AE" strokeWidth="1.4" />
            <circle cx="56" cy="36" r="17" stroke="#9EA7AE" strokeDasharray="2 2.5" opacity="0.7" />
            <path d="M56 23 L56 49 M43 36 L69 36 M47 27 L65 45 M65 27 L47 45" stroke="#C9A45C" opacity="0.65" />
          </>
        )}
        {motif === 'amber' && (
          <>
            <polygon points="56,12 78,24 78,48 56,60 34,48 34,24" stroke="#D99838" strokeWidth="1.3" />
            <polygon points="56,20 70,28 70,44 56,52 42,44 42,28" stroke="#E5B95C" strokeWidth="0.9" opacity="0.75" />
            <path d="M56 26 C38 14, 22 22, 26 36 C29 44, 44 44, 56 40" opacity="0.8" />
            <path d="M56 26 C74 14, 90 22, 86 36 C83 44, 68 44, 56 40" opacity="0.8" />
          </>
        )}
        {motif === 'anchor' && (
          <>
            <circle cx="56" cy="36" r="21" stroke="#C9A45C" strokeWidth="1.5" />
            <path d="M56 20 L56 50 M46 27 L66 27 M41 41 C45 50, 67 50, 71 41" stroke="#C9A45C" strokeWidth="1.4" />
            <path d="M36 30 C24 22, 16 26, 20 36 M76 30 C88 22, 96 26, 92 36" opacity="0.7" />
          </>
        )}
        {motif === 'mirror' && (
          <>
            <rect x="30" y="12" width="52" height="48" rx="24" stroke="#A6B7C0" strokeWidth="1.2" />
            <path d="M56 16 L56 56" strokeDasharray="3 3" opacity="0.6" />
            <path d="M40 46 C44 34, 50 30, 56 30 C62 30, 68 34, 72 46" stroke="#C9A45C" strokeWidth="1.2" />
            <path d="M22 24 L90 48" stroke="#5CE1E6" strokeWidth="0.8" opacity="0.65" />
          </>
        )}
      </g>
    </svg>
  );
}

function PrismOvercoatWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass = readerSizeClass(fontSize);
  const mounted = useMounted();
  const reducedMotion = useReducedMotion();
  const [pointerRef, pointer] = usePointer<HTMLDivElement>();
  const [spanRef, spanProgress] = useSpanProgress<HTMLDivElement>();
  const [focusedSpecimen, setFocusedSpecimen] = useState<number | null>(null);

  const motes = useMemo(() => buildDustMotes(), []);

  // Combine desktop pointer light source with smooth scroll fallback for mobile/idle
  const lightX = mounted && !reducedMotion ? (pointer.active ? pointer.x : 0.25 + spanProgress * 0.55) : 0.42;
  const lightY = mounted && !reducedMotion ? (pointer.active ? pointer.y : 0.2 + Math.sin(spanProgress * Math.PI) * 0.55) : 0.36;

  // RGB chromatic shift values in px (-6..+6)
  const dispX = reducedMotion ? 2 : Number(((lightX - 0.5) * 9).toFixed(2));
  const dispY = reducedMotion ? 1 : Number(((lightY - 0.5) * 5).toFixed(2));
  const incidenceDeg = (39.5 + lightX * 5.0).toFixed(1);

  const handleToggleSpecimen = useCallback((index: number) => {
    setFocusedSpecimen((prev) => (prev === index ? null : index));
  }, []);

  const rootStyle = {
    '--lx': `${Math.round(lightX * 100)}%`,
    '--ly': `${Math.round(lightY * 100)}%`,
    '--disp-x': `${dispX}px`,
    '--disp-y': `${dispY}px`,
    '--neg-disp-x': `${-dispX}px`,
    '--neg-disp-y': `${-dispY}px`,
    '--beam-shift': `${Math.round((lightX - 0.5) * 28)}px`,
  } as CSSProperties;

  return (
    <div className="w20261229-03" ref={spanRef} style={rootStyle}>
      <div className="w20261229-03-stage" ref={pointerRef}>
        {/* Ambient 42-degree afternoon prism caustic band */}
        <div className="w20261229-03-prism-beam" aria-hidden="true" />

        {/* HERO: Naturalist Study Desk + Refracted Title */}
        <header className="w20261229-03-hero">
          <div className="w20261229-03-hero-inner">
            <div className="w20261229-03-hero-copy">
              <div className="w20261229-03-catalog-head">
                <span className="w20261229-03-catalog-badge">LEPIDOPTERA · 记忆标本箱</span>
                <span className="w20261229-03-angle-readout tabular-nums">
                  入射角 {incidenceDeg}° · 10× ZEISS
                </span>
              </div>

              <h1 className="w20261229-03-title w20261229-03-chromatic">{article.title}</h1>
              <p className="w20261229-03-subtitle">{article.subtitle}</p>

              <div className="w20261229-03-spectrum-bar" aria-hidden="true" />

              <p className="w20261229-03-excerpt">{article.excerpt}</p>

              <div className="w20261229-03-meta">
                <span>仿 {article.inspiredAuthor}</span>
                <span>·</span>
                <span>{article.inspiredWork}</span>
                <span>·</span>
                <span>{article.genre}</span>
                <span>·</span>
                <span className="tabular-nums">{article.wordCount} 字</span>
              </div>
            </div>

            <figure className="w20261229-03-hero-vitrine">
              <div className="w20261229-03-glass-case">
                <img
                  src={resolveAssetPath(article.image)}
                  alt={article.imageCaption || article.title}
                  className="w20261229-03-hero-img"
                />
                {/* Interactive optical loupe reticle sweeping with light source */}
                <div className="w20261229-03-loupe-ring" aria-hidden="true">
                  <span className="w20261229-03-loupe-cross" />
                </div>
                {/* Floating dust motes nebula */}
                <div className="w20261229-03-dust-layer" aria-hidden="true">
                  {motes.map((m) => (
                    <span
                      key={m.id}
                      className="w20261229-03-mote"
                      style={{
                        left: `${m.left}%`,
                        top: `${m.top}%`,
                        width: `${m.size}px`,
                        height: `${m.size}px`,
                        backgroundColor: m.hue,
                      }}
                    />
                  ))}
                </div>
              </div>
              {article.imageCaption && (
                <figcaption className="w20261229-03-figcaption">{article.imageCaption}</figcaption>
              )}
            </figure>
          </div>
        </header>

        {/* PRISMATIC OPTICS KEYLINE STRIP */}
        <section className="w20261229-03-refraction-band" aria-label="四十二度入射角">
          <div className="w20261229-03-refraction-inner">
            <p className="w20261229-03-refracted-quote w20261229-03-chromatic">
              你无法平视它，你必须倾斜你的头颅，让黄昏四点钟那种发红的光线以恰好四十二度的入射角照进来。
            </p>
            <span className="w20261229-03-refraction-hint">
              移动指针（触屏上下滚动）以折射棱镜光谱 · 点按标本铜针以校焦检视
            </span>
          </div>
        </section>

        {/* SPECIMEN DRAWER CABINET: ALL 6 BLOCKS MOUNTED AS CURATED BOXES */}
        <section className="w20261229-03-cabinet" aria-label="记忆标本盒">
          <div className="w20261229-03-cabinet-inner">
            {article.blocks.map((block, idx) => {
              const spec = SPECIMENS[idx] ?? {
                code: `SP-0${idx + 1}`,
                year: '2026',
                label: '记忆切片',
                angle: '42.0°',
                motif: 'prism' as const,
              };
              const isFocused = focusedSpecimen === idx;

              return (
                <Reveal
                  as="article"
                  key={`sp-${idx}`}
                  variant="w20261229-03-reveal"
                  threshold={0.01}
                  className={`w20261229-03-specimen-box ${isFocused ? 'is-focused' : ''}`}
                >
                  {/* Recessed walnut tray header with brass specimen pin button */}
                  <div className="w20261229-03-tray-header">
                    <div className="w20261229-03-tray-id">
                      <span className="w20261229-03-sp-code tabular-nums">{spec.code}</span>
                      <span className="w20261229-03-sp-year">{spec.year}</span>
                    </div>

                    <button
                      type="button"
                      className="w20261229-03-pin-btn"
                      onClick={() => handleToggleSpecimen(idx)}
                      aria-pressed={isFocused}
                      aria-label={`使用十倍放大镜检视标本 ${spec.code}：${spec.label}`}
                    >
                      <span className="w20261229-03-brass-pin" aria-hidden="true" />
                      <span>{isFocused ? `42° 琥珀校焦中 · ${spec.angle}` : '10× 校焦'}</span>
                    </button>
                  </div>

                  {/* Specimen Mat Card: Wing Diagram Plate + High-Contrast Archival Ivory Prose */}
                  <div className="w20261229-03-specimen-mat">
                    <div className="w20261229-03-plate-cell">
                      <SpecimenWingSvg motif={spec.motif} />
                      <div className="w20261229-03-plate-label">
                        <span className="w20261229-03-plate-name">{spec.label}</span>
                        <span className="w20261229-03-scale-rule" aria-hidden="true">
                          <span>10 mm</span>
                        </span>
                      </div>
                    </div>

                    <div className={`w20261229-03-prose book-prose ${sizeClass}`}>
                      <p className={idx === 0 ? 'w20261229-03-dropcap' : undefined}>{block.text}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </section>

        {article.footnotes && article.footnotes.length > 0 && (
          <section className="w20261229-03-footnotes" aria-label="注释">
            <div className="w20261229-03-footnotes-inner">
              {article.footnotes.map((fn, idx) => (
                <p key={`fn-${idx}`}>{fn}</p>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

PrismOvercoatWorld.editionMeta = {
  articleId: '20261229-03',
  editionBadge: '',
  editionTitle: '四十二度棱镜与记忆标本箱',
  fullBleed: true,
  surfaceTone: 'dark' as const,
};

export default PrismOvercoatWorld;
