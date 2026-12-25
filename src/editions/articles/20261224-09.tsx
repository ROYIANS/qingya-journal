import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';

function AnnualWrappedCritiqueWorld({ article, fontSize }: ExperimentalEditionProps) {
  const sizeClass =
    fontSize === 'sm' ? 'reader-sm' : fontSize === 'lg' ? 'reader-lg' : 'reader-md';

  return (
    <div>
      <header className="sw-w2409-top">
        <div className="sw-wide-wrap">
          <div className="sw-kicker" style={{ color: '#FF4D2E' }}>
            WRAPPED CULTURE CRITIQUE · 2026.12.24
          </div>
          <h1 className="sw-display-title" style={{ maxWidth: '24ch', textWrap: 'balance' }}>
            {article.title}
          </h1>
          <p className="sw-sub">{article.subtitle}</p>
          <div className="sw-meta-line">
            <span>仿 {article.inspiredAuthor}</span>
            <span>{article.genre}</span>
            <span className="tabular-nums">{article.wordCount} 字</span>
          </div>
        </div>

        <div className="sw2409-metrics" aria-label="被算法定义的荒诞数字">
          <div>
            <div className="sw2409-stat-num tabular-nums">92%</div>
            <p className="sw2409-stat-cap">
              被外卖软件封为“碳水忠实拥护者”，实则是三十顿开会拖到两点后的凑合。
            </p>
          </div>
          <div>
            <div className="sw2409-stat-num tabular-nums">43</div>
            <p className="sw2409-stat-cap">
              份微辣黄焖鸡，记录了最低起送价，却从未记录任何一晚的疲惫。
            </p>
          </div>
          <div>
            <div className="sw2409-stat-num tabular-nums">14</div>
            <p className="sw2409-stat-cap">
              遍凌晨三点的民谣循环——不是缠绵心事，只是发烧三十八度五昏睡没关耳机。
            </p>
          </div>
        </div>
      </header>

      <section className="sw-w2409-paper">
        <article className={`sw-two-col book-prose ${sizeClass}`}>
          {article.blocks.slice(0, 5).map((b, i) => (
            <p key={`p1-${i}`} className={i === 0 ? 'sw-dropcap' : undefined}>
              {b.text}
            </p>
          ))}
        </article>

        <figure className="sw-full-plate" style={{ margin: '2rem 0' }}>
          <img
            src={resolveAssetPath(article.image)}
            alt={article.imageCaption || article.title}
          />
          {article.imageCaption && <figcaption>{article.imageCaption}</figcaption>}
        </figure>

        <article className={`sw-two-col book-prose ${sizeClass}`}>
          {article.blocks.slice(5).map((b, i) => (
            <p key={`p2-${i}`}>{b.text}</p>
          ))}
        </article>
      </section>
    </div>
  );
}

AnnualWrappedCritiqueWorld.editionMeta = {
  articleId: '20261224-09',
  editionBadge: '',
  editionTitle: '暗黑数据墙与清醒白纸版',
  fullBleed: true,
  surfaceTone: 'light',
};

export default AnnualWrappedCritiqueWorld;
