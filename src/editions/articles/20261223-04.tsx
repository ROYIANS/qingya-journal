import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';

function parseDialogue(text: string): { speaker: '甲' | '乙' | null; line: string } {
  if (text.startsWith('甲：')) {
    return { speaker: '甲', line: text.slice(2) };
  }
  if (text.startsWith('乙：')) {
    return { speaker: '乙', line: text.slice(2) };
  }
  return { speaker: null, line: text };
}

function PlatformThreeFogStageWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass =
    fontSize === 'sm' ? 'reader-sm' : fontSize === 'lg' ? 'reader-lg' : 'reader-md';

  return (
    <div className="sw-w2304">
      <header className="sw2304-hero">
        <div className="sw-kicker">ONE-ACT PLAY · PLATFORM NO. 3</div>
        <h1 className="sw-display-title">{article.title}</h1>
        <p className="sw-sub">{article.subtitle}</p>
        <div className="sw2304-board" aria-hidden="true">
          〔 空 白 告 示 牌 〕
        </div>
        <div className="sw-meta-line" style={{ justifyContent: 'center' }}>
          <span>仿 {article.inspiredAuthor}</span>
          <span>{article.inspiredWork}</span>
          <span className="tabular-nums">{article.wordCount} 字</span>
        </div>
      </header>

      <figure className="sw-full-plate" style={{ marginBottom: '2.5rem' }}>
        <img
          src={resolveAssetPath(article.image)}
          alt={article.imageCaption || article.title}
          style={{ filter: 'grayscale(0.35) brightness(0.84)' }}
        />
        {article.imageCaption && <figcaption>{article.imageCaption}</figcaption>}
      </figure>

      <div className={sizeClass} style={{ paddingBottom: '4rem' }}>
        {article.blocks.map((b, i) => {
          if (b.type === 'stage') {
            return (
              <div key={`stage-${i}`} className="sw2304-stage-band">
                <p>{b.text}</p>
              </div>
            );
          }

          const { speaker, line } = parseDialogue(b.text);
          const sideClass = speaker === '乙' ? 'sw2304-line-b' : 'sw2304-line-a';

          return (
            <div key={`dlg-${i}`} className="sw2304-stage-grid">
              <p className={`sw2304-line ${sideClass}`}>
                {speaker && <span className="sw2304-speaker">{speaker}</span>}
                {line}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

PlatformThreeFogStageWorld.editionMeta = {
  articleId: '20261223-04',
  editionBadge: '',
  editionTitle: '荒诞浓雾左右舞台剧本版',
  fullBleed: true,
  surfaceTone: 'dark',
};

export default PlatformThreeFogStageWorld;
