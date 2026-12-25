import { useEffect, useRef, useState } from 'react';
import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';

type KeepsakeId = 'receipt' | 'buttons' | 'postcard' | 'tea';

interface KeepsakeItem {
  id: KeepsakeId;
  label: string;
  year: string;
  shortDesc: string;
  backQuote: string;
}

const KEEPSAKES: KeepsakeItem[] = [
  {
    id: 'receipt',
    label: '1998 煤气押金单',
    year: '1998 冬',
    shortDesc: '蓝圆珠笔写的经手人姓氏已淡得几乎辨认不出，折得方方正正。',
    backQuote: '那家煤气站早已拆成了一片小花园。留着它，不过是胆小，怕丢了凭证便说不清来处。',
  },
  {
    id: 'buttons',
    label: '浅青玻璃扣（一对）',
    year: '周大妈所赠',
    shortDesc: '邻院周大妈从针线笸箩里翻出来补袖口的两颗玻璃扣。',
    backQuote: '短袄穿破了，周大妈前年也已不在了；两颗小玻璃扣倒还亮晶晶，捏在指尖凉丝丝的。',
  },
  {
    id: 'postcard',
    label: '撕去邮票的明信片',
    year: '拖延三年',
    shortDesc: '老同事调离前寄来，背面画着歪扭路线图，约得空坐坐。',
    backQuote: '惭愧常使人健忘，有时也使人把欠下的情分悄悄藏进盒底，盖上盖子，眼不见为净。',
  },
  {
    id: 'tea',
    label: '冬晨淡茶一盏',
    year: '12.25 晨',
    shortDesc: '清点到一半，茶已渐凉，起身续一点热水。',
    backQuote: '太阳照常从东边窗棂移到西边，旧衣服照常褪色，铁盒里的扣子照常配不成双。',
  },
];

function TeacupSteamCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let t = 0;

    const draw = () => {
      t += 0.018;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw 3 delicate curling wisps of tea steam
      for (let w = 0; w < 3; w += 1) {
        ctx.beginPath();
        const baseX = 30 + w * 20;
        for (let y = 78; y >= 8; y -= 3) {
          const progress = (78 - y) / 70;
          const sway = Math.sin(t + progress * 4.2 + w * 1.9) * (4 + progress * 7);
          const x = baseX + sway;
          if (y === 78) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        const alpha = 0.16 + 0.08 * Math.sin(t * 0.9 + w);
        ctx.strokeStyle = `rgba(145, 136, 122, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 1.6;
        ctx.lineCap = 'round';
        ctx.stroke();
      }
      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      width={100}
      height={84}
      className="exp-steam-canvas"
      aria-hidden="true"
    />
  );
}

function TinBoxWorkbenchEdition({ article, fontSize }: ExperimentalEditionProps) {
  const [lidOpen, setLidOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<KeepsakeId>('receipt');
  const [stringSnapped, setStringSnapped] = useState(false);
  const [flippedCard, setFlippedCard] = useState(false);

  const sizeClass =
    fontSize === 'sm' ? 'reader-sm' : fontSize === 'lg' ? 'reader-lg' : 'reader-md';
  const activeItem = KEEPSAKES.find((k) => k.id === selectedId) ?? KEEPSAKES[0];

  const handleToggleLid = () => {
    setLidOpen((prev) => {
      const next = !prev;
      if (next) setStringSnapped(true);
      return next;
    });
  };

  return (
    <div className="exp-tin-stage">
      {/* Bold Interactive 3D Unboxing Stage */}
      <section className="exp-tin-desk" aria-label="旧饼干铁盒互动桌面">
        <div className="exp-tin-desk-head">
          <div>
            <div className="exp-mono-kicker">
              ARCHIVE DESK · 12.25 MORNING · 仿 {article.inspiredAuthor}
            </div>
            <h1 className="exp-grand-title">{article.title}</h1>
            <p className="exp-grand-sub">{article.subtitle}</p>
          </div>

          <div className="exp-tea-widget" title="冬晨清茶">
            <TeacupSteamCanvas />
            <div className="exp-tea-cup" aria-hidden="true">
              茶
            </div>
          </div>
        </div>

        {/* 3D Tin Box Mechanism */}
        <div className="exp-tin-3d-wrap">
          <div className="exp-tin-3d-scene">
            <div className={`exp-tin-box ${lidOpen ? 'is-open' : ''}`}>
              {/* Hinged 3D Lid */}
              <button
                type="button"
                className="exp-tin-lid"
                onClick={handleToggleLid}
                aria-expanded={lidOpen}
              >
                <span className="exp-tin-lid-rose" aria-hidden="true">
                  ✿
                </span>
                <span className="exp-tin-lid-title">褪色玫瑰 · 旧黄油曲奇铁盒</span>
                <span className="exp-tin-lid-cta">
                  {lidOpen ? '轻轻盖回铁盖 ▾' : '使劲拧开生锈铁盖 ▴'}
                </span>
              </button>

              {/* Inside the Tin Box: 4 clickable physical keepsakes */}
              <div className="exp-tin-interior">
                <div className="exp-tin-tray">
                  {KEEPSAKES.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className={`exp-keepsake-chip ${selectedId === item.id ? 'active' : ''}`}
                      onClick={() => {
                        setSelectedId(item.id);
                        setFlippedCard(false);
                        if (!lidOpen) setLidOpen(true);
                      }}
                    >
                      <span className="exp-keepsake-year">{item.year}</span>
                      <span className="exp-keepsake-name">{item.label}</span>
                    </button>
                  ))}
                </div>

                {/* Tactile Flippable Inspection Card */}
                <button
                  type="button"
                  className={`exp-inspect-card ${flippedCard ? 'is-flipped' : ''}`}
                  onClick={() => setFlippedCard((v) => !v)}
                >
                  <div className="exp-inspect-top">
                    <span className="ed-mini-label">
                      {flippedCard ? '背面回响' : `盒中检视 · ${activeItem.year}`}
                    </span>
                    <span className="ed-mini-sub">轻触翻面 ↻</span>
                  </div>
                  <div className="exp-inspect-title">{activeItem.label}</div>
                  <p className="exp-inspect-text">
                    {flippedCard ? activeItem.backQuote : activeItem.shortDesc}
                  </p>
                </button>
              </div>
            </div>
          </div>

          <div className="exp-tin-sideplate">
            <img
              src={resolveAssetPath(article.image)}
              alt={article.imageCaption || article.title}
              className="plate-img"
            />
            <div className="exp-string-status">
              {stringSnapped
                ? '旧棉线已发黄发脆，手指一碰便断成了两截。'
                : '提示：点击左侧铁盒盖，掀开二十年的“暂存处”。'}
            </div>
          </div>
        </div>
      </section>

      {/* Clean, serene prose reading column with synced object cues */}
      <article className={`reader-measure book-prose ${sizeClass}`}>
        {article.blocks.map((block, idx) => (
          <div key={idx}>
            <p className={idx === 0 ? 'ed-dropcap' : undefined}>{block.text}</p>
            {idx === 2 && (
              <div className="exp-inline-trigger">
                <button
                  type="button"
                  className="exp-trigger-btn"
                  onClick={() => {
                    setLidOpen(true);
                    setSelectedId('receipt');
                    setFlippedCard(true);
                    window.scrollTo({ top: 120, behavior: 'smooth' });
                  }}
                >
                  ↑ 在桌面翻看那张 1998 年煤气押金单
                </button>
              </div>
            )}
            {idx === 4 && (
              <div className="exp-inline-trigger">
                <button
                  type="button"
                  className="exp-trigger-btn"
                  onClick={() => {
                    setLidOpen(true);
                    setSelectedId('buttons');
                    setFlippedCard(true);
                    window.scrollTo({ top: 120, behavior: 'smooth' });
                  }}
                >
                  ↑ 拾起周大妈给的两颗浅青玻璃扣
                </button>
              </div>
            )}
            {idx === 6 && (
              <div className="exp-inline-trigger">
                <button
                  type="button"
                  className="exp-trigger-btn"
                  onClick={() => {
                    setLidOpen(true);
                    setSelectedId('postcard');
                    setFlippedCard(true);
                    window.scrollTo({ top: 120, behavior: 'smooth' });
                  }}
                >
                  ↑ 展开盒底那张撕去邮票的明信片
                </button>
              </div>
            )}
          </div>
        ))}
      </article>
    </div>
  );
}

TinBoxWorkbenchEdition.editionMeta = {
  articleId: '20261225-01',
  editionBadge: '旧物开盒桌',
  editionTitle: '3D 铁盒与桌面旧物联动版',
};

export default TinBoxWorkbenchEdition;
