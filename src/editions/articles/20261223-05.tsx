import { useState } from 'react';
import { resolveAssetPath } from '../../utils/text';
import { readerSizeClass, useSpanProgress } from '../kit';
import type { ContentBlock } from '../../types/journal';
import type { ExperimentalEditionProps } from '../types';
import './20261223-05.css';

interface ShelfGroup {
  shelfCode: string;
  sectionText: string;
  items: {
    blockIndex: number;
    slotCode: string;
    timeLabel: string;
    minutesFrom1640: number;
    tagLabel: string;
    tagTone: 'hot' | 'soldout' | 'cold';
    text: string;
  }[];
}

function parseMinutesFrom1640(text: string): { timeLabel: string; minutes: number } {
  const m = text.match(/^(\d{2}):(\d{2})/);
  if (!m) return { timeLabel: '16:40', minutes: 0 };
  const hh = Number(m[1]);
  const mm = Number(m[2]);
  return {
    timeLabel: `${m[1]}:${m[2]}`,
    minutes: Math.max(0, Math.min(47, (hh - 16) * 60 + (mm - 40))),
  };
}

function classifySlotTag(text: string): { label: string; tone: 'hot' | 'soldout' | 'cold' } {
  if (text.includes('售罄')) return { label: '热玉米浓汤 · 售罄', tone: 'soldout' };
  if (text.includes('热焙茶')) return { label: '热饮 · 热焙茶', tone: 'hot' };
  if (text.includes('台灯') || text.includes('街灯')) return { label: '街角微光', tone: 'hot' };
  if (text.includes('手套')) return { label: '矮石墩 · 灰手套', tone: 'cold' };
  return { label: '次日常记录', tone: 'cold' };
}

function formatClock(minutesFrom1640: number): string {
  const total = 16 * 60 + 40 + Math.max(0, Math.min(47, Math.round(minutesFrom1640)));
  const hh = Math.floor(total / 60);
  const mm = total % 60;
  return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
}

function buildShelves(blocks: ContentBlock[]): {
  headerSpecs: ContentBlock[];
  shelves: ShelfGroup[];
} {
  const headerSpecs: ContentBlock[] = [];
  const shelves: ShelfGroup[] = [];
  const shelfLetters = ['A', 'B', 'C', 'D'];
  let current: ShelfGroup | null = null;

  blocks.forEach((block, index) => {
    if (block.type === 'section') {
      const code = shelfLetters[shelves.length] ?? 'S';
      current = {
        shelfCode: code,
        sectionText: block.text,
        items: [],
      };
      shelves.push(current);
      return;
    }

    if (!current) {
      headerSpecs.push(block);
      return;
    }

    const { timeLabel, minutes } = parseMinutesFrom1640(block.text);
    const { label, tone } = classifySlotTag(block.text);
    current.items.push({
      blockIndex: index,
      slotCode: `${current.shelfCode}${current.items.length + 1}`,
      timeLabel,
      minutesFrom1640: minutes,
      tagLabel: label,
      tagTone: tone,
      text: block.text,
    });
  });

  return { headerSpecs, shelves };
}

function VendingMachineWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass = readerSizeClass(fontSize);
  const [rootRef, spanProgress] = useSpanProgress<HTMLDivElement>();
  const [dispensedIndex, setDispensedIndex] = useState<number | null>(null);
  const [dropNonce, setDropNonce] = useState(0);

  const { headerSpecs, shelves } = buildShelves(article.blocks);
  const allItems = shelves.flatMap((s) => s.items);
  const dispensedItem =
    dispensedIndex !== null ? allItems.find((item) => item.blockIndex === dispensedIndex) ?? null : null;

  // Clock follows scroll smoothly (16:40 -> 17:27) unless pinned to a dispensed slot
  const activeMinute = dispensedItem ? dispensedItem.minutesFrom1640 : Math.round(spanProgress * 47);
  const clockStr = formatClock(activeMinute);

  // Compressor state matches exact story observations: ON 16:41-16:53 (min 1..13), OFF 16:54-17:26, ON 17:27 (min 47)
  const compressorOn = (activeMinute >= 1 && activeMinute <= 13) || activeMinute >= 47;
  // Grey wool glove position on stone bollard: centered (<17:05 / min 25), nudged +2cm to edge (25..40), centered again (>=17:21 / min 41)
  const gloveShifted = activeMinute >= 25 && activeMinute < 41;
  const gloveLabel =
    activeMinute >= 41
      ? '灰手套 · 已推回正中'
      : gloveShifted
        ? '灰手套 · 滑向边缘 2cm'
        : '灰手套 · 搁于石墩顶';

  const handleDispense = (blockIndex: number) => {
    setDispensedIndex(blockIndex);
    setDropNonce((n) => n + 1);
  };

  return (
    <div ref={rootRef} className="w20261223-05">
      {/* ── 冬暮街角观测表头 ── */}
      <header className="w20261223-05-hero">
        <div className="w20261223-05-hero-grid">
          <div>
            <div className="w20261223-05-kicker">
              <span className="w20261223-05-kicker-badge">16:40 — 17:27</span>
              <span>{article.genre}</span>
              <span>·</span>
              <span>仿 {article.inspiredAuthor}</span>
            </div>

            <h1 className="w20261223-05-title">{article.title}</h1>
            <p className="w20261223-05-subtitle">
              {article.subtitle} · {article.inspiredWork}
            </p>

            {/* Opening 4 Inventory Specification Entries (blocks 0..3) */}
            <div className="w20261223-05-specs" aria-label="观测基本参数">
              {headerSpecs.map((spec, idx) => (
                <div
                  key={`spec-${idx}`}
                  className={`w20261223-05-spec-card book-prose ${sizeClass} ${
                    idx === headerSpecs.length - 1 ? 'is-wide' : ''
                  }`}
                >
                  <div className="w20261223-05-spec-code tabular-nums">
                    OBS-0{idx + 1}
                  </div>
                  <p>{spec.text}</p>
                </div>
              ))}
            </div>
          </div>

          <figure className="w20261223-05-plate">
            <div className="w20261223-05-plate-frame">
              <img
                src={resolveAssetPath(article.image)}
                alt={article.imageCaption || article.title}
                className="w20261223-05-plate-img"
              />
            </div>
            <figcaption className="w20261223-05-plate-cap">
              <span>{article.imageCaption}</span>
              <span className="tabular-nums">{article.wordCount} 字 · 19 条记录</span>
            </figcaption>
          </figure>
        </div>
      </header>

      {/* ── 红白双色旧式自动贩卖机货格橱窗 ── */}
      <section className="w20261223-05-machine-wrap" aria-label="自动贩卖机四十七分钟货格记录">
        <div className="w20261223-05-cabinet">
          {/* Top Crimson Fascia: Live 47-Minute Clock + Compressor LED + Stone Bollard Glove */}
          <div className="w20261223-05-fascia">
            <div className="w20261223-05-clock-panel">
              <div className="w20261223-05-clock-digits tabular-nums">{clockStr}</div>
              <div className="w20261223-05-clock-sub tabular-nums">
                <div>已观测 {activeMinute} / 47 分</div>
                <div>{dispensedItem ? `定格于货格 ${dispensedItem.slotCode}` : '随阅读走时'}</div>
              </div>
            </div>

            <div className="w20261223-05-telemetry">
              <span className="w20261223-05-lamp-chip">
                <span
                  className={`w20261223-05-led ${compressorOn ? 'is-on' : ''}`}
                  aria-hidden="true"
                />
                <span>压缩机：{compressorOn ? '嗡鸣运转' : '静默待机'}</span>
              </span>
              <span className="w20261223-05-lamp-chip">
                <span className="w20261223-05-led is-soldout" aria-hidden="true" />
                <span>热玉米浓汤：售罄</span>
              </span>
            </div>

            {/* Stone Bollard + Grey Glove Mini Tracker */}
            <div className="w20261223-05-bollard-box">
              <svg
                className="w20261223-05-glove-svg"
                width="44"
                height="34"
                viewBox="0 0 44 34"
                aria-hidden="true"
              >
                {/* Stone bollard */}
                <rect x="11" y="16" width="22" height="16" rx="2" fill="#9DA6AF" />
                <rect x="8" y="13" width="28" height="4" rx="1" fill="#BAC2CA" />
                {/* Grey wool glove shifting 2cm toward right edge between 17:05 and 17:20 */}
                <g
                  className="w20261223-05-glove-group"
                  style={{ transform: `translateX(${gloveShifted ? 7 : 0}px)` }}
                >
                  <path
                    d="M15 12 C15 7 18 5 22 5 C26 5 28 7 28 12 Z"
                    fill="#5C636B"
                    stroke="#DCE2E8"
                    strokeWidth="0.9"
                  />
                  <line x1="17" y1="11" x2="26" y2="11" stroke="#B6C0CA" strokeWidth="1" />
                </g>
              </svg>
              <div className="w20261223-05-bollard-text">
                <div>右侧三步矮石墩</div>
                <div>{gloveLabel}</div>
              </div>
            </div>
          </div>

          {/* 3 Illuminated Display Shelves */}
          <div className="w20261223-05-vitrine">
            {shelves.map((shelf) => (
              <div key={shelf.shelfCode} className="w20261223-05-shelf">
                <div className="w20261223-05-shelf-rail">
                  <h2 className="w20261223-05-shelf-title tabular-nums">{shelf.sectionText}</h2>
                  <span className="w20261223-05-shelf-meta tabular-nums">
                    第 {shelf.shelfCode} 层 · {shelf.items.length} 格
                  </span>
                </div>

                <div className="w20261223-05-grid">
                  {shelf.items.map((item, itemIdx) => {
                    const isSelected = dispensedIndex === item.blockIndex;
                    const isClosingOdd =
                      shelf.items.length % 2 === 1 && itemIdx === shelf.items.length - 1;
                    const tagClass =
                      item.tagTone === 'soldout'
                        ? 'w20261223-05-tag-soldout'
                        : item.tagTone === 'hot'
                          ? 'w20261223-05-tag-hot'
                          : 'w20261223-05-tag-cold';

                    return (
                      <article
                        key={item.slotCode}
                        className={`w20261223-05-slot ${isSelected ? 'is-selected' : ''} ${
                          isClosingOdd ? 'is-closing-slot' : ''
                        }`}
                      >
                        <div className="w20261223-05-slot-top">
                          <span className="w20261223-05-slot-code tabular-nums">
                            {item.slotCode} · {item.timeLabel}
                          </span>
                          <span className={`w20261223-05-slot-tag ${tagClass}`}>
                            {item.tagLabel}
                          </span>
                        </div>

                        <div className={`w20261223-05-slot-body book-prose ${sizeClass}`}>
                          <p>{item.text}</p>
                        </div>

                        <button
                          type="button"
                          className="w20261223-05-push-btn"
                          aria-pressed={isSelected}
                          aria-label={`按下货格 ${item.slotCode}（${item.timeLabel}）按钮使其落入取物口`}
                          onClick={() => handleDispense(item.blockIndex)}
                        >
                          <span>
                            {isSelected ? '已落入底部取物口 · 咚' : `按此格出货 · ${item.timeLabel}`}
                          </span>
                          <span className="w20261223-05-push-pill" aria-hidden="true" />
                        </button>
                      </article>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Dispenser Chute with Falling Can Motion */}
          <div className="w20261223-05-chute" aria-live="polite">
            <div className="w20261223-05-chute-inner">
              <div className="w20261223-05-tray">
                <div key={`can-${dropNonce}`} className="w20261223-05-can tabular-nums">
                  <span>{dispensedItem ? dispensedItem.slotCode : 'B1'}</span>
                  <span>·</span>
                  <span>{dispensedItem ? dispensedItem.timeLabel : '16:57 热焙茶'}</span>
                </div>
              </div>

              <div>
                <div className="w20261223-05-chute-label">
                  取物口 · {dispensedItem ? `货格 ${dispensedItem.slotCode} 已落罐` : '点按任一货格按钮出货'}
                </div>
                <p className="w20261223-05-chute-readout tabular-nums">
                  {dispensedItem
                    ? `${dispensedItem.timeLabel} · ${dispensedItem.tagLabel}（已同步至上方四十七分钟时钟与石墩灰手套位置）`
                    : '默认随滚动走完 16:40 — 17:27；点按任一货格底部的出货键，可令该刻记录落入取物口。'}
                </p>
                {dispensedItem && (
                  <button
                    type="button"
                    className="w20261223-05-chute-reset"
                    aria-label="恢复四十七分钟时钟随页面滚动自动走时"
                    onClick={() => setDispensedIndex(null)}
                  >
                    恢复随滚动走时
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

VendingMachineWorld.editionMeta = {
  articleId: '20261223-05',
  editionBadge: '',
  editionTitle: '自动贩卖机货格四十七分版',
  fullBleed: true,
  surfaceTone: 'light',
};

export default VendingMachineWorld;
