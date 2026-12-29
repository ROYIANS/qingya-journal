import { Fragment, useEffect, useMemo, useRef, useState } from 'react';
import { Reveal, readerSizeClass, useReducedMotion, useSpanProgress } from '../kit';
import { resolveAssetPath } from '../../utils/text';
import type { ContentBlock } from '../../types/journal';
import type { ExperimentalEditionProps } from '../types';
import './20261227-02.css';

interface SectionGroup {
  index: number;
  volLabel: string;
  heading: string;
  paragraphs: { text: string; globalIdx: number; charLen: number }[];
  sectionChars: number;
  cliches: string[];
}

const VOL_LABELS = ['卷一', '卷二', '卷三', '卷四'];

// 仅匹配正文中原本就存在的“礼节性废话 / AI 腔”原句，用于朱笔圈点，不增删任何字
const SECTION_CLICHES: string[][] = [
  ['“高情商年终复盘”', '“不伤和气的委婉拒约信”'],
  [
    '“请帮我改得真诚一点，克制一点，不要有AI味，要有一点中年人历经世事后的松弛感。”',
    '“感谢领导这一年的悉心赋能与温暖同行”',
    '“深感过去一年有沉淀亦有留白”',
    '“新岁顺遂、行稳致远”',
    '“在时间维度上展现了独特的松弛哲学”',
  ],
  [
    '“体面收场、互道珍重”',
    '“寒潮来袭，望舅舅注意防寒保暖，保重身体”',
  ],
  ['“复古手工废话”'],
];

function renderWithCliches(text: string, cliches: string[]) {
  if (cliches.length === 0) return text;
  const escaped = cliches.map((c) => c.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const regex = new RegExp(`(${escaped.join('|')})`, 'g');
  const parts = text.split(regex);
  return parts.map((part, idx) =>
    cliches.includes(part) ? (
      <mark key={idx} className="w20261227-02-cliche">
        {part}
      </mark>
    ) : (
      <Fragment key={idx}>{part}</Fragment>
    ),
  );
}

function charCount(text: string): number {
  return text.replace(/\s+/g, '').length;
}

function groupBlocks(blocks: ContentBlock[]): { groups: SectionGroup[]; totalChars: number } {
  const groups: SectionGroup[] = [];
  let current: SectionGroup | null = null;
  let globalIdx = 0;
  let totalChars = 0;

  for (const block of blocks) {
    if (block.type === 'section') {
      const idx = groups.length;
      current = {
        index: idx,
        volLabel: VOL_LABELS[idx] ?? `卷${idx + 1}`,
        heading: block.text,
        paragraphs: [],
        sectionChars: 0,
        cliches: SECTION_CLICHES[idx] ?? [],
      };
      groups.push(current);
    } else if (block.type === 'p') {
      if (!current) {
        current = {
          index: 0,
          volLabel: '卷一',
          heading: '',
          paragraphs: [],
          sectionChars: 0,
          cliches: SECTION_CLICHES[0] ?? [],
        };
        groups.push(current);
      }
      const len = charCount(block.text);
      current.paragraphs.push({ text: block.text, globalIdx, charLen: len });
      current.sectionChars += len;
      totalChars += len;
      globalIdx += 1;
    }
  }

  return { groups, totalChars };
}

function MarginaliaTokenWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass = readerSizeClass(fontSize);
  const reduced = useReducedMotion();
  const [rootRef, spanProgress] = useSpanProgress<HTMLDivElement>();
  const bodyRef = useRef<HTMLDivElement | null>(null);
  const [readSet, setReadSet] = useState<number[]>([]);
  const [stampedSections, setStampedSections] = useState<number[]>([]);

  const { groups, totalChars } = useMemo(() => groupBlocks(article.blocks), [article.blocks]);

  const paraCharMap = useMemo(() => {
    const map = new Map<number, number>();
    for (const g of groups) {
      for (const p of g.paragraphs) {
        map.set(p.globalIdx, p.charLen);
      }
    }
    return map;
  }, [groups]);

  // 真实统计已滚入或经过视口的段落字数（IO + rAF 滚动补齐，快滚也不漏计）
  useEffect(() => {
    const container = bodyRef.current;
    if (!container) return;
    const nodes = Array.from(container.querySelectorAll<HTMLElement>('[data-para-idx]'));

    const markVisibleOrPassed = () => {
      const vh = window.innerHeight || 800;
      const seen: number[] = [];
      for (const n of nodes) {
        const rect = n.getBoundingClientRect();
        if (rect.top < vh * 0.88) {
          const idx = Number(n.dataset.paraIdx);
          if (!Number.isNaN(idx)) seen.push(idx);
        }
      }
      if (seen.length > 0) {
        setReadSet((prev) => {
          const next = new Set(prev);
          let changed = false;
          for (const id of seen) {
            if (!next.has(id)) {
              next.add(id);
              changed = true;
            }
          }
          return changed ? Array.from(next) : prev;
        });
      }
    };

    let frame = 0;
    const onScroll = () => {
      if (!frame) {
        frame = window.requestAnimationFrame(() => {
          frame = 0;
          markVisibleOrPassed();
        });
      }
    };

    frame = window.requestAnimationFrame(() => {
      frame = 0;
      markVisibleOrPassed();
    });
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [groups]);

  const readChars = useMemo(() => {
    let sum = 0;
    for (const idx of readSet) {
      sum += paraCharMap.get(idx) ?? 0;
    }
    return sum;
  }, [readSet, paraCharMap]);

  // 对比日均 1,200,000,000,000,000（1.2e15）词元调用量
  const ratioLabel =
    readChars === 0
      ? '尚未开卷 · 今日全国 1,200 万亿'
      : `占今日调用量 ${(readChars / 1.2e13).toFixed(12)}%`;

  const toggleStamp = (secIdx: number) => {
    setStampedSections((prev) =>
      prev.includes(secIdx) ? prev.filter((id) => id !== secIdx) : [...prev, secIdx],
    );
  };

  const tapeShift = reduced ? 0 : -(spanProgress * 180);

  return (
    <div ref={rootRef} className="w20261227-02">
      {/* 角落固定：实时已读词元统计（真实字数 vs 一千二百万亿） */}
      <aside className="w20261227-02-meter" aria-live="polite" aria-label="已读词元实时统计">
        <div className="w20261227-02-meter-top">
          <span className="w20261227-02-meter-label">已读词元</span>
          <span className="w20261227-02-meter-count">
            {readChars.toLocaleString()} / {totalChars.toLocaleString()} 字
          </span>
        </div>
        <div className="w20261227-02-meter-ratio">{ratioLabel}</div>
      </aside>

      {/* 首屏：天文数字碑 + 朱丝栏报头 + 铸铁抽屉空白纸带配图 */}
      <header className="w20261227-02-hero">
        <div className="w20261227-02-ticker-banner">
          <span className="w20261227-02-ticker-kicker">
            2026.12.27 头版记数 · 日均词元调用量
          </span>
          <div className="w20261227-02-colossal-num" aria-label="一千二百万亿">
            <em>1,200</em>,000,000,000,000
          </div>
        </div>

        <div className="w20261227-02-hero-grid">
          <div className="w20261227-02-title-box">
            <div>
              <div className="w20261227-02-rubric">
                <span className="w20261227-02-seal">朱丝栏</span>
                <span>{article.category}</span>
                <span>·</span>
                <span>{article.genre}</span>
              </div>
              <h1 className="w20261227-02-title">{article.title}</h1>
              <p className="w20261227-02-subtitle">{article.subtitle}</p>
            </div>

            <div className="w20261227-02-hero-meta">
              <span>
                仿 <strong>{article.inspiredAuthor}</strong>
              </span>
              <span>{article.inspiredWork}</span>
              <span className="tabular-nums">全篇实计 {totalChars.toLocaleString()} 字</span>
            </div>
          </div>

          <figure className="w20261227-02-figure">
            <img
              src={resolveAssetPath(article.image)}
              alt={article.imageCaption || article.title}
              className="w20261227-02-hero-img"
            />
            {article.imageCaption && (
              <figcaption className="w20261227-02-figcaption">
                <span>{article.imageCaption}</span>
                <span className="tabular-nums">TOKEN ≈ 0</span>
              </figcaption>
            )}
          </figure>
        </div>
      </header>

      {/* 穿孔空白纸带随滚动展开 */}
      <div className="w20261227-02-tape-strip" aria-hidden="true">
        <svg viewBox="0 0 1120 36" className="w20261227-02-tape-svg" preserveAspectRatio="none">
          <g transform={`translate(${tapeShift.toFixed(1)}, 0)`}>
            <line x1="-100" y1="6" x2="1420" y2="6" stroke="#171614" strokeWidth="1" opacity="0.28" />
            <line x1="-100" y1="30" x2="1420" y2="30" stroke="#b82b1d" strokeWidth="1" opacity="0.45" />
            {Array.from({ length: 48 }, (_, i) => (
              <g key={i} transform={`translate(${i * 32 - 40}, 0)`}>
                <circle cx="8" cy="18" r="2.2" fill="none" stroke="#171614" strokeWidth="1" opacity="0.35" />
                <line x1="20" y1="12" x2="20" y2="24" stroke="#b82b1d" strokeWidth="0.9" opacity="0.3" />
              </g>
            ))}
          </g>
        </svg>
      </div>

      {/* 古籍眉批双栏正文 */}
      <div ref={bodyRef} className="w20261227-02-body">
        {groups.map((group) => {
          const isStamped = stampedSections.includes(group.index);
          const secReadChars = group.paragraphs.reduce(
            (acc, p) => acc + (readSet.includes(p.globalIdx) ? p.charLen : 0),
            0,
          );

          return (
            <section
              key={group.index}
              className={`w20261227-02-chapter ${isStamped ? 'w20261227-02-stamped' : ''}`}
              aria-label={group.heading || group.volLabel}
            >
              <aside className="w20261227-02-margin">
                <div className="w20261227-02-vol-row">
                  <span className="w20261227-02-vol-stamp">{group.volLabel}</span>
                  <span className="w20261227-02-vol-stat">
                    已读 {secReadChars} / {group.sectionChars} 字
                  </span>
                </div>

                {group.heading && (
                  <h2 className="w20261227-02-margin-heading">{group.heading}</h2>
                )}

                <div className="w20261227-02-margin-meta">
                  本卷共 {group.paragraphs.length} 段，手工敲字计 {group.sectionChars} 字。
                </div>

                {group.cliches.length > 0 && (
                  <button
                    type="button"
                    className="w20261227-02-stamp-btn"
                    aria-pressed={isStamped}
                    aria-label={
                      isStamped
                        ? `取消${group.volLabel}朱笔圈点`
                        : `用朱笔圈点${group.volLabel}中的礼节性辞藻`
                    }
                    onClick={() => toggleStamp(group.index)}
                  >
                    <span>{isStamped ? '已加朱批 · 收笔' : '朱笔圈点辞藻'}</span>
                  </button>
                )}
              </aside>

              <article className={`w20261227-02-col w20261227-02-prose book-prose ${sizeClass}`}>
                {group.paragraphs.map((para, pIdx) => (
                  <Reveal
                    key={para.globalIdx}
                    as="p"
                    variant="w20261227-02-settle"
                    className={group.index === 0 && pIdx === 0 ? 'w20261227-02-first-p' : ''}
                  >
                    <span data-para-idx={para.globalIdx}>
                      {renderWithCliches(para.text, group.cliches)}
                    </span>
                  </Reveal>
                ))}
              </article>
            </section>
          );
        })}
      </div>

      {/* 卷尾黑石台朱红瓷杯印记 */}
      <div className="w20261227-02-end-seal">
        <span className="w20261227-02-cup-mark">
          <span className="w20261227-02-cup-dot" aria-hidden="true" />
          <span>朱红茶杯 · 岁末停笔</span>
        </span>
        <span className="tabular-nums">
          实耗 {readChars.toLocaleString()} 字 · 炒栗子二斤
        </span>
      </div>
    </div>
  );
}

MarginaliaTokenWorld.editionMeta = {
  articleId: '20261227-02',
  editionBadge: '',
  editionTitle: '朱丝栏眉批与词元计量考',
  fullBleed: true,
  surfaceTone: 'light',
};

export default MarginaliaTokenWorld;
