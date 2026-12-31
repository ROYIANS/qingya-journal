import type { Article, Issue, TagStat } from '../types/journal';
import { countChineseWords, estimateReadMin, parseIssueNumericOrder } from '../utils/text';

export interface ContentRepository {
  getIssues(): Issue[];
  getAllArticles(): Article[];
  getArticleById(id: string): Article | undefined;
  getAdjacentArticles(id: string): { prev: Article | null; next: Article | null };
  getTagStats(): TagStat[];
  getStats(): { issueCount: number; articleCount: number; totalWords: number; tagCount: number };
}

/**
 * Automatically discovers every per-issue JSON file under src/content/issues/.
 * Adding a new issue-XXX.json file requires zero frontend code changes.
 * Later, if switching to an external database/API, only this repository module needs updating.
 */
const issueModules = import.meta.glob<{ default: Issue }>('../content/issues/issue-*.json', {
  eager: true,
});

function loadIssuesSorted(): Issue[] {
  const issues: Issue[] = Object.values(issueModules)
    .map((mod) => mod.default)
    .filter((issue): issue is Issue => Boolean(issue && Array.isArray(issue.articles)));

  return issues.sort((a, b) => {
    const numDiff = parseIssueNumericOrder(b.issueNumber) - parseIssueNumericOrder(a.issueNumber);
    if (numDiff !== 0) return numDiff;
    return String(b.date || '').localeCompare(String(a.date || ''));
  });
}

const cachedIssues: Issue[] = loadIssuesSorted();

const cachedArticles: Article[] = cachedIssues.flatMap((issue, issueIndex) =>
  (issue.articles || []).map((raw, articleIndexInIssue) => {
    const tags =
      Array.isArray(raw.tags) && raw.tags.length > 0
        ? raw.tags
        : [raw.genre].filter(Boolean);
    const wordCount = countChineseWords(raw.blocks);

    return {
      ...raw,
      tags,
      issueNumber: issue.issueNumber || '',
      issueDate: issue.date || '',
      issueDisplayDate: issue.displayDate || issue.date || '',
      issueEditorNote: issue.editorNote || '',
      issueIndex,
      articleIndexInIssue,
      wordCount,
      readMinutes: estimateReadMin(wordCount),
    };
  }),
);

const articleMap = new Map<string, { article: Article; index: number }>(
  cachedArticles.map((article, index) => [article.id, { article, index }]),
);

const cachedTagStats: TagStat[] = (() => {
  const counts = new Map<string, number>();
  for (const article of cachedArticles) {
    for (const tag of article.tags) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }
  return Array.from(counts.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'zh-CN'));
})();

const cachedTotalWords = cachedArticles.reduce((sum, article) => sum + article.wordCount, 0);

export const contentRepository: ContentRepository = {
  getIssues: () => cachedIssues,
  getAllArticles: () => cachedArticles,
  getArticleById: (id: string) => articleMap.get(id)?.article,
  getAdjacentArticles: (id: string) => {
    const entry = articleMap.get(id);
    if (!entry) return { prev: null, next: null };
    return {
      prev: entry.index > 0 ? cachedArticles[entry.index - 1] : null,
      next: entry.index < cachedArticles.length - 1 ? cachedArticles[entry.index + 1] : null,
    };
  },
  getTagStats: () => cachedTagStats,
  getStats: () => ({
    issueCount: cachedIssues.length,
    articleCount: cachedArticles.length,
    totalWords: cachedTotalWords,
    tagCount: cachedTagStats.length,
  }),
};
