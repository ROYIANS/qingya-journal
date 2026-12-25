import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';

function MissingIndexEdition({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass =
    fontSize === 'sm' ? 'reader-sm' : fontSize === 'lg' ? 'reader-lg' : 'reader-md';

  return (
    <div>
      <header style={{ marginBottom: '2.25rem' }}>
        <div className="ed-critique-rubric" style={{ marginBottom: '0.7rem' }}>
          <span>MONTEVIDEO ARCHIVE · 1978 · FOLIO p.142</span>
          <span>扉页已撕去 · 伪学术考据</span>
        </div>
        <h1 className="ed-critique-title">{article.title}</h1>
        <p className="ed-critique-sub">
          {article.subtitle} · 仿 {article.inspiredAuthor}
        </p>
      </header>

      <div className="ed-borges-grid">
        <article className={`book-prose ${sizeClass}`}>
          {article.blocks.map((b, i) => (
            <p key={i} className={i === 0 ? 'ed-dropcap' : undefined}>
              {b.text}
            </p>
          ))}
        </article>

        <aside className="ed-borges-margin" aria-label="考据旁注与图版">
          <figure style={{ margin: 0 }}>
            <img
              src={resolveAssetPath(article.image)}
              alt={article.imageCaption || article.title}
              className="plate-img"
            />
            <figcaption className="reader-figcaption">{article.imageCaption}</figcaption>
          </figure>

          <div className="ed-borges-note">
            <div className="ed-mini-label" style={{ marginBottom: '0.45rem' }}>
              书志档案 · 十六开亚麻布本
            </div>
            书脊无烫金字样，扉页已撕去，仅余一百四十二页密密麻麻的索引残页。
          </div>

          {(article.footnotes ?? []).map((note, idx) => (
            <div key={idx} className="ed-borges-note">
              <div className="ed-mini-label" style={{ marginBottom: '0.35rem' }}>
                考据补注 〔{idx + 1}〕
              </div>
              {note}
            </div>
          ))}
        </aside>
      </div>
    </div>
  );
}

MissingIndexEdition.editionMeta = {
  articleId: '20261222-02',
  editionBadge: '实验版 · 残页互文旁注',
  editionTitle: '博尔赫斯考据双栏注疏版',
};

export default MissingIndexEdition;
