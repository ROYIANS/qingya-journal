import { useCallback, useMemo, useState } from 'react';
import { resolveAssetPath } from '../../utils/text';
import { Reveal, readerSizeClass, useActiveStep, useMounted } from '../kit';
import type { ExperimentalEditionProps } from '../types';
import './20261225-05.css';

interface FragmentSlip {
  index: number;
  numeral: string;
  body: string;
  paperLabel: string;
  personaTag: string;
}

const SLIP_SPECS = [
  { paperLabel: '账簿活笺', personaTag: '书吏 · 空白账页' },
  { paperLabel: '冷雨棉纸', personaTag: '窗边 · 午后两点' },
  { paperLabel: '宽边信笺', personaTag: '旁观 · 雾气烟囱' },
  { paperLabel: '吸墨蓝纸', personaTag: '钢笔 · 深蓝墨渍' },
  { paperLabel: '雾灯暖纸', personaTag: '四点 · 铸铁路灯' },
  { paperLabel: '港口草纸', personaTag: '旧鞋 · 远方船票' },
  { paperLabel: '晚霞尾笺', personaTag: '收卷 · 旋紧笔盖' },
];

function PessoaLedgerSlipsWorld({ article, fontSize }: ExperimentalEditionProps) {
  const mounted = useMounted();
  const [stageRef, activeStep] = useActiveStep<HTMLDivElement>();
  const [flattened, setFlattened] = useState<Record<number, boolean>>({});

  const sizeClass = readerSizeClass(fontSize);

  const slips = useMemo<FragmentSlip[]>(() => {
    const out: FragmentSlip[] = [];
    let currentNum = '';

    for (const block of article.blocks) {
      if (block.type === 'section') {
        currentNum = block.text;
      } else {
        const idx = out.length;
        const spec = SLIP_SPECS[idx] ?? { paperLabel: `纸笺 ${idx + 1}`, personaTag: `碎笔 ${idx + 1}` };
        out.push({
          index: idx,
          numeral: currentNum || String(idx + 1),
          body: block.text,
          paperLabel: spec.paperLabel,
          personaTag: spec.personaTag,
        });
        currentNum = '';
      }
    }
    return out;
  }, [article.blocks]);

  const currentIdx = mounted ? activeStep : 0;

  const jumpToSlip = useCallback((idx: number) => {
    if (typeof document === 'undefined') return;
    const el = document.getElementById(`w20261225-05-slip-${idx}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, []);

  const toggleFlatten = useCallback((idx: number) => {
    setFlattened((prev) => ({ ...prev, [idx]: !prev[idx] }));
  }, []);

  return (
    <div className="w20261225-05">
      <header className="w20261225-05-hero">
        <div className="w20261225-05-hero-inner">
          <div>
            <div className="w20261225-05-ledger-kicker">
              <span>FOLIO 25/XII</span>
              <span>·</span>
              <span>{article.issueNumber}</span>
              <span>·</span>
              <span>七则碎笔</span>
            </div>

            <h1 className="w20261225-05-title">{article.title}</h1>
            <p className="w20261225-05-subtitle">{article.subtitle}</p>

            <div className="w20261225-05-meta">
              <span>{article.genre}</span>
              <span>仿 {article.inspiredAuthor} · {article.inspiredWork}</span>
              <span className="tabular-nums">{article.wordCount} 字</span>
            </div>
          </div>

          <figure className="w20261225-05-plate">
            <img
              src={resolveAssetPath(article.image)}
              alt={article.imageCaption || article.title}
              className="w20261225-05-plate-img"
            />
            {article.imageCaption && (
              <figcaption className="w20261225-05-plate-cap">{article.imageCaption}</figcaption>
            )}
          </figure>
        </div>
      </header>

      <div ref={stageRef} className="w20261225-05-stage">
        <aside className="w20261225-05-rail" aria-label="账簿七则碎笔目录">
          <div className="w20261225-05-folio-card">
            <div className="w20261225-05-folio-head">
              <span>账页索引</span>
              <span>借 / 贷</span>
            </div>

            <div className="w20261225-05-folio-list">
              {slips.map((slip) => (
                <button
                  key={`f-${slip.index}`}
                  type="button"
                  className={`w20261225-05-folio-btn ${
                    currentIdx === slip.index ? 'w20261225-05-folio-btn--active' : ''
                  }`}
                  aria-label={`跳至第${slip.numeral}则：${slip.paperLabel}`}
                  onClick={() => jumpToSlip(slip.index)}
                >
                  <span className="w20261225-05-folio-num">{slip.numeral}</span>
                  <span className="w20261225-05-folio-paper">{slip.paperLabel}</span>
                </button>
              ))}
            </div>

            <div className="w20261225-05-balance">
              <span>本日记账</span>
              <span>0.00 · 一字未记</span>
            </div>
          </div>
        </aside>

        <article className="w20261225-05-slips">
          {slips.map((slip) => {
            const isActive = currentIdx === slip.index;
            const isFlat = Boolean(flattened[slip.index]);
            const tiltClass = isFlat
              ? 'w20261225-05-slip--flat'
              : slip.index % 2 === 0
                ? 'w20261225-05-slip--tilted-l'
                : 'w20261225-05-slip--tilted-r';

            return (
              <Reveal
                key={`slip-${slip.index}`}
                as="section"
                className={`w20261225-05-slip w20261225-05-slip--${slip.index} ${tiltClass} ${
                  isActive ? 'w20261225-05-slip--focused' : ''
                }`}
                variant="w20261225-05-lift"
                threshold={0.01}
              >
                <div
                  id={`w20261225-05-slip-${slip.index}`}
                  data-step={slip.index}
                  aria-label={`第${slip.numeral}则碎笔`}
                >
                  <header className="w20261225-05-slip-head">
                    <h2 className="w20261225-05-slip-num">{slip.numeral}</h2>
                    <div className="w20261225-05-slip-meta">
                      <span>{slip.personaTag}</span>
                      <button
                        type="button"
                        className="w20261225-05-pin-btn"
                        aria-label={isFlat ? `还原第${slip.numeral}则纸笺摆角` : `展平第${slip.numeral}则纸笺`}
                        aria-pressed={isFlat}
                        onClick={() => toggleFlatten(slip.index)}
                      >
                        {isFlat ? '已展平' : '展平纸笺'}
                      </button>
                    </div>
                  </header>

                  <div className={`w20261225-05-slip-prose book-prose ${sizeClass}`}>
                    <p>{slip.body}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </article>
      </div>

      <nav className="w20261225-05-mobile-ledger" aria-label="七则碎笔快速定位">
        {slips.map((slip) => (
          <button
            key={`mb-${slip.index}`}
            type="button"
            className={`w20261225-05-mobile-btn ${
              currentIdx === slip.index ? 'w20261225-05-mobile-btn--active' : ''
            }`}
            aria-label={`跳至第${slip.numeral}则`}
            onClick={() => jumpToSlip(slip.index)}
          >
            {slip.numeral}
          </button>
        ))}
      </nav>
    </div>
  );
}

PessoaLedgerSlipsWorld.editionMeta = {
  articleId: '20261225-05',
  editionBadge: '',
  editionTitle: '账簿格线与七张异名者纸笺版',
  fullBleed: true,
  surfaceTone: 'light',
};

export default PessoaLedgerSlipsWorld;
