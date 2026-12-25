import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';

type BlockList = ExperimentalEditionProps['article']['blocks'];

interface PoemStanza {
  num: string;
  heading: string;
  lines: string[];
}

function groupStanzas(blocks: BlockList): PoemStanza[] {
  const stanzas: PoemStanza[] = [];
  for (const b of blocks) {
    if (b.type === 'section') {
      const idx = stanzas.length + 1;
      stanzas.push({
        num: String(idx).padStart(2, '0'),
        heading: b.text,
        lines: [],
      });
    } else if (stanzas.length > 0) {
      stanzas[stanzas.length - 1].lines.push(b.text);
    } else {
      stanzas.push({ num: '01', heading: '', lines: [b.text] });
    }
  }
  return stanzas;
}

function WinterNightFivePoemsWorld({ article }: ExperimentalEditionProps) {
  const stanzas = groupStanzas(article.blocks);

  return (
    <div className="sw-w2510">
      <header className="sw2510-hero">
        <div className="sw-wide-wrap">
          <div className="sw-kicker">FIVE SHORT POEMS · WINTER NIGHT CLARITY</div>
          <h1 className="sw-display-title" style={{ maxWidth: '20ch', textWrap: 'balance' }}>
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

      <figure className="sw-full-plate" style={{ marginBottom: '2.5rem' }}>
        <img
          src={resolveAssetPath(article.image)}
          alt={article.imageCaption || article.title}
        />
        {article.imageCaption && <figcaption>{article.imageCaption}</figcaption>}
      </figure>

      <div style={{ paddingBottom: '5rem' }} aria-label="五首现代诗">
        {stanzas.map((stanza) => (
          <section key={`st-${stanza.num}`} className="sw2510-stanza">
            <div className="sw2510-stanza-num tabular-nums" aria-hidden="true">
              {stanza.num}
            </div>
            <div>
              {stanza.heading && <h2 className="sw2510-stanza-title">{stanza.heading}</h2>}
              {stanza.lines.map((line, lIdx) => (
                <p key={`ln-${stanza.num}-${lIdx}`} className="sw2510-line">
                  {line}
                </p>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

WinterNightFivePoemsWorld.editionMeta = {
  articleId: '20261225-10',
  editionBadge: '',
  editionTitle: '冬夜冰蓝日式诗集留白版',
  fullBleed: true,
  surfaceTone: 'light',
};

export default WinterNightFivePoemsWorld;
