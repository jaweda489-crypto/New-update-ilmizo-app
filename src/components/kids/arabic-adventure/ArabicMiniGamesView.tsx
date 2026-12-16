import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Gamepad2,
  Headphones,
  Link2,
  RotateCcw,
  Sparkles,
  Star,
  Trophy,
  Volume2,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ARABIC_ADVENTURE_WORDS,
  getLocalizedWordMeaning,
  type ArabicAdventureWord,
} from '../../../data/arabicWordAdventureData';
import type { LanguageCode } from '../../../types/ilmizo';
import {
  recordMiniGameCompletion,
  recordWordRecallResult,
} from '../../../services/arabicWordAdventureStore';
import { playStudioArabicPhraseWithoutRobotTts } from '../../../services/realHumanArabicAudioService';
import { fetchOrGetCachedQaidaSyllable } from '../../../services/studioAudioAndTajweedService';
import { playGentleCelebrationChime } from '../../../services/celebrationEffects';
import { triggerLightHaptic, triggerSuccessHaptic } from '../../../services/hapticsService';
import { playStickerUnlockFanfare, playTactileObjectSound } from './tactileObjectSound';
import { MiniPedestalObject } from './ThreeDObjectCard';

export type MiniGameKind = 'find_word' | 'match_words' | 'listen_find';

interface ArabicMiniGamesViewProps {
  childId: string;
  childAge: number;
  language: LanguageCode;
  isAudioMuted: boolean;
  initialGame?: MiniGameKind;
  poolWords?: ArabicAdventureWord[];
  onBack: () => void;
  onGameStarsEarned: (stars: number, message: string) => void;
}

function buildGameSelection(
  source: ArabicAdventureWord[],
  seed: number,
  count: number
): ArabicAdventureWord[] {
  const pool = source.length >= 6 ? source : ARABIC_ADVENTURE_WORDS;
  const picks: ArabicAdventureWord[] = [];
  for (let i = 0; i < pool.length && picks.length < count; i++) {
    const idx = (seed * 5 + i * 7) % pool.length;
    const item = pool[idx];
    if (!picks.some((p) => p.id === item.id)) {
      picks.push(item);
    }
  }
  return picks;
}

export const ArabicMiniGamesView: React.FC<ArabicMiniGamesViewProps> = ({
  childId,
  childAge,
  language,
  isAudioMuted,
  initialGame = 'find_word',
  poolWords,
  onBack,
  onGameStarsEarned,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [activeGame, setActiveGame] = useState<MiniGameKind>(initialGame);
  const [sessionSeed, setSessionSeed] = useState(() => Math.floor(Date.now() / 1000) % 97);
  const [roundIdx, setRoundIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [gentleMsg, setGentleMsg] = useState<string | null>(null);
  const [audioNotice, setAudioNotice] = useState<string | null>(null);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [roundSolved, setRoundSolved] = useState(false);
  const [wrongChoiceId, setWrongChoiceId] = useState<string | null>(null);
  const [sessionFinished, setSessionFinished] = useState(false);
  const [starsEarnedThisRun, setStarsEarnedThisRun] = useState(0);

  // Match game state (tap Arabic word -> tap matching 3D pedestal)
  const [selectedWordId, setSelectedWordId] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [wrongMatchPicId, setWrongMatchPicId] = useState<string | null>(null);

  const effectivePool = useMemo(
    () => (poolWords && poolWords.length >= 6 ? poolWords : ARABIC_ADVENTURE_WORDS),
    [poolWords]
  );

  const totalRounds = activeGame === 'match_words' ? 3 : 5;

  const roundTargets = useMemo(
    () => buildGameSelection(effectivePool, sessionSeed, totalRounds * 3),
    [effectivePool, sessionSeed, totalRounds]
  );

  const currentTarget = roundTargets[roundIdx] || ARABIC_ADVENTURE_WORDS[0];

  const currentChoices = useMemo(() => {
    const distractors = effectivePool
      .filter((w) => w.id !== currentTarget.id)
      .slice(0, 12);
    const d1 =
      distractors[(roundIdx * 3 + sessionSeed) % distractors.length] ||
      ARABIC_ADVENTURE_WORDS[1];
    const d2 =
      distractors[(roundIdx * 3 + sessionSeed + 4) % distractors.length] ||
      ARABIC_ADVENTURE_WORDS[2];
    const list = [currentTarget, d1, d2];
    const rot = (roundIdx + sessionSeed) % 3;
    return [...list.slice(rot), ...list.slice(0, rot)];
  }, [currentTarget, effectivePool, roundIdx, sessionSeed]);

  const matchTriplet = useMemo(() => {
    const start = roundIdx * 3;
    const slice = roundTargets.slice(start, start + 3);
    return slice.length === 3 ? slice : ARABIC_ADVENTURE_WORDS.slice(0, 3);
  }, [roundTargets, roundIdx]);

  const matchShuffledPictures = useMemo(() => {
    const rot = (roundIdx + 1) % 3;
    return [...matchTriplet.slice(rot), ...matchTriplet.slice(0, rot)];
  }, [matchTriplet, roundIdx]);

  const playWordAudio = useCallback(
    async (word: ArabicAdventureWord, speed: 'normal' | 'slow' = 'normal') => {
      if (isAudioMuted) {
        setAudioNotice('Sound is muted in Kids Mode.');
        return;
      }
      setAudioNotice(null);
      setIsAudioPlaying(true);
      const res = await playStudioArabicPhraseWithoutRobotTts({
        trackId: `arabic-game-${word.id}-${speed}`,
        arabicText: word.arabic,
        rate: speed === 'slow' ? 0.72 : 1.0,
        label: word.meanings.en,
        onStatus: (m) => setAudioNotice(m),
      });
      window.setTimeout(() => setIsAudioPlaying(false), speed === 'slow' ? 1300 : 950);
      if (!res.ok) {
        setAudioNotice(
          res.error || 'Connect once online to cache Arabic pronunciation audio offline.'
        );
      }
    },
    [isAudioMuted]
  );

  const resetGame = (nextGame: MiniGameKind) => {
    void triggerLightHaptic();
    setActiveGame(nextGame);
    setSessionSeed((s) => s + 13);
    setRoundIdx(0);
    setScore(0);
    setGentleMsg(null);
    setAudioNotice(null);
    setRoundSolved(false);
    setWrongChoiceId(null);
    setWrongMatchPicId(null);
    setSessionFinished(false);
    setStarsEarnedThisRun(0);
    setSelectedWordId(null);
    setMatchedIds([]);
  };

  useEffect(() => {
    if (!sessionFinished && (activeGame === 'find_word' || activeGame === 'listen_find')) {
      setGentleMsg(null);
      setRoundSolved(false);
      setWrongChoiceId(null);
      void fetchOrGetCachedQaidaSyllable({
        arabicText: currentTarget.arabic,
        label: currentTarget.meanings.en,
      });
    } else if (!sessionFinished && activeGame === 'match_words') {
      setWrongMatchPicId(null);
      matchTriplet.forEach((w) => {
        void fetchOrGetCachedQaidaSyllable({
          arabicText: w.arabic,
          label: w.meanings.en,
        });
      });
    }
  }, [activeGame, roundIdx, sessionFinished, currentTarget, matchTriplet]);

  const finishGameSession = (finalCorrect: number) => {
    const res = recordMiniGameCompletion({
      childId,
      gameType: activeGame,
      correctCount: finalCorrect,
      totalCount: totalRounds,
      childAge,
    });
    setSessionFinished(true);
    setStarsEarnedThisRun(res.awardableStars);
    playStickerUnlockFanfare(isAudioMuted);
    void triggerSuccessHaptic();
    if (res.awardableStars > 0) {
      onGameStarsEarned(
        res.awardableStars,
        `Great game! You earned +${res.awardableStars} ★!`
      );
    }
  };

  const handleChoicePick = (picked: ArabicAdventureWord) => {
    if (roundSolved) return;
    playTactileObjectSound(picked.objectKind, isAudioMuted);

    if (picked.id === currentTarget.id) {
      void triggerSuccessHaptic();
      playGentleCelebrationChime('star');
      recordWordRecallResult({
        childId,
        wordId: currentTarget.id,
        passed: true,
        childAge,
      });
      const nextScore = score + 1;
      setScore(nextScore);
      setWrongChoiceId(null);
      setRoundSolved(true);
      setGentleMsg(
        `Mashallah! ${currentTarget.arabic} means ${getLocalizedWordMeaning(currentTarget, language)}!`
      );

      window.setTimeout(() => {
        if (roundIdx + 1 < totalRounds) {
          setRoundIdx((r) => r + 1);
        } else {
          finishGameSession(nextScore);
        }
      }, 1000);
    } else {
      void triggerLightHaptic();
      setWrongChoiceId(picked.id);
      setGentleMsg('Let’s listen again! Tap the matching 3D toy.');
      void playWordAudio(currentTarget, 'slow');
      window.setTimeout(() => setWrongChoiceId(null), 550);
    }
  };

  const handleMatchPictureTap = (pictureWord: ArabicAdventureWord) => {
    if (!selectedWordId) {
      playTactileObjectSound(pictureWord.objectKind, isAudioMuted);
      setGentleMsg('First tap an Arabic word on the left, then tap its 3D toy!');
      return;
    }
    if (matchedIds.includes(pictureWord.id)) return;

    playTactileObjectSound(pictureWord.objectKind, isAudioMuted);

    if (selectedWordId === pictureWord.id) {
      void triggerSuccessHaptic();
      playGentleCelebrationChime('star');
      const nextMatched = [...matchedIds, pictureWord.id];
      setMatchedIds(nextMatched);
      setSelectedWordId(null);
      setWrongMatchPicId(null);
      recordWordRecallResult({
        childId,
        wordId: pictureWord.id,
        passed: true,
        childAge,
      });
      setGentleMsg(
        `Awesome match! ${pictureWord.arabic} = ${getLocalizedWordMeaning(pictureWord, language)}`
      );

      if (nextMatched.length === matchTriplet.length) {
        const nextScore = score + 1;
        setScore(nextScore);
        window.setTimeout(() => {
          if (roundIdx + 1 < totalRounds) {
            setRoundIdx((r) => r + 1);
            setMatchedIds([]);
            setSelectedWordId(null);
            setGentleMsg(null);
          } else {
            finishGameSession(nextScore);
          }
        }, 950);
      }
    } else {
      void triggerLightHaptic();
      setWrongMatchPicId(pictureWord.id);
      setGentleMsg('Try one more time! Listen to the Arabic word and match its 3D toy.');
      const targetWord = matchTriplet.find((w) => w.id === selectedWordId);
      if (targetWord) {
        void playWordAudio(targetWord, 'slow');
      }
      window.setTimeout(() => setWrongMatchPicId(null), 550);
    }
  };

  const nextAlternativeGame: MiniGameKind =
    activeGame === 'find_word'
      ? 'match_words'
      : activeGame === 'match_words'
      ? 'listen_find'
      : 'find_word';

  return (
    <div className="min-h-full pb-24 px-4 pt-3 max-w-2xl mx-auto space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onBack}
          className="min-h-[44px] px-3.5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-primary)] text-xs font-bold inline-flex items-center gap-1.5 shadow-xs active:scale-95 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>

        <div className="text-center">
          <h1 className="text-base font-black text-[var(--text-primary)]">
            Arabic Mini-Games
          </h1>
          <p className="text-xs font-semibold text-[var(--text-secondary)]">
            3D toybox play & earn stars
          </p>
        </div>

        <span className="min-h-[40px] px-3 rounded-2xl bg-amber-50 dark:bg-amber-950/50 border border-amber-300 dark:border-amber-700/60 text-amber-800 dark:text-amber-200 text-xs font-extrabold inline-flex items-center gap-1 tabular-nums">
          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
          <span>
            {score}/{totalRounds}
          </span>
        </span>
      </div>

      {/* 3 Mini-Game Mode Selector */}
      <div className="grid grid-cols-3 gap-2">
        {[
          { id: 'find_word' as const, label: 'Find Word', icon: Gamepad2 },
          { id: 'match_words' as const, label: 'Match Pairs', icon: Link2 },
          { id: 'listen_find' as const, label: 'Listen & Find', icon: Headphones },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = activeGame === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => resetGame(tab.id)}
              className={`min-h-[52px] px-2 py-2 rounded-2xl border text-xs font-extrabold flex flex-col items-center justify-center gap-1 transition active:scale-95 ${
                active
                  ? 'bg-[#14532D] text-amber-200 border-[#DFB958]/70 shadow-sm'
                  : 'bg-[var(--bg-surface)] text-[var(--text-primary)] border-[var(--border-subtle)]'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Round Progress Bar */}
      {!sessionFinished && (
        <div className="h-2 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#14532D] via-[#22C55E] to-[#F59E0B] transition-all duration-300"
            style={{
              width: `${Math.round(((roundIdx + (roundSolved ? 1 : 0.2)) / totalRounds) * 100)}%`,
            }}
          />
        </div>
      )}

      {sessionFinished ? (
        /* 3D PEDESTAL VICTORY STAGE */
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.35 }}
          className="rounded-[28px] bg-gradient-to-b from-[#FAF8F2] via-[#FEF8E5] to-[#F5E7C3] dark:from-[#0C261B] dark:via-[#113524] dark:to-[#0A2016] border-2 border-[#DFB958] p-6 text-center space-y-4 shadow-[0_16px_38px_rgba(14,52,32,0.16)]"
        >
          <div className="inline-flex items-center justify-center gap-2 text-[#14532D] dark:text-amber-200 font-black text-base">
            <Trophy className="w-5 h-5 text-amber-500" />
            <span>Mashallah! Game Complete!</span>
          </div>

          <div className="py-1 flex justify-center">
            <MiniPedestalObject
              word={currentTarget}
              size="md"
              state="correct"
              showSparkles
            />
          </div>

          <div className="space-y-1">
            <p className="text-sm font-bold text-[var(--text-primary)] tabular-nums">
              You completed {score} of {totalRounds} rounds!
            </p>
            {starsEarnedThisRun > 0 && (
              <p className="text-sm font-extrabold text-amber-700 dark:text-amber-300 inline-flex items-center gap-1.5 pt-0.5">
                <Sparkles className="w-4 h-4" />
                <span>+{starsEarnedThisRun} Stars added to your Ilmizo profile!</span>
              </p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => resetGame(activeGame)}
              className="min-h-[50px] rounded-2xl bg-[#14532D] text-white font-extrabold text-xs flex items-center justify-center gap-1.5 shadow-sm active:scale-95 transition"
            >
              <RotateCcw className="w-4 h-4 text-amber-300" />
              <span>Play Again</span>
            </button>
            <button
              type="button"
              onClick={() => resetGame(nextAlternativeGame)}
              className="min-h-[50px] rounded-2xl bg-[var(--bg-surface)] border border-[#E6DBC3] dark:border-emerald-700/60 text-[var(--text-primary)] font-extrabold text-xs flex items-center justify-center gap-1.5 active:scale-95 transition"
            >
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>Next Game</span>
            </button>
          </div>
        </motion.div>
      ) : activeGame === 'match_words' ? (
        /* GAME 2: MATCH ARABIC WORDS (Tap Arabic Word -> Tap Sculpted 3D Mini-Pedestal) */
        <div className="rounded-[28px] bg-gradient-to-b from-[#FAF8F2] via-[#F7F1E2] to-[#EFE5CC] dark:from-[#0C261B] dark:via-[#0E2E21] dark:to-[#081D14] border border-[#E6DBC3] dark:border-emerald-700/55 p-4 sm:p-5 space-y-4 shadow-[0_14px_34px_rgba(14,52,32,0.10)]">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-extrabold text-[#14532D] dark:text-emerald-200">
              Round {roundIdx + 1} of {totalRounds} · Tap a word, then its 3D toy
            </p>
            <span className="text-xs font-bold text-[#3C5B49] dark:text-amber-200 tabular-nums">
              {matchedIds.length}/3 matched
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {/* Arabic Words Column */}
            <div className="space-y-3">
              {matchTriplet.map((word) => {
                const isMatched = matchedIds.includes(word.id);
                const isSelected = selectedWordId === word.id;
                return (
                  <motion.button
                    key={word.id}
                    type="button"
                    disabled={isMatched}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                    onClick={() => {
                      void triggerLightHaptic();
                      setSelectedWordId(word.id);
                      void playWordAudio(word, 'normal');
                    }}
                    className={`w-full min-h-[104px] px-3 rounded-2xl border-2 flex flex-col items-center justify-center gap-1.5 transition ${
                      isMatched
                        ? 'border-emerald-400 bg-emerald-50/85 dark:bg-emerald-950/60 opacity-80'
                        : isSelected
                        ? 'border-[#DFB958] bg-gradient-to-b from-[#14532D] to-[#0D3B22] text-white shadow-md'
                        : 'border-[#E6DBC3] dark:border-emerald-700/55 bg-white/95 dark:bg-[#102E20] hover:border-[#DFB958] shadow-xs'
                    }`}
                  >
                    <span
                      dir="rtl"
                      lang="ar"
                      className={`font-arabic text-3xl font-bold leading-[1.35] ${
                        isSelected
                          ? 'text-amber-200'
                          : 'text-[#14532D] dark:text-amber-200'
                      }`}
                    >
                      {word.arabic}
                    </span>
                    <span
                      className={`text-xs font-bold inline-flex items-center gap-1 ${
                        isSelected
                          ? 'text-emerald-100'
                          : 'text-[var(--text-secondary)]'
                      }`}
                    >
                      {isMatched ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-300" />
                          <span>Matched</span>
                        </>
                      ) : (
                        <>
                          <Volume2 className="w-3.5 h-3.5" />
                          <span>{word.transliteration}</span>
                        </>
                      )}
                    </span>
                  </motion.button>
                );
              })}
            </div>

            {/* 3D Pedestal Objects Column */}
            <div className="space-y-3">
              {matchShuffledPictures.map((word) => {
                const isMatched = matchedIds.includes(word.id);
                const isWrongPic = wrongMatchPicId === word.id;
                return (
                  <motion.button
                    key={word.id}
                    type="button"
                    disabled={isMatched}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                    onClick={() => handleMatchPictureTap(word)}
                    className={`w-full min-h-[104px] px-2.5 py-2 rounded-2xl border-2 flex items-center gap-2.5 transition ${
                      isMatched
                        ? 'border-emerald-400 bg-emerald-50/85 dark:bg-emerald-950/60'
                        : isWrongPic
                        ? 'border-amber-400 bg-amber-50/80 dark:bg-amber-950/40'
                        : 'border-[#E6DBC3] dark:border-emerald-700/55 bg-white/90 dark:bg-[#102E20] hover:border-[#DFB958] shadow-xs'
                    }`}
                  >
                    <MiniPedestalObject
                      word={word}
                      size="xs"
                      state={isMatched ? 'correct' : isWrongPic ? 'wrong' : 'idle'}
                      showSparkles={isMatched}
                    />
                    <div className="min-w-0 flex-1 text-left">
                      <span className="text-xs font-extrabold text-[var(--text-primary)] leading-tight block truncate">
                        {getLocalizedWordMeaning(word, language)}
                      </span>
                      {isMatched && (
                        <span className="text-xs font-bold text-emerald-700 dark:text-emerald-300 inline-flex items-center gap-1 mt-0.5">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Great!</span>
                        </span>
                      )}
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {gentleMsg && (
            <div className="rounded-2xl bg-white/90 dark:bg-emerald-950/70 border border-[#DFB958]/70 px-3.5 py-2.5 text-xs font-bold text-[#14532D] dark:text-amber-200 text-center flex items-center justify-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-500 shrink-0" />
              <span>{gentleMsg}</span>
            </div>
          )}
          {audioNotice && (
            <p className="text-xs font-semibold text-amber-800 dark:text-amber-300 text-center">
              {audioNotice}
            </p>
          )}
        </div>
      ) : (
        /* GAME 1 (Find the Arabic Word) & GAME 3 (Listen & Find) WITH 3D MINI-PEDESTAL GRID */
        <div className="rounded-[28px] bg-gradient-to-b from-[#FAF8F2] via-[#F7F1E2] to-[#EFE5CC] dark:from-[#0C261B] dark:via-[#0E2E21] dark:to-[#081D14] border border-[#E6DBC3] dark:border-emerald-700/55 p-4 sm:p-5 space-y-4 shadow-[0_14px_34px_rgba(14,52,32,0.10)] text-center">
          <div className="flex items-center justify-between text-xs font-bold text-[#3C5B49] dark:text-emerald-200/85">
            <span>
              {activeGame === 'find_word' ? 'Find the Arabic Word' : 'Listen & Find'}
            </span>
            <span className="tabular-nums">
              Round {roundIdx + 1} of {totalRounds}
            </span>
          </div>

          {/* Sculpted Emerald-Gold Arch Prompt Stage */}
          <div className="relative overflow-hidden rounded-[24px] bg-gradient-to-b from-[#0C3522] to-[#14532D] border border-[#DFB958]/60 p-5 text-white space-y-3 shadow-md">
            <svg
              viewBox="0 0 360 150"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="absolute inset-0 w-full h-full pointer-events-none opacity-35"
            >
              <path
                d="M32 150 L32 68 Q32 18 180 8 Q328 18 328 68 L328 150"
                fill="none"
                stroke="#DFB958"
                strokeWidth="1.5"
              />
            </svg>

            <div className="relative z-10 space-y-2.5">
              {activeGame === 'find_word' ? (
                <p
                  dir="rtl"
                  lang="ar"
                  className="font-arabic text-5xl font-bold text-amber-200 leading-[1.45]"
                >
                  {currentTarget.arabic}
                </p>
              ) : (
                <div className="space-y-1">
                  <p className="text-xs font-bold uppercase tracking-wider text-amber-200">
                    Listening Challenge
                  </p>
                  <p className="text-base font-extrabold text-white">
                    Tap Listen & pick the matching 3D toy!
                  </p>
                </div>
              )}

              {/* Subtle Audio Wave Bars */}
              <div className="h-4 flex items-center justify-center gap-1" aria-hidden="true">
                {[0.4, 0.9, 0.7, 1, 0.6].map((h, i) => (
                  <motion.span
                    key={i}
                    animate={
                      isAudioPlaying && !prefersReducedMotion
                        ? { scaleY: [0.3, h, 0.3] }
                        : { scaleY: 0.3 }
                    }
                    transition={{
                      duration: 0.45,
                      repeat: isAudioPlaying ? Infinity : 0,
                      delay: i * 0.06,
                    }}
                    className="w-1 h-4 rounded-full bg-amber-300/90 origin-center"
                  />
                ))}
              </div>

              <div className="flex items-center justify-center gap-2.5">
                <button
                  type="button"
                  onClick={() => void playWordAudio(currentTarget, 'normal')}
                  className="min-h-[48px] px-5 rounded-2xl bg-amber-400 text-[#0F3D23] font-extrabold text-xs inline-flex items-center gap-1.5 shadow-sm active:scale-95 transition"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>Listen</span>
                </button>
                <button
                  type="button"
                  onClick={() => void playWordAudio(currentTarget, 'slow')}
                  className="min-h-[48px] px-4 rounded-2xl bg-white/15 hover:bg-white/25 text-white font-bold text-xs inline-flex items-center gap-1.5 active:scale-95 transition"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Slow</span>
                </button>
              </div>
            </div>
          </div>

          {/* 3 Sculpted 3D Mini-Pedestal Choice Cards */}
          <div className="grid grid-cols-3 gap-2.5 pt-1">
            {currentChoices.map((choice, idx) => {
              const isSolvedRight = roundSolved && choice.id === currentTarget.id;
              const isWrong = wrongChoiceId === choice.id;
              return (
                <motion.button
                  key={`${roundIdx}_${choice.id}`}
                  type="button"
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, delay: idx * 0.05 }}
                  onClick={() => handleChoicePick(choice)}
                  className={`min-h-[128px] rounded-[22px] px-1.5 py-2.5 border-2 flex flex-col items-center justify-end gap-1.5 transition active:scale-95 ${
                    isSolvedRight
                      ? 'border-emerald-500 bg-emerald-50/90 dark:bg-emerald-950/65 shadow-md'
                      : isWrong
                      ? 'border-amber-400 bg-amber-50/80 dark:bg-amber-950/45'
                      : 'border-[#E6DBC3] dark:border-emerald-700/60 bg-white/85 dark:bg-[#102E20] hover:border-[#DFB958] shadow-xs'
                  }`}
                >
                  <MiniPedestalObject
                    word={choice}
                    size="xs"
                    state={isSolvedRight ? 'correct' : isWrong ? 'wrong' : 'idle'}
                    showSparkles={isSolvedRight}
                  />
                  <span className="text-xs font-extrabold text-[var(--text-primary)] truncate w-full text-center">
                    {getLocalizedWordMeaning(choice, language)}
                  </span>
                </motion.button>
              );
            })}
          </div>

          {gentleMsg && (
            <div
              className={`rounded-2xl px-3.5 py-2.5 text-xs font-bold flex items-center justify-center gap-1.5 ${
                roundSolved
                  ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-200 border border-emerald-300 dark:border-emerald-700'
                  : 'bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200 border border-amber-300 dark:border-amber-700'
              }`}
            >
              {roundSolved ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-300 shrink-0" />
              ) : (
                <Volume2 className="w-4 h-4 text-amber-600 dark:text-amber-300 shrink-0" />
              )}
              <span>{gentleMsg}</span>
            </div>
          )}
          {audioNotice && (
            <p className="text-xs font-semibold text-amber-800 dark:text-amber-300">
              {audioNotice}
            </p>
          )}
        </div>
      )}
    </div>
  );
};
