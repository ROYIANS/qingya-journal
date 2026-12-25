import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';

type BlockList = ExperimentalEditionProps['article']['blocks'];

interface VitrineItem {
  num: string;
  title: string;
  spec: string;
  notes: string[];
}

function parseVitrines(blocks: BlockList): { intro: string[]; items: VitrineItem[] } {
  const intro: string[] = [];
  const items: VitrineItem[] = [];

  for (const b of blocks) {
    if (b.type === 'section') {
      const idx = items.length + 1;
      const cleanedTitle = b.text.replace(/^展品\s*\d+\s*·\s*/, '');
      items.push({
        num: String(idx).padStart(2, '0'),
        title: cleanedTitle,
        spec: '',
        notes: [],
      });
    } else if (items.length === 0) {
      intro.push(b.text);
    } else if (b.type === 'inv') {
      items[items.length - 1].spec = b.text;
    } else {
      items[items.length - 1].notes.push(b.text);
    }
  }

  return { intro, items };
}

function MuseumOfLostThingsWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass =
    fontSize === 'sm' ? 'reader-sm' : fontSize === 'lg' ? 'reader-lg' : 'reader-md';
  const { intro, items } = parseVitrines(article.blocks);

  return (
    <div className="sw-w2509">
      <header className="sw2509-hero">
        <img
          src={resolveAssetPath(article.image)}
          alt={article.imageCaption || article.title}
        />
        <div className="sw2509-mask" aria-hidden="true" />
        <div
          className="sw-wide-wrap"
          style={{ position: 'relative', zIndex: 1, width: '100%', paddingBottom: '4.5rem' }}
        >
          <div className="sw-kicker">EXHIBITION CATALOGUE · OBJECTS 01—07</div>
          <h1 className="sw-display-title" style={{ maxWidth: '22ch', textWrap: 'balance' }}>
            {article.title}
          </h1>
          <p className="sw-sub">{article.subtitle}</p>
          <div className="sw-meta-line">
            <span>仿 {article.inspiredAuthor}</span>
            <span>{article.inspiredWork}</span>
            <span className="tabular-nums">{article.wordCount} 字</span>
          </div>
        </div>
      </header>

      {intro.length > 0 && (
        <article className={`sw-prose-col book-prose ${sizeClass}`}>
          {intro.map((text, i) => (
            <p key={`intro-${i}`} className={i === 0 ? 'sw-dropcap' : undefined}>
              {text}
            </p>
          ))}
        </article>
      )}

      <div style={{ paddingBottom: '3.5rem' }}>
        {items.map((item, idx) => (
          <section
            key={`vit-${item.num}`}
            className={`sw2509-vitrine ${idx % 2 === 1 ? 'sw2509-vitrine-alt' : ''}`}
            aria-label={`展品 ${item.num} ${item.title}`}
          >
            <div className="sw2509-vitrine-grid">
              <div>
                <div className="sw2509-acc-num tabular-nums" aria-hidden="true">
                  {item.num}
                </div>
                <h2 className="sw2509-obj-title">{item.title}</h2>
                {item.spec && <p className="sw2509-spec">{item.spec}</p>}
              </div>

              <div className={`book-prose ${sizeClass}`}>
                {item.notes.map((text, nIdx) => (
                  <p key={`vn-${item.num}-${nIdx}`}>{text}</p>
                ))}
              </div>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

MuseumOfLostThingsWorld.editionMeta = {
  articleId: '20261225-09',
  editionBadge: '',
  editionTitle: '曜石美术馆展柜编号墙版',
  fullBleed: true,
  surfaceTone: 'dark',
};

export default MuseumOfLostThingsWorld;
