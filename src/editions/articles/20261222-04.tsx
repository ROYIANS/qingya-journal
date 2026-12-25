import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';

function detectVoiceMeta(text: string, fallbackIndex: number): { tag: string; lane: number } {
  if (text.includes('陈说')) return { tag: '第一声部 · 陈', lane: 0 };
  if (text.includes('林说')) return { tag: '第二声部 · 林', lane: 1 };
  if (text.includes('周说')) return { tag: '第三声部 · 周', lane: 2 };
  return { tag: `声部 ${fallbackIndex + 1}`, lane: fallbackIndex % 3 };
}

function EstuaryLastTramWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass =
    fontSize === 'sm' ? 'reader-sm' : fontSize === 'lg' ? 'reader-lg' : 'reader-md';

  return (
    <div className="sw-w2204">
      <header className="sw2408-hero">
        <img
          src={resolveAssetPath(article.image)}
          alt={article.imageCaption || article.title}
        />
        <div
          className="sw2408-hero-mask"
          style={{
            background:
              'linear-gradient(180deg, rgba(17, 25, 31, 0.25) 0%, rgba(17, 25, 31, 0.65) 55%, #11191F 100%)',
          }}
          aria-hidden="true"
        />
        <div className="sw2408-hero-inner">
          <div className="sw-kicker">THREE VOICES · ESTUARY NIGHT TRAM</div>
          <h1 className="sw-display-title">{article.title}</h1>
          <p className="sw-sub">{article.subtitle}</p>
          <div className="sw-meta-line">
            <span>仿 {article.inspiredAuthor}</span>
            <span>{article.inspiredWork}</span>
            <span className="tabular-nums">{article.wordCount} 字</span>
          </div>
        </div>
      </header>

      <div style={{ paddingBottom: '4.5rem' }}>
        {article.blocks.map((b, i) => {
          if (b.type === 'interlude') {
            return (
              <section key={`tide-${i}`} className="sw2204-tide" aria-label="河口自然插曲">
                <p>{b.text}</p>
              </section>
            );
          }

          const { tag, lane } = detectVoiceMeta(b.text, i);
          return (
            <div key={`voice-${i}`} className="sw2204-drift-wrap">
              <div className={`sw2204-voice sw2204-voice-${lane} book-prose ${sizeClass}`}>
                <div className="sw2204-voice-tag">{tag}</div>
                <p>{b.text}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

EstuaryLastTramWorld.editionMeta = {
  articleId: '20261222-04',
  editionBadge: '',
  editionTitle: '铅灰河口夜三声部潮汐版',
  fullBleed: true,
  surfaceTone: 'dark',
};

export default EstuaryLastTramWorld;
