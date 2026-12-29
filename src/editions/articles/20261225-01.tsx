import { useCallback, useEffect, useRef, useState } from 'react';
import { resolveAssetPath } from '../../utils/text';
import {
  Reveal,
  readerSizeClass,
  useMounted,
  useReducedMotion,
  useSpanProgress,
} from '../kit';
import type { ExperimentalEditionProps } from '../types';
import './20261225-01.css';

interface InventoryItem {
  id: string;
  blockIndex: number;
  name: string;
  sub: string;
  threshold: number;
  disposition: 'keep' | 'discard';
  verdictLabel: string;
  cardTone?: 'receipt' | 'buttons' | 'postcard';
}

const INVENTORY_ITEMS: InventoryItem[] = [
  {
    id: 'w20261225-01-item-receipt',
    blockIndex: 2,
    name: '1998 年煤气押金单与旧票据',
    sub: '弃 · 整理入废纸袋',
    threshold: 0.22,
    disposition: 'discard',
    verdictLabel: '弃 · 入废纸袋',
    cardTone: 'receipt',
  },
  {
    id: 'w20261225-01-item-buttons',
    blockIndex: 4,
    name: '两颗浅青色玻璃扣',
    sub: '留 · 周大妈赠，放回铁盒',
    threshold: 0.44,
    disposition: 'keep',
    verdictLabel: '留 · 放回盒中',
    cardTone: 'buttons',
  },
  {
    id: 'w20261225-01-item-postcard',
    blockIndex: 6,
    name: '对折的老同事明信片',
    sub: '留 · 醒目记号，莫再延期',
    threshold: 0.65,
    disposition: 'keep',
    verdictLabel: '留 · 醒目记号',
    cardTone: 'postcard',
  },
  {
    id: 'w20261225-01-item-close',
    blockIndex: 9,
    name: '铁盒合盖，移至书架下层',
    sub: '咔嗒 · 轻了大半',
    threshold: 0.92,
    disposition: 'keep',
    verdictLabel: '已合盖',
  },
];

function TinBoxIllustration({ openRatio }: { openRatio: number }) {
  // Hinge rotates from 0deg (closed) -> -68deg (wide open while sorting) -> 0deg (clicked shut at end)
  const lidAngle = -(openRatio * 68);
  return (
    <svg className="w20261225-01-tin-svg" viewBox="0 0 160 100" aria-hidden="true">
      {/* Subtle table shadow */}
      <ellipse cx="82" cy="88" rx="54" ry="6" fill="rgba(74, 48, 30, 0.12)" />

      {/* Keepsakes peeking out when open */}
      <g opacity={Math.min(1, openRatio * 1.4)}>
        <rect x="44" y={54 - openRatio * 8} width="26" height="16" rx="1" fill="#f3ebd8" stroke="#9e876d" strokeWidth="1" transform="rotate(-6 57 60)" />
        <circle cx="88" cy={59 - openRatio * 6} r="5.5" fill="#77aba3" stroke="#355d57" strokeWidth="1" />
        <circle cx="99" cy={61 - openRatio * 5} r="5" fill="#94c2ba" stroke="#355d57" strokeWidth="1" />
        <rect x="106" y={52 - openRatio * 7} width="20" height="15" rx="1" fill="#f7ece4" stroke="#b4635c" strokeWidth="1" transform="rotate(8 116 58)" />
      </g>

      {/* Tin box body */}
      <rect x="34" y="54" width="96" height="32" rx="3" fill="#e9d8be" stroke="#9b775f" strokeWidth="1.6" />
      <rect x="41" y="61" width="82" height="18" rx="1.5" fill="none" stroke="#c78a7f" strokeWidth="1" />
      {/* Tiny faded rose motif */}
      <circle cx="82" cy="70" r="4.2" fill="#c77a72" opacity="0.72" />
      <circle cx="76" cy="71" r="2.2" fill="#5e877d" opacity="0.65" />
      <circle cx="88" cy="71" r="2.2" fill="#5e877d" opacity="0.65" />

      {/* Hinged lid rotating at left-back pivot (34, 54) */}
      <g transform={`rotate(${lidAngle.toFixed(1)} 34 54)`}>
        <rect x="32" y="45" width="100" height="9" rx="2.5" fill="#d9c2a2" stroke="#8f6b53" strokeWidth="1.6" />
        <line x1="40" y1="49.5" x2="124" y2="49.5" stroke="#b4635c" strokeWidth="1" opacity="0.75" />
      </g>
    </svg>
  );
}

function YangJiangTinBoxWorld({ article, fontSize }: ExperimentalEditionProps) {
  const mounted = useMounted();
  const reducedMotion = useReducedMotion();
  const [spanRef, progress] = useSpanProgress<HTMLDivElement>();
  const [maxReached, setMaxReached] = useState(0);
  const maxRef = useRef(0);

  // Track real farthest reading progress via passive scroll listener (keeps checkmarks honest)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onScroll = () => {
      const el = spanRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const span = Math.max(1, rect.height - vh);
      const p = Math.min(1, Math.max(0, -rect.top / span));
      if (p > maxRef.current + 0.01) {
        maxRef.current = p;
        setMaxReached(p);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [spanRef]);

  const sizeClass = readerSizeClass(fontSize);
  const effectiveProgress = mounted ? progress : 0;
  const reached = mounted ? Math.max(maxReached, effectiveProgress) : 0;

  // Lid opens swiftly once scrolling begins, stays open while sorting, snaps shut near the end
  const openRatio = reducedMotion
    ? 0.65
    : effectiveProgress < 0.08
      ? effectiveProgress / 0.08
      : effectiveProgress > 0.9
        ? Math.max(0, (1 - effectiveProgress) / 0.1)
        : 1;

  const tinStatus =
    effectiveProgress < 0.06
      ? '柜顶搬下 · 尚待拧开'
      : effectiveProgress > 0.92
        ? '「咔嗒」合盖 · 移至下层'
        : '铁盒已掀开 · 逐件清点';

  const checkedCount = INVENTORY_ITEMS.filter((item) => reached >= item.threshold).length;

  const jumpToItem = useCallback((id: string) => {
    if (typeof document === 'undefined') return;
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, []);

  const itemByBlock = new Map<number, InventoryItem>();
  for (const item of INVENTORY_ITEMS) {
    itemByBlock.set(item.blockIndex, item);
  }

  return (
    <div ref={spanRef} className="w20261225-01">
      <header className="w20261225-01-hero">
        <div className="w20261225-01-hero-inner">
          <div>
            <div className="w20261225-01-kicker">
              <span>{article.issueNumber}</span>
              <span>·</span>
              <span>{article.genre}</span>
              <span>·</span>
              <span>十二月二十五日清晨</span>
            </div>
            <h1 className="w20261225-01-title">{article.title}</h1>
            <p className="w20261225-01-subtitle">{article.subtitle}</p>
            <div className="w20261225-01-meta">
              <span>仿 {article.inspiredAuthor} · {article.inspiredWork}</span>
              <span className="tabular-nums">{article.wordCount} 字</span>
            </div>
          </div>

          <figure className="w20261225-01-tin-plate">
            <div className="w20261225-01-tin-lip" aria-hidden="true">
              <span>ROSE BISCUIT TIN · 留存二十年</span>
              <span>{tinStatus}</span>
            </div>
            <img
              src={resolveAssetPath(article.image)}
              alt={article.imageCaption || article.title}
              className="w20261225-01-plate-img"
            />
            {article.imageCaption && (
              <figcaption className="w20261225-01-plate-cap">{article.imageCaption}</figcaption>
            )}
          </figure>
        </div>
      </header>

      <div className="w20261225-01-stage">
        <article className={`w20261225-01-stream w20261225-01-prose book-prose ${sizeClass}`}>
          {article.blocks.map((block, idx) => {
            const keepsake = itemByBlock.get(idx);
            if (keepsake && keepsake.cardTone) {
              return (
                <Reveal
                  key={`ks-${idx}`}
                  as="section"
                  className={`w20261225-01-keepsake w20261225-01-keepsake--${keepsake.cardTone}`}
                  variant="w20261225-01-lift"
                  threshold={0.01}
                >
                  <div id={keepsake.id}>
                    <div className="w20261225-01-keepsake-head">
                      <span className="w20261225-01-keepsake-label">
                        <span>盒中旧物 · {keepsake.name}</span>
                      </span>
                      <span
                        className={`w20261225-01-keepsake-verdict w20261225-01-keepsake-verdict--${keepsake.disposition}`}
                      >
                        {keepsake.verdictLabel}
                      </span>
                    </div>
                    <p>{block.text}</p>
                  </div>
                </Reveal>
              );
            }

            return (
              <Reveal
                key={`p-${idx}`}
                as="div"
                variant="w20261225-01-lift"
                threshold={0.01}
              >
                <p
                  id={keepsake ? keepsake.id : undefined}
                  className={idx === 0 ? 'w20261225-01-lead' : undefined}
                >
                  {block.text}
                </p>
              </Reveal>
            );
          })}
        </article>

        <aside className="w20261225-01-rail" aria-label="旧铁盒清点清单">
          <div className="w20261225-01-ledger">
            <div className="w20261225-01-tin-svg-wrap">
              <TinBoxIllustration openRatio={openRatio} />
              <div className="w20261225-01-tin-state">{tinStatus}</div>
            </div>

            <div className="w20261225-01-checklist-head">
              <span>清点清单</span>
              <span className="tabular-nums">
                {checkedCount} / {INVENTORY_ITEMS.length}
              </span>
            </div>

            <div className="w20261225-01-checklist">
              {INVENTORY_ITEMS.map((item) => {
                const done = reached >= item.threshold;
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`w20261225-01-check-item ${
                      done ? 'w20261225-01-check-item--done' : ''
                    } ${
                      item.disposition === 'discard' ? 'w20261225-01-check-item--discard' : ''
                    }`}
                    aria-label={`跳至清点项：${item.name}`}
                    onClick={() => jumpToItem(item.id)}
                  >
                    <span className="w20261225-01-check-box" aria-hidden="true">
                      ✓
                    </span>
                    <span className="w20261225-01-check-text">
                      <span className="w20261225-01-check-name">{item.name}</span>
                      <span className="w20261225-01-check-sub">{item.sub}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </aside>
      </div>

      <div className="w20261225-01-mobile-bar" aria-label="铁盒清点进度">
        <span>{tinStatus}</span>
        <span className="w20261225-01-mobile-dots" aria-hidden="true">
          {INVENTORY_ITEMS.map((item) => (
            <span
              key={`md-${item.id}`}
              className={`w20261225-01-mobile-dot ${
                reached >= item.threshold ? 'w20261225-01-mobile-dot--done' : ''
              }`}
            />
          ))}
        </span>
      </div>
    </div>
  );
}

YangJiangTinBoxWorld.editionMeta = {
  articleId: '20261225-01',
  editionBadge: '',
  editionTitle: '褪色玫瑰旧铁盒与清点清单版',
  fullBleed: true,
  surfaceTone: 'light',
};

export default YangJiangTinBoxWorld;
