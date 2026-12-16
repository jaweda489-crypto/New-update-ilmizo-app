import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Eye,
  EyeOff,
  Play,
  Plus,
  RotateCcw,
  Square,
  X,
} from 'lucide-react';
import { ALL_114_SURAHS, getSurahPayload } from '../../data/quranData';
import { tokenizeArabicAyahWords } from '../../engines/recitationBlindEngine';
import { audioManager, useAudioManager } from '../../services/audioManager';
import { formatAyahTextForScript, useQuranScriptStyle } from '../../services/quranScriptEngine';
import {
  triggerLightHaptic,
  triggerSelectionHaptic,
  triggerSuccessHaptic,
  triggerWarningHaptic,
} from '../../services/hapticsService';
import { HifzPlan, RevisionItem, SurahPayload, UserProfile } from '../../types/ilmizo';
import { FlagshipHeaderBackdrop } from './FlagshipScreenHeader';

interface HifzStudioModalProps {
  open: boolean;
  onClose: () => void;
  user: UserProfile;
  hifzPlans: HifzPlan[];
  revisionItems: RevisionItem[];
  onUpdateHifzProgress: (surahNumber: number, memorizedAyahs: number) => void;
  onAddHifzPlan: (surahNumber: number, dailyTargetAyahs: number, ayahRange?: string) => void;
  onRecordRevisionAttempt: (id: string, quality: 'Fluent' | 'Good' | 'Needs Work') => void;
  onOpenFullHifzRoute: () => void;
}

type ShadowBlurLevel = 0 | 1 | 2 | 3;

const SHADOW_LEVELS: Array<{ level: ShadowBlurLevel; label: string; hint: string }> = [
  { level: 0, label: 'Full Text', hint: 'Read clearly & loop Qari audio to absorb rhythm.' },
  { level: 1, label: '1st Word', hint: 'Only the opening word shows. Tap any Ayah to peek.' },
  { level: 2, label: '50% Mask', hint: 'Alternating words hidden to test active bridge recall.' },
  { level: 3, label: 'Blind Page', hint: 'Full shadow recall. Tap any Ayah card to verify.' },
];

const QUICK_HIFZ_SURAHS = [67, 78, 36, 1, 112, 113, 114, 108, 103];

/**
 * Dedicated Full-Screen Hifz Studio Window
 * Features 4-Stage Progressive Shadow-Blur Mushaf Recall, Qari Loop (1x/2x/3x),
 * tap-to-peek Ayah verification, and direct live Hifz plan & revision logging.
 */
export const HifzStudioModal: React.FC<HifzStudioModalProps> = ({
  open,
  onClose,
  user,
  hifzPlans,
  revisionItems,
  onUpdateHifzProgress,
  onAddHifzPlan,
  onRecordRevisionAttempt,
  onOpenFullHifzRoute,
}) => {
  const defaultSurah = hifzPlans[0]?.surahNumber || 67;
  const [surahNumber, setSurahNumber] = useState<number>(defaultSurah);
  const [surahPayload, setSurahPayload] = useState<SurahPayload | null>(null);
  const [loading, setLoading] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [surahQuery, setSurahQuery] = useState('');
  const [blurLevel, setBlurLevel] = useState<ShadowBlurLevel>(1);
  const [repeatLoop, setRepeatLoop] = useState<1 | 2 | 5>(2);
  const [revealedAyahs, setRevealedAyahs] = useState<number[]>([]);
  const [showTranslation, setShowTranslation] = useState(false);
  const [studioTab, setStudioTab] = useState<'recall' | 'revisions'>('recall');
  const [statusFeedback, setStatusFeedback] = useState<string | null>(null);

  const [scriptStyle] = useQuranScriptStyle();
  const audioState = useAudioManager();

  const surahMeta = useMemo(
    () => ALL_114_SURAHS.find((s) => s.number === surahNumber) || ALL_114_SURAHS[0],
    [surahNumber]
  );

  const activePlan = useMemo(
    () => hifzPlans.find((p) => p.surahNumber === surahNumber) || null,
    [hifzPlans, surahNumber]
  );

  const dueRevisions = useMemo(
    () => revisionItems.filter((r) => r.dueStatus !== 'upcoming'),
    [revisionItems]
  );

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        audioManager.stopAll();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    setLoading(true);
    setRevealedAyahs([]);
    setStatusFeedback(null);

    getSurahPayload(surahNumber, user.language, user.reciterName || 'Mishary Rashid Alafasy')
      .then((payload) => {
        if (!cancelled) setSurahPayload(payload);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [open, surahNumber, user.language, user.reciterName]);

  const filteredSurahs = useMemo(() => {
    const q = surahQuery.trim().toLowerCase();
    if (!q) return ALL_114_SURAHS;
    return ALL_114_SURAHS.filter(
      (s) =>
        s.nameTranslit.toLowerCase().includes(q) ||
        s.nameEnglish.toLowerCase().includes(q) ||
        s.nameArabic.includes(surahQuery.trim()) ||
        String(s.number) === q
    );
  }, [surahQuery]);

  // Display a focused window of ayahs around current memorized progress so long Surahs stay crisp
  const displayedAyahs = useMemo(() => {
    if (!surahPayload) return [];
    const memorized = activePlan?.memorizedAyahs || 0;
    const startIdx = Math.max(0, Math.min(memorized, Math.max(0, surahPayload.ayahs.length - 8)));
    return surahPayload.ayahs.slice(startIdx, startIdx + 10);
  }, [surahPayload, activePlan?.memorizedAyahs]);

  if (!open) return null;

  const totalAyahs = surahPayload?.ayahs.length || surahMeta.ayahCount;
  const memorizedCount = Math.min(totalAyahs, activePlan?.memorizedAyahs || 0);
  const progressPct = totalAyahs > 0 ? Math.round((memorizedCount / totalAyahs) * 100) : 0;
  const activeLevelInfo = SHADOW_LEVELS.find((l) => l.level === blurLevel) || SHADOW_LEVELS[0];

  const handleTogglePlayAyah = (ayahNum: number) => {
    void triggerLightHaptic();
    const isPlayingThis =
      audioState.status === 'playing' &&
      audioState.quranSequence.surahNumber === surahNumber &&
      audioState.quranSequence.currentAyah === ayahNum;

    if (isPlayingThis) {
      audioManager.stopAll();
      return;
    }

    void audioManager.playAyahRange({
      surahNumber,
      startAyah: ayahNum,
      endAyah: ayahNum,
      repeatOption: repeatLoop,
      reciterName: user.reciterName || 'Mishary Rashid Alafasy',
      isOnline: navigator.onLine,
    });
  };

  const handleToggleAyahReveal = (ayahNum: number) => {
    void triggerSelectionHaptic();
    setRevealedAyahs((prev) =>
      prev.includes(ayahNum) ? prev.filter((n) => n !== ayahNum) : [...prev, ayahNum]
    );
  };

  const handleLogSessionGrade = (quality: 'Fluent' | 'Good' | 'Needs Work') => {
    if (!activePlan) {
      onAddHifzPlan(surahNumber, 5);
    }
    if (quality === 'Fluent') {
      const nextCount = Math.min(totalAyahs, memorizedCount + 3);
      onUpdateHifzProgress(surahNumber, nextCount);
      void triggerSuccessHaptic();
      setStatusFeedback(`MashaAllah! Logged +3 fluent Ayahs (${nextCount}/${totalAyahs}) for ${surahMeta.nameTranslit}.`);
    } else if (quality === 'Good') {
      const nextCount = Math.min(totalAyahs, memorizedCount + 1);
      onUpdateHifzProgress(surahNumber, nextCount);
      void triggerLightHaptic();
      setStatusFeedback(`Logged +1 Ayah (${nextCount}/${totalAyahs}). Repeat once more at Level 3 to lock it.`);
    } else {
      void triggerWarningHaptic();
      setBlurLevel((prev) => (prev > 0 ? ((prev - 1) as ShadowBlurLevel) : 0));
      setStatusFeedback('Stepped down one blur level so you can reinforce this passage calmly.');
    }
  };

  const modalNode = (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Hifz Studio Shadow Recall Window"
      className="fixed inset-0 z-[85] w-screen h-dvh max-h-dvh bg-[var(--bg-app)] text-[var(--text-primary)] flex flex-col overflow-hidden"
    >
      {/* Flagship Emerald Mosque-Arch Header */}
      <header className="shrink-0 relative overflow-hidden bg-gradient-to-b from-[#072B1B] via-[#0D3F26] to-[#0A321F] text-white rounded-b-[24px] px-4 pt-safe pb-3.5 border-b border-[#DFB958]/30 shadow-[0_8px_22px_rgba(7,32,20,0.22)]">
        <FlagshipHeaderBackdrop />
        <div className="relative z-10">
        <div className="flex items-center justify-between gap-2 pt-2 max-w-3xl mx-auto">
          <button
            type="button"
            onClick={() => {
              audioManager.stopAll();
              onClose();
            }}
            aria-label="Close Hifz Studio"
            className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 border border-[#DFB958]/45 text-[#FDE68A] flex items-center justify-center active:scale-95 transition shrink-0"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() => setPickerOpen((v) => !v)}
            className="min-h-[44px] px-4 py-1.5 rounded-full bg-black/25 border border-[#DFB958]/45 flex items-center gap-2 active:scale-95 transition min-w-0"
          >
            <span className="text-sm font-bold text-white truncate">
              {surahMeta.number}. {surahMeta.nameTranslit}
            </span>
            <ChevronDown className="w-4 h-4 text-[#FDE68A] shrink-0" />
          </button>

          <button
            type="button"
            onClick={() => {
              audioManager.stopAll();
              onClose();
              onOpenFullHifzRoute();
            }}
            className="min-h-[40px] px-3 rounded-full bg-white/10 hover:bg-white/20 border border-[#DFB958]/45 text-[#FDE68A] text-xs font-semibold whitespace-nowrap active:scale-95 transition shrink-0"
          >
            All Plans
          </button>
        </div>

        {/* Mode Switcher: Shadow Recall vs Revision Queue */}
        <div className="max-w-3xl mx-auto mt-2.5 flex items-center justify-between gap-2">
          <div className="flex-1 grid grid-cols-2 gap-1 bg-[#051E13]/80 p-1 rounded-full border border-[#DFB958]/25">
            <button
              type="button"
              onClick={() => {
                void triggerSelectionHaptic();
                setStudioTab('recall');
              }}
              className={`min-h-[36px] px-3 rounded-full text-xs font-extrabold transition whitespace-nowrap ${
                studioTab === 'recall'
                  ? 'bg-gradient-to-b from-[#FDE073] via-[#F5B935] to-[#E5A31E] text-[#112A1E]'
                  : 'text-emerald-100/85 hover:text-white'
              }`}
            >
              Shadow Recall
            </button>
            <button
              type="button"
              onClick={() => {
                void triggerSelectionHaptic();
                setStudioTab('revisions');
              }}
              className={`min-h-[36px] px-3 rounded-full text-xs font-extrabold transition whitespace-nowrap tabular-nums ${
                studioTab === 'revisions'
                  ? 'bg-gradient-to-b from-[#FDE073] via-[#F5B935] to-[#E5A31E] text-[#112A1E]'
                  : 'text-emerald-100/85 hover:text-white'
              }`}
            >
              Due Revisions ({dueRevisions.length})
            </button>
          </div>
        </div>
        </div>
      </header>

      {/* Optional Surah Picker Drawer */}
      {pickerOpen && (
        <div className="shrink-0 bg-[var(--bg-surface)] border-b border-[#EAE0CA] dark:border-[var(--border-subtle)] px-4 py-3 max-h-[45vh] overflow-y-auto space-y-2.5 shadow-sm">
          <div className="max-w-3xl mx-auto space-y-2.5">
            {hifzPlans.length > 0 && (
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                {hifzPlans.map((plan) => (
                  <button
                    key={plan.surahNumber}
                    type="button"
                    onClick={() => {
                      setSurahNumber(plan.surahNumber);
                      setPickerOpen(false);
                    }}
                    className={`min-h-[36px] px-3 rounded-full text-xs font-extrabold whitespace-nowrap transition ${
                      surahNumber === plan.surahNumber
                        ? 'bg-[#14532D] text-white'
                        : 'bg-[#EDF5E4] dark:bg-emerald-900/40 text-[#14532D] dark:text-[#FDE68A]'
                    }`}
                  >
                    {plan.surahName} ({plan.memorizedAyahs}/{plan.totalAyahs})
                  </button>
                ))}
              </div>
            )}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              {QUICK_HIFZ_SURAHS.map((num) => {
                const meta = ALL_114_SURAHS.find((s) => s.number === num)!;
                return (
                  <button
                    key={num}
                    type="button"
                    onClick={() => {
                      setSurahNumber(num);
                      setPickerOpen(false);
                    }}
                    className={`min-h-[34px] px-3 rounded-full text-xs font-bold whitespace-nowrap border transition ${
                      surahNumber === num
                        ? 'bg-[#14532D] border-[#14532D] text-white'
                        : 'bg-[var(--bg-elevated)] border-[var(--border-subtle)] text-[var(--text-primary)]'
                    }`}
                  >
                    {meta.number}. {meta.nameTranslit}
                  </button>
                );
              })}
            </div>
            <input
              type="text"
              value={surahQuery}
              onChange={(e) => setSurahQuery(e.target.value)}
              placeholder="Search any of 114 Surahs for Hifz..."
              className="w-full min-h-[42px] rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] px-3.5 text-xs font-medium text-[var(--text-primary)]"
            />
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 max-h-36 overflow-y-auto">
              {filteredSurahs.slice(0, 24).map((s) => (
                <button
                  key={s.number}
                  type="button"
                  onClick={() => {
                    setSurahNumber(s.number);
                    setPickerOpen(false);
                    setSurahQuery('');
                  }}
                  className={`min-h-[40px] px-2.5 py-1.5 rounded-xl text-left text-xs font-bold border transition flex items-center justify-between gap-1 ${
                    surahNumber === s.number
                      ? 'bg-[#EDF5E4] dark:bg-emerald-900/50 border-[#14532D] text-[#14532D] dark:text-[#FDE68A]'
                      : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-primary)]'
                  }`}
                >
                  <span className="truncate">
                    {s.number}. {s.nameTranslit}
                  </span>
                  <span className="font-arabic text-sm shrink-0">{s.nameArabic}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto px-4 py-4">
        <div className="max-w-3xl mx-auto space-y-4">
          {studioTab === 'recall' ? (
            <>
              {/* Live Hifz Progress Summary Strip */}
              <div className="rounded-[22px] bg-[var(--bg-surface)] border border-[#EAE0CA] dark:border-[var(--border-subtle)] p-4 space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[var(--text-secondary)]">
                      {activePlan ? 'Active Hifz Plan' : 'Previewing Surah'} · {surahMeta.nameArabic}
                    </p>
                    <p className="text-base font-extrabold text-[var(--text-primary)] tabular-nums mt-0.5">
                      {memorizedCount} / {totalAyahs} Ayahs memorized ({progressPct}%)
                    </p>
                  </div>
                  {!activePlan && (
                    <button
                      type="button"
                      onClick={() => {
                        void triggerLightHaptic();
                        onAddHifzPlan(surahNumber, 5);
                        setStatusFeedback(`Added ${surahMeta.nameTranslit} to your active Hifz plans.`);
                      }}
                      className="min-h-[40px] px-3.5 rounded-full bg-[#14532D] text-white text-xs font-extrabold inline-flex items-center gap-1 shrink-0 active:scale-95 transition"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Start Plan</span>
                    </button>
                  )}
                </div>

                <div className="h-2 rounded-full bg-[#E5DEC9] dark:bg-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#14532D] via-[#1B7A43] to-[#F5B935] transition-all duration-300"
                    style={{ width: `${Math.max(memorizedCount > 0 ? 4 : 0, progressPct)}%` }}
                  />
                </div>

                {/* 4-Stage Progressive Blur Level Controls */}
                <div className="space-y-2 pt-1">
                  <div className="grid grid-cols-4 gap-1.5">
                    {SHADOW_LEVELS.map((item) => (
                      <button
                        key={item.level}
                        type="button"
                        onClick={() => {
                          void triggerSelectionHaptic();
                          setBlurLevel(item.level);
                          setRevealedAyahs([]);
                        }}
                        className={`min-h-[38px] px-1.5 rounded-xl text-[11px] font-extrabold border transition whitespace-nowrap ${
                          blurLevel === item.level
                            ? 'bg-[#14532D] border-[#14532D] text-white'
                            : 'bg-[var(--bg-elevated)] border-[var(--border-subtle)] text-[var(--text-primary)]'
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[var(--text-secondary)]">
                    <span className="truncate">{activeLevelInfo.hint}</span>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => setRepeatLoop((r) => (r === 1 ? 2 : r === 2 ? 5 : 1))}
                        className="min-h-[32px] px-2.5 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[11px] font-extrabold text-[var(--text-primary)] tabular-nums"
                      >
                        Loop {repeatLoop}×
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowTranslation((v) => !v)}
                        className="min-h-[32px] px-2.5 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[11px] font-extrabold text-[var(--text-primary)]"
                      >
                        {showTranslation ? 'Hide Meaning' : 'Meaning'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {statusFeedback && (
                <div className="rounded-2xl bg-[#EDF5E4] dark:bg-emerald-950/60 border border-[#B8D7B2] dark:border-emerald-800/60 px-3.5 py-2.5 text-xs font-bold text-[#14532D] dark:text-emerald-200 flex items-center justify-between gap-2">
                  <span>{statusFeedback}</span>
                  <button
                    type="button"
                    onClick={() => setStatusFeedback(null)}
                    className="text-xs underline shrink-0"
                  >
                    Dismiss
                  </button>
                </div>
              )}

              {/* Shadow-Blur Ayah Cards */}
              {loading ? (
                <div className="rounded-[22px] bg-[var(--bg-surface)] border border-[#EAE0CA] p-6 text-center text-xs font-bold text-[var(--text-secondary)]">
                  Loading {surahMeta.nameTranslit} for Hifz Studio...
                </div>
              ) : (
                <div className="space-y-2.5">
                  {displayedAyahs.map((ayah) => {
                    const isRevealed = blurLevel === 0 || revealedAyahs.includes(ayah.numberInSurah);
                    const formatted = formatAyahTextForScript(ayah.arabicUthmani, scriptStyle);
                    const words = tokenizeArabicAyahWords(formatted);
                    const isPlayingThis =
                      audioState.status === 'playing' &&
                      audioState.quranSequence.surahNumber === surahNumber &&
                      audioState.quranSequence.currentAyah === ayah.numberInSurah;

                    return (
                      <div
                        key={ayah.numberInSurah}
                        className="rounded-[22px] bg-[var(--bg-surface)] border border-[#EAE0CA] dark:border-[var(--border-subtle)] p-4 space-y-2.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-extrabold text-[#14532D] dark:text-[#FDE68A] tabular-nums">
                            Ayah {ayah.numberInSurah}
                            {ayah.numberInSurah <= memorizedCount ? ' · Memorized' : ' · Focus'}
                          </span>
                          <div className="flex items-center gap-1.5">
                            {blurLevel > 0 && (
                              <button
                                type="button"
                                onClick={() => handleToggleAyahReveal(ayah.numberInSurah)}
                                className="min-h-[34px] px-2.5 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[11px] font-extrabold text-[var(--text-primary)] inline-flex items-center gap-1 active:scale-95 transition"
                              >
                                {isRevealed ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                                <span>{isRevealed ? 'Re-Mask' : 'Peek'}</span>
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => handleTogglePlayAyah(ayah.numberInSurah)}
                              className={`min-h-[34px] px-3 rounded-full text-[11px] font-extrabold inline-flex items-center gap-1 active:scale-95 transition ${
                                isPlayingThis
                                  ? 'bg-[#F5B935] text-[#112A1E]'
                                  : 'bg-[#14532D] text-white'
                              }`}
                            >
                              {isPlayingThis ? (
                                <Square className="w-3 h-3 fill-current" />
                              ) : (
                                <Play className="w-3 h-3 fill-current" />
                              )}
                              <span>{isPlayingThis ? 'Stop' : `Play ${repeatLoop}×`}</span>
                            </button>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => blurLevel > 0 && handleToggleAyahReveal(ayah.numberInSurah)}
                          dir="rtl"
                          className="w-full text-right flex flex-wrap gap-1.5 leading-loose pt-1"
                        >
                          {words.map((word, wIdx) => {
                            const hidden =
                              !isRevealed &&
                              (blurLevel === 3 ||
                                (blurLevel === 1 && wIdx > 0) ||
                                (blurLevel === 2 && wIdx % 2 === 1));

                            return (
                              <span
                                key={wIdx}
                                className={`font-arabic text-[24px] sm:text-[27px] px-1.5 rounded-lg transition ${
                                  hidden
                                    ? 'bg-[#EFE8D6] dark:bg-white/10 text-transparent select-none blur-[5px]'
                                    : 'text-[var(--text-primary)]'
                                }`}
                              >
                                {word}
                              </span>
                            );
                          })}
                        </button>

                        {showTranslation && (
                          <p className="text-xs text-[var(--text-secondary)] border-t border-[var(--divider)] pt-2 leading-relaxed">
                            {ayah.translations.en}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </>
          ) : (
            <div className="space-y-3">
              <div className="rounded-[22px] bg-[var(--bg-surface)] border border-[#EAE0CA] dark:border-[var(--border-subtle)] p-4 flex items-center justify-between gap-2">
                <div>
                  <h2 className="text-sm font-extrabold text-[var(--text-primary)]">
                    Spaced Revision Queue
                  </h2>
                  <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                    Grade each memorized passage honestly to keep retention strong.
                  </p>
                </div>
                <BookOpen className="w-5 h-5 text-[#14532D] dark:text-[#FDE68A] shrink-0" />
              </div>

              {revisionItems.length === 0 ? (
                <div className="rounded-[22px] bg-[var(--bg-surface)] border border-[#EAE0CA] dark:border-[var(--border-subtle)] p-6 text-center text-xs text-[var(--text-secondary)]">
                  No revision items yet. Memorize your first Ayahs in Shadow Recall to build your queue.
                </div>
              ) : (
                revisionItems.map((rev) => (
                  <div
                    key={rev.id}
                    className="rounded-[22px] bg-[var(--bg-surface)] border border-[#EAE0CA] dark:border-[var(--border-subtle)] p-4 space-y-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <p className="text-sm font-extrabold text-[var(--text-primary)]">
                          {rev.surahName} · Ayahs {rev.ayahRange}
                        </p>
                        <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                          Status: {rev.dueStatus === 'overdue' ? 'Overdue' : rev.dueStatus === 'due_today' ? 'Due Today' : 'Upcoming'} · Every {rev.intervalDays}d
                          {rev.lastSelfReport ? ` · Last: ${rev.lastSelfReport}` : ''}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setSurahNumber(rev.surahNumber);
                          setBlurLevel(2);
                          setStudioTab('recall');
                        }}
                        className="min-h-[36px] px-3 rounded-full bg-[#EDF5E4] dark:bg-emerald-900/50 text-[#14532D] dark:text-[#FDE68A] text-xs font-extrabold shrink-0"
                      >
                        Test
                      </button>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      {(['Fluent', 'Good', 'Needs Work'] as const).map((q) => (
                        <button
                          key={q}
                          type="button"
                          onClick={() => {
                            if (q === 'Fluent') void triggerSuccessHaptic();
                            else if (q === 'Good') void triggerLightHaptic();
                            else void triggerWarningHaptic();
                            onRecordRevisionAttempt(rev.id, q);
                            setStatusFeedback(`Saved "${q}" revision for ${rev.surahName}.`);
                          }}
                          className={`min-h-[40px] rounded-xl text-xs font-extrabold border transition active:scale-95 ${
                            q === 'Fluent'
                              ? 'bg-[#14532D] border-[#14532D] text-white'
                              : q === 'Good'
                              ? 'bg-[#FAF3E1] dark:bg-amber-500/20 border-[#DFB958] text-[#112A1E] dark:text-[#FDE68A]'
                              : 'bg-rose-50 dark:bg-rose-950/40 border-rose-300 dark:border-rose-700/50 text-rose-800 dark:text-rose-200'
                          }`}
                        >
                          {q}
                        </button>
                      ))}
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </main>

      {/* Bottom Sticky Self-Grade Bar (Thumb Zone) */}
      {studioTab === 'recall' && (
        <footer className="shrink-0 bg-[var(--bg-surface)] border-t border-[#EAE0CA] dark:border-[var(--border-subtle)] px-4 pt-3 pb-[calc(0.85rem+env(safe-area-inset-bottom))] shadow-[0_-6px_20px_rgba(10,38,23,0.08)]">
          <div className="max-w-3xl mx-auto grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => handleLogSessionGrade('Needs Work')}
              className="min-h-[48px] rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-xs font-extrabold text-[var(--text-primary)] inline-flex items-center justify-center gap-1.5 active:scale-95 transition"
            >
              <RotateCcw className="w-3.5 h-3.5 text-amber-600" />
              <span>Needs Work</span>
            </button>
            <button
              type="button"
              onClick={() => handleLogSessionGrade('Good')}
              className="min-h-[48px] rounded-2xl bg-gradient-to-b from-[#FDE073] via-[#F5B935] to-[#E5A31E] text-[#112A1E] text-xs font-extrabold inline-flex items-center justify-center gap-1.5 shadow-xs active:scale-95 transition"
            >
              <span>Good (+1)</span>
            </button>
            <button
              type="button"
              onClick={() => handleLogSessionGrade('Fluent')}
              className="min-h-[48px] rounded-2xl bg-gradient-to-b from-[#14532D] to-[#09321F] text-white border border-[#DFB958]/60 text-xs font-extrabold inline-flex items-center justify-center gap-1.5 shadow-md active:scale-95 transition"
            >
              <CheckCircle2 className="w-4 h-4 text-[#FDE68A]" />
              <span>Fluent (+3)</span>
            </button>
          </div>
        </footer>
      )}
    </div>
  );

  return createPortal(modalNode, document.body);
};
