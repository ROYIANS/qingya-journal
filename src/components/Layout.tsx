import { useEffect, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router';
import { useJournalPreferences } from '../context/useJournalPreferences';
import { useReadingProgress } from '../hooks/useReadingProgress';
import { contentRepository } from '../services/contentRepository';
import type { ThemeMode } from '../types/journal';
import { exportIssuesArchive } from '../utils/exportArchive';
import type { SpreadWidth } from '../utils/magazineLayout';
import { BusuanziStat } from './BusuanziStat';

const THEME_OPTIONS: { value: ThemeMode; label: string }[] = [
  { value: 'paper', label: '纸本' },
  { value: 'sepia', label: '素笺' },
  { value: 'ink', label: '墨夜' },
];

export function Layout({
  children,
  spreadWidth = 'standard',
}: {
  children: ReactNode;
  spreadWidth?: SpreadWidth;
}) {
  const location = useLocation();
  const { theme, setTheme, lastReadArticleId, toastMessage, toastVisible, showToast } =
    useJournalPreferences();

  const isReader = location.pathname.startsWith('/article/');
  const progress = useReadingProgress(isReader);

  const stats = contentRepository.getStats();
  const firstArticleId = contentRepository.getAllArticles()[0]?.id ?? '';
  const readerTargetId =
    (lastReadArticleId && contentRepository.getArticleById(lastReadArticleId)?.id) ||
    firstArticleId;

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [location.pathname]);

  const isStreamActive = location.pathname === '/';
  const isTagsActive = location.pathname === '/tags' || location.pathname.startsWith('/tags/');
  const isAboutActive = location.pathname === '/about';

  const shellClass =
    spreadWidth === 'broad'
      ? 'app-shell app-shell--broad'
      : spreadWidth === 'wide'
        ? 'app-shell app-shell--wide'
        : 'app-shell';

  return (
    <div className={shellClass}>
      <div
        id="reading-progress"
        className="reading-progress"
        style={{ width: `${progress}%` }}
        aria-hidden="true"
      />

      <header className="site-header">
        <div className="container header-inner">
          <div className="header-left">
            {!isStreamActive && (
              <Link to="/" className="header-brand" aria-label="返回青芽首页">
                <span>青芽</span>
                <span className="header-brand-dot" aria-hidden="true" />
              </Link>
            )}
            <nav className="main-nav" aria-label="主导航">
              <Link id="nav-stream" to="/" className={`nav-item ${isStreamActive ? 'active' : ''}`}>
                目录
              </Link>
              <Link id="nav-tags" to="/tags" className={`nav-item ${isTagsActive ? 'active' : ''}`}>
                索引
              </Link>
              <Link
                id="nav-reader"
                to={readerTargetId ? `/article/${readerTargetId}` : '/'}
                className={`nav-item ${isReader ? 'active' : ''}`}
              >
                阅读
              </Link>
              <Link
                id="nav-about"
                to="/about"
                className={`nav-item ${isAboutActive ? 'active' : ''}`}
              >
                关于
              </Link>
            </nav>
          </div>

          <div className="theme-switcher" role="group" aria-label="版面主题">
            {THEME_OPTIONS.map((option) => (
              <button
                key={option.value}
                id={`theme-btn-${option.value}`}
                type="button"
                className={`theme-btn ${theme === option.value ? 'active' : ''}`}
                aria-pressed={theme === option.value}
                onClick={() => setTheme(option.value)}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main id="app-main" className="container app-main">
        {children}
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            青芽 · 由 Gemini 全自动生成 · 每日 UTC 00:00（北京时间 08:00）更新
          </div>
          <div className="footer-actions">
            <span id="footer-stats">已收录 {stats.articleCount} 篇</span>
            <BusuanziStat metric="site_pv" prefix="阅读 " />
            <BusuanziStat metric="site_uv" prefix="访客 " />
            <a href="/rss.xml" className="footer-link">
              RSS
            </a>
            <button
              type="button"
              id="footer-export-btn"
              className="footer-link"
              onClick={() => exportIssuesArchive(() => showToast('已导出全站期刊归档'))}
            >
              导出归档
            </button>
          </div>
        </div>
      </footer>

      <div
        id="toast"
        className={`toast ${toastVisible ? 'show' : ''}`}
        role="status"
        aria-live="polite"
      >
        {toastMessage}
      </div>
    </div>
  );
}
