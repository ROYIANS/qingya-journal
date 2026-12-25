import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';

type BlockList = ExperimentalEditionProps['article']['blocks'];

interface IndexedInventoryBlock {
  block: BlockList[number];
  rowNum: number | null;
}

function buildInventoryRows(blocks: BlockList): IndexedInventoryBlock[] {
  const result: IndexedInventoryBlock[] = [];
  let count = 0;
  for (const block of blocks) {
    if (block.type === 'section') {
      result.push({ block, rowNum: null });
    } else {
      count += 1;
      result.push({ block, rowNum: count });
    }
  }
  return result;
}

function VendingMachineMatrixWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass =
    fontSize === 'sm' ? 'reader-sm' : fontSize === 'lg' ? 'reader-lg' : 'reader-md';
  const rows = buildInventoryRows(article.blocks);

  return (
    <div className="sw-w2305">
      <header className="sw2305-red-hero">
        <div className="sw-wide-wrap">
          <div className="sw2305-time-giant tabular-nums" aria-hidden="true">
            16:40 — 17:27
          </div>
          <div
            className="sw-kicker"
            style={{ color: 'rgba(250, 248, 244, 0.8)', marginTop: '1.5rem' }}
          >
            INFRA-ORDINARY INVENTORY · 47 MINUTES
          </div>
          <h1 className="sw-display-title">{article.title}</h1>
          <p className="sw-sub">{article.subtitle}</p>
          <div className="sw-meta-line">
            <span>仿 {article.inspiredAuthor}</span>
            <span>{article.inspiredWork}</span>
            <span className="tabular-nums">{article.wordCount} 字</span>
          </div>
        </div>
      </header>

      <figure className="sw-full-plate" style={{ marginBottom: '2.5rem' }}>
        <img
          src={resolveAssetPath(article.image)}
          alt={article.imageCaption || article.title}
        />
        {article.imageCaption && <figcaption>{article.imageCaption}</figcaption>}
      </figure>

      <section className={sizeClass} style={{ paddingBottom: '4.5rem' }} aria-label="四十七分钟观测清单">
        {rows.map((item, idx) => {
          if (item.block.type === 'section') {
            return (
              <div key={`sec-${idx}`} className="sw2305-sec-bar">
                <h2 className="tabular-nums">{item.block.text}</h2>
              </div>
            );
          }

          const numStr = String(item.rowNum ?? 0).padStart(2, '0');
          const altClass = item.rowNum && item.rowNum % 2 === 0 ? 'sw2305-row-alt' : '';

          return (
            <div key={`inv-${idx}`} className={`sw2305-row ${altClass}`}>
              <span className="sw2305-row-num tabular-nums">{numStr}</span>
              <p className="sw2305-row-text">{item.block.text}</p>
            </div>
          );
        })}
      </section>
    </div>
  );
}

VendingMachineMatrixWorld.editionMeta = {
  articleId: '20261223-05',
  editionBadge: '',
  editionTitle: '红白瑞士时间编目矩阵版',
  fullBleed: true,
  surfaceTone: 'light',
};

export default VendingMachineMatrixWorld;
