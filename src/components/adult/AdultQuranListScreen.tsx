import React, { useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Bookmark,
  BookOpen,
  ChevronRight,
  ChevronUp,
  Download,
  HardDrive,
  Headphones,
  Layers,
  Loader2,
  Pause,
  Play,
  Search,
  SkipBack,
  SkipForward,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { ALL_114_SURAHS, getSurahOfflineAvailability } from '../../data/quranData';
import { ALL_30_JUZ_BOUNDARIES } from '../../engines/adultLearningEngines';
import { OfflineQuranSearchResult } from '../../services/quranOfflineManager';
import { AudioManagerState } from '../../services/audioManager';
import { QuranBookmark, UserProfile } from '../../types/ilmizo';
import { ScreenBackButton } from '../pwa/PWAComponents';
import { BookmarkPopButton } from '../feedback/AdultMicroInteractions';
import { triggerLightHaptic, triggerSelectionHaptic } from '../../services/hapticsService';
import { BusyDayMicroWirdCard } from './BusyDayMicroWirdCard';
import {
  DailyQuranGoalOption,
  loadDailyQuranGoal,
  saveDailyQuranGoal,
} from '../../services/dailyHabitsEngine';

export type QuranSortMode = 'asc' | 'desc' | 'shortest' | 'longest';
export type QuranRevealFilter = 'all' | 'Meccan' | 'Medinan' | 'offline';

interface AdultQuranListScreenProps {
  user: UserProfile;
  quranTab: 'Surah' | 'Juz' | 'Bookmarks';
  onChangeQuranTab: (tab: 'Surah' | 'Juz' | 'Bookmarks') => void;
  surahSearch: string;
  onChangeSurahSearch: (value: string) => void;
  offlineVerseMatches: OfflineQuranSearchResult[];
  bookmarks: QuranBookmark[];
  downloadedSurahNumbers: number[];
  cachedSurahNumbers: number[];
  audioState: AudioManagerState;
  khatamCard: React.ReactNode;
  onOpenSurah: (surahNumber: number, ayahNumber: number) => void;
  onToggleBookmark: (payload: {
    surahNumber: number;
    surahName: string;
    ayahNumber: number;
    arabicSnippet: string;
  }) => void;
  onDownloadSurahOffline: (surahNumber: number) => Promise<{ ok: boolean; error?: string }>;
  onDeleteOfflineSurah: (surahNumber: number) => Promise<void>;
  onToggleRecitationSurah: (surahNumber: number) => void;
  onSwitchRecitationSurah: (surahNumber: number) => void;
  onOpenFullPlayer: () => void;
  versesReadToday?: number;
  onToast: (msg: string) => void;
  t: (key: any) => string;
}

const SORT_LABELS: Record<QuranSortMode, string> = {
  asc: 'Sort by',
  desc: '114 → 1',
  shortest: 'Shortest',
  longest: 'Longest',
};

const MiniMosqueBadgeIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 36 36" className={className} fill="none" aria-hidden="true">
    <path
      d="M18 4 C18.8 5.4 19.6 6.4 19.6 7.4 C19.6 8.3 18.9 9 18 9 C17.1 9 16.4 8.3 16.4 7.4 C16.4 6.4 17.2 5.4 18 4 Z"
      fill="currentColor"
    />
    <path
      d="M11 19 C11 12.8 25 12.8 25 19 V30 H11 Z"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path d="M15.5 30 V24.5 C15.5 22.8 20.5 22.8 20.5 24.5 V30" stroke="currentColor" strokeWidth="1.8" />
    <rect x="5" y="15" width="3.5" height="15" rx="1" stroke="currentColor" strokeWidth="1.8" />
    <path d="M4.8 15 L6.75 10.5 L8.7 15" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    <rect x="27.5" y="15" width="3.5" height="15" rx="1" stroke="currentColor" strokeWidth="1.8" />
    <path d="M27.3 15 L29.25 10.5 L31.2 15" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    <line x1="3" y1="30" x2="33" y2="30" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const AdultQuranListScreen: React.FC<AdultQuranListScreenProps> = ({
  user,
  quranTab,
  onChangeQuranTab,
  surahSearch,
  onChangeSurahSearch,
  offlineVerseMatches,
  bookmarks,
  downloadedSurahNumbers,
  cachedSurahNumbers,
  audioState,
  khatamCard,
  onOpenSurah,
  onToggleBookmark,
  onDownloadSurahOffline,
  onDeleteOfflineSurah,
  onToggleRecitationSurah,
  onSwitchRecitationSurah,
  onOpenFullPlayer,
  versesReadToday = 0,
  onToast,
  t,
}) => {
  const [sortMode, setSortMode] = useState<QuranSortMode>('asc');
  const [revealFilter, setRevealFilter] = useState<QuranRevealFilter>('all');
  const [showFilters, setShowFilters] = useState(false);
  const [idleMiniBarCollapsed, setIdleMiniBarCollapsed] = useState(false);
  const [dailyGoal, setDailyGoal] = useState<DailyQuranGoalOption>(() => loadDailyQuranGoal());
  const goalPct = Math.min(100, Math.round((versesReadToday / Math.max(1, dailyGoal)) * 100));

  const cycleSortMode = () => {
    void triggerSelectionHaptic();
    setSortMode((prev) =>
      prev === 'asc' ? 'desc' : prev === 'desc' ? 'shortest' : prev === 'shortest' ? 'longest' : 'asc'
    );
  };

  const filteredSurahs = useMemo(() => {
    const q = surahSearch.trim().toLowerCase();
    const matched = ALL_114_SURAHS.filter((s) => {
      if (q) {
        const hit =
          s.nameTranslit.toLowerCase().includes(q) ||
          s.nameEnglish.toLowerCase().includes(q) ||
          s.nameArabic.includes(surahSearch.trim()) ||
          String(s.number).includes(q);
        if (!hit) return false;
      }
      if (revealFilter === 'Meccan' || revealFilter === 'Medinan') {
        return s.revelationType === revealFilter;
      }
      if (revealFilter === 'offline') {
        const state = getSurahOfflineAvailability(s.number, downloadedSurahNumbers, cachedSurahNumbers);
        return state === 'bundled_full' || state === 'downloaded';
      }
      return true;
    });

    const sorted = [...matched];
    if (sortMode === 'desc') sorted.sort((a, b) => b.number - a.number);
    else if (sortMode === 'shortest') sorted.sort((a, b) => a.ayahCount - b.ayahCount);
    else if (sortMode === 'longest') sorted.sort((a, b) => b.ayahCount - a.ayahCount);
    return sorted;
  }, [surahSearch, revealFilter, sortMode, downloadedSurahNumbers, cachedSurahNumbers]);

  // Real Qari Audio Mini-Player state (defaults to active playing Surah or Last Read Surah)
  const activeAudioSurahNumber =
    audioState.quranSequence.surahNumber || user.lastRead.surahNumber || 1;
  const activeAudioSurah =
    ALL_114_SURAHS.find((s) => s.number === activeAudioSurahNumber) || ALL_114_SURAHS[0];
  const isAudioPlaying = audioState.status === 'playing';
  const isAudioLoading = audioState.status === 'loading';
  const isAudioPaused = audioState.status === 'paused';
  const isAudioActive = isAudioPlaying || isAudioLoading || isAudioPaused;
  const showFullMiniBar = isAudioActive || !idleMiniBarCollapsed;

  const handlePrevSurahAudio = () => {
    void triggerSelectionHaptic();
    const prevNum = activeAudioSurah.number > 1 ? activeAudioSurah.number - 1 : 114;
    onSwitchRecitationSurah(prevNum);
  };

  const handleNextSurahAudio = () => {
    void triggerSelectionHaptic();
    const nextNum = activeAudioSurah.number < 114 ? activeAudioSurah.number + 1 : 1;
    onSwitchRecitationSurah(nextNum);
  };

  return (
    <div
      className={`${
        showFullMiniBar
          ? 'pb-[calc(5.5rem+env(safe-area-inset-bottom))] lg:pb-20'
          : 'pb-[calc(2.5rem+env(safe-area-inset-bottom))] lg:pb-12'
      } bg-[var(--bg-app)] text-[var(--text-primary)] min-h-full transition-colors`}
    >
      {/* 1. EMERALD MOSQUE-ARCH HEADER + GOLDEN SEGMENTED PILL TABS */}
      <div className="relative overflow-hidden bg-gradient-to-b from-[#072B1B] via-[#0D3F26] to-[#0A321F] text-white rounded-b-[28px] shadow-[0_8px_24px_rgba(7,32,20,0.22)] border-b border-[#DFB958]/25">
        {/* Subtle Mosque Silhouette Backdrop */}
        <img
          src="/assets/illustrations/adult_mosque_banner.webp"
          alt=""
          aria-hidden="true"
          loading="eager"
          decoding="async"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-22 pointer-events-none select-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#072719]/80 via-[#0B3923]/65 to-[#082A1A]/92 pointer-events-none"
        />
        {/* Subtle Pointed Arch Gold Accent behind Title */}
        <svg
          viewBox="0 0 360 120"
          aria-hidden="true"
          className="absolute inset-x-0 top-0 w-full h-28 pointer-events-none opacity-35"
          preserveAspectRatio="none"
        >
          <path
            d="M40 120 C85 88 125 46 180 12 C235 46 275 88 320 120"
            fill="none"
            stroke="#DFB958"
            strokeWidth="1.2"
          />
        </svg>

        <div className="relative z-10 px-4 pt-safe pb-4 max-w-5xl mx-auto space-y-3.5">
          {/* Top Bar: Back Button · Quran / Read · Learn · Reflect · Gold Bookmark Button */}
          <div className="flex items-center justify-between gap-2 pt-2">
            <ScreenBackButton variant="dark" />

            <div className="text-center min-w-0">
              <h1 className="text-[22px] font-extrabold tracking-tight text-white leading-tight">
                {t('quran') || 'Quran'}
              </h1>
              <p className="text-xs font-medium text-emerald-100/85 tracking-wide mt-0.5">
                Read · Learn · Reflect
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                void triggerSelectionHaptic();
                onChangeQuranTab(quranTab === 'Bookmarks' ? 'Surah' : 'Bookmarks');
              }}
              aria-label="Open Bookmarked Verses"
              title="Bookmarks"
              className={`min-w-[44px] min-h-[44px] w-11 h-11 rounded-full border flex items-center justify-center transition active:scale-95 ${
                quranTab === 'Bookmarks'
                  ? 'bg-[#F5B935] border-[#FEF08A] text-[#112A1E]'
                  : 'bg-[#082B1B]/75 border-[#DFB958]/70 text-[#FDE68A] hover:bg-white/10'
              }`}
            >
              <Bookmark className="w-4 h-4" />
            </button>
          </div>

          {/* Segmented Pill Bar: Surah | Juz | Bookmarks (N) */}
          <div className="grid grid-cols-[1fr_0.85fr_1.4fr] gap-1 bg-[#051E13]/80 border border-[#DFB958]/25 p-1 rounded-full shadow-inner">
            {(
              [
                { id: 'Surah' as const, label: t('surah') || 'Surah', icon: BookOpen },
                { id: 'Juz' as const, label: t('juz') || 'Juz', icon: Layers },
                {
                  id: 'Bookmarks' as const,
                  label: `${t('bookmarks') || 'Bookmarks'} (${bookmarks.length})`,
                  icon: Bookmark,
                },
              ] as const
            ).map((tabItem) => {
              const Icon = tabItem.icon;
              const active = quranTab === tabItem.id;
              return (
                <button
                  key={tabItem.id}
                  type="button"
                  onClick={() => {
                    void triggerSelectionHaptic();
                    onChangeQuranTab(tabItem.id);
                  }}
                  className={`min-h-[40px] px-2 py-1.5 rounded-full text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition whitespace-nowrap ${
                    active
                      ? 'bg-gradient-to-b from-[#FDE073] via-[#F5B935] to-[#E5A31E] text-[#112A1E] shadow-[0_3px_10px_rgba(245,185,53,0.35)]'
                      : 'text-emerald-100/90 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">{tabItem.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Content Container */}
      <div className="px-4 pt-3.5 space-y-3.5 max-w-5xl mx-auto">
        {/* 1B. COMPACT DAILY READING GOAL STRIP */}
        {quranTab === 'Surah' && !surahSearch.trim() && (
          <div className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] px-3.5 py-3 shadow-2xs space-y-2">
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="text-xs font-extrabold text-[var(--text-primary)] tabular-nums">
                  Daily Reading Goal · {versesReadToday}/{dailyGoal} Ayahs
                </p>
                <p className="text-[11px] text-[var(--text-secondary)] truncate">
                  {versesReadToday >= dailyGoal
                    ? 'Alhamdulillah! Today’s goal completed.'
                    : `Resume ${user.lastRead.surahName} ${user.lastRead.surahNumber}:${user.lastRead.ayahNumber}`}
                </p>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <div className="inline-flex items-center p-0.5 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)]">
                  {([10, 20, 50] as const).map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => {
                        void triggerSelectionHaptic();
                        setDailyGoal(g);
                        saveDailyQuranGoal(g);
                        onToast(`Daily Quran goal set to ${g} Ayahs`);
                      }}
                      className={`min-h-[30px] px-2 rounded-lg text-[11px] font-extrabold tabular-nums transition ${
                        dailyGoal === g
                          ? 'bg-[#14532D] text-amber-300'
                          : 'text-[var(--text-secondary)]'
                      }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    void triggerLightHaptic();
                    onOpenSurah(user.lastRead.surahNumber || 1, user.lastRead.ayahNumber || 1);
                  }}
                  className="min-h-[34px] px-3 rounded-xl bg-[#14532D] hover:bg-emerald-800 text-white text-xs font-extrabold active:scale-95 transition whitespace-nowrap"
                >
                  Resume
                </button>
              </div>
            </div>
            <div className="h-1.5 rounded-full bg-emerald-950/10 dark:bg-white/10 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#14532D] via-[#22C55E] to-[#D4AF37] transition-all duration-300"
                style={{ width: `${Math.max(versesReadToday > 0 ? 6 : 0, goalPct)}%` }}
              />
            </div>
          </div>
        )}

        {/* 2. SPLIT KHATAM PLANNER CARD */}
        {quranTab === 'Surah' && !surahSearch.trim() && khatamCard}

        {/* 2B. BUSY-DAY 3/5/10-MIN MICRO-WIRD */}
        {quranTab === 'Surah' && !surahSearch.trim() && (
          <BusyDayMicroWirdCard
            reciterName={user.reciterName}
            onOpenSurah={onOpenSurah}
            onToast={onToast}
          />
        )}

        {/* 3. SEARCH BAR + CIRCULAR FILTER BUTTON */}
        <div className="flex items-center gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={surahSearch}
              onChange={(e) => onChangeSurahSearch(e.target.value)}
              placeholder="Search Surah, Arabic or Translation..."
              className="w-full min-h-[44px] rounded-full bg-[var(--bg-surface)] border border-[#E5DAC2] dark:border-[var(--border-subtle)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] pl-10 pr-9 py-2.5 text-xs font-medium shadow-[0_2px_8px_rgba(15,41,30,0.04)] focus:outline-none focus:ring-2 focus:ring-[#14532D]/35 dark:focus:ring-amber-400/40"
            />
            {surahSearch && (
              <button
                type="button"
                onClick={() => onChangeSurahSearch('')}
                aria-label="Clear search"
                className="w-7 h-7 rounded-full flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-primary)] absolute right-2 top-1/2 -translate-y-1/2"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              void triggerLightHaptic();
              setShowFilters((prev) => !prev);
            }}
            aria-label="Filter Surahs"
            aria-expanded={showFilters}
            className={`min-w-[44px] min-h-[44px] w-11 h-11 rounded-full border flex items-center justify-center shrink-0 transition active:scale-95 ${
              showFilters || revealFilter !== 'all'
                ? 'bg-[#14532D] border-[#14532D] text-[#FEF3C7]'
                : 'bg-[var(--bg-surface)] border-[#E5DAC2] dark:border-[var(--border-subtle)] text-[var(--text-primary)] shadow-[0_2px_8px_rgba(15,41,30,0.04)]'
            }`}
          >
            <SlidersHorizontal className="w-4 h-4" />
          </button>
        </div>

        {/* Collapsible Filter Chips (All / Meccan / Medinan / Saved Offline) */}
        {showFilters && quranTab === 'Surah' && (
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
            {(
              [
                { id: 'all', label: 'All 114' },
                { id: 'Meccan', label: 'Makkan' },
                { id: 'Medinan', label: 'Madinan' },
                { id: 'offline', label: 'Offline Ready' },
              ] as const
            ).map((chip) => (
              <button
                key={chip.id}
                type="button"
                onClick={() => {
                  void triggerSelectionHaptic();
                  setRevealFilter(chip.id);
                }}
                className={`min-h-[36px] px-3 rounded-full text-xs font-bold whitespace-nowrap border transition ${
                  revealFilter === chip.id
                    ? 'bg-[#14532D] text-[#FEF3C7] border-[#14532D]'
                    : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
                }`}
              >
                {chip.label}
              </button>
            ))}
          </div>
        )}

        {/* Offline Verse Search Matches */}
        {surahSearch.trim().length >= 2 && offlineVerseMatches.length > 0 && (
          <div className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-3 space-y-2 shadow-2xs">
            <p className="text-xs font-extrabold text-[#14532D] dark:text-amber-300 uppercase tracking-wider">
              Matching Verses in Offline Quran ({offlineVerseMatches.length})
            </p>
            <div className="divide-y divide-[var(--divider)] max-h-56 overflow-y-auto">
              {offlineVerseMatches.map((m) => (
                <button
                  key={`${m.surahNumber}_${m.ayahNumberInSurah}`}
                  type="button"
                  onClick={() => onOpenSurah(m.surahNumber, m.ayahNumberInSurah)}
                  className="w-full py-2.5 text-left hover:bg-[var(--bg-elevated)] px-2 rounded-xl transition space-y-0.5"
                >
                  <div className="flex items-center justify-between text-xs font-bold text-[var(--text-primary)]">
                    <span>
                      {m.surahNumber}. {m.surahNameTranslit} · Ayah {m.ayahNumberInSurah} (Juz{' '}
                      {m.juzNumber})
                    </span>
                    <span className="text-[11px] font-semibold text-amber-700 dark:text-amber-300">
                      {m.matchedField}
                    </span>
                  </div>
                  <p className="font-arabic text-base text-[var(--text-primary)] text-right" dir="rtl">
                    {m.arabicUthmani}
                  </p>
                  <p className="text-xs text-[var(--text-secondary)] line-clamp-2">
                    {m.translationSnippet}
                  </p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* 4. TAB CONTENT: BOOKMARKS | JUZ | ALL 114 SURAHS */}
        {quranTab === 'Bookmarks' ? (
          <div className="space-y-2.5">
            {bookmarks.length === 0 ? (
              <div className="rounded-[22px] bg-[var(--bg-surface)] p-8 text-center border border-[var(--border-subtle)]">
                <p className="text-xs font-bold text-[var(--text-secondary)]">
                  No verses bookmarked yet. Tap the Bookmark icon while reading any Surah.
                </p>
              </div>
            ) : (
              bookmarks.map((bm) => (
                <div
                  key={bm.id}
                  className="w-full text-left rounded-[20px] bg-[var(--bg-surface)] p-3.5 shadow-[0_3px_12px_rgba(20,55,35,0.05)] border border-[#EAE0CA] dark:border-[var(--border-subtle)] flex items-center justify-between gap-2"
                >
                  <button
                    type="button"
                    onClick={() => onOpenSurah(bm.surahNumber, bm.ayahNumber)}
                    className="flex-1 text-left min-w-0"
                  >
                    <p className="text-sm font-extrabold text-[var(--text-primary)]">
                      {bm.surahName} · Ayah {bm.ayahNumber}
                    </p>
                    <p className="font-arabic text-lg text-[#14532D] dark:text-amber-300 mt-0.5 truncate">
                      {bm.arabicSnippet}
                    </p>
                  </button>
                  <BookmarkPopButton
                    saved
                    onToggle={() =>
                      onToggleBookmark({
                        surahNumber: bm.surahNumber,
                        surahName: bm.surahName,
                        ayahNumber: bm.ayahNumber,
                        arabicSnippet: bm.arabicSnippet,
                      })
                    }
                  />
                </div>
              ))
            )}
          </div>
        ) : quranTab === 'Juz' ? (
          <div className="grid grid-cols-2 gap-2.5">
            {ALL_30_JUZ_BOUNDARIES.map((juzInfo) => {
              const endSurahMeta = ALL_114_SURAHS.find(
                (s) => s.number === juzInfo.endSurahNumber
              );
              return (
                <button
                  key={juzInfo.juz}
                  type="button"
                  onClick={() => onOpenSurah(juzInfo.startSurahNumber, juzInfo.startAyahNumber)}
                  className="rounded-[20px] bg-[var(--bg-surface)] p-3.5 shadow-[0_3px_12px_rgba(20,55,35,0.05)] border border-[#EAE0CA] dark:border-[var(--border-subtle)] hover:border-[#14532D]/50 dark:hover:border-amber-400/50 text-left transition active:scale-[0.98]"
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-7 h-7 rounded-full bg-[#CEE5BC] dark:bg-emerald-900/60 text-[#14532D] dark:text-emerald-200 text-xs font-extrabold inline-flex items-center justify-center tabular-nums">
                        {juzInfo.juz}
                      </span>
                      <span className="text-sm font-extrabold text-[var(--text-primary)]">
                        Juz {juzInfo.juz}
                      </span>
                    </span>
                    <span className="font-arabic text-sm text-[#14532D] dark:text-amber-300 font-bold">
                      {juzInfo.nameArabic}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] font-semibold mt-1.5 truncate">
                    {juzInfo.startSurahName} · Ayah {juzInfo.startAyahNumber}
                  </p>
                  <p className="text-[11px] text-[var(--text-muted)] truncate">
                    Ends: {endSurahMeta?.nameTranslit || `Surah ${juzInfo.endSurahNumber}`}{' '}
                    {juzInfo.endAyahNumber}
                  </p>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="space-y-2.5">
            {/* Section Header: Mosque Icon + All 114 Surahs + Sort by ↓ */}
            <div className="flex items-center justify-between px-0.5 pt-0.5">
              <h2 className="text-[17px] font-extrabold text-[var(--text-primary)] tracking-tight inline-flex items-center gap-2">
                <MiniMosqueBadgeIcon className="w-6 h-6 text-[#14532D] dark:text-amber-300 shrink-0" />
                <span>
                  {surahSearch.trim() || revealFilter !== 'all'
                    ? `${filteredSurahs.length} Matching Surahs`
                    : 'All 114 Surahs'}
                </span>
              </h2>

              <button
                type="button"
                onClick={cycleSortMode}
                className="min-h-[38px] px-2.5 rounded-full text-xs font-bold text-[#14532D] dark:text-amber-300 hover:bg-black/5 dark:hover:bg-white/10 inline-flex items-center gap-1 transition whitespace-nowrap"
              >
                <span>{SORT_LABELS[sortMode]}</span>
                {sortMode === 'desc' ? (
                  <ArrowUp className="w-3.5 h-3.5" />
                ) : (
                  <ArrowDown className="w-3.5 h-3.5" />
                )}
              </button>
            </div>

            {/* Individual Elevated Surah Cards matching Reference */}
            <div className="space-y-2.5">
              {filteredSurahs.map((surah) => {
                const isLastRead = user.lastRead.surahNumber === surah.number;
                const isActiveAudio = audioState.quranSequence.surahNumber === surah.number;
                const highlightCard = isLastRead || isActiveAudio;
                const offlineState = getSurahOfflineAvailability(
                  surah.number,
                  downloadedSurahNumbers,
                  cachedSurahNumbers
                );
                const isDownloadedIdb = downloadedSurahNumbers.includes(surah.number);

                return (
                  <div
                    key={surah.number}
                    className={`rounded-[20px] px-3.5 py-3 transition flex items-center justify-between gap-2.5 ${
                      highlightCard
                        ? 'bg-gradient-to-r from-[#FFFDF2] via-[#FFFFFF] to-[#FEF7DF] dark:from-[#123123] dark:via-[#0F2A1E] dark:to-[#133223] border-[1.6px] border-[#DFB958] shadow-[0_4px_16px_rgba(212,175,55,0.18)] dark:shadow-none'
                        : 'bg-[var(--bg-surface)] border border-[#EAE0CA] dark:border-[var(--border-subtle)] shadow-[0_3px_12px_rgba(20,55,35,0.04)] dark:shadow-none hover:border-[#14532D]/40'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        void triggerSelectionHaptic();
                        onOpenSurah(surah.number, isLastRead ? user.lastRead.ayahNumber : 1);
                      }}
                      className="flex items-center gap-3 flex-1 text-left min-w-0"
                    >
                      {/* Soft Sage-Green Circular Number Badge */}
                      <span
                        className={`w-10 h-10 rounded-full text-sm font-extrabold tabular-nums flex items-center justify-center shrink-0 ${
                          highlightCard
                            ? 'bg-[#C4DFAD] dark:bg-amber-400/20 text-[#14532D] dark:text-amber-200 ring-1 ring-[#14532D]/15'
                            : 'bg-[#D3E7C2] dark:bg-emerald-900/60 text-[#14532D] dark:text-emerald-200'
                        }`}
                      >
                        {surah.number}
                      </span>

                      {/* Surah Title + English Meaning · Ayah Count */}
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <h3 className="text-[15px] font-extrabold text-[var(--text-primary)] leading-tight truncate">
                            {surah.nameTranslit}
                          </h3>
                          {(offlineState === 'bundled_full' || offlineState === 'downloaded') && (
                            <span
                              title="Saved Offline"
                              aria-label="Saved offline on device"
                              className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-[#14532D]/75 dark:text-emerald-300/80 shrink-0"
                            >
                              <HardDrive className="w-3 h-3" />
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] sm:text-xs font-medium text-[var(--text-secondary)] mt-0.5 truncate tabular-nums">
                          {surah.nameEnglish} · {surah.ayahCount} Ayahs
                        </p>
                      </div>

                      {/* Right Arabic Calligraphy + Chevron */}
                      <div className="flex items-center gap-1.5 shrink-0">
                        <span
                          className="font-arabic text-[20px] sm:text-[22px] text-[#0F291E] dark:text-amber-300 font-bold leading-none"
                          dir="rtl"
                        >
                          {surah.nameArabic}
                        </span>
                        <ChevronRight className="w-4 h-4 text-[#14532D]/70 dark:text-emerald-200/70 shrink-0" />
                      </div>
                    </button>

                    {/* Optional compact offline download button only when Filters are open */}
                    {showFilters && offlineState !== 'bundled_full' && (
                      <button
                        type="button"
                        onClick={async () => {
                          if (isDownloadedIdb) {
                            await onDeleteOfflineSurah(surah.number);
                            onToast(`Removed offline download for ${surah.nameTranslit}`);
                          } else {
                            const res = await onDownloadSurahOffline(surah.number);
                            onToast(
                              res.ok
                                ? `Saved ${surah.nameTranslit} on this device for offline reading`
                                : res.error || 'Unable to download Surah while offline'
                            );
                          }
                        }}
                        aria-label={
                          isDownloadedIdb
                            ? `Remove offline download for ${surah.nameTranslit}`
                            : `Download ${surah.nameTranslit} offline`
                        }
                        className={`min-w-[38px] min-h-[38px] rounded-xl border flex items-center justify-center shrink-0 transition ${
                          isDownloadedIdb
                            ? 'bg-emerald-50 dark:bg-emerald-900/40 text-[#14532D] dark:text-emerald-300 border-emerald-300'
                            : 'bg-[var(--bg-elevated)] text-[var(--text-muted)] border-[var(--border-subtle)]'
                        }`}
                      >
                        <Download className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* 5. REAL QARI "NOW PLAYING" MINI AUDIO BAR (Collapsible when idle + Expandable to Full-Screen Player) */}
        {showFullMiniBar ? (
          <div className="sticky bottom-[calc(4.85rem+env(safe-area-inset-bottom))] lg:bottom-4 z-20 pt-1">
            <div className="rounded-[22px] bg-gradient-to-r from-[#09321F] via-[#0E4428] to-[#082A1A] text-white border border-[#DFB958]/45 px-3 py-2.5 shadow-[0_10px_26px_rgba(7,32,20,0.34)] flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => {
                  void triggerSelectionHaptic();
                  onOpenFullPlayer();
                }}
                aria-label={`Open full screen audio player for ${activeAudioSurah.nameTranslit}`}
                className="flex items-center gap-2.5 min-w-0 flex-1 text-left group"
              >
                <img
                  src="/assets/illustrations/adult_mosque_banner.webp"
                  alt=""
                  aria-hidden="true"
                  referrerPolicy="no-referrer"
                  className="w-11 h-11 rounded-xl object-cover border border-[#DFB958]/65 shrink-0 shadow-xs"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-semibold text-emerald-100/80 leading-tight truncate flex items-center gap-1">
                    <span className="truncate">
                      {isAudioLoading
                        ? 'Loading...'
                        : isAudioPlaying
                        ? `Playing · Ayah ${audioState.quranSequence.currentAyah || 1}`
                        : isAudioPaused
                        ? `Paused · Ayah ${audioState.quranSequence.currentAyah || 1}`
                        : 'Qari Audio'}
                    </span>
                    <ChevronUp className="w-3.5 h-3.5 text-[#FDE68A] shrink-0" />
                  </p>
                  <p className="text-sm font-extrabold text-white leading-tight mt-0.5 truncate">
                    {activeAudioSurah.nameTranslit}
                  </p>
                </div>
              </button>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={handlePrevSurahAudio}
                  aria-label="Previous Surah Recitation"
                  className="min-w-[36px] min-h-[36px] w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center active:scale-95 transition"
                >
                  <SkipBack className="w-4 h-4 fill-current" />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    void triggerSelectionHaptic();
                    const startingFresh = !isAudioPlaying && !isAudioPaused;
                    onToggleRecitationSurah(activeAudioSurah.number);
                    if (startingFresh) {
                      onOpenFullPlayer();
                    }
                  }}
                  aria-label={isAudioPlaying ? 'Pause Recitation' : 'Play Recitation'}
                  className="min-w-[44px] min-h-[44px] w-11 h-11 rounded-full bg-white/18 hover:bg-white/25 border border-[#FDE68A]/50 text-white flex items-center justify-center active:scale-95 transition shadow-xs"
                >
                  {isAudioLoading ? (
                    <Loader2 className="w-4 h-4 animate-spin text-[#FDE68A]" />
                  ) : isAudioPlaying ? (
                    <Pause className="w-4 h-4 fill-current" />
                  ) : (
                    <Play className="w-4 h-4 fill-current ml-0.5" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleNextSurahAudio}
                  aria-label="Next Surah Recitation"
                  className="min-w-[36px] min-h-[36px] w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center active:scale-95 transition"
                >
                  <SkipForward className="w-4 h-4 fill-current" />
                </button>

                {!isAudioActive && (
                  <button
                    type="button"
                    onClick={() => {
                      void triggerLightHaptic();
                      setIdleMiniBarCollapsed(true);
                    }}
                    aria-label="Collapse idle audio bar"
                    title="Hide audio bar"
                    className="min-w-[34px] min-h-[34px] w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-emerald-100 flex items-center justify-center active:scale-95 transition ml-0.5"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="sticky bottom-[calc(5rem+env(safe-area-inset-bottom))] lg:bottom-4 z-20 flex justify-end pointer-events-none">
            <button
              type="button"
              onClick={() => {
                void triggerSelectionHaptic();
                setIdleMiniBarCollapsed(false);
                onOpenFullPlayer();
              }}
              aria-label="Open Quran Audio Player"
              className="pointer-events-auto min-h-[44px] px-4 rounded-full bg-gradient-to-r from-[#09321F] to-[#114B2C] text-[#FEF3C7] border border-[#DFB958]/60 shadow-[0_8px_22px_rgba(7,32,20,0.34)] text-xs font-extrabold inline-flex items-center gap-2 active:scale-95 transition"
            >
              <Headphones className="w-4 h-4 text-[#FDE68A]" />
              <span>Listen</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
