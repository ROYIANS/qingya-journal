import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';

function LastTramEstuaryEdition({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass =
    fontSize === 'sm' ? 'reader-sm' : fontSize === 'lg' ? 'reader-lg' : 'reader-md';

  return (
    <div>
      <header className="ed-seventh-title-grid" style={{ maxWidth: 'var(--measure-journal)', marginBottom: '2.25rem' }}>
        <div>
          <div className="ed-tin-kicker">
            <span>STREAM OF CONSCIOUSNESS · 复调独白</span>
            <span>·</span>
            <span>仿 {article.inspiredAuthor}</span>
          </div>
          <h1 className="ed-critique-title">{article.title}</h1>
          <p className="ed-critique-sub">{article.subtitle}</p>
        </div>
        <aside className="ed-vert-short" aria-hidden="true">
          铁桥下的河水，一块缓慢起伏的铅板。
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

      <article className={`book-prose ${sizeClass}`}>
        {article.blocks.map((block, idx) => {
          if (block.type === 'interlude') {
            return (
              <div key={idx} className="ed-woolf-tide">
                <p style={{ marginBottom: 0, textIndent: 0 }}>{block.text}</p>
              </div>
            );
          }
          return (
            <p key={idx} className={idx % 2 === 1 ? 'ed-woolf-drift-a' : 'ed-woolf-drift-b'}>
              {block.text}
            </p>
          );
        })}
      </article>
    </div>
  );
}

LastTramEstuaryEdition.editionMeta = {
  articleId: '20261222-04',
  editionBadge: '实验版 · 河口潮汐意识流',
  editionTitle: '伍尔夫潮带与漂移独白版',
};

export default LastTramEstuaryEdition;
