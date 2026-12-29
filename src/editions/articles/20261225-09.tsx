import { useCallback, useMemo, useState } from 'react';
import { resolveAssetPath } from '../../utils/text';
import { Reveal, readerSizeClass, useActiveStep, useMounted } from '../kit';
import type { ExperimentalEditionProps } from '../types';
import './20261225-09.css';

interface ExhibitGroup {
  index: number;
  code: string;
  shortLabel: string;
  sectionText: string;
  invText: string;
  proseText: string;
  pinLeft: string;
  pinTop: string;
}

// Accurate visual coordinates matching the 7 objects inside public/images/issue-006-04.jpg
const VITRINE_COORDS: { shortLabel: string; left: string; top: string }[] = [
  { shortLabel: '左手套', left: '25%', top: '60%' },
  { shortLabel: '地铁票', left: '41%', top: '52%' },
  { shortLabel: '眼镜腿', left: '39%', top: '62%' },
  { shortLabel: '冰箱贴', left: '75%', top: '54%' },
  { shortLabel: '平装书', left: '58%', top: '61%' },
  { shortLabel: '左耳机', left: '77%', top: '67%' },
  { shortLabel: '铜钥匙', left: '42%', top: '70%' },
];

function ObjectGlyph({ index }: { index: number }) {
  switch (index) {
    case 0: // Knit glove + tag thread
      return (
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
          <path d="M12 28V16c0-1.3 2-1.3 2 0v3m0-8c0-1.3 2.3-1.3 2.3 0v8m0-9c0-1.3 2.3-1.3 2.3 0v9m0-7c0-1.3 2.2-1.3 2.2 0v9c0 3-1.8 5.5-4.8 5.5H14c-2.5 0-4.2-2-4.2-4.8V19c0-1.4 2.2-1.4 2.2 0" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M22 26l4 3m0 0l2-1.5" strokeDasharray="2 1.5" strokeLinecap="round" />
        </svg>
      );
    case 1: // Folded subway ticket with 3 lines
      return (
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
          <rect x="6" y="10" width="24" height="16" rx="1.5" />
          <line x1="18" y1="10" x2="18" y2="26" strokeDasharray="2 2" />
          <line x1="9.5" y1="14.5" x2="15.5" y2="14.5" />
          <line x1="9.5" y1="18" x2="15.5" y2="18" />
          <line x1="20.5" y1="21.5" x2="26.5" y2="21.5" strokeWidth="1.8" />
        </svg>
      );
    case 2: // Broken right glasses temple
      return (
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
          <path d="M7 22c5-1 13-5 19-9 2.2-1.5 3.6.8 2.5 3.2" strokeLinecap="round" />
          <path d="M6 21l2.5 2.5M8.5 21L6 23.5" strokeLinecap="round" />
        </svg>
      );
    case 3: // Ceramic lighthouse fridge magnet + sticky note
      return (
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
          <rect x="8" y="8" width="20" height="20" rx="2" />
          <path d="M18 12l2 12h-4l2-12z" />
          <line x1="12" y1="24" x2="24" y2="24" />
          <path d="M22 8v6h6" />
        </svg>
      );
    case 4: // Open paperback with folded p.147 corner
      return (
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
          <path d="M18 11c-3-2-7-2-11-1v16c4-1 8-1 11 1 3-2 7-2 11-1V14l-4-4c-3 0-5 .3-7 1z" strokeLinejoin="round" />
          <line x1="18" y1="11" x2="18" y2="27" />
          <path d="M25 10v4h4" strokeLinejoin="round" />
        </svg>
      );
    case 5: // Lone white left wireless earbud
      return (
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
          <path d="M16 11a5.5 5.5 0 1 1 0 11h-1v6.5a1.8 1.8 0 0 1-3.6 0V16.5A5.5 5.5 0 0 1 16 11z" />
          <circle cx="17.5" cy="16.5" r="1.4" fill="currentColor" />
        </svg>
      );
    default: // Solitary brass key
      return (
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
          <circle cx="13" cy="18" r="5" />
          <line x1="18" y1="18" x2="30" y2="18" strokeLinecap="round" />
          <line x1="25" y1="18" x2="25" y2="22" strokeLinecap="round" />
          <line x1="28.5" y1="18" x2="28.5" y2="21.5" strokeLinecap="round" />
        </svg>
      );
  }
}

function PamukLostObjectsMuseumWorld({ article, fontSize }: ExperimentalEditionProps) {
  const mounted = useMounted();
  const [galleryRef, activeStep] = useActiveStep<HTMLDivElement>();
  const [pinnedLit, setPinnedLit] = useState<Record<number, boolean>>({});

  const sizeClass = readerSizeClass(fontSize);

  const { prefaceBlocks, exhibits } = useMemo(() => {
    const preface: string[] = [];
    const groups: ExhibitGroup[] = [];
    let current: Partial<ExhibitGroup> | null = null;

    for (const block of article.blocks) {
      if (block.type === 'section') {
        if (current && current.sectionText) {
          const idx = groups.length;
          const coord = VITRINE_COORDS[idx] ?? { shortLabel: `展品 ${idx + 1}`, left: '50%', top: '50%' };
          groups.push({
            index: idx,
            code: String(idx + 1).padStart(2, '0'),
            shortLabel: coord.shortLabel,
            sectionText: current.sectionText,
            invText: current.invText ?? '',
            proseText: current.proseText ?? '',
            pinLeft: coord.left,
            pinTop: coord.top,
          });
        }
        current = { sectionText: block.text, invText: '', proseText: '' };
      } else if (!current) {
        preface.push(block.text);
      } else if (block.type === 'inv') {
        current.invText = current.invText ? `${current.invText} ${block.text}` : block.text;
      } else {
        current.proseText = current.proseText ? `${current.proseText}\n${block.text}` : block.text;
      }
    }

    if (current && current.sectionText) {
      const idx = groups.length;
      const coord = VITRINE_COORDS[idx] ?? { shortLabel: `展品 ${idx + 1}`, left: '50%', top: '50%' };
      groups.push({
        index: idx,
        code: String(idx + 1).padStart(2, '0'),
        shortLabel: coord.shortLabel,
        sectionText: current.sectionText,
        invText: current.invText ?? '',
        proseText: current.proseText ?? '',
        pinLeft: coord.left,
        pinTop: coord.top,
      });
    }

    return { prefaceBlocks: preface, exhibits: groups };
  }, [article.blocks]);

  const currentIdx = mounted ? activeStep : 0;

  const isCaseLit = (idx: number) => Boolean(pinnedLit[idx]) || currentIdx === idx;

  const toggleLamp = useCallback((idx: number) => {
    setPinnedLit((prev) => ({ ...prev, [idx]: !prev[idx] }));
  }, []);

  const visitExhibit = useCallback((idx: number) => {
    setPinnedLit((prev) => ({ ...prev, [idx]: true }));
    if (typeof document === 'undefined') return;
    const target = document.getElementById(`w20261225-09-case-${idx}`);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, []);

  return (
    <div className="w20261225-09">
      <header className="w20261225-09-hero">
        <div className="w20261225-09-hero-inner">
          <div className="w20261225-09-wall-head">
            <div className="w20261225-09-kicker">
              <span>ANNUAL ARCHIVE</span>
              <span>·</span>
              <span>{article.issueNumber}</span>
              <span>·</span>
              <span>SEVEN VITRINES</span>
            </div>
            <h1 className="w20261225-09-title">{article.title}</h1>
            <p className="w20261225-09-subtitle">{article.subtitle}</p>
            <div className="w20261225-09-meta">
              <span>{article.genre}</span>
              <span>仿 {article.inspiredAuthor} · {article.inspiredWork}</span>
              <span className="tabular-nums">{article.wordCount} 字</span>
            </div>
          </div>

          <figure className="w20261225-09-master-case">
            <div className="w20261225-09-master-stage">
              <img
                src={resolveAssetPath(article.image)}
                alt={article.imageCaption || article.title}
                className="w20261225-09-master-img"
              />
              {exhibits.map((ex) => (
                <button
                  key={`pin-${ex.code}`}
                  type="button"
                  className={`w20261225-09-pin ${
                    isCaseLit(ex.index) ? 'w20261225-09-pin--active' : ''
                  }`}
                  style={{ left: ex.pinLeft, top: ex.pinTop }}
                  aria-label={`前往展柜 ${ex.code}：${ex.shortLabel}`}
                  onClick={() => visitExhibit(ex.index)}
                >
                  {ex.code}
                </button>
              ))}
            </div>

            <div className="w20261225-09-master-foot">
              {article.imageCaption && (
                <figcaption className="w20261225-09-master-cap">{article.imageCaption}</figcaption>
              )}
              <div className="w20261225-09-master-index" role="group" aria-label="七件藏品索引">
                {exhibits.map((ex) => (
                  <button
                    key={`chip-${ex.code}`}
                    type="button"
                    className={`w20261225-09-index-chip ${
                      isCaseLit(ex.index) ? 'w20261225-09-index-chip--active' : ''
                    }`}
                    aria-label={`跳转至展品 ${ex.code} ${ex.shortLabel}`}
                    onClick={() => visitExhibit(ex.index)}
                  >
                    {ex.code} {ex.shortLabel}
                  </button>
                ))}
              </div>
            </div>
          </figure>

          {prefaceBlocks.length > 0 && (
            <section className="w20261225-09-preface" aria-label="陈列室序言">
              <div className="w20261225-09-preface-tag">CURATORIAL PREFACE · 展厅序言</div>
              <div className={`w20261225-09-prose book-prose ${sizeClass}`}>
                {prefaceBlocks.map((text, i) => (
                  <p key={`pref-${i}`}>{text}</p>
                ))}
              </div>
            </section>
          )}
        </div>
      </header>

      <div ref={galleryRef} className="w20261225-09-gallery">
        <div className="w20261225-09-vitrines">
          {exhibits.map((ex) => {
            const lit = isCaseLit(ex.index);
            return (
              <Reveal
                key={`case-${ex.code}`}
                as="article"
                className={`w20261225-09-case ${
                  ex.index % 2 === 1 ? 'w20261225-09-case--right' : ''
                } ${lit ? 'w20261225-09-case--lit' : ''}`}
                variant="w20261225-09-reveal"
                threshold={0.01}
              >
                <div
                  id={`w20261225-09-case-${ex.index}`}
                  data-step={ex.index}
                  aria-label={ex.sectionText}
                >
                  <div className="w20261225-09-beam" aria-hidden="true" />

                  <div className="w20261225-09-case-top">
                    <span className="w20261225-09-case-id">
                      <span className="w20261225-09-lamp-dot" aria-hidden="true" />
                      <span>VITRINE {ex.code} / 07</span>
                    </span>

                    <button
                      type="button"
                      className="w20261225-09-lamp-btn"
                      aria-label={
                        pinnedLit[ex.index]
                          ? `关闭展柜 ${ex.code} 常亮射灯`
                          : `常亮展柜 ${ex.code} 射灯`
                      }
                      aria-pressed={Boolean(pinnedLit[ex.index])}
                      onClick={() => toggleLamp(ex.index)}
                    >
                      {pinnedLit[ex.index] ? '射灯已锁定' : lit ? '射灯照明中' : '点亮射灯'}
                    </button>
                  </div>

                  <div className="w20261225-09-case-head">
                    <div className="w20261225-09-glyph-box">
                      <ObjectGlyph index={ex.index} />
                    </div>
                    <h2 className="w20261225-09-case-title">{ex.sectionText}</h2>
                  </div>

                  {ex.invText && (
                    <div className="w20261225-09-plaque" aria-label="展签编目">
                      {ex.invText}
                    </div>
                  )}

                  <div className={`w20261225-09-case-body w20261225-09-prose book-prose ${sizeClass}`}>
                    {ex.proseText.split('\n').map((para, pIdx) => (
                      <p key={`cp-${ex.index}-${pIdx}`}>{para}</p>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        <aside className="w20261225-09-rail" aria-label="展厅射灯总控">
          <div className="w20261225-09-rail-panel">
            <div className="w20261225-09-rail-title">展厅导览 · 7 柜</div>
            <div className="w20261225-09-rail-list">
              {exhibits.map((ex) => {
                const lit = isCaseLit(ex.index);
                return (
                  <button
                    key={`rail-${ex.code}`}
                    type="button"
                    className={`w20261225-09-rail-btn ${
                      lit ? 'w20261225-09-rail-btn--lit' : ''
                    }`}
                    aria-label={`跳至展品 ${ex.code} ${ex.shortLabel}`}
                    onClick={() => visitExhibit(ex.index)}
                  >
                    <span className="w20261225-09-rail-pip" aria-hidden="true" />
                    <span className="tabular-nums">{ex.code}</span>
                    <span>{ex.shortLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

PamukLostObjectsMuseumWorld.editionMeta = {
  articleId: '20261225-09',
  editionBadge: '',
  editionTitle: '暗曜石半地下室七座射灯展柜版',
  fullBleed: true,
  surfaceTone: 'dark',
};

export default PamukLostObjectsMuseumWorld;
