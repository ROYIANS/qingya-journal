import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';

function EmeraldVelvetMetafictionWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass =
    fontSize === 'sm' ? 'reader-sm' : fontSize === 'lg' ? 'reader-lg' : 'reader-md';

  return (
    <div className="sw-w2404">
      <header
        className="sw-wide-wrap"
        style={{ paddingBottom: '3.25rem', maxWidth: '68rem' }}
      >
        <div className="sw-kicker" style={{ color: '#9EC5AF' }}>
          METALEPSIS · THREE NESTED FRAMES
        </div>
        <h1 className="sw-display-title">{article.title}</h1>
        <p className="sw-sub">{article.subtitle}</p>
        <div className="sw-meta-line">
          <span>仿 {article.inspiredAuthor}</span>
          <span>{article.inspiredWork}</span>
          <span className="tabular-nums">{article.wordCount} 字</span>
        </div>
      </header>

      {/* Outer Frame 1: Reader in the emerald armchair */}
      <section className={`sw2404-frame-1 book-prose ${sizeClass}`} aria-label="第一重阅读空间">
        {article.blocks[0] && <p className="sw-dropcap">{article.blocks[0].text}</p>}

        <figure style={{ margin: '2.5rem 0' }}>
          <img
            src={resolveAssetPath(article.image)}
            alt={article.imageCaption || article.title}
            style={{ width: '100%', maxHeight: '58vh', objectFit: 'cover', display: 'block' }}
          />
          {article.imageCaption && (
            <figcaption
              style={{
                marginTop: '0.75rem',
                fontSize: '0.76rem',
                opacity: 0.62,
                textAlign: 'right',
              }}
            >
              {article.imageCaption}
            </figcaption>
          )}
        </figure>

        {article.blocks[1] && <p>{article.blocks[1].text}</p>}

        {/* Middle Frame 2: Slipping across the frosted glass into the book */}
        <section className="sw2404-frame-2" aria-label="第二重书中雪径">
          {article.blocks[2] && <p>{article.blocks[2].text}</p>}

          {/* Innermost Frame 3: The visitor opens the study door behind the reader */}
          <section className="sw2404-frame-3" aria-label="第三重书房闭环">
            {article.blocks.slice(3).map((b, i) => (
              <p key={`inner-${i}`}>{b.text}</p>
            ))}
          </section>
        </section>
      </section>
    </div>
  );
}

EmeraldVelvetMetafictionWorld.editionMeta = {
  articleId: '20261224-04',
  editionBadge: '',
  editionTitle: '墨绿天鹅绒三重嵌套画框版',
  fullBleed: true,
  surfaceTone: 'dark',
};

export default EmeraldVelvetMetafictionWorld;
