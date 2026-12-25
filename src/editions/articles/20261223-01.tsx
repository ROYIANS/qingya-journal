import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';

function BridgeCarpenterEdition({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass =
    fontSize === 'sm' ? 'reader-sm' : fontSize === 'lg' ? 'reader-lg' : 'reader-md';

  return (
    <div className="reader-measure">
      <header className="ed-classical-head">
        <div>
          <span className="ed-classical-seal">志怪笔记</span>
          <h1 className="reader-title">{article.title}</h1>
          <p className="reader-subtitle">
            {article.subtitle} · 仿 {article.inspiredAuthor}
          </p>
        </div>
        <aside className="ed-vert-short" aria-hidden="true">
          冬月南溪，灯芯忽爆一花。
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
        {article.blocks.slice(0, 2).map((b, i) => (
          <p key={`c1-${i}`}>{b.text}</p>
        ))}

        <aside className="ed-classical-gloss">
          <span className="ed-mini-label">〔眉批 · 东侧第二墩〕</span>{' '}
          灯芯忽爆一花，铁箍下渗出一线细黑水，如漆如墨，嗒然有声。
        </aside>

        {article.blocks.slice(2).map((b, i) => (
          <p key={`c2-${i}`}>{b.text}</p>
        ))}
      </article>
    </div>
  );
}

BridgeCarpenterEdition.editionMeta = {
  articleId: '20261223-01',
  editionBadge: '实验版 · 线装志怪笔记',
  editionTitle: '古典线装印记与眉批版',
};

export default BridgeCarpenterEdition;
