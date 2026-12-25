import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from 'react';
import type { FontSizeMode, ThemeMode } from '../types/journal';
import { safeStorageGet, safeStorageSet } from '../utils/storage';
import {
  JournalPreferencesContext,
  type JournalPreferencesValue,
} from './useJournalPreferences';

const STORAGE_KEYS = {
  THEME: 'qingya_theme_v1',
  FONT_SIZE: 'qingya_fontsize_v1',
  BOOKMARKS: 'qingya_bookmarks_v1',
  LAST_ARTICLE: 'qingya_last_article_v1',
} as const;

interface StoredPrefsSnapshot {
  theme: ThemeMode;
  fontSize: FontSizeMode;
  bookmarks: string[];
  lastReadArticleId: string;
}

const DEFAULT_SNAPSHOT: StoredPrefsSnapshot = {
  theme: 'paper',
  fontSize: 'md',
  bookmarks: [],
  lastReadArticleId: '',
};

const listeners = new Set<() => void>();
let clientSnapshot: StoredPrefsSnapshot | null = null;

function readClientSnapshot(): StoredPrefsSnapshot {
  if (clientSnapshot) return clientSnapshot;
  const savedTheme = safeStorageGet<ThemeMode>(STORAGE_KEYS.THEME, 'paper');
  const theme: ThemeMode = savedTheme === 'sepia' || savedTheme === 'ink' ? savedTheme : 'paper';

  const savedSize = safeStorageGet<FontSizeMode>(STORAGE_KEYS.FONT_SIZE, 'md');
  const fontSize: FontSizeMode = savedSize === 'sm' || savedSize === 'lg' ? savedSize : 'md';

  const savedBookmarks = safeStorageGet<unknown>(STORAGE_KEYS.BOOKMARKS, []);
  const bookmarks = Array.isArray(savedBookmarks)
    ? savedBookmarks.filter((item): item is string => typeof item === 'string')
    : [];

  const savedLast = safeStorageGet<string>(STORAGE_KEYS.LAST_ARTICLE, '');
  const lastReadArticleId = typeof savedLast === 'string' ? savedLast : '';

  clientSnapshot = { theme, fontSize, bookmarks, lastReadArticleId };
  return clientSnapshot;
}

function updateClientSnapshot(patch: Partial<StoredPrefsSnapshot>): void {
  const current = readClientSnapshot();
  clientSnapshot = { ...current, ...patch };
  for (const listener of listeners) {
    listener();
  }
}

function subscribePrefs(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getServerSnapshot(): StoredPrefsSnapshot {
  return DEFAULT_SNAPSHOT;
}

function applyThemeToDocument(theme: ThemeMode): void {
  if (typeof document === 'undefined') return;
  if (theme === 'paper') {
    document.documentElement.removeAttribute('data-theme');
  } else {
    document.documentElement.setAttribute('data-theme', theme);
  }
}

export function JournalPreferencesProvider({ children }: { children: ReactNode }) {
  const prefs = useSyncExternalStore(subscribePrefs, readClientSnapshot, getServerSnapshot);
  const [toastMessage, setToastMessage] = useState<string>('');
  const [toastVisible, setToastVisible] = useState<boolean>(false);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    applyThemeToDocument(prefs.theme);
  }, [prefs.theme]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    setToastVisible(true);
    if (typeof window !== 'undefined') {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
      toastTimerRef.current = window.setTimeout(() => {
        setToastVisible(false);
      }, 2300);
    }
  }, []);

  const setTheme = useCallback((nextTheme: ThemeMode) => {
    safeStorageSet(STORAGE_KEYS.THEME, nextTheme);
    updateClientSnapshot({ theme: nextTheme });
  }, []);

  const setFontSize = useCallback((nextSize: FontSizeMode) => {
    safeStorageSet(STORAGE_KEYS.FONT_SIZE, nextSize);
    updateClientSnapshot({ fontSize: nextSize });
  }, []);

  const toggleBookmark = useCallback(
    (articleId: string) => {
      const current = readClientSnapshot().bookmarks;
      const exists = current.includes(articleId);
      const next = exists ? current.filter((id) => id !== articleId) : [...current, articleId];
      safeStorageSet(STORAGE_KEYS.BOOKMARKS, next);
      updateClientSnapshot({ bookmarks: next });
      showToast(exists ? '已取消收藏' : '已收入书签');
    },
    [showToast],
  );

  const isBookmarked = useCallback(
    (articleId: string) => prefs.bookmarks.includes(articleId),
    [prefs.bookmarks],
  );

  const rememberArticle = useCallback((articleId: string) => {
    if (readClientSnapshot().lastReadArticleId === articleId) return;
    safeStorageSet(STORAGE_KEYS.LAST_ARTICLE, articleId);
    updateClientSnapshot({ lastReadArticleId: articleId });
  }, []);

  const value = useMemo<JournalPreferencesValue>(
    () => ({
      theme: prefs.theme,
      setTheme,
      fontSize: prefs.fontSize,
      setFontSize,
      bookmarks: prefs.bookmarks,
      isBookmarked,
      toggleBookmark,
      lastReadArticleId: prefs.lastReadArticleId,
      rememberArticle,
      toastMessage,
      toastVisible,
      showToast,
    }),
    [
      prefs.theme,
      prefs.fontSize,
      prefs.bookmarks,
      prefs.lastReadArticleId,
      setTheme,
      setFontSize,
      isBookmarked,
      toggleBookmark,
      rememberArticle,
      toastMessage,
      toastVisible,
      showToast,
    ],
  );

  return (
    <JournalPreferencesContext.Provider value={value}>
      {children}
    </JournalPreferencesContext.Provider>
  );
}
