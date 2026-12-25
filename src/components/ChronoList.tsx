import { Fragment, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { SITE_CONFIG } from '../config/site';
import type { Article } from '../types/journal';
import { parseDateParts, resolveAssetPath } from '../utils/text';
import { TagChip } from './TagChip';

interface ChronoListProps {
  articles: Article[];
  activeTag?: string;
  onSelectTag?: (tag: string) => void;
  onResetFilters?: () => void;
}

export function ChronoList({
  articles,
  activeTag = '',
  onSelectTag,
  onResetFilters,
}: ChronoListProps) {
  const listKey = articles.map((a) => a.id).join(',');
  const [pagination, setPagination] = useState<{ key: string; count: number }>({
    key: listKey,
    count: SITE_CONFIG.pageSize,
  });
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  const visibleCount = pagination.key === listKey ? pagination.count : SITE_CONFIG.pageSize;
  const remaining = Math.max(0, articles.length - visibleCount);

  useEffect(() => {
    if (remaining <= 0 || typeof IntersectionObserver === 'undefined') return;
    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setPagination((prev) => ({
            key: listKey,
            count: (prev.key === listKey ? prev.count : SITE_CONFIG.pageSize) + SITE_CONFIG.pageSize,
          }));
        }
      },
      { rootMargin: '220px 0px' },
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [remaining, listKey]);

  if (articles.length === 0) {
    return (
      <div className="empty-state">
        <p className="empty-state-text">当前筛选下暂无篇目</p>
        {onResetFilters && (
          <button
            type="button"
            id="reset-filters-btn"
            className="accent-action"
            style={{ fontSize: '0.75rem' }}
            onClick={onResetFilters}
          >
            查看全部篇目
          </button>
        )}
      </div>
    );
  }

  const visibleArticles = articles.slice(0, visibleCount);

  return (
    <section aria-label="篇目列表">
      <div className="chrono-list">
        {visibleArticles.map((art, idx) => {
          const { ym, day } = parseDateParts(art.issueDate);
          const prevYm = idx > 0 ? parseDateParts(visibleArticles[idx - 1].issueDate).ym : '';
          const showYm = Boolean(ym && ym !== prevYm);
          const articleUrl = `/article/${art.id}`;

          return (
            <Fragment key={art.id}>
              {showYm && (
                <div className="month-heading">
                  <span className="month-heading-label tabular-nums">{ym}</span>
                </div>
              )}

              <article className="stream-row">
                <div className="stream-col-date">
                  <span className="stream-genre">{art.genre}</span>
                  <time dateTime={art.issueDate} className="stream-day tabular-nums">
                    {day}
                  </time>
                </div>

                <div className="stream-col-body">
                  <Link to={articleUrl} className="stream-title-link">
                    <h2 className="stream-title">{art.title}</h2>
                  </Link>

                  <div className="stream-meta">
                    <span>
                      仿 <span className="stream-meta-author">{art.inspiredAuthor}</span>
                    </span>
                    <span className="stream-meta-dot" aria-hidden="true">
                      ·
                    </span>
                    <span className="tabular-nums">{art.readMinutes}min</span>
                    <span className="stream-meta-dot" aria-hidden="true">
                      ·
                    </span>
                    <div className="stream-tags">
                      {art.tags.map((tag) =>
                        onSelectTag ? (
                          <TagChip
                            key={tag}
                            label={tag}
                            active={activeTag === tag}
                            onClick={() => onSelectTag(tag)}
                          />
                        ) : (
                          <TagChip
                            key={tag}
                            label={tag}
                            active={activeTag === tag}
                            to={`/tags/${encodeURIComponent(tag)}`}
                          />
                        ),
                      )}
                    </div>
                  </div>

                  <Link to={articleUrl} className="stream-excerpt">
                    {art.excerpt}
                  </Link>
                </div>

                <div className="stream-col-plate">
                  <Link to={articleUrl} className="plate-frame" aria-label={`阅读《${art.title}》`}>
                    <img
                      src={resolveAssetPath(art.image)}
                      alt={art.imageCaption || art.title}
                      loading="lazy"
                      className="plate-img"
                    />
                  </Link>
                </div>
              </article>
            </Fragment>
          );
        })}
      </div>

      {remaining > 0 ? (
        <div ref={sentinelRef} className="list-loader">
          <button
            type="button"
            id="load-more-btn"
            className="load-more-btn"
            onClick={() =>
              setPagination((prev) => ({
                key: listKey,
                count:
                  (prev.key === listKey ? prev.count : SITE_CONFIG.pageSize) + SITE_CONFIG.pageSize,
              }))
            }
          >
            继续展阅（剩余 {remaining} 篇）
          </button>
        </div>
      ) : (
        <div className="list-end-mark">— 已展阅全部 {articles.length} 篇 —</div>
      )}
    </section>
  );
}
