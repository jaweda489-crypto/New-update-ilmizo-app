import React, { useMemo, useState } from 'react';
import {
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Moon,
  RotateCcw,
  Sun,
  Volume2,
} from 'lucide-react';
import { LanguageCode } from '../../types/ilmizo';
import {
  AdhkarPeriod,
  DailyAdhkarProgress,
  getAdhkarCompletionStats,
  getAdhkarDeck,
  GuidedAdhkarItem,
  loadDailyAdhkarProgress,
  saveDailyAdhkarProgress,
} from '../../services/dailyHabitsEngine';
import { audioManager } from '../../services/audioManager';
import { playHumanDuaAudio } from '../../services/humanDuaAndQaidaAudio';
import { VERIFIED_DUAS } from '../../data/islamicContent';
import {
  triggerLightHaptic,
  triggerSelectionHaptic,
  triggerSuccessHaptic,
} from '../../services/hapticsService';

interface GuidedAdhkarPanelProps {
  initialPeriod?: AdhkarPeriod;
  language: LanguageCode;
  reciterName?: string;
  playbackRate?: number;
  onToast: (msg: string) => void;
}

export const GuidedAdhkarPanel: React.FC<GuidedAdhkarPanelProps> = ({
  initialPeriod,
  language,
  reciterName = 'Mishary Rashid Alafasy',
  playbackRate = 1,
  onToast,
}) => {
  const defaultPeriod: AdhkarPeriod =
    initialPeriod || (new Date().getHours() >= 15 ? 'evening' : 'morning');

  const [period, setPeriod] = useState<AdhkarPeriod>(defaultPeriod);
  const [progress, setProgress] = useState<DailyAdhkarProgress>(() =>
    loadDailyAdhkarProgress()
  );
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const deck = useMemo(() => getAdhkarDeck(period), [period]);
  const stats = useMemo(
    () => getAdhkarCompletionStats(period, progress),
    [period, progress]
  );

  const safeIndex = Math.min(activeIndex, Math.max(0, deck.length - 1));
  const currentItem: GuidedAdhkarItem | undefined = deck[safeIndex];
  const currentCount = currentItem ? progress[period][currentItem.id] || 0 : 0;
  const itemDone = currentItem ? currentCount >= currentItem.targetCount : false;

  const switchPeriod = (nextPeriod: AdhkarPeriod) => {
    void triggerSelectionHaptic();
    setPeriod(nextPeriod);
    const nextDeck = getAdhkarDeck(nextPeriod);
    const firstIncomplete = nextDeck.findIndex(
      (item) => (progress[nextPeriod][item.id] || 0) < item.targetCount
    );
    setActiveIndex(firstIncomplete >= 0 ? firstIncomplete : 0);
  };

  const handleTapCount = () => {
    if (!currentItem) return;
    const prevCount = progress[period][currentItem.id] || 0;
    const nextCount = Math.min(currentItem.targetCount, prevCount + 1);
    const nextProgress: DailyAdhkarProgress = {
      ...progress,
      [period]: {
        ...progress[period],
        [currentItem.id]: nextCount,
      },
    };
    setProgress(nextProgress);
    saveDailyAdhkarProgress(nextProgress);

    if (nextCount >= currentItem.targetCount) {
      void triggerSuccessHaptic();
      const updatedStats = getAdhkarCompletionStats(period, nextProgress);
      if (updatedStats.isComplete) {
        onToast(
          `MashaAllah! Completed all ${period === 'morning' ? 'Morning' : 'Evening'} Adhkar today.`
        );
      } else if (safeIndex < deck.length - 1) {
        window.setTimeout(() => {
          setActiveIndex((idx) => Math.min(deck.length - 1, idx + 1));
        }, 260);
      }
    } else {
      void triggerLightHaptic();
    }
  };

  const handleResetPeriod = () => {
    void triggerSelectionHaptic();
    const nextProgress: DailyAdhkarProgress = {
      ...progress,
      [period]: {},
    };
    setProgress(nextProgress);
    saveDailyAdhkarProgress(nextProgress);
    setActiveIndex(0);
    onToast(`Reset ${period === 'morning' ? 'Morning' : 'Evening'} Adhkar for a fresh session.`);
  };

  const handlePlayAudio = () => {
    if (!currentItem) return;
    void triggerLightHaptic();
    if (currentItem.audioSurah && currentItem.audioAyah) {
      if (currentItem.audioSurah >= 112) {
        void audioManager.playFullSurah({
          surahNumber: currentItem.audioSurah,
          startFromAyah: 1,
          reciterName,
          rate: playbackRate,
          onError: (msg) => onToast(msg),
        });
      } else {
        void audioManager.playQariRecitationAyah({
          id: `adhkar_${currentItem.id}`,
          surahNumber: currentItem.audioSurah,
          ayahNumberInSurah: currentItem.audioAyah,
          globalAyahNumber: currentItem.audioGlobalAyah,
          reciterName,
          rate: playbackRate,
          repeatOption: 1,
          onError: (msg) => onToast(msg),
        });
      }
      return;
    }

    const linkedDua = currentItem.linkedDuaId
      ? VERIFIED_DUAS.find((d) => d.id === currentItem.linkedDuaId)
      : undefined;
    if (linkedDua) {
      void playHumanDuaAudio({
        dua: linkedDua,
        rate: playbackRate,
        onStatus: (msg) => onToast(msg),
      });
    }
  };

  if (!currentItem) return null;

  const localizedMeaning =
    currentItem.translations[language] || currentItem.translations.en;

  return (
    <div className="space-y-3.5">
      {/* Period Switcher + Calm Unboxed Progress Metadata */}
      <div className="flex items-center justify-between gap-2">
        <div className="inline-flex items-center gap-1 p-1 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
          <button
            type="button"
            onClick={() => switchPeriod('morning')}
            className={`min-h-[38px] px-3.5 rounded-xl text-xs font-extrabold inline-flex items-center gap-1.5 transition ${
              period === 'morning'
                ? 'bg-[#14532D] text-amber-300 shadow-2xs'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            <Sun className="w-3.5 h-3.5" />
            <span>Morning</span>
          </button>
          <button
            type="button"
            onClick={() => switchPeriod('evening')}
            className={`min-h-[38px] px-3.5 rounded-xl text-xs font-extrabold inline-flex items-center gap-1.5 transition ${
              period === 'evening'
                ? 'bg-[#14532D] text-amber-300 shadow-2xs'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            <Moon className="w-3.5 h-3.5" />
            <span>Evening</span>
          </button>
        </div>

        <div className="flex items-center gap-2 text-xs font-bold text-[var(--text-secondary)] tabular-nums">
          <span>
            {stats.completedCount}/{stats.totalCount} done
          </span>
          {stats.completedCount > 0 && (
            <button
              type="button"
              onClick={handleResetPeriod}
              aria-label="Reset Adhkar progress"
              title="Restart session"
              className="w-8 h-8 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] flex items-center justify-center transition"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Slim Segmented Step Indicator */}
      <div className="grid grid-cols-6 gap-1.5">
        {deck.map((item, idx) => {
          const done = (progress[period][item.id] || 0) >= item.targetCount;
          const active = idx === safeIndex;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                void triggerSelectionHaptic();
                setActiveIndex(idx);
              }}
              aria-label={`Step ${idx + 1}: ${item.title}`}
              className={`h-2 rounded-full transition-all ${
                done
                  ? 'bg-[#14532D] dark:bg-[#22C55E]'
                  : active
                  ? 'bg-[#D4AF37]'
                  : 'bg-emerald-950/10 dark:bg-white/15'
              }`}
            />
          );
        })}
      </div>

      {/* Serene Completion Banner when all Adhkar are done */}
      {stats.isComplete && (
        <div className="rounded-3xl bg-gradient-to-br from-[#0F3F26] to-[#0B2D1C] text-white border border-[#DFB958]/45 p-4 flex items-center justify-between gap-3 shadow-sm">
          <div className="flex items-center gap-3 min-w-0">
            <CheckCircle2 className="w-6 h-6 text-[#FDE68A] shrink-0" />
            <div className="min-w-0">
              <p className="text-sm font-extrabold text-white">
                {period === 'morning' ? 'Morning' : 'Evening'} Adhkar Complete
              </p>
              <p className="text-xs text-emerald-100/85 mt-0.5">
                May Allah protect you and fill your day with barakah.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleResetPeriod}
            className="min-h-[38px] px-3 rounded-xl bg-white/15 hover:bg-white/25 text-xs font-extrabold text-amber-200 shrink-0 transition"
          >
            Restart
          </button>
        </div>
      )}

      {/* Focused Editorial Adhkar Card */}
      <div className="rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-4 sm:p-5 shadow-xs space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs font-bold text-[#14532D] dark:text-amber-300 tabular-nums">
              Adhkar {safeIndex + 1} of {deck.length} · Recite {currentItem.targetCount}x
            </p>
            <h3 className="text-lg font-extrabold text-[var(--text-primary)] mt-0.5 leading-snug">
              {currentItem.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={handlePlayAudio}
            className="min-h-[40px] px-3 rounded-xl bg-[#14532D] hover:bg-emerald-800 text-amber-200 text-xs font-extrabold inline-flex items-center gap-1.5 shrink-0 active:scale-95 transition"
            title="Play authentic Qari audio"
          >
            <Volume2 className="w-3.5 h-3.5 text-amber-300" />
            <span>Listen</span>
          </button>
        </div>

        {/* Arabic Parchment Panel */}
        <div className="rounded-2xl bg-[#FBF7EC] dark:bg-[#092116] border border-[#E7D8B1] dark:border-amber-400/20 px-4 py-4">
          <p
            dir="rtl"
            lang="ar"
            className="font-arabic-uthmani text-2xl sm:text-[28px] leading-[2.15] text-right text-[#0F291E] dark:text-amber-50 font-bold"
          >
            {currentItem.arabic}
          </p>
        </div>

        <div className="space-y-2 text-left">
          <p className="text-xs font-semibold italic text-[#14532D] dark:text-emerald-300 leading-relaxed">
            {currentItem.transliteration}
          </p>
          <p className="text-sm text-[var(--text-primary)] leading-relaxed">
            {localizedMeaning}
          </p>
          <p className="text-xs text-[var(--text-secondary)] pt-1 border-t border-[var(--divider)] leading-relaxed">
            {currentItem.virtue} · <span className="font-semibold">{currentItem.source}</span>
          </p>
        </div>

        {/* Thumb-Zone Tap Counter + Prev/Next Stepper */}
        <div className="flex items-center gap-2 pt-1">
          <button
            type="button"
            disabled={safeIndex === 0}
            onClick={() => {
              void triggerSelectionHaptic();
              setActiveIndex((idx) => Math.max(0, idx - 1));
            }}
            aria-label="Previous Adhkar"
            className="min-w-[48px] min-h-[52px] rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--text-primary)] disabled:opacity-35 flex items-center justify-center active:scale-95 transition"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={handleTapCount}
            className={`flex-1 min-h-[52px] rounded-2xl font-extrabold text-sm inline-flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition tabular-nums ${
              itemDone
                ? 'bg-emerald-100 dark:bg-emerald-900/50 text-[#14532D] dark:text-emerald-200 border border-emerald-400/50'
                : 'bg-[#14532D] hover:bg-emerald-800 text-white'
            }`}
          >
            {itemDone ? (
              <>
                <Check className="w-4 h-4 stroke-[3]" />
                <span>
                  Completed ({currentCount}/{currentItem.targetCount})
                </span>
              </>
            ) : (
              <span>
                Tap to Count · {currentCount} / {currentItem.targetCount}
              </span>
            )}
          </button>

          <button
            type="button"
            disabled={safeIndex >= deck.length - 1}
            onClick={() => {
              void triggerSelectionHaptic();
              setActiveIndex((idx) => Math.min(deck.length - 1, idx + 1));
            }}
            aria-label="Next Adhkar"
            className="min-w-[48px] min-h-[52px] rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--text-primary)] disabled:opacity-35 flex items-center justify-center active:scale-95 transition"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};
