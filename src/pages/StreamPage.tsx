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
import { resolveAssetPath } from '../utils/text';

export function StreamPage() {
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');
  const [activeTag, setActiveTag] = useState<string>('');
  const { isBookmarked } = useJournalPreferences();
  const countdown = useUtcCountdown();

  const seo = useMemo(() => buildHomeSeo(), []);
  useDocumentMeta(seo);

  const issues = contentRepository.getIssues();
  const latestIssue = issues[0];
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

  // In the default full view, elevate the latest issue's editor note & opening essay as a book frontispiece.
  const leadArticle = isDefaultAllView ? filteredArticles[0] : undefined;
  const listArticles = leadArticle ? filteredArticles.slice(1) : filteredArticles;

  const resetFilters = () => {
    setCategoryFilter('all');
    setActiveTag('');
  };

  const handleSelectTag = (tag: string) => {
    setActiveTag((prev) => (prev === tag ? '' : tag));
  };

  return (
    <div>
      <section className="masthead">
        {latestIssue && (
          <div className="masthead-issue-kicker">
            {latestIssue.issueNumber} · {latestIssue.displayDate}
          </div>
        )}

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

        <div className="masthead-meta">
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
            className={`filter-item ${categoryFilter === 'all' && !activeTag ? 'active' : ''}`}
            onClick={() => {
              setCategoryFilter('all');
              setActiveTag('');
            }}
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

      {isDefaultAllView && latestIssue && leadArticle && (
        <section className="frontispiece" aria-label="当期卷首">
          {latestIssue.editorNote && (
            <div className="editor-note-box">
              <div className="editor-note-head">
                <span className="editor-note-label">卷首语</span>
                <span className="editor-note-issue">
                  {latestIssue.issueNumber} · {latestIssue.displayDate}
                </span>
              </div>
              <p className="editor-note-text">{latestIssue.editorNote}</p>
            </div>
          )}

          <article className="lead-feature">
            <Link
              to={`/article/${leadArticle.id}`}
              className="lead-plate-link"
              aria-label={`阅读卷首篇《${leadArticle.title}》`}
            >
              <img
                src={resolveAssetPath(leadArticle.image)}
                alt={leadArticle.imageCaption || leadArticle.title}
                className="lead-plate-img"
              />
            </Link>

            <div className="lead-content">
              <div className="lead-kicker">
                <span className="lead-badge">卷首篇</span>
                <span className="toc-eyebrow-dot" aria-hidden="true">
                  ·
                </span>
                <span>{leadArticle.genre}</span>
                <span className="toc-eyebrow-dot" aria-hidden="true">
                  ·
                </span>
                <span className="tabular-nums">约 {leadArticle.readMinutes} 分钟</span>
              </div>

              <Link to={`/article/${leadArticle.id}`}>
                <h2 className="lead-title">{leadArticle.title}</h2>
              </Link>

              <div className="lead-meta">
                仿 <span className="lead-meta-strong">{leadArticle.inspiredAuthor}</span>{' '}
                {leadArticle.inspiredWork}
              </div>

              <Link to={`/article/${leadArticle.id}`} className="lead-excerpt">
                {leadArticle.excerpt}
              </Link>
            </div>
          </article>
        </section>
      )}

      <ChronoList
        articles={listArticles}
        activeTag={activeTag}
        groupByIssue={isDefaultAllView}
        skipIssueHeaderFor={leadArticle ? leadArticle.issueNumber : ''}
        startingIndexOffset={leadArticle ? 1 : 0}
        onSelectTag={handleSelectTag}
        onResetFilters={resetFilters}
      />
    </div>
  );
}
