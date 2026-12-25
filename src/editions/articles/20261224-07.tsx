import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';

function ChristmasEveScheduleWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass =
    fontSize === 'sm' ? 'reader-sm' : fontSize === 'lg' ? 'reader-lg' : 'reader-md';

  return (
    <div className="sw-w2407">
      <header className="sw2407-hero">
        <div className="sw2407-giant-24 tabular-nums" aria-hidden="true">
          24
        </div>
        <div>
          <div className="sw-kicker">DEC 24 · 平安夜增刊 · 人生随笔</div>
          <h1 className="sw2407-title">{article.title}</h1>
          <p className="sw-sub">{article.subtitle}</p>
          <div className="sw-meta-line">
            <span>仿 {article.inspiredAuthor}</span>
            <span>{article.inspiredWork}</span>
            <span className="tabular-nums">{article.wordCount} 字</span>
          </div>
        </div>
      </header>

      <figure className="sw-full-plate">
        <img
          src={resolveAssetPath(article.image)}
          alt={article.imageCaption || article.title}
        />
        {article.imageCaption && <figcaption>{article.imageCaption}</figcaption>}
      </figure>

      <article className={`sw-prose-col book-prose ${sizeClass}`}>
        {article.blocks.slice(0, 5).map((b, i) => (
          <p key={`p1-${i}`} className={i === 0 ? 'sw-dropcap' : undefined}>
            {b.text}
          </p>
        ))}
      </article>

      <section className="sw2407-red-band" aria-label="随笔节选">
        <blockquote>
          “记忆之所以温柔，多半是因为它已经失去了伤害你的能力。”
        </blockquote>
      </section>

      <article className={`sw-prose-col book-prose ${sizeClass}`}>
        {article.blocks.slice(5).map((b, i) => (
          <p key={`p2-${i}`}>{b.text}</p>
        ))}
      </article>
    </div>
  );
}

ChristmasEveScheduleWorld.editionMeta = {
  articleId: '20261224-07',
  editionBadge: '',
  editionTitle: '赤朱宣纸雕塑日历版',
  fullBleed: true,
  surfaceTone: 'light',
};

export default ChristmasEveScheduleWorld;
