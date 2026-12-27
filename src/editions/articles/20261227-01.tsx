import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';

function PeacockSalonMirrorWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass =
    fontSize === 'sm' ? 'reader-sm' : fontSize === 'lg' ? 'reader-lg' : 'reader-md';

  const firstHalf = article.blocks.slice(0, 7);
  const secondHalf = article.blocks.slice(7);

  return (
    <div className="sw-w2701">
      {/* Full-viewport Peacock Glaze & Brass Mirror 55/45 Split Hero */}
      <header className="sw2701-hero">
        <figure className="sw2701-mirror-stage">
          <div className="sw2701-mirror-frame">
            <img
              src={resolveAssetPath(article.image)}
              alt={article.imageCaption || article.title}
            />
          </div>
          {article.imageCaption && (
            <figcaption className="sw2701-photo-caption">{article.imageCaption}</figcaption>
          )}
        </figure>

        <div className="sw2701-hero-copy">
          <div className="sw2701-kicker">NO. 008 · SUNDAY · DECEMBER 27, 2026</div>
          <h1 className="sw2701-title">{article.title}</h1>
          <p className="sw2701-sub">{article.subtitle}</p>
          <div className="sw2701-brass-rule" aria-hidden="true" />
          <p className="sw2701-lead">{article.excerpt}</p>
          <div className="sw2701-meta">
            <span>仿 {article.inspiredAuthor}</span>
            <span>·</span>
            <span>{article.inspiredWork}</span>
            <span>·</span>
            <span className="tabular-nums">{article.wordCount} 字</span>
          </div>
        </div>
      </header>

      {/* Part 1: Warm Terrazzo Ivory Prose Sheet */}
      <section className="sw2701-ivory-sheet">
        <article className={`sw2701-prose book-prose ${sizeClass}`}>
          {firstHalf.map((b, i) => (
            <p key={`p1-${i}`} className={i === 0 ? 'sw2701-dropcap' : undefined}>
              {b.text}
            </p>
          ))}
        </article>
      </section>

      {/* Full-Bleed Peacock Tile & Tarnished Brass Interlude */}
      <section className="sw2701-brass-interlude" aria-label="卷中摘句">
        <div className="sw2701-interlude-inner">
          <div className="sw2701-deco-mark" aria-hidden="true">
            <span />
            <i />
            <span />
          </div>
          <blockquote>
            这金属罩子一落下来，理发馆里的剪刀声、马路上的喇叭声统统退远了。整个二零二六年最后这一个星期天的下午，仿佛就在这只老铝壳罩子底下被临时封锁了起来。
          </blockquote>
          <cite>美华理发馆 · 下午四时 · 孔雀绿瓷砖与热风</cite>
        </div>
      </section>

      {/* Part 2: Closing Ivory Sheet */}
      <section className="sw2701-ivory-sheet sw2701-ivory-closing">
        <article className={`sw2701-prose book-prose ${sizeClass}`}>
          {secondHalf.map((b, i) => (
            <p key={`p2-${i}`}>{b.text}</p>
          ))}
        </article>
      </section>
    </div>
  );
}

PeacockSalonMirrorWorld.editionMeta = {
  articleId: '20261227-01',
  editionBadge: '',
  editionTitle: '孔雀绿瓷砖与旧铜镜厅分屏画册',
  fullBleed: true,
  surfaceTone: 'dark',
};

export default PeacockSalonMirrorWorld;
