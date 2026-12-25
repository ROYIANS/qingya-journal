import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');

const siteUrl = (process.env.VITE_SITE_URL || '').trim().replace(/\/+$/, '');

function escapeXml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function writeFileEnsureDir(filePath, content) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, content, 'utf-8');
}

function buildSitemapXml(routes, articles, baseUrl) {
  const origin = baseUrl || 'https://qingya.example.com';
  const latestDate = articles[0]?.issueDate || new Date().toISOString().slice(0, 10);
  const articleDateMap = new Map(articles.map((a) => [`/article/${a.id}`, a.issueDate]));

  const urlEntries = routes
    .filter((route) => route !== '/404')
    .map((route) => {
      const loc = route === '/' ? `${origin}/` : `${origin}${route}`;
      const lastmod = articleDateMap.get(route) || latestDate;
      const priority = route === '/' ? '1.0' : route.startsWith('/article/') ? '0.8' : '0.6';
      const changefreq = route === '/' ? 'daily' : route.startsWith('/article/') ? 'monthly' : 'weekly';
      return [
        '  <url>',
        `    <loc>${escapeXml(loc)}</loc>`,
        `    <lastmod>${escapeXml(lastmod)}</lastmod>`,
        `    <changefreq>${changefreq}</changefreq>`,
        `    <priority>${priority}</priority>`,
        '  </url>',
      ].join('\n');
    })
    .join('\n');

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    urlEntries,
    '</urlset>',
    '',
  ].join('\n');
}

function buildRssXml(articles, baseUrl) {
  const origin = baseUrl || 'https://qingya.example.com';
  const nowRfc822 = new Date().toUTCString();
  const recent = articles.slice(0, 30);

  const itemsXml = recent
    .map((art) => {
      const link = `${origin}/article/${art.id}`;
      const pubDate = art.issueDate
        ? new Date(`${art.issueDate}T00:00:00Z`).toUTCString()
        : nowRfc822;
      const categories = (art.tags || [])
        .map((tag) => `      <category>${escapeXml(tag)}</category>`)
        .join('\n');

      return [
        '    <item>',
        `      <title>${escapeXml(art.title)}</title>`,
        `      <link>${escapeXml(link)}</link>`,
        `      <guid isPermaLink="true">${escapeXml(link)}</guid>`,
        `      <pubDate>${escapeXml(pubDate)}</pubDate>`,
        `      <description>${escapeXml(`${art.subtitle} — ${art.excerpt}`)}</description>`,
        categories,
        '    </item>',
      ]
        .filter(Boolean)
        .join('\n');
    })
    .join('\n');

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    '  <channel>',
    '    <title>青芽 · 每日文学刊</title>',
    `    <link>${escapeXml(`${origin}/`)}</link>`,
    `    <atom:link href="${escapeXml(`${origin}/rss.xml`)}" rel="self" type="application/rss+xml" />`,
    '    <description>一份完全由 AI（Google Gemini）每日采编与生成的文学小刊，每日 UTC 00:00 更新。</description>',
    '    <language>zh-CN</language>',
    `    <lastBuildDate>${escapeXml(nowRfc822)}</lastBuildDate>`,
    itemsXml,
    '  </channel>',
    '</rss>',
    '',
  ].join('\n');
}

function buildRobotsTxt(baseUrl) {
  const lines = ['User-agent: *', 'Allow: /'];
  if (baseUrl) {
    lines.push(`Sitemap: ${baseUrl}/sitemap.xml`);
  }
  lines.push('');
  return lines.join('\n');
}

async function run() {
  const templatePath = path.join(distDir, 'index.html');
  if (!fs.existsSync(templatePath)) {
    throw new Error('dist/index.html not found. Run `vite build` first.');
  }

  const ssrEntryPath = path.join(ssrDir, 'entry-server.js');
  if (!fs.existsSync(ssrEntryPath)) {
    throw new Error('dist-ssr/entry-server.js not found. Run SSR build first.');
  }

  const template = fs.readFileSync(templatePath, 'utf-8');
  const { renderRoute, getPrerenderManifest } = await import(pathToFileURL(ssrEntryPath).href);
  const { routes, articles } = getPrerenderManifest();

  const headRegex = /<!--seo-head-start-->[\s\S]*?<!--seo-head-end-->/;
  if (!headRegex.test(template)) {
    throw new Error('Missing <!--seo-head-start-->...<!--seo-head-end--> markers in index.html');
  }

  for (const route of routes) {
    const { html, headTags } = renderRoute(route, siteUrl);
    const pageHtml = template
      .replace(headRegex, `<!--seo-head-start-->\n    ${headTags}\n    <!--seo-head-end-->`)
      .replace('<!--app-html-->', html);

    let outFile;
    if (route === '/') {
      outFile = path.join(distDir, 'index.html');
    } else if (route === '/404') {
      outFile = path.join(distDir, '404.html');
    } else {
      const cleanRoute = route.replace(/^\/+/, '');
      outFile = path.join(distDir, cleanRoute, 'index.html');
    }

    writeFileEnsureDir(outFile, pageHtml);
  }

  writeFileEnsureDir(path.join(distDir, 'sitemap.xml'), buildSitemapXml(routes, articles, siteUrl));
  writeFileEnsureDir(path.join(distDir, 'rss.xml'), buildRssXml(articles, siteUrl));
  writeFileEnsureDir(path.join(distDir, 'robots.txt'), buildRobotsTxt(siteUrl));

  fs.rmSync(ssrDir, { recursive: true, force: true });

  console.log(
    `Prerendered ${routes.length} routes + generated sitemap.xml, rss.xml, robots.txt` +
      (siteUrl ? ` (siteUrl: ${siteUrl})` : ' (set VITE_SITE_URL for production canonical URLs)'),
  );
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
