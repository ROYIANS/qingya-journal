import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';

function PrismaticEmeraldTweedWorld({
  article,
  fontSize,
}: ExperimentalEditionProps) {
  const sizeClass =
    fontSize === 'sm'
      ? 'reader-sm'
      : fontSize === 'lg'
        ? 'reader-lg'
        : 'reader-md';

  const firstHalf = article.blocks.slice(0, 3);
  const secondHalf = article.blocks.slice(3);

  return (
    <div className="sw-w2903">
      {/* 100vw Opulent Archival Hero */}
      <header className="sw2903-hero">
        <div className="sw2903-specimen-bar">
          <span>SPECIMEN NO. 20261229-03</span>
          <span className="sw2903-divider" aria-hidden="true">◆</span>
          <span>LEPIDOPTERA OF MEMORY & TIME</span>
          <span className="sw2903-divider" aria-hidden="true">◆</span>
          <span>HARRIS TWEED 1994</span>
        </div>

        <div className="sw2903-hero-layout">
          <div className="sw2903-hero-content">
            <div className="sw2903-kicker">
              VLADIMIR NABOKOV INSPIRED · 丙午冬月廿一
            </div>
            <h1 className="sw2903-title">{article.title}</h1>
            <p className="sw2903-sub">{article.subtitle}</p>
            <div className="sw2903-gold-rule" aria-hidden="true" />
            <p className="sw2903-lead">{article.excerpt}</p>
            <div className="sw2903-meta">
              <span>仿 {article.inspiredAuthor}</span>
              <span>·</span>
              <span>{article.inspiredWork}</span>
              <span>·</span>
              <span className="tabular-nums">{article.wordCount} 字</span>
            </div>
          </div>

          <figure className="sw2903-stage">
            <div className="sw2903-glass-frame">
              <img
                src={resolveAssetPath(article.image)}
                alt={article.imageCaption || article.title}
              />
            </div>
            {article.imageCaption && (
              <figcaption className="sw2903-caption">
                {article.imageCaption}
              </figcaption>
            )}
          </figure>
        </div>
      </header>

      {/* Part 1: Woven Wool & 1994 Aluminum Coin */}
      <section className="sw2903-velvet-sheet">
        <article className={`sw2903-prose book-prose ${sizeClass}`}>
          {firstHalf.map((b, i) => (
            <p
              key={`p1-${i}`}
              className={i === 0 ? 'sw2903-dropcap' : undefined}
            >
              {b.text}
            </p>
          ))}
        </article>
      </section>

      {/* Center Specimen Cabinet: The Prism of Consciousness */}
      <section className="sw2903-cabinet" aria-label="记忆棱镜与时间标本">
        <div className="sw2903-cabinet-card">
          <div className="sw2903-corner-mark" aria-hidden="true">✦</div>
          <blockquote>
            真实的记忆从来不是平铺直叙的代码，它是一块嵌在琥珀深处的古昆虫化石，其所有的触角、足节和复眼表面的六角形晶格，都被永久地凝固在那个特定的折射角度上。
          </blockquote>
          <div className="sw2903-cabinet-cite">
            —— 栎木地板第四根接缝 · 黄昏三点四十五分的四十二度斜射光斑
          </div>
        </div>
      </section>

      {/* Part 2: Material Resistance to Oblivion */}
      <section className="sw2903-velvet-sheet">
        <article className={`sw2903-prose book-prose ${sizeClass}`}>
          {secondHalf.map((b, i) => (
            <p key={`p2-${i}`}>{b.text}</p>
          ))}
        </article>
      </section>
    </div>
  );
}

PrismaticEmeraldTweedWorld.editionMeta = {
  articleId: '20261229-03',
  editionBadge: '',
  editionTitle: '深祖母绿棱镜与旧呢绒光斑',
  fullBleed: true,
  surfaceTone: 'dark' as const,
};

export default PrismaticEmeraldTweedWorld;
