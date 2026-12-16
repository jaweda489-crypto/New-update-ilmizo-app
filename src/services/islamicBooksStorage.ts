/**
 * Local-First Islamic Books Reading Progress, Bookmarks, Notes & Reader Theme Engine
 */

import { ISLAMIC_BOOKS_CATALOG, IslamicBookItem } from '../data/islamicBooksCatalog';
import { LanguageCode } from '../types/ilmizo';
import { SUPPORTED_LANGUAGES } from './translationService';

const BOOKS_STORAGE_KEY = 'ilmizo_islamic_books_v1';

const VALID_BOOK_LANGUAGE_CODES = new Set<string>(SUPPORTED_LANGUAGES.map((l) => l.code));

export type BookReaderTheme = 'ivory' | 'sepia' | 'night';
export type BookReaderFontSize = 'sm' | 'md' | 'lg';

export interface IslamicBooksUserState {
  savedBookIds: string[];
  completedChapterKeys: string[];
  lastRead: {
    bookId: string;
    chapterIndex: number;
    updatedAtIso: string;
  } | null;
  bookNotes: Record<string, string>;
  readerTheme: BookReaderTheme;
  readerFontSize: BookReaderFontSize;
  readerLanguage: LanguageCode | null;
}

const DEFAULT_BOOKS_STATE: IslamicBooksUserState = {
  savedBookIds: ['sword-of-allah-khalid', 'seerat-e-umar-sallabi', 'tareekh-se-sabaq-israr'],
  completedChapterKeys: [],
  lastRead: null,
  bookNotes: {},
  readerTheme: 'ivory',
  readerFontSize: 'md',
  readerLanguage: null,
};

export function makeBookChapterKey(bookId: string, chapterId: string): string {
  return `${bookId}:${chapterId}`;
}

export function loadIslamicBooksState(): IslamicBooksUserState {
  if (typeof localStorage === 'undefined') {
    return {
      ...DEFAULT_BOOKS_STATE,
      savedBookIds: [...DEFAULT_BOOKS_STATE.savedBookIds],
      completedChapterKeys: [],
      bookNotes: {},
    };
  }
  try {
    const raw = localStorage.getItem(BOOKS_STORAGE_KEY);
    if (!raw) {
      return {
        ...DEFAULT_BOOKS_STATE,
        savedBookIds: [...DEFAULT_BOOKS_STATE.savedBookIds],
        completedChapterKeys: [],
        bookNotes: {},
      };
    }
    const parsed = JSON.parse(raw) as Partial<IslamicBooksUserState>;
    const readerTheme: BookReaderTheme =
      parsed.readerTheme === 'ivory' ||
      parsed.readerTheme === 'sepia' ||
      parsed.readerTheme === 'night'
        ? parsed.readerTheme
        : 'ivory';
    const readerFontSize: BookReaderFontSize =
      parsed.readerFontSize === 'sm' ||
      parsed.readerFontSize === 'md' ||
      parsed.readerFontSize === 'lg'
        ? parsed.readerFontSize
        : 'md';
    const readerLanguage: LanguageCode | null =
      typeof parsed.readerLanguage === 'string' && VALID_BOOK_LANGUAGE_CODES.has(parsed.readerLanguage)
        ? (parsed.readerLanguage as LanguageCode)
        : null;

    return {
      savedBookIds: Array.isArray(parsed.savedBookIds)
        ? parsed.savedBookIds.filter((x): x is string => typeof x === 'string')
        : [...DEFAULT_BOOKS_STATE.savedBookIds],
      completedChapterKeys: Array.isArray(parsed.completedChapterKeys)
        ? parsed.completedChapterKeys.filter((x): x is string => typeof x === 'string')
        : [],
      lastRead:
        parsed.lastRead &&
        typeof parsed.lastRead.bookId === 'string' &&
        typeof parsed.lastRead.chapterIndex === 'number'
          ? {
              bookId: parsed.lastRead.bookId,
              chapterIndex: Math.max(0, parsed.lastRead.chapterIndex),
              updatedAtIso:
                typeof parsed.lastRead.updatedAtIso === 'string'
                  ? parsed.lastRead.updatedAtIso
                  : new Date().toISOString(),
            }
          : null,
      bookNotes:
        parsed.bookNotes && typeof parsed.bookNotes === 'object'
          ? Object.fromEntries(
              Object.entries(parsed.bookNotes).filter(
                ([k, v]) => typeof k === 'string' && typeof v === 'string'
              )
            )
          : {},
      readerTheme,
      readerFontSize,
      readerLanguage,
    };
  } catch {
    return {
      ...DEFAULT_BOOKS_STATE,
      savedBookIds: [...DEFAULT_BOOKS_STATE.savedBookIds],
      completedChapterKeys: [],
      bookNotes: {},
    };
  }
}

function persistIslamicBooksState(state: IslamicBooksUserState): IslamicBooksUserState {
  if (typeof localStorage !== 'undefined') {
    try {
      localStorage.setItem(BOOKS_STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota error
    }
  }
  return state;
}

export function toggleSavedBook(bookId: string): IslamicBooksUserState {
  const prev = loadIslamicBooksState();
  const exists = prev.savedBookIds.includes(bookId);
  const nextSaved = exists
    ? prev.savedBookIds.filter((id) => id !== bookId)
    : [bookId, ...prev.savedBookIds];
  return persistIslamicBooksState({ ...prev, savedBookIds: nextSaved });
}

export function toggleBookChapterComplete(
  bookId: string,
  chapterId: string
): IslamicBooksUserState {
  const prev = loadIslamicBooksState();
  const key = makeBookChapterKey(bookId, chapterId);
  const exists = prev.completedChapterKeys.includes(key);
  const nextCompleted = exists
    ? prev.completedChapterKeys.filter((k) => k !== key)
    : [...prev.completedChapterKeys, key];
  return persistIslamicBooksState({ ...prev, completedChapterKeys: nextCompleted });
}

export function markBookChapterComplete(
  bookId: string,
  chapterId: string
): IslamicBooksUserState {
  const prev = loadIslamicBooksState();
  const key = makeBookChapterKey(bookId, chapterId);
  if (prev.completedChapterKeys.includes(key)) {
    return prev;
  }
  return persistIslamicBooksState({
    ...prev,
    completedChapterKeys: [...prev.completedChapterKeys, key],
  });
}

export function setLastReadBookChapter(
  bookId: string,
  chapterIndex: number,
  now: Date = new Date()
): IslamicBooksUserState {
  const prev = loadIslamicBooksState();
  return persistIslamicBooksState({
    ...prev,
    lastRead: {
      bookId,
      chapterIndex: Math.max(0, chapterIndex),
      updatedAtIso: now.toISOString(),
    },
  });
}

export function saveBookReflectionNote(bookId: string, note: string): IslamicBooksUserState {
  const prev = loadIslamicBooksState();
  const nextNotes = { ...prev.bookNotes, [bookId]: note };
  return persistIslamicBooksState({ ...prev, bookNotes: nextNotes });
}

export function setBookReaderPreferences(
  patch: Partial<Pick<IslamicBooksUserState, 'readerTheme' | 'readerFontSize' | 'readerLanguage'>>
): IslamicBooksUserState {
  const prev = loadIslamicBooksState();
  return persistIslamicBooksState({ ...prev, ...patch });
}

export function setBookReaderLanguage(readerLanguage: LanguageCode): IslamicBooksUserState {
  return setBookReaderPreferences({ readerLanguage });
}

export function computeBookProgress(
  book: IslamicBookItem,
  completedChapterKeys: string[]
): { completedCount: number; totalCount: number; pct: number; isFinished: boolean } {
  const totalCount = book.chapters.length;
  if (totalCount === 0) {
    return { completedCount: 0, totalCount: 0, pct: 0, isFinished: false };
  }
  const set = new Set(completedChapterKeys);
  const completedCount = book.chapters.filter((ch) =>
    set.has(makeBookChapterKey(book.id, ch.id))
  ).length;
  const pct = Math.round((completedCount / totalCount) * 100);
  return {
    completedCount,
    totalCount,
    pct,
    isFinished: completedCount >= totalCount,
  };
}

export function computeLibraryStats(state: IslamicBooksUserState): {
  totalBooks: number;
  booksFinished: number;
  chaptersCompleted: number;
  savedCount: number;
} {
  let booksFinished = 0;
  for (const book of ISLAMIC_BOOKS_CATALOG) {
    if (computeBookProgress(book, state.completedChapterKeys).isFinished) {
      booksFinished += 1;
    }
  }
  return {
    totalBooks: ISLAMIC_BOOKS_CATALOG.length,
    booksFinished,
    chaptersCompleted: state.completedChapterKeys.length,
    savedCount: state.savedBookIds.length,
  };
}
