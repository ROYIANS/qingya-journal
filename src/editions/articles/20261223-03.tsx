import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';

function ReturnedLetterEdition({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass =
    fontSize === 'sm' ? 'reader-sm' : fontSize === 'lg' ? 'reader-lg' : 'reader-md';

  return (
    <div className="reader-measure">
      <header className="ed-envelope">
        <div>
          <div className="ed-tin-kicker">
            <span>{article.genre}</span>
            <span>·</span>
            <span>仿 {article.inspiredAuthor}</span>
          </div>
          <h1 className="reader-title">{article.title}</h1>
          <p className="reader-subtitle">{article.subtitle}</p>
        </div>

        <div className="ed-return-stamp" aria-label="退信邮戳：查无此人">
          <span className="ed-return-stamp-cn">查无此人</span>
          <span className="ed-return-stamp-en">RETURN TO SENDER</span>
        </div>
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
        {article.blocks.map((b, i) => (
          <p key={i} className={i === 0 ? 'ed-dropcap' : undefined}>
            {b.text}
          </p>
        ))}
      </article>
    </div>
  );
}

ReturnedLetterEdition.editionMeta = {
  articleId: '20261223-03',
  editionBadge: '实验版 · 退回信封手札',
  editionTitle: '紫色退信邮戳书信体版',
};

export default ReturnedLetterEdition;
