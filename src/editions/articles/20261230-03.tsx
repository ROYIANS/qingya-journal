import { Reveal, readerSizeClass, useMounted, useSpanProgress } from '../kit';
import type { ExperimentalEditionProps } from '../types';
import { resolveAssetPath } from '../../utils/text';
import './20261230-03.css';

function WoolfTransitWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass = readerSizeClass(fontSize);
  const mounted = useMounted();
  const [rootRef, scrollProgress] = useSpanProgress<HTMLDivElement>();

  return (
    <div className="w20261230-03" ref={rootRef} data-kit-ready={mounted ? 'true' : undefined}>
      {/* HERO: Vaulted Transit Concourse & Great Clock */}
      <header className="w20261230-03-hero">
        <div className="w20261230-03-hero-grid">
          <figure className="w20261230-03-hero-media">
            <div className="w20261230-03-media-frame">
              <img
                src={resolveAssetPath(article.image)}
                alt={article.imageCaption || article.title}
                className="w20261230-03-hero-img"
              />
            </div>
            {article.imageCaption && (
              <figcaption className="w20261230-03-media-caption">
                {article.imageCaption}
              </figcaption>
            )}
          </figure>

          <div className="w20261230-03-hero-copy">
            <div className="w20261230-03-tag-row">
              <span className="w20261230-03-clock-badge">17:40 · RUSH HOUR</span>
              <span>{article.category}</span>
              <span>·</span>
              <span>{article.genre}</span>
            </div>

            <h1 className="w20261230-03-title">{article.title}</h1>
            <p className="w20261230-03-subtitle">{article.subtitle}</p>

            <div className="w20261230-03-excerpt-box">
              <p>{article.excerpt}</p>
            </div>

            <div className="w20261230-03-byline">
              <span>仿 {article.inspiredAuthor}</span>
              <span className="w20261230-03-dot" aria-hidden="true" />
              <span>{article.inspiredWork}</span>
              <span className="w20261230-03-dot" aria-hidden="true" />
              <span className="tabular-nums">{article.wordCount} 字</span>
            </div>
          </div>
        </div>

        {/* Dynamic Station Ambient Line */}
        <div className="w20261230-03-clock-bar" aria-hidden="true">
          <span>拱顶金钟 · 大衣摩擦之声 · 流体感知</span>
          <span className="tabular-nums">
            {Math.round(scrollProgress * 100)}% 漫游进度
          </span>
        </div>
      </header>

      {/* PROSE ESSAY BODY */}
      <main className="w20261230-03-body">
        <article className={`w20261230-03-article-prose book-prose ${sizeClass}`}>
          {article.blocks.map((block, idx) => (
            <Reveal
              as="p"
              key={`woolf-${idx}`}
              variant="w20261230-03-reveal"
              threshold={0.05}
            >
              {block.text}
            </Reveal>
          ))}
        </article>

        <footer className="w20261230-03-colophon">
          <p>
            二零二六年岁末倒数第二天 · 青芽第十一期 · 仿弗吉尼亚·伍尔夫《达洛维夫人》流体意识流
          </p>
          <p>
            在拥挤的地下枢纽里，每个人都携带着一整个翻腾的宇宙跨越新旧交替之门。
          </p>
        </footer>
      </main>
    </div>
  );
}

WoolfTransitWorld.editionMeta = {
  articleId: '20261230-03',
  editionBadge: '',
  editionTitle: '五点四十分换乘站',
  fullBleed: true,
  surfaceTone: 'dark' as const,
};

export default WoolfTransitWorld;
