import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Search,
  Sparkles,
  Star,
  Volume2,
} from 'lucide-react';
import {
  ENRICHED_ASMA_UL_HUSNA,
  EnrichedAsmaCard,
  getDailyAsmaNumber,
  loadKidsLearnedNames99,
  saveKidsLearnedName99,
} from '../../data/asmaUlHusna3DDeck';
import { AsmaCollectorCard } from '../shared/AsmaCollectorCard';
import { ScreenBackButton } from '../pwa/PWAComponents';
import { ChildProfile, LanguageCode } from '../../types/ilmizo';
import {
  triggerSelectionHaptic,
  triggerSuccessHaptic,
} from '../../services/hapticsService';

interface KidsNames99ScreenProps {
  child: ChildProfile;
  language: LanguageCode;
  onBack: () => void;
  onPlayArabic: (arabicText: string) => void;
  onAwardStars: (stars: number, reason: string) => void;
  onToast: (msg: string) => void;
}

type KidsNamesTab = 'cards' | 'grid' | 'quiz';

function buildKidsMiniQuizRound(seedOffset: number) {
  const pool = ENRICHED_ASMA_UL_HUSNA;
  const questions: Array<{
    target: EnrichedAsmaCard;
    options: Array<{ number: number; meaning: string; isCorrect: boolean }>;
  }> = [];

  for (let i = 0; i < 5; i++) {
    const targetIdx = (seedOffset * 5 + i * 7) % pool.length;
    const target = pool[targetIdx];
    const distractors: EnrichedAsmaCard[] = [];
    let step = 13;
    while (distractors.length < 3) {
      const candidate = pool[(targetIdx + step) % pool.length];
      if (
        candidate.number !== target.number &&
        !distractors.some((d) => d.number === candidate.number)
      ) {
        distractors.push(candidate);
      }
      step += 11;
    }
    const rawOptions = [
      { number: target.number, meaning: target.meaning, isCorrect: true },
      ...distractors.map((d) => ({
        number: d.number,
        meaning: d.meaning,
        isCorrect: false,
      })),
    ];
    // Deterministic rotation per question so correct answer position varies cleanly
    const rotateBy = (target.number + i) % rawOptions.length;
    const rotated = [
      ...rawOptions.slice(rotateBy),
      ...rawOptions.slice(0, rotateBy),
    ];
    questions.push({ target, options: rotated });
  }
  return questions;
}

export const KidsNames99Screen: React.FC<KidsNames99ScreenProps> = ({
  child,
  language,
  onBack,
  onPlayArabic,
  onAwardStars,
  onToast,
}) => {
  const todayNumber = useMemo(() => getDailyAsmaNumber(), []);
  const [activeTab, setActiveTab] = useState<KidsNamesTab>('cards');
  const [activeIdx, setActiveIdx] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [learnedNumbers, setLearnedNumbers] = useState<number[]>(() =>
    loadKidsLearnedNames99(child.id)
  );

  // Mini Quiz State
  const [quizRoundSeed, setQuizRoundSeed] = useState(0);
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [quizPickedNumber, setQuizPickedNumber] = useState<number | null>(null);
  const [quizFinished, setQuizFinished] = useState(false);

  const quizQuestions = useMemo(
    () => buildKidsMiniQuizRound(quizRoundSeed),
    [quizRoundSeed]
  );

  const currentCard = ENRICHED_ASMA_UL_HUSNA[activeIdx] || ENRICHED_ASMA_UL_HUSNA[0];

  const resolveMeaning = (card: EnrichedAsmaCard): string => {
    if (language === 'hinglish' && card.translations.hinglish) return card.translations.hinglish;
    if (language === 'hi' && card.translations.hi) return card.translations.hi;
    if (language === 'ur' && card.translations.ur) return card.translations.ur;
    return card.meaning;
  };

  const filteredCards = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return ENRICHED_ASMA_UL_HUSNA;
    return ENRICHED_ASMA_UL_HUSNA.filter(
      (c) =>
        String(c.number).includes(q) ||
        c.transliteration.toLowerCase().includes(q) ||
        c.meaning.toLowerCase().includes(q) ||
        (c.translations.hinglish || '').toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const handleMarkLearned = (card: EnrichedAsmaCard) => {
    const result = saveKidsLearnedName99(child.id, card.number);
    setLearnedNumbers(result.learnedNumbers);
    if (result.isNewlyLearned) {
      onAwardStars(2, `Learned Name #${card.number}: ${card.transliteration}`);
      onToast(`MashaAllah ${child.name}! +2 Stars for learning ${card.transliteration}!`);
    } else {
      onToast(`Listening to ${card.transliteration} — ${card.meaning}`);
    }
  };

  const activeQuizQ = quizQuestions[quizIdx];

  return (
    <div className="min-h-full pb-28 bg-[var(--bg-app)] text-[var(--text-primary)] overflow-x-clip">
      {/* Warm Deep-Emerald & Gold Kids Header */}
      <div className="bg-gradient-to-b from-[#0E3F24] via-[#14532D] to-[#176136] text-white px-4 pt-3 pb-4 shadow-md rounded-b-[28px]">
        <div className="max-w-3xl mx-auto space-y-3">
          <div className="flex items-center justify-between gap-2">
            <ScreenBackButton variant="dark" onClick={onBack} />
            <div className="text-center min-w-0 flex-1">
              <h1 className="text-base sm:text-lg font-extrabold tracking-tight truncate">
                99 Names of Allah
              </h1>
              <p className="text-xs text-emerald-100/90 font-medium tabular-nums truncate">
                {child.name}’s 3D Collector Deck · {learnedNumbers.length} / 99 Learned
              </p>
            </div>
            <div className="min-h-[38px] px-3 rounded-full bg-white/15 border border-[#FDE68A]/50 text-[#FDE68A] inline-flex items-center gap-1 text-xs font-extrabold tabular-nums shrink-0">
              <Star className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
              <span>{child.stars}</span>
            </div>
          </div>

          {/* 3-Tab Switcher */}
          <div className="grid grid-cols-3 gap-1.5 bg-[#072617]/75 border border-[#DFB958]/30 p-1 rounded-full">
            {[
              { id: 'cards' as const, label: '3D Cards' },
              { id: 'grid' as const, label: 'All 99 Grid' },
              { id: 'quiz' as const, label: 'Fun Quiz' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  void triggerSelectionHaptic();
                  setActiveTab(tab.id);
                }}
                className={`min-h-[38px] py-1 rounded-full text-xs font-extrabold transition active:scale-95 ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-b from-[#FDE073] via-[#F5B935] to-[#E5A31E] text-[#112A1E] shadow-xs'
                    : 'text-emerald-100/90 hover:bg-white/10'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-4 pt-4 max-w-4xl mx-auto">
        {activeTab === 'cards' && (
          <AsmaCollectorCard
            card={currentCard}
            variant="kids"
            artStyle="kids"
            localizedMeaning={resolveMeaning(currentCard)}
            isLearned={learnedNumbers.includes(currentCard.number)}
            learnedCount={learnedNumbers.length}
            isTodaySpotlight={currentCard.number === todayNumber}
            onPrev={() =>
              setActiveIdx((i) =>
                i > 0 ? i - 1 : ENRICHED_ASMA_UL_HUSNA.length - 1
              )
            }
            onNext={() =>
              setActiveIdx((i) => (i + 1) % ENRICHED_ASMA_UL_HUSNA.length)
            }
            onRandom={() =>
              setActiveIdx(Math.floor(Math.random() * ENRICHED_ASMA_UL_HUSNA.length))
            }
            onJumpToToday={() => {
              const idx = ENRICHED_ASMA_UL_HUSNA.findIndex(
                (n) => n.number === todayNumber
              );
              if (idx >= 0) setActiveIdx(idx);
            }}
            onPlayAudio={(c) => onPlayArabic(c.arabic)}
            onMarkLearned={handleMarkLearned}
            onToast={onToast}
          />
        )}

        {activeTab === 'grid' && (
          <div className="space-y-3.5">
            <div className="relative">
              <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Name, number (1–99), or meaning..."
                className="w-full min-h-[44px] rounded-full ilmizo-input pl-10 pr-4 text-xs font-medium shadow-2xs"
              />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {filteredCards.map((item) => {
                const isMastered = learnedNumbers.includes(item.number);
                return (
                  <button
                    key={item.number}
                    type="button"
                    onClick={() => {
                      void triggerSelectionHaptic();
                      const idx = ENRICHED_ASMA_UL_HUSNA.findIndex(
                        (n) => n.number === item.number
                      );
                      if (idx >= 0) setActiveIdx(idx);
                      setActiveTab('cards');
                    }}
                    className="rounded-2xl bg-[#FAF6EC] dark:bg-[#0C291C] border-2 border-[#14532D]/25 dark:border-amber-400/25 hover:border-[#14532D] dark:hover:border-amber-400 overflow-hidden text-left shadow-2xs active:scale-[0.98] transition flex flex-col"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-emerald-950">
                      <img
                        src={item.collector.kidsArt}
                        alt={item.transliteration}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute top-2 left-2 w-7 h-7 rounded-full bg-[#14532D]/90 border border-[#FDE68A]/70 text-[#FDE68A] text-[11px] font-extrabold tabular-nums flex items-center justify-center">
                        {String(item.number).padStart(2, '0')}
                      </span>
                      {isMastered && (
                        <span className="absolute top-2 right-2 w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-xs">
                          <CheckCircle2 className="w-4 h-4" />
                        </span>
                      )}
                    </div>
                    <div className="p-2.5 space-y-0.5 text-center">
                      <p
                        dir="rtl"
                        className="font-arabic text-xl font-bold text-[#14532D] dark:text-[#FDE68A] leading-tight"
                      >
                        {item.arabic}
                      </p>
                      <p className="text-xs font-extrabold text-[var(--text-primary)] truncate">
                        {item.transliteration}
                      </p>
                      <p className="text-[11px] font-semibold text-[#B47B19] dark:text-amber-300 truncate">
                        {item.meaning}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === 'quiz' && (
          <div className="max-w-lg mx-auto">
            {quizFinished ? (
              <div className="rounded-3xl bg-[#FAF6EC] dark:bg-[#0C291C] border-2 border-[#14532D] dark:border-amber-400/50 p-6 text-center space-y-4 shadow-md">
                <div className="w-16 h-16 rounded-full bg-[#14532D] text-[#FDE68A] flex items-center justify-center mx-auto shadow-md">
                  <Sparkles className="w-8 h-8" />
                </div>
                <div className="space-y-1">
                  <h2 className="text-xl font-extrabold text-[#14532D] dark:text-white">
                    MashaAllah, {child.name}!
                  </h2>
                  <p className="text-sm font-bold text-[var(--text-secondary)] tabular-nums">
                    You matched {quizScore} out of 5 Beautiful Names of Allah!
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    void triggerSelectionHaptic();
                    setQuizRoundSeed((s) => s + 1);
                    setQuizIdx(0);
                    setQuizScore(0);
                    setQuizPickedNumber(null);
                    setQuizFinished(false);
                  }}
                  className="w-full min-h-[48px] rounded-2xl bg-[#14532D] text-[#FDE68A] font-extrabold text-sm active:scale-[0.98] transition"
                >
                  Play 5 New Names
                </button>
              </div>
            ) : (
              activeQuizQ && (
                <div className="rounded-3xl bg-[#FAF6EC] dark:bg-[#0C291C] border-2 border-[#14532D] dark:border-amber-400/50 p-4 space-y-4 shadow-md">
                  <div className="flex items-center justify-between text-xs font-bold text-[var(--text-secondary)] tabular-nums">
                    <span>Question {quizIdx + 1} of 5</span>
                    <span>Score: {quizScore}</span>
                  </div>

                  {/* Visual 3D Clue + Arabic Name */}
                  <div className="rounded-2xl overflow-hidden border border-[#D4AF37]/50 bg-white dark:bg-[#081F15]">
                    <div className="relative aspect-[16/9] w-full overflow-hidden">
                      <img
                        src={activeQuizQ.target.collector.kidsArt}
                        alt={activeQuizQ.target.transliteration}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => onPlayArabic(activeQuizQ.target.arabic)}
                        aria-label="Listen to Name pronunciation"
                        className="absolute bottom-2.5 right-2.5 w-11 h-11 rounded-full bg-[#14532D]/90 border border-[#FDE68A]/70 text-[#FDE68A] flex items-center justify-center shadow-md"
                      >
                        <Volume2 className="w-5 h-5" />
                      </button>
                    </div>
                    <div className="p-3 text-center">
                      <p
                        dir="rtl"
                        className="font-arabic text-3xl font-bold text-[#14532D] dark:text-[#FDE68A]"
                      >
                        {activeQuizQ.target.arabic}
                      </p>
                      <p className="text-base font-extrabold text-[#14532D] dark:text-white">
                        {activeQuizQ.target.transliteration}
                      </p>
                      <p className="text-xs font-semibold text-[var(--text-secondary)] mt-0.5">
                        What does this beautiful Name of Allah mean?
                      </p>
                    </div>
                  </div>

                  {/* 4 Answer Choices */}
                  <div className="space-y-2">
                    {activeQuizQ.options.map((opt) => {
                      const answered = quizPickedNumber !== null;
                      const picked = quizPickedNumber === opt.number;
                      let btnStyle =
                        'bg-white dark:bg-[#081F15] border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[#14532D]';
                      if (answered) {
                        if (opt.isCorrect) {
                          btnStyle =
                            'bg-emerald-600 border-emerald-600 text-white';
                        } else if (picked && !opt.isCorrect) {
                          btnStyle =
                            'bg-rose-500 border-rose-500 text-white';
                        } else {
                          btnStyle =
                            'bg-[var(--bg-elevated)] border-[var(--border-subtle)] text-[var(--text-muted)] opacity-70';
                        }
                      }

                      return (
                        <button
                          key={opt.number}
                          type="button"
                          disabled={answered}
                          onClick={() => {
                            setQuizPickedNumber(opt.number);
                            if (opt.isCorrect) {
                              void triggerSuccessHaptic();
                              setQuizScore((s) => s + 1);
                            } else {
                              void triggerSelectionHaptic();
                            }
                          }}
                          className={`w-full min-h-[48px] px-4 py-2.5 rounded-2xl border text-sm font-extrabold text-left transition active:scale-[0.98] ${btnStyle}`}
                        >
                          {opt.meaning}
                        </button>
                      );
                    })}
                  </div>

                  {quizPickedNumber !== null && (
                    <button
                      type="button"
                      onClick={() => {
                        if (quizIdx + 1 < quizQuestions.length) {
                          setQuizIdx((i) => i + 1);
                          setQuizPickedNumber(null);
                        } else {
                          setQuizFinished(true);
                          onAwardStars(5, 'Completed Kids 99 Names 3D Quiz');
                          onToast(`MashaAllah! +5 Bonus Stars for finishing the 99 Names Quiz!`);
                        }
                      }}
                      className="w-full min-h-[48px] rounded-2xl bg-[#14532D] text-[#FDE68A] font-extrabold text-sm active:scale-[0.98] transition"
                    >
                      {quizIdx + 1 < quizQuestions.length ? 'Next Name →' : 'See My Stars!'}
                    </button>
                  )}
                </div>
              )
            )}
          </div>
        )}
      </div>
    </div>
  );
};
