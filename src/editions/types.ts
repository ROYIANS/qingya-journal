import type { ComponentType } from 'react';
import type { Article, FontSizeMode, ThemeMode } from '../types/journal';

export interface ExperimentalEditionProps {
  article: Article;
  fontSize: FontSizeMode;
  theme: ThemeMode;
  bookmarked: boolean;
  onToggleBookmark: () => void;
  onSetFontSize: (size: FontSizeMode) => void;
  onCopyLink: () => void;
}

export interface ExperimentalEditionMeta {
  articleId: string;
  editionBadge: string;
  editionTitle: string;
}

export type ExperimentalEditionComponent = ComponentType<ExperimentalEditionProps> & {
  editionMeta?: ExperimentalEditionMeta;
};

export interface ExperimentalEditionDefinition extends ExperimentalEditionMeta {
  Component: ExperimentalEditionComponent;
}
