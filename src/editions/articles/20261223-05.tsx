import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';

function VendingMachineInventoryEdition({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass =
    fontSize === 'sm' ? 'reader-sm' : fontSize === 'lg' ? 'reader-lg' : 'reader-md';

  // Pure precomputed sequential observation numbers
  const numberedBlocks = article.blocks.map((block, idx) => {
    let invOrder = 0;
    for (let j = 0; j <= idx; j += 1) {
      if (article.blocks[j].type !== 'section') invOrder += 1;
    }
    return { block, invOrder };
  });

  return (
    <div className="reader-measure">
      <header style={{ marginBottom: '2rem' }}>
        <div className="ed-critique-rubric" style={{ marginBottom: '0.65rem' }}>
          <span>INFRA-ORDINARY LOG · 16:40 — 17:27</span>
          <span>仿 {article.inspiredAuthor}</span>
        </div>
        <h1 className="reader-title">{article.title}</h1>
        <p className="reader-subtitle">{article.subtitle}</p>
      </header>

      <figure className="reader-figure">
        <img
          src={resolveAssetPath(article.image)}
          alt={article.imageCaption || article.title}
          className="plate-img"
        />
        <figcaption className="reader-figcaption">{article.imageCaption}</figcaption>
      </figure>

      <article className={`ed-perec-grid font-serif-cn ${sizeClass}`}>
        {numberedBlocks.map(({ block, invOrder }, idx) => {
          if (block.type === 'section') {
            return (
              <h2 key={idx} className="ed-perec-sec tabular-nums">
                {block.text}
              </h2>
            );
          }
          return (
            <div key={idx} className="ed-perec-slot">
              <span className="ed-perec-idx tabular-nums">
                #{String(invOrder).padStart(2, '0')}
              </span>
              <span>{block.text}</span>
            </div>
          );
        })}
      </article>
    </div>
  );
}

VendingMachineInventoryEdition.editionMeta = {
  articleId: '20261223-05',
  editionBadge: '实验版 · 四十七分钟田野表',
  editionTitle: '佩雷克次日常编目清单版',
};

export default VendingMachineInventoryEdition;
