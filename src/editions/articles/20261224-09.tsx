import { useState } from 'react';
import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';

const METRICS = [
  {
    num: '14 遍',
    algo: '深夜三点单曲循环 · 荣获「灵魂听众」徽章',
    human: '其实是那天失眠焦虑，忘了关播放器。',
  },
  {
    num: '43 顿',
    algo: '击败全市 92% · 荣获「碳水忠实拥护者」',
    human: '其中至少三十顿是在加班工位草草咽下的黄焖鸡。',
  },
  {
    num: '100%',
    algo: '全年活跃进度条已生成 · 点击分享高光时刻',
    human: '把具体的人拧干成数字，只剩下廉价的自我感动。',
  },
];

function AnnualSummaryEdition({ article, fontSize }: ExperimentalEditionProps) {
  const [honestMode, setHonestMode] = useState(false);
  const sizeClass =
    fontSize === 'sm' ? 'reader-sm' : fontSize === 'lg' ? 'reader-lg' : 'reader-md';

  return (
    <div>
      <header style={{ marginBottom: '2.25rem' }}>
        <div className="ed-wrapped-deck">
          <div className="ed-exchange-head" style={{ marginBottom: 0 }}>
            <span className="ed-mini-label">2026 年度总结（反讽样本）</span>
            <div className="ed-perspective-tabs">
              <button
                type="button"
                className={`ed-persp-btn ${!honestMode ? 'active' : ''}`}
                onClick={() => setHonestMode(false)}
              >
                算法勋章视角
              </button>
              <button
                type="button"
                className={`ed-persp-btn ${honestMode ? 'active' : ''}`}
                onClick={() => setHonestMode(true)}
              >
                清醒人话视角
              </button>
            </div>
          </div>

          <div className="ed-wrapped-cards">
            {METRICS.map((m) => (
              <div key={m.num} className="ed-wrapped-card">
                <div className="ed-wrapped-num tabular-nums">{m.num}</div>
                <div className="ed-wrapped-label">{honestMode ? m.human : m.algo}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="ed-tin-kicker">
          <span>{article.genre}</span>
          <span>·</span>
          <span>仿 {article.inspiredAuthor}</span>
        </div>
        <h1 className="ed-critique-title">{article.title}</h1>
        <p className="ed-critique-sub">{article.subtitle}</p>
      </header>

      <article className={`ed-critique-cols book-prose ${sizeClass}`}>
        {article.blocks.slice(0, 5).map((b, i) => (
          <p key={`w1-${i}`} className={i === 0 ? 'ed-dropcap' : undefined}>
            {b.text}
          </p>
        ))}
      </article>

      <figure className="reader-plate-measure reader-figure" style={{ margin: '2.5rem auto' }}>
        <img
          src={resolveAssetPath(article.image)}
          alt={article.imageCaption || article.title}
          className="plate-img"
        />
        <figcaption className="reader-figcaption">{article.imageCaption}</figcaption>
      </figure>

      <article className={`reader-measure book-prose ${sizeClass}`}>
        {article.blocks.slice(5).map((b, i) => (
          <p key={`w2-${i}`}>{b.text}</p>
        ))}
      </article>
    </div>
  );
}

AnnualSummaryEdition.editionMeta = {
  articleId: '20261224-09',
  editionBadge: '实验版 · 反讽年度报告',
  editionTitle: '算法勋章对照双栏版',
};

export default AnnualSummaryEdition;
