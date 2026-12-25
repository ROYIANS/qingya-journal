import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';

function AltayWinterGateWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass =
    fontSize === 'sm' ? 'reader-sm' : fontSize === 'lg' ? 'reader-lg' : 'reader-md';

  return (
    <div className="sw-w2402">
      <header className="sw2402-hero">
        <div className="sw-kicker">ALTAY WINTER PASTURE · ESSAY</div>
        <h1 className="sw2402-tilted">{article.title}</h1>
        <p className="sw-sub">{article.subtitle}</p>
        <div className="sw-meta-line">
          <span>仿 {article.inspiredAuthor}</span>
          <span>{article.inspiredWork}</span>
          <span className="tabular-nums">{article.wordCount} 字</span>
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
        {article.blocks.map((b, i) => (
          <p key={`p-${i}`} className={i === 0 ? 'sw-dropcap' : undefined}>
            {b.text}
          </p>
        ))}
      </article>
    </div>
  );
}

AltayWinterGateWorld.editionMeta = {
  articleId: '20261224-02',
  editionBadge: '',
  editionTitle: '阿勒泰雪原歪门木刻版',
  fullBleed: true,
  surfaceTone: 'light',
};

export default AltayWinterGateWorld;
