import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';

interface DiaryTier {
  dateLabel: string;
  paragraphs: string[];
}

function groupDiaryEntries(blocks: ExperimentalEditionProps['article']['blocks']): DiaryTier[] {
  const tiers: DiaryTier[] = [];
  for (const b of blocks) {
    if (b.type === 'section') {
      tiers.push({ dateLabel: b.text, paragraphs: [] });
    } else if (tiers.length > 0) {
      tiers[tiers.length - 1].paragraphs.push(b.text);
    } else {
      tiers.push({ dateLabel: '', paragraphs: [b.text] });
    }
  }
  return tiers;
}

function NarrowingCorridorDoorWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass =
    fontSize === 'sm' ? 'reader-sm' : fontSize === 'lg' ? 'reader-lg' : 'reader-md';
  const tiers = groupDiaryEntries(article.blocks);

  return (
    <div className="sw-w2403">
      <header className="sw2403-hero">
        <div className="sw-wide-wrap">
          <div className="sw-kicker" style={{ color: '#5A554E' }}>
            CORRIDOR ARCHIVE · 115 CM · DIARY
          </div>
          <h1 className="sw-display-title">{article.title}</h1>
          <p className="sw-sub">{article.subtitle}</p>
          <div className="sw-meta-line" style={{ justifyContent: 'center' }}>
            <span>仿 {article.inspiredAuthor}</span>
            <span>{article.genre}</span>
            <span className="tabular-nums">{article.wordCount} 字</span>
          </div>
        </div>
      </header>

      <figure className="sw-full-plate" style={{ backgroundColor: '#CCC7BF' }}>
        <img
          src={resolveAssetPath(article.image)}
          alt={article.imageCaption || article.title}
        />
        {article.imageCaption && (
          <figcaption style={{ color: '#2B2926', paddingBottom: '1rem' }}>
            {article.imageCaption}
          </figcaption>
        )}
      </figure>

      {tiers.map((tier, idx) => {
        const clamped = Math.min(idx, 3);
        return (
          <section
            key={`tier-${idx}`}
            className={`sw2403-tier sw2403-tier-${clamped}`}
            aria-label={tier.dateLabel || `手记 ${idx + 1}`}
          >
            <div className={`sw2403-inner sw2403-w-${clamped} book-prose ${sizeClass}`}>
              {tier.dateLabel && <h2 className="sw2403-date">{tier.dateLabel}</h2>}
              {tier.paragraphs.map((text, pIdx) => (
                <p key={`tp-${idx}-${pIdx}`}>{text}</p>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}

NarrowingCorridorDoorWorld.editionMeta = {
  articleId: '20261224-03',
  editionBadge: '',
  editionTitle: '混凝土逐日收窄走廊版',
  fullBleed: true,
  surfaceTone: 'dark',
};

export default NarrowingCorridorDoorWorld;
