const rawSiteUrl = (import.meta.env?.VITE_SITE_URL as string | undefined) ?? '';

export const SITE_CONFIG = {
  name: '青芽',
  fullTitle: '青芽 · 每日文学刊',
  englishSubtitle: 'QINGYA · DAILY LITERARY JOURNAL',
  description:
    '《青芽》是一份由 AI 每日采编与生成的文学小刊，每日 UTC 00:00（北京时间 08:00）更新至少五篇跨体裁原创文学作品与定制插图。',
  language: 'zh-CN',
  siteUrl: rawSiteUrl.replace(/\/+$/, ''),
  pageSize: 8,
  defaultOgImage: '/images/issue-005-01.jpg',
} as const;
