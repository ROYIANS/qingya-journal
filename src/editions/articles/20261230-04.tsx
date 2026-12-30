import { Reveal, readerSizeClass, useMounted, useSpanProgress } from '../kit';
import type { ExperimentalEditionProps } from '../types';
import { resolveAssetPath } from '../../utils/text';
import './20261230-04.css';

function LuXunStudyLampWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass = readerSizeClass(fontSize);
  const mounted = useMounted();
  const [rootRef, scrollProgress] = useSpanProgress<HTMLDivElement>();

  return (
    <div className="w20261230-04" ref={rootRef} data-kit-ready={mounted ? 'true' : undefined}>
      {/* HERO: Woodcut Paraffin Lamp & Paper Windows */}
      <header className="w20261230-04-hero">
        <div className="w20261230-04-hero-grid">
          <figure className="w20261230-04-hero-media">
            <div className="w20261230-04-media-frame">
              <img
                src={resolveAssetPath(article.image)}
                alt={article.imageCaption || article.title}
                className="w20261230-04-hero-img"
              />
            </div>
            {article.imageCaption && (
              <figcaption className="w20261230-04-media-caption">
                {article.imageCaption}
              </figcaption>
            )}
          </figure>

          <div className="w20261230-04-hero-copy">
            <div className="w20261230-04-tag-row">
              <span className="w20261230-04-vermilion-chop">野草遗篇</span>
              <span>{article.category}</span>
              <span>·</span>
              <span>{article.genre}</span>
            </div>

            <h1 className="w20261230-04-title">{article.title}</h1>
            <p className="w20261230-04-subtitle">{article.subtitle}</p>

            <div className="w20261230-04-excerpt-box">
              <p>{article.excerpt}</p>
            </div>

            <div className="w20261230-04-byline">
              <span>仿 {article.inspiredAuthor}</span>
              <span className="w20261230-04-dot" aria-hidden="true" />
              <span>{article.inspiredWork}</span>
              <span className="w20261230-04-dot" aria-hidden="true" />
              <span className="tabular-nums">{article.wordCount} 字</span>
            </div>
          </div>
        </div>

        {/* Woodcut Bar */}
        <div className="w20261230-04-woodcut-bar" aria-hidden="true">
          <span>窗纸风吼 · 铁骨寒灯 · 绝不粉饰</span>
          <span className="tabular-nums">
            {Math.round(scrollProgress * 100)}% 剖析
          </span>
        </div>
      </header>

      {/* PROSE ESSAY BODY */}
      <main className="w20261230-04-body">
        <article className={`w20261230-04-article-prose book-prose ${sizeClass}`}>
          {article.blocks.map((block, idx) => (
            <Reveal
              as="p"
              key={`luxun-${idx}`}
              variant="w20261230-04-reveal"
              threshold={0.05}
            >
              {block.text}
            </Reveal>
          ))}
        </article>

        <footer className="w20261230-04-colophon">
          <div className="w20261230-04-colophon-chop">迅</div>
          <p>
            二零二六年岁末倒数第二天 · 青芽第十一期 · 仿鲁迅《野草》《热风》峭拔笔锋
          </p>
          <p>
            正视凛冽之冬土，胜过沉湎于云端算力之虚幻狂欢。
          </p>
        </footer>
      </main>
    </div>
  );
}

LuXunStudyLampWorld.editionMeta = {
  articleId: '20261230-04',
  editionBadge: '',
  editionTitle: '岁暮除旧论',
  fullBleed: true,
  surfaceTone: 'light' as const,
};

export default LuXunStudyLampWorld;
