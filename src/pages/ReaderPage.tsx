import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import { ArticleBlocks } from '../components/ArticleBlocks';
import { TagChip } from '../components/TagChip';
import { useJournalPreferences } from '../context/useJournalPreferences';
import { EditionColophonFooter, EditionTopBar } from '../editions/EditionChrome';
import { getExperimentalEdition } from '../editions/registry';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { contentRepository } from '../services/contentRepository';
import type { FontSizeMode } from '../types/journal';
import { buildArticleSeo, buildNotFoundSeo } from '../utils/seo';
import { resolveAssetPath } from '../utils/text';
import { NotFoundPage } from './NotFoundPage';

const FONT_SIZE_OPTIONS: { value: FontSizeMode; label: string }[] = [
  { value: 'sm', label: '小' },
  { value: 'md', label: '中' },
  { value: 'lg', label: '大' },
];

export function ReaderPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [craftOpenArticleId, setCraftOpenArticleId] = useState<string | null>(null);
  const {
    theme,
    fontSize,
    setFontSize,
    isBookmarked,
    toggleBookmark,
    rememberArticle,
    showToast,
  } = useJournalPreferences();

  const article = id ? contentRepository.getArticleById(id) : undefined;
  const craftOpen = Boolean(article && craftOpenArticleId === article.id);
  const { prev, next } = id
    ? contentRepository.getAdjacentArticles(id)
    : { prev: null, next: null };

  const seo = useMemo(
    () => (article ? buildArticleSeo(article) : buildNotFoundSeo(id ? `/article/${id}` : '/404')),
    [article, id],
  );
  useDocumentMeta(seo);

  useEffect(() => {
    if (article) {
      rememberArticle(article.id);
    }
  }, [article, rememberArticle]);

  useEffect(() => {
    if (!article || typeof window === 'undefined') return;
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;
      if (event.key === 'Escape') {
        navigate('/');
      } else if (event.key === 'ArrowLeft' && prev) {
        navigate(`/article/${prev.id}`);
      } else if (event.key === 'ArrowRight' && next) {
        navigate(`/article/${next.id}`);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [article, prev, next, navigate]);

  if (!article) {
    return <NotFoundPage />;
  }

  const bookmarked = isBookmarked(article.id);
  const handleCopyLink = async () => {
    if (typeof window === 'undefined') return;
    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast('已复制文章链接');
    } catch {
      showToast('请从地址栏复制链接');
    }
  };

  // Mount bespoke per-article experimental layout if registered
  const experimentalEdition = getExperimentalEdition(article.id);
  if (experimentalEdition) {
    const EditionComponent = experimentalEdition.Component;
    return (
      <div className="reader-page">
        <EditionTopBar
          article={article}
          editionBadge={experimentalEdition.editionBadge}
          fontSize={fontSize}
          bookmarked={bookmarked}
          onSetFontSize={setFontSize}
          onToggleBookmark={() => toggleBookmark(article.id)}
          onCopyLink={handleCopyLink}
        />

        <EditionComponent
          article={article}
          fontSize={fontSize}
          theme={theme}
          bookmarked={bookmarked}
          onSetFontSize={setFontSize}
          onToggleBookmark={() => toggleBookmark(article.id)}
          onCopyLink={handleCopyLink}
        />

        <EditionColophonFooter article={article} prev={prev} next={next} />
      </div>
    );
  }

  // Standard published-book fallback for articles without a bespoke edition
  return (
    <div className="reader-page">
      <div className="reader-measure">
        <div className="reader-top-folio">
          <Link id="reader-back-link" to="/" className="back-link">
            ← 返回目录
          </Link>
          <span className="reader-folio-meta tabular-nums">
            {article.issueNumber} · {article.issueDate}
          </span>
        </div>

        <header className="reader-header">
          <div className="reader-kicker">
            {article.category} · {article.genre}
          </div>
          <h1 className="reader-title">{article.title}</h1>
          <p className="reader-subtitle">{article.subtitle}</p>

          <div className="reader-byline">
            <div className="reader-byline-info">
              <span>
                蓝本 <span className="reader-byline-strong">{article.inspiredAuthor}</span>{' '}
                {article.inspiredWork}
              </span>
              <span className="toc-eyebrow-dot" aria-hidden="true">
                ·
              </span>
              <span className="tabular-nums">{article.wordCount} 字</span>
              <span className="toc-eyebrow-dot" aria-hidden="true">
                ·
              </span>
              <span className="tabular-nums">约 {article.readMinutes} 分钟</span>
            </div>

            <div className="reader-tools">
              <div className="fontsize-group" role="group" aria-label="字号调整">
                <span>字号</span>
                {FONT_SIZE_OPTIONS.map((option) => (
                  <button
                    key={option.value}
                    id={`fontsize-btn-${option.value}`}
                    type="button"
                    className={`tool-btn ${fontSize === option.value ? 'active' : ''}`}
                    aria-pressed={fontSize === option.value}
                    onClick={() => setFontSize(option.value)}
                  >
                    {option.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                id="bookmark-toggle-btn"
                className={`tool-btn ${bookmarked ? 'active' : ''}`}
                aria-pressed={bookmarked}
                onClick={() => toggleBookmark(article.id)}
              >
                {bookmarked ? '已收书签' : '收书签'}
              </button>

              <button
                type="button"
                id="copy-link-btn"
                className="tool-btn"
                onClick={handleCopyLink}
              >
                复制链接
              </button>
            </div>
          </div>
        </header>
      </div>

      <figure className="reader-plate-measure reader-figure">
        <img
          src={resolveAssetPath(article.image)}
          alt={article.imageCaption || article.title}
          className="plate-img"
        />
        {article.imageCaption && (
          <figcaption className="reader-figcaption">{article.imageCaption}</figcaption>
        )}
      </figure>

      <div className="reader-measure">
        <ArticleBlocks
          blocks={article.blocks}
          footnotes={article.footnotes}
          fontSize={fontSize}
        />

        <div className="chapter-end-mark" aria-hidden="true">
          <span className="chapter-end-dot" />
        </div>

        <div className="reader-post-tags" aria-label="文章标签">
          {article.tags.map((tag) => (
            <TagChip key={tag} label={`#${tag}`} to={`/tags/${encodeURIComponent(tag)}`} />
          ))}
        </div>

        {article.craftNotes && (
          <section className="craft-panel" aria-label="文笔溯源">
            <button
              type="button"
              id="toggle-craft-btn"
              className="craft-toggle-btn"
              aria-expanded={craftOpen}
              onClick={() =>
                setCraftOpenArticleId((prevId) => (prevId === article.id ? null : article.id))
              }
            >
              <div>
                <div className="craft-label">文笔溯源</div>
                <div className="craft-heading">
                  仿 {article.inspiredAuthor} {article.inspiredWork}
                </div>
              </div>
              <span className="accent-action" style={{ fontSize: '0.76rem', flexShrink: 0 }}>
                {craftOpen ? '收起' : '展开笔记'}
              </span>
            </button>

            {craftOpen && (
              <div className="craft-body">
                {article.craftNotes.styleTraits && (
                  <p>
                    <strong>文风拆解：</strong>
                    {article.craftNotes.styleTraits}
                  </p>
                )}
                {article.craftNotes.sourceGrounding && (
                  <p>
                    <strong>典范参照：</strong>
                    {article.craftNotes.sourceGrounding}
                  </p>
                )}
                {article.craftNotes.themeRationale && (
                  <p>
                    <strong>本题构思：</strong>
                    {article.craftNotes.themeRationale}
                  </p>
                )}
              </div>
            )}
          </section>
        )}

        {(prev || next) && (
          <nav className="reader-pagination" aria-label="上下篇切换">
            {prev ? (
              <Link to={`/article/${prev.id}`} className="pager-link">
                <div className="pager-label">← 上一篇</div>
                <div className="pager-title">{prev.title}</div>
              </Link>
            ) : (
              <div />
            )}
            {next ? (
              <Link to={`/article/${next.id}`} className="pager-link pager-link-next">
                <div className="pager-label">下一篇 →</div>
                <div className="pager-title">{next.title}</div>
              </Link>
            ) : (
              <div />
            )}
          </nav>
        )}
      </div>
    </div>
  );
}
