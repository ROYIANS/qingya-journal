import { useMemo } from 'react';
import { Reveal, readerSizeClass, useMounted, useSpanProgress } from '../kit';
import type { ExperimentalEditionProps } from '../types';
import { resolveAssetPath } from '../../utils/text';
import './20261230-05.css';

interface PoemEntry {
  title: string;
  lines: string;
}

function RilkeCelestialStelaWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass = readerSizeClass(fontSize);
  const mounted = useMounted();
  const [rootRef, scrollProgress] = useSpanProgress<HTMLDivElement>();

  const poems = useMemo(() => {
    const list: PoemEntry[] = [];
    let currentTitle = '';
    for (const b of article.blocks) {
      if (b.type === 'section') {
        currentTitle = b.text;
      } else if (b.type === 'poem') {
        list.push({
          title: currentTitle || '诗章',
          lines: b.text,
        });
      }
    }
    return list;
  }, [article.blocks]);

  return (
    <div className="w20261230-05" ref={rootRef} data-kit-ready={mounted ? 'true' : undefined}>
      {/* HERO: Abyssal Sky & Ancient Marble Monoliths */}
      <header className="w20261230-05-hero">
        <div className="w20261230-05-hero-grid">
          <figure className="w20261230-05-hero-media">
            <div className="w20261230-05-media-frame">
              <img
                src={resolveAssetPath(article.image)}
                alt={article.imageCaption || article.title}
                className="w20261230-05-hero-img"
              />
            </div>
            {article.imageCaption && (
              <figcaption className="w20261230-05-media-caption">
                {article.imageCaption}
              </figcaption>
            )}
          </figure>

          <div className="w20261230-05-hero-copy">
            <div className="w20261230-05-tag-row">
              <span className="w20261230-05-star-badge">CELESTIAL · 00:00</span>
              <span>{article.category}</span>
              <span>·</span>
              <span>{article.genre}</span>
            </div>

            <h1 className="w20261230-05-title">{article.title}</h1>
            <p className="w20261230-05-subtitle">{article.subtitle}</p>

            <div className="w20261230-05-excerpt-box">
              <p>{article.excerpt}</p>
            </div>

            <div className="w20261230-05-byline">
              <span>仿 {article.inspiredAuthor}</span>
              <span className="w20261230-05-dot" aria-hidden="true" />
              <span>{article.inspiredWork}</span>
              <span className="w20261230-05-dot" aria-hidden="true" />
              <span className="tabular-nums">{article.wordCount} 字</span>
            </div>
          </div>
        </div>

        {/* Orbit Bar */}
        <div className="w20261230-05-orbit-bar" aria-hidden="true">
          <span>天鹅座越过子午线 · 极地石碑 · 形而上赋格</span>
          <span className="tabular-nums">
            {Math.round(scrollProgress * 100)}% 凝视
          </span>
        </div>
      </header>

      {/* POETRY STELAS */}
      <main className="w20261230-05-body">
        {poems.map((poem, idx) => (
          <Reveal
            as="section"
            key={`stela-${idx}`}
            className="w20261230-05-stela"
            variant="w20261230-05-reveal"
            threshold={0.05}
          >
            <div className="w20261230-05-stela-header">
              <h2 className="w20261230-05-stela-title">{poem.title}</h2>
              <span className="w20261230-05-stela-num">CANTUS 0{idx + 1}</span>
            </div>
            <div className={`w20261230-05-stela-poem book-prose ${sizeClass}`}>
              {poem.lines}
            </div>
          </Reveal>
        ))}

        <footer className="w20261230-05-colophon">
          <p>
            二零二六年岁末倒数第二天 · 青芽第十一期 · 仿赖内·马利亚·里尔克《时刻之书》冥思组诗
          </p>
          <p>
            在岁末的严寒与星辰交汇处，唯有物之重力与大地之沉默不可摧毁。
          </p>
        </footer>
      </main>
    </div>
  );
}

RilkeCelestialStelaWorld.editionMeta = {
  articleId: '20261230-05',
  editionBadge: '',
  editionTitle: '严寒与星辰转折处',
  fullBleed: true,
  surfaceTone: 'dark' as const,
};

export default RilkeCelestialStelaWorld;
