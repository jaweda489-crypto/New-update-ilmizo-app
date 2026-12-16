import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  ChevronRight,
  Clock,
  Compass,
  GraduationCap,
  Heart,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { LanguageCode } from '../../types/ilmizo';
import {
  clearRecentSearches,
  GLOBAL_QUICK_CHIPS,
  GlobalSearchResultItem,
  loadRecentSearches,
  runGlobalQuickSearch,
  saveRecentSearch,
} from '../../services/dailyHabitsEngine';
import { BottomSheet } from '../sheets/BottomSheet';
import { triggerLightHaptic, triggerSelectionHaptic } from '../../services/hapticsService';

interface GlobalQuickSearchSheetProps {
  open: boolean;
  onClose: () => void;
  language: LanguageCode;
  onSelectResult: (item: GlobalSearchResultItem) => void;
}

export const GlobalQuickSearchSheet: React.FC<GlobalQuickSearchSheetProps> = ({
  open,
  onClose,
  language,
  onSelectResult,
}) => {
  const [query, setQuery] = useState('');
  const [recentItems, setRecentItems] = useState<GlobalSearchResultItem[]>(() =>
    loadRecentSearches()
  );
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      setRecentItems(loadRecentSearches());
      const timer = window.setTimeout(() => {
        inputRef.current?.focus();
      }, 120);
      return () => window.clearTimeout(timer);
    } else {
      setQuery('');
    }
  }, [open]);

  const results = useMemo(
    () => runGlobalQuickSearch(query, language),
    [query, language]
  );

  const hasQuery = query.trim().length > 0;
  const totalCount =
    results.ayahJump.length +
    results.surahs.length +
    results.duas.length +
    results.tools.length +
    results.lessons.length;

  const handlePick = (item: GlobalSearchResultItem) => {
    void triggerSelectionHaptic();
    const updated = saveRecentSearch(item);
    setRecentItems(updated);
    onClose();
    onSelectResult(item);
  };

  const renderGroup = (
    label: string,
    items: GlobalSearchResultItem[],
    IconComp: React.ComponentType<{ className?: string }>
  ) => {
    if (items.length === 0) return null;
    return (
      <div className="space-y-1.5">
        <p className="text-xs font-extrabold text-[var(--text-secondary)] px-1">{label}</p>
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] divide-y divide-[var(--divider)] overflow-hidden">
          {items.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handlePick(item)}
              className="w-full min-h-[56px] px-3.5 py-2.5 text-left flex items-center justify-between gap-3 hover:bg-emerald-950/[0.03] dark:hover:bg-white/[0.04] active:scale-[0.99] transition"
            >
              <div className="flex items-center gap-3 min-w-0 flex-1">
                <div className="w-9 h-9 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-900/10 dark:border-amber-400/20 text-[#14532D] dark:text-amber-300 flex items-center justify-center shrink-0">
                  <IconComp className="w-4 h-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-extrabold text-[var(--text-primary)] truncate">
                    {item.title}
                  </p>
                  <p className="text-xs text-[var(--text-secondary)] truncate mt-0.5">
                    {item.subtitle}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {item.arabic && (
                  <span
                    dir="rtl"
                    className="font-arabic-uthmani text-base text-[#14532D] dark:text-amber-200 max-w-[96px] truncate"
                  >
                    {item.arabic}
                  </span>
                )}
                <ChevronRight className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
              </div>
            </button>
          ))}
        </div>
      </div>
    );
  };

  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      title="Quick Search"
      subtitle="Jump to any Surah, Ayah (e.g. 2:255), Dua, or daily worship tool."
    >
      <div className="space-y-4 pb-2">
        {/* Search Bar */}
        <div className="relative">
          <Search className="w-4 h-4 text-[#14532D] dark:text-amber-300 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Try Al-Kahf, 2:255, Morning Adhkar, Tasbih, Qibla…"
            aria-label="Search Surahs, Duas, Ayahs, and Tools"
            className="w-full min-h-[48px] rounded-2xl ilmizo-input pl-10 pr-10 py-2.5 text-sm font-semibold"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                void triggerLightHaptic();
                setQuery('');
                inputRef.current?.focus();
              }}
              aria-label="Clear search"
              className="w-9 h-9 rounded-full text-[var(--text-muted)] hover:text-[var(--text-primary)] flex items-center justify-center absolute right-1.5 top-1/2 -translate-y-1/2"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Zero-Query State: Curated Quick Jumps + Recent Searches */}
        {!hasQuery ? (
          <div className="space-y-4">
            <div className="space-y-2">
              <p className="text-xs font-extrabold text-[var(--text-secondary)] px-1">
                Popular Daily Jumps
              </p>
              <div className="grid grid-cols-2 gap-2">
                {GLOBAL_QUICK_CHIPS.map((chip) => (
                  <button
                    key={chip.id}
                    type="button"
                    onClick={() => handlePick(chip)}
                    className="min-h-[54px] rounded-2xl bg-[var(--bg-elevated)] hover:bg-emerald-950/[0.04] dark:hover:bg-white/[0.06] border border-[var(--border-subtle)] px-3 py-2.5 text-left transition active:scale-[0.98]"
                  >
                    <p className="text-xs font-extrabold text-[var(--text-primary)] truncate">
                      {chip.title}
                    </p>
                    <p className="text-[11px] text-[var(--text-secondary)] truncate mt-0.5">
                      {chip.subtitle}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            {recentItems.length > 0 && (
              <div className="space-y-2">
                <div className="flex items-center justify-between px-1">
                  <p className="text-xs font-extrabold text-[var(--text-secondary)]">
                    Recent
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      void triggerLightHaptic();
                      clearRecentSearches();
                      setRecentItems([]);
                    }}
                    className="text-xs font-bold text-[#14532D] dark:text-amber-300 hover:underline"
                  >
                    Clear
                  </button>
                </div>
                <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] divide-y divide-[var(--divider)] overflow-hidden">
                  {recentItems.map((item) => (
                    <button
                      key={`recent_${item.id}`}
                      type="button"
                      onClick={() => handlePick(item)}
                      className="w-full min-h-[48px] px-3.5 py-2 text-left flex items-center justify-between gap-2 hover:bg-emerald-950/[0.03] dark:hover:bg-white/[0.04] transition"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <Clock className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
                        <div className="min-w-0">
                          <p className="text-xs font-extrabold text-[var(--text-primary)] truncate">
                            {item.title}
                          </p>
                          <p className="text-[11px] text-[var(--text-secondary)] truncate">
                            {item.subtitle}
                          </p>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : totalCount === 0 ? (
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 text-center space-y-1.5">
            <p className="text-sm font-extrabold text-[var(--text-primary)]">
              No matches for “{query.trim()}”
            </p>
            <p className="text-xs text-[var(--text-secondary)]">
              Try a Surah name (Al-Mulk, Yasin), an Ayah reference (2:255), or a tool (Tasbih, Qibla, Morning Adhkar).
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {renderGroup('Direct Ayah Jump', results.ayahJump, Sparkles)}
            {renderGroup('Surahs of the Quran', results.surahs, BookOpen)}
            {renderGroup('Worship Tools & Modes', results.tools, Compass)}
            {renderGroup('Verified Duas & Adhkar', results.duas, Heart)}
            {renderGroup('Islamic Lessons', results.lessons, GraduationCap)}
          </div>
        )}
      </div>
    </BottomSheet>
  );
};
