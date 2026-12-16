import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Clock,
  Heart,
  PenTool,
  Play,
  RefreshCw,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ARABIC_ADVENTURE_WORDS,
  getLocalizedWordMeaning,
  type ArabicAdventureWord,
} from '../../../data/arabicWordAdventureData';
import { ARABIC_LETTER_JOIN_FORMS } from '../../../data/nooraniQaidaCourse';
import type { LanguageCode } from '../../../types/ilmizo';
import {
  getLocalDateKey,
  isWordDueForReview,
  loadArabicAdventureState,
  toggleFavoriteWord,
} from '../../../services/arabicWordAdventureStore';
import { playStudioArabicPhraseWithoutRobotTts } from '../../../services/realHumanArabicAudioService';
import { triggerLightHaptic } from '../../../services/hapticsService';
import { QaidaLetterTracingCanvas } from '../QaidaLetterTracingCanvas';
import { playTactileObjectSound } from './tactileObjectSound';
import { MiniPedestalObject, ThreeDObjectCard } from './ThreeDObjectCard';

type ReviewFilter = 'due' | 'learned' | 'favorites' | 'practice';

interface ArabicWordReviewViewProps {
  childId: string;
  childAge: number;
  language: LanguageCode;
  isAudioMuted: boolean;
  onBack: () => void;
  onLaunchReviewSession: (words: ArabicAdventureWord[], title: string) => void;
}

export const ArabicWordReviewView: React.FC<ArabicWordReviewViewProps> = ({
  childId,
  childAge,
  language,
  isAudioMuted,
  onBack,
  onLaunchReviewSession,
}) => {
  const [filter, setFilter] = useState<ReviewFilter>('due');
  const [refreshNonce, setRefreshNonce] = useState(0);
  const [audioNotice, setAudioNotice] = useState<string | null>(null);
  const [playingWordId, setPlayingWordId] = useState<string | null>(null);
  const [bouncedWordMap, setBouncedWordMap] = useState<Record<string, number>>({});

  const todayKey = getLocalDateKey();

  const state = useMemo(
    () => loadArabicAdventureState(childId, childAge),
    [childId, childAge, refreshNonce]
  );

  const categorized = useMemo(() => {
    const due: ArabicAdventureWord[] = [];
    const learned: ArabicAdventureWord[] = [];
    const favorites: ArabicAdventureWord[] = [];
    const practice: ArabicAdventureWord[] = [];

    for (const word of ARABIC_ADVENTURE_WORDS) {
      const rec = state.wordsById[word.id];
      if (!rec) continue;
      if (rec.mastered) learned.push(word);
      if (rec.favorite) favorites.push(word);
      if (isWordDueForReview(rec, todayKey)) due.push(word);
      if (rec.struggleCount > 0 && (!rec.mastered || rec.intervalStage === 0)) {
        practice.push(word);
      }
    }
    return { due, learned, favorites, practice };
  }, [state, todayKey]);

  const activeWords = categorized[filter];
  const spotlightWord = activeWords[0] || null;

  const handleListen = async (word: ArabicAdventureWord) => {
    playTactileObjectSound(word.objectKind, isAudioMuted);
    setBouncedWordMap((prev) => ({ ...prev, [word.id]: (prev[word.id] || 0) + 1 }));

    if (isAudioMuted) {
      setAudioNotice('Sound is muted in Kids Mode.');
      return;
    }
    setAudioNotice(null);
    setPlayingWordId(word.id);
    const res = await playStudioArabicPhraseWithoutRobotTts({
      trackId: `arabic-review-${word.id}`,
      arabicText: word.arabic,
      rate: state.settings.preferSlowAudio ? 0.72 : 1.0,
      label: word.meanings.en,
      onStatus: (m) => setAudioNotice(m),
    });
    window.setTimeout(() => {
      setPlayingWordId((curr) => (curr === word.id ? null : curr));
    }, 1050);
    if (!res.ok) {
      setAudioNotice(
        res.error || 'Connect once online to cache audio offline for this word.'
      );
    }
  };

  return (
    <div className="min-h-full pb-24 px-4 pt-3 max-w-2xl mx-auto space-y-4">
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
            My Arabic Words
          </h1>
          <p className="text-xs font-semibold text-[var(--text-secondary)] tabular-nums">
            {categorized.learned.length}/100 mastered · {categorized.due.length} due today
          </p>
        </div>

        <div className="w-16" />
      </div>

      {/* Filter Tabs */}
      <div className="grid grid-cols-4 gap-1.5 bg-[var(--bg-surface)] p-1.5 rounded-2xl border border-[#E6DBC3] dark:border-emerald-700/55">
        {[
          { id: 'due' as const, label: 'Due', count: categorized.due.length },
          { id: 'learned' as const, label: 'Learned', count: categorized.learned.length },
          { id: 'favorites' as const, label: 'Saved', count: categorized.favorites.length },
          { id: 'practice' as const, label: 'Practice', count: categorized.practice.length },
        ].map((tab) => {
          const active = filter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                void triggerLightHaptic();
                setFilter(tab.id);
              }}
              className={`min-h-[46px] rounded-xl text-xs font-extrabold flex flex-col items-center justify-center transition ${
                active
                  ? 'bg-[#14532D] text-amber-200 shadow-xs'
                  : 'text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)]'
              }`}
            >
              <span>{tab.label}</span>
              <span className="text-xs tabular-nums opacity-85">{tab.count}</span>
            </button>
          );
        })}
      </div>

      {/* Compact 3D Pedestal Spotlight for Top Word in Current Filter */}
      {spotlightWord && (
        <div className="space-y-3">
          <ThreeDObjectCard
            word={spotlightWord}
            localizedMeaning={getLocalizedWordMeaning(spotlightWord, language)}
            variant="compact"
            isAudioMuted={isAudioMuted}
            isPlayingAudio={playingWordId === spotlightWord.id}
            promptLabel={`${spotlightWord.arabic} · ${getLocalizedWordMeaning(spotlightWord, language)} — Tap to bounce & hear`}
            onTapObject={() => void handleListen(spotlightWord)}
            onListenClick={() => void handleListen(spotlightWord)}
          />

          <button
            type="button"
            onClick={() =>
              onLaunchReviewSession(
                activeWords.slice(0, 5),
                filter === 'due'
                  ? 'Due Words Review'
                  : filter === 'favorites'
                  ? 'Favorite Words Practice'
                  : filter === 'practice'
                  ? 'Extra Practice Session'
                  : 'My Learned Words Review'
              )
            }
            className="w-full min-h-[52px] rounded-2xl bg-gradient-to-r from-[#14532D] to-[#1D6B3C] text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-md active:scale-[0.98] transition"
          >
            <Play className="w-4 h-4 text-amber-300 fill-amber-300" />
            <span>
              Review {Math.min(5, activeWords.length)} Word
              {activeWords.length === 1 ? '' : 's'} Together
            </span>
          </button>
        </div>
      )}

      {audioNotice && (
        <p className="text-xs font-semibold text-amber-800 dark:text-amber-200 bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 rounded-xl px-3.5 py-2">
          {audioNotice}
        </p>
      )}

      {/* Word Cards with Mini 3D Marble Pedestals */}
      {activeWords.length === 0 ? (
        <div className="rounded-[26px] bg-gradient-to-b from-[#FAF8F2] to-[#F3EAD6] dark:from-[#0C261B] dark:to-[#0A2016] border border-[#E6DBC3] dark:border-emerald-700/55 p-6 text-center space-y-2">
          <BookOpen className="w-8 h-8 mx-auto text-emerald-700/75 dark:text-amber-300/80" />
          <p className="text-sm font-extrabold text-[var(--text-primary)]">
            {filter === 'due'
              ? 'No words due for review right now!'
              : filter === 'learned'
              ? 'Complete a word lesson & play step to fill My Words.'
              : filter === 'favorites'
              ? 'Tap the heart on any Arabic word to save your favorites here.'
              : 'No tricky words right now — keep exploring!'}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {activeWords.map((word) => {
            const rec = state.wordsById[word.id];
            const isDue = isWordDueForReview(rec, todayKey);
            const isSpeaking = playingWordId === word.id;
            return (
              <div
                key={word.id}
                className="rounded-[24px] bg-gradient-to-r from-[#FAF8F2] via-[var(--bg-surface)] to-[var(--bg-surface)] dark:from-[#0E2B1E] dark:via-[#102E20] dark:to-[#102E20] border border-[#E6DBC3] dark:border-emerald-700/55 p-3 flex items-center gap-3 shadow-xs"
              >
                <button
                  type="button"
                  onClick={() => void handleListen(word)}
                  aria-label={`Bounce and hear ${word.meanings.en}`}
                  className="shrink-0 focus:outline-none active:scale-95 transition"
                >
                  <MiniPedestalObject
                    word={word}
                    size="xs"
                    bounceNonce={bouncedWordMap[word.id] || 0}
                    isSpeaking={isSpeaking}
                  />
                </button>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span
                      dir="rtl"
                      lang="ar"
                      className="font-arabic text-2xl font-bold text-[#14532D] dark:text-amber-200 leading-[1.35]"
                    >
                      {word.arabic}
                    </span>
                    <span className="text-xs font-bold text-[var(--text-secondary)] truncate">
                      {word.transliteration}
                    </span>
                  </div>
                  <p className="text-sm font-extrabold text-[var(--text-primary)] truncate">
                    {getLocalizedWordMeaning(word, language)}
                  </p>
                  <p className="text-xs font-semibold text-[var(--text-secondary)] flex items-center gap-1 mt-0.5">
                    {isDue ? (
                      <>
                        <Clock className="w-3.5 h-3.5 text-amber-600" />
                        <span>Ready for review today</span>
                      </>
                    ) : rec?.nextReviewDateKey ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Next review: {rec.nextReviewDateKey}</span>
                      </>
                    ) : (
                      <span>Tap Practice to master</span>
                    )}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => void handleListen(word)}
                    aria-label={`Listen to ${word.meanings.en}`}
                    className="min-h-[44px] min-w-[44px] rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-[#14532D] dark:text-emerald-200 border border-emerald-200 dark:border-emerald-800 flex items-center justify-center active:scale-95 transition"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      void triggerLightHaptic();
                      toggleFavoriteWord(childId, word.id, childAge);
                      setRefreshNonce((n) => n + 1);
                    }}
                    aria-label="Toggle favorite"
                    className={`min-h-[44px] min-w-[44px] rounded-xl border flex items-center justify-center active:scale-95 transition ${
                      rec?.favorite
                        ? 'bg-rose-50 dark:bg-rose-950/50 border-rose-300 dark:border-rose-700 text-rose-600 dark:text-rose-300'
                        : 'bg-[var(--bg-elevated)] border-[var(--border-subtle)] text-[var(--text-secondary)]'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${rec?.favorite ? 'fill-current' : ''}`} />
                  </button>
                  <button
                    type="button"
                    onClick={() => onLaunchReviewSession([word], `Practice: ${word.meanings.en}`)}
                    aria-label={`Practice ${word.meanings.en} again`}
                    className="min-h-[44px] min-w-[44px] rounded-xl bg-[#14532D] text-amber-200 flex items-center justify-center active:scale-95 transition"
                  >
                    <RefreshCw className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

interface ArabicLetterTracingStudioViewProps {
  childId: string;
  initialLetterIdx?: number;
  highlightWord?: ArabicAdventureWord | null;
  onBack: () => void;
  onLetterTraced?: (letterName: string, coveragePercent: number) => void;
  onTriggerToast?: (msg: string) => void;
}

export const ArabicLetterTracingStudioView: React.FC<
  ArabicLetterTracingStudioViewProps
> = ({
  childId,
  initialLetterIdx = 0,
  highlightWord,
  onBack,
  onLetterTraced,
  onTriggerToast,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [selectedFormIdx, setSelectedFormIdx] = useState(
    Math.max(0, Math.min(27, initialLetterIdx))
  );
  const [speakingWordId, setSpeakingWordId] = useState<string | null>(null);
  const [bouncedWordMap, setBouncedWordMap] = useState<Record<string, number>>({});

  const formInfo =
    ARABIC_LETTER_JOIN_FORMS[selectedFormIdx] || ARABIC_LETTER_JOIN_FORMS[0];

  const matchingWords = useMemo(
    () =>
      ARABIC_ADVENTURE_WORDS.filter(
        (w) => w.startingLetterIdx === selectedFormIdx
      ).slice(0, 4),
    [selectedFormIdx]
  );

  const companionWord =
    highlightWord && highlightWord.startingLetterIdx === selectedFormIdx
      ? highlightWord
      : matchingWords[0] || highlightWord || null;

  const handleTapTracingWord = async (word: ArabicAdventureWord) => {
    void triggerLightHaptic();
    playTactileObjectSound(word.objectKind, false);
    setBouncedWordMap((prev) => ({ ...prev, [word.id]: (prev[word.id] || 0) + 1 }));
    setSpeakingWordId(word.id);
    await playStudioArabicPhraseWithoutRobotTts({
      trackId: `arabic-trace-word-${word.id}`,
      arabicText: word.arabic,
      rate: 0.9,
      label: word.meanings.en,
    });
    window.setTimeout(() => {
      setSpeakingWordId((curr) => (curr === word.id ? null : curr));
    }, 1050);
  };

  return (
    <div className="min-h-full pb-24 px-4 pt-3 max-w-2xl mx-auto space-y-4">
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
          <h1 className="text-base font-black text-[var(--text-primary)] inline-flex items-center gap-1.5">
            <PenTool className="w-4 h-4 text-[#14532D] dark:text-amber-300" />
            <span>Arabic Letter Tracing</span>
          </h1>
          <p className="text-xs font-semibold text-[var(--text-secondary)]">
            Trace right-to-left & explore 3D words
          </p>
        </div>

        <div className="w-16" />
      </div>

      {/* 3D Pedestal Word Companion Card */}
      {companionWord && (
        <button
          type="button"
          onClick={() => void handleTapTracingWord(companionWord)}
          className="w-full rounded-[24px] bg-gradient-to-r from-[#FAF8F2] via-[#F7F1E2] to-[#EFE5CC] dark:from-[#0C261B] dark:via-[#0E2E21] dark:to-[#081D14] border border-[#DFB958]/70 p-3.5 flex items-center justify-between gap-3 text-left shadow-xs active:scale-[0.99] transition"
        >
          <div className="flex items-center gap-3 min-w-0">
            <MiniPedestalObject
              word={companionWord}
              size="xs"
              bounceNonce={bouncedWordMap[companionWord.id] || 0}
              isSpeaking={speakingWordId === companionWord.id}
            />
            <div className="min-w-0">
              <p className="text-xs font-bold text-emerald-800 dark:text-amber-300 inline-flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                <span>Letter {formInfo.name} Companion</span>
              </p>
              <p className="text-sm font-extrabold text-[var(--text-primary)] truncate">
                {companionWord.meanings.en} ({companionWord.transliteration})
              </p>
              <p className="text-xs font-semibold text-[#3C5B49] dark:text-emerald-200/80 inline-flex items-center gap-1 mt-0.5">
                <Volume2 className="w-3.5 h-3.5" />
                <span>Tap to bounce & hear Arabic</span>
              </p>
            </div>
          </div>
          <span
            dir="rtl"
            lang="ar"
            className="font-arabic text-3xl font-bold text-[#14532D] dark:text-amber-200 shrink-0"
          >
            {companionWord.arabic}
          </span>
        </button>
      )}

      {/* Existing Offline Qaida Tracing Canvas */}
      <QaidaLetterTracingCanvas
        childId={childId}
        initialLetterIdx={selectedFormIdx}
        onLetterTraced={onLetterTraced}
        onTriggerToast={onTriggerToast}
      />

      {/* Verified Arabic Letter Connecting Forms + Interactive 3D Pedestal Word Cards */}
      <div className="rounded-[26px] bg-gradient-to-b from-[#FAF8F2] to-[#F4ECD9] dark:from-[#0C261B] dark:to-[#091F15] border border-[#E6DBC3] dark:border-emerald-700/55 p-4 space-y-3.5 shadow-xs">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2 className="text-sm font-black text-[var(--text-primary)]">
              Letter Shapes · {formInfo.name} ({formInfo.letter})
            </h2>
            <p className="text-xs font-semibold text-[var(--text-secondary)]">
              {formInfo.connectsLeft
                ? 'Connects smoothly on both right and left sides.'
                : 'Right-only letter: connects to the right, never connects to the next letter on the left!'}
            </p>
          </div>
        </div>

        {/* Quick Letter Picker Strip */}
        <div className="flex gap-1.5 overflow-x-auto pb-1" data-no-swipe="true">
          {ARABIC_LETTER_JOIN_FORMS.map((item, idx) => (
            <button
              key={item.letter}
              type="button"
              onClick={() => {
                void triggerLightHaptic();
                setSelectedFormIdx(idx);
              }}
              className={`min-h-[44px] min-w-[44px] rounded-xl font-arabic text-xl font-bold shrink-0 border transition active:scale-95 ${
                idx === selectedFormIdx
                  ? 'bg-[#14532D] text-amber-200 border-[#DFB958]'
                  : 'bg-white/90 dark:bg-[#102E20] text-[var(--text-primary)] border-[#E6DBC3] dark:border-emerald-700/55'
              }`}
            >
              {item.letter}
            </button>
          ))}
        </div>

        {/* Tactile Spring Letter Joining Slots */}
        <div className="grid grid-cols-4 gap-2 text-center">
          {[
            { label: 'Isolated', glyph: formInfo.isolated },
            { label: 'Beginning', glyph: formInfo.initial },
            { label: 'Middle', glyph: formInfo.medial },
            { label: 'End', glyph: formInfo.final },
          ].map((slot) => (
            <motion.div
              key={`${formInfo.letter}_${slot.label}`}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
              className="rounded-2xl bg-white/90 dark:bg-[#102E20] border border-[#E6DBC3] dark:border-emerald-700/60 py-2.5 px-1.5 shadow-2xs"
            >
              <p
                dir="rtl"
                lang="ar"
                className="font-arabic text-3xl font-bold text-[#14532D] dark:text-amber-200 leading-[1.35]"
              >
                {slot.glyph}
              </p>
              <p className="text-xs font-bold text-[var(--text-secondary)] mt-0.5">
                {slot.label}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Interactive 3D Pedestal Word Cards Starting With This Letter */}
        {matchingWords.length > 0 && (
          <div className="pt-1 space-y-2">
            <p className="text-xs font-bold text-[#3C5B49] dark:text-emerald-200/85">
              Tap a 3D toy starting with {formInfo.name}:
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {matchingWords.map((w) => (
                <button
                  key={w.id}
                  type="button"
                  onClick={() => void handleTapTracingWord(w)}
                  className="min-h-[126px] rounded-2xl bg-white/90 dark:bg-[#102E20] border border-[#E6DBC3] dark:border-emerald-700/60 hover:border-[#DFB958] px-2 py-2.5 flex flex-col items-center justify-end gap-1 shadow-xs active:scale-95 transition"
                >
                  <MiniPedestalObject
                    word={w}
                    size="xs"
                    bounceNonce={bouncedWordMap[w.id] || 0}
                    isSpeaking={speakingWordId === w.id}
                  />
                  <span
                    dir="rtl"
                    lang="ar"
                    className="font-arabic text-lg font-bold text-[#14532D] dark:text-amber-200 leading-tight"
                  >
                    {w.arabic}
                  </span>
                  <span className="text-xs font-bold text-[var(--text-secondary)] truncate w-full text-center">
                    {w.meanings.en}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
