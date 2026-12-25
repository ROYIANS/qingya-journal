import { useEffect, useMemo } from 'react';
import { useNavigate, useParams } from 'react-router';
import { ArticleBlocks } from '../components/ArticleBlocks';
import { Layout } from '../components/Layout';
import { useJournalPreferences } from '../context/useJournalPreferences';
import {
  EditionColophonFooter,
  EditionTopBar,
  StandaloneReturnChrome,
} from '../editions/EditionChrome';
import { getExperimentalEdition } from '../editions/registry';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useReadingProgress } from '../hooks/useReadingProgress';
import { contentRepository } from '../services/contentRepository';
import { buildArticleSeo, buildNotFoundSeo } from '../utils/seo';
import { resolveAssetPath } from '../utils/text';
import { NotFoundPage } from './NotFoundPage';

export function ReaderPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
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
  const { prev, next } = id
    ? contentRepository.getAdjacentArticles(id)
    : { prev: null, next: null };

  const progress = useReadingProgress(Boolean(article));

  const seo = useMemo(
    () => (article ? buildArticleSeo(article) : buildNotFoundSeo(id ? `/article/${id}` : '/404')),
    [article, id],
  );
  useDocumentMeta(seo);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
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
    return (
      <Layout>
        <NotFoundPage />
      </Layout>
    );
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

  const experimentalEdition = getExperimentalEdition(article.id);

  // Full-bleed standalone visual world — owns the entire 100vw viewport completely!
  if (experimentalEdition?.fullBleed) {
    const EditionComponent = experimentalEdition.Component;
    const tone = experimentalEdition.surfaceTone || 'light';

    return (
      <div className={`sw-root sw-tone-${tone}`}>
        <div
          id="reading-progress"
          className="reading-progress"
          style={{ width: `${progress}%` }}
          aria-hidden="true"
        />
        <StandaloneReturnChrome article={article} tone={tone} />

        <main>
          <EditionComponent
            article={article}
            fontSize={fontSize}
            theme={theme}
            bookmarked={bookmarked}
            onSetFontSize={setFontSize}
            onToggleBookmark={() => toggleBookmark(article.id)}
            onCopyLink={handleCopyLink}
          />
        </main>

        <EditionColophonFooter
          article={article}
          prev={prev}
          next={next}
          tone={tone}
          standalone
        />
      </div>
    );
  }

  // Archive bespoke editions (inside journal Layout)
  if (experimentalEdition) {
    const EditionComponent = experimentalEdition.Component;
    return (
      <Layout>
        <div className="reader-page">
          <EditionTopBar
            article={article}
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
      </Layout>
    );
  }

  // Fallback classic book reader
  return (
    <Layout>
      <div className="reader-page">
        <EditionTopBar
          article={article}
          fontSize={fontSize}
          bookmarked={bookmarked}
          onSetFontSize={setFontSize}
          onToggleBookmark={() => toggleBookmark(article.id)}
          onCopyLink={handleCopyLink}
        />

        <div className="reader-measure">
          <header className="reader-header">
            <div className="reader-kicker">
              {article.category} · {article.genre}
            </div>
            <h1 className="reader-title">{article.title}</h1>
            <p className="reader-subtitle">{article.subtitle}</p>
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
        </div>

        <EditionColophonFooter article={article} prev={prev} next={next} />
      </div>
    </Layout>
  );
}
