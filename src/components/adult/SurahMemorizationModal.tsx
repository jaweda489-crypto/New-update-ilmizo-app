import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  AlertCircle,
  Award,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Lock,
  Play,
  RotateCcw,
  Square,
  Volume2,
  X,
} from 'lucide-react';
import { ALL_114_SURAHS, getSurahPayload } from '../../data/quranData';
import {
  normalizeArabicForRecitation,
  tokenizeArabicAyahWords,
} from '../../engines/recitationBlindEngine';
import { audioManager, useAudioManager } from '../../services/audioManager';
import { formatAyahTextForScript, useQuranScriptStyle } from '../../services/quranScriptEngine';
import {
  triggerLightHaptic,
  triggerSelectionHaptic,
  triggerSuccessHaptic,
  triggerWarningHaptic,
} from '../../services/hapticsService';
import { SurahPayload, UserProfile } from '../../types/ilmizo';
import { FlagshipHeaderBackdrop } from './FlagshipScreenHeader';

interface SurahMemorizationModalProps {
  open: boolean;
  onClose: () => void;
  user: UserProfile;
  onOpenFullHifzStudio: () => void;
}

type DrillStage = 'listen_repeat' | 'fill_blanks' | 'chain_lock';

const POPULAR_MEMORIZATION_SURAHS = [1, 112, 113, 114, 108, 103, 110, 67, 36];

/**
 * Dedicated 3-Step Scientific Surah Memorization Trainer Window
 * Step 1: Listen & Repeat (3x) with real Qari audio
 * Step 2: Fill-in-the-Blank Arabic Recall (blocks until exact missing words are placed)
 * Step 3: Chain & Lock with previous Ayah to cement verse transitions
 */
export const SurahMemorizationModal: React.FC<SurahMemorizationModalProps> = ({
  open,
  onClose,
  user,
  onOpenFullHifzStudio,
}) => {
  const [surahNumber, setSurahNumber] = useState<number>(112);
  const [surahPayload, setSurahPayload] = useState<SurahPayload | null>(null);
  const [loading, setLoading] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [ayahIndex, setAyahIndex] = useState(0);
  const [stage, setStage] = useState<DrillStage>('listen_repeat');
  const [repeatCount, setRepeatCount] = useState(0);
  const [placedBlankIndices, setPlacedBlankIndices] = useState<number[]>([]);
  const [wrongBlankFlash, setWrongBlankFlash] = useState<string | null>(null);
  const [lockedAyahNumbers, setLockedAyahNumbers] = useState<number[]>([]);

  const [scriptStyle] = useQuranScriptStyle();
  const audioState = useAudioManager();

  const surahMeta = useMemo(
    () => ALL_114_SURAHS.find((s) => s.number === surahNumber) || ALL_114_SURAHS[0],
    [surahNumber]
  );

  // Lock body scroll & Escape key when open
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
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
    setAyahIndex(0);
    setStage('listen_repeat');
    setRepeatCount(0);
    setPlacedBlankIndices([]);
    setWrongBlankFlash(null);
    setLockedAyahNumbers([]);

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

  const currentAyah = surahPayload?.ayahs[ayahIndex] || null;
  const previousAyah = ayahIndex > 0 && surahPayload ? surahPayload.ayahs[ayahIndex - 1] : null;

  const currentWords = useMemo(() => {
    if (!currentAyah) return [] as string[];
    const formatted = formatAyahTextForScript(currentAyah.arabicUthmani, scriptStyle);
    return tokenizeArabicAyahWords(formatted);
  }, [currentAyah, scriptStyle]);

  // Select 2–3 evenly spaced key word indices to mask in Step 2 (Fill-in-the-Blank)
  const blankTargetIndices = useMemo(() => {
    if (currentWords.length <= 2) return currentWords.length > 0 ? [currentWords.length - 1] : [];
    if (currentWords.length <= 5) return [1, currentWords.length - 1];
    return [1, Math.floor(currentWords.length / 2), currentWords.length - 1];
  }, [currentWords]);

  const nextNeededBlankIdx = blankTargetIndices[placedBlankIndices.length] ?? null;

  // Word bank for Step 2 (target missing words + 1–2 distractors from Ayah/Surah)
  const blankChoices = useMemo(() => {
    const neededWords = blankTargetIndices
      .map((idx) => ({ wordIdx: idx, text: currentWords[idx] }))
      .filter((x) => Boolean(x.text));
    const seen = new Set(neededWords.map((w) => normalizeArabicForRecitation(w.text)));
    const extras: Array<{ wordIdx: number; text: string }> = [];

    for (let i = 0; i < currentWords.length && extras.length < 2; i++) {
      const norm = normalizeArabicForRecitation(currentWords[i]);
      if (!seen.has(norm)) {
        seen.add(norm);
        extras.push({ wordIdx: -1 - i, text: currentWords[i] });
      }
    }

    return [...neededWords, ...extras].sort((a, b) => {
      const ka = ((a.text.charCodeAt(0) * 19 + ayahIndex * 7) % 53);
      const kb = ((b.text.charCodeAt(0) * 19 + ayahIndex * 7) % 53);
      return ka - kb;
    });
  }, [blankTargetIndices, currentWords, ayahIndex]);

  const isPlayingCurrentAyah =
    audioState.status === 'playing' &&
    audioState.quranSequence.surahNumber === surahNumber &&
    audioState.quranSequence.currentAyah === currentAyah?.numberInSurah;

  const togglePlayCurrentAyah = () => {
    if (!currentAyah) return;
    void triggerLightHaptic();
    if (isPlayingCurrentAyah) {
      audioManager.stopAll();
      return;
    }
    void audioManager.playAyahRange({
      surahNumber,
      startAyah: currentAyah.numberInSurah,
      endAyah: currentAyah.numberInSurah,
      repeatOption: 2,
      reciterName: user.reciterName || 'Mishary Rashid Alafasy',
      isOnline: navigator.onLine,
    });
  };

  const handlePickBlankWord = (wordText: string) => {
    if (nextNeededBlankIdx === null) return;
    const expectedText = currentWords[nextNeededBlankIdx];
    if (normalizeArabicForRecitation(wordText) === normalizeArabicForRecitation(expectedText)) {
      void triggerLightHaptic();
      const updated = [...placedBlankIndices, nextNeededBlankIdx];
      setPlacedBlankIndices(updated);
      setWrongBlankFlash(null);
      if (updated.length >= blankTargetIndices.length) {
        setStage('chain_lock');
      }
    } else {
      void triggerWarningHaptic();
      setWrongBlankFlash(`"${wordText}" is not the next missing word — try again.`);
    }
  };

  const handleLockAndAdvance = () => {
    if (!currentAyah || !surahPayload) return;
    void triggerSuccessHaptic();
    audioManager.stopAll();
    setLockedAyahNumbers((prev) =>
      prev.includes(currentAyah.numberInSurah) ? prev : [...prev, currentAyah.numberInSurah]
    );
    if (ayahIndex + 1 < surahPayload.ayahs.length) {
      setAyahIndex((idx) => idx + 1);
      setStage('listen_repeat');
      setRepeatCount(0);
      setPlacedBlankIndices([]);
      setWrongBlankFlash(null);
    }
  };

  if (!open) return null;

  const totalAyahs = surahPayload?.ayahs.length || surahMeta.ayahCount;
  const surahDone = lockedAyahNumbers.length >= totalAyahs && totalAyahs > 0;

  const modalNode = (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Surah Memorization Challenge"
      className="fixed inset-0 z-[85] w-screen h-dvh max-h-dvh bg-[var(--bg-app)] text-[var(--text-primary)] flex flex-col overflow-hidden"
    >
      {/* Top Emerald Mosque-Arch Header */}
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
            aria-label="Close Surah Memorization"
            className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 border border-[#DFB958]/45 text-[#FDE68A] flex items-center justify-center active:scale-95 transition shrink-0"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() => setPickerOpen((v) => !v)}
            className="min-h-[42px] px-4 py-1.5 rounded-full bg-black/25 border border-[#DFB958]/45 flex items-center gap-2 active:scale-95 transition min-w-0"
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
              onOpenFullHifzStudio();
            }}
            className="min-h-[40px] px-3 rounded-full bg-white/10 hover:bg-white/20 border border-[#DFB958]/45 text-[#FDE68A] text-xs font-semibold whitespace-nowrap active:scale-95 transition shrink-0"
          >
            Hifz Plans
          </button>
        </div>

        {/* 3-Step Scientific Memorization Stepper */}
        <div className="max-w-3xl mx-auto mt-3 grid grid-cols-3 gap-1.5 bg-black/25 p-1 rounded-full border border-[#DFB958]/25">
          {[
            { id: 'listen_repeat' as const, label: '1. Repeat 3×' },
            { id: 'fill_blanks' as const, label: '2. Fill Blanks' },
            { id: 'chain_lock' as const, label: '3. Chain & Lock' },
          ].map((step) => (
            <button
              key={step.id}
              type="button"
              onClick={() => setStage(step.id)}
              className={`min-h-[34px] px-2 rounded-full text-xs font-semibold transition whitespace-nowrap ${
                stage === step.id
                  ? 'bg-gradient-to-b from-[#FDE073] via-[#F5B935] to-[#E5A31E] text-[#112A1E] font-bold'
                  : 'text-emerald-100/85 hover:text-white'
              }`}
            >
              {step.label}
            </button>
          ))}
        </div>
        </div>
      </header>

      {/* Optional Quick Surah Picker */}
      {pickerOpen && (
        <div className="shrink-0 bg-[var(--bg-surface)] border-b border-[#EAE0CA] dark:border-[var(--border-subtle)] px-4 py-3">
          <div className="max-w-3xl mx-auto flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {POPULAR_MEMORIZATION_SURAHS.map((num) => {
              const meta = ALL_114_SURAHS.find((s) => s.number === num)!;
              return (
                <button
                  key={num}
                  type="button"
                  onClick={() => {
                    setSurahNumber(num);
                    setPickerOpen(false);
                  }}
                  className={`min-h-[36px] px-3 rounded-full text-xs font-extrabold whitespace-nowrap transition ${
                    surahNumber === num
                      ? 'bg-[#14532D] text-white'
                      : 'bg-[var(--bg-elevated)] text-[var(--text-primary)] border border-[var(--border-subtle)]'
                  }`}
                >
                  {meta.number}. {meta.nameTranslit}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Main Memorization Drill Workspace */}
      <main className="flex-1 overflow-y-auto px-4 py-4">
        <div className="max-w-3xl mx-auto space-y-4">
          {/* Progress Pill Row */}
          <div className="flex items-center justify-between text-xs font-extrabold">
            <span className="text-[#14532D] dark:text-[#FDE68A] tabular-nums">
              Ayah {ayahIndex + 1} of {totalAyahs}
            </span>
            <span className="text-[var(--text-secondary)] tabular-nums">
              {lockedAyahNumbers.length}/{totalAyahs} locked in memory
            </span>
          </div>

          {loading || !currentAyah ? (
            <div className="rounded-[24px] bg-[var(--bg-surface)] border border-[#EAE0CA] p-6 text-center text-xs font-bold text-[var(--text-secondary)]">
              Loading Surah {surahMeta.nameTranslit}...
            </div>
          ) : surahDone ? (
            <div className="rounded-[24px] bg-gradient-to-br from-[#072B1B] via-[#0F4529] to-[#082B1B] text-white border border-[#DFB958]/60 p-6 text-center space-y-3">
              <Award className="w-12 h-12 text-[#F5B935] mx-auto" />
              <h2 className="text-xl font-extrabold">Surah {surahMeta.nameTranslit} Memorized!</h2>
              <p className="text-xs text-emerald-100/90">
                All {totalAyahs} Ayahs completed through Repeat, Fill-Blanks, and Chaining.
              </p>
              <button
                type="button"
                onClick={() => {
                  setAyahIndex(0);
                  setStage('listen_repeat');
                  setRepeatCount(0);
                  setLockedAyahNumbers([]);
                  setPlacedBlankIndices([]);
                }}
                className="min-h-[44px] px-5 rounded-full bg-gradient-to-b from-[#FDE073] to-[#E5A31E] text-[#112A1E] text-xs font-extrabold inline-flex items-center gap-1.5"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Practice Again</span>
              </button>
            </div>
          ) : stage === 'listen_repeat' ? (
            <div className="rounded-[24px] bg-[var(--bg-surface)] border border-[#DFB958]/65 p-5 shadow-xs space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="px-2.5 py-1 rounded-full bg-[#EDF5E4] dark:bg-emerald-900/50 text-[#14532D] dark:text-[#FDE68A] text-xs font-extrabold">
                  Step 1 · Listen &amp; Repeat 3×
                </span>
                <button
                  type="button"
                  onClick={togglePlayCurrentAyah}
                  className="min-h-[38px] px-3.5 rounded-full bg-[#14532D] text-white text-xs font-extrabold inline-flex items-center gap-1.5 active:scale-95 transition"
                >
                  {isPlayingCurrentAyah ? <Square className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                  <span>{isPlayingCurrentAyah ? 'Stop Qari' : 'Play 3× Loop'}</span>
                </button>
              </div>

              <p
                dir="rtl"
                className="font-arabic text-[30px] sm:text-[36px] leading-[2.1] text-center text-[var(--text-primary)] py-2"
              >
                {formatAyahTextForScript(currentAyah.arabicUthmani, scriptStyle)}
              </p>

              <p className="text-xs text-[var(--text-secondary)] text-center leading-relaxed border-t border-[var(--divider)] pt-3">
                {currentAyah.translations.en}
              </p>

              {/* 3x Recitation Counter Pills */}
              <div className="space-y-2 pt-1">
                <p className="text-xs font-extrabold text-center text-[var(--text-primary)]">
                  Tap after each clear recitation ({repeatCount}/3)
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {[1, 2, 3].map((n) => {
                    const done = repeatCount >= n;
                    return (
                      <button
                        key={n}
                        type="button"
                        onClick={() => {
                          void triggerLightHaptic();
                          setRepeatCount(n);
                        }}
                        className={`min-h-[46px] rounded-2xl border text-xs font-extrabold flex items-center justify-center gap-1.5 transition active:scale-95 ${
                          done
                            ? 'bg-[#14532D] border-[#14532D] text-white'
                            : 'bg-[var(--bg-elevated)] border-[#EAE0CA] dark:border-[var(--border-subtle)] text-[var(--text-primary)]'
                        }`}
                      >
                        {done && <CheckCircle2 className="w-4 h-4 text-[#FDE68A]" />}
                        <span>Recited {n}×</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  void triggerSelectionHaptic();
                  setPlacedBlankIndices([]);
                  setWrongBlankFlash(null);
                  setStage('fill_blanks');
                }}
                className="w-full min-h-[48px] rounded-full bg-gradient-to-b from-[#FDE073] via-[#F5B935] to-[#E5A31E] text-[#112A1E] font-extrabold text-xs inline-flex items-center justify-center gap-1.5 shadow-sm active:scale-95 transition"
              >
                <span>Test Memory (Fill Blanks)</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          ) : stage === 'fill_blanks' ? (
            <div className="rounded-[24px] bg-[var(--bg-surface)] border border-[#DFB958]/65 p-5 shadow-xs space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="px-2.5 py-1 rounded-full bg-amber-100 dark:bg-amber-500/20 text-amber-900 dark:text-[#FDE68A] text-xs font-extrabold">
                  Step 2 · Fill Missing Words ({placedBlankIndices.length}/{blankTargetIndices.length})
                </span>
                <button
                  type="button"
                  onClick={togglePlayCurrentAyah}
                  className="min-h-[34px] px-3 rounded-full bg-[#EDF5E4] dark:bg-emerald-900/50 text-[#14532D] dark:text-[#FDE68A] text-xs font-extrabold inline-flex items-center gap-1"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>Hint</span>
                </button>
              </div>

              {wrongBlankFlash && (
                <div className="rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-300 dark:border-rose-700/50 px-3 py-2 flex items-center gap-2 text-xs font-bold text-rose-800 dark:text-rose-200">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{wrongBlankFlash}</span>
                </div>
              )}

              {/* Masked Ayah */}
              <div dir="rtl" className="flex flex-wrap justify-center gap-2 py-2">
                {currentWords.map((w, idx) => {
                  const isBlank = blankTargetIndices.includes(idx);
                  const isFilled = placedBlankIndices.includes(idx);
                  const isNextTarget = idx === nextNeededBlankIdx;

                  return (
                    <span
                      key={idx}
                      className={`px-3 py-1.5 rounded-xl font-arabic text-[26px] transition ${
                        !isBlank
                          ? 'text-[var(--text-primary)]'
                          : isFilled
                          ? 'bg-[#E6F4EA] dark:bg-emerald-900/60 text-[#0B3B21] dark:text-[#FDE68A] font-bold border border-[#22C55E]'
                          : isNextTarget
                          ? 'bg-[#FEF9E7] dark:bg-amber-500/20 border-2 border-dashed border-[#DFB958] text-transparent min-w-[72px]'
                          : 'bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-transparent min-w-[64px]'
                      }`}
                    >
                      {!isBlank || isFilled ? w : '____'}
                    </span>
                  );
                })}
              </div>

              {/* Word Bank Chips */}
              <div className="space-y-2 border-t border-[var(--divider)] pt-3">
                <p className="text-xs font-bold text-[var(--text-secondary)] text-center">
                  Tap the exact missing word for the highlighted gold box:
                </p>
                <div dir="rtl" className="flex flex-wrap justify-center gap-2">
                  {blankChoices.map((choice, cIdx) => {
                    const alreadyUsed = choice.wordIdx >= 0 && placedBlankIndices.includes(choice.wordIdx);
                    return (
                      <button
                        key={`${choice.text}-${cIdx}`}
                        type="button"
                        disabled={alreadyUsed}
                        onClick={() => handlePickBlankWord(choice.text)}
                        className="min-h-[48px] px-4 py-2 rounded-2xl bg-[#FAF6EC] dark:bg-emerald-950/60 border border-[#DFB958]/70 hover:border-[#14532D] font-arabic text-2xl font-bold text-[var(--text-primary)] disabled:opacity-35 active:scale-95 transition"
                      >
                        {choice.text}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-[24px] bg-[var(--bg-surface)] border border-[#22C55E]/60 p-5 shadow-xs space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="px-2.5 py-1 rounded-full bg-[#E6F4EA] dark:bg-emerald-900/50 text-[#14532D] dark:text-[#FDE68A] text-xs font-extrabold inline-flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5" />
                  <span>Step 3 · Chain &amp; Lock Ayah {currentAyah.numberInSurah}</span>
                </span>
              </div>

              {previousAyah && (
                <div className="rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-3.5 space-y-1">
                  <p className="text-[11px] font-extrabold text-[var(--text-muted)]">
                    Connect from Previous Ayah ({previousAyah.numberInSurah})
                  </p>
                  <p dir="rtl" className="font-arabic text-2xl leading-loose text-[var(--text-secondary)]">
                    {formatAyahTextForScript(previousAyah.arabicUthmani, scriptStyle)}
                  </p>
                </div>
              )}

              <div className="rounded-2xl bg-[#F5FBF2] dark:bg-emerald-950/50 border border-[#9CD0A8] dark:border-emerald-700/60 p-4 space-y-1">
                <p className="text-[11px] font-extrabold text-[#14532D] dark:text-[#FDE68A]">
                  New Locked Ayah ({currentAyah.numberInSurah})
                </p>
                <p dir="rtl" className="font-arabic text-[28px] leading-loose text-[var(--text-primary)]">
                  {formatAyahTextForScript(currentAyah.arabicUthmani, scriptStyle)}
                </p>
              </div>

              <button
                type="button"
                onClick={handleLockAndAdvance}
                className="w-full min-h-[48px] rounded-full bg-gradient-to-b from-[#14532D] to-[#09321F] text-white border border-[#DFB958]/60 font-extrabold text-xs inline-flex items-center justify-center gap-1.5 shadow-md active:scale-95 transition"
              >
                <CheckCircle2 className="w-4 h-4 text-[#FDE68A]" />
                <span>
                  {ayahIndex + 1 < totalAyahs
                    ? `Lock Ayah ${currentAyah.numberInSurah} & Continue to Ayah ${currentAyah.numberInSurah + 1}`
                    : `Complete Surah ${surahMeta.nameTranslit}`}
                </span>
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );

  return createPortal(modalNode, document.body);
};
