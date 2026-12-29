import { useMemo } from 'react';
import type { CSSProperties } from 'react';
import {
  Reveal,
  readerSizeClass,
  useActiveStep,
  useMounted,
  useReducedMotion,
  useSpanProgress,
} from '../kit';
import type { ExperimentalEditionProps } from '../types';
import { resolveAssetPath } from '../../utils/text';
import './20261229-05.css';

interface PoemGroup {
  index: number;
  roman: string;
  heading: string;
  stanzas: string[];
  side: 'left' | 'right';
}

const ROMAN_NUMS = ['Ⅰ', 'Ⅱ', 'Ⅲ', 'Ⅳ', 'Ⅴ'];

function WaterPendulumWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass = readerSizeClass(fontSize);
  const mounted = useMounted();
  const reducedMotion = useReducedMotion();
  const [galleryRef, galleryProgress] = useSpanProgress<HTMLElement>();
  const [stepsRef, activeStep] = useActiveStep<HTMLDivElement>();

  // Group section + poem blocks cleanly while rendering 100% of original text verbatim
  const { poems, looseBlocks } = useMemo(() => {
    const groups: PoemGroup[] = [];
    const loose: string[] = [];
    let current: PoemGroup | null = null;

    for (const block of article.blocks) {
      if (block.type === 'poem_gap') continue;
      if (block.type === 'section') {
        const idx = groups.length;
        current = {
          index: idx,
          roman: ROMAN_NUMS[idx] ?? String(idx + 1),
          heading: block.text,
          stanzas: [],
          side: idx % 2 === 0 ? 'left' : 'right',
        };
        groups.push(current);
      } else if (current) {
        current.stanzas.push(block.text);
      } else {
        loose.push(block.text);
      }
    }

    return { poems: groups, looseBlocks: loose };
  }, [article.blocks]);

  // 600g bronze pendulum sweeping ±24° across 5 poems as reader scrolls
  const rawAngle = mounted && !reducedMotion ? Math.sin(galleryProgress * Math.PI * 4.5) * 24 : -12;
  const angleDeg = Number(rawAngle.toFixed(1));
  const rippleShift = mounted && !reducedMotion ? Math.round(Math.cos(galleryProgress * Math.PI * 6) * 16) : 0;

  const galleryStyle = {
    '--swing-deg': `${angleDeg}deg`,
    '--ripple-x': `${rippleShift}px`,
  } as CSSProperties;

  return (
    <div className="w20261229-05">
      {/* HERO: Symmetrical Venetian Marble Colonnade & Waterline */}
      <header className="w20261229-05-hero">
        <div className="w20261229-05-hero-arch">
          <img
            src={resolveAssetPath(article.image)}
            alt={article.imageCaption || article.title}
            className="w20261229-05-hero-img"
          />
          <div className="w20261229-05-hero-veil" aria-hidden="true" />

          <div className="w20261229-05-hero-plaque">
            <div className="w20261229-05-kicker">
              <span>{article.category}</span>
              <span aria-hidden="true">·</span>
              <span>{article.genre}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">600g / ±24°</span>
            </div>

            <h1 className="w20261229-05-title">{article.title}</h1>
            <p className="w20261229-05-subtitle">{article.subtitle}</p>

            <div className="w20261229-05-byline">
              <span>仿 {article.inspiredAuthor}</span>
              <span>·</span>
              <span>{article.inspiredWork}</span>
              <span>·</span>
              <span className="tabular-nums">{article.wordCount} 字</span>
            </div>
          </div>
        </div>

        {/* Inverted Venetian Canal Water Reflection Strip right under the colonnade */}
        <div className="w20261229-05-hero-reflection" aria-hidden="true">
          <img src={resolveAssetPath(article.image)} alt="" className="w20261229-05-ref-img" />
          <div className="w20261229-05-ref-ripples" />
        </div>

        {article.imageCaption && (
          <p className="w20261229-05-figcaption">{article.imageCaption}</p>
        )}
      </header>

      {/* EPIGRAPH STONE BAND */}
      <section className="w20261229-05-epigraph" aria-label="卷首摘句">
        <div className="w20261229-05-epigraph-inner">
          <p className="w20261229-05-excerpt">{article.excerpt}</p>
        </div>
      </section>

      {/* FIVE-POEM PENDULUM ARCHITECTURE */}
      <section
        className="w20261229-05-gallery"
        ref={galleryRef}
        style={galleryStyle}
        aria-label="五首现代形而上组诗"
      >
        {/* Sticky Giant 600g ±24° Brass Pendulum Backdrop (Desktop) + Arc Dial (Mobile) */}
        <div className="w20261229-05-pendulum-sticky" aria-hidden="true">
          <div className="w20261229-05-pendulum-frame">
            <svg viewBox="0 0 600 460" className="w20261229-05-pendulum-svg">
              {/* Architectural protractor arc (-24° to +24°) */}
              <path
                d="M148 362 A340 340 0 0 0 452 362"
                fill="none"
                stroke="#A5AFB7"
                strokeWidth="1"
                strokeDasharray="3 5"
              />
              <line x1="300" y1="22" x2="300" y2="412" stroke="#C5CDD3" strokeWidth="1" />
              <text x="132" y="380" fontSize="11" fill="#6F7A82" fontFamily="sans-serif">
                -24°
              </text>
              <text x="292" y="428" fontSize="11" fill="#6F7A82" fontFamily="sans-serif">
                0°
              </text>
              <text x="448" y="380" fontSize="11" fill="#6F7A82" fontFamily="sans-serif">
                +24°
              </text>

              {/* Pivot bearing */}
              <circle cx="300" cy="24" r="6" fill="#7D6A4A" />
              <circle cx="300" cy="24" r="12" fill="none" stroke="#8C7B5C" strokeWidth="1" />

              {/* Sweeping 600g Bronze Pendulum Arm */}
              <g className="w20261229-05-pendulum-arm">
                <line x1="300" y1="24" x2="300" y2="352" stroke="#7D6A4A" strokeWidth="2.4" />
                <circle cx="300" cy="364" r="24" fill="#8C7752" stroke="#5A4B32" strokeWidth="1.8" />
                <circle cx="300" cy="364" r="14" fill="none" stroke="#D9CAA8" strokeWidth="1" opacity="0.7" />
                <text
                  x="300"
                  y="368"
                  textAnchor="middle"
                  fontSize="9.5"
                  fill="#F7F2E6"
                  fontFamily="sans-serif"
                >
                  600g
                </text>
              </g>
            </svg>

            <div className="w20261229-05-dial-readout tabular-nums">
              <span>铜摆声纳</span>
              <span>{angleDeg > 0 ? `+${angleDeg}°` : `${angleDeg}°`}</span>
              <span>第 {ROMAN_NUMS[activeStep] ?? 'Ⅰ'} 首</span>
            </div>
          </div>
        </div>

        {/* Central Vertical Plumb Line & Alternating Five Poems */}
        <div className="w20261229-05-poems-grid" ref={stepsRef}>
          <div className="w20261229-05-plumb-axis" aria-hidden="true" />

          {looseBlocks.length > 0 && (
            <div className={`w20261229-05-loose book-prose ${sizeClass}`}>
              {looseBlocks.map((text, idx) => (
                <p key={`loose-${idx}`}>{text}</p>
              ))}
            </div>
          )}

          {poems.map((poem) => {
            const isActive = mounted && activeStep === poem.index;
            return (
              <div
                key={`poem-${poem.index}`}
                data-step={poem.index}
                className={`w20261229-05-station is-${poem.side} ${isActive ? 'is-active' : ''}`}
              >
                {/* Poem Architectural Marble Slab */}
                <Reveal
                  as="article"
                  variant="w20261229-05-reveal"
                  threshold={0.01}
                  className="w20261229-05-poem-slab"
                >
                  <div className="w20261229-05-slab-top">
                    <span className="w20261229-05-swing-tag tabular-nums">
                      {poem.side === 'left' ? '← 左摆 -24°' : '右摆 +24° →'}
                    </span>
                    <span className="w20261229-05-roman-badge">{poem.roman}</span>
                  </div>

                  <h2 className="w20261229-05-poem-heading">{poem.heading}</h2>

                  <div className={`w20261229-05-stanzas book-prose ${sizeClass}`}>
                    {poem.stanzas.map((stanza, sIdx) => (
                      <p key={`st-${poem.index}-${sIdx}`} className="w20261229-05-stanza">
                        {stanza}
                      </p>
                    ))}
                  </div>
                </Reveal>

                {/* Opposing Column: Inverted Venetian Water-Surface Echo */}
                <div className="w20261229-05-water-mirror" aria-hidden="true">
                  <div className="w20261229-05-mirror-numeral">{poem.roman}</div>
                  <div className="w20261229-05-mirror-line">{poem.heading}</div>
                  <div className="w20261229-05-mirror-ripples">
                    <span />
                    <span />
                    <span />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* CLOSING WATERLINE MONOLITH */}
      <section className="w20261229-05-waterline-close" aria-label="冬月水域倒影结语">
        <div className="w20261229-05-close-inner">
          <div className="w20261229-05-close-inscription">
            <span className="w20261229-05-close-date">MMXXVI · XII · XXIX</span>
            <p>雪地不需要签名，大理石不需要眼泪。</p>
          </div>
        </div>
      </section>

      {article.footnotes && article.footnotes.length > 0 && (
        <section className="w20261229-05-footnotes" aria-label="注释">
          <div className="w20261229-05-footnotes-inner">
            {article.footnotes.map((fn, idx) => (
              <p key={`fn-${idx}`}>{fn}</p>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

WaterPendulumWorld.editionMeta = {
  articleId: '20261229-05',
  editionBadge: '',
  editionTitle: '大理石、钟摆与冬日水域',
  fullBleed: true,
  surfaceTone: 'light' as const,
};

export default WaterPendulumWorld;
