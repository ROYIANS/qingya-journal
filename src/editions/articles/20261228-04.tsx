import { useCallback, useState } from 'react';
import type { CSSProperties } from 'react';
import { Reveal, readerSizeClass, useMounted, useReducedMotion, useSpanProgress } from '../kit';
import type { ExperimentalEditionProps } from '../types';
import { resolveAssetPath } from '../../utils/text';
import './20261228-04.css';

interface CisternMeta {
  id: string;
  roman: string;
  folio: string;
  depth: string;
  nozzle: string;
  crossTargetId: string;
  crossLabel: string;
}

const CISTERNS: CisternMeta[] = [
  {
    id: 'w20261228-04-tank-1',
    roman: 'Ⅰ',
    folio: '残页 I–IV · 水力宫殿与异端反驳',
    depth: '-10 m · 一号泄洪暗室',
    nozzle: '第 1–4 级毛细喷嘴',
    crossTargetId: 'w20261228-04-tank-3',
    crossLabel: '互参 ↗ 见残页 VII（第七级声学奇点）',
  },
  {
    id: 'w20261228-04-tank-2',
    roman: 'Ⅱ',
    folio: '残页 VI 反面 · 紫药水页边附记',
    depth: '-18 m · 拉普拉塔泥沙沉淀槽',
    nozzle: '管壁铁锈 · 迟缓 2 μs',
    crossTargetId: 'w20261228-04-tank-1',
    crossLabel: '回溯 ↙ 见残页 I（水蛭噬尾图徽）',
  },
  {
    id: 'w20261228-04-tank-3',
    roman: 'Ⅲ',
    folio: '残页 VII · 水力阿莱夫',
    depth: '-24 m · 玄武岩凹面镜回廊',
    nozzle: '第 7 级喷嘴 · 24,000 Hz 静电',
    crossTargetId: 'w20261228-04-tank-4',
    crossLabel: '互参 ↗ 见残页 IX（第十二级决口）',
  },
  {
    id: 'w20261228-04-tank-4',
    roman: 'Ⅳ',
    folio: '残页 IX · 1897年12月28日夜',
    depth: '-30 m · 高压旁通阀爆裂',
    nozzle: '4,000 吨河水 · 永恒缝隙',
    crossTargetId: 'w20261228-04-tank-1',
    crossLabel: '回环 ↺ 回到一号暗室总目',
  },
];

function HydraulicClockManuscriptWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass = readerSizeClass(fontSize);
  const mounted = useMounted();
  const reducedMotion = useReducedMotion();
  const [vaultRef, vaultProgress] = useSpanProgress<HTMLElement>();
  const [highlightedTank, setHighlightedTank] = useState<string | null>(null);

  const handleJumpToTank = useCallback(
    (targetId: string) => {
      setHighlightedTank(targetId);
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({
          behavior: reducedMotion ? 'auto' : 'smooth',
          block: 'center',
        });
      }
    },
    [reducedMotion],
  );

  // Pair blocks into the 4 hydraulic cistern chambers while preserving 100% of every block verbatim
  const b = article.blocks;
  const tankContents = [
    {
      heading: b[1]?.text ?? '',
      paragraphs: [b[0]?.text, b[2]?.text].filter(Boolean) as string[],
    },
    {
      heading: b[4]?.text ?? '',
      paragraphs: [b[5]?.text].filter(Boolean) as string[],
    },
    {
      heading: b[3]?.text ?? '',
      paragraphs: [b[6]?.text].filter(Boolean) as string[],
    },
    {
      heading: b[7]?.text ?? '',
      paragraphs: [b[8]?.text].filter(Boolean) as string[],
    },
  ];
  const extraBlocks = b.slice(9);

  const progress = mounted && !reducedMotion ? vaultProgress : 0.45;

  return (
    <div className="w20261228-04">
      {/* HERO: 19th-Century Subterranean Buenos Aires Hydraulic Vault */}
      <header className="w20261228-04-hero">
        <div className="w20261228-04-hero-inner">
          <div className="w20261228-04-hero-copy">
            <div className="w20261228-04-archive-tag">
              <span>MS. BUENOS AIRES · 1897</span>
              <span aria-hidden="true">·</span>
              <span>CLEPSIDRA TOTAL</span>
              <span aria-hidden="true">·</span>
              <span>{article.genre}</span>
            </div>

            <h1 className="w20261228-04-title">{article.title}</h1>
            <p className="w20261228-04-subtitle">{article.subtitle}</p>

            {/* Quick Manuscript Folio Index Navigation */}
            <nav className="w20261228-04-folio-nav" aria-label="手稿四座水箱索引">
              {CISTERNS.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className="w20261228-04-folio-pill"
                  onClick={() => handleJumpToTank(c.id)}
                  aria-label={`跳转至水箱 ${c.roman}：${c.folio}`}
                >
                  <span>水箱 {c.roman}</span>
                </button>
              ))}
            </nav>

            <p className="w20261228-04-excerpt">{article.excerpt}</p>

            <div className="w20261228-04-byline">
              <span>仿 {article.inspiredAuthor}</span>
              <span>·</span>
              <span>{article.inspiredWork}</span>
              <span>·</span>
              <span className="tabular-nums">{article.wordCount} 字</span>
            </div>
          </div>

          <figure className="w20261228-04-plate">
            <div className="w20261228-04-copper-frame">
              <img
                src={resolveAssetPath(article.image)}
                alt={article.imageCaption || article.title}
                className="w20261228-04-hero-img"
              />
            </div>
            {article.imageCaption && (
              <figcaption className="w20261228-04-figcaption">{article.imageCaption}</figcaption>
            )}
          </figure>
        </div>
      </header>

      {/* FOUR SUBTERRANEAN BRONZE CISTERN CHAMBERS */}
      <section className="w20261228-04-vault" ref={vaultRef} aria-label="四座地下水力时钟水箱">
        <div className="w20261228-04-vault-inner">
          {CISTERNS.map((cistern, idx) => {
            const content = tankContents[idx];
            // Each cistern fills sequentially from 0% to 100% as scroll progresses down the vault
            const start = idx * 0.22;
            const span = 0.34;
            const fillRatio = Math.min(1, Math.max(0, (progress - start) / span));
            const fillPct = Math.round(fillRatio * 100);
            const isHighlighted = highlightedTank === cistern.id;

            const tankStyle = {
              '--water-pct': `${fillPct}%`,
            } as CSSProperties;

            return (
              <div key={cistern.id} className="w20261228-04-cistern-wrap">
                {/* Copper capillary drip pipe connecting cisterns */}
                {idx > 0 && (
                  <div className="w20261228-04-capillary-pipe" aria-hidden="true">
                    <span className="w20261228-04-pipe-tube" />
                    <span className="w20261228-04-water-drop" />
                    <span className="w20261228-04-pipe-label">毛细青铜喷嘴 · 重力匀速微滴</span>
                  </div>
                )}

                <Reveal
                  as="article"
                  variant="w20261228-04-reveal"
                  threshold={0.01}
                  className={`w20261228-04-cistern ${isHighlighted ? 'is-highlighted' : ''}`}
                  style={tankStyle}
                >
                  <div id={cistern.id} className="w20261228-04-anchor" />

                  {/* Left Calibrated Sight-Glass Water Gauge Column */}
                  <div className="w20261228-04-gauge-col" aria-hidden="true">
                    <div className="w20261228-04-tank-roman">{cistern.roman}</div>
                    <div className="w20261228-04-sight-glass">
                      <div className="w20261228-04-water-column" style={{ height: `${fillPct}%` }}>
                        <span className="w20261228-04-meniscus" />
                      </div>
                      <div className="w20261228-04-glass-ticks">
                        <span />
                        <span />
                        <span />
                        <span />
                        <span />
                      </div>
                    </div>
                    <div className="w20261228-04-fill-val tabular-nums">{fillPct}%</div>
                  </div>

                  {/* Right Copperplate Manuscript Folio Body */}
                  <div className="w20261228-04-folio-col">
                    <div className="w20261228-04-folio-top">
                      <span className="w20261228-04-folio-tag">{cistern.folio}</span>
                      <span className="w20261228-04-depth-tag tabular-nums">
                        {cistern.depth} · {cistern.nozzle}
                      </span>
                    </div>

                    {content?.heading && (
                      <h2 className="w20261228-04-section-heading">{content.heading}</h2>
                    )}

                    <div className={`w20261228-04-prose book-prose ${sizeClass}`}>
                      {content?.paragraphs.map((text, pIdx) => (
                        <p
                          key={`p-${idx}-${pIdx}`}
                          className={idx === 0 && pIdx === 0 ? 'w20261228-04-dropcap' : undefined}
                        >
                          {text}
                        </p>
                      ))}
                    </div>

                    {/* Cross-Reference Labyrinth Jump Button */}
                    <div className="w20261228-04-xref-bar">
                      <button
                        type="button"
                        className="w20261228-04-xref-btn"
                        onClick={() => handleJumpToTank(cistern.crossTargetId)}
                        aria-label={cistern.crossLabel}
                      >
                        {cistern.crossLabel}
                      </button>
                    </div>
                  </div>
                </Reveal>
              </div>
            );
          })}

          {extraBlocks.length > 0 && (
            <div className={`w20261228-04-prose book-prose ${sizeClass}`}>
              {extraBlocks.map((block, idx) => (
                <p key={`ex-${idx}`}>{block.text}</p>
              ))}
            </div>
          )}
        </div>
      </section>

      {article.footnotes && article.footnotes.length > 0 && (
        <section className="w20261228-04-footnotes" aria-label="注释">
          <div className="w20261228-04-footnotes-inner">
            {article.footnotes.map((fn, idx) => (
              <p key={`fn-${idx}`}>{fn}</p>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

HydraulicClockManuscriptWorld.editionMeta = {
  articleId: '20261228-04',
  editionBadge: '',
  editionTitle: '布宜诺斯艾利斯地下水箱手稿考',
  fullBleed: true,
  surfaceTone: 'dark' as const,
};

export default HydraulicClockManuscriptWorld;
