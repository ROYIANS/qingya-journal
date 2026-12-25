import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';

const DOOR_HEIGHTS = ['门高约至胸口 · 132 cm', '似乎又低了半寸 · 121 cm', '俯身方能窥见门缝 · 108 cm', '只容匍匐的尽头 · 94 cm'];

function LowDoorDiaryEdition({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass =
    fontSize === 'sm' ? 'reader-sm' : fontSize === 'lg' ? 'reader-lg' : 'reader-md';

  const entries: { date: string; text: string }[] = [];
  for (let i = 0; i < article.blocks.length; i += 2) {
    const head = article.blocks[i];
    const body = article.blocks[i + 1];
    if (head && body) {
      entries.push({ date: head.text, text: body.text });
    }
  }

  return (
    <div>
      <header className="reader-measure" style={{ marginBottom: '2.25rem', textAlign: 'center' }}>
        <div className="eyebrow">
          CORRIDOR ARCHIVE · 仿 {article.inspiredAuthor}
        </div>
        <h1 className="reader-title">{article.title}</h1>
        <p className="reader-subtitle">{article.subtitle}</p>
      </header>

      <figure className="reader-measure reader-figure">
        <img
          src={resolveAssetPath(article.image)}
          alt={article.imageCaption || article.title}
          className="plate-img"
        />
        <figcaption className="reader-figcaption">{article.imageCaption}</figcaption>
      </figure>

      {/* Each diary entry physically narrows its reading column like the corridor's shrinking low door */}
      <article className={`ed-kafka-entries book-prose ${sizeClass}`}>
        {entries.map((entry, idx) => (
          <section key={entry.date} className={`ed-kafka-day ed-kafka-day-${Math.min(idx, 3)}`}>
            <div className="ed-kafka-day-head">
              <span className="ed-mini-label">{entry.date}</span>
              <span className="ed-kafka-door-height tabular-nums">
                {DOOR_HEIGHTS[idx] ?? '走廊尽头'}
              </span>
            </div>
            <p style={{ marginBottom: 0 }}>{entry.text}</p>
          </section>
        ))}
      </article>
    </div>
  );
}

LowDoorDiaryEdition.editionMeta = {
  articleId: '20261224-03',
  editionBadge: '实验版 · 逐日收窄低门',
  editionTitle: '版心递减荒诞日记版',
};

export default LowDoorDiaryEdition;
