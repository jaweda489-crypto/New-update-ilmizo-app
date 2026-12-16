import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { FlagshipHeaderBackdrop } from '../adult/FlagshipScreenHeader';
import {
  ArrowLeft,
  BookOpen,
  Heart,
  Loader2,
  MessageCircleQuestion,
  Search,
  ShieldCheck,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { ChildProfile } from '../../types/ilmizo';
import { audioManager, useAudioManager } from '../../services/audioManager';
import { playKidsStudioHumanNarration } from '../../services/realHumanArabicAudioService';
import { playGentleCelebrationChime } from '../../services/celebrationEffects';
import { triggerLightHaptic, triggerSelectionHaptic } from '../../services/hapticsService';
import {
  getAgeTierFromAge,
  KidsAgeTier,
  KidsAskCategory,
  KidsIslamicQAItem,
  recordChildAskedQuestion,
  searchSafeKidsQA,
} from '../../services/tarbiyahPlusEngine';

export interface SafeKidsAskIslamModalProps {
  open: boolean;
  onClose: () => void;
  child: ChildProfile;
}

const CATEGORIES: Array<KidsAskCategory | 'All'> = [
  'All',
  'Allah & Faith',
  'Quran & Prophets',
  'Salah & Worship',
  'Jannah & Angels',
  'Daily Akhlaq',
];

const AGE_TIERS: Array<{ id: KidsAgeTier; label: string }> = [
  { id: '3-5', label: 'Ages 3–5' },
  { id: '6-8', label: 'Ages 6–8' },
  { id: '9-12', label: 'Ages 9–12' },
];

export const SafeKidsAskIslamModal: React.FC<SafeKidsAskIslamModalProps> = ({
  open,
  onClose,
  child,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const audioState = useAudioManager();

  const [category, setCategory] = useState<KidsAskCategory | 'All'>('All');
  const [query, setQuery] = useState('');
  const [ageTier, setAgeTier] = useState<KidsAgeTier>(() => getAgeTierFromAge(child.age));
  const [selectedQA, setSelectedQA] = useState<KidsIslamicQAItem | null>(null);
  const [isLoadingVoice, setIsLoadingVoice] = useState(false);
  const [voiceNotice, setVoiceNotice] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    setAgeTier(getAgeTierFromAge(child.age));
    setSelectedQA(null);
    setQuery('');
    setCategory('All');
  }, [open, child.id, child.age]);

  useEffect(() => {
    if (!open || typeof document === 'undefined') return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        audioManager.stopAll();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
      audioManager.stopAll();
    };
  }, [open, onClose]);

  const filteredQuestions = useMemo(
    () => searchSafeKidsQA(query, category),
    [query, category]
  );

  if (typeof document === 'undefined') return null;

  const isSpeaking =
    Boolean(audioState.activeTrackId?.startsWith('kids-ask-qa-')) &&
    (audioState.status === 'playing' || audioState.status === 'loading');

  const handleOpenQuestion = (qa: KidsIslamicQAItem) => {
    void triggerSelectionHaptic();
    playGentleCelebrationChime('tap');
    setSelectedQA(qa);
    // Log silently for Parent Hub's "What Your Child Asked Today + Dinner-Table Guide"
    recordChildAskedQuestion({
      childId: child.id,
      childName: child.name,
      qa,
      customPrompt: query.trim().length >= 5 ? query.trim() : undefined,
    });
  };

  const handleReadAnswerAloud = async () => {
    if (!selectedQA || isLoadingVoice) return;
    if (isSpeaking) {
      audioManager.stopAll();
      return;
    }
    void triggerLightHaptic();
    setVoiceNotice(null);
    setIsLoadingVoice(true);
    try {
      const answerText = selectedQA.answersByAge[ageTier];
      const tierPageIndex = ageTier === '3-5' ? 0 : ageTier === '6-8' ? 1 : 2;
      const res = await playKidsStudioHumanNarration({
        trackId: `kids-ask-qa-${selectedQA.id}-${ageTier}`,
        storyId: `kids-ask-qa-${selectedQA.id}`,
        pageIndex: tierPageIndex,
        text: `${selectedQA.question} ${answerText} Sunnah Tip: ${selectedQA.sunnahTakeaway}`,
        language: 'en',
        voiceStyle: 'teacher',
        rate: 0.96,
        onStatus: (msg) => setVoiceNotice(msg),
      });
      if (res.ok) {
        setVoiceNotice(null);
      }
    } finally {
      setIsLoadingVoice(false);
    }
  };

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          key="safe-kids-ask-islam-modal"
          role="dialog"
          aria-modal="true"
          aria-label="Safe Kids Ask About Islam Companion"
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
          transition={{ duration: prefersReducedMotion ? 0.12 : 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[96] w-screen h-dvh max-h-dvh bg-[var(--bg-app)] text-[var(--text-primary)] flex flex-col overflow-hidden"
        >
          {/* Flagship Emerald Mosque-Arch Safe Companion Header */}
          <header className="shrink-0 relative overflow-hidden bg-gradient-to-b from-[#072B1B] via-[#0D3F26] to-[#0A321F] text-white rounded-b-[24px] px-4 pt-safe pb-3.5 border-b border-[#DFB958]/40 shadow-[0_8px_22px_rgba(7,32,20,0.22)]">
            <FlagshipHeaderBackdrop />
            <div className="relative z-10 max-w-2xl mx-auto pt-2 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => {
                  audioManager.stopAll();
                  if (selectedQA) {
                    setSelectedQA(null);
                  } else {
                    onClose();
                  }
                }}
                aria-label={selectedQA ? 'Back to Questions' : 'Close Ask About Islam'}
                className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 border border-[#DFB958]/40 text-[#FDE68A] flex items-center justify-center active:scale-95 transition shrink-0"
              >
                {selectedQA ? <ArrowLeft className="w-5 h-5" /> : <X className="w-5 h-5" />}
              </button>

              <div className="text-center min-w-0">
                <p className="text-xs font-bold text-[#FDE68A] inline-flex items-center gap-1 justify-center">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>100% Safe · Parent-Reviewed Library</span>
                </p>
                <h1 className="text-base font-extrabold text-white truncate">
                  Ask Mizo About Islam
                </h1>
              </div>

              <div className="w-11 h-11 rounded-full bg-[#F5B935]/20 border border-[#FDE68A]/45 flex items-center justify-center text-[#FDE68A] shrink-0">
                <MessageCircleQuestion className="w-5 h-5" />
              </div>
            </div>
          </header>

          <main className="flex-1 overflow-y-auto px-4 py-4 pb-[calc(2.5rem+env(safe-area-inset-bottom))]">
            <div className="max-w-2xl mx-auto space-y-4">
              {/* Age-Adapted Segmented Control */}
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-extrabold text-[var(--text-secondary)]">
                  Answer Style for {child.name}:
                </span>
                <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)]">
                  {AGE_TIERS.map((tier) => (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => {
                        audioManager.stopAll();
                        void triggerSelectionHaptic();
                        setAgeTier(tier.id);
                      }}
                      className={`min-h-[36px] px-2.5 rounded-lg text-xs font-extrabold transition whitespace-nowrap ${
                        ageTier === tier.id
                          ? 'bg-[#14532D] text-white shadow-2xs'
                          : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {tier.label}
                    </button>
                  ))}
                </div>
              </div>

              {!selectedQA ? (
                <>
                  {/* Search Box */}
                  <div className="relative">
                    <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="search"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Type a curious question (e.g., Jannah, Angels, Salah, Bismillah)…"
                      aria-label="Search kids Islamic questions"
                      className="w-full min-h-[48px] pl-10 pr-4 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-sm font-semibold text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[#14532D]"
                    />
                  </div>

                  {/* Category Tabs */}
                  <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                    {CATEGORIES.map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => {
                          void triggerSelectionHaptic();
                          setCategory(cat);
                        }}
                        className={`min-h-[40px] px-3.5 rounded-xl text-xs font-extrabold whitespace-nowrap shrink-0 transition ${
                          category === cat
                            ? 'bg-[#14532D] text-white shadow-xs'
                            : 'bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-secondary)]'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>

                  {/* Curated Question Cards */}
                  {filteredQuestions.length > 0 ? (
                    <div className="space-y-2.5">
                      {filteredQuestions.map((qa) => (
                        <button
                          key={qa.id}
                          type="button"
                          onClick={() => handleOpenQuestion(qa)}
                          className="w-full min-h-[64px] rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-4 text-left hover:border-emerald-500/60 active:scale-[0.99] transition flex items-start justify-between gap-3"
                        >
                          <div className="space-y-1 min-w-0">
                            <p className="text-xs font-bold text-amber-700 dark:text-amber-300">
                              {qa.category}
                            </p>
                            <p className="text-sm font-extrabold text-[var(--text-primary)] leading-snug">
                              {qa.question}
                            </p>
                          </div>
                          <span className="w-9 h-9 rounded-xl bg-emerald-100 dark:bg-emerald-900/50 text-[#14532D] dark:text-emerald-200 flex items-center justify-center shrink-0 mt-0.5">
                            <Sparkles className="w-4 h-4" />
                          </span>
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-6 text-center space-y-2">
                      <p className="text-sm font-extrabold text-[var(--text-primary)]">
                        What a wonderful question, {child.name}!
                      </p>
                      <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                        Try tapping one of the categories above, or ask Mom and Dad together at dinner
                        tonight—Islam loves curious hearts!
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setQuery('');
                          setCategory('All');
                        }}
                        className="mt-2 min-h-[44px] px-5 rounded-xl bg-[#14532D] text-white text-xs font-extrabold"
                      >
                        Show All Safe Questions
                      </button>
                    </div>
                  )}
                </>
              ) : (
                /* Answer Detail View */
                <motion.div
                  key={selectedQA.id}
                  initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4"
                >
                  <div className="rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-5 shadow-xs space-y-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1">
                        <p className="text-xs font-extrabold text-amber-700 dark:text-amber-300">
                          {selectedQA.category} · Ages {ageTier}
                        </p>
                        <h2 className="text-lg font-extrabold text-[var(--text-primary)] leading-snug">
                          {selectedQA.question}
                        </h2>
                      </div>
                      <button
                        type="button"
                        disabled={isLoadingVoice}
                        onClick={() => void handleReadAnswerAloud()}
                        className="min-h-[44px] px-3.5 rounded-2xl bg-[#14532D] text-white text-xs font-extrabold inline-flex items-center gap-1.5 shrink-0 active:scale-95 transition disabled:opacity-70"
                      >
                        {isLoadingVoice ? (
                          <Loader2 className="w-4 h-4 animate-spin text-[#FDE047]" />
                        ) : isSpeaking ? (
                          <VolumeX className="w-4 h-4 text-[#FDE047]" />
                        ) : (
                          <Volume2 className="w-4 h-4 text-[#FDE047]" />
                        )}
                        <span>{isLoadingVoice ? 'Loading...' : isSpeaking ? 'Stop' : 'Studio Voice'}</span>
                      </button>
                    </div>

                    {voiceNotice && (
                      <p className="text-xs font-semibold text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/35 border border-amber-200 dark:border-amber-700/40 rounded-xl px-3 py-2">
                        {voiceNotice}
                      </p>
                    )}

                    <p className="text-base font-semibold leading-relaxed text-[var(--text-primary)]">
                      {selectedQA.answersByAge[ageTier]}
                    </p>

                    <div className="rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/50 p-3.5 flex items-start gap-2.5">
                      <BookOpen className="w-4 h-4 text-[#14532D] dark:text-emerald-300 shrink-0 mt-0.5" />
                      <div className="text-xs">
                        <p className="font-extrabold text-[#14532D] dark:text-emerald-200">
                          Authentic Source
                        </p>
                        <p className="font-semibold text-[var(--text-secondary)] mt-0.5">
                          {selectedQA.quranOrHadithRef}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Sunnah Takeaway */}
                  <div className="rounded-2xl bg-amber-50 dark:bg-amber-950/35 border border-amber-200 dark:border-amber-700/40 p-4 space-y-1">
                    <p className="text-xs font-extrabold text-amber-800 dark:text-amber-300 inline-flex items-center gap-1.5">
                      <Heart className="w-3.5 h-3.5" />
                      <span>Try This Today, {child.name}!</span>
                    </p>
                    <p className="text-sm font-bold text-[var(--text-primary)] leading-snug">
                      {selectedQA.sunnahTakeaway}
                    </p>
                  </div>

                  <p className="text-xs text-center font-semibold text-[var(--text-secondary)]">
                    Saved in Parent Hub so Mom & Dad can chat with you about it at dinner!
                  </p>

                  <button
                    type="button"
                    onClick={() => {
                      audioManager.stopAll();
                      setSelectedQA(null);
                    }}
                    className="w-full min-h-[48px] rounded-2xl bg-gradient-to-r from-[#14532D] to-[#16A34A] text-white font-extrabold text-sm shadow-sm active:scale-[0.98] transition"
                  >
                    Ask Another Question
                  </button>
                </motion.div>
              )}
            </div>
          </main>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};
