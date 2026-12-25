import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';

function SwissPosterCritiqueWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass =
    fontSize === 'sm' ? 'reader-sm' : fontSize === 'lg' ? 'reader-lg' : 'reader-md';

  return (
    <div className="sw-world-02">
      {/* Radical Swiss Typographic Poster Hero — Full 100vw Impact */}
      <header className="sw02-poster-hero">
        <div className="sw02-bg-watermark" aria-hidden="true">
          100% HUMAN
        </div>

        <div className="sw02-hero-inner">
          <div className="sw02-red-tag">NO AI INSIDE · CULTURAL CRITIQUE · 2026.12.25</div>
          <h1 className="sw02-hero-title">{article.title}</h1>
          <div className="sw02-hero-foot">
            <span className="sw02-hero-sub">{article.subtitle}</span>
            <span className="sw02-hero-author">
              仿 {article.inspiredAuthor} · 33⅓ RPM · SIDE A
            </span>
          </div>
        </div>
      </header>

      {/* Part 1: High-Contrast Swiss Asymmetric Two-Column Spread */}
      <section className="sw02-grid-section">
        <aside className="sw02-side-col">
          <div className="sw02-giant-index" aria-hidden="true">
            02
          </div>
          <p className="sw02-side-caption">
            三年前公司怕粗糙，如今品牌花两千小时把指纹摆上货架。
          </p>
        </aside>

        <article className={`sw02-two-col book-prose ${sizeClass}`}>
          {article.blocks.slice(0, 6).map((b, i) => (
            <p key={`a-${i}`} className={i === 0 ? 'sw02-dropcap' : undefined}>
              {b.text}
            </p>
          ))}
        </article>
      </section>

      {/* Pitch-Black Full-Bleed Statement Band */}
      <section className="sw02-black-band" aria-label="宣言横幅">
        <div className="sw02-black-inner">
          <div className="sw02-red-eyebrow">IRONY OF THE YEAR</div>
          <blockquote className="sw02-black-quote">
            “就像一个在唱片店打工的机器人，一边认真擦拭着黑胶上的灰尘，一边由衷赞叹：人类手指留下的划痕，听起来真不错呀。”
          </blockquote>
        </div>
      </section>

      {/* Part 2: Asymmetric Editorial Plate + Closing Column */}
      <section className="sw02-closing-grid">
        <figure className="sw02-plate">
          <img
            src={resolveAssetPath(article.image)}
            alt={article.imageCaption || article.title}
          />
          <figcaption>{article.imageCaption}</figcaption>
        </figure>

        <article className={`book-prose ${sizeClass}`}>
          {article.blocks.slice(6).map((b, i) => (
            <p key={`b-${i}`}>{b.text}</p>
          ))}
        </article>
      </section>
    </div>
  );
}

SwissPosterCritiqueWorld.editionMeta = {
  articleId: '20261225-02',
  editionBadge: '',
  editionTitle: '瑞士激进红白黑海报版',
  fullBleed: true,
  surfaceTone: 'light',
};

export default SwissPosterCritiqueWorld;
