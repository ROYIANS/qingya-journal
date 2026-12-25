import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';

function SheepfoldGateEdition({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass =
    fontSize === 'sm' ? 'reader-sm' : fontSize === 'lg' ? 'reader-lg' : 'reader-md';

  return (
    <div>
      <header className="reader-measure" style={{ marginBottom: '2.25rem' }}>
        <div className="ed-tin-kicker">
          <span>冬窝子手记</span>
          <span>·</span>
          <span>{article.genre}</span>
          <span>·</span>
          <span>仿 {article.inspiredAuthor}</span>
        </div>
        <h1 className="ed-tilted-title">{article.title}</h1>
        <p className="reader-subtitle" style={{ marginTop: '1rem' }}>
          {article.subtitle}
        </p>
      </header>

      <figure className="reader-plate-measure reader-figure">
        <img
          src={resolveAssetPath(article.image)}
          alt={article.imageCaption || article.title}
          className="plate-img"
        />
        <figcaption className="reader-figcaption">{article.imageCaption}</figcaption>
      </figure>

      <article className={`reader-measure book-prose ${sizeClass}`}>
        {article.blocks.slice(0, 4).map((b, i) => (
          <p key={`l1-${i}`}>{b.text}</p>
        ))}

        <aside className="ed-sheep-note">
          <div className="ed-mini-label" style={{ marginBottom: '0.35rem' }}>
            场边旁注 · 两只大尾羊
          </div>
          “距离不到两步远，眼神诚恳又空洞，既不像在监督施工，也不像在催促开饭。”
        </aside>

        {article.blocks.slice(4).map((b, i) => (
          <p key={`l2-${i}`}>{b.text}</p>
        ))}
      </article>
    </div>
  );
}

SheepfoldGateEdition.editionMeta = {
  articleId: '20261224-02',
  editionBadge: '实验版 · 冬窝子木栅笔记',
  editionTitle: '微斜木栅与边地手记版',
};

export default SheepfoldGateEdition;
