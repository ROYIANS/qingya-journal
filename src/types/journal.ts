export type ArticleCategory = '传统文体' | '实验文体';

export type ContentBlockType =
  | 'p'
  | 'interlude'
  | 'section'
  | 'stage'
  | 'inv'
  | 'poem'
  | 'poem_gap';

export interface ContentBlock {
  type: ContentBlockType;
  text: string;
}

export interface CraftNotes {
  styleTraits: string;
  sourceGrounding: string;
  themeRationale: string;
}

export type MagazineLayoutMode =
  | 'feature-split'
  | 'two-col'
  | 'three-col'
  | 'single'
  | 'poetry'
  | 'dossier';

export interface RawArticle {
  id: string;
  title: string;
  subtitle: string;
  category: ArticleCategory;
  genre: string;
  layout?: MagazineLayoutMode;
  tags?: string[];
  inspiredAuthor: string;
  inspiredWork: string;
  excerpt: string;
  image: string;
  imageCaption: string;
  blocks: ContentBlock[];
  footnotes?: string[];
  craftNotes?: CraftNotes;
}

export interface Issue {
  issueNumber: string;
  date: string;
  displayDate: string;
  editorNote: string;
  articles: RawArticle[];
}

export interface Article extends RawArticle {
  tags: string[];
  issueNumber: string;
  issueDate: string;
  issueDisplayDate: string;
  issueEditorNote: string;
  issueIndex: number;
  articleIndexInIssue: number;
  wordCount: number;
  readMinutes: number;
}

export interface TagStat {
  name: string;
  count: number;
}

export type ThemeMode = 'paper' | 'sepia' | 'ink';
export type FontSizeMode = 'sm' | 'md' | 'lg';
export type CategoryFilter = 'all' | ArticleCategory | 'bookmarks';

export interface SeoMeta {
  title: string;
  description: string;
  path: string;
  type?: 'website' | 'article';
  image?: string;
  publishedTime?: string;
  author?: string;
  tags?: string[];
  jsonLd?: Record<string, unknown>;
}
