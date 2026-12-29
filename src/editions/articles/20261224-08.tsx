import type { CSSProperties } from 'react';
import {
  Reveal,
  readerSizeClass,
  usePointer,
  useReducedMotion,
  useSpanProgress,
} from '../kit';
import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';
import './20261224-08.css';

// Dialogue & pause mapping matching the exact 23 blocks of issue-004 article 08
const CHEN_LINES = new Set([3, 5, 8, 10, 13, 15, 19, 21]);
const ZHOU_LINES = new Set([4, 6, 9, 12, 14, 18, 20]);
const PAUSE_BLOCKS: Record<number, string> = {
  11: '窗外 · 蒙着白雾的玻璃与残雪',
  16: '店内 · 冰柜压缩机均匀的低鸣',
};

function formatStoreClock(progress: number): { time: string; scene: string } {
  // Smooth progression anchored to the story:
  // 0.00 -> 22:54 (leaving Tower B), 0.10 -> 23:00 (inside store),
  // 0.78 -> 23:35 (Zhou Lan's phone buzzes), 1.00 -> 23:59 (midnight cold street)
  const p = Math.min(1, Math.max(0, progress));
  let totalMinutes: number;
  if (p < 0.1) {
    totalMinutes = 22 * 60 + 54 + (p / 0.1) * 6;
  } else if (p < 0.78) {
    totalMinutes = 23 * 60 + ((p - 0.1) / 0.68) * 35;
  } else {
    totalMinutes = 23 * 60 + 35 + ((p - 0.78) / 0.22) * 24;
  }
  const clamped = Math.min(23 * 60 + 59, Math.max(22 * 60 + 54, Math.floor(totalMinutes)));
  const hh = String(Math.floor(clamped / 60)).padStart(2, '0');
  const mm = String(clamped % 60).padStart(2, '0');

  let scene = '写字楼外 · 寒风';
  if (clamped >= 23 * 60 + 42) {
    scene = '空荡街头 · 各自折返';
  } else if (clamped >= 23 * 60 + 35) {
    scene = '感应门叮咚 · 末班地铁';
  } else if (clamped >= 23 * 60 + 22) {
    scene = '冰柜低鸣 · 薄荷糖';
  } else if (clamped >= 23 * 60 + 10) {
    scene = '临窗窄木台 · 关东煮热汤';
  } else if (clamped >= 23 * 60) {
    scene = '二十四小时便利店 · 荧光灯';
  }

  return { time: `${hh}:${mm}`, scene };
}

function ConvenienceStoreWorld({ article, fontSize }: ExperimentalEditionProps) {
  const reducedMotion = useReducedMotion();
  const [rootRef, spanProgress] = useSpanProgress<HTMLDivElement>();
  const [frostRef, frostPointer] = usePointer<HTMLDivElement>();

  const clock = formatStoreClock(spanProgress);

  const preludeBlock = article.blocks[0];
  const interiorBlocks = article.blocks.slice(1, article.blocks.length - 1);
  const epilogueBlock = article.blocks[article.blocks.length - 1];

  const frostStyle = {
    '--mist-x': reducedMotion ? '50%' : `${(frostPointer.x * 100).toFixed(1)}%`,
    '--mist-y': reducedMotion ? '50%' : `${(frostPointer.y * 100).toFixed(1)}%`,
  } as CSSProperties;

  return (
    <div ref={rootRef} className="w20261224-08">
      {/* Storefront Fascia & Plate-Glass Window Hero */}
      <header className="w08-hero">
        <div className="w08-fascia">
          <div className="w08-stripes" aria-hidden="true">
            <span className="w08-stripe-g" />
            <span className="w08-stripe-a" />
            <span className="w08-stripe-r" />
          </div>

          <div className="w08-hero-grid">
            <div className="w08-hero-copy">
              <div>
                <div className="w08-sign-row">
                  <span className="w08-open-tag">
                    <span className="w08-open-dot" aria-hidden="true" />
                    24H CONVENIENCE · {article.issueNumber}
                  </span>
                  <span className="w08-hero-clock" aria-label={`当前便利店时钟 ${clock.time}`}>
                    {clock.time}
                  </span>
                </div>

                <h1 className="w08-title">{article.title}</h1>
                <p className="w08-subtitle">{article.subtitle}</p>
              </div>

              <div className="w08-byline">
                <span>仿 {article.inspiredAuthor} · {article.inspiredWork}</span>
                <span>{article.genre}</span>
                <span className="tabular-nums">{article.wordCount} 字</span>
              </div>
            </div>

            <figure className="w08-hero-window">
              <div className="w08-glass-frame">
                <img
                  src={resolveAssetPath(article.image)}
                  alt={article.imageCaption || article.title}
                  className="w08-glass-img"
                />
                <div className="w08-glass-frost" aria-hidden="true" />
              </div>
              <figcaption className="w08-glass-caption">
                <span>{article.imageCaption}</span>
                <span className="tabular-nums">23:00 — 23:59</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </header>

      {/* Zone 1: Freezing Night Prelude outside Office Tower B */}
      {preludeBlock && (
        <section className="w08-street-prelude" aria-label="写字楼外序幕">
          <div className="w08-street-tag" aria-hidden="true">
            <span>22:54 · 写字楼 B 座外</span>
            <span className="w08-street-rule" />
          </div>
          <div className={`w08-night-prose book-prose ${readerSizeClass(fontSize)}`}>
            <p>{preludeBlock.text}</p>
          </div>
        </section>
      )}

      {/* Zone 2: Inside the 24-Hour Cold-Fluorescent Box */}
      <section className="w08-store-shell" aria-label="便利店临窗吧台对话">
        <div className="w08-store-box">
          <div className="w08-tube-bar" role="status" aria-live="off">
            <div className="w08-tube-strip" aria-hidden="true" />
            <div className="w08-tube-left">
              <span className="w08-tube-lamp" aria-hidden="true" />
              <span>荧光冷光 · 24H</span>
            </div>
            <div className="w08-wall-clock">
              <span className="w08-clock-scene">{clock.scene}</span>
              <span className="w08-clock-digits">{clock.time}</span>
            </div>
          </div>

          <article className="w08-counter-body">
            <div className="w08-chime" aria-hidden="true">
              <span className="w08-chime-line" />
              <span>感应门 · 叮咚</span>
              <span className="w08-chime-line" />
            </div>

            <div className={`w08-store-prose book-prose ${readerSizeClass(fontSize)}`}>
              {interiorBlocks.map((block, offset) => {
                const realIdx = offset + 1;
                const isChen = CHEN_LINES.has(realIdx);
                const isZhou = ZHOU_LINES.has(realIdx);
                const pauseLabel = PAUSE_BLOCKS[realIdx];

                if (pauseLabel) {
                  return (
                    <Reveal key={`b-${realIdx}`} variant="w08-cue" threshold={0.05}>
                      <div className="w08-block w08-pause-block">
                        <span className="w08-pause-label">{pauseLabel}</span>
                        <p>{block.text}</p>
                      </div>
                    </Reveal>
                  );
                }

                if (isChen) {
                  return (
                    <Reveal key={`b-${realIdx}`} variant="w08-cue" threshold={0.05}>
                      <div className="w08-block w08-stool-chen">
                        <span className="w08-speaker-tag">左座 · 陈默</span>
                        <p>{block.text}</p>
                      </div>
                    </Reveal>
                  );
                }

                if (isZhou) {
                  return (
                    <Reveal key={`b-${realIdx}`} variant="w08-cue" threshold={0.05}>
                      <div className="w08-block w08-stool-zhou">
                        <span className="w08-speaker-tag">右座 · 周岚</span>
                        <p>{block.text}</p>
                      </div>
                    </Reveal>
                  );
                }

                return (
                  <Reveal key={`b-${realIdx}`} variant="w08-cue" threshold={0.05}>
                    <div className="w08-block">
                      <p>{block.text}</p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </article>
        </div>
      </section>

      {/* Threshold: Frosted Glass Door Looking Out */}
      <div className="w08-frost-door">
        <div ref={frostRef} className="w08-frost-pane" style={frostStyle}>
          <span>玻璃门 · 叮咚 · 起雾的橱窗</span>
          <span className="tabular-nums">墙上时钟 {clock.time}</span>
        </div>
      </div>

      {/* Zone 3: Back Out onto the Frozen Empty Street */}
      {epilogueBlock && (
        <section className="w08-epilogue" aria-label="告别与寒夜街道">
          <div className="w08-street-tag" aria-hidden="true">
            <span>23:35 → 23:59 · 街角夜色</span>
            <span className="w08-street-rule" />
          </div>
          <Reveal variant="w08-cue" threshold={0.05}>
            <div className={`w08-night-prose book-prose ${readerSizeClass(fontSize)}`}>
              <p>{epilogueBlock.text}</p>
            </div>
          </Reveal>
          <div className="w08-end-readout">
            <span>仿 {article.inspiredAuthor} · {article.inspiredWork}</span>
            <span className="tabular-nums">24H 灯光在身后 · {clock.time}</span>
          </div>
        </section>
      )}
    </div>
  );
}

ConvenienceStoreWorld.editionMeta = {
  articleId: '20261224-08',
  editionBadge: '',
  editionTitle: '寒夜二十四小时便利店荧光灯箱版',
  fullBleed: true,
  surfaceTone: 'dark',
};

export default ConvenienceStoreWorld;
