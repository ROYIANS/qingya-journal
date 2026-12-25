import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';

type BlockList = ExperimentalEditionProps['article']['blocks'];

interface ChapterGroup {
  roman: string;
  heading: string;
  paragraphs: string[];
}

const ROMANS = ['I', 'II', 'III', 'IV', 'V'];

function groupChapters(blocks: BlockList): ChapterGroup[] {
  const groups: ChapterGroup[] = [];
  for (const b of blocks) {
    if (b.type === 'section') {
      const idx = groups.length;
      groups.push({
        roman: ROMANS[idx] ?? String(idx + 1),
        heading: b.text.replace(/^[一二三四五六七八九十]+、\s*/, ''),
        paragraphs: [],
      });
    } else if (groups.length > 0) {
      groups[groups.length - 1].paragraphs.push(b.text);
    } else {
      groups.push({ roman: 'I', heading: '', paragraphs: [b.text] });
    }
  }
  return groups;
}

function PhoneInHallwayEssayWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass =
    fontSize === 'sm' ? 'reader-sm' : fontSize === 'lg' ? 'reader-lg' : 'reader-md';
  const chapters = groupChapters(article.blocks);

  return (
    <div className="sw-w2508">
      <header className="sw-split-hero">
        <div className="sw-split-copy">
          <div className="sw-kicker">ESSAI · THREE HOURS OFFLINE</div>
          <h1 className="sw-display-title" style={{ textWrap: 'balance' }}>
            {article.title}
          </h1>
          <p className="sw-sub">{article.subtitle}</p>
          <div className="sw-meta-line">
            <span>仿 {article.inspiredAuthor}</span>
            <span>{article.inspiredWork}</span>
            <span className="tabular-nums">{article.wordCount} 字</span>
          </div>
        </div>

        <div className="sw-split-art">
          <img
            src={resolveAssetPath(article.image)}
            alt={article.imageCaption || article.title}
          />
        </div>
      </header>

      <div style={{ paddingTop: '2rem', paddingBottom: '4.5rem' }}>
        {chapters.map((chap, idx) => (
          <section key={`chap-${idx}`} aria-label={chap.heading || `第 ${idx + 1} 节`}>
            {chap.heading && (
              <div className="sw2508-chap-head">
                <span className="sw2508-roman" aria-hidden="true">
                  {chap.roman}
                </span>
                <h2 className="sw2508-chap-title">{chap.heading}</h2>
              </div>
            )}
            <article
              className={`sw-prose-col book-prose ${sizeClass}`}
              style={{ paddingTop: '0.5rem', paddingBottom: '1.5rem' }}
            >
              {chap.paragraphs.map((text, pIdx) => (
                <p key={`cp-${idx}-${pIdx}`} className={idx === 0 && pIdx === 0 ? 'sw-dropcap' : undefined}>
                  {text}
                </p>
              ))}
            </article>
          </section>
        ))}
      </div>
    </div>
  );
}

PhoneInHallwayEssayWorld.editionMeta = {
  articleId: '20261225-08',
  editionBadge: '',
  editionTitle: '法式毛边羊皮卷口袋随笔版',
  fullBleed: true,
  surfaceTone: 'light',
};

export default PhoneInHallwayEssayWorld;
