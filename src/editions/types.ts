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
  /** When true, the component renders its own full-bleed 100vw page outside the shared journal Layout. */
  fullBleed?: boolean;
  /** Surface tone hint for the minimal floating return link & colophon footer. */
  surfaceTone?: 'light' | 'dark';
}

export type ExperimentalEditionComponent = ComponentType<ExperimentalEditionProps> & {
  editionMeta?: ExperimentalEditionMeta;
};

export interface ExperimentalEditionDefinition extends ExperimentalEditionMeta {
  Component: ExperimentalEditionComponent;
}
