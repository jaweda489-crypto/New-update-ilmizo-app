import {
  ARABIC_ADVENTURE_WORDS,
  ARABIC_LEARNING_WORLDS,
  type ArabicAdventureWord,
  type ArabicWorldId,
} from '../data/arabicWordAdventureData';

export const SPACED_REPETITION_INTERVAL_DAYS = [0, 1, 3, 7, 14] as const;

export interface ArabicWordProgressRecord {
  wordId: string;
  seenCount: number;
  lastSeenAtIso?: string;
  playCompleted: boolean;
  recallAttempts: number;
  recallSuccesses: number;
  struggleCount: number;
  /** Strictly true ONLY after real recall check passes (never just by viewing) */
  mastered: boolean;
  masteredAtIso?: string;
  intervalStage: number; // 0 -> 0d, 1 -> 1d, 2 -> 3d, 3 -> 7d, 4 -> 14d
  nextReviewDateKey?: string; // Local YYYY-MM-DD
  favorite: boolean;
}

export interface ArabicAdventureSettings {
  dailyGoalWords: number; // 3 | 5 | 6 | 7
  preferSlowAudio: boolean;
  showTransliteration: boolean;
}

export interface PlacedArabicSticker {
  wordId: string;
  /** 10..90 horizontal percentage inside the Dream Scene board */
  xPct: number;
  /** 18..86 vertical percentage inside the Dream Scene board */
  yPct: number;
}

export interface ArabicAdventureState {
  version: 1;
  childId: string;
  wordsById: Record<string, ArabicWordProgressRecord>;
  /** Map of YYYY-MM-DD -> unique wordIds newly mastered or reviewed via recall on that day */
  dailyLearnedByDate: Record<string, string[]>;
  /** Deduplicated star milestone IDs so replays NEVER grant unlimited stars */
  earnedStarMilestoneIds: string[];
  miniGamesCompletedCount: number;
  lastPlayedWorldId?: ArabicWorldId;
  /** Unlocked 3D word stickers arranged by the child on their Dream Masjid Scene */
  placedStickers?: PlacedArabicSticker[];
  settings: ArabicAdventureSettings;
  updatedAtIso: string;
}

export interface ArabicAdventureBadge {
  id: string;
  title: string;
  subtitle: string;
  requiredCount: number;
  currentCount: number;
  unlocked: boolean;
}

export interface ArabicAdventureStats {
  totalWords: number;
  masteredCount: number;
  dueForReviewCount: number;
  favoritesCount: number;
  struggledCount: number;
  todayTarget: number;
  todayCompletedCount: number;
  todayRemainingCount: number;
  isDailyGoalComplete: boolean;
  levelNumber: number;
  levelTitle: string;
  nextLevelWordsNeeded: number;
  worldProgress: Record<
    ArabicWorldId,
    {
      worldId: ArabicWorldId;
      total: number;
      mastered: number;
      dueCount: number;
      percent: number;
    }
  >;
  badges: ArabicAdventureBadge[];
}

export interface DailyArabicSessionPlan {
  dateKey: string;
  todayTarget: number;
  todayCompletedCount: number;
  dueReviewWords: ArabicAdventureWord[];
  newWordsToLearn: ArabicAdventureWord[];
  queueWords: ArabicAdventureWord[];
  isDailyGoalComplete: boolean;
}

const STORAGE_PREFIX = 'ilmizo_arabic_adventure_v1_';

export function getLocalDateKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function addDaysToDateKey(dateKey: string, daysToAdd: number): string {
  const parts = dateKey.split('-').map((n) => parseInt(n, 10));
  const base =
    parts.length === 3 && !parts.some(Number.isNaN)
      ? new Date(parts[0], parts[1] - 1, parts[2])
      : new Date();
  base.setDate(base.getDate() + daysToAdd);
  return getLocalDateKey(base);
}

export function getAgeAdaptiveDefaultGoal(childAge: number): number {
  if (childAge <= 5) return 3;
  if (childAge <= 8) return 5;
  return 6;
}

function createInitialState(childId: string, childAge = 7): ArabicAdventureState {
  return {
    version: 1,
    childId,
    wordsById: {},
    dailyLearnedByDate: {},
    earnedStarMilestoneIds: [],
    miniGamesCompletedCount: 0,
    placedStickers: [],
    settings: {
      dailyGoalWords: getAgeAdaptiveDefaultGoal(childAge),
      preferSlowAudio: childAge <= 6,
      showTransliteration: true,
    },
    updatedAtIso: new Date().toISOString(),
  };
}

function storageKey(childId: string): string {
  return `${STORAGE_PREFIX}${childId || 'default_child'}`;
}

export function loadArabicAdventureState(
  childId: string,
  childAge = 7
): ArabicAdventureState {
  try {
    const raw = localStorage.getItem(storageKey(childId));
    if (!raw) return createInitialState(childId, childAge);
    const parsed = JSON.parse(raw) as Partial<ArabicAdventureState>;
    if (!parsed || typeof parsed !== 'object') {
      return createInitialState(childId, childAge);
    }
    return {
      version: 1,
      childId,
      wordsById:
        parsed.wordsById && typeof parsed.wordsById === 'object'
          ? parsed.wordsById
          : {},
      dailyLearnedByDate:
        parsed.dailyLearnedByDate && typeof parsed.dailyLearnedByDate === 'object'
          ? parsed.dailyLearnedByDate
          : {},
      earnedStarMilestoneIds: Array.isArray(parsed.earnedStarMilestoneIds)
        ? parsed.earnedStarMilestoneIds
        : [],
      miniGamesCompletedCount:
        typeof parsed.miniGamesCompletedCount === 'number'
          ? parsed.miniGamesCompletedCount
          : 0,
      lastPlayedWorldId: parsed.lastPlayedWorldId,
      placedStickers: Array.isArray(parsed.placedStickers)
        ? parsed.placedStickers.filter(
            (s): s is PlacedArabicSticker =>
              Boolean(s && typeof s.wordId === 'string' && typeof s.xPct === 'number' && typeof s.yPct === 'number')
          )
        : [],
      settings: {
        dailyGoalWords:
          typeof parsed.settings?.dailyGoalWords === 'number'
            ? Math.max(3, Math.min(8, parsed.settings.dailyGoalWords))
            : getAgeAdaptiveDefaultGoal(childAge),
        preferSlowAudio:
          typeof parsed.settings?.preferSlowAudio === 'boolean'
            ? parsed.settings.preferSlowAudio
            : childAge <= 6,
        showTransliteration:
          typeof parsed.settings?.showTransliteration === 'boolean'
            ? parsed.settings.showTransliteration
            : true,
      },
      updatedAtIso: parsed.updatedAtIso || new Date().toISOString(),
    };
  } catch {
    return createInitialState(childId, childAge);
  }
}

export function saveArabicAdventureState(state: ArabicAdventureState): void {
  try {
    const next: ArabicAdventureState = {
      ...state,
      updatedAtIso: new Date().toISOString(),
    };
    localStorage.setItem(storageKey(state.childId), JSON.stringify(next));
  } catch {
    // Ignore storage quota issues safely
  }
}

function getOrCreateWordRecord(
  state: ArabicAdventureState,
  wordId: string
): ArabicWordProgressRecord {
  return (
    state.wordsById[wordId] || {
      wordId,
      seenCount: 0,
      playCompleted: false,
      recallAttempts: 0,
      recallSuccesses: 0,
      struggleCount: 0,
      mastered: false,
      intervalStage: 0,
      favorite: false,
    }
  );
}

/**
 * Records that a child opened/viewed a word.
 * STRICT RULE: Viewing NEVER marks a word as mastered and NEVER awards stars.
 */
export function recordWordViewed(
  childId: string,
  wordId: string,
  worldId?: ArabicWorldId,
  childAge = 7
): ArabicAdventureState {
  const state = loadArabicAdventureState(childId, childAge);
  const existing = getOrCreateWordRecord(state, wordId);
  const next: ArabicAdventureState = {
    ...state,
    lastPlayedWorldId: worldId || state.lastPlayedWorldId,
    wordsById: {
      ...state.wordsById,
      [wordId]: {
        ...existing,
        seenCount: existing.seenCount + 1,
        lastSeenAtIso: new Date().toISOString(),
      },
    },
  };
  saveArabicAdventureState(next);
  return next;
}

/**
 * Records Step 4 (Play) interactive check completion inside a lesson.
 */
export function recordWordPlayCompleted(
  childId: string,
  wordId: string,
  childAge = 7
): ArabicAdventureState {
  const state = loadArabicAdventureState(childId, childAge);
  const existing = getOrCreateWordRecord(state, wordId);
  const next: ArabicAdventureState = {
    ...state,
    wordsById: {
      ...state.wordsById,
      [wordId]: {
        ...existing,
        playCompleted: true,
        lastSeenAtIso: new Date().toISOString(),
      },
    },
  };
  saveArabicAdventureState(next);
  return next;
}

export interface WordRecallResultOutcome {
  state: ArabicAdventureState;
  newlyMastered: boolean;
  /** Stars earned for this real milestone (0 if already earned previously) */
  awardableStars: number;
  dailyGoalJustCompleted: boolean;
  nextReviewDateKey: string;
  intervalDays: number;
}

/**
 * Schedules spaced repetition & updates mastery ONLY after a real recall check.
 * Intervals: 0d -> 1d -> 3d -> 7d -> 14d on success; resets to 0d (same-day review) on struggle.
 * Anti-farming: Each word mastery milestone awards stars strictly ONCE.
 */
export function recordWordRecallResult(params: {
  childId: string;
  wordId: string;
  passed: boolean;
  childAge?: number;
  now?: Date;
}): WordRecallResultOutcome {
  const { childId, wordId, passed, childAge = 7, now = new Date() } = params;
  const dateKey = getLocalDateKey(now);
  const state = loadArabicAdventureState(childId, childAge);
  const existing = getOrCreateWordRecord(state, wordId);

  let nextStage: number;
  let nextReviewDateKey: string;
  let intervalDays: number;
  let newlyMastered = false;

  if (passed) {
    // Advance spaced repetition stage:
    // First mastery moves from stage 0 -> stage 1 (1 day), subsequent reviews 3d -> 7d -> 14d
    nextStage = Math.min(
      SPACED_REPETITION_INTERVAL_DAYS.length - 1,
      existing.mastered ? existing.intervalStage + 1 : 1
    );
    intervalDays = SPACED_REPETITION_INTERVAL_DAYS[nextStage];
    nextReviewDateKey = addDaysToDateKey(dateKey, intervalDays);
    newlyMastered = !existing.mastered;
  } else {
    // Gentle retry scheduling: bring back today (0 days) and mark struggle count
    nextStage = 0;
    intervalDays = SPACED_REPETITION_INTERVAL_DAYS[0];
    nextReviewDateKey = dateKey;
  }

  const updatedRecord: ArabicWordProgressRecord = {
    ...existing,
    recallAttempts: existing.recallAttempts + 1,
    recallSuccesses: existing.recallSuccesses + (passed ? 1 : 0),
    struggleCount: existing.struggleCount + (passed ? 0 : 1),
    mastered: existing.mastered || passed,
    masteredAtIso:
      existing.masteredAtIso || (passed ? now.toISOString() : undefined),
    intervalStage: nextStage,
    nextReviewDateKey,
    lastSeenAtIso: now.toISOString(),
  };

  const prevTodayIds = state.dailyLearnedByDate[dateKey] || [];
  const nextTodayIds =
    passed && !prevTodayIds.includes(wordId)
      ? [...prevTodayIds, wordId]
      : prevTodayIds;

  const dailyTarget = state.settings.dailyGoalWords;
  const wasDailyComplete = prevTodayIds.length >= dailyTarget;
  const isNowDailyComplete = nextTodayIds.length >= dailyTarget;
  const dailyGoalJustCompleted = !wasDailyComplete && isNowDailyComplete;

  // Star deduplication (no unlimited farming)
  let awardableStars = 0;
  const nextMilestones = [...state.earnedStarMilestoneIds];

  const wordMasteryMilestoneId = `word_mastered:${wordId}`;
  if (passed && !nextMilestones.includes(wordMasteryMilestoneId)) {
    nextMilestones.push(wordMasteryMilestoneId);
    awardableStars += 2;
  }

  const dailyMilestoneId = `daily_goal:${dateKey}`;
  if (dailyGoalJustCompleted && !nextMilestones.includes(dailyMilestoneId)) {
    nextMilestones.push(dailyMilestoneId);
    awardableStars += 5;
  }

  const nextState: ArabicAdventureState = {
    ...state,
    wordsById: {
      ...state.wordsById,
      [wordId]: updatedRecord,
    },
    dailyLearnedByDate: {
      ...state.dailyLearnedByDate,
      [dateKey]: nextTodayIds,
    },
    earnedStarMilestoneIds: nextMilestones,
  };

  saveArabicAdventureState(nextState);

  return {
    state: nextState,
    newlyMastered,
    awardableStars,
    dailyGoalJustCompleted,
    nextReviewDateKey,
    intervalDays,
  };
}

export function recordMiniGameCompletion(params: {
  childId: string;
  gameType: 'find_word' | 'match_words' | 'listen_find';
  correctCount: number;
  totalCount: number;
  childAge?: number;
  now?: Date;
}): { state: ArabicAdventureState; awardableStars: number } {
  const {
    childId,
    gameType,
    correctCount,
    totalCount,
    childAge = 7,
    now = new Date(),
  } = params;
  const dateKey = getLocalDateKey(now);
  const state = loadArabicAdventureState(childId, childAge);
  const passed = totalCount > 0 && correctCount >= Math.ceil(totalCount * 0.6);

  const milestoneId = `minigame:${gameType}:${dateKey}`;
  const nextMilestones = [...state.earnedStarMilestoneIds];
  let awardableStars = 0;

  if (passed && !nextMilestones.includes(milestoneId)) {
    nextMilestones.push(milestoneId);
    awardableStars = 3;
  }

  const nextState: ArabicAdventureState = {
    ...state,
    miniGamesCompletedCount: state.miniGamesCompletedCount + 1,
    earnedStarMilestoneIds: nextMilestones,
  };
  saveArabicAdventureState(nextState);
  return { state: nextState, awardableStars };
}

export function toggleFavoriteWord(
  childId: string,
  wordId: string,
  childAge = 7
): ArabicAdventureState {
  const state = loadArabicAdventureState(childId, childAge);
  const existing = getOrCreateWordRecord(state, wordId);
  const nextState: ArabicAdventureState = {
    ...state,
    wordsById: {
      ...state.wordsById,
      [wordId]: {
        ...existing,
        favorite: !existing.favorite,
      },
    },
  };
  saveArabicAdventureState(nextState);
  return nextState;
}

export function updateArabicAdventureSettings(
  childId: string,
  patch: Partial<ArabicAdventureSettings>,
  childAge = 7
): ArabicAdventureState {
  const state = loadArabicAdventureState(childId, childAge);
  const nextState: ArabicAdventureState = {
    ...state,
    settings: {
      ...state.settings,
      ...patch,
      dailyGoalWords: Math.max(
        3,
        Math.min(8, patch.dailyGoalWords ?? state.settings.dailyGoalWords)
      ),
    },
  };
  saveArabicAdventureState(nextState);
  return nextState;
}

export function upsertPlacedSticker(
  childId: string,
  wordId: string,
  xPct: number,
  yPct: number,
  childAge = 7
): ArabicAdventureState {
  const state = loadArabicAdventureState(childId, childAge);
  const clampedX = Math.max(10, Math.min(90, Math.round(xPct)));
  const clampedY = Math.max(16, Math.min(86, Math.round(yPct)));
  const current = state.placedStickers || [];
  const exists = current.some((s) => s.wordId === wordId);
  const nextPlaced = exists
    ? current.map((s) =>
        s.wordId === wordId ? { wordId, xPct: clampedX, yPct: clampedY } : s
      )
    : [...current, { wordId, xPct: clampedX, yPct: clampedY }];
  const nextState: ArabicAdventureState = {
    ...state,
    placedStickers: nextPlaced,
  };
  saveArabicAdventureState(nextState);
  return nextState;
}

export function removePlacedSticker(
  childId: string,
  wordId: string,
  childAge = 7
): ArabicAdventureState {
  const state = loadArabicAdventureState(childId, childAge);
  const nextState: ArabicAdventureState = {
    ...state,
    placedStickers: (state.placedStickers || []).filter((s) => s.wordId !== wordId),
  };
  saveArabicAdventureState(nextState);
  return nextState;
}

export function clearPlacedStickers(
  childId: string,
  childAge = 7
): ArabicAdventureState {
  const state = loadArabicAdventureState(childId, childAge);
  const nextState: ArabicAdventureState = {
    ...state,
    placedStickers: [],
  };
  saveArabicAdventureState(nextState);
  return nextState;
}

export function isWordDueForReview(
  record: ArabicWordProgressRecord | undefined,
  todayKey: string
): boolean {
  if (!record) return false;
  if (!record.nextReviewDateKey) return false;
  return record.nextReviewDateKey <= todayKey;
}

export function buildDailyArabicSession(
  childId: string,
  childAge = 7,
  now: Date = new Date()
): DailyArabicSessionPlan {
  const dateKey = getLocalDateKey(now);
  const state = loadArabicAdventureState(childId, childAge);
  const todayTarget = state.settings.dailyGoalWords;
  const todayIds = state.dailyLearnedByDate[dateKey] || [];
  const todayCompletedCount = todayIds.length;

  // Due review words first (excluding words already reviewed today)
  const dueReviewWords = ARABIC_ADVENTURE_WORDS.filter((word) => {
    const rec = state.wordsById[word.id];
    if (!rec) return false;
    if (todayIds.includes(word.id)) return false;
    return isWordDueForReview(rec, dateKey) || (rec.struggleCount > 0 && !rec.mastered);
  }).slice(0, Math.max(2, Math.floor(todayTarget / 2)));

  // Unmastered new words ordered by world & difficulty
  const newWordsPool = ARABIC_ADVENTURE_WORDS.filter((word) => {
    const rec = state.wordsById[word.id];
    return !rec?.mastered && !dueReviewWords.some((d) => d.id === word.id);
  });

  const remainingNeeded = Math.max(1, todayTarget - todayCompletedCount);
  const newTargetCount = Math.max(
    1,
    Math.min(remainingNeeded, Math.max(3, todayTarget - dueReviewWords.length))
  );
  const newWordsToLearn = newWordsPool.slice(0, newTargetCount);

  const combined = [...newWordsToLearn, ...dueReviewWords].slice(0, todayTarget);
  // If all 100 words mastered, queue review words so child can always practice
  const queueWords =
    combined.length > 0 ? combined : ARABIC_ADVENTURE_WORDS.slice(0, todayTarget);

  return {
    dateKey,
    todayTarget,
    todayCompletedCount,
    dueReviewWords,
    newWordsToLearn,
    queueWords,
    isDailyGoalComplete: todayCompletedCount >= todayTarget,
  };
}

function resolveArabicLevel(masteredCount: number): {
  levelNumber: number;
  levelTitle: string;
  nextLevelWordsNeeded: number;
} {
  if (masteredCount >= 80) {
    return { levelNumber: 6, levelTitle: 'Arabic Master Explorer', nextLevelWordsNeeded: 100 };
  }
  if (masteredCount >= 50) {
    return { levelNumber: 5, levelTitle: 'Quran Word Scholar', nextLevelWordsNeeded: 80 };
  }
  if (masteredCount >= 30) {
    return { levelNumber: 4, levelTitle: 'Arabic Village Guide', nextLevelWordsNeeded: 50 };
  }
  if (masteredCount >= 15) {
    return { levelNumber: 3, levelTitle: 'Word Adventurer', nextLevelWordsNeeded: 30 };
  }
  if (masteredCount >= 5) {
    return { levelNumber: 2, levelTitle: 'Rising Word Builder', nextLevelWordsNeeded: 15 };
  }
  return { levelNumber: 1, levelTitle: 'Little Arabic Explorer', nextLevelWordsNeeded: 5 };
}

export function computeArabicAdventureStats(
  childId: string,
  childAge = 7,
  now: Date = new Date()
): ArabicAdventureStats {
  const dateKey = getLocalDateKey(now);
  const state = loadArabicAdventureState(childId, childAge);
  const records = Object.values(state.wordsById);

  const masteredCount = records.filter((r) => r.mastered).length;
  const dueForReviewCount = records.filter((r) =>
    isWordDueForReview(r, dateKey)
  ).length;
  const favoritesCount = records.filter((r) => r.favorite).length;
  const struggledCount = records.filter(
    (r) => r.struggleCount > 0 && (!r.mastered || r.intervalStage === 0)
  ).length;

  const todayTarget = state.settings.dailyGoalWords;
  const todayCompletedCount = (state.dailyLearnedByDate[dateKey] || []).length;
  const todayRemainingCount = Math.max(0, todayTarget - todayCompletedCount);
  const isDailyGoalComplete = todayCompletedCount >= todayTarget;

  const worldProgress = {} as ArabicAdventureStats['worldProgress'];
  let completedWorldsCount = 0;

  for (const world of ARABIC_LEARNING_WORLDS) {
    const words = ARABIC_ADVENTURE_WORDS.filter((w) => w.worldId === world.id);
    const mastered = words.filter((w) => state.wordsById[w.id]?.mastered).length;
    const dueCount = words.filter((w) =>
      isWordDueForReview(state.wordsById[w.id], dateKey)
    ).length;
    if (mastered === words.length && words.length > 0) {
      completedWorldsCount += 1;
    }
    worldProgress[world.id] = {
      worldId: world.id,
      total: words.length,
      mastered,
      dueCount,
      percent: words.length > 0 ? Math.round((mastered / words.length) * 100) : 0,
    };
  }

  const level = resolveArabicLevel(masteredCount);

  const badges: ArabicAdventureBadge[] = [
    {
      id: 'arabic_first_word',
      title: 'First Arabic Word',
      subtitle: 'Master your very first Arabic word',
      requiredCount: 1,
      currentCount: Math.min(1, masteredCount),
      unlocked: masteredCount >= 1,
    },
    {
      id: 'arabic_10_words',
      title: '10 Words Builder',
      subtitle: 'Master 10 verified Arabic words',
      requiredCount: 10,
      currentCount: Math.min(10, masteredCount),
      unlocked: masteredCount >= 10,
    },
    {
      id: 'arabic_25_words',
      title: '25 Words Explorer',
      subtitle: 'Master 25 Arabic vocabulary words',
      requiredCount: 25,
      currentCount: Math.min(25, masteredCount),
      unlocked: masteredCount >= 25,
    },
    {
      id: 'arabic_world_champion',
      title: 'World Champion',
      subtitle: 'Complete all 10 words in any World',
      requiredCount: 1,
      currentCount: Math.min(1, completedWorldsCount),
      unlocked: completedWorldsCount >= 1,
    },
    {
      id: 'arabic_50_words',
      title: '50 Words Star',
      subtitle: 'Halfway through the 100-word journey',
      requiredCount: 50,
      currentCount: Math.min(50, masteredCount),
      unlocked: masteredCount >= 50,
    },
    {
      id: 'arabic_100_master',
      title: '100 Arabic Words Master',
      subtitle: 'Complete all 10 Arabic Learning Worlds',
      requiredCount: 100,
      currentCount: Math.min(100, masteredCount),
      unlocked: masteredCount >= 100,
    },
  ];

  return {
    totalWords: ARABIC_ADVENTURE_WORDS.length,
    masteredCount,
    dueForReviewCount,
    favoritesCount,
    struggledCount,
    todayTarget,
    todayCompletedCount,
    todayRemainingCount,
    isDailyGoalComplete,
    levelNumber: level.levelNumber,
    levelTitle: level.levelTitle,
    nextLevelWordsNeeded: level.nextLevelWordsNeeded,
    worldProgress,
    badges,
  };
}
