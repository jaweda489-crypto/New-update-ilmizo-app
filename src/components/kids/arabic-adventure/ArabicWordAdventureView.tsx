import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Gamepad2,
  PenTool,
  Play,
  Settings,
  Sparkles,
  Star,
  Volume2,
  X,
} from 'lucide-react';
import {
  ARABIC_LEARNING_WORLDS,
  getLocalizedWordMeaning,
  getWordsForWorld,
  getWorldConfig,
  type ArabicAdventureWord,
  type ArabicWorldId,
} from '../../../data/arabicWordAdventureData';
import {
  WORLD_FEATURED_3D_OBJECT,
  getArabicWorldImageUrl,
} from './arabicAdventureMedia';
import type { ChildProfile, LanguageCode } from '../../../types/ilmizo';
import {
  buildDailyArabicSession,
  computeArabicAdventureStats,
  loadArabicAdventureState,
  updateArabicAdventureSettings,
} from '../../../services/arabicWordAdventureStore';
import { triggerLightHaptic, triggerSelectionHaptic } from '../../../services/hapticsService';
import { FlagshipHeaderBackdrop } from '../../adult/FlagshipScreenHeader';
import { CharacterAvatar } from '../../pwa/PWAComponents';
import { ArabicWordLessonView } from './ArabicWordLessonView';
import { ArabicMiniGamesView, type MiniGameKind } from './ArabicMiniGamesView';
import {
  ArabicLetterTracingStudioView,
  ArabicWordReviewView,
} from './ArabicWordReviewAndTracingView';
import { ArabicStickerAlbumView } from './ArabicStickerAlbumView';
import { WordObjectArtwork, WordObjectThumbnail } from './WordObjectViewer';

type SubScreen =
  | 'home'
  | 'world_detail'
  | 'lesson'
  | 'games'
  | 'stickers'
  | 'review'
  | 'tracing';

interface ArabicWordAdventureViewProps {
  child: ChildProfile;
  language: LanguageCode;
  isAudioMuted: boolean;
  initialSubScreen?: 'home' | 'stickers';
  onBackToKidsHome: () => void;
  onAwardStars: (params: {
    stars: number;
    activityTitle: string;
    wordId?: string;
    celebrate?: boolean;
  }) => void;
  onTriggerToast: (msg: string) => void;
}

/** Winding horizontal offset classes for Duolingo-style stepping-stone trail */
const WINDING_OFFSETS = [
  'translate-x-0',
  '-translate-x-10 sm:-translate-x-14',
  '-translate-x-4 sm:-translate-x-6',
  'translate-x-10 sm:translate-x-14',
  'translate-x-4 sm:translate-x-6',
  '-translate-x-10 sm:-translate-x-14',
  '-translate-x-2 sm:-translate-x-4',
  'translate-x-10 sm:translate-x-14',
  'translate-x-2 sm:translate-x-4',
  'translate-x-0',
];

export const ArabicWordAdventureView: React.FC<ArabicWordAdventureViewProps> = ({
  child,
  language,
  isAudioMuted,
  initialSubScreen = 'home',
  onBackToKidsHome,
  onAwardStars,
  onTriggerToast,
}) => {
  const [subScreen, setSubScreen] = useState<SubScreen>(initialSubScreen);
  const [selectedWorldId, setSelectedWorldId] = useState<ArabicWorldId>('my_first_words');
  const [lessonQueue, setLessonQueue] = useState<ArabicAdventureWord[]>([]);
  const [lessonInitialIdx, setLessonInitialIdx] = useState(0);
  const [lessonTitle, setLessonTitle] = useState('Today’s Adventure');
  const [activeGameKind, setActiveGameKind] = useState<MiniGameKind>('find_word');
  const [gamePoolWords, setGamePoolWords] = useState<ArabicAdventureWord[] | undefined>(
    undefined
  );
  const [tracingLetterIdx, setTracingLetterIdx] = useState(0);
  const [tracingWord, setTracingWord] = useState<ArabicAdventureWord | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [refreshNonce, setRefreshNonce] = useState(0);

  useEffect(() => {
    if (initialSubScreen === 'stickers') {
      setSubScreen('stickers');
    }
  }, [initialSubScreen]);

  const stats = useMemo(
    () => computeArabicAdventureStats(child.id, child.age),
    [child.id, child.age, refreshNonce]
  );

  const dailySession = useMemo(
    () => buildDailyArabicSession(child.id, child.age),
    [child.id, child.age, refreshNonce]
  );

  const adventureState = useMemo(
    () => loadArabicAdventureState(child.id, child.age),
    [child.id, child.age, refreshNonce]
  );

  const refreshProgress = () => setRefreshNonce((n) => n + 1);

  const launchLesson = (
    words: ArabicAdventureWord[],
    title: string,
    startIndex = 0
  ) => {
    if (words.length === 0) return;
    void triggerSelectionHaptic();
    setLessonQueue(words);
    setLessonInitialIdx(startIndex);
    setLessonTitle(title);
    setSubScreen('lesson');
  };

  const launchGames = (kind: MiniGameKind, pool?: ArabicAdventureWord[]) => {
    void triggerSelectionHaptic();
    setActiveGameKind(kind);
    setGamePoolWords(pool);
    setSubScreen('games');
  };

  const launchWorldLesson = (worldId: ArabicWorldId) => {
    const world = getWorldConfig(worldId);
    const words = getWordsForWorld(worldId);
    const firstUnmastered = Math.max(
      0,
      words.findIndex((w) => !adventureState.wordsById[w.id]?.mastered)
    );
    launchLesson(words, world.title, firstUnmastered);
  };

  // ==================== SUB-SCREENS ====================
  if (subScreen === 'lesson') {
    return (
      <ArabicWordLessonView
        childId={child.id}
        childAge={child.age}
        language={language}
        isAudioMuted={isAudioMuted}
        wordsQueue={lessonQueue}
        initialIndex={lessonInitialIdx}
        sessionTitle={lessonTitle}
        onExit={() => {
          refreshProgress();
          setSubScreen('home');
        }}
        onOpenLetterTracing={(idx, word) => {
          setTracingLetterIdx(idx);
          setTracingWord(word);
          setSubScreen('tracing');
        }}
        onWordMasteredReward={({
          word,
          starsEarned,
          newlyMastered,
          dailyGoalJustCompleted,
        }) => {
          refreshProgress();
          if (starsEarned > 0) {
            onAwardStars({
              stars: starsEarned,
              activityTitle: dailyGoalJustCompleted
                ? `Daily Arabic Adventure Complete (+${word.meanings.en})`
                : `Arabic Word Learned: ${word.meanings.en}`,
              wordId: word.id,
              celebrate: dailyGoalJustCompleted || newlyMastered,
            });
          }
        }}
        onSessionComplete={(count) => {
          refreshProgress();
          onTriggerToast(
            count > 0
              ? `Mashallah! ${count} new 3D sticker${count === 1 ? '' : 's'} collected in your Arabic Album!`
              : 'Session finished! Keep exploring Arabic words.'
          );
          setSubScreen('home');
        }}
      />
    );
  }

  if (subScreen === 'games') {
    return (
      <ArabicMiniGamesView
        childId={child.id}
        childAge={child.age}
        language={language}
        isAudioMuted={isAudioMuted}
        initialGame={activeGameKind}
        poolWords={gamePoolWords}
        onBack={() => {
          refreshProgress();
          setSubScreen('home');
        }}
        onGameStarsEarned={(stars, msg) => {
          refreshProgress();
          onAwardStars({
            stars,
            activityTitle: 'Arabic Word Adventure Mini-Game',
            celebrate: true,
          });
          onTriggerToast(msg);
        }}
      />
    );
  }

  if (subScreen === 'stickers') {
    return (
      <ArabicStickerAlbumView
        childId={child.id}
        childAge={child.age}
        language={language}
        isAudioMuted={isAudioMuted}
        onBack={() => {
          refreshProgress();
          setSubScreen('home');
        }}
        onStartLessonForWorld={(worldId) => launchWorldLesson(worldId)}
      />
    );
  }

  if (subScreen === 'review') {
    return (
      <ArabicWordReviewView
        childId={child.id}
        childAge={child.age}
        language={language}
        isAudioMuted={isAudioMuted}
        onBack={() => {
          refreshProgress();
          setSubScreen('home');
        }}
        onLaunchReviewSession={(words, title) => launchLesson(words, title, 0)}
      />
    );
  }

  if (subScreen === 'tracing') {
    return (
      <ArabicLetterTracingStudioView
        childId={child.id}
        initialLetterIdx={tracingLetterIdx}
        highlightWord={tracingWord}
        onBack={() => {
          setTracingWord(null);
          setSubScreen('home');
        }}
        onLetterTraced={(letterName) => {
          onTriggerToast(`Mashallah! Great tracing of letter ${letterName}!`);
        }}
        onTriggerToast={onTriggerToast}
      />
    );
  }

  // ==================== WORLD DETAIL SCREEN ====================
  if (subScreen === 'world_detail') {
    const world = getWorldConfig(selectedWorldId);
    const words = getWordsForWorld(selectedWorldId);
    const wp = stats.worldProgress[selectedWorldId];
    const firstUnmasteredIdx = Math.max(
      0,
      words.findIndex((w) => !adventureState.wordsById[w.id]?.mastered)
    );

    return (
      <div className="min-h-full pb-24 max-w-3xl mx-auto">
        <header className="relative overflow-hidden rounded-b-[28px] bg-[#0B3923] text-white shadow-md">
          <img
            src={getArabicWorldImageUrl(world.imageKey)}
            alt={world.title}
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#082A1A] via-[#0B3923]/75 to-[#0B3923]/55" />

          <div className="relative z-10 px-4 pt-3 pb-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setSubScreen('home')}
                className="min-h-[44px] px-3.5 rounded-2xl bg-white/15 hover:bg-white/25 text-white text-xs font-semibold inline-flex items-center gap-1.5 backdrop-blur-xs active:scale-95 transition whitespace-nowrap"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Adventure Path</span>
              </button>

              <p className="text-xs font-semibold text-amber-200 tabular-nums">
                {wp.mastered} / {wp.total} Learned
              </p>
            </div>

            <div className="flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p
                  dir="rtl"
                  lang="ar"
                  className="font-arabic text-2xl font-bold text-amber-200 leading-snug"
                >
                  {world.arabicTitle}
                </p>
                <h1 className="text-xl font-bold tracking-tight text-white">
                  {world.title}
                </h1>
                <p className="text-xs text-emerald-100/90 mt-0.5">{world.subtitle}</p>
              </div>
              <div className="w-16 h-16 rounded-2xl bg-[#FAF8F2] p-1.5 shadow-md shrink-0">
                <WordObjectArtwork
                  kind={WORLD_FEATURED_3D_OBJECT[world.id]}
                  alt={world.title}
                  size="sm"
                  className="w-full h-full"
                />
              </div>
            </div>

            <div className="flex items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => launchLesson(words, world.title, firstUnmasteredIdx)}
                className="flex-1 min-h-[48px] rounded-2xl bg-gradient-to-b from-[#FDE047] to-[#F5B921] text-[#0F3D23] font-bold text-sm shadow-sm flex items-center justify-center gap-2 active:scale-[0.98] transition whitespace-nowrap"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>{wp.mastered > 0 ? 'Continue World' : 'Start World'}</span>
              </button>

              <button
                type="button"
                onClick={() => launchGames('find_word', words)}
                className="min-h-[48px] px-4 rounded-2xl bg-white/15 hover:bg-white/25 text-white border border-white/25 font-semibold text-xs inline-flex items-center gap-1.5 active:scale-95 transition whitespace-nowrap"
              >
                <Gamepad2 className="w-4 h-4 text-amber-300" />
                <span>Play Quiz</span>
              </button>
            </div>
          </div>
        </header>

        {/* 10 Clean 3D Word Cards */}
        <div className="px-4 pt-5 grid grid-cols-2 sm:grid-cols-3 gap-3">
          {words.map((word, idx) => {
            const rec = adventureState.wordsById[word.id];
            const isMastered = Boolean(rec?.mastered);
            return (
              <button
                key={word.id}
                type="button"
                onClick={() => launchLesson(words, world.title, idx)}
                className={`rounded-[24px] p-3.5 text-center border transition active:scale-[0.98] flex flex-col items-center gap-2 ${
                  isMastered
                    ? 'bg-emerald-50/70 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-700'
                    : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] hover:border-emerald-400'
                }`}
              >
                <div className="relative">
                  <WordObjectThumbnail word={word} size="sm" />
                  {isMastered && (
                    <span
                      aria-label="Mastered"
                      className="absolute -top-1.5 -right-1.5 w-6 h-6 rounded-full bg-[#14532D] text-amber-300 flex items-center justify-center shadow-xs"
                    >
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </span>
                  )}
                </div>
                <p
                  dir="rtl"
                  lang="ar"
                  className="font-arabic text-2xl font-bold text-[#14532D] dark:text-amber-200 leading-snug"
                >
                  {word.arabic}
                </p>
                <p className="text-xs font-bold text-[var(--text-primary)] truncate w-full">
                  {getLocalizedWordMeaning(word, language)}
                </p>
                <p className="text-[11px] font-medium text-[var(--text-secondary)]">
                  {word.transliteration}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // ==================== MAIN DUOLINGO-STYLE ADVENTURE PATH HOME ====================
  const dailyPct = Math.min(
    100,
    Math.round(
      (dailySession.todayCompletedCount / Math.max(1, dailySession.todayTarget)) * 100
    )
  );
  const nextWordPreview = dailySession.queueWords[0];

  // Determine the current active stepping stone on the path (first world not 100% mastered)
  const activeWorldIdx = Math.max(
    0,
    ARABIC_LEARNING_WORLDS.findIndex((w) => {
      const wp = stats.worldProgress[w.id];
      return wp.mastered < wp.total;
    })
  );

  return (
    <div className="min-h-full pb-28 max-w-3xl mx-auto">
      {/* Compact Serene Emerald Header */}
      <header className="relative overflow-hidden rounded-b-[28px] bg-gradient-to-b from-[#072B1B] via-[#0E4028] to-[#0B3520] text-white shadow-md">
        <FlagshipHeaderBackdrop />
        <div className="relative z-10 px-4 pt-3 pb-4 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={onBackToKidsHome}
              aria-label="Back to Kids Home"
              className="min-h-[44px] px-3 rounded-2xl bg-white/12 hover:bg-white/20 border border-white/20 text-white text-xs font-semibold inline-flex items-center gap-1.5 active:scale-95 transition whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Kids</span>
            </button>

            <div className="flex items-center gap-2 min-w-0">
              <div className="w-9 h-9 rounded-full bg-white/15 border border-amber-300/60 overflow-hidden flex items-center justify-center shrink-0">
                <CharacterAvatar character={child.avatar} size="sm" />
              </div>
              <div className="min-w-0">
                <h1 className="text-sm sm:text-base font-bold leading-tight truncate">
                  Arabic Adventure
                </h1>
                <p className="text-xs text-emerald-100/85 tabular-nums truncate">
                  {child.stars} ★
                  <span aria-hidden="true" className="mx-1.5 opacity-60">
                    ·
                  </span>
                  {stats.masteredCount}/{stats.totalWords} Stickers
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                void triggerLightHaptic();
                setSettingsOpen((v) => !v);
              }}
              aria-label="Arabic Learning Settings"
              className="min-h-[44px] min-w-[44px] rounded-2xl bg-white/12 hover:bg-white/20 border border-white/20 text-white flex items-center justify-center active:scale-95 transition shrink-0"
            >
              {settingsOpen ? <X className="w-4 h-4" /> : <Settings className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      <div className="px-4 pt-4 space-y-5">
        {/* Clean 4-Tab Segmented Switcher */}
        <nav
          aria-label="Arabic Adventure Modes"
          className="grid grid-cols-4 gap-1 p-1 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]"
        >
          <button
            type="button"
            onClick={() => setSubScreen('home')}
            className="min-h-[42px] rounded-xl bg-[#14532D] text-amber-200 text-xs font-bold whitespace-nowrap shadow-xs"
          >
            Path
          </button>
          <button
            type="button"
            onClick={() => launchGames('find_word')}
            className="min-h-[42px] rounded-xl text-[var(--text-secondary)] hover:text-[var(--text-primary)] text-xs font-semibold whitespace-nowrap transition"
          >
            Play Games
          </button>
          <button
            type="button"
            onClick={() => {
              void triggerSelectionHaptic();
              setSubScreen('stickers');
            }}
            className="min-h-[42px] rounded-xl text-[var(--text-secondary)] hover:text-[var(--text-primary)] text-xs font-semibold whitespace-nowrap transition"
          >
            Stickers
          </button>
          <button
            type="button"
            onClick={() => {
              void triggerSelectionHaptic();
              setSubScreen('review');
            }}
            className="min-h-[42px] rounded-xl text-[var(--text-secondary)] hover:text-[var(--text-primary)] text-xs font-semibold whitespace-nowrap transition"
          >
            Review
          </button>
        </nav>

        {/* Collapsible Settings Sheet */}
        {settingsOpen && (
          <div className="rounded-[24px] bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-4 space-y-3 shadow-xs">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-[var(--text-primary)]">
                Learning Preferences
              </h2>
              <button
                type="button"
                onClick={() => setSettingsOpen(false)}
                className="text-xs font-semibold text-[var(--text-secondary)]"
              >
                Done
              </button>
            </div>

            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-[var(--text-secondary)]">
                Daily New Words Goal
              </p>
              <div className="grid grid-cols-3 gap-2">
                {[3, 5, 7].map((goal) => (
                  <button
                    key={goal}
                    type="button"
                    onClick={() => {
                      updateArabicAdventureSettings(
                        child.id,
                        { dailyGoalWords: goal },
                        child.age
                      );
                      refreshProgress();
                    }}
                    className={`min-h-[42px] rounded-xl text-xs font-bold border transition ${
                      adventureState.settings.dailyGoalWords === goal
                        ? 'bg-[#14532D] text-amber-200 border-[#14532D]'
                        : 'bg-[var(--bg-elevated)] text-[var(--text-primary)] border-[var(--border-subtle)]'
                    }`}
                  >
                    {goal} Words
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  updateArabicAdventureSettings(
                    child.id,
                    { showTransliteration: !adventureState.settings.showTransliteration },
                    child.age
                  );
                  refreshProgress();
                }}
                className="min-h-[44px] px-3 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-xs font-semibold text-[var(--text-primary)]"
              >
                Pronunciation Guide:{' '}
                {adventureState.settings.showTransliteration ? 'On' : 'Off'}
              </button>
              <button
                type="button"
                onClick={() => {
                  updateArabicAdventureSettings(
                    child.id,
                    { preferSlowAudio: !adventureState.settings.preferSlowAudio },
                    child.age
                  );
                  refreshProgress();
                }}
                className="min-h-[44px] px-3 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-xs font-semibold text-[var(--text-primary)]"
              >
                Default Speed: {adventureState.settings.preferSlowAudio ? 'Slow' : 'Normal'}
              </button>
            </div>
          </div>
        )}

        {/* 1 DOMINANT HERO ACTION CARD — TODAY'S 3-MIN LESSON */}
        <section
          aria-label="Start Today's 3-Minute Arabic Lesson"
          className="rounded-[28px] bg-gradient-to-br from-[#0F462A] via-[#14532D] to-[#0C3520] text-white p-5 sm:p-6 shadow-[0_14px_34px_rgba(12,48,28,0.18)] border border-[#DFB958]/40 space-y-4"
        >
          <div className="flex items-center justify-between gap-4">
            <div className="min-w-0 flex-1 space-y-1.5">
              <p className="text-xs font-semibold text-amber-200">
                Today’s 3-Min Lesson
                <span aria-hidden="true" className="mx-1.5 opacity-60">
                  ·
                </span>
                <span className="tabular-nums">
                  {dailySession.todayCompletedCount}/{dailySession.todayTarget} words
                </span>
              </p>
              <h2 className="text-xl sm:text-2xl font-bold leading-tight text-balance">
                {dailySession.isDailyGoalComplete
                  ? 'Daily Goal Complete!'
                  : nextWordPreview
                  ? `Next Up: ${getLocalizedWordMeaning(nextWordPreview, language)}`
                  : 'Explore New Arabic Words'}
              </h2>
              {nextWordPreview && (
                <p
                  dir="rtl"
                  lang="ar"
                  className="font-arabic text-2xl font-bold text-amber-200 leading-snug"
                >
                  {nextWordPreview.arabic}
                </p>
              )}
            </div>

            {/* Real Pixar 3D Preview Toy */}
            {nextWordPreview && (
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-[24px] bg-[#FAF8F2] p-2 shadow-lg border-2 border-amber-300/70 shrink-0 flex items-center justify-center">
                <WordObjectArtwork
                  kind={nextWordPreview.objectKind}
                  alt={nextWordPreview.meanings.en}
                  size="md"
                  className="w-full h-full"
                />
              </div>
            )}
          </div>

          {/* Clean Progress Bar */}
          <div className="h-2.5 rounded-full bg-white/15 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#FDE047] via-[#F59E0B] to-[#22C55E] transition-all duration-300"
              style={{ width: `${dailyPct}%` }}
            />
          </div>

          <button
            type="button"
            onClick={() => launchLesson(dailySession.queueWords, 'Today’s 3-Min Lesson', 0)}
            className="w-full min-h-[54px] rounded-2xl bg-gradient-to-b from-[#FDE047] to-[#F5B921] hover:brightness-105 text-[#0D3520] font-bold text-base shadow-[0_6px_18px_rgba(245,185,33,0.35)] flex items-center justify-center gap-2 active:scale-[0.98] transition"
          >
            <Play className="w-5 h-5 fill-current" />
            <span>
              {dailySession.todayCompletedCount > 0
                ? 'Continue Today’s Lesson'
                : 'Start Today’s 3-Min Lesson'}
            </span>
          </button>
        </section>

        {/* DUOLINGO-STYLE WINDING STEPPING-STONE ADVENTURE PATH */}
        <section aria-label="Arabic Learning Adventure Path" className="space-y-3 pt-1">
          <div className="flex items-baseline justify-between px-1">
            <div>
              <h2 className="text-lg font-bold text-[var(--text-primary)]">
                Your Adventure Map
              </h2>
              <p className="text-xs text-[var(--text-secondary)]">
                Follow the golden stepping stones across 10 Arabic worlds
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setTracingLetterIdx(0);
                setTracingWord(null);
                setSubScreen('tracing');
              }}
              className="min-h-[40px] px-3 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs font-semibold text-[#14532D] dark:text-amber-300 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              <PenTool className="w-3.5 h-3.5" />
              <span>Trace Letters</span>
            </button>
          </div>

          {/* Winding Trail Container */}
          <div className="relative rounded-[28px] bg-[#FAF6EC] dark:bg-[#0D261C] border border-[#EAE0C8] dark:border-emerald-800/50 px-4 py-7 overflow-hidden">
            {/* Subtle Center Dashed Trail Line */}
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-14 bottom-14 -translate-x-1/2 w-1 border-l-2 border-dashed border-[#DFB958]/60 dark:border-amber-400/30 pointer-events-none"
            />

            <div className="relative z-10 flex flex-col items-center gap-7">
              {ARABIC_LEARNING_WORLDS.map((world, idx) => {
                const wp = stats.worldProgress[world.id];
                const isCompleted = wp.mastered >= wp.total && wp.total > 0;
                const isCurrent = idx === activeWorldIdx;
                const featuredKind = WORLD_FEATURED_3D_OBJECT[world.id];
                const offsetClass = WINDING_OFFSETS[idx % WINDING_OFFSETS.length];

                // SVG ring math
                const r = 46;
                const c = 2 * Math.PI * r;
                const dashOffset = c - (wp.percent / 100) * c;

                return (
                  <div
                    key={world.id}
                    className={`flex flex-col items-center transition-transform ${offsetClass}`}
                  >
                    {isCurrent && (
                      <span className="mb-2 px-3 py-1 rounded-xl bg-[#14532D] text-amber-200 text-[11px] font-bold shadow-xs">
                        Start Here
                      </span>
                    )}

                    <button
                      type="button"
                      onClick={() => {
                        void triggerSelectionHaptic();
                        setSelectedWorldId(world.id);
                        setSubScreen('world_detail');
                      }}
                      className="group flex flex-col items-center gap-2 focus:outline-none"
                    >
                      {/* Stepping Stone Circular 3D Node with SVG Mastery Ring */}
                      <div className="relative w-[104px] h-[104px] flex items-center justify-center">
                        <svg
                          viewBox="0 0 104 104"
                          className="absolute inset-0 w-full h-full -rotate-90"
                          aria-hidden="true"
                        >
                          <circle
                            cx="52"
                            cy="52"
                            r={r}
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="6"
                            className="text-[#E6DBC0] dark:text-emerald-950"
                          />
                          <circle
                            cx="52"
                            cy="52"
                            r={r}
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="6"
                            strokeLinecap="round"
                            strokeDasharray={c}
                            strokeDashoffset={dashOffset}
                            className={
                              isCompleted
                                ? 'text-[#22C55E]'
                                : isCurrent
                                ? 'text-[#F59E0B]'
                                : 'text-[#14532D] dark:text-emerald-400'
                            }
                          />
                        </svg>

                        {/* 3D Object Pedestal Circle */}
                        <div
                          className={`w-[84px] h-[84px] rounded-full bg-[#FAF8F2] flex items-center justify-center p-2 shadow-[0_10px_22px_rgba(15,48,28,0.14)] border-2 transition group-hover:scale-105 group-active:scale-95 ${
                            isCurrent
                              ? 'border-[#F59E0B] ring-4 ring-amber-300/35'
                              : isCompleted
                              ? 'border-[#22C55E]'
                              : 'border-white'
                          }`}
                        >
                          <WordObjectArtwork
                            kind={featuredKind}
                            alt={world.title}
                            size="sm"
                            className="w-full h-full"
                          />
                        </div>

                        {/* Completed Crown Check or Step Index */}
                        <span
                          aria-hidden="true"
                          className={`absolute -bottom-1 -right-1 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shadow-sm border-2 border-white tabular-nums ${
                            isCompleted
                              ? 'bg-[#22C55E] text-white'
                              : isCurrent
                              ? 'bg-[#F59E0B] text-[#0F3D23]'
                              : 'bg-[#14532D] text-amber-200'
                          }`}
                        >
                          {isCompleted ? <Check className="w-3.5 h-3.5 stroke-[3]" /> : idx + 1}
                        </span>
                      </div>

                      {/* Clean Unboxed World Label */}
                      <div className="text-center max-w-[168px]">
                        <p className="text-sm font-bold text-[var(--text-primary)] leading-tight">
                          {world.title}
                        </p>
                        <p className="text-xs font-medium text-[var(--text-secondary)] mt-0.5 tabular-nums">
                          <span dir="rtl" lang="ar" className="font-arabic text-sm text-[#14532D] dark:text-amber-300">
                            {world.arabicTitle}
                          </span>
                          <span aria-hidden="true" className="mx-1.5 opacity-45">
                            ·
                          </span>
                          <span>
                            {wp.mastered}/{wp.total}
                          </span>
                        </p>
                      </div>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Quiet Bottom Sticker Book Callout */}
        <button
          type="button"
          onClick={() => {
            void triggerSelectionHaptic();
            setSubScreen('stickers');
          }}
          className="w-full rounded-[24px] bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-amber-400/70 p-4 flex items-center justify-between gap-3 text-left active:scale-[0.99] transition"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-12 h-12 rounded-2xl bg-[#FAF8F2] border border-[#EAE0C8] p-1 shrink-0 flex items-center justify-center">
              <WordObjectArtwork kind="lantern" alt="Sticker Album" size="xs" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-bold text-[var(--text-primary)]">
                My Arabic Sticker Book & Dream Scene
              </p>
              <p className="text-xs text-[var(--text-secondary)] tabular-nums">
                {stats.masteredCount} unlocked 3D stickers · Tap to hear or decorate
              </p>
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-[#14532D] dark:text-amber-300 shrink-0" />
        </button>
      </div>
    </div>
  );
};
