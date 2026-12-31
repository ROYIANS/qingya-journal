import { useEffect, useMemo } from 'react';
import { useNavigate, useParams } from 'react-router';
import { ArticleBlocks } from '../components/ArticleBlocks';
import { Layout } from '../components/Layout';
import { ReaderColophon, ReaderTopBar } from '../components/ReaderChrome';
import { useJournalPreferences } from '../context/useJournalPreferences';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { contentRepository } from '../services/contentRepository';
import {
  getLayoutSpreadWidth,
  resolveMagazineLayout,
  shouldShowLeadDeck,
  shouldUseDropCap,
} from '../utils/magazineLayout';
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

  const layout = resolveMagazineLayout(article);
  const spreadWidth = getLayoutSpreadWidth(layout);
  const enableDropCap = shouldUseDropCap(article, layout);
  const showDeck = shouldShowLeadDeck(article);
  const imgSrc = resolveAssetPath(article.image);
  const formattedCaption = article.imageCaption
    ? /^图/.test(article.imageCaption.trim())
      ? article.imageCaption.trim()
      : `图 · ${article.imageCaption.trim()}`
    : '';

  const bylineLine = (
    <div className="mag-byline">
      <span>
        拟 <strong>{article.inspiredAuthor}</strong> {article.inspiredWork}
      </span>
      <span className="mag-byline-sep" aria-hidden="true">
        ·
      </span>
      <span className="tabular-nums">约 {article.readMinutes} 分钟</span>
    </div>
  );

  return (
    <Layout spreadWidth={spreadWidth}>
      <div className={`reader-page mag-spread mag-layout-${layout}`}>
        <ReaderTopBar
          article={article}
          fontSize={fontSize}
          bookmarked={bookmarked}
          onSetFontSize={setFontSize}
          onToggleBookmark={() => toggleBookmark(article.id)}
          onCopyLink={handleCopyLink}
        />

        {/* 1. Feature Split Opener (《萌芽》头版跨页：左侧题图 + 右侧标题导语 + 下方两栏正文) */}
        {layout === 'feature-split' && (
          <>
            <section className="mag-feature-opener">
              <figure className="mag-plate mag-feature-plate">
                <div className="mag-plate-frame">
                  <img
                    src={imgSrc}
                    alt={article.imageCaption || article.title}
                    className="plate-img"
                  />
                </div>
                {formattedCaption && (
                  <figcaption className="mag-figcaption">{formattedCaption}</figcaption>
                )}
              </figure>

              <header className="mag-feature-head">
                <div className="mag-rubric">
                  <span className="mag-rubric-mark" aria-hidden="true" />
                  <span>
                    {article.category} · {article.genre}
                  </span>
                </div>
                <h1 className="mag-title mag-title-feature">{article.title}</h1>
                <p className="mag-subtitle">{article.subtitle}</p>
                {showDeck && <p className="mag-deck">{article.excerpt}</p>}
                {bylineLine}
              </header>
            </section>

            <div className="mag-rule-double" aria-hidden="true" />

            <div className="mag-body-spread">
              <ArticleBlocks
                blocks={article.blocks}
                footnotes={article.footnotes}
                fontSize={fontSize}
                layout={layout}
                enableDropCap={enableDropCap}
              />
            </div>
          </>
        )}

        {/* 2. Classic Two-Column Spread (《萌芽》经典双栏内页) */}
        {layout === 'two-col' && (
          <>
            <header className="mag-header-centered">
              <div className="mag-rubric mag-rubric-center">
                <span className="mag-rubric-mark" aria-hidden="true" />
                <span>
                  {article.category} · {article.genre}
                </span>
              </div>
              <h1 className="mag-title mag-title-two-col">{article.title}</h1>
              <p className="mag-subtitle">{article.subtitle}</p>
              {bylineLine}
            </header>

            <div className="mag-rule-double" aria-hidden="true" />

            <section className={showDeck ? 'mag-band-media' : 'mag-band-media-solo'}>
              <figure className="mag-plate">
                <div className="mag-plate-frame">
                  <img
                    src={imgSrc}
                    alt={article.imageCaption || article.title}
                    className="plate-img"
                  />
                </div>
                {formattedCaption && (
                  <figcaption className="mag-figcaption">{formattedCaption}</figcaption>
                )}
              </figure>
              {showDeck && (
                <aside className="mag-lead-box" aria-label="编者导语">
                  <div className="mag-lead-box-label">导 语</div>
                  <p className="mag-lead-box-text">{article.excerpt}</p>
                </aside>
              )}
            </section>

            <div className="mag-body-spread">
              <ArticleBlocks
                blocks={article.blocks}
                footnotes={article.footnotes}
                fontSize={fontSize}
                layout={layout}
                enableDropCap={enableDropCap}
              />
            </div>
          </>
        )}

        {/* 3. Three-Column Literary Periodical Spread (文学杂志三栏专栏) */}
        {layout === 'three-col' && (
          <>
            <header className="mag-header-broadsheet">
              <div className="mag-broadsheet-top">
                <div className="mag-rubric">
                  <span className="mag-rubric-mark" aria-hidden="true" />
                  <span>
                    {article.category} · {article.genre}
                  </span>
                </div>
                <div className="mag-broadsheet-date tabular-nums">{article.issueDisplayDate}</div>
              </div>
              <h1 className="mag-title mag-title-three-col">{article.title}</h1>
              <div className="mag-broadsheet-subrow">
                <p className="mag-subtitle">{article.subtitle}</p>
                {bylineLine}
              </div>
            </header>

            <div className="mag-rule-double" aria-hidden="true" />

            <section className={showDeck ? 'mag-band-media mag-band-three-col' : 'mag-band-media-solo'}>
              <figure className="mag-plate">
                <div className="mag-plate-frame">
                  <img
                    src={imgSrc}
                    alt={article.imageCaption || article.title}
                    className="plate-img"
                  />
                </div>
                {formattedCaption && (
                  <figcaption className="mag-figcaption">{formattedCaption}</figcaption>
                )}
              </figure>
              {showDeck && (
                <aside className="mag-lead-box" aria-label="编者导语">
                  <div className="mag-lead-box-label">卷 摘</div>
                  <p className="mag-lead-box-text">{article.excerpt}</p>
                </aside>
              )}
            </section>

            <div className="mag-body-spread">
              <ArticleBlocks
                blocks={article.blocks}
                footnotes={article.footnotes}
                fontSize={fontSize}
                layout={layout}
                enableDropCap={enableDropCap}
              />
            </div>
          </>
        )}

        {/* 4. Classic Single-Column Book Essay (精装单栏书卷版) */}
        {layout === 'single' && (
          <>
            <div className="reader-measure">
              <header className="mag-header-single">
                <div className="mag-rubric">
                  <span className="mag-rubric-mark" aria-hidden="true" />
                  <span>
                    {article.category} · {article.genre}
                  </span>
                </div>
                <h1 className="mag-title mag-title-single">{article.title}</h1>
                <p className="mag-subtitle">{article.subtitle}</p>
                {bylineLine}
              </header>
            </div>

            <figure className="reader-plate-measure mag-plate mag-single-plate">
              <div className="mag-plate-frame">
                <img
                  src={imgSrc}
                  alt={article.imageCaption || article.title}
                  className="plate-img"
                />
              </div>
              {formattedCaption && (
                <figcaption className="mag-figcaption">{formattedCaption}</figcaption>
              )}
            </figure>

            <div className="reader-measure">
              {showDeck && <p className="mag-deck mag-deck-single">{article.excerpt}</p>}
              <ArticleBlocks
                blocks={article.blocks}
                footnotes={article.footnotes}
                fontSize={fontSize}
                layout={layout}
                enableDropCap={enableDropCap}
              />
            </div>
          </>
        )}

        {/* 5. Poetry Folio (萌芽诗页留白专版) */}
        {layout === 'poetry' && (
          <div className="mag-poetry-folio">
            <header className="mag-header-poetry">
              <div className="mag-rubric mag-rubric-center">
                <span className="mag-rubric-mark" aria-hidden="true" />
                <span>诗页 · {article.genre}</span>
              </div>
              <h1 className="mag-title mag-title-poetry">{article.title}</h1>
              <p className="mag-subtitle">{article.subtitle}</p>
              {bylineLine}
            </header>

            <figure className="mag-plate mag-poetry-plate">
              <div className="mag-plate-frame">
                <img
                  src={imgSrc}
                  alt={article.imageCaption || article.title}
                  className="plate-img"
                />
              </div>
              {formattedCaption && (
                <figcaption className="mag-figcaption">{formattedCaption}</figcaption>
              )}
            </figure>

            <div className="mag-poetry-body">
              <ArticleBlocks
                blocks={article.blocks}
                footnotes={article.footnotes}
                fontSize={fontSize}
                layout={layout}
                enableDropCap={false}
              />
            </div>
          </div>
        )}

        {/* 6. Dossier / Playscript / Inventory Folio (剧本、档案与物件展签专版) */}
        {layout === 'dossier' && (
          <>
            <section className="mag-feature-opener mag-dossier-opener">
              <header className="mag-feature-head">
                <div className="mag-rubric">
                  <span className="mag-rubric-mark" aria-hidden="true" />
                  <span>
                    {article.category} · {article.genre}
                  </span>
                </div>
                <h1 className="mag-title mag-title-feature">{article.title}</h1>
                <p className="mag-subtitle">{article.subtitle}</p>
                {showDeck && <p className="mag-deck">{article.excerpt}</p>}
                {bylineLine}
              </header>

              <figure className="mag-plate mag-feature-plate">
                <div className="mag-plate-frame">
                  <img
                    src={imgSrc}
                    alt={article.imageCaption || article.title}
                    className="plate-img"
                  />
                </div>
                {formattedCaption && (
                  <figcaption className="mag-figcaption">{formattedCaption}</figcaption>
                )}
              </figure>
            </section>

            <div className="mag-rule-double" aria-hidden="true" />

            <div className="mag-dossier-body">
              <ArticleBlocks
                blocks={article.blocks}
                footnotes={article.footnotes}
                fontSize={fontSize}
                layout={layout}
                enableDropCap={enableDropCap}
              />
            </div>
          </>
        )}

        <ReaderColophon article={article} prev={prev} next={next} theme={theme} />
      </div>
    </Layout>
  );
}
