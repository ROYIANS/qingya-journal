import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import { App } from './App';
import { contentRepository } from './services/contentRepository';
import { renderSeoHeadTags, resolveSeoForPath } from './utils/seo';

export interface PrerenderRouteResult {
  html: string;
  headTags: string;
}

export function renderRoute(url: string, siteUrl = ''): PrerenderRouteResult {
  const html = renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );

  const seo = resolveSeoForPath(url, siteUrl);
  const headTags = renderSeoHeadTags(seo, siteUrl);

  return { html, headTags };
}

export function getPrerenderManifest() {
  const articles = contentRepository.getAllArticles();
  const issues = contentRepository.getIssues();
  const staticRoutes = ['/', '/tags', '/about', '/404'];
  const articleRoutes = articles.map((article) => `/article/${article.id}`);

  return {
    routes: [...staticRoutes, ...articleRoutes],
    articles,
    issues,
  };
}
