import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';

interface HaibunEntry {
  index: string;
  heading: string;
  prose: string[];
  verses: string[];
}

function parseHaibun(
  blocks: ExperimentalEditionProps['article']['blocks'],
): HaibunEntry[] {
  const entries: HaibunEntry[] = [];
  const numerals = ['壹', '贰', '叁', '肆', '伍'];

  for (const b of blocks) {
    if (b.type === 'section') {
      const idx = entries.length;
      entries.push({
        index: numerals[idx] || String(idx + 1),
        heading: b.text.replace(/^[一二三四五六七八九十]+[·.\s]*/, ''),
        prose: [],
        verses: [],
      });
    } else if (b.type === 'poem' && entries.length > 0) {
      entries[entries.length - 1].verses.push(b.text);
    } else if (entries.length > 0) {
      entries[entries.length - 1].prose.push(b.text);
    } else {
      entries.push({
        index: '壹',
        heading: '',
        prose: [b.text],
        verses: [],
      });
    }
  }
  return entries;
}

function WashiHaibunScrollWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass =
    fontSize === 'sm' ? 'reader-sm' : fontSize === 'lg' ? 'reader-lg' : 'reader-md';
  const entries = parseHaibun(article.blocks);

  return (
    <div className="sw-w2705">
      {/* Raw Washi Gallery Opening with Short Vertical Accent */}
      <header className="sw2705-opening">
        <div className="sw2705-opening-inner">
          <div className="sw2705-title-group">
            <div className="sw2705-seal" aria-hidden="true">
              岁暮
            </div>
            <div className="sw2705-vertical-heading">
              <h1 className="sw2705-title">{article.title}</h1>
              <p className="sw2705-sub">{article.subtitle}</p>
            </div>
          </div>

          <div className="sw2705-opening-foot">
            <p className="sw2705-excerpt">{article.excerpt}</p>
            <div className="sw2705-meta">
              <span>仿 {article.inspiredAuthor}</span>
              <span>·</span>
              <span>{article.inspiredWork}</span>
              <span>·</span>
              <span className="tabular-nums">{article.wordCount} 字</span>
            </div>
          </div>
        </div>

        <figure className="sw2705-sumi-plate">
          <img
            src={resolveAssetPath(article.image)}
            alt={article.imageCaption || article.title}
          />
          {article.imageCaption && (
            <figcaption className="sw2705-plate-caption">{article.imageCaption}</figcaption>
          )}
        </figure>
      </header>

      {/* Five Haibun Chapters on Vast Washi Negative Space */}
      <div className="sw2705-scroll-body">
        {entries.map((entry) => (
          <section key={`hb-${entry.index}`} className="sw2705-haibun-unit">
            <div className="sw2705-unit-head">
              <span className="sw2705-persimmon-dot" aria-hidden="true" />
              <span className="sw2705-unit-num">{entry.index}</span>
              {entry.heading && <h2 className="sw2705-unit-title">{entry.heading}</h2>}
            </div>

            <div className="sw2705-unit-grid">
              <article className={`sw2705-unit-prose book-prose ${sizeClass}`}>
                {entry.prose.map((text, idx) => (
                  <p key={`pr-${entry.index}-${idx}`}>{text}</p>
                ))}
              </article>

              {entry.verses.length > 0 && (
                <div className="sw2705-haiku-box" aria-label="俳句定格">
                  {entry.verses.map((line, lIdx) => (
                    <p key={`hk-${entry.index}-${lIdx}`} className="sw2705-haiku-line">
                      {line}
                    </p>
                  ))}
                </div>
              )}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

WashiHaibunScrollWorld.editionMeta = {
  articleId: '20261227-05',
  editionBadge: '',
  editionTitle: '生宣和纸浓墨朱砂俳文宽境',
  fullBleed: true,
  surfaceTone: 'light',
};

export default WashiHaibunScrollWorld;
