import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';

function GrayRadishEdition({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass =
    fontSize === 'sm' ? 'reader-sm' : fontSize === 'lg' ? 'reader-lg' : 'reader-md';

  return (
    <div className="reader-measure">
      <header className="ed-classical-head">
        <div>
          <div className="ed-tin-kicker">
            <span>冬至风物</span>
            <span>·</span>
            <span>{article.genre}</span>
            <span>·</span>
            <span>仿 {article.inspiredAuthor}</span>
          </div>
          <h1 className="reader-title">{article.title}</h1>
          <p className="reader-subtitle">{article.subtitle}</p>
        </div>
        <aside className="ed-vert-short" aria-hidden="true">
          青里透灰，留半截绿缨。
        </aside>
      </header>

      <figure className="reader-figure">
        <img
          src={resolveAssetPath(article.image)}
          alt={article.imageCaption || article.title}
          className="plate-img"
        />
        <figcaption className="reader-figcaption">{article.imageCaption}</figcaption>
      </figure>

      <article className={`book-prose ${sizeClass}`}>
        {article.blocks.slice(0, 4).map((b, i) => (
          <p key={`g1-${i}`}>{b.text}</p>
        ))}

        <aside className="ed-solstice-card" aria-label="冬至灰萝卜风物小笺">
          <span className="ed-mini-label">冬至风物小笺 · 灰萝卜三味</span>
          <div className="ed-solstice-recipes">
            <div className="ed-recipe-item">
              <strong>留缨存水</strong>
              筐底沾着湿泥，叶子不掐净，留半截绿缨子存水气。
            </div>
            <div className="ed-recipe-item">
              <strong>清炖筒骨</strong>
              慢火煨到透亮，汤清不腻，咬开满口清甜。
            </div>
            <div className="ed-recipe-item">
              <strong>老周吃法</strong>
              南街口修表铺煤炉边，切厚片生嚼或慢焙配淡茶。
            </div>
          </div>
        </aside>

        {article.blocks.slice(4).map((b, i) => (
          <p key={`g2-${i}`}>{b.text}</p>
        ))}
      </article>
    </div>
  );
}

GrayRadishEdition.editionMeta = {
  articleId: '20261222-01',
  editionBadge: '实验版 · 冬至风物食单',
  editionTitle: '市井风物与食单小笺版',
};

export default GrayRadishEdition;
