import { useState } from 'react';
import { resolveAssetPath } from '../../utils/text';
import type { ExperimentalEditionProps } from '../types';

const RITUAL_TASKS = [
  '提前预定装修精致但听不清彼此说话的餐馆',
  '饭前先给每一道菜拍照发朋友圈',
  '在红字格子里按时交换标准祝福语',
  '把这一晚过成“值得记住的样子”',
];

function CalendarScheduleEdition({ article, fontSize }: ExperimentalEditionProps) {
  const [crossed, setCrossed] = useState<number[]>([0, 2]);
  const sizeClass =
    fontSize === 'sm' ? 'reader-sm' : fontSize === 'lg' ? 'reader-lg' : 'reader-md';

  const toggleItem = (idx: number) => {
    setCrossed((prev) =>
      prev.includes(idx) ? prev.filter((item) => item !== idx) : [...prev, idx],
    );
  };

  return (
    <div className="reader-measure">
      <header className="ed-cal-opening">
        <div className="ed-cal-leaf" aria-hidden="true">
          <div className="ed-cal-ym tabular-nums">2026 · 12</div>
          <div className="ed-cal-day tabular-nums">24</div>
          <div className="ed-cal-tag">红字日历 · 平安夜</div>
        </div>
        <div>
          <div className="ed-tin-kicker">
            <span>{article.genre}</span>
            <span>·</span>
            <span>仿 {article.inspiredAuthor}</span>
          </div>
          <h1 className="reader-title">{article.title}</h1>
          <p className="reader-subtitle">{article.subtitle}</p>
        </div>
      </header>

      <article className={`book-prose ${sizeClass}`}>
        {article.blocks.slice(0, 3).map((b, i) => (
          <p key={`a-${i}`}>{b.text}</p>
        ))}

        <aside className="ed-checklist-box" aria-label="节日隐形任务清单">
          <div className="ed-buttons-header" style={{ marginBottom: 0 }}>
            <span className="ed-mini-label">红字格子里的隐形排期表</span>
            <span className="ed-mini-sub">轻触划掉不想照办的那一项</span>
          </div>
          <div className="ed-checklist-items">
            {RITUAL_TASKS.map((task, idx) => {
              const isStruck = crossed.includes(idx);
              return (
                <button
                  key={task}
                  type="button"
                  className={`ed-check-btn ${isStruck ? 'struck' : ''}`}
                  onClick={() => toggleItem(idx)}
                >
                  <span>{isStruck ? '×' : '○'}</span>
                  <span>{task}</span>
                </button>
              );
            })}
          </div>
        </aside>

        <figure className="reader-figure" style={{ marginTop: '2rem' }}>
          <img
            src={resolveAssetPath(article.image)}
            alt={article.imageCaption || article.title}
            className="plate-img"
          />
          <figcaption className="reader-figcaption">{article.imageCaption}</figcaption>
        </figure>

        {article.blocks.slice(3).map((b, i) => (
          <p key={`b-${i}`}>{b.text}</p>
        ))}
      </article>
    </div>
  );
}

CalendarScheduleEdition.editionMeta = {
  articleId: '20261224-07',
  editionBadge: '实验版 · 红字撕页台历',
  editionTitle: '红字日历与划掉清单版',
};

export default CalendarScheduleEdition;
