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
  const romans = ['I', 'II', 'III', 'IV', 'V'];

  for (const b of blocks) {
    if (b.type === 'section') {
      const idx = stanzas.length;
      stanzas.push({
        num: romans[idx] || String(idx + 1).padStart(2, '0'),
        heading: b.text.replace(/^[I|V|X|0-9]+[.\s]*/, ''),
        lines: [],
      });
    } else if (b.type === 'poem' && stanzas.length > 0) {
      stanzas[stanzas.length - 1].lines.push(b.text);
    }
  }
  return stanzas;
}

function SubarcticWinterNightPoemsWorld({ article }: ExperimentalEditionProps) {
  const stanzas = groupStanzas(article.blocks);

  return (
    <div className="sw-w2605">
      <header className="sw2605-hero">
        <div className="sw-wide-wrap">
          <div className="sw2605-kicker">
            LATITUDE 60°N · FIVE POEMS · SUBARCTIC CLARITY · NO. 007
          </div>
          <h1 className="sw2605-title" style={{ maxWidth: '22ch', textWrap: 'balance' }}>
            {article.title}
          </h1>
          <p className="sw2605-sub">{article.subtitle}</p>
          <div className="sw2605-meta">
            <span>仿 {article.inspiredAuthor}</span>
            <span>{article.inspiredWork}</span>
            <span className="tabular-nums">{article.wordCount} 字</span>
          </div>
        </div>
      </header>

      <figure className="sw-full-plate" style={{ backgroundColor: '#060912', marginBottom: '2.5rem' }}>
        <img
          src={resolveAssetPath(article.image)}
          alt={article.imageCaption || article.title}
        />
        {article.imageCaption && (
          <figcaption style={{ color: '#8BA0BD', paddingBottom: '1rem' }}>
            {article.imageCaption}
          </figcaption>
        )}
      </figure>

      <div style={{ paddingBottom: '6rem' }} aria-label="特朗斯特罗姆五首现代诗">
        {stanzas.map((stanza) => (
          <section key={`st-${stanza.num}`} className="sw2605-stanza">
            <div className="sw2605-stanza-num tabular-nums" aria-hidden="true">
              {stanza.num}
            </div>
            <div>
              {stanza.heading && <h2 className="sw2605-stanza-title">{stanza.heading}</h2>}
              {stanza.lines.map((line, lIdx) => (
                <p key={`ln-${stanza.num}-${lIdx}`} className="sw2605-line">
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

SubarcticWinterNightPoemsWorld.editionMeta = {
  articleId: '20261226-05',
  editionBadge: '',
  editionTitle: '极北深渊靛蓝夜空版',
  fullBleed: true,
  surfaceTone: 'dark',
};

export default SubarcticWinterNightPoemsWorld;
