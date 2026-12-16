import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Lock,
  RotateCw,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { computeVocabCoverageStats } from '../../data/ilmizoTop600Curriculum';
import {
  triggerLightHaptic,
  triggerSelectionHaptic,
  triggerSuccessHaptic,
  triggerWarningHaptic,
} from '../../services/hapticsService';
import { QuranVocabWord } from '../../types/ilmizo';
import { FlagshipHeaderBackdrop } from './FlagshipScreenHeader';

interface QuranVocabularyModalProps {
  open: boolean;
  onClose: () => void;
  words: QuranVocabWord[];
  masteredVocabIds: string[];
  onToggleMastered: (wordId: string) => void;
  freeVocabLimit: number;
  adultPlusUnlocked: boolean;
  onOpenPaywall: () => void;
}

type VocabStudioMode = 'flashcards' | 'sprint' | 'explorer';

/**
 * Dedicated Full-Screen Quran Vocabulary Studio Window
 * 3 Interactive Modes:
 *  1. Flip Deck: Tap-to-flip active recall Arabic cards with root, occurrences & Quranic Ayah example
 *  2. Meaning Sprint: Interactive 4-choice quiz with streak counter & instant mastery option
 *  3. Word Explorer: Instant search & mastery filter across all unlocked Top 600 words
 */
export const QuranVocabularyModal: React.FC<QuranVocabularyModalProps> = ({
  open,
  onClose,
  words,
  masteredVocabIds,
  onToggleMastered,
  freeVocabLimit,
  adultPlusUnlocked,
  onOpenPaywall,
}) => {
  const [mode, setMode] = useState<VocabStudioMode>('flashcards');
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  // Meaning Sprint state
  const [sprintIdx, setSprintIdx] = useState(0);
  const [sprintPickedId, setSprintPickedId] = useState<string | null>(null);
  const [sprintStreak, setSprintStreak] = useState(0);
  const [sprintCorrectCount, setSprintCorrectCount] = useState(0);

  // Explorer state
  const [searchQuery, setSearchQuery] = useState('');
  const [explorerFilter, setExplorerFilter] = useState<'all' | 'to_learn' | 'mastered'>('all');

  const unlockedWords = useMemo(
    () => (adultPlusUnlocked ? words : words.slice(0, freeVocabLimit)),
    [words, adultPlusUnlocked, freeVocabLimit]
  );

  const stats = useMemo(
    () => computeVocabCoverageStats(words, masteredVocabIds),
    [words, masteredVocabIds]
  );

  // Start flashcards on the first unmastered word when opened
  useEffect(() => {
    if (!open) return;
    const firstUnmastered = unlockedWords.findIndex((w) => !masteredVocabIds.includes(w.id));
    setCardIdx(firstUnmastered >= 0 ? firstUnmastered : 0);
    setFlipped(false);
    setSprintPickedId(null);
  }, [open]);

  // Body scroll lock & Escape handler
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

  const currentCard = unlockedWords[cardIdx] || unlockedWords[0] || null;
  const currentSprintWord = unlockedWords[sprintIdx % Math.max(1, unlockedWords.length)] || null;

  const sprintOptions = useMemo(() => {
    if (!currentSprintWord || unlockedWords.length === 0) return [] as QuranVocabWord[];
    const distractors: QuranVocabWord[] = [];
    const seenMeanings = new Set<string>([currentSprintWord.meaning.toLowerCase()]);

    for (let step = 1; step < unlockedWords.length && distractors.length < 3; step++) {
      const candidate = unlockedWords[(sprintIdx + step * 7 + 3) % unlockedWords.length];
      if (candidate && !seenMeanings.has(candidate.meaning.toLowerCase())) {
        seenMeanings.add(candidate.meaning.toLowerCase());
        distractors.push(candidate);
      }
    }

    return [currentSprintWord, ...distractors].sort((a, b) => {
      const ka = (a.id.charCodeAt(a.id.length - 1) * 29 + sprintIdx * 13) % 89;
      const kb = (b.id.charCodeAt(b.id.length - 1) * 29 + sprintIdx * 13) % 89;
      return ka - kb;
    });
  }, [currentSprintWord, unlockedWords, sprintIdx]);

  const filteredExplorerWords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return unlockedWords.filter((w) => {
      const isMastered = masteredVocabIds.includes(w.id);
      if (explorerFilter === 'to_learn' && isMastered) return false;
      if (explorerFilter === 'mastered' && !isMastered) return false;
      if (!q) return true;
      return (
        w.meaning.toLowerCase().includes(q) ||
        w.transliteration.toLowerCase().includes(q) ||
        w.arabic.includes(searchQuery.trim()) ||
        (w.romanUrduMeaning && w.romanUrduMeaning.toLowerCase().includes(q))
      );
    });
  }, [unlockedWords, masteredVocabIds, explorerFilter, searchQuery]);

  if (!open) return null;

  const goNextCard = () => {
    void triggerSelectionHaptic();
    setFlipped(false);
    setCardIdx((idx) => (idx + 1) % Math.max(1, unlockedWords.length));
  };

  const goPrevCard = () => {
    void triggerSelectionHaptic();
    setFlipped(false);
    setCardIdx((idx) => (idx - 1 + unlockedWords.length) % Math.max(1, unlockedWords.length));
  };

  const handleMasterCurrentCard = () => {
    if (!currentCard) return;
    const already = masteredVocabIds.includes(currentCard.id);
    if (!already) {
      void triggerSuccessHaptic();
    } else {
      void triggerLightHaptic();
    }
    onToggleMastered(currentCard.id);
    if (!already) {
      setFlipped(false);
      setCardIdx((idx) => (idx + 1) % Math.max(1, unlockedWords.length));
    }
  };

  const handleSprintPick = (picked: QuranVocabWord) => {
    if (!currentSprintWord || sprintPickedId !== null) return;
    setSprintPickedId(picked.id);
    if (picked.id === currentSprintWord.id) {
      void triggerLightHaptic();
      setSprintStreak((s) => s + 1);
      setSprintCorrectCount((c) => c + 1);
    } else {
      void triggerWarningHaptic();
      setSprintStreak(0);
    }
  };

  const modalNode = (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Quran Vocabulary Studio Window"
      className="fixed inset-0 z-[85] w-screen h-dvh max-h-dvh bg-[var(--bg-app)] text-[var(--text-primary)] flex flex-col overflow-hidden"
    >
      {/* Flagship Emerald Mosque-Arch Header */}
      <header className="shrink-0 relative overflow-hidden bg-gradient-to-b from-[#072B1B] via-[#0D3F26] to-[#0A321F] text-white rounded-b-[24px] px-4 pt-safe pb-3.5 border-b border-[#DFB958]/30 shadow-[0_8px_22px_rgba(7,32,20,0.22)]">
        <FlagshipHeaderBackdrop />
        <div className="relative z-10">
        <div className="flex items-center justify-between gap-2 pt-2 max-w-3xl mx-auto">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Quran Vocabulary"
            className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 border border-[#DFB958]/45 text-[#FDE68A] flex items-center justify-center active:scale-95 transition shrink-0"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="text-center min-w-0">
            <h1 className="text-[17px] font-extrabold tracking-tight text-white truncate">Quran Vocabulary Studio</h1>
            <p className="text-xs font-medium text-[#FDE68A]/90 tabular-nums">
              {stats.masteredCount}/{stats.totalWords} mastered · {stats.coveragePct.toFixed(1)}% Quran coverage
            </p>
          </div>

          <div className="w-11 h-11 rounded-full bg-white/10 border border-[#DFB958]/40 text-[#FDE68A] flex items-center justify-center text-xs font-bold tabular-nums shrink-0">
            {Math.round((stats.masteredCount / Math.max(1, stats.totalWords)) * 100)}%
          </div>
        </div>

        {/* 3-Mode Interactive Switcher */}
        <div className="max-w-3xl mx-auto mt-2.5 grid grid-cols-3 gap-1 bg-black/25 p-1 rounded-full border border-[#DFB958]/25">
          {[
            { id: 'flashcards' as const, label: 'Flip Deck' },
            { id: 'sprint' as const, label: 'Meaning Sprint' },
            { id: 'explorer' as const, label: 'Word List' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                void triggerSelectionHaptic();
                setMode(tab.id);
              }}
              className={`min-h-[36px] px-2 rounded-full text-xs font-semibold transition whitespace-nowrap ${
                mode === tab.id
                  ? 'bg-gradient-to-b from-[#FDE073] via-[#F5B935] to-[#E5A31E] text-[#112A1E] font-bold'
                  : 'text-emerald-100/85 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        </div>
      </header>

      {/* Main Workspace */}
      <main className="flex-1 overflow-y-auto px-4 py-4">
        <div className="max-w-3xl mx-auto space-y-4">
          {mode === 'flashcards' && currentCard ? (
            <div className="space-y-4">
              {/* Quiet metadata line */}
              <div className="flex items-center justify-between text-xs font-bold text-[var(--text-secondary)] tabular-nums">
                <span>
                  Card {cardIdx + 1} of {unlockedWords.length}
                </span>
                <span>
                  {currentCard.category || 'Quranic Core'} · Appears {currentCard.occurrencesInQuran}× in Quran
                </span>
              </div>

              {/* Interactive Tap-to-Flip Flashcard */}
              <button
                type="button"
                onClick={() => {
                  void triggerSelectionHaptic();
                  setFlipped((f) => !f);
                }}
                aria-label={flipped ? 'Show Arabic front' : 'Flip card to reveal meaning'}
                className="w-full min-h-[320px] rounded-[28px] bg-gradient-to-b from-[var(--bg-surface)] to-[#FAF5E8] dark:from-[#0E2F1F] dark:to-[#092116] border border-[#DFB958]/75 shadow-[0_12px_30px_rgba(14,48,30,0.12)] p-6 flex flex-col items-center justify-between text-center active:scale-[0.99] transition"
              >
                <div className="w-full flex items-center justify-between text-xs font-bold text-[var(--text-muted)]">
                  <span>{masteredVocabIds.includes(currentCard.id) ? 'Mastered ✓' : 'Learning'}</span>
                  <span className="inline-flex items-center gap-1 text-[#14532D] dark:text-[#FDE68A]">
                    <RotateCw className="w-3.5 h-3.5" />
                    <span>{flipped ? 'Tap for Arabic' : 'Tap to Flip'}</span>
                  </span>
                </div>

                {!flipped ? (
                  <div className="py-8 space-y-3">
                    <p dir="rtl" className="font-arabic text-[56px] sm:text-[64px] leading-snug text-[#14532D] dark:text-[#FEF3C7]">
                      {currentCard.arabic}
                    </p>
                    <p className="text-base font-extrabold text-[var(--text-primary)]">
                      {currentCard.transliteration}
                    </p>
                    <p className="text-xs font-semibold text-[var(--text-secondary)]">
                      Root: {currentCard.rootLetters} · {currentCard.grammarType || 'Word'}
                    </p>
                  </div>
                ) : (
                  <div className="py-4 space-y-3.5 w-full">
                    <p dir="rtl" className="font-arabic text-[34px] text-[#14532D] dark:text-[#FDE68A]">
                      {currentCard.arabic}
                    </p>
                    <div>
                      <p className="text-2xl font-extrabold text-[var(--text-primary)]">
                        {currentCard.meaning}
                      </p>
                      {currentCard.romanUrduMeaning && (
                        <p className="text-xs font-bold text-[#14532D] dark:text-emerald-300 mt-1">
                          Urdu: {currentCard.romanUrduMeaning}
                        </p>
                      )}
                    </div>
                    <div className="rounded-2xl bg-[var(--bg-surface)]/90 dark:bg-black/25 border border-[#EAE0CA] dark:border-white/10 p-3.5 text-center space-y-1">
                      <p dir="rtl" className="font-arabic text-xl text-[var(--text-primary)] leading-loose">
                        {currentCard.exampleAyah}
                      </p>
                      {currentCard.exampleTranslationEn && (
                        <p className="text-xs text-[var(--text-secondary)]">
                          {currentCard.exampleTranslationEn}
                        </p>
                      )}
                      <p className="text-[11px] font-extrabold text-[#14532D] dark:text-[#FDE68A]">
                        {currentCard.exampleRef}
                      </p>
                    </div>
                  </div>
                )}

                <p className="text-xs text-[var(--text-muted)]">
                  {flipped ? 'Mark mastered once you recall it effortlessly' : 'Say the meaning aloud before flipping'}
                </p>
              </button>

              {/* Card Navigation Controls */}
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={goPrevCard}
                  className="min-h-[48px] px-4 rounded-2xl bg-[var(--bg-surface)] border border-[#EAE0CA] dark:border-[var(--border-subtle)] text-xs font-extrabold text-[var(--text-primary)] inline-flex items-center gap-1 active:scale-95 transition"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  onClick={handleMasterCurrentCard}
                  className="flex-1 min-h-[48px] px-4 rounded-2xl bg-gradient-to-b from-[#14532D] to-[#09321F] text-white border border-[#DFB958]/60 text-xs font-extrabold inline-flex items-center justify-center gap-1.5 shadow-md active:scale-95 transition"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#FDE68A]" />
                  <span>
                    {masteredVocabIds.includes(currentCard.id)
                      ? 'Mastered (Tap to Undo)'
                      : 'Mark Mastered & Next'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={goNextCard}
                  className="min-h-[48px] px-4 rounded-2xl bg-[var(--bg-surface)] border border-[#EAE0CA] dark:border-[var(--border-subtle)] text-xs font-extrabold text-[var(--text-primary)] inline-flex items-center gap-1 active:scale-95 transition"
                >
                  <span>Next</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : mode === 'sprint' && currentSprintWord ? (
            <div className="space-y-4">
              {/* Quiet Score Metadata */}
              <div className="flex items-center justify-between text-xs font-extrabold tabular-nums">
                <span className="text-[#14532D] dark:text-[#FDE68A]">
                  Streak: {sprintStreak} · Correct: {sprintCorrectCount}
                </span>
                <span className="text-[var(--text-secondary)]">
                  Word {(sprintIdx % unlockedWords.length) + 1}/{unlockedWords.length}
                </span>
              </div>

              {/* Prompt Card */}
              <div className="rounded-[26px] bg-[var(--bg-surface)] border border-[#DFB958]/70 p-6 text-center space-y-2 shadow-xs">
                <p className="text-xs font-bold text-[var(--text-secondary)]">
                  Choose the exact meaning of this Quranic word
                </p>
                <p dir="rtl" className="font-arabic text-[54px] text-[#14532D] dark:text-[#FEF3C7] leading-snug py-1">
                  {currentSprintWord.arabic}
                </p>
                <p className="text-sm font-extrabold text-[var(--text-primary)]">
                  {currentSprintWord.transliteration} · {currentSprintWord.occurrencesInQuran}× in Quran
                </p>
              </div>

              {/* 4 Choices */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {sprintOptions.map((opt) => {
                  const isCorrect = opt.id === currentSprintWord.id;
                  const isPicked = sprintPickedId === opt.id;
                  const answered = sprintPickedId !== null;

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={answered}
                      onClick={() => handleSprintPick(opt)}
                      className={`min-h-[56px] px-4 py-3 rounded-2xl border text-left font-extrabold text-sm flex items-center justify-between gap-2 transition active:scale-[0.98] ${
                        answered
                          ? isCorrect
                            ? 'bg-[#DCFCE7] dark:bg-emerald-900/60 border-[#22C55E] text-emerald-950 dark:text-emerald-100'
                            : isPicked
                            ? 'bg-rose-50 dark:bg-rose-950/50 border-rose-400 text-rose-900 dark:text-rose-200'
                            : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-muted)]'
                          : 'bg-[var(--bg-surface)] border-[#EAE0CA] dark:border-[var(--border-subtle)] hover:border-[#DFB958] text-[var(--text-primary)]'
                      }`}
                    >
                      <span>{opt.meaning}</span>
                      {answered && isCorrect && (
                        <Check className="w-4 h-4 text-[#16A34A] dark:text-emerald-300 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Post-Answer Action Row */}
              {sprintPickedId !== null && (
                <div className="rounded-2xl bg-[var(--bg-surface)] border border-[#EAE0CA] dark:border-[var(--border-subtle)] p-4 space-y-3">
                  <div className="text-xs text-[var(--text-secondary)] space-y-1">
                    <p className="font-extrabold text-[var(--text-primary)]">
                      {sprintPickedId === currentSprintWord.id
                        ? 'Correct! MashaAllah.'
                        : `Correct meaning: "${currentSprintWord.meaning}"`}
                    </p>
                    <p dir="rtl" className="font-arabic text-lg text-[#14532D] dark:text-[#FDE68A]">
                      {currentSprintWord.exampleAyah}
                    </p>
                    <p className="text-[11px]">{currentSprintWord.exampleRef}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    {!masteredVocabIds.includes(currentSprintWord.id) &&
                      sprintPickedId === currentSprintWord.id && (
                        <button
                          type="button"
                          onClick={() => {
                            void triggerSuccessHaptic();
                            onToggleMastered(currentSprintWord.id);
                          }}
                          className="min-h-[46px] px-3.5 rounded-full bg-[#EDF5E4] dark:bg-emerald-900/50 text-[#14532D] dark:text-[#FDE68A] text-xs font-extrabold inline-flex items-center gap-1"
                        >
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>Save Mastered</span>
                        </button>
                      )}
                    <button
                      type="button"
                      onClick={() => {
                        void triggerSelectionHaptic();
                        setSprintPickedId(null);
                        setSprintIdx((i) => i + 1);
                      }}
                      className="flex-1 min-h-[46px] rounded-full bg-gradient-to-b from-[#FDE073] via-[#F5B935] to-[#E5A31E] text-[#112A1E] text-xs font-extrabold shadow-xs active:scale-95 transition"
                    >
                      Next Word →
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-3">
              {/* Search & Filter */}
              <div className="relative">
                <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search Arabic, transliteration, or English meaning..."
                  className="w-full min-h-[44px] rounded-full bg-[var(--bg-surface)] border border-[#EAE0CA] dark:border-[var(--border-subtle)] pl-10 pr-4 text-xs font-medium text-[var(--text-primary)]"
                />
              </div>

              <div className="grid grid-cols-3 gap-1.5">
                {[
                  { id: 'all' as const, label: `All (${unlockedWords.length})` },
                  {
                    id: 'to_learn' as const,
                    label: `To Learn (${unlockedWords.filter((w) => !masteredVocabIds.includes(w.id)).length})`,
                  },
                  {
                    id: 'mastered' as const,
                    label: `Mastered (${unlockedWords.filter((w) => masteredVocabIds.includes(w.id)).length})`,
                  },
                ].map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setExplorerFilter(f.id)}
                    className={`min-h-[38px] px-2 rounded-xl text-xs font-extrabold border transition tabular-nums ${
                      explorerFilter === f.id
                        ? 'bg-[#14532D] border-[#14532D] text-white'
                        : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-primary)]'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              <div className="space-y-2">
                {filteredExplorerWords.slice(0, 80).map((word) => {
                  const isMastered = masteredVocabIds.includes(word.id);
                  return (
                    <div
                      key={word.id}
                      className="rounded-2xl bg-[var(--bg-surface)] border border-[#EAE0CA] dark:border-[var(--border-subtle)] px-3.5 py-3 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-extrabold text-[var(--text-primary)] truncate">
                            {word.meaning}
                          </span>
                          <span className="text-[11px] font-bold text-[var(--text-muted)] shrink-0 tabular-nums">
                            · {word.occurrencesInQuran}×
                          </span>
                        </div>
                        <p className="text-xs text-[var(--text-secondary)] truncate mt-0.5">
                          {word.transliteration} · Root {word.rootLetters}
                        </p>
                      </div>
                      <span dir="rtl" className="font-arabic text-2xl text-[#14532D] dark:text-[#FDE68A] shrink-0">
                        {word.arabic}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          if (!isMastered) void triggerSuccessHaptic();
                          else void triggerSelectionHaptic();
                          onToggleMastered(word.id);
                        }}
                        aria-label={isMastered ? `Unmark ${word.transliteration}` : `Master ${word.transliteration}`}
                        className={`w-10 h-10 rounded-full border flex items-center justify-center shrink-0 active:scale-95 transition ${
                          isMastered
                            ? 'bg-[#14532D] border-[#14532D] text-[#FDE68A]'
                            : 'bg-[var(--bg-elevated)] border-[var(--border-subtle)] text-[var(--text-muted)]'
                        }`}
                      >
                        <Check className="w-4 h-4" />
                      </button>
                    </div>
                  );
                })}
              </div>

              {!adultPlusUnlocked && words.length > freeVocabLimit && (
                <button
                  type="button"
                  onClick={onOpenPaywall}
                  className="w-full min-h-[52px] rounded-2xl bg-gradient-to-r from-[#072B1B] to-[#0F4529] text-white border border-[#DFB958]/60 px-4 py-3 flex items-center justify-between gap-3 text-left"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Lock className="w-4 h-4 text-[#FDE68A] shrink-0" />
                    <span className="text-xs font-extrabold truncate">
                      Unlock {words.length - freeVocabLimit} more high-frequency Quran words
                    </span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#FDE68A] shrink-0" />
                </button>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );

  return createPortal(modalNode, document.body);
};
