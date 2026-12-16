import React, { useState } from 'react';
import { BookOpen, CheckCircle2, Clock, Share2, Sparkles, Volume2 } from 'lucide-react';
import {
  getTodayIsoDateKey,
  loadMicroWirdLog,
  MICRO_WIRD_PRESETS,
  MicroWirdLogState,
  recordMicroWirdCompletion,
} from '../../services/adultProblemSolversEngine';
import { audioManager } from '../../services/audioManager';
import { playGentleCelebrationChime } from '../../services/celebrationEffects';
import {
  triggerLightHaptic,
  triggerSelectionHaptic,
  triggerSuccessHaptic,
} from '../../services/hapticsService';
import { IslamicStatusCardPayload } from '../../services/statusCardShareService';
import { StatusCardShareModal } from '../shared/StatusCardShareModal';

interface BusyDayMicroWirdCardProps {
  reciterName?: string;
  onOpenSurah: (surahNumber: number, ayahNumber: number) => void;
  onToast?: (msg: string) => void;
}

export const BusyDayMicroWirdCard: React.FC<BusyDayMicroWirdCardProps> = ({
  reciterName = 'Mishary Rashid Alafasy',
  onOpenSurah,
  onToast,
}) => {
  const [wirdLog, setWirdLog] = useState<MicroWirdLogState>(() => loadMicroWirdLog());
  const [selectedId, setSelectedId] = useState<'3min' | '5min' | '10min'>(wirdLog.lastPresetId);
  const [sharePayload, setSharePayload] = useState<IslamicStatusCardPayload | null>(null);

  const activePreset =
    MICRO_WIRD_PRESETS.find((p) => p.id === selectedId) || MICRO_WIRD_PRESETS[1];
  const todayKey = getTodayIsoDateKey();
  const isDoneToday = wirdLog.completedDates.includes(todayKey);

  const handleListenNow = () => {
    void triggerLightHaptic();
    void audioManager.playAyahRange({
      surahNumber: activePreset.surahNumber,
      startAyah: activePreset.startAyah,
      endAyah: activePreset.endAyah,
      repeatOption: 1,
      reciterName,
      isOnline: typeof navigator === 'undefined' ? true : navigator.onLine,
    });
    onToast?.(
      `Playing ${activePreset.surahName} (${activePreset.startAyah}–${activePreset.endAyah})`
    );
  };

  const handleMarkWirdDone = () => {
    const next = recordMicroWirdCompletion(activePreset.id);
    setWirdLog(next);
    void triggerSuccessHaptic();
    playGentleCelebrationChime('star');
    onToast?.(
      `MashaAllah! ${activePreset.minutes}-Min Micro-Wird completed today (${next.totalSessions} total).`
    );
  };

  return (
    <section
      aria-label="Busy-Day Micro-Wird Quran Rescue"
      className="rounded-[24px] bg-[var(--bg-surface)] border border-[#E5DAC2] dark:border-[var(--border-subtle)] p-4 shadow-[0_4px_18px_rgba(18,52,32,0.06)] dark:shadow-none space-y-3"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold text-[#14532D] dark:text-[#FDE68A]">
            <Clock className="w-3.5 h-3.5 text-amber-500 shrink-0" />
            <span>Busy-Day Micro-Wird · Zero Guilt</span>
          </div>
          <h2 className="text-sm sm:text-base font-extrabold text-[var(--text-primary)] leading-tight mt-0.5">
            Only Have a Few Minutes Today?
          </h2>
        </div>

        <span
          className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold shrink-0 ${
            isDoneToday
              ? 'bg-[#22C55E] text-emerald-950'
              : 'bg-[#EAF5E4] dark:bg-emerald-900/50 text-[#14532D] dark:text-[#FDE68A]'
          }`}
        >
          {isDoneToday ? 'Done Today ✓' : `${wirdLog.totalSessions} Wirds`}
        </span>
      </div>

      {/* 3 Min | 5 Min | 10 Min Picker */}
      <div
        role="tablist"
        aria-label="Micro-Wird Duration"
        className="grid grid-cols-3 gap-1.5 bg-[var(--bg-subtle)] p-1 rounded-2xl border border-[var(--border-subtle)]"
      >
        {MICRO_WIRD_PRESETS.map((preset) => {
          const active = preset.id === activePreset.id;
          return (
            <button
              key={preset.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                void triggerSelectionHaptic();
                setSelectedId(preset.id);
              }}
              className={`min-h-[40px] px-2 py-1.5 rounded-xl text-xs font-extrabold transition active:scale-95 ${
                active
                  ? 'bg-[#14532D] text-[#FDE68A] shadow-xs'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {preset.minutes} Min
            </button>
          );
        })}
      </div>

      {/* Selected Micro-Wird Plan Details */}
      <div className="rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-3.5 space-y-2.5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-xs font-extrabold text-[#14532D] dark:text-[#FDE68A]">
              {activePreset.label}
            </p>
            <p className="text-sm font-extrabold text-[var(--text-primary)] mt-0.5">
              {activePreset.surahName} · Ayah {activePreset.startAyah}–{activePreset.endAyah}
            </p>
          </div>
          <Sparkles className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
        </div>

        <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
          {activePreset.practicalTakeaway}
        </p>

        <div className="flex flex-wrap items-center gap-2 pt-0.5">
          <button
            type="button"
            onClick={() => {
              void triggerSelectionHaptic();
              onOpenSurah(activePreset.surahNumber, activePreset.startAyah);
            }}
            className="min-h-[42px] px-3.5 rounded-full bg-[#14532D] hover:bg-emerald-800 text-white text-xs font-extrabold inline-flex items-center gap-1.5 active:scale-95 transition"
          >
            <BookOpen className="w-3.5 h-3.5 text-[#FDE68A]" />
            <span>Open &amp; Read</span>
          </button>

          <button
            type="button"
            onClick={handleListenNow}
            className="min-h-[42px] px-3.5 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-primary)] text-xs font-extrabold inline-flex items-center gap-1.5 active:scale-95 transition"
          >
            <Volume2 className="w-3.5 h-3.5 text-[#14532D] dark:text-[#FDE68A]" />
            <span>Listen Now</span>
          </button>

          <button
            type="button"
            onClick={handleMarkWirdDone}
            className={`min-h-[42px] px-3.5 rounded-full text-xs font-extrabold inline-flex items-center gap-1.5 active:scale-95 transition ${
              isDoneToday
                ? 'bg-[#EAF5E4] dark:bg-emerald-900/60 text-[#14532D] dark:text-[#FDE68A] border border-emerald-400/50'
                : 'bg-gradient-to-r from-[#FDE047] to-[#F5B921] text-[#0F3D23]'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>{isDoneToday ? 'Logged Today ✓' : 'Mark Done'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              void triggerSelectionHaptic();
              setSharePayload({
                badge: `DAILY MICRO-WIRD · ${activePreset.minutes} MIN QURAN`,
                title: `${activePreset.surahName} · Ayah ${activePreset.startAyah}–${activePreset.endAyah}`,
                body: activePreset.practicalTakeaway,
                source: `${activePreset.label} · Consistent Daily Quran`,
                stats: [
                  { label: 'Wird Time', value: `${activePreset.minutes}m` },
                  { label: 'Total Wirds', value: `${wirdLog.totalSessions}` },
                  { label: 'Status', value: isDoneToday ? 'Done ✓' : 'Today' },
                ],
                fileNameSlug: `micro-wird-${activePreset.id}`,
              });
            }}
            aria-label="Share Micro-Wird Reflection as Status Card"
            className="min-h-[42px] px-3.5 rounded-full bg-[#FEF3C7] dark:bg-amber-500/20 border border-[#F59E0B]/55 text-[#92400E] dark:text-[#FDE68A] text-xs font-extrabold inline-flex items-center gap-1.5 active:scale-95 transition"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>Status Card</span>
          </button>
        </div>
      </div>

      <StatusCardShareModal
        payload={sharePayload}
        onClose={() => setSharePayload(null)}
        onToast={onToast}
      />
    </section>
  );
};
