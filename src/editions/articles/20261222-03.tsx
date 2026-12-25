import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';

const ELEVATIONS = ['+120m', '+150m', '+180m', '+210m', '+240m'];
const SHIFT_CLASSES = ['', 'sw2203-shift-1', 'sw2203-shift-2', 'sw2203-shift-1', ''];

function SalviaSaltCityWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass =
    fontSize === 'sm' ? 'reader-sm' : fontSize === 'lg' ? 'reader-lg' : 'reader-md';

  return (
    <div className="sw-w2203">
      <header className="sw2203-hero">
        <div className="sw-wide-wrap">
          <div className="sw-kicker">CITIES &amp; ECHOES · 30-YEAR ACOUSTIC SHAFT</div>
          <h1 className="sw-display-title">{article.title}</h1>
          <p className="sw-sub">{article.subtitle}</p>
          <div className="sw-meta-line">
            <span>仿 {article.inspiredAuthor}</span>
            <span>{article.inspiredWork}</span>
            <span className="tabular-nums">{article.wordCount} 字</span>
          </div>
        </div>
      </header>

      <figure className="sw-full-plate" style={{ marginBottom: '2.5rem' }}>
        <img
          src={resolveAssetPath(article.image)}
          alt={article.imageCaption || article.title}
        />
        {article.imageCaption && <figcaption>{article.imageCaption}</figcaption>}
      </figure>

      <section style={{ paddingBottom: '4.5rem' }} aria-label="盐矿风道悬挑阶梯正文">
        {article.blocks.map((b, i) => {
          const elev = ELEVATIONS[i] ?? `+${120 + i * 30}m`;
          const shift = SHIFT_CLASSES[i % SHIFT_CLASSES.length];
          return (
            <div key={`tier-${i}`} className={`sw2203-tier ${shift}`}>
              <div className="sw2203-elev tabular-nums" aria-hidden="true">
                {elev}
              </div>
              <div className={`book-prose ${sizeClass}`}>
                <p className={i === 0 ? 'sw-dropcap' : undefined}>{b.text}</p>
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}

SalviaSaltCityWorld.editionMeta = {
  articleId: '20261222-03',
  editionBadge: '',
  editionTitle: '盐白天光悬挑阶梯城市志',
  fullBleed: true,
  surfaceTone: 'light',
};

export default SalviaSaltCityWorld;
