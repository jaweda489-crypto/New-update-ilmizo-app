import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

import {
  ARABIC_ADVENTURE_WORDS,
  ARABIC_LEARNING_WORLDS,
  getLocalizedWordMeaning,
  getWordsForWorld,
  validateArabicAdventureDataset,
} from '../data/arabicWordAdventureData';
import {
  buildDailyArabicSession,
  clearPlacedStickers,
  computeArabicAdventureStats,
  getAgeAdaptiveDefaultGoal,
  getLocalDateKey,
  loadArabicAdventureState,
  recordMiniGameCompletion,
  recordWordPlayCompleted,
  recordWordRecallResult,
  recordWordViewed,
  removePlacedSticker,
  SPACED_REPETITION_INTERVAL_DAYS,
  toggleFavoriteWord,
  updateArabicAdventureSettings,
  upsertPlacedSticker,
} from '../services/arabicWordAdventureStore';
import { ARABIC_3D_OBJECT_IMAGE_MAP } from '../components/kids/arabic-adventure/arabicAdventureMedia';
import { scoreSingleArabicWordTranscript } from '../services/kidsArabicPronunciationService';

// Minimal in-memory localStorage shim for Node test runner
function installMockLocalStorage() {
  const store = new Map<string, string>();
  (globalThis as unknown as { localStorage: Storage }).localStorage = {
    get length() {
      return store.size;
    },
    clear() {
      store.clear();
    },
    getItem(key: string) {
      return store.has(key) ? store.get(key)! : null;
    },
    key(index: number) {
      return Array.from(store.keys())[index] ?? null;
    },
    removeItem(key: string) {
      store.delete(key);
    },
    setItem(key: string, value: string) {
      store.set(key, String(value));
    },
  };
}

function readProjectFile(relPath: string): string {
  return fs.readFileSync(path.join(process.cwd(), relPath), 'utf8');
}

test('Arabic Word Adventure 1 — 100 verified beginner Arabic words across 10 worlds with full harakat & multilingual meanings', () => {
  const validation = validateArabicAdventureDataset();
  assert.equal(validation.ok, true, `Dataset errors: ${validation.errors.join('; ')}`);
  assert.equal(validation.totalWorlds, 10);
  assert.equal(validation.totalWords, 100);
  assert.equal(ARABIC_LEARNING_WORLDS.length, 10);
  assert.equal(ARABIC_ADVENTURE_WORDS.length, 100);

  // Verify every world has exactly 10 words
  for (const world of ARABIC_LEARNING_WORLDS) {
    assert.equal(
      getWordsForWorld(world.id).length,
      10,
      `Expected 10 words in ${world.id}`
    );
  }

  // Verify required starter words are included
  const requiredArabic = [
    'كِتَابٌ',
    'قَلَمٌ',
    'بَيْتٌ',
    'بَابٌ',
    'مَاءٌ',
    'شَمْسٌ',
    'قَمَرٌ',
    'نَجْمٌ',
    'كُرْسِيٌّ',
    'مَسْجِدٌ',
    'تُفَّاحٌ',
    'مَوْزٌ',
    'حَلِيبٌ',
    'قِطٌّ',
    'كَلْبٌ',
    'أَسَدٌ',
    'فِيلٌ',
    'طَائِرٌ',
    'أَبٌ',
    'أُمٌّ',
    'أَخٌ',
    'أُخْتٌ',
    'مَدْرَسَةٌ',
    'سَمَاءٌ',
    'شَجَرَةٌ',
    'طَرِيقٌ',
  ];
  const arabicSet = new Set(ARABIC_ADVENTURE_WORDS.map((w) => w.arabic));
  for (const expected of requiredArabic) {
    assert.ok(arabicSet.has(expected), `Missing required starter word: ${expected}`);
  }

  // Verify localized meaning fallback works for all 5 core languages
  const kitab = ARABIC_ADVENTURE_WORDS.find((w) => w.id === 'fw_kitab')!;
  assert.equal(getLocalizedWordMeaning(kitab, 'en'), 'Book');
  assert.equal(getLocalizedWordMeaning(kitab, 'hi'), 'किताब');
  assert.equal(getLocalizedWordMeaning(kitab, 'ur'), 'کتاب');
  assert.ok(getLocalizedWordMeaning(kitab, 'hinglish').includes('Kitaab'));
  assert.equal(getLocalizedWordMeaning(kitab, 'ar'), 'كِتَابٌ');
});

test('Arabic Word Adventure 2 — Mastery gate, spaced repetition (0/1/3/7/14d) & anti-star-farming', () => {
  installMockLocalStorage();
  const childId = 'test_child_ayaan';
  const day1 = new Date(2026, 4, 10, 10, 0, 0);

  // Viewing a word NEVER marks it mastered or awards stars
  recordWordViewed(childId, 'fw_kitab', 'my_first_words', 7);
  recordWordPlayCompleted(childId, 'fw_kitab', 7);
  const afterView = loadArabicAdventureState(childId, 7);
  assert.equal(afterView.wordsById['fw_kitab']?.mastered, false);
  assert.equal(afterView.earnedStarMilestoneIds.length, 0);

  // Struggling schedules same-day review (0 days) and does NOT master
  const failOutcome = recordWordRecallResult({
    childId,
    wordId: 'fw_kitab',
    passed: false,
    childAge: 7,
    now: day1,
  });
  assert.equal(failOutcome.newlyMastered, false);
  assert.equal(failOutcome.awardableStars, 0);
  assert.equal(failOutcome.intervalDays, SPACED_REPETITION_INTERVAL_DAYS[0]);
  assert.equal(failOutcome.nextReviewDateKey, getLocalDateKey(day1));

  // Passing real recall masters the word, awards +2 stars ONCE, and schedules +1 day
  const pass1 = recordWordRecallResult({
    childId,
    wordId: 'fw_kitab',
    passed: true,
    childAge: 7,
    now: day1,
  });
  assert.equal(pass1.newlyMastered, true);
  assert.equal(pass1.awardableStars, 2);
  assert.equal(pass1.intervalDays, 1);

  // Replaying recall immediately NEVER grants duplicate stars (anti-farming) and advances interval to 3d -> 7d -> 14d
  const pass2 = recordWordRecallResult({
    childId,
    wordId: 'fw_kitab',
    passed: true,
    childAge: 7,
    now: day1,
  });
  assert.equal(pass2.newlyMastered, false);
  assert.equal(pass2.awardableStars, 0);
  assert.equal(pass2.intervalDays, 3);

  const pass3 = recordWordRecallResult({
    childId,
    wordId: 'fw_kitab',
    passed: true,
    childAge: 7,
    now: day1,
  });
  assert.equal(pass3.intervalDays, 7);

  const pass4 = recordWordRecallResult({
    childId,
    wordId: 'fw_kitab',
    passed: true,
    childAge: 7,
    now: day1,
  });
  assert.equal(pass4.intervalDays, 14);
});

test('Arabic Word Adventure 3 — Age-adaptive daily sessions, mini-game dedup, favorites & real progress stats', () => {
  installMockLocalStorage();
  assert.equal(getAgeAdaptiveDefaultGoal(4), 3);
  assert.equal(getAgeAdaptiveDefaultGoal(7), 5);
  assert.equal(getAgeAdaptiveDefaultGoal(10), 6);

  const childId = 'test_child_ayla';
  const today = new Date(2026, 4, 11, 9, 0, 0);

  // Initial stats have zero fake progress
  const initial = computeArabicAdventureStats(childId, 5, today);
  assert.equal(initial.masteredCount, 0);
  assert.equal(initial.todayCompletedCount, 0);
  assert.equal(initial.todayTarget, 3);
  assert.equal(initial.isDailyGoalComplete, false);

  // Toggle favorite & update settings
  toggleFavoriteWord(childId, 'ff_tuffah', 5);
  updateArabicAdventureSettings(childId, { dailyGoalWords: 3, preferSlowAudio: true }, 5);

  // Master 3 words to complete today's daily adventure goal -> +5 daily bonus on 3rd word
  const r1 = recordWordRecallResult({ childId, wordId: 'fw_kitab', passed: true, childAge: 5, now: today });
  const r2 = recordWordRecallResult({ childId, wordId: 'fw_qalam', passed: true, childAge: 5, now: today });
  const r3 = recordWordRecallResult({ childId, wordId: 'fw_bayt', passed: true, childAge: 5, now: today });
  assert.equal(r1.dailyGoalJustCompleted, false);
  assert.equal(r2.dailyGoalJustCompleted, false);
  assert.equal(r3.dailyGoalJustCompleted, true);
  assert.equal(r3.awardableStars, 7); // +2 word mastery + 5 daily goal bonus

  const statsAfter = computeArabicAdventureStats(childId, 5, today);
  assert.equal(statsAfter.masteredCount, 3);
  assert.equal(statsAfter.todayCompletedCount, 3);
  assert.equal(statsAfter.favoritesCount, 1);
  assert.equal(statsAfter.isDailyGoalComplete, true);
  assert.equal(statsAfter.badges.find((b) => b.id === 'arabic_first_word')?.unlocked, true);

  // Mini-game star award is deduplicated per game type per day
  const g1 = recordMiniGameCompletion({
    childId,
    gameType: 'find_word',
    correctCount: 5,
    totalCount: 5,
    childAge: 5,
    now: today,
  });
  const g2 = recordMiniGameCompletion({
    childId,
    gameType: 'find_word',
    correctCount: 5,
    totalCount: 5,
    childAge: 5,
    now: today,
  });
  assert.equal(g1.awardableStars, 3);
  assert.equal(g2.awardableStars, 0);

  // Daily session builder returns real unmastered words next
  const session = buildDailyArabicSession(childId, 5, today);
  assert.equal(session.isDailyGoalComplete, true);
  assert.ok(session.queueWords.length > 0);
});

test('Arabic Word Adventure 4 — Kids Home integration & UI/Audio hygiene guarantees', () => {
  const filesToCheck = [
    'src/components/kids/arabic-adventure/ThreeDObjectCard.tsx',
    'src/components/kids/arabic-adventure/WordObjectViewer.tsx',
    'src/components/kids/arabic-adventure/ArabicWordLessonView.tsx',
    'src/components/kids/arabic-adventure/ArabicMiniGamesView.tsx',
    'src/components/kids/arabic-adventure/ArabicWordReviewAndTracingView.tsx',
    'src/components/kids/arabic-adventure/ArabicWordAdventureView.tsx',
    'src/components/kids/arabic-adventure/ArabicStickerAlbumView.tsx',
  ];

  for (const relPath of filesToCheck) {
    const content = readProjectFile(relPath);
    assert.ok(
      !content.includes('speechSynthesis') && !content.includes('speakText'),
      `${relPath} must not use robotic browser TTS`
    );
    assert.ok(
      !content.includes('bg-[#FDFBF7]'),
      `${relPath} must use theme tokens instead of hardcoded bg-[#FDFBF7]`
    );
    assert.ok(
      !content.includes('animate-pulse'),
      `${relPath} must not use animate-pulse`
    );
    assert.ok(
      !content.includes('text-[9px]') && !content.includes('text-[10px]'),
      `${relPath} must maintain legible minimum font sizes`
    );
    assert.ok(!content.includes('<select'), `${relPath} must not use native <select>`);
  }

  // Confirm Kids Home contains Little Explorer Mode + Arabic Learn route integration
  const kidsWorld = readProjectFile('src/components/kids/KidsWorldView.tsx');
  assert.ok(kidsWorld.includes('aria-label="Arabic Learn"'));
  assert.ok(kidsWorld.includes('Little Explorer'));
  assert.ok(kidsWorld.includes("case 'arabic_learn':"));
  assert.ok(kidsWorld.includes("setKidsRoute('arabic_learn')"));
});

test('Arabic Word Adventure 5 — 48 Pixar-style 3D WebP objects & Collectible Sticker Scene persistence', () => {
  const uniquePaths = new Set(Object.values(ARABIC_3D_OBJECT_IMAGE_MAP).filter(Boolean) as string[]);
  assert.ok(uniquePaths.size >= 48, `Expected at least 48 unique 3D object WebPs, got ${uniquePaths.size}`);

  let totalBytes = 0;
  for (const webPath of uniquePaths) {
    assert.ok(webPath.endsWith('.webp'), `Expected .webp asset: ${webPath}`);
    const absPath = path.resolve(process.cwd(), 'public', webPath.replace(/^\//, ''));
    assert.ok(fs.existsSync(absPath), `Missing 3D object WebP on disk: ${webPath}`);
    const sz = fs.statSync(absPath).size;
    assert.ok(sz > 1000 && sz < 80_000, `Unexpected size for ${webPath}: ${sz} bytes`);
    totalBytes += sz;
  }
  assert.ok(totalBytes < 900_000, `3D object pack exceeds 900 KB budget: ${totalBytes} bytes`);

  // Verify 100% 3D coverage in My First Words, Nature & Weather, and Masjid & Islamic Words
  for (const full3DWorld of ['my_first_words', 'nature_weather', 'masjid_islamic'] as const) {
    const words = getWordsForWorld(full3DWorld);
    for (const w of words) {
      assert.ok(
        Boolean(ARABIC_3D_OBJECT_IMAGE_MAP[w.objectKind]),
        `Expected 3D render for ${w.id} (${w.objectKind}) in ${full3DWorld}`
      );
    }
  }

  // Verify Dream Masjid Scene sticker placement, move, remove, and clear persistence
  installMockLocalStorage();
  const childId = 'test_sticker_child';
  upsertPlacedSticker(childId, 'fw_kitab', 32, 48, 6);
  upsertPlacedSticker(childId, 'aw_asad', 72, 62, 6);
  let state = loadArabicAdventureState(childId, 6);
  assert.equal(state.placedStickers?.length, 2);
  assert.deepEqual(state.placedStickers?.[0], { wordId: 'fw_kitab', xPct: 32, yPct: 48 });

  // Move existing sticker (clamped within bounds)
  upsertPlacedSticker(childId, 'fw_kitab', 99, 5, 6);
  state = loadArabicAdventureState(childId, 6);
  assert.equal(state.placedStickers?.length, 2);
  assert.deepEqual(state.placedStickers?.[0], { wordId: 'fw_kitab', xPct: 90, yPct: 16 });

  // Remove one sticker
  removePlacedSticker(childId, 'aw_asad', 6);
  state = loadArabicAdventureState(childId, 6);
  assert.equal(state.placedStickers?.length, 1);

  // Clear all stickers
  clearPlacedStickerCheck(childId);
});

function clearPlacedStickerCheck(childId: string) {
  clearPlacedStickers(childId, 6);
  const state = loadArabicAdventureState(childId, 6);
  assert.equal(state.placedStickers?.length, 0);
}

test('Arabic Word Adventure 6 — Hybrid on-device Arabic pronunciation scoring handles pausal & Al- prefix forms', () => {
  // Exact match without harakat (pausal pronunciation)
  const exact = scoreSingleArabicWordTranscript({
    targetArabic: 'كِتَابٌ',
    targetPlain: 'كتاب',
    spokenTranscript: 'كتاب',
    transliteration: 'Kitābun',
  });
  assert.equal(exact.matchTier, 'great');
  assert.ok(exact.score >= 85);

  // Child says "الكتاب" (with Al- prefix) -> still great!
  const withAl = scoreSingleArabicWordTranscript({
    targetArabic: 'كِتَابٌ',
    targetPlain: 'كتاب',
    spokenTranscript: 'الكتاب',
    transliteration: 'Kitābun',
  });
  assert.equal(withAl.matchTier, 'great');

  // Close attempt (1 letter off in longer word) -> almost or great, never 0
  const close = scoreSingleArabicWordTranscript({
    targetArabic: 'شَجَرَةٌ',
    targetPlain: 'شجرة',
    spokenTranscript: 'شجرا',
    transliteration: 'Shajaratun',
  });
  assert.ok(close.matchTier === 'great' || close.matchTier === 'almost');
  assert.ok(close.score >= 50);

  // Silent or unrelated word -> try_again
  const unrelated = scoreSingleArabicWordTranscript({
    targetArabic: 'كِتَابٌ',
    targetPlain: 'كتاب',
    spokenTranscript: 'قمر',
    transliteration: 'Kitābun',
  });
  assert.equal(unrelated.matchTier, 'try_again');

  const empty = scoreSingleArabicWordTranscript({
    targetArabic: 'كِتَابٌ',
    targetPlain: 'كتاب',
    spokenTranscript: '   ',
    transliteration: 'Kitābun',
  });
  assert.equal(empty.matchTier, 'try_again');
  assert.equal(empty.score, 0);
});
