import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';

function MagdalenaRiverSteamboatWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass =
    fontSize === 'sm' ? 'reader-sm' : fontSize === 'lg' ? 'reader-lg' : 'reader-md';

  return (
    <div className="sw-w2603">
      <header className="sw2603-hero">
        <img
          src={resolveAssetPath(article.image)}
          alt={article.imageCaption || article.title}
          className="sw2603-hero-bg"
        />
        <div className="sw2603-hero-mask" aria-hidden="true" />

        <div className="sw-wide-wrap" style={{ position: 'relative', zIndex: 2, width: '100%' }}>
          <div className="sw2603-kicker">
            MAGDALENA RIVER · 1974–2026 · LAST VOYAGE · NO. 007
          </div>
          <h1 className="sw2603-title" style={{ maxWidth: '22ch', textWrap: 'balance' }}>
            {article.title}
          </h1>
          <p className="sw2603-sub">{article.subtitle}</p>
          <div className="sw2603-meta">
            <span>仿 {article.inspiredAuthor}</span>
            <span>{article.inspiredWork}</span>
            <span className="tabular-nums">{article.wordCount} 字</span>
          </div>
        </div>
      </header>

      {/* Part 1: The decommissioned boat and the old stoker */}
      <article className={`sw-prose-col book-prose ${sizeClass}`}>
        {article.blocks.slice(0, 5).map((b, i) => (
          <p key={`p1-${i}`} className={i === 0 ? 'sw-dropcap' : undefined}>
            {b.text}
          </p>
        ))}
      </article>

      {/* Antique Gold River Interlude */}
      <section className="sw2603-gold-band" aria-label="航行原话">
        <blockquote>
          “铁是有记性的，它一旦习惯了六百度的体温，你突然给它浇上一桶冷水，它就会像个被抛弃的寡妇一样心碎成粉末。”
        </blockquote>
        <cite>—— 老司炉工阿尔瓦罗·梅迪纳</cite>
      </section>

      {/* Part 2: Fifty-two years of letters and breaking into the Caribbean */}
      <article className={`sw-prose-col book-prose ${sizeClass}`}>
        {article.blocks.slice(5).map((b, i) => (
          <p key={`p2-${i}`}>{b.text}</p>
        ))}
      </article>
    </div>
  );
}

MagdalenaRiverSteamboatWorld.editionMeta = {
  articleId: '20261226-03',
  editionBadge: '',
  editionTitle: '热带河口青苔墨金宽银幕版',
  fullBleed: true,
  surfaceTone: 'dark',
};

export default MagdalenaRiverSteamboatWorld;
