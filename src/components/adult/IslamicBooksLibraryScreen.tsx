import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  BookMarked,
  BookOpen,
  Bookmark,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  FileText,
  Globe,
  Loader2,
  RefreshCw,
  Search,
  Share2,
  X,
} from 'lucide-react';
import {
  ISLAMIC_BOOK_CATEGORIES,
  ISLAMIC_BOOKS_CATALOG,
  IslamicBookCategory,
  IslamicBookItem,
} from '../../data/islamicBooksCatalog';
import {
  BookReaderFontSize,
  BookReaderTheme,
  computeBookProgress,
  computeLibraryStats,
  IslamicBooksUserState,
  loadIslamicBooksState,
  makeBookChapterKey,
  markBookChapterComplete,
  saveBookReflectionNote,
  setBookReaderLanguage,
  setBookReaderPreferences,
  setLastReadBookChapter,
  toggleBookChapterComplete,
  toggleSavedBook,
} from '../../services/islamicBooksStorage';
import {
  getBookLanguageOption,
  getBookUiLabels,
  getCachedBookChapter,
  getCachedBookOverview,
  translateBookChapter,
  translateBookOverview,
  TranslatedBookChapter,
  TranslatedBookOverview,
} from '../../services/bookTranslationService';
import { SUPPORTED_LANGUAGES } from '../../services/translationService';
import { LanguageCode } from '../../types/ilmizo';
import { IslamicStatusCardPayload } from '../../services/statusCardShareService';
import { StatusCardShareModal } from '../shared/StatusCardShareModal';
import { FlagshipScreenHeader } from './FlagshipScreenHeader';
import { playGentleCelebrationChime } from '../../services/celebrationEffects';
import {
  triggerLightHaptic,
  triggerSelectionHaptic,
  triggerSuccessHaptic,
} from '../../services/hapticsService';

interface IslamicBooksLibraryScreenProps {
  defaultLanguage?: LanguageCode;
  onLanguageChange?: (lang: LanguageCode) => void;
  onToast?: (msg: string) => void;
}

type LibraryFilterTab = 'All' | 'Saved' | IslamicBookCategory;

/**
 * Embossed hardcover Islamic book cover with spine shading and restrained gold filigree frame.
 */
const IslamicBookCover: React.FC<{
  book: IslamicBookItem;
  displayTitle?: string;
  compact?: boolean;
}> = ({ book, displayTitle, compact = false }) => (
  <div
    className={`relative overflow-hidden rounded-2xl select-none shadow-[0_8px_18px_rgba(7,26,17,0.22)] ${
      compact ? 'aspect-[3/4] w-20 sm:w-24 shrink-0' : 'aspect-[3/4] w-full'
    }`}
    style={{
      background: `linear-gradient(155deg, ${book.palette.coverFrom} 0%, ${book.palette.coverTo} 100%)`,
    }}
  >
    {/* Book Spine Edge */}
    <div
      aria-hidden="true"
      className="absolute inset-y-0 left-0 w-3"
      style={{
        background: `linear-gradient(90deg, ${book.palette.spine} 0%, rgba(255,255,255,0.16) 72%, rgba(0,0,0,0.24) 100%)`,
      }}
    />

    {/* Gold Embossed Inner Frame */}
    <div
      aria-hidden="true"
      className="absolute inset-2 left-4 rounded-lg border pointer-events-none"
      style={{ borderColor: `${book.palette.accent}55` }}
    />

    {/* Subtle Geometric 8-Point Crest */}
    <svg
      viewBox="0 0 80 80"
      aria-hidden="true"
      className="absolute -right-5 -bottom-5 w-24 h-24 opacity-15 pointer-events-none"
      fill="none"
      stroke={book.palette.accent}
      strokeWidth="1.6"
    >
      <polygon points="40,6 49,24 68,18 60,36 74,48 55,54 58,72 40,62 22,72 25,54 6,48 20,36 12,18 31,24" />
      <circle cx="40" cy="40" r="14" />
    </svg>

    <div
      className={`relative z-10 h-full flex flex-col justify-between text-center ${
        compact ? 'pl-4 pr-2 py-2.5' : 'pl-5 pr-3 py-4'
      }`}
    >
      <p
        className="text-[11px] font-semibold tracking-wide truncate"
        style={{ color: `${book.palette.accent}D9` }}
      >
        {book.category}
      </p>

      <div className="space-y-1 my-auto">
        <p
          dir="rtl"
          className={`font-arabic font-bold text-white leading-snug line-clamp-2 ${
            compact ? 'text-sm' : 'text-lg sm:text-xl'
          }`}
        >
          {book.arabicTitle}
        </p>
        {!compact && (
          <p
            className="text-xs font-extrabold leading-tight line-clamp-2"
            style={{ color: book.palette.accent }}
          >
            {displayTitle || book.title}
          </p>
        )}
      </div>

      {!compact && (
        <p className="text-[11px] font-medium text-white/75 truncate">{book.author}</p>
      )}
    </div>
  </div>
);

/**
 * Custom accessible 11-language selector sheet (replaces native dropdowns cleanly).
 */
const BookLanguagePickerModal: React.FC<{
  open: boolean;
  activeLanguage: LanguageCode;
  title: string;
  hint: string;
  onSelect: (code: LanguageCode) => void;
  onClose: () => void;
}> = ({ open, activeLanguage, title, hint, onSelect, onClose }) => {
  if (!open) return null;

  const modalContent = (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-[130] bg-black/55 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-lg rounded-t-[28px] sm:rounded-[28px] bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-subtle)] shadow-2xl overflow-hidden max-h-[85vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 pt-5 pb-3.5 border-b border-[var(--border-subtle)] flex items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#14532D] dark:text-[#FDE68A]">
              <Globe className="w-4 h-4" />
              <span>{SUPPORTED_LANGUAGES.length} Languages Available</span>
            </div>
            <h2 className="text-lg font-extrabold leading-tight">{title}</h2>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{hint}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close language picker"
            className="min-w-[44px] min-h-[44px] rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--text-primary)] inline-flex items-center justify-center shrink-0 active:scale-95 transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 overflow-y-auto grid grid-cols-2 gap-2.5 pb-[calc(1.25rem+env(safe-area-inset-bottom))]">
          {SUPPORTED_LANGUAGES.map((lang) => {
            const isSelected = lang.code === activeLanguage;
            return (
              <button
                key={lang.code}
                type="button"
                onClick={() => onSelect(lang.code)}
                aria-pressed={isSelected}
                className={`min-h-[56px] px-3.5 py-2.5 rounded-2xl border text-left flex items-center justify-between gap-2 transition active:scale-[0.98] ${
                  isSelected
                    ? 'bg-[#14532D] text-white border-[#DFB958] shadow-sm'
                    : 'bg-[var(--bg-elevated)] text-[var(--text-primary)] border-[var(--border-subtle)] hover:border-[#14532D]/50'
                }`}
              >
                <div className="min-w-0">
                  <p
                    dir={lang.dir}
                    className={`text-sm font-extrabold truncate ${
                      lang.dir === 'rtl' ? 'font-arabic' : ''
                    } ${isSelected ? 'text-[#FDE68A]' : 'text-[var(--text-primary)]'}`}
                  >
                    {lang.nativeLabel}
                  </p>
                  <p
                    className={`text-[11px] font-semibold truncate ${
                      isSelected ? 'text-emerald-100/85' : 'text-[var(--text-secondary)]'
                    }`}
                  >
                    {lang.label}
                  </p>
                </div>
                {isSelected && (
                  <span className="w-6 h-6 rounded-full bg-[#F5B935] text-[#112A1E] flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );

  if (typeof document !== 'undefined' && document.body) {
    return createPortal(modalContent, document.body);
  }
  return modalContent;
};

export const IslamicBooksLibraryScreen: React.FC<IslamicBooksLibraryScreenProps> = ({
  defaultLanguage = 'en',
  onLanguageChange,
  onToast,
}) => {
  const [booksState, setBooksState] = useState<IslamicBooksUserState>(() =>
    loadIslamicBooksState()
  );
  const [activeCategory, setActiveCategory] = useState<LibraryFilterTab>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [languagePickerOpen, setLanguagePickerOpen] = useState(false);

  // Selected book & chapter reader state
  const [selectedBookId, setSelectedBookId] = useState<string | null>(null);
  const [activeChapterIdx, setActiveChapterIdx] = useState<number | null>(null);
  const [sharePayload, setSharePayload] = useState<IslamicStatusCardPayload | null>(null);

  // Live translation state for overview & active chapter
  const [translatedOverview, setTranslatedOverview] = useState<TranslatedBookOverview | null>(null);
  const [overviewLoading, setOverviewLoading] = useState(false);
  const [overviewError, setOverviewError] = useState<string | null>(null);

  const [translatedChapter, setTranslatedChapter] = useState<TranslatedBookChapter | null>(null);
  const [chapterLoading, setChapterLoading] = useState(false);
  const [chapterError, setChapterError] = useState<string | null>(null);
  const [translationRetryNonce, setTranslationRetryNonce] = useState(0);

  const activeLanguage: LanguageCode = booksState.readerLanguage || defaultLanguage || 'en';
  const langOption = useMemo(() => getBookLanguageOption(activeLanguage), [activeLanguage]);
  const ui = useMemo(() => getBookUiLabels(activeLanguage), [activeLanguage]);
  const isReadingRtl = langOption.dir === 'rtl';

  const stats = useMemo(() => computeLibraryStats(booksState), [booksState]);

  const continueBook = useMemo(() => {
    if (booksState.lastRead) {
      const found = ISLAMIC_BOOKS_CATALOG.find((b) => b.id === booksState.lastRead?.bookId);
      if (found) {
        return {
          book: found,
          chapterIndex: Math.min(
            booksState.lastRead.chapterIndex,
            Math.max(0, found.chapters.length - 1)
          ),
          isResuming: true,
        };
      }
    }
    return {
      book: ISLAMIC_BOOKS_CATALOG[0],
      chapterIndex: 0,
      isResuming: false,
    };
  }, [booksState.lastRead]);

  const filteredBooks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ISLAMIC_BOOKS_CATALOG.filter((book) => {
      if (activeCategory === 'Saved' && !booksState.savedBookIds.includes(book.id)) {
        return false;
      }
      if (
        activeCategory !== 'All' &&
        activeCategory !== 'Saved' &&
        book.category !== activeCategory
      ) {
        return false;
      }
      if (!q) return true;
      const localized = getCachedBookOverview(book.id, activeLanguage);
      return (
        book.title.toLowerCase().includes(q) ||
        book.arabicTitle.toLowerCase().includes(q) ||
        book.author.toLowerCase().includes(q) ||
        book.category.toLowerCase().includes(q) ||
        book.summary.toLowerCase().includes(q) ||
        book.sourceLabel.toLowerCase().includes(q) ||
        (book.searchKeywords || []).some((kw) => kw.toLowerCase().includes(q)) ||
        (localized?.title.toLowerCase().includes(q) ?? false) ||
        (localized?.summary.toLowerCase().includes(q) ?? false) ||
        book.chapters.some((ch) => ch.title.toLowerCase().includes(q))
      );
    });
  }, [activeCategory, searchQuery, booksState.savedBookIds, activeLanguage]);

  const selectedBook = useMemo(
    () => (selectedBookId ? ISLAMIC_BOOKS_CATALOG.find((b) => b.id === selectedBookId) || null : null),
    [selectedBookId]
  );

  const activeChapter =
    selectedBook && activeChapterIdx !== null
      ? selectedBook.chapters[activeChapterIdx] || selectedBook.chapters[0]
      : null;

  // Fetch / load cached overview translation whenever selectedBook or activeLanguage changes
  useEffect(() => {
    if (!selectedBook) {
      setTranslatedOverview(null);
      setOverviewLoading(false);
      setOverviewError(null);
      return;
    }

    if (activeLanguage === 'en') {
      setTranslatedOverview(null);
      setOverviewLoading(false);
      setOverviewError(null);
      return;
    }

    const cached = getCachedBookOverview(selectedBook.id, activeLanguage);
    if (cached) {
      setTranslatedOverview(cached);
      setOverviewLoading(false);
      setOverviewError(null);
      return;
    }

    let cancelled = false;
    setTranslatedOverview(null);
    setOverviewLoading(true);
    setOverviewError(null);

    void translateBookOverview(selectedBook, activeLanguage).then((res) => {
      if (cancelled) return;
      setOverviewLoading(false);
      if (res.ok) {
        setTranslatedOverview(res.data);
      } else {
        setOverviewError(res.error);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [selectedBook, activeLanguage, translationRetryNonce]);

  // Fetch / load cached chapter translation whenever activeChapter or activeLanguage changes
  useEffect(() => {
    if (!selectedBook || !activeChapter) {
      setTranslatedChapter(null);
      setChapterLoading(false);
      setChapterError(null);
      return;
    }

    if (activeLanguage === 'en') {
      setTranslatedChapter(null);
      setChapterLoading(false);
      setChapterError(null);
      return;
    }

    const cached = getCachedBookChapter(selectedBook.id, activeChapter.id, activeLanguage);
    if (cached) {
      setTranslatedChapter(cached);
      setChapterLoading(false);
      setChapterError(null);
      return;
    }

    let cancelled = false;
    setTranslatedChapter(null);
    setChapterLoading(true);
    setChapterError(null);

    void translateBookChapter(selectedBook, activeChapter, activeLanguage).then((res) => {
      if (cancelled) return;
      setChapterLoading(false);
      if (res.ok) {
        setTranslatedChapter(res.data);
      } else {
        setChapterError(res.error);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [selectedBook, activeChapter, activeLanguage, translationRetryNonce]);

  // Keep Books reading language synced whenever the user switches global language in Settings
  useEffect(() => {
    if (defaultLanguage && booksState.readerLanguage !== defaultLanguage) {
      setBooksState(setBookReaderLanguage(defaultLanguage));
    }
  }, [defaultLanguage]);

  const handleSelectReadingLanguage = (code: LanguageCode) => {
    void triggerSelectionHaptic();
    setBooksState(setBookReaderLanguage(code));
    onLanguageChange?.(code);
    setLanguagePickerOpen(false);
    const chosen = getBookLanguageOption(code);
    onToast?.(`Language switched to ${chosen.nativeLabel} (${chosen.label}).`);
  };

  const handleOpenBook = (book: IslamicBookItem, jumpToChapterIdx?: number) => {
    void triggerSelectionHaptic();
    setSelectedBookId(book.id);
    if (typeof jumpToChapterIdx === 'number') {
      const clamped = Math.max(0, Math.min(jumpToChapterIdx, book.chapters.length - 1));
      setActiveChapterIdx(clamped);
      setBooksState(setLastReadBookChapter(book.id, clamped));
    } else {
      setActiveChapterIdx(null);
    }
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleOpenChapter = (book: IslamicBookItem, chapterIdx: number) => {
    void triggerSelectionHaptic();
    const clamped = Math.max(0, Math.min(chapterIdx, book.chapters.length - 1));
    setActiveChapterIdx(clamped);
    setBooksState(setLastReadBookChapter(book.id, clamped));
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleToggleSave = (bookId: string, bookTitle: string) => {
    void triggerLightHaptic();
    const next = toggleSavedBook(bookId);
    setBooksState(next);
    const saved = next.savedBookIds.includes(bookId);
    onToast?.(saved ? `Saved "${bookTitle}" to your bookshelf.` : `Removed "${bookTitle}" from Saved.`);
  };

  const handleToggleChapterComplete = (book: IslamicBookItem, chapterId: string) => {
    const key = makeBookChapterKey(book.id, chapterId);
    const alreadyDone = booksState.completedChapterKeys.includes(key);
    const next = toggleBookChapterComplete(book.id, chapterId);
    setBooksState(next);
    if (!alreadyDone) {
      void triggerSuccessHaptic();
      playGentleCelebrationChime('star');
      const progress = computeBookProgress(book, next.completedChapterKeys);
      onToast?.(
        progress.isFinished
          ? `MashaAllah! Completed "${book.title}"!`
          : `Chapter marked complete (${progress.completedCount}/${progress.totalCount}).`
      );
    } else {
      void triggerLightHaptic();
    }
  };

  const handleCompleteAndNextChapter = (book: IslamicBookItem, currentIdx: number) => {
    const chapter = book.chapters[currentIdx];
    if (!chapter) return;
    const nextState = markBookChapterComplete(book.id, chapter.id);
    setBooksState(nextState);
    void triggerSuccessHaptic();
    playGentleCelebrationChime('star');

    if (currentIdx + 1 < book.chapters.length) {
      handleOpenChapter(book, currentIdx + 1);
      onToast?.(`Chapter ${chapter.number} completed! Moving to Chapter ${chapter.number + 1}.`);
    } else {
      setActiveChapterIdx(null);
      onToast?.(`MashaAllah! You completed "${book.title}".`);
    }
  };

  const readerSurfaceClasses: Record<BookReaderTheme, string> = {
    ivory:
      'bg-[var(--bg-surface)] text-[var(--text-primary)] border-[var(--border-subtle)]',
    sepia:
      'bg-[#F7EFE0] text-[#2B2115] border-[#DFCFAF]',
    night:
      'bg-[#081F15] text-[#ECFDF5] border-[#1D5238]',
  };

  const readerParagraphSize: Record<BookReaderFontSize, string> = {
    sm: isReadingRtl ? 'text-base leading-[2.05]' : 'text-sm leading-relaxed',
    md: isReadingRtl ? 'text-lg leading-[2.1]' : 'text-base leading-[1.8]',
    lg: isReadingRtl ? 'text-xl leading-[2.15]' : 'text-lg leading-[1.85]',
  };

  const filterTabs: LibraryFilterTab[] = ['All', 'Saved', ...ISLAMIC_BOOK_CATEGORIES];

  // Shared 1-Tap Language Pill Button
  const renderLanguageButton = (compactPill = false) => (
    <button
      type="button"
      onClick={() => {
        void triggerSelectionHaptic();
        setLanguagePickerOpen(true);
      }}
      aria-label={`${ui.chooseLanguageTitle}: ${langOption.nativeLabel}`}
      className={`min-h-[40px] rounded-full bg-white/14 border border-[#DFB958]/50 text-[#FDE68A] inline-flex items-center gap-1.5 font-extrabold active:scale-95 transition whitespace-nowrap ${
        compactPill ? 'px-2.5 text-[11px]' : 'px-3 text-xs'
      }`}
    >
      <Globe className="w-3.5 h-3.5 shrink-0" />
      <span className="max-w-[92px] truncate">{langOption.nativeLabel}</span>
    </button>
  );

  // VIEW 2: FULL CHAPTER READER
  if (selectedBook && activeChapter && activeChapterIdx !== null) {
    const isChapterDone = booksState.completedChapterKeys.includes(
      makeBookChapterKey(selectedBook.id, activeChapter.id)
    );
    const bookProgress = computeBookProgress(selectedBook, booksState.completedChapterKeys);
    const hasPrev = activeChapterIdx > 0;
    const hasNext = activeChapterIdx < selectedBook.chapters.length - 1;
    const noteText = booksState.bookNotes[selectedBook.id] || '';
    const isNightReader = booksState.readerTheme === 'night';
    const isSepiaReader = booksState.readerTheme === 'sepia';

    const displayBookTitle =
      translatedChapter?.bookTitle || translatedOverview?.title || selectedBook.title;
    const displayChapterTitle =
      translatedChapter?.title ||
      translatedOverview?.chapterTitles?.[activeChapterIdx] ||
      activeChapter.title;
    const displayQuoteRef = translatedChapter?.quoteRef || activeChapter.quoteRef;
    const displayParagraphs = translatedChapter?.paragraphs || activeChapter.paragraphs;
    const displayTakeaway = translatedChapter?.keyTakeaway || activeChapter.keyTakeaway;
    const displaySourceLabel = translatedOverview?.sourceLabel || selectedBook.sourceLabel;

    return (
      <div className="pb-[calc(2rem+env(safe-area-inset-bottom))] bg-[var(--bg-app)] text-[var(--text-primary)] min-h-full">
        <FlagshipScreenHeader
          title={displayBookTitle}
          subtitle={`Ch. ${activeChapter.number}/${selectedBook.chapters.length} · ${selectedBook.author}`}
          showBack={false}
          rightSlot={
            <button
              type="button"
              onClick={() => {
                void triggerSelectionHaptic();
                setSharePayload({
                  badge: `${selectedBook.category.toUpperCase()} · ISLAMIC BOOKS`,
                  title: `${displayBookTitle} — Ch. ${activeChapter.number}`,
                  arabic: activeChapter.arabicQuote,
                  translit: displayChapterTitle,
                  body: displayTakeaway,
                  source: `${selectedBook.author} · ${displayQuoteRef}`,
                  fileNameSlug: `book-${selectedBook.id}-${activeChapter.id}`,
                });
              }}
              aria-label="Share chapter quote as Status Card"
              className="min-w-[44px] min-h-[44px] rounded-full bg-white/12 border border-[#DFB958]/40 text-[#FDE68A] inline-flex items-center justify-center active:scale-95 transition"
            >
              <Share2 className="w-4 h-4" />
            </button>
          }
        >
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  void triggerSelectionHaptic();
                  setActiveChapterIdx(null);
                }}
                className="min-h-[40px] px-3 rounded-full bg-white/12 border border-white/20 text-xs font-extrabold text-white inline-flex items-center gap-1 active:scale-95 transition"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>{ui.backToBook}</span>
              </button>
              {renderLanguageButton(true)}
            </div>

            {/* Reader Theme & Font Controls */}
            <div className="flex items-center gap-1.5">
              <div
                role="group"
                aria-label="Reader paper theme"
                className="inline-flex items-center bg-black/25 p-0.5 rounded-full border border-white/15"
              >
                {(
                  [
                    { id: 'ivory', label: 'Day' },
                    { id: 'sepia', label: 'Sepia' },
                    { id: 'night', label: 'Night' },
                  ] as Array<{ id: BookReaderTheme; label: string }>
                ).map((themeOpt) => (
                  <button
                    key={themeOpt.id}
                    type="button"
                    onClick={() => {
                      void triggerLightHaptic();
                      setBooksState(setBookReaderPreferences({ readerTheme: themeOpt.id }));
                    }}
                    className={`min-h-[34px] px-2.5 rounded-full text-[11px] font-extrabold transition ${
                      booksState.readerTheme === themeOpt.id
                        ? 'bg-[#F5B935] text-[#112A1E]'
                        : 'text-emerald-100/85'
                    }`}
                  >
                    {themeOpt.label}
                  </button>
                ))}
              </div>

              <div
                role="group"
                aria-label="Reader text size"
                className="inline-flex items-center bg-black/25 p-0.5 rounded-full border border-white/15"
              >
                {(
                  [
                    { id: 'sm', label: 'A-' },
                    { id: 'md', label: 'A' },
                    { id: 'lg', label: 'A+' },
                  ] as Array<{ id: BookReaderFontSize; label: string }>
                ).map((sz) => (
                  <button
                    key={sz.id}
                    type="button"
                    onClick={() => {
                      void triggerLightHaptic();
                      setBooksState(setBookReaderPreferences({ readerFontSize: sz.id }));
                    }}
                    className={`min-h-[34px] min-w-[32px] px-2 rounded-full text-[11px] font-semibold transition ${
                      booksState.readerFontSize === sz.id
                        ? 'bg-[#F5B935] text-[#112A1E]'
                        : 'text-emerald-100/85'
                    }`}
                  >
                    {sz.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </FlagshipScreenHeader>

        <main className="px-4 pt-4 max-w-3xl mx-auto space-y-4">
          {/* Progress & Language Status Row */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-secondary)] tabular-nums">
            <span>
              Chapter {activeChapter.number} / {selectedBook.chapters.length} · {langOption.nativeLabel}
            </span>
            <span>{bookProgress.pct}%</span>
          </div>

          {/* Live Translation Loading or Honest Retry Banner */}
          {chapterLoading && (
            <div className="rounded-2xl bg-[var(--bg-surface)] border border-[#DFB958]/50 px-4 py-3 flex items-center gap-2.5 text-xs font-bold text-[#14532D] dark:text-[#FDE68A]">
              <Loader2 className="w-4 h-4 animate-spin shrink-0" />
              <span>
                {ui.translatingLabel} ({langOption.nativeLabel})
              </span>
            </div>
          )}

          {!chapterLoading && chapterError && activeLanguage !== 'en' && (
            <div className="rounded-2xl bg-[var(--bg-surface)] border border-amber-400/50 px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
              <p className="text-[var(--text-secondary)] font-semibold flex-1 min-w-[200px]">
                {ui.translationFallbackNotice}
              </p>
              <button
                type="button"
                onClick={() => setTranslationRetryNonce((n) => n + 1)}
                className="min-h-[38px] px-3 rounded-full bg-[#14532D] text-[#FDE68A] font-extrabold inline-flex items-center gap-1.5 shrink-0"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>{ui.translationRetry}</span>
              </button>
            </div>
          )}

          {/* Reading Sheet */}
          <article
            dir={isReadingRtl && translatedChapter ? 'rtl' : 'ltr'}
            className={`rounded-[24px] border p-5 sm:p-7 space-y-5 shadow-[0_6px_22px_rgba(18,52,32,0.07)] transition-colors ${
              readerSurfaceClasses[booksState.readerTheme]
            } ${isReadingRtl && translatedChapter ? 'text-right font-arabic' : ''}`}
          >
            <header className="space-y-1.5">
              <p
                className={`text-xs font-bold ${
                  isNightReader
                    ? 'text-[#FDE68A]'
                    : isSepiaReader
                      ? 'text-[#7C4A15]'
                      : 'text-[#14532D] dark:text-[#FDE68A]'
                }`}
              >
                {selectedBook.category} · {displaySourceLabel}
              </p>
              <h2 className="text-xl sm:text-2xl font-extrabold leading-snug">
                {displayChapterTitle}
              </h2>
            </header>

            {/* Framed Sacred Arabic Epigraph (always untouched canonical Arabic) */}
            <div
              className={`rounded-2xl border p-4 space-y-2 text-center ${
                isNightReader
                  ? 'bg-white/6 border-[#DFB958]/40'
                  : isSepiaReader
                    ? 'bg-[#EFE3CA] border-[#D6BE93]'
                    : 'bg-[var(--bg-elevated)] border-[#DFB958]/45'
              }`}
            >
              <p dir="rtl" className="font-arabic text-2xl sm:text-[28px] font-bold leading-[1.9]">
                {activeChapter.arabicQuote}
              </p>
              <p
                className={`text-xs font-semibold ${
                  isNightReader
                    ? 'text-emerald-200/85'
                    : isSepiaReader
                      ? 'text-[#6B5032]'
                      : 'text-[var(--text-secondary)]'
                }`}
              >
                {displayQuoteRef}
              </p>
            </div>

            {/* Body Paragraphs */}
            <div className={`space-y-4 ${readerParagraphSize[booksState.readerFontSize]}`}>
              {displayParagraphs.map((para, pIdx) => (
                <p key={pIdx} className="max-w-[68ch]">
                  {para}
                </p>
              ))}
            </div>

            {/* Practical Key Reflection Box */}
            <div
              className={`rounded-2xl border p-4 space-y-1.5 ${
                isNightReader
                  ? 'bg-emerald-900/45 border-emerald-500/40'
                  : isSepiaReader
                    ? 'bg-[#E9DBBF] border-[#C9AF7E]'
                    : 'bg-[#EAF5E4]/80 dark:bg-emerald-950/50 border-[#C3DFB2] dark:border-emerald-700/50'
              }`}
            >
              <p
                className={`text-xs font-extrabold ${
                  isNightReader
                    ? 'text-[#FDE68A]'
                    : isSepiaReader
                      ? 'text-[#4B361C]'
                      : 'text-[#14532D] dark:text-[#FDE68A]'
                }`}
              >
                {ui.keyReflection}
              </p>
              <p className="text-sm font-semibold leading-relaxed">{displayTakeaway}</p>
            </div>
          </article>

          {/* Personal Reading Note */}
          <section className="rounded-[24px] bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-4 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="ilmizo-book-note"
                className="text-xs font-extrabold text-[var(--text-primary)] inline-flex items-center gap-1.5"
              >
                <FileText className="w-4 h-4 text-[#14532D] dark:text-[#FDE68A]" />
                <span>{ui.personalNote}</span>
              </label>
              <span className="text-[11px] font-semibold text-[var(--text-muted)]">
                Saved privately on device
              </span>
            </div>
            <textarea
              id="ilmizo-book-note"
              rows={3}
              value={noteText}
              onChange={(e) => {
                setBooksState(saveBookReflectionNote(selectedBook.id, e.target.value));
              }}
              placeholder={ui.notePlaceholder}
              className="w-full rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[#14532D]/40"
            />
          </section>

          {/* Thumb-Zone Bottom Controls */}
          <div className="space-y-2.5 pt-1">
            <button
              type="button"
              onClick={() => handleCompleteAndNextChapter(selectedBook, activeChapterIdx)}
              className="w-full min-h-[50px] px-4 rounded-2xl bg-gradient-to-b from-[#FDE073] via-[#F5B935] to-[#E5A31E] text-[#112A1E] text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition"
            >
              <CheckCircle2 className="w-5 h-5" />
              <span>
                {hasNext
                  ? isChapterDone
                    ? `${ui.next} · Ch. ${activeChapter.number + 1}`
                    : `${ui.completeAndNext} · Ch. ${activeChapter.number + 1}`
                  : isChapterDone
                    ? `${ui.completed} ✓ · ${ui.backToBook}`
                    : `${ui.markComplete} ✓`}
              </span>
            </button>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                disabled={!hasPrev}
                onClick={() => handleOpenChapter(selectedBook, activeChapterIdx - 1)}
                className="min-h-[46px] px-3 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs font-extrabold text-[var(--text-primary)] inline-flex items-center justify-center gap-1.5 disabled:opacity-45 active:scale-95 transition"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>{ui.previous}</span>
              </button>
              <button
                type="button"
                onClick={() => handleToggleChapterComplete(selectedBook, activeChapter.id)}
                className={`min-h-[46px] px-3 rounded-2xl border text-xs font-extrabold inline-flex items-center justify-center gap-1.5 active:scale-95 transition ${
                  isChapterDone
                    ? 'bg-[#EAF5E4] dark:bg-emerald-900/50 border-[#22C55E]/55 text-[#14532D] dark:text-[#FDE68A]'
                    : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-primary)]'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{isChapterDone ? `${ui.completed} ✓` : ui.markComplete}</span>
              </button>
            </div>
          </div>
        </main>

        <StatusCardShareModal
          payload={sharePayload}
          onClose={() => setSharePayload(null)}
          onToast={onToast}
        />
        <BookLanguagePickerModal
          open={languagePickerOpen}
          activeLanguage={activeLanguage}
          title={ui.chooseLanguageTitle}
          hint={ui.chooseLanguageHint}
          onSelect={handleSelectReadingLanguage}
          onClose={() => setLanguagePickerOpen(false)}
        />
      </div>
    );
  }

  // VIEW 1B: SELECTED BOOK OVERVIEW & CHAPTER LIST
  if (selectedBook) {
    const progress = computeBookProgress(selectedBook, booksState.completedChapterKeys);
    const isSaved = booksState.savedBookIds.includes(selectedBook.id);
    const nextUnreadIdx = selectedBook.chapters.findIndex(
      (ch) => !booksState.completedChapterKeys.includes(makeBookChapterKey(selectedBook.id, ch.id))
    );
    const resumeIdx = nextUnreadIdx >= 0 ? nextUnreadIdx : 0;

    const displayTitle = translatedOverview?.title || selectedBook.title;
    const displaySummary = translatedOverview?.summary || selectedBook.summary;
    const displaySource = translatedOverview?.sourceLabel || selectedBook.sourceLabel;

    return (
      <div className="pb-[calc(2rem+env(safe-area-inset-bottom))] bg-[var(--bg-app)] text-[var(--text-primary)] min-h-full">
        <FlagshipScreenHeader
          title={displayTitle}
          subtitle={selectedBook.author}
          showBack={false}
          rightSlot={
            <button
              type="button"
              onClick={() => handleToggleSave(selectedBook.id, displayTitle)}
              aria-label={isSaved ? 'Remove book from saved shelf' : 'Save book to shelf'}
              aria-pressed={isSaved}
              className="min-w-[44px] min-h-[44px] rounded-full bg-white/12 border border-[#DFB958]/40 text-[#FDE68A] inline-flex items-center justify-center active:scale-95 transition"
            >
              <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
            </button>
          }
        >
          <div className="flex items-center justify-between gap-2 pt-1">
            <button
              type="button"
              onClick={() => {
                void triggerSelectionHaptic();
                setSelectedBookId(null);
              }}
              className="min-h-[40px] px-3 rounded-full bg-white/12 border border-white/20 text-xs font-extrabold text-white inline-flex items-center gap-1 active:scale-95 transition"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>{ui.backToBooks}</span>
            </button>
            {renderLanguageButton(false)}
          </div>
        </FlagshipScreenHeader>

        <main className="px-4 pt-4 max-w-4xl mx-auto space-y-5">
          {overviewLoading && (
            <div className="rounded-2xl bg-[var(--bg-surface)] border border-[#DFB958]/50 px-4 py-3 flex items-center gap-2.5 text-xs font-bold text-[#14532D] dark:text-[#FDE68A]">
              <Loader2 className="w-4 h-4 animate-spin shrink-0" />
              <span>
                {ui.translatingLabel} ({langOption.nativeLabel})
              </span>
            </div>
          )}

          {!overviewLoading && overviewError && activeLanguage !== 'en' && (
            <div className="rounded-2xl bg-[var(--bg-surface)] border border-amber-400/50 px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
              <p className="text-[var(--text-secondary)] font-semibold flex-1 min-w-[200px]">
                {ui.translationFallbackNotice}
              </p>
              <button
                type="button"
                onClick={() => setTranslationRetryNonce((n) => n + 1)}
                className="min-h-[38px] px-3 rounded-full bg-[#14532D] text-[#FDE68A] font-extrabold inline-flex items-center gap-1.5 shrink-0"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>{ui.translationRetry}</span>
              </button>
            </div>
          )}

          {/* Book Hero Summary Card */}
          <section
            dir={isReadingRtl && translatedOverview ? 'rtl' : 'ltr'}
            className={`rounded-[24px] bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-4 sm:p-5 shadow-[0_6px_20px_rgba(18,52,32,0.06)] flex flex-col sm:flex-row gap-4 ${
              isReadingRtl && translatedOverview ? 'text-right' : ''
            }`}
          >
            <div className="flex items-start gap-4">
              <IslamicBookCover book={selectedBook} displayTitle={displayTitle} compact />
              <div className="min-w-0 flex-1 space-y-1.5">
                <p className="text-xs font-semibold text-[var(--text-secondary)]">
                  {selectedBook.category} · {selectedBook.level} · {selectedBook.readingTimeMin} min
                </p>
                <h2 className="text-lg sm:text-xl font-extrabold text-[var(--text-primary)] leading-tight">
                  {displayTitle}
                </h2>
                <p dir="rtl" className="font-arabic text-lg font-bold text-[#14532D] dark:text-[#FDE68A]">
                  {selectedBook.arabicTitle}
                </p>
                <p className="text-xs font-medium text-[var(--text-secondary)]">{displaySource}</p>
              </div>
            </div>

            <div className="sm:border-l sm:border-[var(--border-subtle)] sm:pl-4 flex-1 flex flex-col justify-between gap-3">
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {displaySummary}
              </p>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-[var(--text-secondary)] tabular-nums">
                  <span>
                    {progress.completedCount} / {progress.totalCount} {ui.chaptersHeading} · {langOption.nativeLabel}
                  </span>
                  <span>{progress.pct}%</span>
                </div>
                <div className="h-2 rounded-full bg-[var(--bg-subtle)] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#14532D] via-[#22C55E] to-[#F59E0B] transition-all duration-300"
                    style={{ width: `${progress.pct}%` }}
                  />
                </div>
                <button
                  type="button"
                  onClick={() => handleOpenChapter(selectedBook, resumeIdx)}
                  className="w-full min-h-[48px] px-4 rounded-2xl bg-gradient-to-r from-[#0F3F24] via-[#14532D] to-[#1A6338] text-white border border-[#DFB958]/60 text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition"
                >
                  <BookOpen className="w-4 h-4 text-[#FDE68A]" />
                  <span>
                    {progress.completedCount > 0
                      ? `${ui.continueReading} · Ch. ${resumeIdx + 1}`
                      : `${ui.readChapter} 1 (${langOption.nativeLabel})`}
                  </span>
                </button>
              </div>
            </div>
          </section>

          {/* Chapters List */}
          <section aria-label="Book Chapters" className="space-y-2.5">
            <h3 className="text-sm font-extrabold text-[var(--text-primary)] px-1">
              {ui.chaptersHeading} ({selectedBook.chapters.length})
            </h3>
            <div className="rounded-[24px] bg-[var(--bg-surface)] border border-[var(--border-subtle)] divide-y divide-[var(--border-subtle)] overflow-hidden">
              {selectedBook.chapters.map((chapter, idx) => {
                const done = booksState.completedChapterKeys.includes(
                  makeBookChapterKey(selectedBook.id, chapter.id)
                );
                const localizedChapterTitle =
                  translatedOverview?.chapterTitles?.[idx] || chapter.title;
                return (
                  <button
                    key={chapter.id}
                    type="button"
                    onClick={() => handleOpenChapter(selectedBook, idx)}
                    className="w-full min-h-[68px] px-4 py-3.5 text-left flex items-center justify-between gap-3 hover:bg-[var(--bg-elevated)] active:scale-[0.99] transition"
                  >
                    <div className="flex items-start gap-3 min-w-0 flex-1">
                      <span
                        className={`w-9 h-9 rounded-full text-xs font-extrabold flex items-center justify-center shrink-0 tabular-nums ${
                          done
                            ? 'bg-[#22C55E] text-emerald-950'
                            : 'bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[#14532D] dark:text-[#FDE68A]'
                        }`}
                      >
                        {done ? <CheckCircle2 className="w-4 h-4" /> : String(chapter.number).padStart(2, '0')}
                      </span>
                      <div
                        dir={isReadingRtl && translatedOverview ? 'rtl' : 'ltr'}
                        className={`min-w-0 flex-1 ${
                          isReadingRtl && translatedOverview ? 'text-right' : ''
                        }`}
                      >
                        <p className="text-sm font-extrabold text-[var(--text-primary)] leading-snug">
                          {localizedChapterTitle}
                        </p>
                        <p className="text-xs text-[var(--text-secondary)] truncate mt-0.5">
                          {chapter.quoteRef}
                        </p>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
                  </button>
                );
              })}
            </div>
          </section>
        </main>

        <BookLanguagePickerModal
          open={languagePickerOpen}
          activeLanguage={activeLanguage}
          title={ui.chooseLanguageTitle}
          hint={ui.chooseLanguageHint}
          onSelect={handleSelectReadingLanguage}
          onClose={() => setLanguagePickerOpen(false)}
        />
      </div>
    );
  }

  // VIEW 1A: MAIN ISLAMIC BOOKS LIBRARY BOOKSHELF
  const continueProgress = computeBookProgress(
    continueBook.book,
    booksState.completedChapterKeys
  );
  const continueLocalized = getCachedBookOverview(continueBook.book.id, activeLanguage);

  return (
    <div className="pb-[calc(2rem+env(safe-area-inset-bottom))] bg-[var(--bg-app)] text-[var(--text-primary)] min-h-full">
      <FlagshipScreenHeader
        title={ui.libraryTitle}
        subtitle={ui.librarySubtitle}
        extraBottomPadding={false}
        rightSlot={renderLanguageButton(false)}
      >
        {/* Live Search Input inside Header */}
        <div className="relative">
          <Search
            className="w-4 h-4 text-emerald-200/80 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={ui.searchPlaceholder}
            aria-label="Search Islamic Books"
            className="w-full min-h-[44px] pl-10 pr-10 rounded-2xl bg-white/12 border border-white/20 text-sm text-white placeholder:text-emerald-100/70 focus:outline-none focus:ring-2 focus:ring-[#FDE68A]/70"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear book search"
              className="w-9 h-9 rounded-full text-emerald-100 hover:bg-white/10 inline-flex items-center justify-center absolute right-1 top-1/2 -translate-y-1/2"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </FlagshipScreenHeader>

      <main className="px-4 pt-4 max-w-6xl mx-auto space-y-5">
        {/* 1-Tap Quick Reading Language Switcher Bar (All 11 App Languages) */}
        <div
          aria-label="Quick Book Reading Language Selector"
          className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5"
        >
          {(['en', 'ur', 'hi', 'hinglish', 'ar'] as LanguageCode[]).map((code) => {
            const opt = getBookLanguageOption(code);
            const active = activeLanguage === code;
            return (
              <button
                key={code}
                type="button"
                onClick={() => handleSelectReadingLanguage(code)}
                aria-pressed={active}
                className={`min-h-[38px] px-3 rounded-full text-xs font-extrabold whitespace-nowrap shrink-0 border transition active:scale-95 ${
                  active
                    ? 'bg-[#14532D] text-[#FDE68A] border-[#DFB958]/80 shadow-2xs'
                    : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:text-[var(--text-primary)]'
                }`}
              >
                {opt.nativeLabel}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => {
              void triggerSelectionHaptic();
              setLanguagePickerOpen(true);
            }}
            className="min-h-[38px] px-3 rounded-full text-xs font-extrabold whitespace-nowrap shrink-0 border border-[#DFB958]/60 bg-[#FEF9E7] dark:bg-emerald-950/60 text-[#14532D] dark:text-[#FDE68A] inline-flex items-center gap-1 active:scale-95 transition"
          >
            <Globe className="w-3.5 h-3.5" />
            <span>+6 Languages</span>
          </button>
        </div>

        {/* Clean Unboxed Library Stats & Active Reading Language Row */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[var(--text-secondary)] tabular-nums px-0.5">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-extrabold text-[var(--text-primary)]">
              {stats.totalBooks} Books
            </span>
            <span aria-hidden="true">·</span>
            <span>{stats.chaptersCompleted} Chapters Read</span>
            <span aria-hidden="true">·</span>
            <span>{stats.savedCount} {ui.savedTab}</span>
          </div>
          <button
            type="button"
            onClick={() => {
              void triggerSelectionHaptic();
              setLanguagePickerOpen(true);
            }}
            className="inline-flex items-center gap-1.5 font-extrabold text-[#14532D] dark:text-[#FDE68A] hover:underline"
          >
            <Globe className="w-3.5 h-3.5" />
            <span>
              {ui.readingLanguage}: {langOption.nativeLabel}
            </span>
          </button>
        </div>

        {/* Continue Reading / Featured Spotlight */}
        <section aria-label="Continue Reading">
          <div className="rounded-[24px] bg-gradient-to-br from-[#0F4A2C] via-[#0B3923] to-[#072416] text-white border border-[#DFB958]/60 p-4 sm:p-5 shadow-[0_8px_24px_rgba(7,34,21,0.18)] flex items-center gap-4">
            <IslamicBookCover
              book={continueBook.book}
              displayTitle={continueLocalized?.title || continueBook.book.title}
              compact
            />
            <div className="min-w-0 flex-1 space-y-2">
              <p className="text-xs font-bold text-[#FDE68A]">
                {continueBook.isResuming ? ui.continueReading : ui.recommendedStart} ·{' '}
                {continueBook.book.category}
              </p>
              <h2
                dir={isReadingRtl && continueLocalized ? 'rtl' : 'ltr'}
                className="text-base sm:text-lg font-extrabold leading-tight truncate"
              >
                {continueLocalized?.title || continueBook.book.title}
              </h2>
              <p
                dir={isReadingRtl && continueLocalized ? 'rtl' : 'ltr'}
                className="text-xs text-emerald-100/85 line-clamp-2 leading-snug"
              >
                {continueBook.isResuming
                  ? `Ch. ${continueBook.chapterIndex + 1}: ${
                      continueLocalized?.chapterTitles?.[continueBook.chapterIndex] ||
                      continueBook.book.chapters[continueBook.chapterIndex]?.title
                    }`
                  : continueLocalized?.summary || continueBook.book.summary}
              </p>

              <div className="flex items-center gap-3 pt-0.5">
                <button
                  type="button"
                  onClick={() => handleOpenBook(continueBook.book, continueBook.chapterIndex)}
                  className="min-h-[44px] px-4 rounded-full bg-gradient-to-b from-[#FDE073] via-[#F5B935] to-[#E5A31E] text-[#112A1E] text-xs font-extrabold inline-flex items-center gap-1.5 shadow-sm active:scale-95 transition whitespace-nowrap"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>{continueBook.isResuming ? ui.continueReading : ui.openBook}</span>
                </button>
                <span className="text-xs font-bold text-emerald-100/85 tabular-nums whitespace-nowrap">
                  {continueProgress.pct}%
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter Islamic Books by Category"
          className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
        >
          {filterTabs.map((cat) => {
            const active = activeCategory === cat;
            const tabLabel =
              cat === 'All'
                ? ui.allTab
                : cat === 'Saved'
                  ? `${ui.savedTab} (${booksState.savedBookIds.length})`
                  : cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  void triggerSelectionHaptic();
                  setActiveCategory(cat);
                }}
                className={`min-h-[40px] px-3.5 rounded-full text-xs font-extrabold whitespace-nowrap shrink-0 border transition active:scale-95 ${
                  active
                    ? 'bg-[#14532D] text-[#FDE68A] border-[#DFB958]/70 shadow-2xs'
                    : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:text-[var(--text-primary)]'
                }`}
              >
                {tabLabel}
              </button>
            );
          })}
        </div>

        {/* Bookshelf Grid */}
        {filteredBooks.length === 0 ? (
          <div className="rounded-[24px] bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-8 text-center space-y-2">
            <BookMarked className="w-8 h-8 text-[var(--text-muted)] mx-auto" />
            <p className="text-sm font-extrabold text-[var(--text-primary)]">
              No books match your filter
            </p>
            <p className="text-xs text-[var(--text-secondary)]">
              Try another category or clear your search term to browse all {ISLAMIC_BOOKS_CATALOG.length} books.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('All');
                setSearchQuery('');
              }}
              className="mt-2 min-h-[44px] px-4 rounded-full bg-[#14532D] text-[#FDE68A] text-xs font-extrabold"
            >
              Show All Books
            </button>
          </div>
        ) : (
          <section
            aria-label="Islamic Bookshelf"
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5"
          >
            {filteredBooks.map((book) => {
              const progress = computeBookProgress(book, booksState.completedChapterKeys);
              const isSaved = booksState.savedBookIds.includes(book.id);
              const cachedOverview = getCachedBookOverview(book.id, activeLanguage);
              const cardTitle = cachedOverview?.title || book.title;

              return (
                <article
                  key={book.id}
                  className="rounded-[22px] bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-2.5 flex flex-col justify-between gap-2.5 shadow-[0_4px_14px_rgba(18,52,32,0.05)] dark:shadow-none hover:border-[#14532D]/45 dark:hover:border-[#DFB958]/45 transition"
                >
                  <div className="space-y-2.5">
                    <div className="relative">
                      <button
                        type="button"
                        onClick={() => handleOpenBook(book)}
                        aria-label={`Open ${cardTitle} by ${book.author}`}
                        className="w-full text-left block active:scale-[0.98] transition"
                      >
                        <IslamicBookCover book={book} displayTitle={cardTitle} />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleToggleSave(book.id, cardTitle)}
                        aria-label={isSaved ? `Remove ${cardTitle} from Saved` : `Save ${cardTitle}`}
                        aria-pressed={isSaved}
                        className="absolute top-2 right-2 w-9 h-9 rounded-full bg-black/45 backdrop-blur-xs border border-white/25 text-[#FDE68A] flex items-center justify-center active:scale-90 transition"
                      >
                        <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleOpenBook(book)}
                      dir={isReadingRtl && cachedOverview ? 'rtl' : 'ltr'}
                      className={`w-full space-y-1 px-0.5 ${
                        isReadingRtl && cachedOverview ? 'text-right' : 'text-left'
                      }`}
                    >
                      <h3 className="text-sm font-extrabold text-[var(--text-primary)] leading-snug line-clamp-2">
                        {cardTitle}
                      </h3>
                      <p className="text-xs text-[var(--text-secondary)] truncate">{book.author}</p>
                    </button>
                  </div>

                  <div className="px-0.5 space-y-1.5">
                    <div className="flex items-center justify-between text-[11px] font-semibold text-[var(--text-muted)] tabular-nums">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3 h-3 shrink-0" aria-hidden="true" />
                        <span>{book.readingTimeMin}m</span>
                      </span>
                      <span>
                        {progress.completedCount}/{progress.totalCount} ch
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-[var(--bg-subtle)] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#14532D] to-[#22C55E] transition-all duration-300"
                        style={{ width: `${progress.pct}%` }}
                      />
                    </div>
                  </div>
                </article>
              );
            })}
          </section>
        )}
      </main>

      <BookLanguagePickerModal
        open={languagePickerOpen}
        activeLanguage={activeLanguage}
        title={ui.chooseLanguageTitle}
        hint={ui.chooseLanguageHint}
        onSelect={handleSelectReadingLanguage}
        onClose={() => setLanguagePickerOpen(false)}
      />
    </div>
  );
};
