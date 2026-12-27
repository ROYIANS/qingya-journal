import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';

interface EssaySection {
  num: string;
  heading: string;
  paragraphs: string[];
}

function groupEssaySections(
  blocks: ExperimentalEditionProps['article']['blocks'],
): EssaySection[] {
  const sections: EssaySection[] = [];
  for (const b of blocks) {
    if (b.type === 'section') {
      const idx = sections.length + 1;
      sections.push({
        num: String(idx).padStart(2, '0'),
        heading: b.text.replace(/^[一二三四五六七八九十]+[、.．\s]*/, ''),
        paragraphs: [],
      });
    } else if (sections.length > 0) {
      sections[sections.length - 1].paragraphs.push(b.text);
    } else {
      sections.push({
        num: '01',
        heading: '',
        paragraphs: [b.text],
      });
    }
  }
  return sections;
}

function TokenBroadsheetWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass =
    fontSize === 'sm' ? 'reader-sm' : fontSize === 'lg' ? 'reader-lg' : 'reader-md';
  const sections = groupEssaySections(article.blocks);

  return (
    <div className="sw-w2702">
      {/* Swiss Radical Broadsheet Masthead */}
      <header className="sw2702-masthead">
        <div className="sw2702-container">
          <div className="sw2702-top-strip tabular-nums">
            <span>NO. 008 · CULTURAL DISPATCH</span>
            <span>2026.12.27 · DAILY TOKEN VOLUME</span>
          </div>

          <div className="sw2702-giant-figure tabular-nums" aria-hidden="true">
            1,200,000,000,000,000
          </div>

          <div className="sw2702-rule-heavy" aria-hidden="true" />

          <div className="sw2702-title-grid">
            <h1 className="sw2702-title">{article.title}</h1>
            <div className="sw2702-side-brief">
              <p className="sw2702-sub">{article.subtitle}</p>
              <div className="sw2702-meta">
                <span>仿 {article.inspiredAuthor}</span>
                <span>{article.inspiredWork}</span>
                <span className="tabular-nums">{article.wordCount} 字</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Full-Bleed High-Contrast Conceptual Still-Life Stage */}
      <figure className="sw2702-plate-stage">
        <div className="sw2702-plate-inner">
          <img
            src={resolveAssetPath(article.image)}
            alt={article.imageCaption || article.title}
          />
          {article.imageCaption && (
            <figcaption className="sw2702-plate-caption">{article.imageCaption}</figcaption>
          )}
        </div>
      </figure>

      {/* Broadsheet Chapters 1 & 2 */}
      <div className="sw2702-sheet-body">
        {sections.slice(0, 2).map((sec) => (
          <section key={`s-${sec.num}`} className="sw2702-chapter">
            <div className="sw2702-chapter-rail">
              <span className="sw2702-chapter-num tabular-nums" aria-hidden="true">
                {sec.num}
              </span>
              {sec.heading && <h2 className="sw2702-chapter-title">{sec.heading}</h2>}
            </div>
            <article className={`sw2702-chapter-prose book-prose ${sizeClass}`}>
              {sec.paragraphs.map((text, idx) => (
                <p key={`p-${sec.num}-${idx}`} className={sec.num === '01' && idx === 0 ? 'sw2702-dropcap' : undefined}>
                  {text}
                </p>
              ))}
            </article>
          </section>
        ))}
      </div>

      {/* Full-Bleed Stark Carbon & Vermilion Satire Poster Band */}
      <section className="sw2702-poster-band" aria-label="讽喻摘录">
        <div className="sw2702-poster-inner">
          <div className="sw2702-poster-tag">SATIRE · LANGUAGE INFLATION</div>
          <blockquote>
            两台服务器隔着光纤互相作揖磕头，两头的人类都袖着手蹲在旁边喝奶茶，谁也没动一根脑筋，偏偏账面上却白白多了几万个词元的日均调用量。
          </blockquote>
        </div>
      </section>

      {/* Broadsheet Chapters 3 & 4 */}
      <div className="sw2702-sheet-body sw2702-sheet-closing">
        {sections.slice(2).map((sec) => (
          <section key={`s-${sec.num}`} className="sw2702-chapter">
            <div className="sw2702-chapter-rail">
              <span className="sw2702-chapter-num tabular-nums" aria-hidden="true">
                {sec.num}
              </span>
              {sec.heading && <h2 className="sw2702-chapter-title">{sec.heading}</h2>}
            </div>
            <article className={`sw2702-chapter-prose book-prose ${sizeClass}`}>
              {sec.paragraphs.map((text, idx) => (
                <p key={`p-${sec.num}-${idx}`}>{text}</p>
              ))}
            </article>
          </section>
        ))}
      </div>
    </div>
  );
}

TokenBroadsheetWorld.editionMeta = {
  articleId: '20261227-02',
  editionBadge: '',
  editionTitle: '瑞士激进铅字红黑大字报版',
  fullBleed: true,
  surfaceTone: 'light',
};

export default TokenBroadsheetWorld;
