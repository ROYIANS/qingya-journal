import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';

function FrozenSoilEmbersWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass =
    fontSize === 'sm' ? 'reader-sm' : fontSize === 'lg' ? 'reader-lg' : 'reader-md';

  return (
    <div className="sw-w2405">
      <header className="sw2405-hero">
        <div className="sw-kicker">WOODCUT NIGHT · PROSE POEM</div>
        <h1 className="sw-display-title">{article.title}</h1>
        <p className="sw-sub">{article.subtitle}</p>
        <div className="sw2405-embers" aria-hidden="true">
          <span className="sw2405-ember" />
          <span className="sw2405-ember" />
        </div>
        <div className="sw-meta-line" style={{ justifyContent: 'center' }}>
          <span>仿 {article.inspiredAuthor}</span>
          <span>{article.inspiredWork}</span>
          <span className="tabular-nums">{article.wordCount} 字</span>
        </div>
      </header>

      <figure className="sw-full-plate">
        <img
          src={resolveAssetPath(article.image)}
          alt={article.imageCaption || article.title}
          style={{ filter: 'contrast(1.12) brightness(0.88)' }}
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

FrozenSoilEmbersWorld.editionMeta = {
  articleId: '20261224-05',
  editionBadge: '',
  editionTitle: '铁青木刻夜与双灯余烬版',
  fullBleed: true,
  surfaceTone: 'dark',
};

export default FrozenSoilEmbersWorld;
