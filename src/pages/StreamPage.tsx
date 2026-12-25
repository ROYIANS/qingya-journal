import { useMemo, useState } from 'react';
import { Link } from 'react-router';
import { ChronoList } from '../components/ChronoList';
import { SITE_CONFIG } from '../config/site';
import { useJournalPreferences } from '../context/useJournalPreferences';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useUtcCountdown } from '../hooks/useUtcCountdown';
import { contentRepository } from '../services/contentRepository';
import type { CategoryFilter } from '../types/journal';
import { buildHomeSeo } from '../utils/seo';
import { parseDateParts, parseIssueNumericOrder, resolveAssetPath } from '../utils/text';

export function StreamPage() {
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');
  const [activeTag, setActiveTag] = useState<string>('');
  const [coverIssueIdx, setCoverIssueIdx] = useState<number>(0);
  const { isBookmarked } = useJournalPreferences();
  const countdown = useUtcCountdown();

  const seo = useMemo(() => buildHomeSeo(), []);
  useDocumentMeta(seo);

  const issues = contentRepository.getIssues();
  const safeCoverIdx = Math.min(Math.max(0, coverIssueIdx), Math.max(0, issues.length - 1));
  const activeCoverIssue = issues[safeCoverIdx];
  const allArticles = contentRepository.getAllArticles();

  const tradCount = useMemo(
    () => allArticles.filter((article) => article.category === '传统文体').length,
    [allArticles],
  );
  const expCount = useMemo(
    () => allArticles.filter((article) => article.category === '实验文体').length,
    [allArticles],
  );
  const bookmarkCount = useMemo(
    () => allArticles.filter((article) => isBookmarked(article.id)).length,
    [allArticles, isBookmarked],
  );

  const isDefaultAllView = categoryFilter === 'all' && !activeTag;

  const filteredArticles = useMemo(
    () =>
      allArticles.filter((article) => {
        if (activeTag && !article.tags.includes(activeTag)) return false;
        if (categoryFilter === 'bookmarks') return isBookmarked(article.id);
        if (categoryFilter !== 'all') return article.category === categoryFilter;
        return true;
      }),
    [allArticles, activeTag, categoryFilter, isBookmarked],
  );

  const activeCoverIssueNumber = activeCoverIssue?.issueNumber ?? '';
  const coverIssueArticles = useMemo(
    () =>
      activeCoverIssueNumber
        ? allArticles.filter((article) => article.issueNumber === activeCoverIssueNumber)
        : [],
    [allArticles, activeCoverIssueNumber],
  );

  const coverArticle = coverIssueArticles[0];
  const coverDateParts = parseDateParts(activeCoverIssue?.date || '');
  const issueNumStr = activeCoverIssue
    ? String(parseIssueNumericOrder(activeCoverIssue.issueNumber)).padStart(3, '0')
    : '001';

  const resetFilters = () => {
    setCategoryFilter('all');
    setActiveTag('');
    setCoverIssueIdx(0);
  };

  const handleSelectTag = (tag: string) => {
    setActiveTag((prev) => (prev === tag ? '' : tag));
  };

  return (
    <div>
      {isDefaultAllView && activeCoverIssue && coverArticle ? (
        <section className="mag-cover-stage" aria-label="期刊封面展台">
          <div className="mag-cover-sheet">
            <div className="mag-cover-toprow">
              <h1 className="mag-cover-wordmark">{SITE_CONFIG.name}</h1>
              <div className="mag-cover-issueno">
                <span className="mag-cover-issueno-big tabular-nums">{issueNumStr}</span>
                <span className="mag-cover-issueno-sub">QINGYA JOURNAL</span>
              </div>
            </div>

            <Link
              to={`/article/${coverArticle.id}`}
              className="mag-cover-artlink"
              aria-label={`展阅本期卷首篇《${coverArticle.title}》`}
            >
              <img
                src={resolveAssetPath(coverArticle.image)}
                alt={coverArticle.imageCaption || coverArticle.title}
                className="mag-cover-artimg"
              />
              <div className="mag-cover-seal" aria-hidden="true">
                <span className="mag-cover-seal-num tabular-nums">{issueNumStr}</span>
                <span className="mag-cover-seal-txt">{coverIssueArticles.length} 篇</span>
              </div>
            </Link>

            <div className="mag-cover-bottom">
              <div className="mag-cover-dateblock">
                <span className="mag-cover-daynum tabular-nums">{coverDateParts.day}</span>
                <span className="mag-cover-ym tabular-nums">{coverDateParts.ym}</span>
              </div>

              <div className="mag-cover-tagline">
                <div className="mag-cover-tagline-title">{activeCoverIssue.displayDate}</div>
                <p className="mag-cover-tagline-note">{activeCoverIssue.editorNote}</p>
              </div>

              <nav className="mag-cover-index" aria-label="本期封面篇目">
                {coverIssueArticles.map((art) => (
                  <Link
                    key={art.id}
                    to={`/article/${art.id}`}
                    className="mag-cover-index-item"
                  >
                    <span className="mag-cover-index-title">{art.title}</span>
                    <span className="mag-cover-index-author">{art.inspiredAuthor}</span>
                  </Link>
                ))}
              </nav>
            </div>

            {issues.length > 1 && (
              <div className="mag-cover-flipper" role="group" aria-label="翻阅各期封面">
                <button
                  type="button"
                  className="mag-flip-btn"
                  disabled={safeCoverIdx >= issues.length - 1}
                  onClick={() => setCoverIssueIdx((i) => Math.min(issues.length - 1, i + 1))}
                >
                  ← 翻看往期
                </button>
                <div className="mag-flip-dots">
                  {issues.map((iss, idx) => (
                    <button
                      key={iss.issueNumber}
                      type="button"
                      className={`mag-flip-pill tabular-nums ${idx === safeCoverIdx ? 'active' : ''}`}
                      onClick={() => setCoverIssueIdx(idx)}
                    >
                      {iss.issueNumber.replace('NO. ', '')}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  className="mag-flip-btn"
                  disabled={safeCoverIdx <= 0}
                  onClick={() => setCoverIssueIdx((i) => Math.max(0, i - 1))}
                >
                  更新一期 →
                </button>
              </div>
            )}
          </div>

          <div className="masthead-meta" style={{ marginTop: '1.35rem' }}>
            <span>
              共 {issues.length} 期 · 收录 {allArticles.length} 篇
            </span>
            <span>
              下期更新{' '}
              <span id="countdown-text" className="tabular-nums meta-emphasis">
                {countdown}
              </span>
            </span>
          </div>

          <div className="category-filters" role="group" aria-label="文体筛选">
            <button
              type="button"
              id="filter-all"
              className="filter-item active"
              onClick={resetFilters}
            >
              全部 ({allArticles.length})
            </button>
            <button
              type="button"
              id="filter-trad"
              className="filter-item"
              onClick={() => {
                setCategoryFilter('传统文体');
                setActiveTag('');
              }}
            >
              传统 ({tradCount})
            </button>
            <button
              type="button"
              id="filter-exp"
              className="filter-item"
              onClick={() => {
                setCategoryFilter('实验文体');
                setActiveTag('');
              }}
            >
              实验 ({expCount})
            </button>
            <button
              type="button"
              id="filter-bookmarks"
              className="filter-item"
              onClick={() => {
                setCategoryFilter('bookmarks');
                setActiveTag('');
              }}
            >
              书签 ({bookmarkCount})
            </button>
          </div>
        </section>
      ) : (
        <section className="masthead">
          <button
            type="button"
            id="masthead-home"
            className="masthead-title-btn"
            onClick={resetFilters}
            aria-label="重置筛选并返回全部目录"
          >
            <h1 className="masthead-title">{SITE_CONFIG.name}</h1>
            <span className="masthead-seal-dot" aria-hidden="true" />
          </button>

          <div className="masthead-subtitle">{SITE_CONFIG.englishSubtitle}</div>

          <div className="category-filters" role="group" aria-label="文体筛选">
            <button
              type="button"
              id="filter-all"
              className="filter-item"
              onClick={resetFilters}
            >
              全部 ({allArticles.length})
            </button>
            <button
              type="button"
              id="filter-trad"
              className={`filter-item ${categoryFilter === '传统文体' ? 'active' : ''}`}
              onClick={() => {
                setCategoryFilter('传统文体');
                setActiveTag('');
              }}
            >
              传统 ({tradCount})
            </button>
            <button
              type="button"
              id="filter-exp"
              className={`filter-item ${categoryFilter === '实验文体' ? 'active' : ''}`}
              onClick={() => {
                setCategoryFilter('实验文体');
                setActiveTag('');
              }}
            >
              实验 ({expCount})
            </button>
            <button
              type="button"
              id="filter-bookmarks"
              className={`filter-item ${categoryFilter === 'bookmarks' ? 'active' : ''}`}
              onClick={() => {
                setCategoryFilter('bookmarks');
                setActiveTag('');
              }}
            >
              书签 ({bookmarkCount})
            </button>
          </div>

          {activeTag && (
            <div className="active-tag-banner">
              <span>
                当前标签：<strong>#{activeTag}</strong>（{filteredArticles.length} 篇）
              </span>
              <button
                type="button"
                id="clear-tag-btn"
                className="accent-action"
                onClick={() => setActiveTag('')}
              >
                清除
              </button>
            </div>
          )}
        </section>
      )}

      <ChronoList
        articles={filteredArticles}
        activeTag={activeTag}
        groupByIssue={isDefaultAllView}
        onSelectTag={handleSelectTag}
        onResetFilters={resetFilters}
      />
    </div>
  );
}
