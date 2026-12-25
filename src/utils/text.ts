import type { ContentBlock } from '../types/journal';

export function countChineseWords(blocks: ContentBlock[] | undefined): number {
  if (!Array.isArray(blocks)) return 0;
  return blocks
    .map((block) => block.text || '')
    .join('')
    .replace(/\s+/g, '').length;
}

export function estimateReadMin(wordCount: number): number {
  return Math.max(1, Math.round(wordCount / 420));
}

export function parseDateParts(dateStr: string): { ym: string; day: string } {
  const match = String(dateStr || '').match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!match) return { ym: '', day: '--' };
  return { ym: `${match[1]}.${match[2]}`, day: match[3] };
}

export function parseIssueNumericOrder(issueNumber: string): number {
  const match = String(issueNumber || '').match(/(\d+)/);
  return match ? Number.parseInt(match[1], 10) : 0;
}

export function resolveAssetPath(path: string): string {
  if (!path) return '';
  if (/^https?:\/\//i.test(path) || path.startsWith('data:')) {
    return path;
  }
  const base = (import.meta.env?.BASE_URL as string | undefined) ?? '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const cleanedPath = path.replace(/^\.?\//, '');
  return `${normalizedBase}${cleanedPath}`;
}

export function toAbsoluteUrl(siteUrl: string, path: string): string {
  if (!path) return siteUrl;
  if (/^https?:\/\//i.test(path)) return path;
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return siteUrl ? `${siteUrl}${normalizedPath}` : normalizedPath;
}
