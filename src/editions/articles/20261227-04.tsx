import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';

interface ArchiveEntry {
  code: string;
  reading: string;
  heading: string;
  inventory: string;
  paragraphs: string[];
}

const ARCHIVE_READINGS = ['9.7 pK', '11.4 ℃', '17:12', '37.0 ℃'];

function parseArchives(
  blocks: ExperimentalEditionProps['article']['blocks'],
): ArchiveEntry[] {
  const entries: ArchiveEntry[] = [];
  for (const b of blocks) {
    if (b.type === 'section') {
      const idx = entries.length;
      entries.push({
        code: `ARCH-08-${String.fromCharCode(65 + idx)}`,
        reading: ARCHIVE_READINGS[idx] || `0${idx + 1}`,
        heading: b.text,
        inventory: '',
        paragraphs: [],
      });
    } else if (b.type === 'inv' && entries.length > 0) {
      entries[entries.length - 1].inventory = b.text;
    } else if (entries.length > 0) {
      entries[entries.length - 1].paragraphs.push(b.text);
    } else {
      entries.push({
        code: 'ARCH-08-A',
        reading: '9.7 pK',
        heading: '',
        inventory: '',
        paragraphs: [b.text],
      });
    }
  }
  return entries;
}

function CryoSilverArchiveWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass =
    fontSize === 'sm' ? 'reader-sm' : fontSize === 'lg' ? 'reader-lg' : 'reader-md';
  const archives = parseArchives(article.blocks);

  return (
    <div className="sw-w2704">
      {/* Full-Bleed Silver-Gelatin Darkroom Cinema Hero */}
      <header className="sw2704-hero">
        <img
          src={resolveAssetPath(article.image)}
          alt={article.imageCaption || article.title}
          className="sw2704-hero-plate"
        />
        <div className="sw2704-hero-vignette" aria-hidden="true" />

        <div className="sw2704-hero-inner">
          <div className="sw2704-coords tabular-nums">
            <span>ORBIT 400 KM</span>
            <span>·</span>
            <span>9.7 PICOKELVIN</span>
            <span>·</span>
            <span>2026-12-27</span>
          </div>
          <h1 className="sw2704-title">{article.title}</h1>
          <p className="sw2704-sub">{article.subtitle}</p>
          <div className="sw2704-meta">
            <span>仿 {article.inspiredAuthor}</span>
            <span>{article.inspiredWork}</span>
            <span className="tabular-nums">{article.wordCount} 字</span>
          </div>
          {article.imageCaption && (
            <p className="sw2704-plate-note">{article.imageCaption}</p>
          )}
        </div>
      </header>

      {/* Archives I & II */}
      <div className="sw2704-dossier-stream">
        {archives.slice(0, 2).map((entry) => (
          <section key={entry.code} className="sw2704-entry">
            <aside className="sw2704-entry-rail">
              <div className="sw2704-entry-reading tabular-nums">{entry.reading}</div>
              <div className="sw2704-entry-code tabular-nums">{entry.code}</div>
              {entry.inventory && <p className="sw2704-entry-inv">{entry.inventory}</p>}
            </aside>
            <div className="sw2704-entry-body">
              {entry.heading && <h2 className="sw2704-entry-title">{entry.heading}</h2>}
              <article className={`book-prose ${sizeClass}`}>
                {entry.paragraphs.map((text, idx) => (
                  <p key={`${entry.code}-p-${idx}`}>{text}</p>
                ))}
              </article>
            </div>
          </section>
        ))}
      </div>

      {/* Full-Bleed Pitch-Black Negative Space Cryo Pause */}
      <section className="sw2704-cryo-void" aria-label="低温静默停顿">
        <div className="sw2704-void-num tabular-nums" aria-hidden="true">
          9.7 pK
        </div>
        <p className="sw2704-void-line">
          倘若一段往事被冷却到绝对零度，它便获得了永恒的清晰，却也同时失去了被活着的人类体温所暖热的可能。
        </p>
      </section>

      {/* Archives III & IV */}
      <div className="sw2704-dossier-stream sw2704-dossier-closing">
        {archives.slice(2).map((entry) => (
          <section key={entry.code} className="sw2704-entry">
            <aside className="sw2704-entry-rail">
              <div className="sw2704-entry-reading tabular-nums">{entry.reading}</div>
              <div className="sw2704-entry-code tabular-nums">{entry.code}</div>
              {entry.inventory && <p className="sw2704-entry-inv">{entry.inventory}</p>}
            </aside>
            <div className="sw2704-entry-body">
              {entry.heading && <h2 className="sw2704-entry-title">{entry.heading}</h2>}
              <article className={`book-prose ${sizeClass}`}>
                {entry.paragraphs.map((text, idx) => (
                  <p key={`${entry.code}-p-${idx}`}>{text}</p>
                ))}
              </article>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

CryoSilverArchiveWorld.editionMeta = {
  articleId: '20261227-04',
  editionBadge: '',
  editionTitle: '银盐暗房铂金印相档案展墙',
  fullBleed: true,
  surfaceTone: 'dark',
};

export default CryoSilverArchiveWorld;
