import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';

function OnionAndReceiptsEdition({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass =
    fontSize === 'sm' ? 'reader-sm' : fontSize === 'lg' ? 'reader-lg' : 'reader-md';

  return (
    <div>
      <header className="ed-seventh-title-grid" style={{ maxWidth: 'var(--measure-journal)', marginBottom: '2.5rem' }}>
        <div>
          <div className="ed-tin-kicker">
            <span>{article.genre}</span>
            <span>·</span>
            <span>仿 {article.inspiredAuthor}</span>
          </div>
          <h1 className="reader-title">{article.title}</h1>
          <p className="reader-subtitle">{article.subtitle}</p>
        </div>
        <aside className="ed-vert-short" aria-hidden="true">
          一颗洋葱，不写年终总结。
        </aside>
      </header>

      <div className="ed-poem-stage">
        <article className={`book-prose ${sizeClass}`}>
          {article.blocks.map((block, idx) => (
            <p key={idx} className={block.type === 'poem_gap' ? 'poem-gap' : 'poem-line'}>
              {block.text}
            </p>
          ))}
        </article>

        <aside style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <figure style={{ margin: 0 }}>
            <img
              src={resolveAssetPath(article.image)}
              alt={article.imageCaption || article.title}
              className="plate-img"
            />
            <figcaption className="reader-figcaption">{article.imageCaption}</figcaption>
          </figure>

          <div className="ed-thermal-slip" aria-label="十二月二十四日超市小票">
            <div className="ed-mini-label" style={{ marginBottom: '0.65rem' }}>
              收银热敏票 · 12/24
            </div>
            <div className="ed-thermal-row">
              <span>洋葱 × 1</span>
              <span className="tabular-nums">¥ 2.40</span>
            </div>
            <div className="ed-thermal-row">
              <span>青菜 × 2 把</span>
              <span className="tabular-nums">¥ 6.80</span>
            </div>
            <div className="ed-thermal-row">
              <span>鸡蛋 × 1 盒</span>
              <span className="tabular-nums">¥ 14.50</span>
            </div>
            <div className="ed-thermal-row">
              <span>垃圾袋 × 1 卷</span>
              <span className="tabular-nums">¥ 5.90</span>
            </div>
            <div className="ed-thermal-total">
              <span>日常小计</span>
              <span className="tabular-nums">¥ 29.60</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

OnionAndReceiptsEdition.editionMeta = {
  articleId: '20261224-10',
  editionBadge: '实验版 · 诗行与热敏小票',
  editionTitle: '现代诗与超市小票对开版',
};

export default OnionAndReceiptsEdition;
