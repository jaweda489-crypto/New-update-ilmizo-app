import React, { useState } from 'react';
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Flame,
  Play,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { BottomSheet } from '../sheets/BottomSheet';
import {
  KhatamPresetDays,
  useKhatamPlanner,
} from '../../services/khatamPlannerService';
import { MUSHAF_TOTAL_PAGES } from '../../data/mushafPageMap';
import {
  triggerLightHaptic,
  triggerSelectionHaptic,
  triggerSuccessHaptic,
} from '../../services/hapticsService';

interface KhatamPlannerCardProps {
  onOpenTodayInMushaf: (surahNumber: number, ayahNumber: number, targetPage: number) => void;
  onToast?: (msg: string) => void;
  compact?: boolean;
}

const PRESETS: Array<{ days: KhatamPresetDays; label: string; desc: string }> = [
  { days: 30, label: '30 Days', desc: '1 Juz / day (~20 pages)' },
  { days: 60, label: '60 Days', desc: '½ Juz / day (~10 pages)' },
  { days: 90, label: '90 Days', desc: 'Steady (~7 pages / day)' },
  { days: 180, label: '180 Days', desc: 'Gentle (~4 pages / day)' },
];

export const KhatamPlannerCard: React.FC<KhatamPlannerCardProps> = ({
  onOpenTodayInMushaf,
  onToast,
}) => {
  const { state, target, setGoalDays, completeTodayPortion, resetPlan } = useKhatamPlanner();
  const [sheetOpen, setSheetOpen] = useState(false);
  const [customDays, setCustomDays] = useState<number>(state.targetDays);

  const handleMarkDone = () => {
    void triggerSuccessHaptic();
    completeTodayPortion();
    onToast?.(
      `MashaAllah! Logged Pages ${target.startPage}–${target.endPage} (${target.pagesTargetToday} pages) toward your Khatam.`
    );
  };

  return (
    <>
      <div className="rounded-[24px] bg-gradient-to-br from-[#FFFFFF] via-[#FFFDF7] to-[#FAF2DF] dark:from-[#0E281D] dark:via-[#0C2219] dark:to-[#112F22] border border-[#E6DAC0] dark:border-amber-400/25 p-3 shadow-[0_6px_20px_rgba(20,55,35,0.07)] dark:shadow-none">
        <div className="flex items-stretch gap-3">
          {/* Left Illuminated Mushaf-on-Rehal Visual Frame */}
          <div className="w-[104px] sm:w-[126px] rounded-[18px] overflow-hidden shrink-0 relative bg-[#0B2D1E] border border-[#DFB958]/45 shadow-xs">
            <img
              src="/assets/illustrations/tile_kids_quran.webp"
              alt="Holy Quran on carved wooden Rehal"
              loading="eager"
              decoding="async"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center scale-105"
            />
          </div>

          {/* Right Khatam Progress & Action Column */}
          <div className="flex-1 min-w-0 flex flex-col justify-between gap-2 py-0.5">
            <div>
              <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#14532D] dark:text-amber-300">
                <CalendarDays className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span className="truncate">
                  Khatam Planner · {state.targetDays}-Day Goal
                </span>
              </div>

              <div className="flex items-center justify-between gap-1.5 mt-1">
                <h3 className="text-[17px] sm:text-lg font-extrabold text-[#0F291E] dark:text-white leading-tight truncate">
                  {target.isComplete
                    ? 'Khatam Complete'
                    : `Pages ${target.startPage} – ${target.endPage}`}
                </h3>
                <button
                  type="button"
                  onClick={() => {
                    void triggerLightHaptic();
                    setCustomDays(state.targetDays);
                    setSheetOpen(true);
                  }}
                  aria-label="View Khatam Plan"
                  className="min-h-[34px] px-2.5 rounded-full bg-[#E5F1DA] dark:bg-emerald-900/50 border border-[#C6DFB0] dark:border-emerald-700/60 text-[11px] font-extrabold text-[#14532D] dark:text-emerald-200 inline-flex items-center gap-1 shrink-0 hover:brightness-95 active:scale-95 transition whitespace-nowrap"
                >
                  <span>View Plan</span>
                  <ArrowRight className="w-3 h-3 shrink-0" />
                </button>
              </div>

              <p className="text-xs font-bold text-[var(--text-secondary)] mt-0.5 tabular-nums">
                {state.completedPages.length} / {MUSHAF_TOTAL_PAGES} pages · {target.progressPct}%
              </p>
            </div>

            {/* Clean Honest Progress Track */}
            <div className="h-2 rounded-full bg-[#ECE3CE] dark:bg-emerald-950/90 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#14532D] via-[#22C55E] to-[#EAB308] transition-all duration-500"
                style={{
                  width: `${Math.max(
                    state.completedPages.length > 0 ? 4 : 0,
                    target.progressPct
                  )}%`,
                }}
              />
            </div>

            {/* Primary Full-Width Continue Reading Pill CTA */}
            <button
              type="button"
              onClick={() => {
                void triggerSelectionHaptic();
                onOpenTodayInMushaf(
                  target.startMeta.startSurah,
                  target.startMeta.startAyah,
                  target.startPage
                );
              }}
              className="w-full min-h-[42px] px-4 rounded-full bg-gradient-to-b from-[#176A39] to-[#0D3F23] hover:brightness-110 text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 shadow-[0_4px_12px_rgba(13,63,35,0.25)] active:scale-95 transition whitespace-nowrap"
            >
              <Play className="w-3.5 h-3.5 fill-current text-[#FEF3C7] shrink-0" />
              <span>Continue Reading</span>
            </button>
          </div>
        </div>
      </div>

      {/* Khatam Planner Configuration & Daily Log BottomSheet */}
      <BottomSheet
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        title="Khatam-ul-Qur'an Goal Planner"
        subtitle="Set a realistic pace — Ilmizo auto-adjusts guilt-free if you ever miss a day."
      >
        <div className="space-y-4">
          {/* Today's Portion Quick Summary & Mark Complete Action */}
          {!target.isComplete && (
            <div className="rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-3.5 space-y-2.5">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-extrabold text-[var(--text-primary)]">
                  Today: Pages {target.startPage}–{target.endPage} ({target.pagesTargetToday}p)
                </span>
                <span className="font-bold text-amber-700 dark:text-amber-300 inline-flex items-center gap-1 tabular-nums">
                  {target.streakDays > 0 && (
                    <>
                      <Flame className="w-3.5 h-3.5" />
                      <span>{target.streakDays}d ·</span>
                    </>
                  )}
                  <span>Est. {target.projectedFinishDateLabel}</span>
                </span>
              </div>
              <p className="text-xs text-[var(--text-secondary)]">
                Juz {target.startMeta.juz} · Surah {target.startMeta.primarySurahName} · ~
                {target.estimatedMinutes} min
              </p>
              <button
                type="button"
                onClick={handleMarkDone}
                className={`w-full min-h-[44px] px-3.5 rounded-xl text-xs font-extrabold inline-flex items-center justify-center gap-1.5 border transition active:scale-95 ${
                  target.todayCompleted
                    ? 'bg-emerald-50 dark:bg-emerald-900/40 text-[#14532D] dark:text-emerald-200 border-emerald-400/60'
                    : 'bg-amber-400 hover:bg-amber-300 text-emerald-950 border-amber-400'
                }`}
              >
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>
                  {target.todayCompleted
                    ? `Log Next ${target.pagesTargetToday} Pages`
                    : `Mark Today Done (${target.pagesTargetToday}p)`}
                </span>
              </button>
            </div>
          )}

          <div className="grid grid-cols-2 gap-2.5">
            {PRESETS.map((preset) => {
              const active = state.targetDays === preset.days;
              return (
                <button
                  key={preset.days}
                  type="button"
                  onClick={() => {
                    void triggerSelectionHaptic();
                    setCustomDays(preset.days);
                    setGoalDays(preset.days, false);
                    onToast?.(`Khatam goal updated to ${preset.days} days`);
                  }}
                  className={`min-h-[64px] p-3.5 rounded-2xl border text-left transition active:scale-95 ${
                    active
                      ? 'bg-[#14532D] text-white border-[#D4AF37]'
                      : 'bg-[var(--bg-elevated)] text-[var(--text-primary)] border-[var(--border-subtle)]'
                  }`}
                >
                  <p className="text-sm font-extrabold">{preset.label}</p>
                  <p className={`text-[11px] mt-0.5 ${active ? 'text-emerald-100' : 'text-[var(--text-secondary)]'}`}>
                    {preset.desc}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Custom Day Target Slider */}
          <div className="rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-3.5 space-y-2.5">
            <div className="flex items-center justify-between text-xs font-extrabold">
              <span className="text-[var(--text-primary)]">Custom Khatam Timeline</span>
              <span className="text-[#14532D] dark:text-amber-300 tabular-nums">
                {customDays} Days (~{Math.max(1, Math.ceil(target.pagesRemainingTotal / Math.max(1, customDays)))} pages/day)
              </span>
            </div>
            <input
              type="range"
              min={15}
              max={365}
              step={5}
              value={customDays}
              onChange={(e) => setCustomDays(Number(e.target.value))}
              className="w-full accent-[#14532D]"
            />
            <button
              type="button"
              onClick={() => {
                void triggerSuccessHaptic();
                setGoalDays(customDays, false);
                onToast?.(`Custom ${customDays}-day Khatam pace saved!`);
                setSheetOpen(false);
              }}
              className="w-full min-h-[44px] rounded-xl bg-[#14532D] text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>Save {customDays}-Day Goal</span>
            </button>
          </div>

          {/* Guilt-Free Auto-Pace Explainer & Reset */}
          <div className="rounded-2xl bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/30 p-3 text-xs text-amber-950 dark:text-amber-200 leading-relaxed">
            <strong>Guilt-Free Catch-Up:</strong> {target.pagesRemainingTotal} pages remain across{' '}
            {target.daysRemaining} days — your daily target automatically stays balanced at{' '}
            <strong className="tabular-nums">{target.recalculatedPagesPerDay} pages/day</strong>.
          </div>

          <button
            type="button"
            onClick={() => {
              void triggerLightHaptic();
              resetPlan(state.targetDays);
              onToast?.('Started a fresh 604-page Khatam from Page 1.');
              setSheetOpen(false);
            }}
            className="w-full min-h-[44px] rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-xs font-bold text-[var(--text-secondary)] inline-flex items-center justify-center gap-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Start Fresh Khatam from Page 1</span>
          </button>
        </div>
      </BottomSheet>
    </>
  );
};
