import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';

const ELEVATIONS = ['+120m · 盐碱河谷与石灰岩陡阶', '+168m · 风道悬挑石拱桥', '+214m · 三十年后的回声层', '+176m · 轻城风廊', '+130m · 谷底回望'];

function LightCitySalviaEdition({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass =
    fontSize === 'sm' ? 'reader-sm' : fontSize === 'lg' ? 'reader-lg' : 'reader-md';

  return (
    <div>
      <header className="ed-seventh-title-grid" style={{ maxWidth: 'var(--measure-journal)', marginBottom: '2.25rem' }}>
        <div>
          <div className="ed-tin-kicker">
            <span>INVISIBLE CITIES · 建筑寓言</span>
            <span>·</span>
            <span>仿 {article.inspiredAuthor}</span>
          </div>
          <h1 className="ed-critique-title">{article.title}</h1>
          <p className="ed-critique-sub">{article.subtitle}</p>
        </div>
        <aside className="ed-vert-short" aria-hidden="true">
          沿废弃盐矿风道，逐层悬挑而出。
        </aside>
      </header>

      <figure className="reader-plate-measure reader-figure">
        <img
          src={resolveAssetPath(article.image)}
          alt={article.imageCaption || article.title}
          className="plate-img"
        />
        <figcaption className="reader-figcaption">{article.imageCaption}</figcaption>
      </figure>

      {/* Cantilevered architectural tiers stepping outward and back across the page */}
      <article className={`ed-calvino-stack book-prose ${sizeClass}`}>
        {article.blocks.map((block, idx) => (
          <section key={idx} className={`ed-calvino-tier ed-calvino-tier-${idx % 5}`}>
            <div className="ed-calvino-elev tabular-nums">
              {ELEVATIONS[idx] ?? `+${120 + idx * 30}m`}
            </div>
            <p style={{ marginBottom: 0 }}>{block.text}</p>
          </section>
        ))}
      </article>
    </div>
  );
}

LightCitySalviaEdition.editionMeta = {
  articleId: '20261222-03',
  editionBadge: '实验版 · 悬挑蜂巢阶梯',
  editionTitle: '卡尔维诺建筑标高悬挑版',
};

export default LightCitySalviaEdition;
