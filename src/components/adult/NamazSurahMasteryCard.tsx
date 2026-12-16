import React, { useEffect, useState } from 'react';
import { CheckCircle2, Mic, RefreshCw, Sparkles } from 'lucide-react';
import {
  getDueNamazRevisionSurahs,
  loadNamazSurahMastery,
  markNamazSurahPracticed,
  NAMAZ_TOP_10_SURAHS,
  NamazSurahMasteryRecord,
} from '../../services/adultProblemSolversEngine';
import {
  triggerSelectionHaptic,
  triggerSuccessHaptic,
} from '../../services/hapticsService';

interface NamazSurahMasteryCardProps {
  onPracticeWithAiCoach: (surahNumber: number) => void;
  onToast?: (msg: string) => void;
}

export const NamazSurahMasteryCard: React.FC<NamazSurahMasteryCardProps> = ({
  onPracticeWithAiCoach,
  onToast,
}) => {
  const [masteryMap, setMasteryMap] = useState<Record<number, NamazSurahMasteryRecord>>(() =>
    loadNamazSurahMastery()
  );

  useEffect(() => {
    const syncMastery = () => setMasteryMap(loadNamazSurahMastery());
    if (typeof window === 'undefined') return;
    window.addEventListener('ilmizo:namaz-mastery-updated', syncMastery);
    return () => window.removeEventListener('ilmizo:namaz-mastery-updated', syncMastery);
  }, []);

  const masteredCount = NAMAZ_TOP_10_SURAHS.filter(
    (s) => (masteryMap[s.surahNumber]?.bestScorePct ?? 0) >= 85
  ).length;
  const dueRevisions = getDueNamazRevisionSurahs(masteryMap);
  const progressPct = Math.round((masteredCount / NAMAZ_TOP_10_SURAHS.length) * 100);

  const handleQuickCleanSelfCheck = (surahNumber: number, nameTranslit: string) => {
    const next = markNamazSurahPracticed(surahNumber, 95);
    setMasteryMap(next);
    void triggerSuccessHaptic();
    onToast?.(`MashaAllah! ${nameTranslit} logged as clean · Next spaced review in 7 days.`);
  };

  return (
    <section
      aria-label="Namaz Top-10 Surahs Mastery and Spaced Revision Queue"
      className="rounded-3xl bg-[var(--bg-surface)] border border-[#DFB958]/45 dark:border-emerald-700/50 p-4 shadow-xs space-y-3.5"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-2.5">
        <div className="min-w-0">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold text-[#14532D] dark:text-[#FDE68A]">
            <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0" />
            <span>Free AI Ustad · 1d / 3d / 7d Spaced Revision</span>
          </div>
          <h2 className="text-sm sm:text-base font-extrabold text-[var(--text-primary)] leading-tight mt-0.5">
            Clean Your Daily Salah Surahs
          </h2>
          <p className="text-xs text-[var(--text-secondary)] mt-0.5 leading-snug">
            Perfect your Tajweed on Al-Fatiha &amp; the last 10 Surahs with our Free AI Voice Coach.
          </p>
        </div>

        <span className="px-2.5 py-1 rounded-full bg-[#14532D] text-[#FDE68A] text-[11px] font-extrabold tabular-nums shrink-0">
          {masteredCount}/{NAMAZ_TOP_10_SURAHS.length} Clean
        </span>
      </div>

      {/* Mastery Bar */}
      <div className="h-2 w-full rounded-full bg-[var(--bg-subtle)] overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#16A34A] via-[#22C55E] to-[#F59E0B] transition-all duration-300"
          style={{ width: `${Math.max(6, progressPct)}%` }}
        />
      </div>

      {/* Auto Spaced Revision Queue Banner (if any due) */}
      {dueRevisions.length > 0 && (
        <div className="rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300/80 dark:border-amber-700/50 p-3 flex items-center justify-between gap-2.5">
          <div className="flex items-center gap-2 min-w-0">
            <RefreshCw className="w-4 h-4 text-amber-700 dark:text-amber-300 shrink-0" />
            <div className="min-w-0">
              <p className="text-xs font-extrabold text-amber-950 dark:text-amber-200">
                {dueRevisions.length} Salah Surah{dueRevisions.length === 1 ? '' : 's'} Due for Revision
              </p>
              <p className="text-[11px] text-amber-900/85 dark:text-amber-200/85 truncate">
                {dueRevisions.map((d) => d.nameTranslit).join(' · ')}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              void triggerSelectionHaptic();
              onPracticeWithAiCoach(dueRevisions[0].surahNumber);
            }}
            className="min-h-[38px] px-3 rounded-full bg-[#14532D] text-[#FDE68A] text-[11px] font-extrabold shrink-0 active:scale-95 transition"
          >
            Revise Now
          </button>
        </div>
      )}

      {/* Compact 11-Surah Checklist Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {NAMAZ_TOP_10_SURAHS.map((surah) => {
          const rec = masteryMap[surah.surahNumber];
          const isClean = (rec?.bestScorePct ?? 0) >= 85;
          return (
            <div
              key={surah.surahNumber}
              className={`rounded-2xl p-3 border flex items-center justify-between gap-2 ${
                isClean
                  ? 'bg-[#EAF5E4]/70 dark:bg-emerald-950/45 border-[#A8D69B] dark:border-emerald-700/55'
                  : 'bg-[var(--bg-elevated)] border-[var(--border-subtle)]'
              }`}
            >
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-extrabold text-[var(--text-primary)] truncate">
                    {surah.surahNumber}. {surah.nameTranslit}
                  </span>
                  <span className="font-arabic text-sm font-bold text-[#14532D] dark:text-[#FDE68A] shrink-0">
                    {surah.nameArabic}
                  </span>
                </div>
                <p className="text-[11px] text-[var(--text-secondary)] mt-0.5 tabular-nums">
                  {rec
                    ? `Best ${rec.bestScorePct}% · Next review in ${rec.intervalDays}d`
                    : `${surah.ayahCount} Ayahs · ${surah.roleTip}`}
                </p>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    void triggerSelectionHaptic();
                    onPracticeWithAiCoach(surah.surahNumber);
                  }}
                  aria-label={`Practice ${surah.nameTranslit} with Free AI Voice Coach`}
                  className="min-h-[40px] px-2.5 rounded-xl bg-[#14532D] text-white text-[11px] font-extrabold inline-flex items-center gap-1 active:scale-95 transition"
                >
                  <Mic className="w-3.5 h-3.5 text-[#FDE68A]" />
                  <span>AI Check</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleQuickCleanSelfCheck(surah.surahNumber, surah.nameTranslit)}
                  aria-label={`Mark ${surah.nameTranslit} clean`}
                  title="Mark Clean (7d Review)"
                  className={`min-h-[40px] min-w-[40px] rounded-xl border flex items-center justify-center active:scale-95 transition ${
                    isClean
                      ? 'bg-[#22C55E] border-emerald-500 text-emerald-950'
                      : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-muted)]'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
