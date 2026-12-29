import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';

function AmberWoodgrainForgeWorld({
  article,
  fontSize,
}: ExperimentalEditionProps) {
  const sizeClass =
    fontSize === 'sm'
      ? 'reader-sm'
      : fontSize === 'lg'
        ? 'reader-lg'
        : 'reader-md';

  const firstHalf = article.blocks.slice(0, 4);
  const secondHalf = article.blocks.slice(4);

  return (
    <div className="sw-w2901">
      {/* 100vw Split Banner Hero */}
      <header className="sw2901-hero">
        <figure className="sw2901-stage">
          <div className="sw2901-frame">
            <img
              src={resolveAssetPath(article.image)}
              alt={article.imageCaption || article.title}
            />
          </div>
          {article.imageCaption && (
            <figcaption className="sw2901-caption">
              {article.imageCaption}
            </figcaption>
          )}
        </figure>

        <div className="sw2901-hero-copy">
          <div className="sw2901-kicker">
            NO. 010 · TUESDAY · DECEMBER 29, 2026 · 一九第八天
          </div>
          <h1 className="sw2901-title">{article.title}</h1>
          <p className="sw2901-sub">{article.subtitle}</p>
          <div className="sw2901-amber-rule" aria-hidden="true" />
          <p className="sw2901-lead">{article.excerpt}</p>
          <div className="sw2901-meta">
            <span>仿 {article.inspiredAuthor}</span>
            <span>·</span>
            <span>{article.inspiredWork}</span>
            <span>·</span>
            <span className="tabular-nums">{article.wordCount} 字</span>
          </div>
        </div>
      </header>

      {/* Part 1: Woodcraft Workbench Spread */}
      <section className="sw2901-prose-sheet">
        <article className={`sw2901-prose book-prose ${sizeClass}`}>
          {firstHalf.map((b, i) => (
            <p
              key={`p1-${i}`}
              className={i === 0 ? 'sw2901-dropcap' : undefined}
            >
              {b.text}
            </p>
          ))}
        </article>
      </section>

      {/* Center Monument: The Craft Philosophy */}
      <section className="sw2901-monument" aria-label="卷中匠人世情">
        <div className="sw2901-monument-inner">
          <div className="sw2901-vertical-calligraphy" aria-hidden="true">
            <span>人能哄得了人</span>
            <span>哄不了铁</span>
            <span>更哄不了木头</span>
          </div>
          <blockquote>
            手艺这碗饭，偏偏是靠耗出来的。一张宣纸是六百遍捶打出来的，一把裁刀是三千锤敲出来的，你偷了一锤，刀刃切到硬纸上就要打滑。人能哄得了人，哄不了铁，更哄不了木头。
          </blockquote>
          <cite>琉璃厂东街 · 榆木条案与淬火裁刀 · 丙午冬月廿一</cite>
        </div>
      </section>

      {/* Part 2: Evening Coal Stove & Closing Wine */}
      <section className="sw2901-prose-sheet">
        <article className={`sw2901-prose book-prose ${sizeClass}`}>
          {secondHalf.map((b, i) => (
            <p key={`p2-${i}`}>{b.text}</p>
          ))}
        </article>
      </section>
    </div>
  );
}

AmberWoodgrainForgeWorld.editionMeta = {
  articleId: '20261229-01',
  editionBadge: '',
  editionTitle: '琥珀老木与生铁工坊宇宙',
  fullBleed: true,
  surfaceTone: 'dark' as const,
};

export default AmberWoodgrainForgeWorld;
