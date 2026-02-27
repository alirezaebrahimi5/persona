import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from 'react';

const STORAGE_KEY = 'persona-bookmarks';

interface BookmarkState {
  signalIds: string[];
  profileIds: string[];
  matchIds: string[];
}

function load(): BookmarkState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { signalIds: [], profileIds: [], matchIds: [] };
    const parsed = JSON.parse(raw) as BookmarkState;
    return {
      signalIds: Array.isArray(parsed.signalIds) ? parsed.signalIds : [],
      profileIds: Array.isArray(parsed.profileIds) ? parsed.profileIds : [],
      matchIds: Array.isArray(parsed.matchIds) ? parsed.matchIds : [],
    };
  } catch {
    return { signalIds: [], profileIds: [], matchIds: [] };
  }
}

function save(state: BookmarkState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (_) {}
}

interface BookmarkContextValue {
  isSignalBookmarked: (id: string) => boolean;
  isProfileBookmarked: (userId: string) => boolean;
  isMatchBookmarked: (userId: string) => boolean;
  toggleSignal: (id: string) => void;
  toggleProfile: (userId: string) => void;
  toggleMatch: (userId: string) => void;
  bookmarkedSignalIds: Set<string>;
  bookmarkedProfileIds: Set<string>;
  bookmarkedMatchIds: Set<string>;
}

const BookmarkContext = createContext<BookmarkContextValue | null>(null);

export function BookmarkProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<BookmarkState>(load);

  useEffect(() => {
    save(state);
  }, [state]);

  const toggleSignal = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      signalIds: prev.signalIds.includes(id) ? prev.signalIds.filter((x) => x !== id) : [...prev.signalIds, id],
    }));
  }, []);

  const toggleProfile = useCallback((userId: string) => {
    setState((prev) => ({
      ...prev,
      profileIds: prev.profileIds.includes(userId) ? prev.profileIds.filter((x) => x !== userId) : [...prev.profileIds, userId],
    }));
  }, []);

  const toggleMatch = useCallback((userId: string) => {
    setState((prev) => ({
      ...prev,
      matchIds: prev.matchIds.includes(userId) ? prev.matchIds.filter((x) => x !== userId) : [...prev.matchIds, userId],
    }));
  }, []);

  const isSignalBookmarked = useCallback((id: string) => state.signalIds.includes(id), [state.signalIds]);
  const isProfileBookmarked = useCallback((userId: string) => state.profileIds.includes(userId), [state.profileIds]);
  const isMatchBookmarked = useCallback((userId: string) => state.matchIds.includes(userId), [state.matchIds]);

  const value: BookmarkContextValue = {
    isSignalBookmarked,
    isProfileBookmarked,
    isMatchBookmarked,
    toggleSignal,
    toggleProfile,
    toggleMatch,
    bookmarkedSignalIds: new Set(state.signalIds),
    bookmarkedProfileIds: new Set(state.profileIds),
    bookmarkedMatchIds: new Set(state.matchIds),
  };

  return <BookmarkContext.Provider value={value}>{children}</BookmarkContext.Provider>;
}

export function useBookmark(): BookmarkContextValue {
  const ctx = useContext(BookmarkContext);
  if (!ctx) throw new Error('useBookmark must be used within BookmarkProvider');
  return ctx;
}
