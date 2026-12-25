import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';

type BlockList = ExperimentalEditionProps['article']['blocks'];

interface WitnessTestimony {
  heading: string;
  paragraphs: string[];
}

function groupTestimonies(blocks: BlockList): WitnessTestimony[] {
  const list: WitnessTestimony[] = [];
  for (const b of blocks) {
    if (b.type === 'section') {
      list.push({ heading: b.text, paragraphs: [] });
    } else if (list.length > 0) {
      list[list.length - 1].paragraphs.push(b.text);
    } else {
      list.push({ heading: '', paragraphs: [b.text] });
    }
  }
  return list;
}

function BlackoutFloorSevenDossierWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass =
    fontSize === 'sm' ? 'reader-sm' : fontSize === 'lg' ? 'reader-lg' : 'reader-md';
  const testimonies = groupTestimonies(article.blocks);

  return (
    <div>
      <header className="sw-w2205-hero">
        <div className="sw-wide-wrap">
          <div className="sw2205-brass-clock tabular-nums" aria-hidden="true">
            21:04 — 21:26
          </div>
          <div className="sw-kicker" style={{ color: '#C99D4E' }}>
            22 MINUTES BLACKOUT · FOUR CONTRADICTING TESTIMONIES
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

      <figure className="sw-full-plate" style={{ backgroundColor: '#0E0D0C' }}>
        <img
          src={resolveAssetPath(article.image)}
          alt={article.imageCaption || article.title}
        />
        {article.imageCaption && (
          <figcaption style={{ color: '#C5BEB1', paddingBottom: '1.25rem' }}>
            {article.imageCaption}
          </figcaption>
        )}
      </figure>

      {testimonies.map((item, idx) => {
        const bandClass = `sw2205-band sw2205-band-${idx % 4}`;
        const isLightBand = idx % 2 === 1;
        return (
          <section
            key={`witness-${idx}`}
            className={bandClass}
            aria-label={item.heading || `证词 ${idx + 1}`}
          >
            <div className={`sw-prose-col book-prose ${sizeClass}`} style={{ padding: 0 }}>
              {item.heading && (
                <h2
                  className="sw2205-witness-head"
                  style={isLightBand ? { color: '#8A5E1A' } : undefined}
                >
                  {item.heading}
                </h2>
              )}
              {item.paragraphs.map((text, pIdx) => (
                <p key={`wp-${idx}-${pIdx}`}>{text}</p>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}

BlackoutFloorSevenDossierWorld.editionMeta = {
  articleId: '20261222-05',
  editionBadge: '',
  editionTitle: '停电22分钟明暗反转罗生门版',
  fullBleed: true,
  surfaceTone: 'light',
};

export default BlackoutFloorSevenDossierWorld;
