import { createContext, useContext } from 'react';
import type { FontSizeMode, ThemeMode } from '../types/journal';

export interface JournalPreferencesValue {
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  fontSize: FontSizeMode;
  setFontSize: (size: FontSizeMode) => void;
  bookmarks: string[];
  isBookmarked: (articleId: string) => boolean;
  toggleBookmark: (articleId: string) => void;
  lastReadArticleId: string;
  rememberArticle: (articleId: string) => void;
  toastMessage: string;
  toastVisible: boolean;
  showToast: (message: string) => void;
}

export const JournalPreferencesContext = createContext<JournalPreferencesValue | null>(null);

export function useJournalPreferences(): JournalPreferencesValue {
  const ctx = useContext(JournalPreferencesContext);
  if (!ctx) {
    throw new Error('useJournalPreferences must be used within JournalPreferencesProvider');
  }
  return ctx;
}
