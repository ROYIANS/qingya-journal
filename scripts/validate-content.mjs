import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const issuesDir = path.join(rootDir, 'src', 'content', 'issues');
const publicDir = path.join(rootDir, 'public');

const VALID_CATEGORIES = new Set(['传统文体', '实验文体']);
const VALID_BLOCK_TYPES = new Set([
  'p',
  'interlude',
  'section',
  'stage',
  'inv',
  'poem',
  'poem_gap',
]);

function fail(errors) {
  console.error('\nContent validation failed:');
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

const errors = [];

if (!fs.existsSync(issuesDir)) {
  fail([`Missing issues directory: ${issuesDir}`]);
}

const files = fs
  .readdirSync(issuesDir)
  .filter((name) => /^issue-\d+\.json$/.test(name))
  .sort();

if (files.length === 0) {
  fail(['No issue-*.json files found in src/content/issues/']);
}

const seenIssueNumbers = new Set();
const seenArticleIds = new Set();
let totalArticles = 0;

for (const file of files) {
  const fullPath = path.join(issuesDir, file);
  let issue;
  try {
    issue = JSON.parse(fs.readFileSync(fullPath, 'utf-8'));
  } catch (err) {
    errors.push(`${file}: invalid JSON (${err.message})`);
    continue;
  }

  for (const field of ['issueNumber', 'date', 'displayDate', 'editorNote']) {
    if (typeof issue[field] !== 'string' || !issue[field].trim()) {
      errors.push(`${file}: missing or empty "${field}"`);
    }
  }

  if (issue.date && !/^\d{4}-\d{2}-\d{2}$/.test(issue.date)) {
    errors.push(`${file}: "date" must be YYYY-MM-DD (got "${issue.date}")`);
  }

  if (issue.issueNumber) {
    if (seenIssueNumbers.has(issue.issueNumber)) {
      errors.push(`${file}: duplicate issueNumber "${issue.issueNumber}"`);
    }
    seenIssueNumbers.add(issue.issueNumber);
  }

  if (!Array.isArray(issue.articles) || issue.articles.length === 0) {
    errors.push(`${file}: "articles" must be a non-empty array`);
    continue;
  }

  for (const [idx, art] of issue.articles.entries()) {
    const prefix = `${file} -> articles[${idx}] (${art?.id || 'no-id'})`;
    totalArticles += 1;

    for (const field of [
      'id',
      'title',
      'subtitle',
      'category',
      'genre',
      'inspiredAuthor',
      'inspiredWork',
      'excerpt',
      'image',
      'imageCaption',
    ]) {
      if (typeof art?.[field] !== 'string' || !art[field].trim()) {
        errors.push(`${prefix}: missing or empty "${field}"`);
      }
    }

    if (art?.id) {
      if (!/^[a-zA-Z0-9_-]+$/.test(art.id)) {
        errors.push(`${prefix}: "id" must only contain ASCII letters, digits, '-' or '_'`);
      }
      if (seenArticleIds.has(art.id)) {
        errors.push(`${prefix}: duplicate article id "${art.id}"`);
      }
      seenArticleIds.add(art.id);
    }

    if (art?.category && !VALID_CATEGORIES.has(art.category)) {
      errors.push(`${prefix}: invalid category "${art.category}"`);
    }

    if (art?.image && !/^https?:\/\//i.test(art.image)) {
      const relImg = art.image.replace(/^\.?\//, '');
      const imgPath = path.join(publicDir, relImg);
      if (!fs.existsSync(imgPath)) {
        errors.push(`${prefix}: image file not found at public/${relImg}`);
      }
    }

    if (art?.craftNotes !== undefined) {
      if (typeof art.craftNotes !== 'object' || art.craftNotes === null || Array.isArray(art.craftNotes)) {
        errors.push(`${prefix}: "craftNotes" must be an object with styleTraits, sourceGrounding, themeRationale`);
      } else {
        for (const key of ['styleTraits', 'sourceGrounding', 'themeRationale']) {
          if (typeof art.craftNotes[key] !== 'string' || !art.craftNotes[key].trim()) {
            errors.push(`${prefix}: craftNotes.${key} must be a non-empty string`);
          }
        }
      }
    }

    if (!Array.isArray(art?.blocks) || art.blocks.length === 0) {
      errors.push(`${prefix}: "blocks" must be a non-empty array`);
    } else {
      for (const [bIdx, block] of art.blocks.entries()) {
        if (!VALID_BLOCK_TYPES.has(block?.type)) {
          errors.push(`${prefix}: blocks[${bIdx}] invalid type "${block?.type}"`);
        }
        if (typeof block?.text !== 'string' || !block.text.trim()) {
          errors.push(`${prefix}: blocks[${bIdx}] missing or empty text`);
        }
      }
    }
  }
}

const articlesCssDir = path.join(rootDir, 'src', 'editions', 'articles');
if (fs.existsSync(articlesCssDir)) {
  for (const cssFile of fs.readdirSync(articlesCssDir).filter((n) => n.endsWith('.css')).sort()) {
    const cssText = fs.readFileSync(path.join(articlesCssDir, cssFile), 'utf-8');
    if (/:not\(\.in-view\)/.test(cssText) || /data-kit-ready/.test(cssText)) {
      errors.push(
        `src/editions/articles/${cssFile}: uses invalid Reveal selector (:not(.in-view) or data-kit-ready). Reveal emits .kit-armed + <variant> and .kit-in (never .in-view).`,
      );
    }
  }
}

if (errors.length > 0) {
  fail(errors);
}

console.log(`Validated ${files.length} issues and ${totalArticles} articles successfully.`);
