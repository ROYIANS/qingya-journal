import { SITE_CONFIG } from '../config/site';
import { contentRepository } from '../services/contentRepository';
import type { Article, SeoMeta } from '../types/journal';
import { toAbsoluteUrl } from './text';

export function buildHomeSeo(siteUrl = SITE_CONFIG.siteUrl): SeoMeta {
  const stats = contentRepository.getStats();
  const latestArticle = contentRepository.getAllArticles()[0];
  const image = toAbsoluteUrl(siteUrl, latestArticle?.image || SITE_CONFIG.defaultOgImage);

  return {
    title: SITE_CONFIG.fullTitle,
    description: `${SITE_CONFIG.description} 当前已收录 ${stats.issueCount} 期共 ${stats.articleCount} 篇作品。`,
    path: '/',
    type: 'website',
    image,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Periodical',
      name: SITE_CONFIG.fullTitle,
      alternateName: SITE_CONFIG.englishSubtitle,
      inLanguage: SITE_CONFIG.language,
      description: SITE_CONFIG.description,
      ...(siteUrl ? { url: siteUrl } : {}),
    },
  };
}

export function buildTagsSeo(tag?: string, siteUrl = SITE_CONFIG.siteUrl): SeoMeta {
  const decodedTag = tag ? decodeURIComponent(tag) : '';
  const stats = contentRepository.getStats();
  const path = decodedTag ? `/tags/${encodeURIComponent(decodedTag)}` : '/tags';

  return {
    title: decodedTag
      ? `标签「${decodedTag}」 · ${SITE_CONFIG.fullTitle}`
      : `标签索引 · ${SITE_CONFIG.fullTitle}`,
    description: decodedTag
      ? `浏览《青芽》中归类于「${decodedTag}」标签的全部原创文学作品。`
      : `按主题、体裁与作家风格检索《青芽》全部 ${stats.articleCount} 篇作品，共 ${stats.tagCount} 个标签。`,
    path,
    type: 'website',
    image: toAbsoluteUrl(siteUrl, SITE_CONFIG.defaultOgImage),
  };
}

export function buildAboutSeo(siteUrl = SITE_CONFIG.siteUrl): SeoMeta {
  const stats = contentRepository.getStats();

  return {
    title: `关于青芽 · ${SITE_CONFIG.fullTitle}`,
    description: `了解《青芽》的采编理念与制作说明：一份完全由 AI 每日自动生成的文学实验刊，已收录 ${stats.articleCount} 篇共 ${stats.totalWords.toLocaleString()} 字。`,
    path: '/about',
    type: 'website',
    image: toAbsoluteUrl(siteUrl, SITE_CONFIG.defaultOgImage),
  };
}

export function buildArticleSeo(article: Article, siteUrl = SITE_CONFIG.siteUrl): SeoMeta {
  const path = `/article/${article.id}`;
  const image = toAbsoluteUrl(siteUrl, article.image || SITE_CONFIG.defaultOgImage);
  const url = toAbsoluteUrl(siteUrl, path);

  return {
    title: `${article.title} · ${SITE_CONFIG.name}`,
    description: `${article.subtitle} — ${article.excerpt}`,
    path,
    type: 'article',
    image,
    publishedTime: article.issueDate,
    author: `${SITE_CONFIG.name}（仿 ${article.inspiredAuthor}）`,
    tags: article.tags,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: article.title,
      alternativeHeadline: article.subtitle,
      description: article.excerpt,
      datePublished: article.issueDate,
      inLanguage: SITE_CONFIG.language,
      genre: article.genre,
      keywords: article.tags.join(', '),
      wordCount: article.wordCount,
      image,
      author: {
        '@type': 'Organization',
        name: SITE_CONFIG.fullTitle,
      },
      publisher: {
        '@type': 'Organization',
        name: SITE_CONFIG.fullTitle,
      },
      ...(siteUrl ? { mainEntityOfPage: { '@type': 'WebPage', '@id': url } } : {}),
    },
  };
}

export function buildNotFoundSeo(path = '/404'): SeoMeta {
  return {
    title: `未找到该页面 · ${SITE_CONFIG.name}`,
    description: '你访问的篇章或页面不存在，请返回《青芽》目录继续阅读。',
    path,
    type: 'website',
  };
}

export function resolveSeoForPath(pathname: string, siteUrl = SITE_CONFIG.siteUrl): SeoMeta {
  if (pathname === '/' || pathname === '') {
    return buildHomeSeo(siteUrl);
  }
  if (pathname === '/about') {
    return buildAboutSeo(siteUrl);
  }
  if (pathname === '/tags') {
    return buildTagsSeo(undefined, siteUrl);
  }
  const tagMatch = pathname.match(/^\/tags\/(.+)$/);
  if (tagMatch) {
    return buildTagsSeo(tagMatch[1], siteUrl);
  }
  const articleMatch = pathname.match(/^\/article\/([^/]+)$/);
  if (articleMatch) {
    const article = contentRepository.getArticleById(articleMatch[1]);
    if (article) {
      return buildArticleSeo(article, siteUrl);
    }
  }
  return buildNotFoundSeo(pathname);
}

function escapeAttr(value: string): string {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function renderSeoHeadTags(meta: SeoMeta, siteUrl = SITE_CONFIG.siteUrl): string {
  const canonicalUrl = siteUrl ? toAbsoluteUrl(siteUrl, meta.path) : '';
  const ogImage = meta.image ? toAbsoluteUrl(siteUrl, meta.image) : '';
  const lines: string[] = [
    `<title>${escapeAttr(meta.title)}</title>`,
    `<meta name="description" content="${escapeAttr(meta.description)}" />`,
    `<meta property="og:site_name" content="${escapeAttr(SITE_CONFIG.fullTitle)}" />`,
    `<meta property="og:locale" content="zh_CN" />`,
    `<meta property="og:type" content="${escapeAttr(meta.type || 'website')}" />`,
    `<meta property="og:title" content="${escapeAttr(meta.title)}" />`,
    `<meta property="og:description" content="${escapeAttr(meta.description)}" />`,
    `<meta name="twitter:card" content="${ogImage ? 'summary_large_image' : 'summary'}" />`,
    `<meta name="twitter:title" content="${escapeAttr(meta.title)}" />`,
    `<meta name="twitter:description" content="${escapeAttr(meta.description)}" />`,
  ];

  if (canonicalUrl) {
    lines.push(`<link rel="canonical" href="${escapeAttr(canonicalUrl)}" />`);
    lines.push(`<meta property="og:url" content="${escapeAttr(canonicalUrl)}" />`);
  }
  if (ogImage) {
    lines.push(`<meta property="og:image" content="${escapeAttr(ogImage)}" />`);
    lines.push(`<meta name="twitter:image" content="${escapeAttr(ogImage)}" />`);
  }
  if (meta.publishedTime) {
    lines.push(`<meta property="article:published_time" content="${escapeAttr(meta.publishedTime)}" />`);
  }
  if (meta.tags?.length) {
    for (const tag of meta.tags) {
      lines.push(`<meta property="article:tag" content="${escapeAttr(tag)}" />`);
    }
  }
  if (meta.jsonLd) {
    const safeJson = JSON.stringify(meta.jsonLd).replace(/</g, '\\u003c');
    lines.push(`<script type="application/ld+json" id="qingya-jsonld">${safeJson}</script>`);
  }

  return lines.join('\n  ');
}
