import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';

function PitchBlackMoonlightWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass =
    fontSize === 'sm' ? 'reader-sm' : fontSize === 'lg' ? 'reader-lg' : 'reader-md';

  return (
    <div className="sw-world-04">
      {/* Monumental Pitch-Black Negative Space Opening */}
      <header className="sw04-void-hero">
        <div className="sw04-moon-glow" aria-hidden="true" />
        <div className="sw04-void-inner">
          <div className="sw04-kicker">COMALA ECHO · 仿 {article.inspiredAuthor}</div>
          <h1 className="sw04-monument-title">
            <span>灰盐镇的</span>
            <span className="sw04-title-drift">十二月没有雪</span>
          </h1>
          <p className="sw04-void-epigraph">“身子没回来，念头早回来了。”</p>
        </div>
      </header>

      {/* Polyphonic Spatial Typography in Vast Dark Negative Space */}
      <section className={`sw04-polyphony book-prose ${sizeClass}`}>
        {article.blocks.slice(0, 14).map((block, idx) => {
          if (block.type === 'interlude') {
            return (
              <aside key={`g-${idx}`} className="sw04-ghost-voice">
                <p>{block.text}</p>
              </aside>
            );
          }
          return (
            <p key={`l-${idx}`} className="sw04-living-voice">
              {block.text}
            </p>
          );
        })}
      </section>

      {/* Full-Bleed Silver-Gelatin Film Still */}
      <figure className="sw04-fullbleed-still">
        <img
          src={resolveAssetPath(article.image)}
          alt={article.imageCaption || article.title}
        />
        <figcaption>{article.imageCaption}</figcaption>
      </figure>

      {/* Closing Moonlit Cinema Voices */}
      <section className={`sw04-polyphony book-prose ${sizeClass}`}>
        {article.blocks.slice(14).map((block, i) => {
          const idx = i + 14;
          const isSpectral = idx === 16 || idx === 19;
          return (
            <p key={`e-${idx}`} className={isSpectral ? 'sw04-spectral-line' : 'sw04-living-voice'}>
              {block.text}
            </p>
          );
        })}
      </section>
    </div>
  );
}

PitchBlackMoonlightWorld.editionMeta = {
  articleId: '20261225-04',
  editionBadge: '',
  editionTitle: '极黑月光荒漠电影空间',
  fullBleed: true,
  surfaceTone: 'dark',
};

export default PitchBlackMoonlightWorld;
