import { Fragment, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { SITE_CONFIG } from '../config/site';
import { hasExperimentalEdition } from '../editions/registry';
import type { Article } from '../types/journal';
import { resolveAssetPath } from '../utils/text';

interface ChronoListProps {
  articles: Article[];
  activeTag?: string;
  groupByIssue?: boolean;
  skipIssueHeaderFor?: string;
  startingIndexOffset?: number;
  onSelectTag?: (tag: string) => void;
  onResetFilters?: () => void;
}

export function ChronoList({
  articles,
  activeTag = '',
  groupByIssue = true,
  skipIssueHeaderFor = '',
  startingIndexOffset = 0,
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
            count:
              (prev.key === listKey ? prev.count : SITE_CONFIG.pageSize) + SITE_CONFIG.pageSize,
          }));
        }
      },
      { rootMargin: '240px 0px' },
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
            style={{ fontSize: '0.78rem' }}
            onClick={onResetFilters}
          >
            查看全部篇目
          </button>
        )}
      </div>
    );
  }

  const visibleArticles = articles.slice(0, visibleCount);

  // Precompute per-issue ordinal numbers purely (zero render mutation)
  const itemMeta = visibleArticles.map((art, idx) => {
    const prevArt = idx > 0 ? visibleArticles[idx - 1] : null;
    const isNewIssue = !prevArt || prevArt.issueNumber !== art.issueNumber;
    const showIssueHeading =
      groupByIssue && isNewIssue && art.issueNumber !== skipIssueHeaderFor;

    let ordinalInIssue = 1;
    for (let j = idx - 1; j >= 0 && visibleArticles[j].issueNumber === art.issueNumber; j -= 1) {
      ordinalInIssue += 1;
    }
    if (art.issueNumber === skipIssueHeaderFor) {
      ordinalInIssue += startingIndexOffset;
    }

    return {
      art,
      showIssueHeading,
      ordinalLabel: String(ordinalInIssue).padStart(2, '0'),
    };
  });

  return (
    <section aria-label="篇目目录">
      <div className="toc-list">
        {itemMeta.map(({ art, showIssueHeading, ordinalLabel }) => {
          const articleUrl = `/article/${art.id}`;

          return (
            <Fragment key={art.id}>
              {showIssueHeading && (
                <div className="issue-divider-head">
                  <div className="issue-divider-top">
                    <span className="issue-folio-num tabular-nums">{art.issueNumber}</span>
                    <span className="issue-folio-date">{art.issueDisplayDate}</span>
                  </div>
                  {art.issueEditorNote && (
                    <p className="issue-folio-note">{art.issueEditorNote}</p>
                  )}
                </div>
              )}

              <article className="toc-row">
                <div className="toc-index-col tabular-nums" aria-hidden="true">
                  {ordinalLabel}
                </div>

                <div className="toc-body">
                  <div className="toc-eyebrow">
                    {hasExperimentalEdition(art.id) && (
                      <span className="toc-exp-dot">实验版</span>
                    )}
                    <span>{art.genre}</span>
                    <span className="toc-eyebrow-dot" aria-hidden="true">
                      ·
                    </span>
                    <span className="toc-author">仿 {art.inspiredAuthor}</span>
                    {!groupByIssue && (
                      <>
                        <span className="toc-eyebrow-dot" aria-hidden="true">
                          ·
                        </span>
                        <time dateTime={art.issueDate} className="tabular-nums">
                          {art.issueDate}
                        </time>
                      </>
                    )}
                  </div>

                  <Link to={articleUrl} className="toc-title-link">
                    <h2 className="toc-title">{art.title}</h2>
                  </Link>

                  <Link to={articleUrl} className="toc-excerpt">
                    {art.excerpt}
                  </Link>

                  <div className="toc-foot">
                    <span className="tabular-nums">约 {art.readMinutes} 分钟</span>
                    {art.tags.slice(0, 3).map((tag) =>
                      onSelectTag ? (
                        <button
                          key={tag}
                          type="button"
                          className={`toc-inline-tag ${activeTag === tag ? 'active' : ''}`}
                          onClick={() => onSelectTag(tag)}
                        >
                          #{tag}
                        </button>
                      ) : (
                        <Link
                          key={tag}
                          to={`/tags/${encodeURIComponent(tag)}`}
                          className={`toc-inline-tag ${activeTag === tag ? 'active' : ''}`}
                        >
                          #{tag}
                        </Link>
                      ),
                    )}
                  </div>
                </div>

                <Link
                  to={articleUrl}
                  className="toc-thumb-link"
                  aria-label={`阅读《${art.title}》`}
                >
                  <img
                    src={resolveAssetPath(art.image)}
                    alt={art.imageCaption || art.title}
                    loading="lazy"
                    className="toc-thumb-img"
                  />
                </Link>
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
        <div className="list-end-mark">— 全卷展阅毕 · 共 {articles.length + startingIndexOffset} 篇 —</div>
      )}
    </section>
  );
}
