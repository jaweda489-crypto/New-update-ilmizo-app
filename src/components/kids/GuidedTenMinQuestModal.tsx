import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { FlagshipHeaderBackdrop } from '../adult/FlagshipScreenHeader';
import {
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Clock,
  Gift,
  Heart,
  Mic,
  Sparkles,
  Star,
  Volume2,
  X,
} from 'lucide-react';
import { ChildProfile } from '../../types/ilmizo';
import { audioManager, useAudioManager } from '../../services/audioManager';
import {
  triggerAdventureMilestoneHaptic,
  triggerLightHaptic,
  triggerQuizCorrectHaptic,
  triggerSelectionHaptic,
  triggerWarningHaptic,
} from '../../services/hapticsService';
import { playGentleCelebrationChime } from '../../services/celebrationEffects';
import { getNextTargetRewardForChild } from '../../services/parentRewardsEngine';
import {
  CelebrationIntensity,
  QuestStarsShowerCelebration,
} from './QuestStarsShowerCelebration';

export interface GuidedTenMinQuestModalProps {
  open: boolean;
  onClose: () => void;
  child: ChildProfile;
  reciterName?: string;
  onCompleteStep: (
    stepKey: 'quran' | 'dua' | 'quiz' | 'family',
    activityTitle: string,
    goodDeedTitle?: string
  ) => void;
  onOpenStories?: () => void;
}

interface GuidedQuranChallenge {
  surahNumber: number;
  ayahNumber: number;
  surahName: string;
  arabic: string;
  transliteration: string;
  meaning: string;
  targetWord: string;
  distractorWords: [string, string];
  wordHint: string;
}

interface GuidedDuaChallenge {
  title: string;
  arabic: string;
  transliteration: string;
  meaning: string;
  correctSituation: string;
  wrongSituation: string;
}

interface GuidedQuizQuestion {
  prompt: string;
  options: [string, string, string];
  correctIndex: 0 | 1 | 2;
  encouragement: string;
}

const DAILY_QURAN_CHALLENGES: GuidedQuranChallenge[] = [
  {
    surahNumber: 112,
    ayahNumber: 1,
    surahName: 'Surah Al-Ikhlas',
    arabic: 'قُلْ هُوَ اللَّهُ أَحَدٌ',
    transliteration: 'Qul Huwa Allahu Ahad',
    meaning: 'Say: He is Allah, the One and Only.',
    targetWord: 'أَحَدٌ',
    distractorWords: ['رَبِّ', 'نَاسِ'],
    wordHint: 'Tap the Arabic word that means "One" (Ahad)',
  },
  {
    surahNumber: 1,
    ayahNumber: 2,
    surahName: 'Surah Al-Fatihah',
    arabic: 'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ',
    transliteration: 'Alhamdu lillahi Rabbil Alamin',
    meaning: 'All praise is for Allah, Lord of all worlds.',
    targetWord: 'الْحَمْدُ',
    distractorWords: ['مَالِكِ', 'أَحَدٌ'],
    wordHint: 'Tap the Arabic word that means "All Praise" (Alhamdu)',
  },
  {
    surahNumber: 108,
    ayahNumber: 1,
    surahName: 'Surah Al-Kawthar',
    arabic: 'إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ',
    transliteration: 'Inna a’taynaka al-Kawthar',
    meaning: 'Indeed, We have granted you Al-Kawthar (abundance).',
    targetWord: 'الْكَوْثَرَ',
    distractorWords: ['الْفَلَقِ', 'النَّاسِ'],
    wordHint: 'Tap the Arabic word for "Al-Kawthar"',
  },
  {
    surahNumber: 114,
    ayahNumber: 1,
    surahName: 'Surah An-Nas',
    arabic: 'قُلْ أَعُوذُ بِرَبِّ النَّاسِ',
    transliteration: 'Qul a’udhu bi-Rabbin-Nas',
    meaning: 'Say: I seek refuge in the Lord of mankind.',
    targetWord: 'النَّاسِ',
    distractorWords: ['الْكَوْثَرَ', 'أَحَدٌ'],
    wordHint: 'Tap the Arabic word that means "Mankind" (An-Nas)',
  },
];

const DAILY_DUA_CHALLENGES: GuidedDuaChallenge[] = [
  {
    title: 'Dua Before Eating',
    arabic: 'بِسْمِ اللَّهِ',
    transliteration: 'Bismillah',
    meaning: 'In the name of Allah.',
    correctSituation: 'Right before taking our first bite of food',
    wrongSituation: 'When walking inside the bathroom',
  },
  {
    title: 'Dua After Finishing Food',
    arabic: 'الْحَمْدُ لِلَّهِ',
    transliteration: 'Alhamdulillah',
    meaning: 'All praise and thanks belong to Allah.',
    correctSituation: 'After eating to thank Allah for our meal',
    wrongSituation: 'Before going to brush our teeth at night',
  },
  {
    title: 'Dua for Parents',
    arabic: 'رَبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا',
    transliteration: 'Rabbir-hamhuma kama rabbayani saghira',
    meaning: 'My Lord, have mercy on them as they raised me when I was small.',
    correctSituation: 'When making loving Dua for Mom and Dad',
    wrongSituation: 'When starting a race at the playground',
  },
  {
    title: 'Dua for Knowledge',
    arabic: 'رَبِّ زِدْنِي عِلْمًا',
    transliteration: 'Rabbi zidni ilma',
    meaning: 'My Lord, increase me in beneficial knowledge.',
    correctSituation: 'Before studying, reading Quran, or going to school',
    wrongSituation: 'Right after falling asleep',
  },
];

const DAILY_QUIZ_BANK: GuidedQuizQuestion[] = [
  {
    prompt: 'What sweet greeting did Prophet Muhammad ﷺ teach us to say when meeting family?',
    options: ['Assalamu Alaikum', 'See you later', 'Excuse me'],
    correctIndex: 0,
    encouragement: 'MashaAllah! Saying Assalamu Alaikum brings peace and rewards!',
  },
  {
    prompt: 'Which hand is Sunnah to use when eating and drinking?',
    options: ['Left hand', 'Right hand', 'Either hand'],
    correctIndex: 1,
    encouragement: 'BarakAllahu feek! Eating with the right hand is a lovely Sunnah.',
  },
  {
    prompt: 'How many daily Fard prayers did Allah gift us every day?',
    options: ['3 prayers', '5 prayers', '7 prayers'],
    correctIndex: 1,
    encouragement: 'Awesome! Fajr, Dhuhr, Asr, Maghrib, and Isha — 5 daily prayers!',
  },
  {
    prompt: 'What do we say when we hear something wonderful or see Allah’s blessings?',
    options: ['MashaAllah / SubhanAllah', 'Nothing at all', 'Oh no'],
    correctIndex: 0,
    encouragement: 'Wonderful! Remembering Allah with SubhanAllah fills our heart with light.',
  },
  {
    prompt: 'Who built the Ka’bah in Makkah with his son Prophet Ismail (AS)?',
    options: ['Prophet Yunus (AS)', 'Prophet Ibrahim (AS)', 'Prophet Dawud (AS)'],
    correctIndex: 1,
    encouragement: 'Spot on! Prophet Ibrahim (AS) and Prophet Ismail (AS) raised the Ka’bah.',
  },
  {
    prompt: 'If a friend or sibling feels sad, what is the best Sunnah Akhlaq?',
    options: ['Smile, speak kindly & help them', 'Ignore them', 'Laugh at them'],
    correctIndex: 0,
    encouragement: 'Beautiful Akhlaq! Even a kind smile is Sadaqah (charity) in Islam!',
  },
];

const GOOD_DEED_PROMISES = [
  'Say Assalamu Alaikum with a big smile to Mom or Dad',
  'Help tidy up my toys or books without being asked',
  'Say Bismillah before eating and Alhamdulillah after',
  'Share something kindly with my sibling or friend today',
];

function formatElapsed(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const GuidedTenMinQuestModal: React.FC<GuidedTenMinQuestModalProps> = ({
  open,
  onClose,
  child,
  reciterName = 'Mishary Rashid Alafasy',
  onCompleteStep,
  onOpenStories,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const audioState = useAudioManager();

  // Stage 0: Quran (3m) -> Stage 1: Dua (2m) -> Stage 2: Mini Quiz (3m) -> Stage 3: Good Deed (2m) -> Stage 4: Celebration!
  const [stage, setStage] = useState<0 | 1 | 2 | 3 | 4>(0);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  // Stage 0 state
  const [quranPickedWord, setQuranPickedWord] = useState<string | null>(null);
  const [quranSolved, setQuranSolved] = useState(false);
  const [quranSpokenAloud, setQuranSpokenAloud] = useState(false);

  // Stage 1 state
  const [duaPickedIdx, setDuaPickedIdx] = useState<number | null>(null);
  const [duaSolved, setDuaSolved] = useState(false);
  const [duaSpokenAloud, setDuaSpokenAloud] = useState(false);

  // Stage 2 state (3 questions)
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizPicked, setQuizPicked] = useState<number | null>(null);
  const [quizCorrectCount, setQuizCorrectCount] = useState(0);

  // Stage 3 state
  const [selectedDeed, setSelectedDeed] = useState<string>(GOOD_DEED_PROMISES[0]);
  const [starsEarnedThisSession, setStarsEarnedThisSession] = useState(0);

  // Confetti & Stars Shower celebration overlay state
  const [showerState, setShowerState] = useState<{
    visible: boolean;
    burstId: number;
    intensity: CelebrationIntensity;
  }>({ visible: false, burstId: 0, intensity: 'step' });

  const fireGuidedShower = (intensity: CelebrationIntensity) => {
    setShowerState((prev) => ({
      visible: true,
      burstId: prev.burstId + 1,
      intensity,
    }));
  };

  // Deterministic daily rotation so every day gives a fresh guided session
  const daySeed = useMemo(() => {
    const now = new Date();
    return now.getFullYear() * 366 + now.getMonth() * 31 + now.getDate();
  }, []);

  const todayQuran = DAILY_QURAN_CHALLENGES[daySeed % DAILY_QURAN_CHALLENGES.length];
  const todayDua = DAILY_DUA_CHALLENGES[daySeed % DAILY_DUA_CHALLENGES.length];
  const todayQuizzes = useMemo(() => {
    const start = daySeed % DAILY_QUIZ_BANK.length;
    return [0, 1, 2].map((offset) => DAILY_QUIZ_BANK[(start + offset) % DAILY_QUIZ_BANK.length]);
  }, [daySeed]);

  const quranWordChoices = useMemo(() => {
    const raw = [todayQuran.targetWord, ...todayQuran.distractorWords];
    const shift = daySeed % 3;
    return [raw[shift], raw[(shift + 1) % 3], raw[(shift + 2) % 3]];
  }, [daySeed, todayQuran]);

  const duaChoices = useMemo(() => {
    const flip = daySeed % 2 === 1;
    return flip
      ? [
          { text: todayDua.wrongSituation, isCorrect: false },
          { text: todayDua.correctSituation, isCorrect: true },
        ]
      : [
          { text: todayDua.correctSituation, isCorrect: true },
          { text: todayDua.wrongSituation, isCorrect: false },
        ];
  }, [daySeed, todayDua]);

  // Reset session when opened
  useEffect(() => {
    if (!open) return;
    setStage(0);
    setElapsedSeconds(0);
    setQuranPickedWord(null);
    setQuranSolved(false);
    setQuranSpokenAloud(false);
    setDuaPickedIdx(null);
    setDuaSolved(false);
    setDuaSpokenAloud(false);
    setQuizIndex(0);
    setQuizPicked(null);
    setQuizCorrectCount(0);
    setSelectedDeed(GOOD_DEED_PROMISES[daySeed % GOOD_DEED_PROMISES.length]);
    setStarsEarnedThisSession(0);
    setShowerState((prev) => ({ ...prev, visible: false }));
  }, [open, daySeed]);

  // Live gentle session timer while open (pauses on completion screen)
  useEffect(() => {
    if (!open || stage === 4) return;
    const id = window.setInterval(() => {
      setElapsedSeconds((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [open, stage]);

  // Lock body scroll & Escape handler
  useEffect(() => {
    if (!open || typeof document === 'undefined') return;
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
      audioManager.stopAll();
    };
  }, [open, onClose]);

  const nextReward = useMemo(
    () => getNextTargetRewardForChild(child.id, child.stars),
    [child.id, child.stars, stage]
  );

  if (typeof document === 'undefined') return null;

  const handleListenAyah = () => {
    void triggerLightHaptic();
    void audioManager.playAyahRange({
      surahNumber: todayQuran.surahNumber,
      startAyah: todayQuran.ayahNumber,
      endAyah: todayQuran.ayahNumber,
      repeatOption: 1,
      reciterName,
      isOnline: typeof navigator !== 'undefined' ? navigator.onLine : true,
    });
  };

  const handlePickQuranWord = (word: string) => {
    setQuranPickedWord(word);
    if (word === todayQuran.targetWord) {
      if (!quranSolved) {
        setQuranSolved(true);
        setStarsEarnedThisSession((s) => s + 5);
        onCompleteStep('quran', `Guided Quest: ${todayQuran.surahName}`);
        playGentleCelebrationChime('star');
        fireGuidedShower('step');
      }
      void triggerQuizCorrectHaptic();
    } else {
      void triggerWarningHaptic();
    }
  };

  const handlePickDuaSituation = (idx: number, isCorrect: boolean) => {
    setDuaPickedIdx(idx);
    if (isCorrect) {
      if (!duaSolved) {
        setDuaSolved(true);
        setStarsEarnedThisSession((s) => s + 5);
        onCompleteStep('dua', `Guided Quest: ${todayDua.title}`);
        playGentleCelebrationChime('star');
        fireGuidedShower('step');
      }
      void triggerQuizCorrectHaptic();
    } else {
      void triggerWarningHaptic();
    }
  };

  const handlePickQuizOption = (idx: number) => {
    if (quizPicked !== null) return;
    const currentQ = todayQuizzes[quizIndex];
    setQuizPicked(idx);
    if (idx === currentQ.correctIndex) {
      setQuizCorrectCount((c) => c + 1);
      void triggerQuizCorrectHaptic();
    } else {
      void triggerWarningHaptic();
    }
  };

  const handleAdvanceQuiz = () => {
    void triggerSelectionHaptic();
    if (quizIndex < todayQuizzes.length - 1) {
      setQuizIndex((i) => i + 1);
      setQuizPicked(null);
    } else {
      setStarsEarnedThisSession((s) => s + 10);
      onCompleteStep('quiz', 'Guided Quest: Daily Mini Quiz');
      playGentleCelebrationChime('star');
      fireGuidedShower('step');
      setStage(3);
    }
  };

  const handleFinishGoodDeed = () => {
    setStarsEarnedThisSession((s) => s + 5);
    onCompleteStep('family', `Guided Quest Good Deed: ${selectedDeed}`, selectedDeed);
    playGentleCelebrationChime('lesson_complete');
    void triggerAdventureMilestoneHaptic();
    setStage(4);
    fireGuidedShower('grand');
  };

  const stepMeta = [
    { label: 'Quran', min: '3 min' },
    { label: 'Dua', min: '2 min' },
    { label: 'Quiz', min: '3 min' },
    { label: 'Good Deed', min: '2 min' },
  ];

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          key="guided-10min-quest-modal"
          role="dialog"
          aria-modal="true"
          aria-label="10-Minute Guided Kids Tarbiyah Quest"
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: prefersReducedMotion ? 0.12 : 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[95] w-screen h-dvh max-h-dvh bg-[var(--bg-app)] text-[var(--text-primary)] flex flex-col overflow-hidden"
        >
          {/* Flagship Emerald Mosque-Arch Guided Session Header */}
          <header className="shrink-0 relative overflow-hidden bg-gradient-to-b from-[#072B1B] via-[#0D3F26] to-[#0A321F] text-white rounded-b-[24px] px-4 pt-safe pb-3.5 border-b border-[#DFB958]/35 shadow-[0_8px_22px_rgba(7,32,20,0.22)]">
            <FlagshipHeaderBackdrop />
            <div className="relative z-10 max-w-2xl mx-auto pt-2 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => {
                    audioManager.stopAll();
                    onClose();
                  }}
                  aria-label="Exit Guided Quest"
                  className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 border border-[#DFB958]/40 text-[#FDE68A] flex items-center justify-center active:scale-95 transition shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="text-center min-w-0">
                  <p className="text-xs font-bold text-[#FDE68A]">
                    10-Minute Guided Quest · {child.name}
                  </p>
                  <h1 className="text-base font-extrabold text-white leading-tight">
                    {stage < 4 ? `Step ${stage + 1} of 4 · ${stepMeta[stage].label}` : 'Mission Complete!'}
                  </h1>
                </div>

                <div className="min-h-[40px] px-3 rounded-full bg-black/30 border border-[#DFB958]/45 text-xs font-extrabold text-[#FDE68A] inline-flex items-center gap-1.5 tabular-nums shrink-0">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{formatElapsed(elapsedSeconds)}</span>
                </div>
              </div>

              {/* 4-Step Progress Bar */}
              <div className="grid grid-cols-4 gap-1.5">
                {stepMeta.map((s, idx) => {
                  const done = stage > idx;
                  const active = stage === idx;
                  return (
                    <div key={s.label} className="space-y-1">
                      <div
                        className={`h-2 rounded-full transition-colors ${
                          done
                            ? 'bg-[#22C55E]'
                            : active
                            ? 'bg-[#F5B935]'
                            : 'bg-white/20'
                        }`}
                      />
                      <p
                        className={`text-[11px] font-bold text-center ${
                          active || done ? 'text-white' : 'text-emerald-200/70'
                        }`}
                      >
                        {s.label}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </header>

          {/* Main Interactive Step Canvas */}
          <main className="flex-1 overflow-y-auto px-4 py-5 pb-[calc(2rem+env(safe-area-inset-bottom))]">
            <div className="max-w-2xl mx-auto space-y-4">
              {/* STEP 1: QURAN LISTEN & WORD RECOGNITION */}
              {stage === 0 && (
                <div className="rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-5 space-y-4 shadow-xs">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <div className="w-10 h-10 rounded-2xl bg-emerald-100 dark:bg-emerald-900/50 text-[#14532D] dark:text-amber-300 flex items-center justify-center shrink-0">
                        <BookOpen className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-amber-700 dark:text-amber-300">
                          Step 1 · 3 min · Quran Time
                        </p>
                        <h2 className="text-base font-extrabold text-[var(--text-primary)]">
                          {todayQuran.surahName} (Ayah {todayQuran.ayahNumber})
                        </h2>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleListenAyah}
                      className="min-h-[44px] px-3.5 rounded-2xl bg-[#14532D] text-white text-xs font-extrabold inline-flex items-center gap-1.5 active:scale-95 transition shrink-0"
                    >
                      <Volume2 className="w-4 h-4 text-amber-300" />
                      <span>{audioState.status === 'playing' ? 'Playing...' : 'Listen'}</span>
                    </button>
                  </div>

                  {/* Ayah Display Card */}
                  <div className="rounded-2xl bg-[#F5F9F2] dark:bg-emerald-950/50 border border-emerald-200/80 dark:border-emerald-700/40 p-5 text-center space-y-2.5">
                    <p
                      dir="rtl"
                      className="font-arabic text-3xl sm:text-4xl font-bold text-[#0F3826] dark:text-[#FEF3C7] leading-loose"
                    >
                      {todayQuran.arabic}
                    </p>
                    <p className="text-sm font-extrabold text-[#14532D] dark:text-emerald-200">
                      {todayQuran.transliteration}
                    </p>
                    <p className="text-xs font-semibold text-[var(--text-secondary)]">
                      “{todayQuran.meaning}”
                    </p>
                    <div className="pt-1 flex justify-center">
                      <button
                        type="button"
                        onClick={() => {
                          if (!quranSpokenAloud) {
                            setQuranSpokenAloud(true);
                            setStarsEarnedThisSession((s) => s + 3);
                            playGentleCelebrationChime('star');
                            void triggerQuizCorrectHaptic();
                          }
                        }}
                        className={`min-h-[42px] px-4 rounded-full text-xs font-extrabold inline-flex items-center gap-1.5 border transition active:scale-95 ${
                          quranSpokenAloud
                            ? 'bg-[#22C55E] border-[#16A34A] text-emerald-950'
                            : 'bg-white dark:bg-[#102B20] border-[#DFB958] text-[#14532D] dark:text-[#FDE68A]'
                        }`}
                      >
                        {quranSpokenAloud ? (
                          <>
                            <CheckCircle2 className="w-4 h-4 shrink-0" />
                            <span>MashaAllah! Said Aloud (+3 ★)</span>
                          </>
                        ) : (
                          <>
                            <Mic className="w-4 h-4 text-amber-600 dark:text-amber-300 shrink-0" />
                            <span>Bol Kar Seekho: Tap After Repeating Aloud (+3 ★)</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Interactive Word Check */}
                  <div className="space-y-2.5 pt-1">
                    <p className="text-sm font-extrabold text-[var(--text-primary)] text-center">
                      {todayQuran.wordHint}
                    </p>
                    <div dir="rtl" className="grid grid-cols-3 gap-2.5">
                      {quranWordChoices.map((word) => {
                        const isPicked = quranPickedWord === word;
                        const isRight = word === todayQuran.targetWord;
                        return (
                          <button
                            key={word}
                            type="button"
                            onClick={() => handlePickQuranWord(word)}
                            className={`min-h-[60px] rounded-2xl border-2 font-arabic text-2xl font-bold transition active:scale-95 ${
                              isPicked && isRight
                                ? 'bg-emerald-100 dark:bg-emerald-900/60 border-[#22C55E] text-[#0F3826] dark:text-emerald-100'
                                : isPicked && !isRight
                                ? 'bg-rose-50 dark:bg-rose-950/50 border-rose-400 text-rose-800 dark:text-rose-200'
                                : 'bg-[var(--bg-elevated)] border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[#14532D]'
                            }`}
                          >
                            {word}
                          </button>
                        );
                      })}
                    </div>

                    {quranSolved && (
                      <div className="rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-300 dark:border-emerald-700/50 p-3.5 flex items-center justify-between gap-3">
                        <p className="text-xs font-extrabold text-[#14532D] dark:text-emerald-200">
                          MashaAllah! +5 Stars earned! Ready for Step 2?
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            audioManager.stopAll();
                            void triggerSelectionHaptic();
                            setStage(1);
                          }}
                          className="min-h-[44px] px-4 rounded-xl bg-[#14532D] text-white text-xs font-extrabold inline-flex items-center gap-1.5 shrink-0 active:scale-95 transition"
                        >
                          <span>Next: Dua</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* STEP 2: DAILY SUNNAH DUA */}
              {stage === 1 && (
                <div className="rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-5 space-y-4 shadow-xs">
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-2xl bg-amber-100 dark:bg-amber-500/20 text-amber-800 dark:text-amber-300 flex items-center justify-center shrink-0">
                      <Heart className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-amber-700 dark:text-amber-300">
                        Step 2 · 2 min · Sunnah Dua
                      </p>
                      <h2 className="text-base font-extrabold text-[var(--text-primary)]">
                        {todayDua.title}
                      </h2>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-amber-50/75 dark:bg-amber-950/35 border border-amber-200/80 dark:border-amber-600/35 p-5 text-center space-y-2.5">
                    <p
                      dir="rtl"
                      className="font-arabic text-3xl sm:text-4xl font-bold text-[#14532D] dark:text-[#FEF3C7] leading-loose"
                    >
                      {todayDua.arabic}
                    </p>
                    <p className="text-sm font-extrabold text-[var(--text-primary)]">
                      {todayDua.transliteration}
                    </p>
                    <p className="text-xs font-semibold text-[var(--text-secondary)]">
                      “{todayDua.meaning}”
                    </p>
                    <div className="pt-1 flex justify-center">
                      <button
                        type="button"
                        onClick={() => {
                          if (!duaSpokenAloud) {
                            setDuaSpokenAloud(true);
                            setStarsEarnedThisSession((s) => s + 3);
                            playGentleCelebrationChime('star');
                            void triggerQuizCorrectHaptic();
                          }
                        }}
                        className={`min-h-[42px] px-4 rounded-full text-xs font-extrabold inline-flex items-center gap-1.5 border transition active:scale-95 ${
                          duaSpokenAloud
                            ? 'bg-[#22C55E] border-[#16A34A] text-emerald-950'
                            : 'bg-white dark:bg-[#102B20] border-[#DFB958] text-[#14532D] dark:text-[#FDE68A]'
                        }`}
                      >
                        {duaSpokenAloud ? (
                          <>
                            <CheckCircle2 className="w-4 h-4 shrink-0" />
                            <span>Shabash! Dua Repeated Aloud (+3 ★)</span>
                          </>
                        ) : (
                          <>
                            <Mic className="w-4 h-4 text-amber-600 dark:text-amber-300 shrink-0" />
                            <span>Say This Dua Aloud 1× (+3 ★)</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    <p className="text-sm font-extrabold text-[var(--text-primary)]">
                      When do we recite this Sunnah Dua?
                    </p>
                    {duaChoices.map((choice, idx) => {
                      const picked = duaPickedIdx === idx;
                      return (
                        <button
                          key={choice.text}
                          type="button"
                          onClick={() => handlePickDuaSituation(idx, choice.isCorrect)}
                          className={`w-full min-h-[54px] px-4 py-3 rounded-2xl border-2 text-left text-sm font-bold transition active:scale-[0.99] flex items-center justify-between gap-2 ${
                            picked && choice.isCorrect
                              ? 'bg-emerald-50 dark:bg-emerald-950/50 border-[#22C55E] text-[#14532D] dark:text-emerald-100'
                              : picked && !choice.isCorrect
                              ? 'bg-rose-50 dark:bg-rose-950/50 border-rose-400 text-rose-800 dark:text-rose-200'
                              : 'bg-[var(--bg-elevated)] border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[#14532D]'
                          }`}
                        >
                          <span>{choice.text}</span>
                          {picked && choice.isCorrect && (
                            <Check className="w-5 h-5 text-[#22C55E] shrink-0" />
                          )}
                        </button>
                      );
                    })}

                    {duaSolved && (
                      <div className="rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-300 dark:border-emerald-700/50 p-3.5 flex items-center justify-between gap-3">
                        <p className="text-xs font-extrabold text-[#14532D] dark:text-emerald-200">
                          Super! +5 Stars earned! Let’s play the 3-question Mini Quiz!
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            void triggerSelectionHaptic();
                            setStage(2);
                          }}
                          className="min-h-[44px] px-4 rounded-xl bg-[#14532D] text-white text-xs font-extrabold inline-flex items-center gap-1.5 shrink-0 active:scale-95 transition"
                        >
                          <span>Next: Quiz</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* STEP 3: 3-QUESTION MINI DEEN QUIZ */}
              {stage === 2 && (
                <div className="rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-5 space-y-4 shadow-xs">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <div className="w-10 h-10 rounded-2xl bg-emerald-100 dark:bg-emerald-900/50 text-[#14532D] dark:text-amber-300 flex items-center justify-center shrink-0">
                        <Sparkles className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-amber-700 dark:text-amber-300 tabular-nums">
                          Step 3 · 3 min · Question {quizIndex + 1} of {todayQuizzes.length}
                        </p>
                        <h2 className="text-base font-extrabold text-[var(--text-primary)]">
                          Mini Islamic Quiz
                        </h2>
                      </div>
                    </div>
                    <span className="text-xs font-extrabold text-[#14532D] dark:text-emerald-300 tabular-nums">
                      Score {quizCorrectCount}/{todayQuizzes.length}
                    </span>
                  </div>

                  <div className="rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-4">
                    <p className="text-base font-extrabold text-[var(--text-primary)] leading-snug">
                      {todayQuizzes[quizIndex].prompt}
                    </p>
                  </div>

                  <div className="space-y-2.5">
                    {todayQuizzes[quizIndex].options.map((opt, idx) => {
                      const isCorrect = idx === todayQuizzes[quizIndex].correctIndex;
                      const isPicked = quizPicked === idx;
                      const reveal = quizPicked !== null;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => handlePickQuizOption(idx)}
                          className={`w-full min-h-[54px] px-4 py-3 rounded-2xl border-2 text-left text-sm font-bold transition active:scale-[0.99] flex items-center justify-between gap-2 ${
                            reveal && isCorrect
                              ? 'bg-emerald-50 dark:bg-emerald-950/50 border-[#22C55E] text-[#14532D] dark:text-emerald-100'
                              : isPicked && !isCorrect
                              ? 'bg-rose-50 dark:bg-rose-950/50 border-rose-400 text-rose-800 dark:text-rose-200'
                              : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[#14532D]'
                          }`}
                        >
                          <span>{opt}</span>
                          {reveal && isCorrect && (
                            <CheckCircle2 className="w-5 h-5 text-[#22C55E] shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {quizPicked !== null && (
                    <div className="rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-300 dark:border-emerald-700/50 p-3.5 flex flex-wrap items-center justify-between gap-3">
                      <p className="text-xs font-bold text-[#14532D] dark:text-emerald-200 flex-1">
                        {todayQuizzes[quizIndex].encouragement}
                      </p>
                      <button
                        type="button"
                        onClick={handleAdvanceQuiz}
                        className="min-h-[44px] px-4 rounded-xl bg-[#14532D] text-white text-xs font-extrabold inline-flex items-center gap-1.5 shrink-0 active:scale-95 transition"
                      >
                        <span>
                          {quizIndex < todayQuizzes.length - 1 ? 'Next Question' : 'Final Step: Good Deed'}
                        </span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* STEP 4: SUNNAH GOOD DEED PROMISE */}
              {stage === 3 && (
                <div className="rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-5 space-y-4 shadow-xs">
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-2xl bg-amber-100 dark:bg-amber-500/20 text-amber-800 dark:text-amber-300 flex items-center justify-center shrink-0">
                      <Star className="w-5 h-5 fill-current" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-amber-700 dark:text-amber-300">
                        Step 4 · 2 min · Akhlaq in Action
                      </p>
                      <h2 className="text-base font-extrabold text-[var(--text-primary)]">
                        Choose Today’s Sunnah Good Deed
                      </h2>
                    </div>
                  </div>

                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    Pick one real-world good deed you will do right after this session. Mom or Dad
                    can confirm it in Parent Hub for bonus stars!
                  </p>

                  <div className="space-y-2.5">
                    {GOOD_DEED_PROMISES.map((deed) => {
                      const active = selectedDeed === deed;
                      return (
                        <button
                          key={deed}
                          type="button"
                          onClick={() => {
                            void triggerSelectionHaptic();
                            setSelectedDeed(deed);
                          }}
                          className={`w-full min-h-[54px] px-4 py-3 rounded-2xl border-2 text-left text-sm font-bold transition flex items-center justify-between gap-2 ${
                            active
                              ? 'bg-emerald-50 dark:bg-emerald-950/50 border-[#14532D] dark:border-[#F5B935] text-[#14532D] dark:text-emerald-100'
                              : 'bg-[var(--bg-elevated)] border-[var(--border-subtle)] text-[var(--text-primary)]'
                          }`}
                        >
                          <span>{deed}</span>
                          {active && <CheckCircle2 className="w-5 h-5 text-[#22C55E] shrink-0" />}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={handleFinishGoodDeed}
                    className="w-full min-h-[52px] rounded-2xl bg-gradient-to-r from-[#14532D] to-[#16A34A] text-white font-extrabold text-sm shadow-md active:scale-[0.99] transition"
                  >
                    I Promise to Do This! Finish Quest ★
                  </button>
                </div>
              )}

              {/* STAGE 4: CELEBRATION & REWARD GOAL PROGRESS */}
              {stage === 4 && (
                <motion.div
                  initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.9, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={
                    prefersReducedMotion
                      ? { duration: 0.16 }
                      : { type: 'spring', stiffness: 320, damping: 20 }
                  }
                  className="rounded-3xl bg-gradient-to-br from-[#072B1B] via-[#114A2B] to-[#0A311E] text-white border border-[#DFB958]/60 p-6 text-center space-y-5 shadow-lg"
                >
                  <motion.button
                    type="button"
                    aria-label="Replay Stars Shower Celebration"
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.9 }}
                    animate={
                      prefersReducedMotion
                        ? undefined
                        : { scale: [1, 1.08, 1], rotate: [0, -6, 6, 0] }
                    }
                    transition={{ duration: 1.2, ease: 'easeInOut' }}
                    onClick={() => {
                      playGentleCelebrationChime('lesson_complete');
                      void triggerAdventureMilestoneHaptic();
                      fireGuidedShower('grand');
                    }}
                    className="w-16 h-16 rounded-full bg-gradient-to-b from-[#FDE073] to-[#E5A31E] text-[#112A1E] mx-auto flex items-center justify-center shadow-md ring-4 ring-[#FDE073]/25 cursor-pointer"
                  >
                    <Star className="w-9 h-9 fill-current" />
                  </motion.button>

                  <div className="space-y-1">
                    <p className="text-xs font-extrabold text-[#FDE68A] tabular-nums">
                      10-Minute Daily Quest Finished in {formatElapsed(elapsedSeconds)}
                    </p>
                    <h2 className="text-2xl font-extrabold">MashaAllah, {child.name}!</h2>
                    <p className="text-sm text-emerald-100/90">
                      You earned +{starsEarnedThisSession || 25} Stars today! Total: {child.stars} ★
                    </p>
                  </div>

                  {nextReward && (
                    <div className="rounded-2xl bg-white/10 border border-[#DFB958]/40 p-4 text-left space-y-2">
                      <div className="flex items-center justify-between gap-2 text-xs font-extrabold">
                        <span className="inline-flex items-center gap-1.5 text-[#FDE68A]">
                          <Gift className="w-4 h-4" />
                          <span>Family Reward: {nextReward.reward.title}</span>
                        </span>
                        <span className="tabular-nums text-white">
                          {Math.min(child.stars, nextReward.reward.starCost)}/{nextReward.reward.starCost} ★
                        </span>
                      </div>
                      <div className="h-2.5 rounded-full bg-black/35 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#22C55E] to-[#F5B935]"
                          style={{ width: `${nextReward.progressPct}%` }}
                        />
                      </div>
                      <p className="text-xs text-emerald-100/90">
                        {nextReward.isReadyToClaim
                          ? 'Goal reached! Tap Claim on Kids Home to ask Mom or Dad!'
                          : `Only ${nextReward.starsRemaining} more stars to unlock ${nextReward.reward.title}!`}
                      </p>
                    </div>
                  )}

                  <div className="space-y-2.5">
                    {onOpenStories && (
                      <button
                        type="button"
                        onClick={() => {
                          audioManager.stopAll();
                          onClose();
                          onOpenStories();
                        }}
                        className="w-full min-h-[52px] rounded-2xl bg-[#16A34A] text-white font-extrabold text-sm inline-flex items-center justify-center gap-2 shadow-md active:scale-95 transition"
                      >
                        <BookOpen className="w-4 h-4 text-[#FDE68A]" />
                        <span>Tonight&apos;s Islamic Hero Story Unlocked! Read Now</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        audioManager.stopAll();
                        onClose();
                      }}
                      className="w-full min-h-[52px] rounded-2xl bg-gradient-to-b from-[#FDE073] via-[#F5B935] to-[#E5A31E] text-[#112A1E] font-extrabold text-sm shadow-md active:scale-95 transition"
                    >
                      Back to Kids Home
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        playGentleCelebrationChime('star');
                        void triggerLightHaptic();
                        fireGuidedShower('grand');
                      }}
                      className="w-full min-h-[44px] rounded-2xl bg-white/10 border border-[#DFB958]/40 text-[#FDE68A] font-bold text-xs inline-flex items-center justify-center gap-1.5 active:scale-95 transition"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>Shower Stars Again</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          </main>

          <QuestStarsShowerCelebration
            visible={showerState.visible}
            burstId={showerState.burstId}
            intensity={showerState.intensity}
            overlayOnly
            autoDismissMs={showerState.intensity === 'grand' ? 3600 : 2200}
            onDismiss={() => setShowerState((prev) => ({ ...prev, visible: false }))}
          />
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};
