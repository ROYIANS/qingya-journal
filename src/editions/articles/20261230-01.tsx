import { Reveal, readerSizeClass, useMounted, useSpanProgress } from '../kit';
import type { ExperimentalEditionProps } from '../types';
import { resolveAssetPath } from '../../utils/text';
import './20261230-01.css';

function MuXinSilverSpoonWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass = readerSizeClass(fontSize);
  const mounted = useMounted();
  const [rootRef, scrollProgress] = useSpanProgress<HTMLDivElement>();

  return (
    <div className="w20261230-01" ref={rootRef} data-kit-ready={mounted ? 'true' : undefined}>
      {/* HERO: Morning Light & Celadon Basin */}
      <header className="w20261230-01-hero">
        <div className="w20261230-01-hero-grid">
          <figure className="w20261230-01-hero-media">
            <div className="w20261230-01-media-frame">
              <img
                src={resolveAssetPath(article.image)}
                alt={article.imageCaption || article.title}
                className="w20261230-01-hero-img"
              />
            </div>
            {article.imageCaption && (
              <figcaption className="w20261230-01-media-caption">
                {article.imageCaption}
              </figcaption>
            )}
          </figure>

          <div className="w20261230-01-hero-copy">
            <div className="w20261230-01-tag-row">
              <span className="w20261230-01-seal">冬月廿二</span>
              <span>{article.category}</span>
              <span>·</span>
              <span>{article.genre}</span>
            </div>

            <h1 className="w20261230-01-title">{article.title}</h1>
            <p className="w20261230-01-subtitle">{article.subtitle}</p>

            <div className="w20261230-01-excerpt-box">
              <p>{article.excerpt}</p>
            </div>

            <div className="w20261230-01-byline">
              <span>仿 {article.inspiredAuthor}</span>
              <span className="w20261230-01-dot" aria-hidden="true" />
              <span>{article.inspiredWork}</span>
              <span className="w20261230-01-dot" aria-hidden="true" />
              <span className="tabular-nums">{article.wordCount} 字</span>
            </div>
          </div>
        </div>

        {/* Ambient Subtle Wave Bar */}
        <div className="w20261230-01-water-bar" aria-hidden="true">
          <span>水流沉缓 · 银质自持</span>
          <svg className="w20261230-01-ripple-svg" viewBox="0 0 140 20">
            <path
              d="M0 10 Q 35 2, 70 10 T 140 10"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
            />
          </svg>
          <span className="tabular-nums">
            {Math.round(scrollProgress * 100)}% 浸润
          </span>
        </div>
      </header>

      {/* PROSE ESSAY BODY */}
      <main className="w20261230-01-body">
        <article className={`w20261230-01-article-prose book-prose ${sizeClass}`}>
          {article.blocks.map((block, idx) => (
            <Reveal
              as="p"
              key={`block-${idx}`}
              variant="w20261230-01-reveal"
              threshold={0.05}
            >
              {block.text}
            </Reveal>
          ))}
        </article>

        <footer className="w20261230-01-colophon">
          <div className="w20261230-01-colophon-seal">匙</div>
          <p>
            二零二六年岁末倒数第二天 · 青芽第十一期 · 仿木心《哥伦比亚的倒影》散文调式
          </p>
        </footer>
      </main>
    </div>
  );
}

MuXinSilverSpoonWorld.editionMeta = {
  articleId: '20261230-01',
  editionBadge: '',
  editionTitle: '冷水洗旧银匙',
  fullBleed: true,
  surfaceTone: 'light' as const,
};

export default MuXinSilverSpoonWorld;
