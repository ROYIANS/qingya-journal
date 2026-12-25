import { useState } from 'react';
import { Link } from 'react-router';
import { BusuanziStat } from '../components/BusuanziStat';
import { GiscusComments } from '../components/GiscusComments';
import { TagChip } from '../components/TagChip';
import type { Article, FontSizeMode } from '../types/journal';

const FONT_SIZE_OPTIONS: { value: FontSizeMode; label: string }[] = [
  { value: 'sm', label: '小' },
  { value: 'md', label: '中' },
  { value: 'lg', label: '大' },
];

interface EditionTopBarProps {
  article: Article;
  editionBadge?: string;
  fontSize: FontSizeMode;
  bookmarked: boolean;
  onSetFontSize: (size: FontSizeMode) => void;
  onToggleBookmark: () => void;
  onCopyLink: () => void;
}

export function EditionTopBar({
  article,
  fontSize,
  bookmarked,
  onSetFontSize,
  onToggleBookmark,
  onCopyLink,
}: EditionTopBarProps) {
  return (
    <div className="ed-topbar">
      <div className="ed-topbar-left">
        <Link id="reader-back-link" to="/" className="back-link">
          ← 返回目录
        </Link>
        <span className="ed-folio-inline tabular-nums">
          {article.issueNumber} · {article.issueDate}
        </span>
      </div>

      <div className="reader-tools">
        <span className="ed-folio-inline tabular-nums">{article.wordCount}字</span>
        <div className="fontsize-group" role="group" aria-label="字号调整">
          <span>字号</span>
          {FONT_SIZE_OPTIONS.map((option) => (
            <button
              key={option.value}
              id={`fontsize-btn-${option.value}`}
              type="button"
              className={`tool-btn ${fontSize === option.value ? 'active' : ''}`}
              aria-pressed={fontSize === option.value}
              onClick={() => onSetFontSize(option.value)}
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
          onClick={onToggleBookmark}
        >
          {bookmarked ? '已收书签' : '收书签'}
        </button>

        <button type="button" id="copy-link-btn" className="tool-btn" onClick={onCopyLink}>
          复制链接
        </button>
      </div>
    </div>
  );
}

/**
 * Whisper-quiet corner return chrome for full-bleed standalone visual worlds.
 * Never imposes a header bar, box, or color theme on the artwork.
 */
export function StandaloneReturnChrome({
  article,
  tone = 'light',
}: {
  article: Article;
  tone?: 'light' | 'dark';
}) {
  return (
    <nav className={`sw-float-nav sw-tone-${tone}`} aria-label="返回青芽">
      <Link id="reader-back-link" to="/" className="sw-float-back">
        ← 青芽
      </Link>
      <span className="sw-float-folio tabular-nums">
        {article.issueNumber} · {article.issueDate}
      </span>
    </nav>
  );
}

interface EditionColophonFooterProps {
  article: Article;
  prev: Article | null;
  next: Article | null;
  tone?: 'light' | 'dark';
  standalone?: boolean;
}

export function EditionColophonFooter({
  article,
  prev,
  next,
  tone = 'light',
  standalone = false,
}: EditionColophonFooterProps) {
  const [craftOpenArticleId, setCraftOpenArticleId] = useState<string | null>(null);
  const craftOpen = craftOpenArticleId === article.id;

  return (
    <footer
      className={
        standalone ? `sw-colophon sw-tone-${tone}` : 'reader-measure ed-colophon-wrap'
      }
    >
      <div className={standalone ? 'sw-colophon-inner' : undefined}>
        <div className="chapter-end-mark" aria-hidden="true">
          <span className="chapter-end-dot" />
        </div>

        <div className="reader-post-tags" aria-label="文章标签">
          {article.tags.map((tag) => (
            <TagChip key={tag} label={`#${tag}`} to={`/tags/${encodeURIComponent(tag)}`} />
          ))}
          <BusuanziStat
            key={article.id}
            metric="page_pv"
            prefix="本文阅读 "
            suffix=" 次"
            className="colophon-page-pv"
          />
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

        <GiscusComments articleId={article.id} articleTitle={article.title} tone={tone} />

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
    </footer>
  );
}
