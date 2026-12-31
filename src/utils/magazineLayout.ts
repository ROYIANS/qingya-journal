import type { Article, MagazineLayoutMode } from '../types/journal';
import { parseIssueNumericOrder } from './text';

export type SpreadWidth = 'standard' | 'wide' | 'broad';

const VALID_LAYOUTS = new Set<MagazineLayoutMode>([
  'feature-split',
  'two-col',
  'three-col',
  'single',
  'poetry',
  'dossier',
]);

/**
 * Deterministically selects a classic Chinese print literary magazine layout
 * (inspired by 《萌芽》) for any article when no explicit `layout` is set in JSON.
 *
 * Ensures every 5-article issue naturally paces across feature openers, two-column
 * spreads, three-column columns, classic single-column essays, poetry folios, and
 * archival/drama dossiers — all within one unified paper aesthetic.
 */
export function resolveMagazineLayout(article: Article): MagazineLayoutMode {
  if (article.layout && VALID_LAYOUTS.has(article.layout)) {
    return article.layout;
  }

  let poemCount = 0;
  let stageCount = 0;
  let invCount = 0;
  let sectionCount = 0;

  for (const block of article.blocks) {
    if (block.type === 'poem') poemCount += 1;
    else if (block.type === 'stage') stageCount += 1;
    else if (block.type === 'inv') invCount += 1;
    else if (block.type === 'section') sectionCount += 1;
  }

  // 1. Dedicated print folios for poetry and dramatic / archival blocks
  if (poemCount >= 3) {
    return 'poetry';
  }
  if (stageCount >= 1 || invCount >= 2) {
    return 'dossier';
  }

  const genre = article.genre || '';
  const words = article.wordCount || 0;
  const ord = article.articleIndexInIssue ?? 0;
  const issueNum = parseIssueNumericOrder(article.issueNumber);

  // 2. Short prose poems, letters, zhiguai notes, or compact pieces shine in classic single-column
  if (words < 760 || /散文诗|书信|志怪/.test(genre)) {
    return 'single';
  }

  // 3. Lead cover piece of each issue opens with the classic 《萌芽》 split feature spread
  if (ord === 0) {
    return words >= 850 ? 'feature-split' : 'single';
  }

  // 4. Intimate reflective essays & contemplative pieces in slot 2 or 3 get classic single-column breathing room
  const isContemplative = /沉思|人生随笔|存在主义|意识流|元小说|断片/.test(genre);
  if (isContemplative && ord === 2) {
    return 'single';
  }

  // 5. Cultural commentary, criticism, diaries, fragments, and multi-section essays -> classic 3-col / 2-col
  const isColumnarEssay = /杂文|评论|时评|考据|哲理|碎笔|日记|笔录|寓言|札记|沉思|断片/.test(
    genre,
  );
  if (isColumnarEssay) {
    if (words >= 1250 || sectionCount >= 3) {
      if (ord === 1) return 'three-col';
      if (ord === 3) return issueNum % 2 === 1 ? 'three-col' : 'two-col';
      return 'two-col';
    }
    return 'two-col';
  }

  // 6. Fiction & narrative prose -> classic 《萌芽》 2-column workhorse, with occasional 3-col or single variety
  const isFiction = /小说|短篇|魔幻|世情|现实主义|意识流|幽灵|硬汉/.test(genre);
  if (isFiction) {
    if (ord === 2 && issueNum % 3 === 0) {
      return 'single';
    }
    return words >= 850 ? 'two-col' : 'single';
  }

  // 7. Regional / reflective essays — classic magazine rotation across single, two-col, and three-col
  const cycle: MagazineLayoutMode[] = ['two-col', 'single', 'three-col', 'two-col'];
  return cycle[(ord + issueNum) % cycle.length];
}

export function getLayoutSpreadWidth(layout: MagazineLayoutMode): SpreadWidth {
  switch (layout) {
    case 'three-col':
      return 'broad';
    case 'feature-split':
    case 'two-col':
    case 'dossier':
      return 'wide';
    default:
      return 'standard';
  }
}

export function shouldUseDropCap(article: Article, layout: MagazineLayoutMode): boolean {
  if (layout === 'poetry') return false;
  if (layout === 'dossier') {
    const firstBlock = article.blocks[0];
    if (!firstBlock || firstBlock.type !== 'p') return false;
  }
  const firstProse = article.blocks.find((block) => block.type === 'p');
  if (!firstProse) return false;
  const firstChar = firstProse.text.trim()[0] ?? '';
  // Only drop-cap genuine CJK ideographs; never float opening quotation marks or punctuation
  return /[\u4e00-\u9fff]/.test(firstChar);
}

/**
 * Shows the article's excerpt as a magazine lead deck (导语) when it is a genuine editorial
 * summary rather than a verbatim copy of the opening sentence of paragraph 1.
 */
export function shouldShowLeadDeck(article: Article): boolean {
  const excerpt = (article.excerpt || '').trim();
  if (!excerpt) return false;
  const firstBlock = (article.blocks[0]?.text || '').trim();
  const firstProse = (article.blocks.find((b) => b.type === 'p')?.text || '').trim();
  const probe = excerpt.slice(0, Math.min(16, excerpt.length));

  if (firstProse && firstProse.startsWith(probe)) return false;
  if (firstBlock && firstBlock.startsWith(probe)) return false;
  // Avoid duplicating playscript opening stage direction (e.g. 【景】...)
  if (excerpt.startsWith('【景】') && firstBlock.startsWith('【景】')) return false;

  return true;
}
