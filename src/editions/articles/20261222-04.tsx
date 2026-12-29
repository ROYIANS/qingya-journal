import { useState } from 'react';
import { resolveAssetPath } from '../../utils/text';
import { Reveal, readerSizeClass, useReducedMotion, useSpanProgress } from '../kit';
import type { ExperimentalEditionProps } from '../types';
import './20261222-04.css';

type VoiceKey = 'chen' | 'lin' | 'zhou';

function detectVoice(text: string): { key: VoiceKey; label: string; motif: string } {
  if (text.includes('陈说')) return { key: 'chen', label: '第一声部 · 陈', motif: '折四折的化验单' };
  if (text.includes('林说')) return { key: 'lin', label: '第二声部 · 林', motif: '十二年旧纸箱' };
  return { key: 'zhou', label: '第三声部 · 周', motif: '集电弓蓝火花' };
}

function LastTramEstuaryWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass = readerSizeClass(fontSize);
  const reducedMotion = useReducedMotion();
  const [rootRef, spanProgress] = useSpanProgress<HTMLDivElement>();
  const [focusedVoice, setFocusedVoice] = useState<VoiceKey | null>(null);
  const [sparkCount, setSparkCount] = useState(0);

  // Miniature tram glides across the iron truss bridge from North Bank (60) to South Bank (720)
  const tramX = 62 + spanProgress * 648;
  const tideShift = reducedMotion ? 0 : Math.sin(spanProgress * Math.PI * 3) * 32;

  const toggleVoice = (v: VoiceKey) => {
    setFocusedVoice((prev) => (prev === v ? null : v));
  };

  return (
    <div ref={rootRef} className="w20261222-04">
      {/* ── 铁桥与河口暮水扉页 ── */}
      <header className="w20261222-04-hero">
        <div className="w20261222-04-kicker">
          <span>{article.genre}</span>
          <span>·</span>
          <span>仿 {article.inspiredAuthor}</span>
          <span>{article.inspiredWork}</span>
        </div>

        <h1 className="w20261222-04-title">{article.title}</h1>
        <p className="w20261222-04-subtitle">{article.subtitle}</p>

        <figure className="w20261222-04-plate">
          <div className="w20261222-04-plate-wrap">
            <img
              src={resolveAssetPath(article.image)}
              alt={article.imageCaption || article.title}
              className="w20261222-04-plate-img"
            />
            <div className="w20261222-04-plate-fade" aria-hidden="true" />
          </div>
          <figcaption className="w20261222-04-plate-cap">
            <span>{article.imageCaption}</span>
            <span className="tabular-nums">{article.wordCount} 字 · 三声部独白</span>
          </figcaption>
        </figure>
      </header>

      {/* ── 铁桥渡河实时轨与三声部车厢灯 ── */}
      <section className="w20261222-04-bridge-bar" aria-label="末班电车渡河进度与声部聚焦">
        <div className="w20261222-04-bridge-deck">
          <svg
            className="w20261222-04-bridge-svg"
            viewBox="0 0 820 56"
            role="img"
            aria-label={`末班电车正沿铁桥驶向南岸，当前渡桥进度 ${Math.round(spanProgress * 100)}%`}
          >
            {/* Overhead catenary wire */}
            <line x1="20" y1="8" x2="800" y2="8" stroke="#6B839A" strokeWidth="1" opacity="0.55" />

            {/* Steel truss silhouette */}
            <path
              d="M40 42 L85 16 L140 42 L195 16 L250 42 L305 16 L360 42 L415 16 L470 42 L525 16 L580 42 L635 16 L690 42 L745 16 L780 42"
              fill="none"
              stroke="#3B4E64"
              strokeWidth="1.4"
            />
            <line x1="20" y1="42" x2="800" y2="42" stroke="#536A82" strokeWidth="2" />

            {/* Bank markers */}
            <text x="24" y="54" fill="#9BB0C4" fontSize="9.5">
              北岸弯道
            </text>
            <text x="410" y="54" textAnchor="middle" fill="#9BB0C4" fontSize="9.5">
              桥心
            </text>
            <text x="796" y="54" textAnchor="end" fill="#9BB0C4" fontSize="9.5">
              南岸站台
            </text>

            {/* Gliding Amber-Lit Last Tram */}
            <g transform={`translate(${tramX.toFixed(1)}, 20)`}>
              {/* Pantograph touching overhead wire */}
              <path d="M18 0 L24 -12 L30 0" fill="none" stroke="#9BB0C4" strokeWidth="1.2" />
              {/* Blue electric spark burst when triggered */}
              {sparkCount > 0 && (
                <g key={`spark-${sparkCount}`} className="w20261222-04-spark-burst">
                  <circle cx="24" cy="-12" r="7" fill="#78BFF2" opacity="0.55" />
                  <circle cx="24" cy="-12" r="2.8" fill="#FFFFFF" />
                  <line x1="15" y1="-16" x2="33" y2="-8" stroke="#78BFF2" strokeWidth="1.2" />
                  <line x1="18" y1="-6" x2="30" y2="-18" stroke="#D8F0FF" strokeWidth="1.2" />
                </g>
              )}
              {/* Tram body */}
              <rect x="0" y="0" width="48" height="19" rx="3" fill="#2A2420" stroke="#E4A652" strokeWidth="1.2" />
              {/* Warm amber lit windows */}
              <rect x="5" y="4" width="7" height="7" rx="1" fill="#F2BE68" />
              <rect x="15" y="4" width="8" height="7" rx="1" fill="#F2BE68" />
              <rect x="26" y="4" width="8" height="7" rx="1" fill="#F2BE68" />
              <rect x="37" y="4" width="6" height="7" rx="1" fill="#F2BE68" />
              {/* Water amber reflection below bridge */}
              <ellipse cx="24" cy="28" rx="22" ry="2.5" fill="#E4A652" opacity="0.32" />
            </g>
          </svg>

          <div className="w20261222-04-bridge-controls">
            <div className="w20261222-04-voice-lamps">
              <span className="w20261222-04-lamp-label">车厢三声部</span>
              {(
                [
                  { key: 'chen', label: '陈', color: '#E4A652' },
                  { key: 'lin', label: '林', color: '#9FB5C9' },
                  { key: 'zhou', label: '周', color: '#78BFF2' },
                ] as const
              ).map((item) => (
                <button
                  key={item.key}
                  type="button"
                  className="w20261222-04-lamp-btn"
                  aria-pressed={focusedVoice === item.key}
                  aria-label={`聚焦${item.label}的独白声部`}
                  onClick={() => toggleVoice(item.key)}
                >
                  <span
                    className="w20261222-04-lamp-dot"
                    style={{ backgroundColor: item.color }}
                    aria-hidden="true"
                  />
                  <span>{item.label}说</span>
                </button>
              ))}
            </div>

            <button
              type="button"
              className="w20261222-04-spark-btn"
              aria-label="触发集电弓擦过架空线的蓝色电火花"
              onClick={() => setSparkCount((n) => n + 1)}
            >
              集电弓擦线 · 迸一星蓝火花
            </button>
          </div>
        </div>
      </section>

      {/* ── 河口潮汐插曲与三声部漂移独白 ── */}
      <article className="w20261222-04-stream" aria-label="河口夜潮与三声部独白">
        {article.blocks.map((block, index) => {
          if (block.type === 'interlude') {
            const isFirst = index === 0;
            return (
              <Reveal
                key={`int-${index}`}
                as="section"
                className="w20261222-04-interlude"
                aria-label={isFirst ? '河口潮汐插曲其一' : '河口潮汐插曲其二'}
              >
                <svg
                  className="w20261222-04-tide-svg w20261222-04-tide-top"
                  viewBox="0 0 1200 22"
                  preserveAspectRatio="none"
                  style={{ transform: `translateX(${tideShift.toFixed(1)}px)` }}
                  aria-hidden="true"
                >
                  <path
                    d="M0 11 Q75 2 150 11 T300 11 T450 11 T600 11 T750 11 T900 11 T1050 11 T1200 11"
                    fill="none"
                    stroke="#8AB8DB"
                    strokeWidth="1.2"
                  />
                </svg>

                <div className="w20261222-04-interlude-tag">
                  {isFirst ? '插曲 · 北岸弯道与河口铅水' : '插曲 · 桥心嗡鸣与南岸站台'}
                </div>

                <div className={`w20261222-04-interlude-body book-prose ${sizeClass}`}>
                  <p>{block.text}</p>
                </div>

                <svg
                  className="w20261222-04-tide-svg w20261222-04-tide-bot"
                  viewBox="0 0 1200 22"
                  preserveAspectRatio="none"
                  style={{ transform: `translateX(${(-tideShift).toFixed(1)}px)` }}
                  aria-hidden="true"
                >
                  <path
                    d="M0 11 Q75 20 150 11 T300 11 T450 11 T600 11 T750 11 T900 11 T1050 11 T1200 11"
                    fill="none"
                    stroke="#8AB8DB"
                    strokeWidth="1.2"
                  />
                </svg>
              </Reveal>
            );
          }

          const voice = detectVoice(block.text);
          const isFocused = focusedVoice === voice.key;
          const isSoftened = focusedVoice !== null && focusedVoice !== voice.key;
          const driftPx = reducedMotion
            ? 0
            : Math.sin(spanProgress * Math.PI * 2 + index * 1.1) * 10;

          return (
            <div
              key={`v-${index}`}
              className={`w20261222-04-voice-row w20261222-04-voice-${voice.key}`}
            >
              <div
                style={{
                  width: '100%',
                  maxWidth: '41rem',
                  transform: reducedMotion ? undefined : `translate3d(${driftPx.toFixed(1)}px, 0, 0)`,
                }}
              >
                <Reveal
                  as="section"
                  className={[
                    'w20261222-04-voice-card',
                    `w20261222-04-card-${voice.key}`,
                    'book-prose',
                    sizeClass,
                    isFocused ? 'is-focused' : '',
                    isSoftened ? 'is-softened' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                >
                  <div className="w20261222-04-voice-head">
                    <span className={`w20261222-04-voice-name-${voice.key}`}>{voice.label}</span>
                    <span>{index < 4 ? voice.motif : '南岸到站'}</span>
                  </div>
                  <p>{block.text}</p>
                </Reveal>
              </div>
            </div>
          );
        })}
      </article>
    </div>
  );
}

LastTramEstuaryWorld.editionMeta = {
  articleId: '20261222-04',
  editionBadge: '',
  editionTitle: '河口潮汐三声部电车版',
  fullBleed: true,
  surfaceTone: 'dark',
};

export default LastTramEstuaryWorld;
