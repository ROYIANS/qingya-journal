import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';

function TwoLampsFrozenSoilEdition({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass =
    fontSize === 'sm' ? 'reader-sm' : fontSize === 'lg' ? 'reader-lg' : 'reader-md';

  return (
    <div className="ed-luxun-stage">
      <header className="ed-luxun-head">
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
          一株没有叶子，还有一株也没有。
        </aside>
      </header>

      <figure className="reader-figure" style={{ filter: 'contrast(1.08) saturate(0.82)' }}>
        <img
          src={resolveAssetPath(article.image)}
          alt={article.imageCaption || article.title}
          className="plate-img"
        />
        <figcaption className="reader-figcaption">{article.imageCaption}</figcaption>
      </figure>

      <article className={`book-prose ${sizeClass}`}>
        {article.blocks.slice(0, 2).map((b, i) => (
          <p key={`x1-${i}`}>{b.text}</p>
        ))}

        <div className="ed-two-lamps" aria-hidden="true">
          <span className="ed-lamp-ember" />
          <span className="ed-lamp-ember" />
        </div>

        {article.blocks.slice(2).map((b, i) => (
          <p key={`x2-${i}`}>{b.text}</p>
        ))}
      </article>
    </div>
  );
}

TwoLampsFrozenSoilEdition.editionMeta = {
  articleId: '20261224-05',
  editionBadge: '实验版 · 木刻余烬散文诗',
  editionTitle: '寒夜木刻与双灯余烬版',
};

export default TwoLampsFrozenSoilEdition;
