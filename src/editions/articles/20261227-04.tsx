import { useMemo, useState } from 'react';
import { Reveal, readerSizeClass, useReducedMotion, useSpanProgress } from '../kit';
import { resolveAssetPath } from '../../utils/text';
import type { ContentBlock } from '../../types/journal';
import type { ExperimentalEditionProps } from '../types';
import './20261227-04.css';

interface ArchiveEntry {
  index: number;
  heading: string;
  inv: string;
  paragraphs: string[];
}

function parseArchives(blocks: ContentBlock[]): ArchiveEntry[] {
  const entries: ArchiveEntry[] = [];
  let current: ArchiveEntry | null = null;

  for (const b of blocks) {
    if (b.type === 'section') {
      current = { index: entries.length, heading: b.text, inv: '', paragraphs: [] };
      entries.push(current);
    } else if (b.type === 'inv') {
      if (!current) {
        current = { index: 0, heading: '', inv: '', paragraphs: [] };
        entries.push(current);
      }
      current.inv = b.text;
    } else if (b.type === 'p') {
      if (!current) {
        current = { index: 0, heading: '', inv: '', paragraphs: [] };
        entries.push(current);
      }
      current.paragraphs.push(b.text);
    }
  }
  return entries;
}

function CryogenicArchiveWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass = readerSizeClass(fontSize);
  const reduced = useReducedMotion();
  const [rootRef, spanProgress] = useSpanProgress<HTMLDivElement>();
  const [breathPulse, setBreathPulse] = useState(0);

  const archives = useMemo(() => parseArchives(article.blocks), [article.blocks]);
  const imgSrc = resolveAssetPath(article.image);

  // 随阅读进度经历降温至 9.7 pK，最终于尾注回升至呼吸的 37.0°C 余温
  const cryoState = useMemo(() => {
    const p = reduced ? 0.5 : spanProgress;
    if (p < 0.14) {
      return { temp: '270.1 K', sub: '-3.0 °C · 北地旧站台', fillPct: 78, warm: false, frost: 0.2 };
    }
    if (p < 0.36) {
      const t = (p - 0.14) / 0.22;
      const val = Math.max(0.001, 270 * Math.pow(0.0001, t));
      return {
        temp: val > 1 ? `${val.toFixed(1)} K` : '9.7 pK',
        sub: '轨道 400km · 梦天舱冷原子',
        fillPct: Math.round(78 - t * 66),
        warm: false,
        frost: 0.42,
      };
    }
    if (p < 0.62) {
      return {
        temp: '284.55 K',
        sub: '11.4 °C · 恒温地下磨片室',
        fillPct: 62,
        warm: false,
        frost: 0.52,
      };
    }
    if (p < 0.85) {
      return {
        temp: '9.7 pK',
        sub: '-273.1499999999903 °C',
        fillPct: 6,
        warm: false,
        frost: 0.92,
      };
    }
    return {
      temp: '310.15 K',
      sub: '37.0 °C · 呼吸的短暂余温',
      fillPct: 86,
      warm: true,
      frost: 0.35,
    };
  }, [spanProgress, reduced]);

  // 接近绝对零度时，画面对比略降并更显霜灰银盐质感
  const silverFilter = reduced
    ? undefined
    : `grayscale(${(0.35 + cryoState.frost * 0.65).toFixed(2)}) contrast(${(1.06 - cryoState.frost * 0.12).toFixed(2)})`;

  return (
    <div ref={rootRef} className="w20261227-04">
      <div
        className="w20261227-04-frost-vignette"
        style={{ opacity: cryoState.frost }}
        aria-hidden="true"
      />

      {/* 宽屏右侧低温遥测标尺 */}
      <aside className="w20261227-04-cryo-rail" aria-label="当前档案温度读数">
        <div className="w20261227-04-cryo-tag">CRYO-LOG</div>
        <div
          className={`w20261227-04-cryo-temp ${cryoState.warm ? 'w20261227-04-cryo-temp-warm' : ''}`}
        >
          {cryoState.temp}
        </div>
        <div className="w20261227-04-cryo-sub">{cryoState.sub}</div>
        <div className="w20261227-04-cryo-bar" aria-hidden="true">
          <div
            className={`w20261227-04-cryo-mercury ${cryoState.warm ? 'w20261227-04-cryo-mercury-warm' : ''}`}
            style={{ height: `${cryoState.fillPct}%` }}
          />
        </div>
      </aside>

      {/* 首屏：档案盒封面与银盐印相底片 */}
      <header className="w20261227-04-hero">
        <div className="w20261227-04-dossier-head">
          <div>
            <div className="w20261227-04-box-id">
              <span className="w20261227-04-box-code">DOSSIER ARCH-08</span>
              <span>{article.category}</span>
              <span>·</span>
              <span>{article.genre}</span>
            </div>
            <h1 className="w20261227-04-title">{article.title}</h1>
            <p className="w20261227-04-subtitle">{article.subtitle}</p>
          </div>

          <div className="w20261227-04-ledger">
            <div className="w20261227-04-ledger-row">
              <span className="w20261227-04-ledger-key">仿作脉络</span>
              <span>{article.inspiredAuthor}</span>
            </div>
            <div className="w20261227-04-ledger-row">
              <span className="w20261227-04-ledger-key">参照文本</span>
              <span>{article.inspiredWork}</span>
            </div>
            <div className="w20261227-04-ledger-row">
              <span className="w20261227-04-ledger-key">当前读数</span>
              <span className="tabular-nums">{cryoState.temp}</span>
            </div>
            <div className="w20261227-04-ledger-row">
              <span className="w20261227-04-ledger-key">辑录字数</span>
              <span className="tabular-nums">{article.wordCount} 字</span>
            </div>
          </div>
        </div>

        <figure className="w20261227-04-contact-sheet">
          <div className="w20261227-04-rebate" aria-hidden="true">
            <span>SILVER GELATIN · PLATE 08-C</span>
            <span>EXP 1/15S · 17:12</span>
          </div>
          <img
            src={imgSrc}
            alt={article.imageCaption || article.title}
            className="w20261227-04-hero-img"
            style={{ filter: silverFilter }}
          />
          {article.imageCaption && (
            <figcaption className="w20261227-04-caption">
              <span>{article.imageCaption}</span>
              <span className="tabular-nums">{cryoState.sub}</span>
            </figcaption>
          )}
        </figure>
      </header>

      {/* 四则不同材质媒介的档案卡片 */}
      <div className="w20261227-04-cabinet">
        {archives.map((entry) => {
          const isObsWindow = entry.index === 2;
          const isUnsealed = entry.index === 3;

          return (
            <Reveal
              key={entry.index}
              as="section"
              variant="w20261227-04-settle"
              className={`w20261227-04-artifact w20261227-04-arch-${entry.index}`}
            >
              {entry.heading && <h2 className="w20261227-04-section-title">{entry.heading}</h2>}
              {entry.inv && <p className="w20261227-04-inv">{entry.inv}</p>}

              {isObsWindow ? (
                <div className="w20261227-04-arch2-grid">
                  <figure className="w20261227-04-window-plate">
                    <div className="w20261227-04-window-crop">
                      <img
                        src={imgSrc}
                        alt="第三站台废弃值班室木框玻璃窗边缘对称的羽状冰晶"
                      />
                    </div>
                    <figcaption className="w20261227-04-window-cap">
                      观察窗内缘 · 羽状冰晶细部
                    </figcaption>
                  </figure>
                  <article className={`w20261227-04-prose book-prose ${sizeClass}`}>
                    {entry.paragraphs.map((text, pIdx) => (
                      <p key={pIdx}>{text}</p>
                    ))}
                  </article>
                </div>
              ) : (
                <article className={`w20261227-04-prose book-prose ${sizeClass}`}>
                  {entry.paragraphs.map((text, pIdx) => (
                    <p key={pIdx}>{text}</p>
                  ))}
                </article>
              )}

              {isUnsealed && (
                <div className="w20261227-04-breath-box">
                  <div className="w20261227-04-glass-pane" aria-live="polite">
                    <img src={imgSrc} alt="" className="w20261227-04-glass-bg" />
                    {breathPulse > 0 && (
                      <span
                        key={breathPulse}
                        className="w20261227-04-vapor"
                        aria-hidden="true"
                      />
                    )}
                    <span className="w20261227-04-glass-label">
                      {breathPulse > 0
                        ? `第 ${breathPulse} 道 37.0°C 哈气 · 数秒内散尽`
                        : '站台雾玻璃 · 17:48 · 未封存'}
                    </span>
                  </div>

                  <button
                    type="button"
                    className="w20261227-04-breath-btn"
                    aria-label="在站台雾玻璃上留下一道三十七度的短暂哈气"
                    onClick={() => setBreathPulse((n) => n + 1)}
                  >
                    在玻璃上哈一口气（37°C）
                  </button>
                </div>
              )}
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}

CryogenicArchiveWorld.editionMeta = {
  articleId: '20261227-04',
  editionBadge: '',
  editionTitle: '九点七皮开尔文：银盐低温档案盒',
  fullBleed: true,
  surfaceTone: 'dark',
};

export default CryogenicArchiveWorld;
