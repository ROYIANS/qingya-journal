import { useCallback, useState } from 'react';
import {
  Reveal,
  readerSizeClass,
  useActiveStep,
  useReducedMotion,
  useSpanProgress,
} from '../kit';
import type { ExperimentalEditionProps } from '../types';
import { resolveAssetPath } from '../../utils/text';
import './20261231-04.css';

interface DoorEntry {
  object: string;
  inscription: string;
}

const DOOR_INSCRIPTIONS: DoorEntry[] = [
  { object: '母牛额头', inscription: '这是母牛，清晨六点必须挤奶，与咖啡混饮' },
  { object: '母鸡翅膀', inscription: '这是母鸡，生硬壳蛋，煎熟吃，不可放飞' },
  { object: '木棉大树', inscription: '这是大树，扎根在土里，供鸟雀与灵魂纳凉' },
  { object: '栗木正门', inscription: '乌尔苏拉，我的妻子，脾气暴躁心肠如白糖' },
  { object: '羊皮纸卷', inscription: '时间并无新旧，凡发生者皆为不朽' },
];

function MarquezMacondoWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass = readerSizeClass(fontSize);
  const reduced = useReducedMotion();
  const [rootRef, progress] = useSpanProgress<HTMLDivElement>();
  const [bodyRef, activeStep] = useActiveStep<HTMLDivElement>();

  const [iceTouchCount, setIceTouchCount] = useState(0);

  const touchIce = useCallback(() => {
    setIceTouchCount((prev) => prev + 1);
  }, []);

  const totalEntries = DOOR_INSCRIPTIONS.length;
  const currentInscIdx = Math.min(totalEntries - 1, Math.max(0, activeStep % totalEntries));
  const currentInsc = DOOR_INSCRIPTIONS[currentInscIdx];

  // Dynamic ice opacity and glow based on touch and scroll
  const iceGlowOpacity = reduced ? 0.7 : Math.min(1, 0.45 + (iceTouchCount % 5) * 0.12 + progress * 0.3);

  return (
    <div className="w20261231-04" ref={rootRef}>
      {/* HERO SECTION */}
      <header className="w20261231-04-hero">
        <div className="w20261231-04-hero-inner">
          <div className="w20261231-04-hero-text">
            <div className="w20261231-04-folio">
              <span className="w20261231-04-chop">马孔多 · 除夕</span>
              <span>骤雨午夜 · 不化坚冰</span>
              <span>{article.genre}</span>
            </div>

            <h1 className="w20261231-04-title">{article.title}</h1>
            <p className="w20261231-04-subtitle">{article.subtitle}</p>

            <blockquote className="w20261231-04-lead">{article.excerpt}</blockquote>

            <div className="w20261231-04-meta">
              <span>仿 {article.inspiredAuthor}</span>
              <span>{article.inspiredWork}</span>
              <span className="tabular-nums">{article.wordCount} 字</span>
            </div>
          </div>

          <figure className="w20261231-04-veranda-frame">
            <img
              src={resolveAssetPath(article.image)}
              alt={article.imageCaption || article.title}
              className="w20261231-04-veranda-img"
              width={1344}
              height={756}
              loading="eager"
            />
            <figcaption className="w20261231-04-veranda-caption">
              <span>{article.imageCaption}</span>
              <span className="tabular-nums">马孔多千年月色</span>
            </figcaption>
          </figure>
        </div>
      </header>

      {/* RED LACQUER TICKER BAR */}
      <aside className="w20261231-04-ticker-bar" aria-label="门板朱砂红漆防遗忘标尺">
        <div className="w20261231-04-ticker-inner">
          <div className="w20261231-04-door-status">
            <span>门板抢救条目：</span>
            <span className="w20261231-04-door-quote">
              [{currentInsc.object}] {currentInsc.inscription}
            </span>
          </div>

          <button
            type="button"
            className="w20261231-04-ice-touch-btn"
            onClick={touchIce}
            aria-label="触摸不融化的马孔多千年坚冰"
          >
            <span>触摸千年神迹冰块</span>
            <span className="tabular-nums">（感应寒气 {iceTouchCount} 次）</span>
          </button>
        </div>
      </aside>

      {/* BODY: PERENNIAL ICE ASIDE & PROSE */}
      <section className="w20261231-04-body">
        <aside className="w20261231-04-ice-aside" aria-label="吉普赛人永冻坚冰装置">
          <div className="w20261231-04-ice-sticky">
            <div className="w20261231-04-ice-card">
              <div className="w20261231-04-card-head">
                <span>梅尔基亚德斯海冰</span>
                <span className="tabular-nums">极冷不灭</span>
              </div>

              {/* Glowing Ice SVG */}
              <svg viewBox="0 0 160 140" className="w20261231-04-ice-svg" aria-hidden="true">
                <defs>
                  <linearGradient id="iceGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#a4e5f0" stopOpacity={iceGlowOpacity} />
                    <stop offset="50%" stopColor="#6bc8d8" stopOpacity={iceGlowOpacity * 0.8} />
                    <stop offset="100%" stopColor="#2c7080" stopOpacity={iceGlowOpacity * 0.6} />
                  </linearGradient>
                </defs>
                {/* Isometric Ice Cube */}
                <polygon points="80,20 135,50 80,80 25,50" fill="url(#iceGrad)" stroke="#a4e5f0" strokeWidth="1.5" />
                <polygon points="25,50 80,80 80,125 25,95" fill="#3b7d8d" stroke="#6bc8d8" strokeWidth="1.2" opacity={iceGlowOpacity} />
                <polygon points="80,80 135,50 135,95 80,125" fill="#205967" stroke="#6bc8d8" strokeWidth="1.2" opacity={iceGlowOpacity} />
                {/* Inner crystalline fractures */}
                <line x1="80" y1="40" x2="105" y2="65" stroke="#fff" strokeWidth="1" strokeDasharray="2 3" opacity={iceGlowOpacity} />
                <line x1="50" y1="65" x2="80" y2="95" stroke="#fff" strokeWidth="1" strokeDasharray="3 3" opacity={iceGlowOpacity} />
              </svg>

              <ul className="w20261231-04-inscriptions-list">
                {DOOR_INSCRIPTIONS.map((entry, idx) => (
                  <li
                    key={entry.object}
                    className={`w20261231-04-insc-item ${idx === currentInscIdx ? 'is-active' : ''}`}
                  >
                    <strong>{entry.object}：</strong>
                    <span>{entry.inscription}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </aside>

        <article className={`w20261231-04-prose book-prose ${sizeClass}`} ref={bodyRef}>
          {article.blocks.map((block, idx) => (
            <div
              key={`mqz-${idx}`}
              data-step={idx}
              className={`w20261231-04-block ${activeStep === idx ? 'is-focus' : ''}`}
            >
              <Reveal as="p" variant="w20261231-04-rise" threshold={0.03}>
                {block.text}
              </Reveal>
            </div>
          ))}
        </article>
      </section>

      {/* CLOSING MACONDO STAMP */}
      <footer className="w20261231-04-macondo-close" aria-label="马孔多除夕结语">
        <div className="w20261231-04-close-box">
          <div className="w20261231-04-close-label">· MACONDO COLOPHON ·</div>
          <p className="w20261231-04-close-text">
            只要还有人愿意在严寒与遗忘的悬崖边，拼死写下爱人的名字，马孔多便永远不会沉没。
          </p>
        </div>
      </footer>
    </div>
  );
}

MarquezMacondoWorld.editionMeta = {
  articleId: '20261231-04',
  editionBadge: '',
  editionTitle: '马孔多除夕骤雨与永冻坚冰长卷版',
  fullBleed: true,
  surfaceTone: 'dark' as const,
};

export default MarquezMacondoWorld;
