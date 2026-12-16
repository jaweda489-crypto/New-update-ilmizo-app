import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  isHapticsEnabled,
  setHapticsEnabled,
  triggerAdventureMilestoneHaptic,
  triggerQuizCorrectHaptic,
} from '../services/hapticsService';

const WORKSPACE_ROOT = process.cwd();

function readProjectFile(relativePath: string): string {
  return fs.readFileSync(path.join(WORKSPACE_ROOT, relativePath), 'utf8');
}

test('Phase 31: hapticsService provides subtle @capacitor/haptics helpers for Daily Quiz and Adventure Map milestones', async () => {
  const hapticsSrc = readProjectFile('src/services/hapticsService.ts');

  assert.ok(
    hapticsSrc.includes("from '@capacitor/haptics'") &&
      hapticsSrc.includes('triggerQuizCorrectHaptic') &&
      hapticsSrc.includes('triggerAdventureMilestoneHaptic'),
    'hapticsService must import @capacitor/haptics and export Daily Quiz and Adventure Map milestone helpers'
  );
  assert.ok(
    hapticsSrc.includes('ImpactStyle.Light') && hapticsSrc.includes('NotificationType.Success'),
    'hapticsService must use subtle ImpactStyle.Light and NotificationType.Success feedback'
  );

  // Graceful no-op in non-native Node/Web runtime (never throws)
  assert.equal(typeof isHapticsEnabled(), 'boolean');
  await assert.doesNotReject(() => triggerQuizCorrectHaptic());
  await assert.doesNotReject(() => triggerAdventureMilestoneHaptic());

  // Respects user haptics preference when localStorage is available
  const memStore = new Map<string, string>();
  const prevStorage = (globalThis as { localStorage?: Storage }).localStorage;
  (globalThis as { localStorage?: Partial<Storage> }).localStorage = {
    getItem: (k: string) => memStore.get(k) ?? null,
    setItem: (k: string, v: string) => {
      memStore.set(k, v);
    },
  };
  try {
    assert.equal(isHapticsEnabled(), true);
    setHapticsEnabled(false);
    assert.equal(isHapticsEnabled(), false);
    await assert.doesNotReject(() => triggerQuizCorrectHaptic());
    await assert.doesNotReject(() => triggerAdventureMilestoneHaptic());
    setHapticsEnabled(true);
    assert.equal(isHapticsEnabled(), true);
  } finally {
    (globalThis as { localStorage?: Storage }).localStorage = prevStorage;
  }
});

test('Phase 31: KidsWorldView wires subtle haptics to Daily Quiz correct answers and Adventure Map milestones', () => {
  const kidsSrc = readProjectFile('src/components/kids/KidsWorldView.tsx');

  assert.ok(
    kidsSrc.includes('triggerQuizCorrectHaptic') &&
      kidsSrc.includes('triggerAdventureMilestoneHaptic') &&
      kidsSrc.includes('triggerSelectionHaptic'),
    'KidsWorldView must import subtle haptic helpers from hapticsService'
  );

  // Daily Quiz correct answer branch triggers triggerQuizCorrectHaptic
  const dailyQuizStart = kidsSrc.indexOf("case 'daily_quiz':");
  const goodDeedStart = kidsSrc.indexOf("case 'good_deed':");
  assert.ok(dailyQuizStart > 0 && goodDeedStart > dailyQuizStart, 'daily_quiz route must exist');
  const dailyQuizBlock = kidsSrc.slice(dailyQuizStart, goodDeedStart);
  assert.ok(
    dailyQuizBlock.includes('if (isCorrect)') &&
      dailyQuizBlock.includes('triggerQuizCorrectHaptic()'),
    'Daily Quiz must trigger subtle haptic feedback when a child selects a correct answer'
  );
  assert.ok(
    dailyQuizBlock.includes("completeKidsQuestStep('quiz', 'Daily Quiz Completed')") &&
      dailyQuizBlock.includes('triggerAdventureMilestoneHaptic()'),
    'Daily Quiz completion must trigger subtle milestone haptic feedback'
  );

  // Adventure Map milestone progression & interactive pins trigger haptics
  const adventureStart = kidsSrc.indexOf("case 'adventure_map':");
  assert.ok(adventureStart > 0 && dailyQuizStart > adventureStart, 'adventure_map route must exist');
  const adventureBlock = kidsSrc.slice(adventureStart, dailyQuizStart);
  assert.ok(
    adventureBlock.includes('isMilestoneCompleted') &&
      adventureBlock.includes('triggerSelectionHaptic()') &&
      adventureBlock.includes('triggerAdventureMilestoneHaptic()'),
    'Adventure Map must track milestone completion and trigger subtle haptics'
  );

  // Reactive child milestone progression effect watches Adventure Map milestones safely per childId
  assert.ok(
    kidsSrc.includes('prevAdventureMilestonesRef') &&
      kidsSrc.includes('completedCount > prev.completedCount') &&
      kidsSrc.includes('unlockedNode > prev.unlockedNode'),
    'KidsWorldView must detect newly completed or unlocked Adventure Map milestones and fire haptics'
  );
});

test('Phase 31B: All 4 Quran Learning icons open dedicated portal windows with distinct interactive studios', async () => {
  const { evaluateRecitationTranscript, normalizeArabicForRecitation, tokenizeArabicAyahWords } =
    await import('../engines/recitationBlindEngine');

  // Verify Blind Recitation engine reveals ONLY on accurate Arabic words and blocks cursor on mistakes
  const rawWords = tokenizeArabicAyahWords('قُلْ هُوَ اللَّهُ أَحَدٌ');
  const tokens = rawWords.map((w, i) => ({
    globalIndex: i,
    ayahNumber: 1,
    wordIndexInAyah: i,
    displayText: w,
    normalized: normalizeArabicForRecitation(w),
  }));

  const wrongRes = evaluateRecitationTranscript(tokens, 0, 'الحمد لله');
  assert.equal(wrongRes.matchedCount, 0);
  assert.equal(wrongRes.nextCursor, 0, 'Cursor must not advance when recited word is wrong');
  assert.equal(wrongRes.isMistake, true);

  const rightRes = evaluateRecitationTranscript(tokens, 0, 'قل هو');
  assert.equal(rightRes.matchedCount, 2);
  assert.equal(rightRes.nextCursor, 2, 'Cursor must reveal matched words sequentially');
  assert.equal(rightRes.isMistake, false);

  // Verify LearnHubOverview & AdultExtraScreens wire all 4 icons to dedicated full-screen portal modals
  const learnHubSrc = readProjectFile('src/components/adult/LearnHubOverview.tsx');
  const extraSrc = readProjectFile('src/components/adult/AdultExtraScreens.tsx');
  const hifzModalSrc = readProjectFile('src/components/adult/HifzStudioModal.tsx');
  const vocabModalSrc = readProjectFile('src/components/adult/QuranVocabularyModal.tsx');

  assert.ok(
    learnHubSrc.includes('onOpenHifzStudio') &&
      learnHubSrc.includes('onOpenSurahMemorization') &&
      learnHubSrc.includes('onOpenQuranVocabulary') &&
      learnHubSrc.includes('onOpenRecitationPractice'),
    'LearnHubOverview must wire all 4 Quran Learning tiles to dedicated modal handlers'
  );

  assert.ok(
    extraSrc.includes('<HifzStudioModal') &&
      extraSrc.includes('<SurahMemorizationModal') &&
      extraSrc.includes('<QuranVocabularyModal') &&
      extraSrc.includes('<RecitationPracticeModal'),
    'AdultExtraScreens must mount all 4 dedicated Quran Learning full-screen windows'
  );

  assert.ok(
    hifzModalSrc.includes('createPortal') &&
      hifzModalSrc.includes('Shadow Recall') &&
      hifzModalSrc.includes('Blind Page'),
    'HifzStudioModal must be portal-mounted with 4-stage Shadow-Blur Recall'
  );

  assert.ok(
    vocabModalSrc.includes('createPortal') &&
      vocabModalSrc.includes('Flip Deck') &&
      vocabModalSrc.includes('Meaning Sprint'),
    'QuranVocabularyModal must be portal-mounted with Flip Deck & Meaning Sprint modes'
  );
});

test('Phase 31C: RecitationPracticeStudio provides Hide/Reveal toggle, pattern/simulated validation, live frequency visualizer, and distraction-free AnimatePresence modal', () => {
  const studioSrc = readProjectFile('src/components/adult/RecitationPracticeStudio.tsx');
  const modalSrc = readProjectFile('src/components/adult/RecitationPracticeModal.tsx');
  const adultViewSrc = readProjectFile('src/components/adult/AdultModeView.tsx');

  // Hide/Reveal state toggle for Surah text
  assert.ok(
    studioSrc.includes('isSurahHidden') &&
      studioSrc.includes('Hide Surah') &&
      studioSrc.includes('Reveal Text'),
    'RecitationPracticeStudio must manage a hide/reveal toggle state for current Surah text'
  );

  // Pattern-matching & simulated validation
  assert.ok(
    studioSrc.includes('evaluateRecitationTranscript') &&
      studioSrc.includes('Simulate Correct Word') &&
      studioSrc.includes('Test Mistake Lock'),
    'RecitationPracticeStudio must validate recited/simulated input against expected Arabic tokens'
  );

  // Real-time microphone signal processing indicator (frequency bars & volume)
  assert.ok(
    studioSrc.includes('LiveMicSignalIndicator') &&
      studioSrc.includes('createAnalyser') &&
      studioSrc.includes('getByteFrequencyData') &&
      studioSrc.includes('volumePct'),
    'RecitationPracticeStudio must include real-time Web Audio API frequency bars & volume indicator'
  );

  // Full-screen AnimatePresence modal & distraction-free main nav hiding
  assert.ok(
    modalSrc.includes('AnimatePresence') &&
      modalSrc.includes('<RecitationPracticeStudio') &&
      modalSrc.includes('ilmizo:recitation-studio-visibility'),
    'RecitationPracticeModal must use full-screen AnimatePresence modal and broadcast visibility'
  );
  assert.ok(
    adultViewSrc.includes('distractionFreeNavHidden') &&
      adultViewSrc.includes('!distractionFreeNavHidden && ('),
    'AdultModeView must hide main app bottom navigation while Recitation Practice is open'
  );

  // Design hygiene checks
  assert.equal(studioSrc.includes('bg-[#FDFBF7]'), false);
  assert.equal(/text-\[(9|10)px\]/.test(studioSrc), false);
});

test('Phase 32: Flagship SalahHubOverview renders all interactive reference cards, 12-hour prayer times, and working actions', async () => {
  const { formatPrayerTime12h } = await import('../components/adult/SalahHubOverview');
  assert.equal(formatPrayerTime12h('04:45'), '4:45 AM');
  assert.equal(formatPrayerTime12h('11:32'), '11:32 AM');
  assert.equal(formatPrayerTime12h('15:24'), '3:24 PM');
  assert.equal(formatPrayerTime12h('16:59'), '4:59 PM');
  assert.equal(formatPrayerTime12h('18:18'), '6:18 PM');

  const salahHubSrc = readProjectFile('src/components/adult/SalahHubOverview.tsx');
  const adultViewSrc = readProjectFile('src/components/adult/AdultModeView.tsx');

  for (const label of [
    'Next Prayer',
    'Notify Me',
    'Salah Tracker',
    'Qibla Direction',
    'Tasbih Counter',
    'Salah Reminder',
    'Set Reminder',
  ]) {
    assert.ok(salahHubSrc.includes(label), `SalahHubOverview missing required section/button: ${label}`);
  }

  assert.ok(
    adultViewSrc.includes('<SalahHubOverview') &&
      adultViewSrc.includes('Pray • Track • Be Closer to Allah') &&
      adultViewSrc.includes('salahReminderSheetOpen') &&
      adultViewSrc.includes('pb-[calc(6.75rem+env(safe-area-inset-bottom))]') &&
      adultViewSrc.includes('overflow-x-hidden'),
    'AdultModeView must mount SalahHubOverview with safe-area bottom clearance and no horizontal overflow'
  );

  // Zero-truncation & non-overlapping responsive polish assertions
  assert.equal(
    /\btruncate\b/.test(salahHubSrc),
    false,
    'SalahHubOverview must never truncate primary titles or subtitles with text ellipsis'
  );
  assert.equal(
    salahHubSrc.includes('pl-[104px]'),
    false,
    'Salah Reminder banner must use a dedicated non-overlapping illustration column instead of absolute overlay'
  );

  // Design hygiene checks
  assert.equal(salahHubSrc.includes('bg-[#FDFBF7]'), false);
  assert.equal(/text-\[(9|10)px\]/.test(salahHubSrc), false);
});

test('Phase 33: All Worship Hub & Secondary Adult screens share FlagshipScreenHeader, zero fake status bars in AdultExtraScreens, and safe-area bottom nav clearance', () => {
  const extraSrc = readProjectFile('src/components/adult/AdultExtraScreens.tsx');
  const adultViewSrc = readProjectFile('src/components/adult/AdultModeView.tsx');

  // Zero fake MobileStatusBar in AdultExtraScreens (Qibla, Tasbih, Calendar, Quizzes, Progress, Profile all upgraded)
  assert.equal(
    extraSrc.includes('<MobileStatusBar'),
    false,
    'AdultExtraScreens must no longer render legacy fake MobileStatusBar headers'
  );

  // All 6 upgraded screens use FlagshipScreenHeader with vibrant mosque arch banner (localized in Phase 50)
  for (const [legacyProp, localizedProp] of [
    ['title="Qibla"', 'title={qiblaUi.qiblaTitle}'],
    ['title="Tasbih"', 'title={tasbihUi.tasbihTitle}'],
    ['title="Islamic Calendar"', 'title={calendarUi.calendarTitle}'],
    ['title="My Progress"', 'title={progressUi.myProgressTitle}'],
    ['title="My Profile"', 'title={profileUi.myProfileTitle}'],
  ]) {
    assert.ok(
      extraSrc.includes(legacyProp) || extraSrc.includes(localizedProp),
      `AdultExtraScreens missing unified FlagshipScreenHeader for ${legacyProp}`
    );
  }

  // Duas, 99 Names, and Seerah in AdultModeView also unified onto FlagshipScreenHeader (localized in Phase 50)
  assert.ok(
    (adultViewSrc.includes('Hisn al-Muslim · Daily Supplications') ||
      adultViewSrc.includes('subtitle={deepUi.duasSubtitle}')) &&
      (adultViewSrc.includes('Asma ul-Husna · Reflect & Memorize') ||
        adultViewSrc.includes('subtitle={deepUi.names99Subtitle}')) &&
      (adultViewSrc.includes('Life & Legacy of Prophet Muhammad') ||
        adultViewSrc.includes('subtitle={deepUi.seerahSubtitle}')),
    'Duas, 99 Names, and Seerah screens must all use unified FlagshipScreenHeader'
  );
});

test('Phase 34: 100% Free Real AI Voice Recitation Coach integrates server Gemini verifier, MediaRecorder flow, zero paywall, and Weak-Ayah Auto-Tracker', async () => {
  const {
    loadWeakAyahRecords,
    recordWeakAyahCleanPass,
    recordWeakAyahMistake,
    removeWeakAyahRecord,
    WEAK_AYAH_STORAGE_KEY,
  } = await import('../services/aiVoiceRecitationCoach');

  // Verify Weak-Ayah Auto-Tracker persistence, sorting, and 2-clean-pass graduation
  const memStore = new Map<string, string>();
  const prevStorage = (globalThis as { localStorage?: Storage }).localStorage;
  (globalThis as { localStorage?: Partial<Storage> }).localStorage = {
    getItem: (k: string) => memStore.get(k) ?? null,
    setItem: (k: string, v: string) => {
      memStore.set(k, v);
    },
  };
  try {
    assert.deepEqual(loadWeakAyahRecords(), []);

    let list = recordWeakAyahMistake({
      surahNumber: 1,
      surahName: 'Al-Fatihah',
      ayahNumber: 4,
      issue: 'Watch Madd on Maliki',
    });
    assert.equal(list.length, 1);
    assert.equal(list[0].mistakeCount, 1);
    assert.ok(memStore.has(WEAK_AYAH_STORAGE_KEY));

    list = recordWeakAyahMistake({
      surahNumber: 1,
      surahName: 'Al-Fatihah',
      ayahNumber: 4,
      issue: 'Skipped word',
    });
    assert.equal(list[0].mistakeCount, 2);

    // First clean pass increments streakClean without removing yet
    const pass1 = recordWeakAyahCleanPass({ surahNumber: 1, ayahNumber: 4 });
    assert.equal(pass1.graduated, false);
    assert.equal(pass1.records[0].streakClean, 1);

    // Second clean pass graduates & clears the weak Ayah
    const pass2 = recordWeakAyahCleanPass({ surahNumber: 1, ayahNumber: 4 });
    assert.equal(pass2.graduated, true);
    assert.equal(pass2.records.length, 0);

    // Manual removal works cleanly
    recordWeakAyahMistake({ surahNumber: 112, surahName: 'Al-Ikhlas', ayahNumber: 2 });
    const afterRemove = removeWeakAyahRecord('112:2');
    assert.equal(afterRemove.length, 0);
  } finally {
    (globalThis as { localStorage?: Storage }).localStorage = prevStorage;
  }

  // Verify server.ts exposes strictly validated /api/ai/recitation-coach using free-tier gemini-4-hydrogen
  const serverSrc = readProjectFile('server.ts');
  assert.ok(
    serverSrc.includes("app.post('/api/ai/recitation-coach'") &&
      serverSrc.includes('ALLOWED_AUDIO_MIME_TYPES') &&
      serverSrc.includes('MAX_RECITATION_AUDIO_BASE64_CHARS') &&
      serverSrc.includes('ThinkingLevel.LOW') &&
      serverSrc.includes('matchedPrefixCount') &&
      serverSrc.includes('wordVerdicts'),
    'server.ts must expose strictly validated /api/ai/recitation-coach with structured Mistake-Lock schema'
  );

  // Verify RecitationPracticeStudio wires Real AI Voice Coach with 100% Free badge, MediaRecorder, Weak-Ayah Strip, and zero paywall
  const studioSrc = readProjectFile('src/components/adult/RecitationPracticeStudio.tsx');
  assert.ok(
    studioSrc.includes('100% Free · Real AI Voice Coach') &&
      studioSrc.includes('verifyRecitationAudioWithAiCoach') &&
      studioSrc.includes('MediaRecorder') &&
      studioSrc.includes('Needs Practice') &&
      studioSrc.includes('Recite & Check AI'),
    'RecitationPracticeStudio must integrate 100% Free Real AI Voice Coach and Weak-Ayah Needs Practice queue'
  );
  assert.equal(
    studioSrc.includes('subscriptionEngine') || studioSrc.includes('canUseAiTajweed'),
    false,
    'RecitationPracticeStudio must remain 100% free with zero paywall or daily limit gate'
  );
  assert.equal(studioSrc.includes('bg-[#FDFBF7]'), false);
  assert.equal(/text-\[(9|10)px\]/.test(studioSrc), false);
});

test('Phase 35: Kids 10-Min Guided Daily Quest, Parent Custom Rewards Store & Redemption Loop, and PNG Shareable Report Card', async () => {
  const {
    createParentReward,
    declineRewardRequest,
    deleteParentReward,
    fulfillParentReward,
    getNextTargetRewardForChild,
    loadParentRewardsForChild,
    requestRewardRedemption,
  } = await import('../services/parentRewardsEngine');

  const memStore = new Map<string, string>();
  const prevStorage = (globalThis as { localStorage?: Storage }).localStorage;
  (globalThis as { localStorage?: Partial<Storage> }).localStorage = {
    getItem: (k: string) => memStore.get(k) ?? null,
    setItem: (k: string, v: string) => {
      memStore.set(k, v);
    },
  };
  try {
    // Rejects invalid title & out-of-range star cost
    const badTitle = createParentReward({ childId: 'c1', title: 'A', starCost: 40 });
    assert.equal(badTitle.ok, false);
    const badCost = createParentReward({ childId: 'c1', title: 'Ice Cream', starCost: 5 });
    assert.equal(badCost.ok, false);

    // Creates valid reward for child
    const created = createParentReward({
      childId: 'c1',
      title: 'Ice Cream Night',
      iconKey: 'ice_cream',
      starCost: 40,
    });
    assert.equal(created.ok, true);
    assert.ok(created.reward);

    // Child cannot claim before reaching star target
    const tooEarly = requestRewardRedemption({
      rewardId: created.reward!.id,
      childId: 'c1',
      childStars: 25,
    });
    assert.equal(tooEarly.ok, false);

    // Next target reward reports exact remaining stars & progress
    const nextGoal = getNextTargetRewardForChild('c1', 25);
    assert.ok(nextGoal);
    assert.equal(nextGoal!.starsRemaining, 15);
    assert.equal(nextGoal!.isReadyToClaim, false);

    // Child can claim once stars >= starCost
    const claimed = requestRewardRedemption({
      rewardId: created.reward!.id,
      childId: 'c1',
      childStars: 45,
    });
    assert.equal(claimed.ok, true);
    assert.equal(claimed.rewards[0].status, 'requested');

    // Parent decline returns reward to active without deleting
    const declined = declineRewardRequest({ rewardId: created.reward!.id, childId: 'c1' });
    assert.equal(declined[0].status, 'active');

    // Re-claim and Parent fulfills
    requestRewardRedemption({ rewardId: created.reward!.id, childId: 'c1', childStars: 45 });
    const fulfilled = fulfillParentReward({ rewardId: created.reward!.id, childId: 'c1' });
    assert.equal(fulfilled.ok, true);
    assert.equal(fulfilled.reward?.status, 'fulfilled');

    // Deletion cleans list
    deleteParentReward(created.reward!.id, 'c1');
    assert.equal(loadParentRewardsForChild('c1').length, 0);
  } finally {
    (globalThis as { localStorage?: Storage }).localStorage = prevStorage;
  }

  // Verify UI wiring across KidsWorldView, GuidedTenMinQuestModal, ParentHubView, ParentCustomRewardsCard & WeeklyProgressCard
  const questModalSrc = readProjectFile('src/components/kids/GuidedTenMinQuestModal.tsx');
  const kidsSrc = readProjectFile('src/components/kids/KidsWorldView.tsx');
  const planCardSrc = readProjectFile('src/components/kids/DailyTarbiyahPlanCard.tsx');
  const rewardsCardSrc = readProjectFile('src/components/parent/ParentCustomRewardsCard.tsx');
  const parentHubSrc = readProjectFile('src/components/parent/ParentHubView.tsx');
  const weeklyCardSrc = readProjectFile('src/components/parent/WeeklyProgressCard.tsx');

  assert.ok(
    questModalSrc.includes('10-Minute Guided Quest') &&
      questModalSrc.includes('Step 1 · 3 min · Quran Time') &&
      questModalSrc.includes('Step 2 · 2 min · Sunnah Dua') &&
      questModalSrc.includes('Mini Islamic Quiz') &&
      questModalSrc.includes('Choose Today’s Sunnah Good Deed'),
    'GuidedTenMinQuestModal must deliver all 4 interactive guided steps'
  );
  assert.ok(
    planCardSrc.includes('Start 10-Min Guided Quest') &&
      kidsSrc.includes('<GuidedTenMinQuestModal') &&
      kidsSrc.includes('requestRewardRedemption'),
    'Kids Home & DailyTarbiyahPlanCard must wire 1-tap Guided 10-Min Quest and Family Reward redemption'
  );
  assert.ok(
    rewardsCardSrc.includes('Family Rewards Store') &&
      parentHubSrc.includes('<ParentCustomRewardsCard') &&
      weeklyCardSrc.includes('renderWeeklyReportCardPngBlob') &&
      weeklyCardSrc.includes('Save PNG Report'),
    'Parent Hub must wire ParentCustomRewardsCard and PNG Shareable Report Card'
  );

  // Design hygiene checks on all newly created/updated components
  for (const [name, src] of [
    ['GuidedTenMinQuestModal', questModalSrc],
    ['ParentCustomRewardsCard', rewardsCardSrc],
    ['WeeklyProgressCard', weeklyCardSrc],
  ]) {
    assert.equal(src.includes('bg-[#FDFBF7]'), false, `${name} must not use bg-[#FDFBF7]`);
    assert.equal(/text-\[(9|10)px\]/.test(src), false, `${name} must not use 9px/10px micro-text`);
  }
});

test('Phase 36: Adult Home 1-Tap Free AI Voice Coach Spotlight & Shared Family Barakah Bridge (Adult <-> Kids)', async () => {
  const {
    computeFamilyBarakahStreak,
    getTodaysFamilyChallenge,
    isAdultFamilyBarakahDone,
    isChildFamilyBarakahDone,
    markChildFamilyBarakahDone,
    toggleAdultFamilyBarakah,
  } = await import('../services/familyBarakahEngine');

  const memStore = new Map<string, string>();
  const prevStorage = (globalThis as { localStorage?: Storage }).localStorage;
  (globalThis as { localStorage?: Partial<Storage> }).localStorage = {
    getItem: (k: string) => memStore.get(k) ?? null,
    setItem: (k: string, v: string) => {
      memStore.set(k, v);
    },
  };

  try {
    // Deterministic daily Sunnah challenge matches for same date
    const chA = getTodaysFamilyChallenge('2026-11-25');
    const chB = getTodaysFamilyChallenge('2026-11-25');
    assert.equal(chA.id, chB.id);
    assert.ok(chA.title.length > 5 && chA.kidsPrompt.length > 5);

    // Day 1: Parent checks off first -> not together yet
    const day1Parent = toggleAdultFamilyBarakah('2026-11-24');
    assert.equal(day1Parent.adultDone, true);
    assert.equal(day1Parent.completedTogetherToday, false);
    assert.equal(isAdultFamilyBarakahDone(day1Parent.state, '2026-11-24'), true);

    // Day 1: Child finishes -> together! Streak becomes 1
    const day1Child = markChildFamilyBarakahDone('c1', '2026-11-24');
    assert.equal(day1Child.completedTogetherToday, true);
    assert.equal(day1Child.newlyCompletedTogether, true);
    assert.equal(isChildFamilyBarakahDone(day1Child.state, 'c1', '2026-11-24'), true);
    assert.equal(
      computeFamilyBarakahStreak(day1Child.state.completedTogetherDates, '2026-11-25'),
      1,
      'Yesterday completion must keep streak alive while today is still in progress'
    );

    // Day 2: Both finish -> Streak grows to 2
    markChildFamilyBarakahDone('c1', '2026-11-25');
    const day2Parent = toggleAdultFamilyBarakah('2026-11-25');
    assert.equal(day2Parent.completedTogetherToday, true);
    assert.equal(day2Parent.newlyCompletedTogether, true);
    assert.equal(
      computeFamilyBarakahStreak(day2Parent.state.completedTogetherDates, '2026-11-25'),
      2
    );

    // Unchecking parent on Day 2 drops Day 2 from together dates cleanly
    const day2Uncheck = toggleAdultFamilyBarakah('2026-11-25');
    assert.equal(day2Uncheck.adultDone, false);
    assert.equal(day2Uncheck.completedTogetherToday, false);
    assert.equal(
      computeFamilyBarakahStreak(day2Uncheck.state.completedTogetherDates, '2026-11-25'),
      1
    );
  } finally {
    (globalThis as { localStorage?: Storage }).localStorage = prevStorage;
  }

  // Verify UI integration across AdultFamilyAndAiCoachSection, AdultHomeDashboard, AdultModeView & KidsWorldView
  const sectionSrc = readProjectFile('src/components/adult/AdultFamilyAndAiCoachSection.tsx');
  const homeSrc = readProjectFile('src/components/adult/AdultHomeDashboard.tsx');
  const adultModeSrc = readProjectFile('src/components/adult/AdultModeView.tsx');
  const kidsSrc = readProjectFile('src/components/kids/KidsWorldView.tsx');

  assert.ok(
    sectionSrc.includes('100% Free · AI Voice Coach') &&
      sectionSrc.includes("Today&apos;s Family Barakah") &&
      sectionSrc.includes('loadWeakAyahRecords') &&
      sectionSrc.includes('toggleAdultFamilyBarakah') &&
      sectionSrc.includes('loadAllParentRewards'),
    'AdultFamilyAndAiCoachSection must surface Free AI Voice Coach, Weak Ayahs, Family Barakah toggle & Parent Hub alerts'
  );
  assert.ok(
    homeSrc.includes('<AdultFamilyAndAiCoachSection') &&
      adultModeSrc.includes('<RecitationPracticeModal') &&
      adultModeSrc.includes('onOpenAiVoiceCoach'),
    'AdultHomeDashboard & AdultModeView must wire 1-tap Free AI Voice Coach modal and Family Barakah Bridge'
  );
  assert.ok(
    kidsSrc.includes('markChildFamilyBarakahDone') &&
      kidsSrc.includes('getTodaysFamilyChallenge'),
    'KidsWorldView family_challenge must synchronize with the shared Family Barakah Engine'
  );

  // Design hygiene checks
  assert.equal(sectionSrc.includes('bg-[#FDFBF7]'), false, 'AdultFamilyAndAiCoachSection must not use bg-[#FDFBF7]');
  assert.equal(/text-\[(9|10)px\]/.test(sectionSrc), false, 'AdultFamilyAndAiCoachSection must not use 9px/10px micro-text');
  assert.equal(sectionSrc.includes('animate-pulse'), false, 'AdultFamilyAndAiCoachSection must not use decorative animate-pulse');
});

test('Phase 37: Framer Motion Confetti & Stars Shower Celebration triggers on Kids quest completions', async () => {
  const { generateCelebrationParticles } = await import(
    '../components/kids/QuestStarsShowerCelebration'
  );

  // 1. Deterministic particle generation & scaling between step and grand intensities
  const stepA = generateCelebrationParticles(1, 'step');
  const stepB = generateCelebrationParticles(1, 'step');
  const grand = generateCelebrationParticles(2, 'grand');

  assert.deepEqual(stepA, stepB, 'Particle generation must be deterministic for a given burstId');
  assert.ok(grand.length > stepA.length, 'Grand quest celebration must emit more particles than a single step');
  assert.ok(
    grand.some((p) => p.layer === 'shower') &&
      grand.some((p) => p.layer === 'cannon_left') &&
      grand.some((p) => p.layer === 'cannon_right'),
    'Celebration must include both top-down Stars Shower and twin Confetti Cannons'
  );
  assert.ok(
    grand.some((p) => p.shape === 'star') &&
      grand.some((p) => p.shape === 'rub_star') &&
      grand.some((p) => p.shape === 'crescent') &&
      grand.some((p) => p.shape === 'confetti' || p.shape === 'ribbon'),
    'Celebration must mix golden stars, geometric stars, crescents, and colorful confetti'
  );
  for (const p of grand) {
    assert.ok(p.startXPercent >= 0 && p.startXPercent <= 100, 'Particle X must stay within viewport');
    assert.ok(p.duration > 0 && p.delay >= 0, 'Particle timing must be valid');
  }

  // 2. Verify Framer Motion usage, reduced-motion compliance & wiring in KidsWorldView + GuidedTenMinQuestModal
  const showerSrc = readProjectFile('src/components/kids/QuestStarsShowerCelebration.tsx');
  const kidsSrc = readProjectFile('src/components/kids/KidsWorldView.tsx');
  const guidedSrc = readProjectFile('src/components/kids/GuidedTenMinQuestModal.tsx');

  assert.ok(
    showerSrc.includes("from 'motion/react'") &&
      showerSrc.includes('AnimatePresence') &&
      showerSrc.includes('useReducedMotion'),
    'QuestStarsShowerCelebration must use Framer Motion with reduced-motion support'
  );
  assert.ok(
    kidsSrc.includes('<QuestStarsShowerCelebration') &&
      kidsSrc.includes('prevQuestStepsRef') &&
      guidedSrc.includes('<QuestStarsShowerCelebration') &&
      guidedSrc.includes("fireGuidedShower('grand')"),
    'Both KidsWorldView and GuidedTenMinQuestModal must trigger QuestStarsShowerCelebration on quest completion'
  );

  // Design hygiene checks
  assert.equal(showerSrc.includes('bg-[#FDFBF7]'), false, 'QuestStarsShowerCelebration must not use bg-[#FDFBF7]');
  assert.equal(/text-\[(9|10)px\]/.test(showerSrc), false, 'QuestStarsShowerCelebration must not use 9px/10px micro-text');
  assert.equal(showerSrc.includes('animate-pulse'), false, 'QuestStarsShowerCelebration must not use animate-pulse');
});

test('Phase 38: Tarbiyah Plus Suite (Hero Bedtime Stories, Safe Ask Islam + Dinner Guide, Madrasah Hifz Voice Check-in & Printable Kits)', async () => {
  const {
    approveMadrasahCheckin,
    assignMadrasahHomework,
    buildPersonalizedHeroStory,
    canCreateFreeHeroStory,
    getActiveMadrasahAssignmentForChild,
    getAgeTierFromAge,
    HERO_STORY_THEMES,
    loadChildAskedQuestionsLog,
    loadSavedHeroStories,
    PRINTABLE_KITS_CATALOG,
    recordChildAskedQuestion,
    SAFE_KIDS_ISLAMIC_QA,
    saveHeroStory,
    searchSafeKidsQA,
    submitMadrasahVoiceCheckin,
    toggleAskedQuestionDiscussed,
  } = await import('../services/tarbiyahPlusEngine');

  const memStore = new Map<string, string>();
  const prevStorage = (globalThis as { localStorage?: Storage }).localStorage;
  (globalThis as { localStorage: Storage }).localStorage = {
    get length() {
      return memStore.size;
    },
    clear: () => memStore.clear(),
    getItem: (k: string) => (memStore.has(k) ? memStore.get(k)! : null),
    key: (i: number) => Array.from(memStore.keys())[i] ?? null,
    removeItem: (k: string) => {
      memStore.delete(k);
    },
    setItem: (k: string, v: string) => {
      memStore.set(k, v);
    },
  };

  try {
    // 1. Personalized Child-as-Hero Bedtime Stories + ethical 2-free quota
    assert.ok(HERO_STORY_THEMES.length >= 8, 'Must provide 8 real-life parenting story themes');
    assert.equal(canCreateFreeHeroStory(false).allowed, true);
    const s1 = buildPersonalizedHeroStory({
      childId: 'c_ayla',
      childName: 'Ayla',
      themeId: 'fear_of_dark',
    });
    assert.ok(s1.title.includes('Ayla') && s1.chapters.length === 4, 'Hero story must personalize child name across 4 chapters');
    saveHeroStory(s1);
    const s2 = buildPersonalizedHeroStory({
      childId: 'c_ayla',
      childName: 'Ayla',
      themeId: 'sharing_kindness',
    });
    saveHeroStory(s2);
    assert.equal(loadSavedHeroStories('c_ayla').length, 2);
    assert.equal(canCreateFreeHeroStory(false).allowed, false, '3rd story requires Family+');
    assert.equal(canCreateFreeHeroStory(true).allowed, true, 'Family+ unlocks unlimited Hero Stories');

    // 2. Safe Kids Ask About Islam + Parent Dinner-Table Guide Log
    assert.ok(SAFE_KIDS_ISLAMIC_QA.length >= 12, 'Must ship curated safe Islamic Q&A library');
    assert.equal(getAgeTierFromAge(4), '3-5');
    assert.equal(getAgeTierFromAge(7), '6-8');
    assert.equal(getAgeTierFromAge(10), '9-12');
    const jannahMatches = searchSafeKidsQA('animals jannah');
    assert.ok(jannahMatches.length >= 1, 'Keyword search must find Jannah animals answer');
    recordChildAskedQuestion({
      childId: 'c_ayla',
      childName: 'Ayla',
      qa: jannahMatches[0],
    });
    const logs = loadChildAskedQuestionsLog('c_ayla');
    assert.equal(logs.length, 1);
    assert.equal(logs[0].discussedByParent, false);
    const toggled = toggleAskedQuestionDiscussed(logs[0].id);
    assert.equal(toggled[0].discussedByParent, true);

    // 3. Madrasah Hifz Homework -> Child Voice Check-in -> Parent Approval
    const assigned = assignMadrasahHomework({
      childId: 'c_ayla',
      surahNumber: 107,
      surahName: 'Surah Al-Ma’un',
      startAyah: 1,
      endAyah: 4,
      dueLabel: 'This Friday',
      bonusStars: 20,
      parentNote: 'Listen 3 times then record!',
    });
    assert.equal(getActiveMadrasahAssignmentForChild('c_ayla').surahNumber, 107);
    const submitted = submitMadrasahVoiceCheckin({
      assignment: assigned,
      durationSec: 18,
      audioDataUrl: 'data:audio/webm;base64,AAAA',
      selfRating: 'proud',
    });
    assert.equal(submitted.status, 'submitted');
    const approved = approveMadrasahCheckin(submitted.id);
    assert.ok(approved && approved.status === 'approved' && approved.bonusStars === 20);

    // 4. Printable Kits Catalog
    assert.equal(PRINTABLE_KITS_CATALOG.length, 3);
    assert.equal(PRINTABLE_KITS_CATALOG[0].freeTier, true);
  } finally {
    (globalThis as { localStorage?: Storage }).localStorage = prevStorage;
  }

  // Verify clean UI wiring & design hygiene across all 4 new components + ParentHub + KidsWorldView
  const heroModalSrc = readProjectFile('src/components/kids/PersonalizedHeroStoryModal.tsx');
  const askModalSrc = readProjectFile('src/components/kids/SafeKidsAskIslamModal.tsx');
  const hifzModalSrc = readProjectFile('src/components/kids/MadrasahHifzCheckinModal.tsx');
  const studioSrc = readProjectFile('src/components/parent/ParentTarbiyahStudioSection.tsx');
  const parentHubSrc = readProjectFile('src/components/parent/ParentHubView.tsx');
  const kidsSrc = readProjectFile('src/components/kids/KidsWorldView.tsx');

  assert.ok(
    parentHubSrc.includes('<ParentTarbiyahStudioSection') &&
      kidsSrc.includes('<PersonalizedHeroStoryModal') &&
      kidsSrc.includes('<SafeKidsAskIslamModal') &&
      kidsSrc.includes('<MadrasahHifzCheckinModal'),
    'ParentHubView and KidsWorldView must cleanly wire all 4 Tarbiyah Plus Studios'
  );

  for (const [name, src] of [
    ['PersonalizedHeroStoryModal', heroModalSrc],
    ['SafeKidsAskIslamModal', askModalSrc],
    ['MadrasahHifzCheckinModal', hifzModalSrc],
    ['ParentTarbiyahStudioSection', studioSrc],
  ]) {
    assert.equal(src.includes('bg-[#FDFBF7]'), false, `${name} must not use bg-[#FDFBF7]`);
    assert.equal(/text-\[(9|10)px\]/.test(src), false, `${name} must not use 9px/10px micro-text`);
    assert.equal(src.includes('animate-pulse'), false, `${name} must not use decorative animate-pulse`);
  }
});

test('Phase 39: 6-Item Kids & Adult Flagship Polish (Salah Postures, Duas 3x Mastery, Emerald-Gold Headers, Mushaf Swipe/OLED/Loop, AI Coach Tap-to-Hear, Salah Ring & Qibla Lock)', () => {
  const postureSrc = readProjectFile('src/components/kids/SalahPostureGuide.tsx');
  const kidsSrc = readProjectFile('src/components/kids/KidsWorldView.tsx');
  const mushafSrc = readProjectFile('src/components/adult/QuranMushafView.tsx');
  const coachSrc = readProjectFile('src/components/adult/RecitationPracticeStudio.tsx');
  const salahHubSrc = readProjectFile('src/components/adult/SalahHubOverview.tsx');
  const extraSrc = readProjectFile('src/components/adult/AdultExtraScreens.tsx');
  const pwaSrc = readProjectFile('src/components/pwa/PWAComponents.tsx');

  // 1. Kids Salah Posture Guide + Progress Timeline + Simplified Posture Checklist + Slow Audio Mode
  assert.ok(
    postureSrc.includes('SALAH_POSTURE_META') &&
      postureSrc.includes('simpleSteps:') &&
      postureSrc.includes('Posture 4 · Ruku') &&
      postureSrc.includes('Posture 5 · Sujud') &&
      postureSrc.includes('isGirlProfile') &&
      kidsSrc.includes('<SalahPostureGuide') &&
      kidsSrc.includes('Namaz Progress Timeline') &&
      kidsSrc.includes('role="progressbar"') &&
      kidsSrc.includes('aria-label="Salah Steps Timeline"') &&
      kidsSrc.includes('Slow Audio Mode') &&
      kidsSrc.includes('role="switch"') &&
      kidsSrc.includes('postureInfo.simpleSteps.map'),
    'Salah for Kids must include progress timeline bar, simplified posture checklist, and Slow Audio Mode switch'
  );

  // 2. Kids Duas Situation Filters + 3x Recite Mastery Ring
  assert.ok(
    kidsSrc.includes('aria-label="Dua Situations"') &&
      kidsSrc.includes('Recite 3 Times to Master') &&
      kidsSrc.includes('MashaAllah! 3x Dua Mastered!'),
    'Kids Duas must include situation quick filters and 3x Recite Mastery ring triggering Stars Shower'
  );

  // 3. Kids Progress, Needs Practice & Badges Unified Emerald-Gold Headers
  assert.ok(
    kidsSrc.includes('My Progress (Kids) — Unified Emerald-Gold Storybook Header') &&
      kidsSrc.includes("Let's Practice! — Unified Emerald-Gold Storybook Header") &&
      kidsSrc.includes('My Badges — Unified Emerald-Gold Trophy Case Header'),
    'Kids Progress, Needs Practice, and Badges must share the unified Emerald-Gold storybook header'
  );

  // 4. Adult Quran Mushaf Swipe + OLED Theme + Ayah Repeat Loop Bar
  assert.ok(
    mushafSrc.includes('onTouchStart={handleTouchStartMushaf}') &&
      mushafSrc.includes('onTouchEnd={handleTouchEndMushaf}') &&
      mushafSrc.includes("id: 'oled'") &&
      mushafSrc.includes('aria-label="Ayah Repeat Loop Mode"') &&
      mushafSrc.includes('audioManager.playAyahRange'),
    'Adult Quran Mushaf Reader must support touch swipe page-turn, OLED Tahajjud theme, and 1x/3x/5x/∞ repeat loop'
  );

  // 5. Adult AI Voice Coach Tap-to-Hear Mistake Words & Accuracy Summary Card
  assert.ok(
    coachSrc.includes('aria-label="AI Recitation Accuracy Summary"') &&
      coachSrc.includes('Tap any highlighted word to hear Qari pronunciation') &&
      coachSrc.includes('handlePlayAyahQari(aiFeedback.ayahNumber)'),
    'AI Voice Recitation Coach must provide clickable Qari pronunciation on flagged words and Accuracy % Summary Card'
  );

  // 6. Adult Salah Daily Progress Ring & Qibla Haptic Lock
  assert.ok(
    salahHubSrc.includes('Daily Salah progress') &&
      extraSrc.includes('prevQiblaAlignedRef') &&
      extraSrc.includes('Locked on Qibla ✓'),
    'Salah Hub must show circular Daily 5/5 progress ring and Qibla must trigger haptic lock on alignment'
  );

  // 7. Root Layout & Global CSS Safe-Area Insets + Zero Hardcoded 9:41 / 9:31 Mockup Props
  const appSrc = readProjectFile('src/App.tsx');
  const cssSrc = readProjectFile('src/index.css');
  const adultViewSrc = readProjectFile('src/components/adult/AdultModeView.tsx');
  const adultDesignSrc = readProjectFile('src/components/adult/AdultDesignSystem.tsx');

  assert.ok(
    pwaSrc.includes('pt-[env(safe-area-inset-top)]') &&
      !pwaSrc.includes('time?: string') &&
      cssSrc.includes('--safe-top: env(safe-area-inset-top, 0px)') &&
      cssSrc.includes('.safe-area-top') &&
      appSrc.includes('safe-area-x'),
    'Root layout, CSS, and SafeAreaTopSpacer must implement env(safe-area-inset-top) without hardcoded mockup props'
  );

  for (const [name, src] of [
    ['KidsWorldView', kidsSrc],
    ['AdultModeView', adultViewSrc],
    ['AdultDesignSystem', adultDesignSrc],
    ['PWAComponents', pwaSrc],
  ]) {
    assert.equal(src.includes('time="9:41"'), false, `${name} must not contain time="9:41" mockup`);
    assert.equal(src.includes('time="9:31"'), false, `${name} must not contain time="9:31" mockup`);
  }

  // Design hygiene for new SalahPostureGuide component
  assert.equal(postureSrc.includes('bg-[#FDFBF7]'), false);
  assert.equal(/text-\[(9|10)px\]/.test(postureSrc), false);
  assert.equal(postureSrc.includes('animate-pulse'), false);
});

test('Phase 40: Adult 4 Flagship Problem-Solvers (Salah Khushu, Heart Rescue, Busy-Day Micro-Wird & Namaz Top-10 Spaced Revision)', async () => {
  const {
    SALAH_KHUSHU_SECTIONS,
    HEART_RESCUE_MOODS,
    MICRO_WIRD_PRESETS,
    NAMAZ_TOP_10_SURAHS,
    computeNextRevisionIntervalDays,
    getDueNamazRevisionSurahs,
    loadMicroWirdLog,
    loadNamazSurahMastery,
    loadSalahKhushuMasteredIds,
    markNamazSurahPracticed,
    recordMicroWirdCompletion,
    toggleSalahKhushuMastered,
  } = await import('../services/adultProblemSolversEngine');

  assert.equal(SALAH_KHUSHU_SECTIONS.length, 6, 'Salah Khushu Explorer must cover all 6 daily Salah recitations');
  for (const sec of SALAH_KHUSHU_SECTIONS) {
    assert.ok(sec.words.length >= 3, `Section ${sec.id} must have interactive word-by-word tokens`);
    for (const w of sec.words) {
      assert.ok(w.arabic && w.en && w.hi && w.ur, 'Every word token must carry EN/HI/UR meaning');
    }
  }
  assert.equal(HEART_RESCUE_MOODS.length, 6, 'Heart Rescue must provide 6 real-life emotional states');
  assert.equal(MICRO_WIRD_PRESETS.length, 3, 'Busy-Day Micro-Wird must provide 3m/5m/10m options');
  assert.equal(NAMAZ_TOP_10_SURAHS.length, 11, 'Namaz Mastery must cover Al-Fatiha + last 10 Surahs');

  // Spaced revision interval curve (<85% -> 1d, 85-94% -> 3d, >=95% -> 7d)
  assert.equal(computeNextRevisionIntervalDays(72), 1);
  assert.equal(computeNextRevisionIntervalDays(89), 3);
  assert.equal(computeNextRevisionIntervalDays(96), 7);

  const memStore = new Map<string, string>();
  const prevStorage = (globalThis as { localStorage?: Storage }).localStorage;
  (globalThis as { localStorage?: Partial<Storage> }).localStorage = {
    getItem: (k: string) => memStore.get(k) ?? null,
    setItem: (k: string, v: string) => {
      memStore.set(k, v);
    },
  };

  try {
    // 1. Salah Khushu mastery persistence
    assert.deepEqual(loadSalahKhushuMasteredIds(), []);
    const afterAdd = toggleSalahKhushuMastered('fatiha');
    assert.deepEqual(afterAdd, ['fatiha']);
    const afterRemove = toggleSalahKhushuMastered('fatiha');
    assert.deepEqual(afterRemove, []);

    // 2. Micro-Wird daily log persistence
    const testDate = new Date(Date.UTC(2026, 10, 25, 12, 0, 0));
    const afterWird = recordMicroWirdCompletion('5min', testDate);
    assert.equal(afterWird.lastPresetId, '5min');
    assert.equal(afterWird.totalSessions, 1);
    assert.ok(afterWird.completedDates.length === 1);
    assert.equal(loadMicroWirdLog().totalSessions, 1);

    // 3. Namaz Surah spaced revision persistence & due-queue filtering
    const map1 = markNamazSurahPracticed(112, 78, testDate);
    assert.equal(map1[112].intervalDays, 1);
    assert.equal(map1[112].bestScorePct, 78);
    assert.equal(
      getDueNamazRevisionSurahs(map1, testDate).length,
      1,
      'Surah with <85% score must immediately appear in the revision queue'
    );

    const nextDay = new Date(testDate.getTime() + 25 * 60 * 60 * 1000);
    const map2 = markNamazSurahPracticed(112, 97, nextDay);
    assert.equal(map2[112].intervalDays, 7);
    assert.equal(map2[112].bestScorePct, 97);
    assert.equal(
      getDueNamazRevisionSurahs(map2, nextDay).length,
      0,
      'Mastered Surah (>=95%) should not be due immediately'
    );
    const eightDaysLater = new Date(nextDay.getTime() + 8 * 24 * 60 * 60 * 1000);
    assert.equal(
      getDueNamazRevisionSurahs(map2, eightDaysLater).length,
      1,
      'Mastered Surah must become due again after 7-day spaced interval'
    );
    assert.equal(loadNamazSurahMastery()[112].intervalDays, 7);
  } finally {
    (globalThis as { localStorage?: Storage }).localStorage = prevStorage;
  }

  // Verify wiring into existing Adult screens & AI Coach
  const adultViewSrc = readProjectFile('src/components/adult/AdultModeView.tsx');
  const quranListSrc = readProjectFile('src/components/adult/AdultQuranListScreen.tsx');
  const coachSrc = readProjectFile('src/components/adult/RecitationPracticeStudio.tsx');
  const khushuSrc = readProjectFile('src/components/adult/SalahKhushuExplorerCard.tsx');
  const heartSrc = readProjectFile('src/components/adult/HeartRescueCard.tsx');
  const wirdSrc = readProjectFile('src/components/adult/BusyDayMicroWirdCard.tsx');
  const masterySrc = readProjectFile('src/components/adult/NamazSurahMasteryCard.tsx');

  assert.ok(
    adultViewSrc.includes('<SalahKhushuExplorerCard') &&
      adultViewSrc.includes('<HeartRescueCard') &&
      adultViewSrc.includes('<NamazSurahMasteryCard'),
    'AdultModeView must mount SalahKhushuExplorerCard, HeartRescueCard, and NamazSurahMasteryCard'
  );
  assert.ok(
    quranListSrc.includes('<BusyDayMicroWirdCard'),
    'AdultQuranListScreen must mount BusyDayMicroWirdCard'
  );
  assert.ok(
    coachSrc.includes('markNamazSurahPracticed') &&
      masterySrc.includes('ilmizo:namaz-mastery-updated'),
    'RecitationPracticeStudio must auto-sync Namaz Surah scores into NamazSurahMasteryCard'
  );

  // Design hygiene checks across all 4 new components
  for (const [name, src] of [
    ['SalahKhushuExplorerCard', khushuSrc],
    ['HeartRescueCard', heartSrc],
    ['BusyDayMicroWirdCard', wirdSrc],
    ['NamazSurahMasteryCard', masterySrc],
  ]) {
    assert.equal(src.includes('bg-[#FDFBF7]'), false, `${name} must not use bg-[#FDFBF7]`);
    assert.equal(/text-\[(9|10)px\]/.test(src), false, `${name} must not use 9px/10px micro-text`);
    assert.equal(src.includes('animate-pulse'), false, `${name} must not use animate-pulse`);
    assert.equal(/<select[\s>]/.test(src), false, `${name} must not use native <select>`);
  }
});

test('Phase 41: Interactive Salah Khushu Mode & 100% Real Human/Qari Audio (Zero Robotic Browser TTS)', async () => {
  const { SALAH_KHUSHU_SECTIONS, HEART_RESCUE_MOODS } = await import(
    '../services/adultProblemSolversEngine'
  );
  const {
    SALAH_KHUSHU_HUMAN_AUDIO_MAP,
    HEART_RESCUE_DUA_HUMAN_AUDIO_MAP,
    KIDS_SALAH_STEP_HUMAN_AUDIO_MAP,
  } = await import('../services/realHumanArabicAudioService');

  // 1. Every Al-Fatiha word maps to an exact official Quran.com Real Qari WBW MP3
  const fatiha = SALAH_KHUSHU_SECTIONS.find((s) => s.id === 'fatiha');
  assert.ok(fatiha && fatiha.words.length === 16, 'Al-Fatiha Khushu must include all 16 words cleanly');
  for (const w of fatiha.words) {
    assert.ok(
      typeof w.wbwWordPath === 'string' && w.wbwWordPath.startsWith('wbw/001_'),
      `Al-Fatiha word "${w.translit}" must map to official Quran.com WBW MP3`
    );
  }

  // 2. Every Salah Khushu section, Heart Rescue mood, and Kids Salah step has an authentic human recording
  for (const sec of SALAH_KHUSHU_SECTIONS) {
    assert.ok(
      Boolean(SALAH_KHUSHU_HUMAN_AUDIO_MAP[sec.id]),
      `Salah Khushu section "${sec.id}" must have authentic human Qari / Hisn audio mapping`
    );
  }
  for (const mood of HEART_RESCUE_MOODS) {
    const entry = HEART_RESCUE_DUA_HUMAN_AUDIO_MAP[mood.id];
    assert.ok(
      entry && entry.mp3Url.startsWith('https://'),
      `Heart Rescue mood "${mood.id}" must map to authentic human MP3 audio`
    );
  }
  for (let step = 1; step <= 6; step += 1) {
    const entry = KIDS_SALAH_STEP_HUMAN_AUDIO_MAP[step];
    assert.ok(
      entry && entry.mp3Url.startsWith('https://'),
      `Kids Salah step ${step} must map to authentic human MP3 audio`
    );
  }

  // 3. Static verification: Interactive Salah Khushu Mode trigger + ZERO robotic browser speakText
  const khushuSrc = readProjectFile('src/components/adult/SalahKhushuExplorerCard.tsx');
  const heartSrc = readProjectFile('src/components/adult/HeartRescueCard.tsx');
  const realAudioSrc = readProjectFile('src/services/realHumanArabicAudioService.ts');
  const kidsSrc = readProjectFile('src/components/kids/KidsWorldView.tsx');

  assert.ok(
    khushuSrc.includes('aria-label="Select a Salah Surah or Dua"') &&
      khushuSrc.includes('playSalahKhushuWordRealAudio') &&
      khushuSrc.includes('playSalahKhushuSectionRealAudio') &&
      khushuSrc.includes('0.75x Slow Audio') &&
      khushuSrc.includes('One-Line Spiritual Khushu Tip'),
    'SalahKhushuExplorerCard must trigger Khushu Mode on Surah/Dua selection with slow real audio & 1-line spiritual tip'
  );

  assert.equal(
    khushuSrc.includes('speakText'),
    false,
    'SalahKhushuExplorerCard must NEVER invoke robotic browser speakText'
  );
  assert.equal(
    heartSrc.includes('speakText'),
    false,
    'HeartRescueCard must NEVER invoke robotic browser speakText'
  );
  assert.ok(
    heartSrc.includes('playHeartRescueHumanDuaAudio'),
    'HeartRescueCard must play authentic human Dua audio'
  );
  assert.equal(
    realAudioSrc.includes('speakText') || realAudioSrc.includes('allowTtsFallback: true'),
    false,
    'realHumanArabicAudioService must strictly disallow robotic browser TTS fallback'
  );
  assert.ok(
    kidsSrc.includes('playKidsSalahStepHumanAudio') &&
      kidsSrc.includes('playStudioArabicPhraseWithoutRobotTts') &&
      !kidsSrc.includes('kids-salah-step-'),
    'KidsWorldView Salah & Arabic audio must use real human Qari / Studio Ustad audio instead of robotic speakText'
  );
});

test('Phase 42: AI Voice Coach 2s Auto-Stop & My Voice vs Qari Compare + Zero Robotic TTS in Kids Ask Islam & Hero Stories', () => {
  const coachSrc = readProjectFile('src/components/adult/RecitationPracticeStudio.tsx');
  const askSrc = readProjectFile('src/components/kids/SafeKidsAskIslamModal.tsx');
  const heroSrc = readProjectFile('src/components/kids/PersonalizedHeroStoryModal.tsx');
  const kidsSrc = readProjectFile('src/components/kids/KidsWorldView.tsx');
  const realAudioSrc = readProjectFile('src/services/realHumanArabicAudioService.ts');

  // 1. AI Voice Coach: 2-second silence auto-stop & My Voice vs Qari side-by-side playback
  assert.ok(
    coachSrc.includes('autoStopOnSilence') &&
      coachSrc.includes('Auto-Stop on 2s Silence') &&
      coachSrc.includes('nowTs - lastSpeechTimestampRef.current >= 2000') &&
      coachSrc.includes('aria-label="Compare My Voice vs Qari Playback"') &&
      coachSrc.includes('Compare: Me → Qari') &&
      coachSrc.includes('URL.revokeObjectURL'),
    'RecitationPracticeStudio must support 2s auto-silence stop and My Voice vs Qari side-by-side comparison with URL cleanup'
  );

  // 2. Remaining Kids Modals & Helper: Studio Storyteller/Teacher human narration, ZERO robotic speakText
  assert.ok(
    realAudioSrc.includes('export async function playKidsStudioHumanNarration') &&
      askSrc.includes('playKidsStudioHumanNarration') &&
      heroSrc.includes('playKidsStudioHumanNarration') &&
      kidsSrc.includes('playKidsStudioHumanNarration'),
    'SafeKidsAskIslamModal, PersonalizedHeroStoryModal, and KidsWorldView must use playKidsStudioHumanNarration'
  );
  assert.equal(askSrc.includes('speakText'), false, 'SafeKidsAskIslamModal must not call robotic speakText');
  assert.equal(heroSrc.includes('speakText'), false, 'PersonalizedHeroStoryModal must not call robotic speakText');

  // 3. Design hygiene checks
  for (const [name, src] of [
    ['SafeKidsAskIslamModal', askSrc],
    ['PersonalizedHeroStoryModal', heroSrc],
  ]) {
    assert.equal(src.includes('bg-[#FDFBF7]'), false, `${name} must not use bg-[#FDFBF7]`);
    assert.equal(/text-\[(9|10)px\]/.test(src), false, `${name} must not use 9px/10px micro-text`);
    assert.equal(src.includes('animate-pulse'), false, `${name} must not use animate-pulse`);
  }
});

test('Phase 43: Salah Focus & App-Pause Mode (Focus Sanctuary, Mindful 3x Dhikr Exit Gate, Before-I-Scroll Gate & Streaks)', async () => {
  const {
    DISTRACTION_APP_PRESETS,
    PRE_SALAH_DHIKR_PROMPTS,
    computeSalahFocusStreak,
    loadSalahFocusState,
    recordSalahFocusSession,
    recordScrollPauseVictory,
    saveSalahFocusSettings,
  } = await import('../services/salahFocusEngine');

  assert.ok(DISTRACTION_APP_PRESETS.length >= 6, 'Must offer at least 6 common distraction app presets');
  assert.ok(PRE_SALAH_DHIKR_PROMPTS.length >= 4, 'Must include authentic pre-Salah Dhikr prompts');

  const memStore = new Map<string, string>();
  const prevStorage = (globalThis as { localStorage?: Storage }).localStorage;
  (globalThis as { localStorage?: Partial<Storage> }).localStorage = {
    getItem: (k: string) => memStore.get(k) ?? null,
    setItem: (k: string, v: string) => {
      memStore.set(k, v);
    },
  };

  try {
    const initial = loadSalahFocusState();
    assert.equal(initial.durationMinutes, 10);
    assert.equal(initial.mindfulExitGateEnabled, true);

    const updatedSettings = saveSalahFocusSettings({
      durationMinutes: 15,
      preSalahLeadMinutes: 5,
      pausedAppIds: ['instagram', 'youtube'],
    });
    assert.equal(updatedSettings.durationMinutes, 15);
    assert.equal(updatedSettings.preSalahLeadMinutes, 5);
    assert.deepEqual(updatedSettings.pausedAppIds, ['instagram', 'youtube']);

    const day1 = new Date(2026, 10, 25, 13, 0, 0);
    const day2 = new Date(2026, 10, 26, 13, 0, 0);
    recordSalahFocusSession(15, day1);
    const afterDay2 = recordScrollPauseVictory(day2);
    assert.equal(afterDay2.totalFocusMinutes, 15);
    assert.equal(afterDay2.sessionsCompleted, 1);
    assert.equal(afterDay2.scrollPausesSaved, 1);
    assert.equal(
      computeSalahFocusStreak(afterDay2.completedDates, day2),
      2,
      'Consecutive Focus/Scroll-Pause days must build a 2-day streak'
    );
  } finally {
    (globalThis as { localStorage?: Storage }).localStorage = prevStorage;
  }

  const focusSrc = readProjectFile('src/components/adult/SalahFocusModeCard.tsx');
  const adultViewSrc = readProjectFile('src/components/adult/AdultModeView.tsx');

  assert.ok(
    adultViewSrc.includes('<SalahFocusModeCard'),
    'AdultModeView Salah section must mount SalahFocusModeCard'
  );
  assert.ok(
    focusSrc.includes('aria-label="Salah Focus Sanctuary Active"') &&
      focusSrc.includes('aria-label="Mindful Exit Gate"') &&
      focusSrc.includes('aria-label="Before I Scroll 30-Second Dhikr Gate"') &&
      focusSrc.includes('wakeLock'),
    'SalahFocusModeCard must include Full-Screen Sanctuary, Mindful 3x Dhikr Exit Gate, Before-I-Scroll Gate, and Wake Lock'
  );

  // Design hygiene checks
  assert.equal(focusSrc.includes('bg-[#FDFBF7]'), false, 'SalahFocusModeCard must not use bg-[#FDFBF7]');
  assert.equal(/text-\[(9|10)px\]/.test(focusSrc), false, 'SalahFocusModeCard must not use 9px/10px micro-text');
  assert.equal(focusSrc.includes('animate-pulse'), false, 'SalahFocusModeCard must not use animate-pulse');
  assert.equal(/<select[\s>]/.test(focusSrc), false, 'SalahFocusModeCard must not use native <select>');
});

test('Phase 44: Native Android OS-Level Salah App Blocker (AccessibilityService, Overlay Shield, Auto DND & Capacitor Bridge)', async () => {
  const {
    DISTRACTION_APP_ANDROID_PACKAGES,
    getNativeSalahBlockerStatus,
    resolveAndroidPackagesForAppIds,
    startNativeSalahBlock,
    stopNativeSalahBlock,
  } = await import('../services/nativeSalahBlockerBridge');

  const resolved = resolveAndroidPackagesForAppIds(['instagram', 'youtube', 'chat', 'com.custom.app']);
  assert.ok(resolved.includes('com.instagram.android'), 'Must resolve Instagram Android package');
  assert.ok(resolved.includes('com.google.android.youtube'), 'Must resolve YouTube Android package');
  assert.ok(resolved.includes('com.whatsapp'), 'Must resolve WhatsApp Android package');
  assert.ok(resolved.includes('com.custom.app'), 'Must preserve custom Android package IDs');
  assert.ok(Object.keys(DISTRACTION_APP_ANDROID_PACKAGES).length >= 6, 'Must map all 6 distraction categories');

  // Web / Node runtime must degrade safely without throwing
  const webStatus = await getNativeSalahBlockerStatus(resolved);
  assert.equal(webStatus.supported, false);
  assert.equal(webStatus.platform, 'web');
  assert.deepEqual(webStatus.blockedPackages, resolved);

  const startedWeb = await startNativeSalahBlock({
    blockedPackages: resolved,
    durationSeconds: 600,
    nextPrayerName: 'Maghrib',
    enableDnd: true,
    mindfulExitGateEnabled: true,
  });
  assert.equal(startedWeb.supported, false);
  const stoppedWeb = await stopNativeSalahBlock();
  assert.equal(stoppedWeb.active, false);

  // Verify Native Android Java implementation, Manifest, MainActivity & Privacy XML
  const mainActivitySrc = readProjectFile('android/app/src/main/java/com/ilmizo/tarbiyah/MainActivity.java');
  const manifestSrc = readProjectFile('android/app/src/main/AndroidManifest.xml');
  const accessibilityConfigXml = readProjectFile('android/app/src/main/res/xml/ilmizo_salah_blocker_accessibility_config.xml');
  const stringsXml = readProjectFile('android/app/src/main/res/values/salah_blocker_strings.xml');
  const pluginSrc = readProjectFile('android/app/src/main/java/com/ilmizo/tarbiyah/IlmizoSalahBlockerPlugin.java');
  const serviceSrc = readProjectFile('android/app/src/main/java/com/ilmizo/tarbiyah/IlmizoSalahBlockerAccessibilityService.java');
  const overlaySrc = readProjectFile('android/app/src/main/java/com/ilmizo/tarbiyah/IlmizoSalahBlockOverlayActivity.java');
  const storeSrc = readProjectFile('android/app/src/main/java/com/ilmizo/tarbiyah/IlmizoSalahBlockerStore.java');
  const cardSrc = readProjectFile('src/components/adult/SalahFocusModeCard.tsx');

  assert.ok(
    mainActivitySrc.includes('registerPlugin(IlmizoSalahBlockerPlugin.class);'),
    'MainActivity.java must register IlmizoSalahBlockerPlugin'
  );
  assert.ok(
    manifestSrc.includes('.IlmizoSalahBlockerAccessibilityService') &&
      manifestSrc.includes('.IlmizoSalahBlockOverlayActivity') &&
      manifestSrc.includes('android.permission.SYSTEM_ALERT_WINDOW') &&
      manifestSrc.includes('android.permission.PACKAGE_USAGE_STATS') &&
      manifestSrc.includes('android.permission.ACCESS_NOTIFICATION_POLICY'),
    'AndroidManifest.xml must declare Salah blocker AccessibilityService, Overlay Activity, and OS permissions'
  );
  assert.ok(
    accessibilityConfigXml.includes('android:canRetrieveWindowContent="false"') &&
      accessibilityConfigXml.includes('typeWindowStateChanged'),
    'AccessibilityService config must be privacy-first (canRetrieveWindowContent="false")'
  );
  assert.ok(
    stringsXml.includes('salah_blocker_service_label') && stringsXml.includes('salah_blocker_accessibility_desc'),
    'Android string resources for Salah Focus Shield must exist'
  );
  assert.ok(
    pluginSrc.includes('@CapacitorPlugin(name = "IlmizoSalahBlocker")') &&
      pluginSrc.includes('startFocusBlock') &&
      pluginSrc.includes('stopFocusBlock') &&
      pluginSrc.includes('openAccessibilitySettings') &&
      pluginSrc.includes('openOverlaySettings') &&
      pluginSrc.includes('openDndSettings'),
    'IlmizoSalahBlockerPlugin.java must expose full status, start/stop, and native settings methods'
  );
  assert.ok(
    serviceSrc.includes('extends AccessibilityService') &&
      serviceSrc.includes('IlmizoSalahBlockOverlayActivity.class') &&
      overlaySrc.includes('DHIKR_STEPS') &&
      storeSrc.includes('INTERRUPTION_FILTER_ALARMS'),
    'Native AccessibilityService, Overlay Activity (3x Dhikr safe exit), and Store (Auto DND) must be complete'
  );
  assert.ok(
    cardSrc.includes('startNativeSalahBlock') &&
      cardSrc.includes('stopNativeSalahBlock') &&
      cardSrc.includes('openNativeAccessibilitySettings') &&
      cardSrc.includes('openNativeOverlaySettings') &&
      cardSrc.includes('openNativeDndSettings'),
    'SalahFocusModeCard must wire native Android start/stop blocking and 1-tap permission setup'
  );
});

test('Phase 45: Auto-Pause Apps at Every Azan Trigger & 1-Tap Shareable Islamic Status Cards', async () => {
  const { configureNativeAutoAzanBlock } = await import('../services/nativeSalahBlockerBridge');
  const { buildStatusCardShareText, renderIslamicStatusCardPng } = await import(
    '../services/statusCardShareService'
  );

  const autoRes = await configureNativeAutoAzanBlock({
    enabled: true,
    blockedPackages: ['com.instagram.android', 'com.google.android.youtube'],
    durationMinutes: 10,
    enableDnd: true,
    mindfulExitGateEnabled: true,
  });
  assert.equal(autoRes.autoBlockAtAzanEnabled, true);
  assert.deepEqual(autoRes.blockedPackages, ['com.instagram.android', 'com.google.android.youtube']);

  const samplePayload = {
    badge: 'HEART RESCUE · ANXIOUS',
    title: 'Quran Comfort for Stress & Anxiety',
    arabic: 'فَإِنَّ مَعَ ٱلْعُسْرِ يُسْرًا',
    translit: 'Fa-inna ma‘al-‘usri yusra',
    body: 'Indeed, with hardship comes ease.',
    source: 'Surah Ash-Sharh 94:5',
    stats: [{ label: 'Focus Streak', value: '7d' }],
    fileNameSlug: 'heart-rescue-test',
  };
  const shareText = buildStatusCardShareText(samplePayload);
  assert.ok(shareText.includes('فَإِنَّ مَعَ ٱلْعُسْرِ يُسْرًا'), 'Share text must include Arabic');
  assert.ok(shareText.includes('Surah Ash-Sharh 94:5'), 'Share text must include authentic source');
  assert.ok(shareText.includes('Ilmizo'), 'Share text must include subtle Ilmizo attribution');

  const nodeRender = await renderIslamicStatusCardPng(samplePayload);
  assert.equal(nodeRender.fileName, 'ilmizo-heart-rescue-test.png');

  // Verify Native Android Adhan Receiver -> Auto-Blocker trigger wiring
  const adhanReceiverSrc = readProjectFile(
    'android/app/src/main/java/com/ilmizo/tarbiyah/IlmizoExactAdhanReceiver.java'
  );
  const storeSrc = readProjectFile(
    'android/app/src/main/java/com/ilmizo/tarbiyah/IlmizoSalahBlockerStore.java'
  );
  const pluginSrc = readProjectFile(
    'android/app/src/main/java/com/ilmizo/tarbiyah/IlmizoSalahBlockerPlugin.java'
  );
  assert.ok(
    adhanReceiverSrc.includes('IlmizoSalahBlockerStore.triggerAutoBlockIfEnabled('),
    'IlmizoExactAdhanReceiver must trigger Auto-Pause Salah Focus Shield when Azan fires'
  );
  assert.ok(
    storeSrc.includes('saveAutoAzanConfig') &&
      storeSrc.includes('triggerAutoBlockIfEnabled') &&
      pluginSrc.includes('configureAutoAzanBlock'),
    'Native Android store & Capacitor plugin must persist and trigger Auto-Azan block config'
  );

  // Verify StatusCardShareModal & wiring across all 4 Adult problem-solver cards
  const modalSrc = readProjectFile('src/components/shared/StatusCardShareModal.tsx');
  const focusSrc = readProjectFile('src/components/adult/SalahFocusModeCard.tsx');
  const heartSrc = readProjectFile('src/components/adult/HeartRescueCard.tsx');
  const khushuSrc = readProjectFile('src/components/adult/SalahKhushuExplorerCard.tsx');
  const wirdSrc = readProjectFile('src/components/adult/BusyDayMicroWirdCard.tsx');

  for (const [name, src] of [
    ['SalahFocusModeCard', focusSrc],
    ['HeartRescueCard', heartSrc],
    ['SalahKhushuExplorerCard', khushuSrc],
    ['BusyDayMicroWirdCard', wirdSrc],
  ]) {
    assert.ok(src.includes('<StatusCardShareModal'), `${name} must mount StatusCardShareModal`);
  }
  assert.ok(
    focusSrc.includes('Auto-Pause Apps at Every Azan') &&
      focusSrc.includes('configureNativeAutoAzanBlock'),
    'SalahFocusModeCard must expose Auto-Pause Apps at Every Azan toggle synced to native blocker'
  );

  // Design hygiene checks on new StatusCardShareModal
  assert.equal(modalSrc.includes('bg-[#FDFBF7]'), false, 'StatusCardShareModal must not use bg-[#FDFBF7]');
  assert.equal(/text-\[(9|10)px\]/.test(modalSrc), false, 'StatusCardShareModal must not use 9px/10px micro-text');
  assert.equal(modalSrc.includes('animate-pulse'), false, 'StatusCardShareModal must not use animate-pulse');
  assert.equal(/<select[\s>]/.test(modalSrc), false, 'StatusCardShareModal must not use native <select>');
});

test('Phase 46: Islamic Books Library replaces Calendar tile on Adult Home with 16 offline books, reader state, and clean hygiene', async () => {
  const { ISLAMIC_BOOKS_CATALOG, ISLAMIC_BOOK_CATEGORIES } = await import(
    '../data/islamicBooksCatalog'
  );
  const {
    loadIslamicBooksState,
    toggleSavedBook,
    markBookChapterComplete,
    setLastReadBookChapter,
    saveBookReflectionNote,
    setBookReaderPreferences,
    computeBookProgress,
    computeLibraryStats,
  } = await import('../services/islamicBooksStorage');

  // Verify rich offline catalog coverage across all 6 categories
  assert.ok(ISLAMIC_BOOKS_CATALOG.length >= 16, `Expected >= 16 Islamic books, got ${ISLAMIC_BOOKS_CATALOG.length}`);
  assert.equal(ISLAMIC_BOOK_CATEGORIES.length, 6, 'Expected 6 Islamic book categories');
  for (const cat of ISLAMIC_BOOK_CATEGORIES) {
    const inCat = ISLAMIC_BOOKS_CATALOG.filter((b) => b.category === cat);
    assert.ok(inCat.length >= 2, `Category "${cat}" should contain at least 2 books`);
  }
  for (const book of ISLAMIC_BOOKS_CATALOG) {
    assert.ok(book.chapters.length >= 3, `Book "${book.title}" must have >= 3 chapters`);
    assert.ok(book.arabicTitle.trim().length > 0, `Book "${book.title}" must have an Arabic title`);
    for (const ch of book.chapters) {
      assert.ok(ch.arabicQuote.trim().length > 0, `Chapter "${ch.title}" must include Arabic quote`);
      assert.ok(ch.quoteRef.trim().length > 0, `Chapter "${ch.title}" must include quote reference`);
      assert.ok(ch.paragraphs.length >= 2, `Chapter "${ch.title}" must include multiple readable paragraphs`);
      assert.ok(ch.keyTakeaway.trim().length > 10, `Chapter "${ch.title}" must include a key reflection takeaway`);
    }
  }
  const targetBook = ISLAMIC_BOOKS_CATALOG[5];

  // Verify local storage persistence for saved shelf, chapter completion, lastRead, notes, & reader prefs
  const mem = new Map<string, string>();
  const prevStorage = (globalThis as { localStorage?: Storage }).localStorage;
  (globalThis as { localStorage?: unknown }).localStorage = {
    getItem: (k: string) => (mem.has(k) ? mem.get(k)! : null),
    setItem: (k: string, v: string) => {
      mem.set(k, String(v));
    },
    removeItem: (k: string) => {
      mem.delete(k);
    },
    clear: () => mem.clear(),
  };

  try {
    let state = loadIslamicBooksState();
    assert.equal(state.readerTheme, 'ivory');
    assert.equal(state.readerFontSize, 'md');
    const initialSavedCount = state.savedBookIds.length;

    state = toggleSavedBook(targetBook.id);
    assert.ok(state.savedBookIds.includes(targetBook.id), 'Book should be saved to personal shelf');
    assert.equal(state.savedBookIds.length, initialSavedCount + 1);

    state = setLastReadBookChapter(targetBook.id, 0);
    assert.equal(state.lastRead?.bookId, targetBook.id);
    assert.equal(state.lastRead?.chapterIndex, 0);

    state = markBookChapterComplete(targetBook.id, targetBook.chapters[0].id);
    const prog = computeBookProgress(targetBook, state.completedChapterKeys);
    assert.equal(prog.completedCount, 1);
    assert.equal(prog.totalCount, targetBook.chapters.length);
    assert.ok(prog.pct > 0);

    state = saveBookReflectionNote(targetBook.id, 'Renew intention before every deed.');
    assert.equal(state.bookNotes[targetBook.id], 'Renew intention before every deed.');

    state = setBookReaderPreferences({ readerTheme: 'sepia', readerFontSize: 'lg' });
    assert.equal(state.readerTheme, 'sepia');
    assert.equal(state.readerFontSize, 'lg');

    const stats = computeLibraryStats(state);
    assert.equal(stats.totalBooks, ISLAMIC_BOOKS_CATALOG.length);
    assert.equal(stats.savedCount, initialSavedCount + 1);
    assert.equal(stats.chaptersCompleted, 1);

    // Toggle bookmark off
    state = toggleSavedBook(targetBook.id);
    assert.equal(state.savedBookIds.includes(targetBook.id), false);
  } finally {
    if (prevStorage === undefined) {
      delete (globalThis as { localStorage?: Storage }).localStorage;
    } else {
      (globalThis as { localStorage?: Storage }).localStorage = prevStorage;
    }
  }

  // Verify Adult Home swaps ONLY the 8th shortcut tile to Books while keeping Calendar 1-tap reachable via Hijri header
  const adultHomeSrc = readProjectFile('src/components/adult/AdultHomeDashboard.tsx');
  const adultModeSrc = readProjectFile('src/components/adult/AdultModeView.tsx');
  const typesSrc = readProjectFile('src/types/ilmizo.ts');
  const booksScreenSrc = readProjectFile('src/components/adult/IslamicBooksLibraryScreen.tsx');

  assert.ok(
    adultHomeSrc.includes("id: 'books'") &&
      adultHomeSrc.includes("label: 'Books'") &&
      adultHomeSrc.includes("onSelectRoute('books')"),
    'AdultHomeDashboard must expose Books tile in the 4x2 shortcut grid'
  );
  assert.ok(
    adultHomeSrc.includes("onSelectRoute('calendar')") &&
      adultHomeSrc.includes('Open Islamic Calendar'),
    'AdultHomeDashboard must keep Islamic Calendar 1-tap reachable from the Hijri date header'
  );
  assert.ok(typesSrc.includes("'books'"), "AdultRoute in src/types/ilmizo.ts must include 'books'");
  assert.ok(
    adultModeSrc.includes("case 'books':") && adultModeSrc.includes('<IslamicBooksLibraryScreen'),
    'AdultModeView must route books to IslamicBooksLibraryScreen'
  );
  assert.ok(
    booksScreenSrc.includes('<StatusCardShareModal'),
    'IslamicBooksLibraryScreen must support 1-tap StatusCardShareModal quote sharing'
  );

  // Strict Design Hygiene checks on IslamicBooksLibraryScreen
  assert.equal(booksScreenSrc.includes('bg-[#FDFBF7]'), false, 'IslamicBooksLibraryScreen must not use bg-[#FDFBF7]');
  assert.equal(/text-\[(9|10)px\]/.test(booksScreenSrc), false, 'IslamicBooksLibraryScreen must not use 9px/10px micro-text');
  assert.equal(booksScreenSrc.includes('animate-pulse'), false, 'IslamicBooksLibraryScreen must not use animate-pulse');
  assert.equal(/<select[\s>]/.test(booksScreenSrc), false, 'IslamicBooksLibraryScreen must not use native <select>');
  assert.equal(booksScreenSrc.includes('border-l-4'), false, 'IslamicBooksLibraryScreen must not use border-l-4');
});

test('Phase 47: Sword of Allah, Tareekh Se Sabaq & Seerat-e-Umar added with full 6-chapter details + all 11 app languages supported for every book', async () => {
  const { ISLAMIC_BOOKS_CATALOG } = await import('../data/islamicBooksCatalog');
  const { SUPPORTED_LANGUAGES } = await import('../services/translationService');
  const {
    BOOK_READER_UI_LABELS,
    getBookLanguageOption,
    getCachedBookOverview,
    saveCachedBookChapter,
    getCachedBookChapter,
  } = await import('../services/bookTranslationService');
  const { loadIslamicBooksState, setBookReaderLanguage } = await import(
    '../services/islamicBooksStorage'
  );

  assert.ok(ISLAMIC_BOOKS_CATALOG.length >= 20, `Expected >= 20 books, got ${ISLAMIC_BOOKS_CATALOG.length}`);

  const khalid = ISLAMIC_BOOKS_CATALOG.find((b) => b.id === 'sword-of-allah-khalid');
  const israr = ISLAMIC_BOOKS_CATALOG.find((b) => b.id === 'tareekh-se-sabaq-israr');
  const umar = ISLAMIC_BOOKS_CATALOG.find((b) => b.id === 'seerat-e-umar-sallabi');

  assert.ok(khalid && khalid.author === 'A.I. Akram' && khalid.chapters.length === 6, 'Sword of Allah (A.I. Akram) must have 6 full chapters');
  assert.ok(israr && israr.author === 'Dr. Israr Ahmed' && israr.chapters.length === 6, 'Tareekh Se Sabaq (Dr. Israr Ahmed) must have 6 full chapters');
  assert.ok(umar && umar.author === 'Dr. Ali Muhammad As-Sallabi' && umar.chapters.length === 6, 'Seerat-e-Umar (Dr. Ali Muhammad As-Sallabi) must have 6 full chapters');

  // Verify ALL 11 SUPPORTED_LANGUAGES are supported in Book Reader UI & Language Picker
  assert.equal(SUPPORTED_LANGUAGES.length, 11, 'App supports 11 languages');
  for (const lang of SUPPORTED_LANGUAGES) {
    assert.ok(BOOK_READER_UI_LABELS[lang.code]?.chooseLanguageTitle, `Missing book UI labels for ${lang.code}`);
    assert.equal(getBookLanguageOption(lang.code).code, lang.code);
  }

  // Verify built-in instant Urdu, Hindi, Hinglish & Arabic overviews for the 3 iconic books
  for (const id of ['sword-of-allah-khalid', 'tareekh-se-sabaq-israr', 'seerat-e-umar-sallabi']) {
    for (const lang of ['ur', 'hi', 'hinglish', 'ar'] as const) {
      const ov = getCachedBookOverview(id, lang);
      assert.ok(ov && ov.chapterTitles.length === 6, `Built-in ${lang} overview missing for ${id}`);
    }
  }

  // Verify readerLanguage persistence and offline chapter translation cache
  const mem = new Map<string, string>();
  const prevStorage = (globalThis as { localStorage?: Storage }).localStorage;
  (globalThis as { localStorage?: unknown }).localStorage = {
    getItem: (k: string) => (mem.has(k) ? mem.get(k)! : null),
    setItem: (k: string, v: string) => {
      mem.set(k, String(v));
    },
    removeItem: (k: string) => {
      mem.delete(k);
    },
    clear: () => mem.clear(),
  };

  try {
    const updated = setBookReaderLanguage('ur');
    assert.equal(updated.readerLanguage, 'ur');
    assert.equal(loadIslamicBooksState().readerLanguage, 'ur');

    saveCachedBookChapter('seerat-e-umar-sallabi', 'ch-1', 'ur', {
      bookTitle: 'سیرتِ عمر بن خطاب رضی اللہ عنہ',
      title: 'شدید مخالفت سے الفاروق بننے کا سفر',
      quoteRef: 'جامع ترمذی 3681',
      paragraphs: ['نبی اکرم ﷺ نے اسلام کی تقویت کے لیے دعا فرمائی۔'],
      keyTakeaway: 'اخلاص سے کی گئی دعا دلوں کو بدل دیتی ہے۔',
      cachedAtIso: new Date().toISOString(),
    });
    const restored = getCachedBookChapter('seerat-e-umar-sallabi', 'ch-1', 'ur');
    assert.equal(restored?.bookTitle, 'سیرتِ عمر بن خطاب رضی اللہ عنہ');
  } finally {
    if (prevStorage === undefined) {
      delete (globalThis as { localStorage?: Storage }).localStorage;
    } else {
      (globalThis as { localStorage?: Storage }).localStorage = prevStorage;
    }
  }

  // Verify server endpoint & UI wiring
  const serverSrc = readProjectFile('server.ts');
  const booksScreenSrc = readProjectFile('src/components/adult/IslamicBooksLibraryScreen.tsx');
  const adultModeSrc = readProjectFile('src/components/adult/AdultModeView.tsx');

  assert.ok(
    serverSrc.includes("app.post('/api/ai/translate-book-content'") &&
      serverSrc.includes('BOOK_TARGET_LANGUAGES'),
    'server.ts must expose /api/ai/translate-book-content supporting all 11 languages'
  );
  for (const lang of SUPPORTED_LANGUAGES) {
    assert.ok(
      serverSrc.includes(`${lang.code}:`),
      `server.ts BOOK_TARGET_LANGUAGES must include ${lang.code}`
    );
  }
  assert.ok(
    booksScreenSrc.includes('BookLanguagePickerModal') &&
      booksScreenSrc.includes('SUPPORTED_LANGUAGES') &&
      booksScreenSrc.includes('translateBookChapter'),
    'IslamicBooksLibraryScreen must render custom BookLanguagePickerModal with SUPPORTED_LANGUAGES'
  );
  assert.ok(
    adultModeSrc.includes('<IslamicBooksLibraryScreen') &&
      adultModeSrc.includes('defaultLanguage={language}'),
    'AdultModeView must pass defaultLanguage into IslamicBooksLibraryScreen'
  );
});

test('Phase 48: Global & Books Language Switcher — tap-safe portaled sheets, 11-language shell sync, offline chapter packs & resilient Gemini fallback', async () => {
  const { SUPPORTED_LANGUAGES } = await import('../services/translationService');
  const {
    APP_SHELL_LOCALE_LABELS,
    getAppShellLocaleLabels,
    getCachedBookChapter,
  } = await import('../services/bookTranslationService');

  // 1. All 11 app languages must have complete Settings + Adult Home shell labels
  assert.equal(SUPPORTED_LANGUAGES.length, 11);
  for (const lang of SUPPORTED_LANGUAGES) {
    const labels = APP_SHELL_LOCALE_LABELS[lang.code];
    assert.ok(labels && labels.settingsTitle && labels.greetingLine && labels.shortcutBooks, `Missing APP_SHELL_LOCALE_LABELS for ${lang.code}`);
    assert.equal(getAppShellLocaleLabels(lang.code).settingsTitle, labels.settingsTitle);
  }

  // 2. Built-in instant offline Chapter 1 packs for the 3 iconic books in ur, hi, hinglish, ar
  for (const bookId of ['sword-of-allah-khalid', 'tareekh-se-sabaq-israr', 'seerat-e-umar-sallabi']) {
    for (const lang of ['ur', 'hi', 'hinglish', 'ar'] as const) {
      const ch = getCachedBookChapter(bookId, 'ch-1', lang);
      assert.ok(
        ch && ch.paragraphs.length >= 3 && ch.keyTakeaway.length > 10,
        `Missing built-in offline chapter 1 translation for ${bookId} in ${lang}`
      );
    }
  }

  // 3. Verify BottomSheet uses portal + dragListener={false} so mobile touch taps never get swallowed
  const bottomSheetSrc = readProjectFile('src/components/sheets/BottomSheet.tsx');
  assert.ok(
    bottomSheetSrc.includes('createPortal') &&
      bottomSheetSrc.includes('dragListener={false}') &&
      bottomSheetSrc.includes('useDragControls'),
    'BottomSheet must portal to document.body and restrict drag to the handle so option buttons tap cleanly on mobile'
  );

  // 4. Verify IlmizoContext syncs book reader language globally
  const contextSrc = readProjectFile('src/context/IlmizoContext.tsx');
  assert.ok(
    contextSrc.includes('setBookReaderLanguage'),
    'IlmizoContext setLanguage must sync Books readerLanguage via setBookReaderLanguage'
  );

  // 5. Verify AdultMoreSettingsScreen & AdultHomeDashboard use localized shell labels and close sheet on pick
  const extraSrc = readProjectFile('src/components/adult/AdultExtraScreens.tsx');
  const homeSrc = readProjectFile('src/components/adult/AdultHomeDashboard.tsx');
  const booksSrc = readProjectFile('src/components/adult/IslamicBooksLibraryScreen.tsx');
  const adultModeSrc = readProjectFile('src/components/adult/AdultModeView.tsx');
  const serverSrc = readProjectFile('server.ts');

  assert.ok(
    extraSrc.includes('getAppShellLocaleLabels(language)') &&
      extraSrc.includes('setActiveSheetRow(null)') &&
      extraSrc.includes('setLangFeedback('),
    'AdultMoreSettingsScreen must localize via getAppShellLocaleLabels, close language sheet on selection, and show feedback'
  );
  assert.ok(
    homeSrc.includes('getAppShellLocaleLabels(user.language)'),
    'AdultHomeDashboard must localize visible shell labels via getAppShellLocaleLabels(user.language)'
  );
  assert.ok(
    booksSrc.includes('createPortal') &&
      booksSrc.includes('onLanguageChange') &&
      adultModeSrc.includes('onLanguageChange={setLanguage}'),
    'IslamicBooksLibraryScreen must portal its language modal and sync changes back to global app language'
  );
  assert.ok(
    serverSrc.includes('gemini-3.1-flash-lite') &&
      serverSrc.includes('TRANSLATION_MODELS'),
    'server.ts book translation endpoint must use gemini-3.1-flash-lite with resilient fallback'
  );
});

test('Phase 49: IlmizoProvider language context propagation, ilmizo_language_v1 localStorage persistence & App.tsx initial-load sync', async () => {
  const {
    LANGUAGE_STORAGE_KEY,
    readPersistedLanguage,
    translationService,
  } = await import('../services/translationService');

  assert.equal(LANGUAGE_STORAGE_KEY, 'ilmizo_language_v1');

  // Verify translationService.setLanguage writes ilmizo_language_v1 and readPersistedLanguage restores it
  const mem = new Map<string, string>();
  const prevStorage = (globalThis as { localStorage?: Storage }).localStorage;
  (globalThis as { localStorage?: unknown }).localStorage = {
    getItem: (k: string) => (mem.has(k) ? mem.get(k)! : null),
    setItem: (k: string, v: string) => {
      mem.set(k, String(v));
    },
    removeItem: (k: string) => {
      mem.delete(k);
    },
    clear: () => mem.clear(),
  };

  try {
    translationService.setLanguage('ur');
    assert.equal(mem.get('ilmizo_language_v1'), 'ur', 'setLanguage must persist to ilmizo_language_v1');
    assert.equal(readPersistedLanguage(), 'ur', 'readPersistedLanguage must read ilmizo_language_v1');

    translationService.setLanguage('hi');
    assert.equal(mem.get('ilmizo_language_v1'), 'hi');
    assert.equal(readPersistedLanguage(), 'hi');

    // Passive sync with persist: false must not overwrite existing persisted value
    translationService.setLanguage('en', { persist: false });
    assert.equal(mem.get('ilmizo_language_v1'), 'hi');
  } finally {
    translationService.setLanguage('en', { persist: false });
    if (prevStorage === undefined) {
      delete (globalThis as { localStorage?: Storage }).localStorage;
    } else {
      (globalThis as { localStorage?: Storage }).localStorage = prevStorage;
    }
  }

  // Verify IlmizoContext exposes reactive `language` state directly on Provider & consumes it in useTranslation
  const contextSrc = readProjectFile('src/context/IlmizoContext.tsx');
  const appSrc = readProjectFile('src/App.tsx');

  assert.ok(
    contextSrc.includes('const [language, setLanguageState] = useState<LanguageCode>') &&
      contextSrc.includes('localStorage.setItem(LANGUAGE_STORAGE_KEY, nextCode)') &&
      contextSrc.includes('setLanguageState(nextCode)') &&
      contextSrc.includes('const { language, setLanguage, languageMeta, uiLabels, translate, resolveText } = useIlmizo();'),
    'IlmizoContext must provide reactive language state, write ilmizo_language_v1 in setLanguage, and expose it via useTranslation'
  );

  // Verify App.tsx wraps root in IlmizoProvider and reads ilmizo_language_v1 in an initial-load useEffect
  assert.ok(
    appSrc.includes('<IlmizoProvider>') &&
      appSrc.includes('window.localStorage.getItem(LANGUAGE_STORAGE_KEY)') &&
      appSrc.includes('setLanguage(storedLang)'),
    'App.tsx must wrap the tree in IlmizoProvider and sync ilmizo_language_v1 from localStorage on initial load'
  );
});

test('Phase 50: 100% Deep Urdu, Hindi, Hinglish & Arabic UI Localization Polish across Home, Worship, Learn, Settings, Nav & Parent Hub', async () => {
  const { getDeepUiCopy, localizePrayerName } = await import('../services/deepUiLocalization');

  const ur = getDeepUiCopy('ur');
  const hi = getDeepUiCopy('hi');
  const hinglish = getDeepUiCopy('hinglish');
  const ar = getDeepUiCopy('ar');
  const en = getDeepUiCopy('en');

  // 1. Complete Urdu & Hindi copy must be distinct from English and non-empty across major keys
  assert.equal(ur.navLearn, 'سیکھیں');
  assert.equal(hi.navLearn, 'सीखें');
  assert.equal(hinglish.navLearn, 'Seekhein');
  assert.equal(ar.navLearn, 'تعلّم');
  assert.equal(en.navLearn, 'Learn');

  assert.notEqual(ur.companionsHeading, en.companionsHeading);
  assert.notEqual(hi.companionsHeading, en.companionsHeading);
  assert.notEqual(ur.aiCoachHeading, en.aiCoachHeading);
  assert.notEqual(hi.aiCoachHeading, en.aiCoachHeading);
  assert.notEqual(ur.top600Title, en.top600Title);
  assert.notEqual(hi.top600Title, en.top600Title);
  assert.notEqual(ur.batteryGuardTitle, en.batteryGuardTitle);
  assert.notEqual(hi.batteryGuardTitle, en.batteryGuardTitle);
  assert.notEqual(ur.parentGateBadge, en.parentGateBadge);
  assert.notEqual(hi.parentGateBadge, en.parentGateBadge);

  // 2. Five daily prayer names localized cleanly in Urdu, Hindi, and Arabic
  assert.equal(localizePrayerName('Fajr', 'ur'), 'فجر');
  assert.equal(localizePrayerName('Maghrib', 'ur'), 'مغرب');
  assert.equal(localizePrayerName('Fajr', 'hi'), 'फ़ज्र');
  assert.equal(localizePrayerName('Maghrib', 'hi'), 'मग़रिब');
  assert.equal(localizePrayerName('Isha', 'ar'), 'العشاء');

  // 3. Every major UI surface must wire getDeepUiCopy
  const wiredFiles = [
    'src/App.tsx',
    'src/components/adult/AdultDesignSystem.tsx',
    'src/components/adult/WorshipHubTabs.tsx',
    'src/components/adult/AdultHomeDashboard.tsx',
    'src/components/adult/AdultFamilyAndAiCoachSection.tsx',
    'src/components/adult/LearnHubOverview.tsx',
    'src/components/adult/SalahHubOverview.tsx',
    'src/components/adult/AdultExtraScreens.tsx',
    'src/components/adult/AdultModeView.tsx',
    'src/components/parent/ParentHubView.tsx',
    'src/components/kids/KidsWorldView.tsx',
  ];

  for (const relPath of wiredFiles) {
    const src = readProjectFile(relPath);
    assert.ok(
      src.includes('getDeepUiCopy'),
      `${relPath} must import and use getDeepUiCopy for 100% deep localization`
    );
  }

  // 4. Design hygiene check on deepUiLocalization & newly touched surfaces
  const deepSrc = readProjectFile('src/services/deepUiLocalization.ts');
  assert.equal(deepSrc.includes('bg-[#FDFBF7]'), false);
  assert.equal(/<select[\s>]/.test(deepSrc), false);
});

test('Phase 51: Adult Home Unique Value (Spiritual First Aid + 7-Day Salah Khushu), Parent Shabash & Dua Bridge, and Kids Pocket Ustad Live Buddy', async () => {
  const familyEngine = await import('../services/familyBarakahEngine');

  // 1. Verify Parent -> Kid Shabash & Dua Blessing Bridge lifecycle (in-memory fallback / storage)
  assert.ok(
    familyEngine.PARENT_BLESSING_PRESETS.length >= 4,
    'PARENT_BLESSING_PRESETS must include at least 4 multilingual loving Dua presets'
  );
  const firstPreset = familyEngine.PARENT_BLESSING_PRESETS[0];
  assert.ok(
    firstPreset.title.en && firstPreset.title.ur && firstPreset.title.hi && firstPreset.title.hinglish,
    'Each Parent Blessing preset must support English, Urdu, Hindi, and Hinglish'
  );

  // Mock localStorage in Node to verify persistence round-trip
  const memStore = new Map<string, string>();
  const prevStorage = (globalThis as { localStorage?: Storage }).localStorage;
  (globalThis as { localStorage?: Storage }).localStorage = {
    get length() {
      return memStore.size;
    },
    clear: () => memStore.clear(),
    getItem: (k: string) => (memStore.has(k) ? memStore.get(k)! : null),
    key: (i: number) => Array.from(memStore.keys())[i] ?? null,
    removeItem: (k: string) => {
      memStore.delete(k);
    },
    setItem: (k: string, v: string) => {
      memStore.set(k, v);
    },
  };
  try {
    const sent = familyEngine.sendParentBlessingToChild({
      childId: 'child_test_51',
      senderName: 'Ammi / Mom',
      presetId: firstPreset.id,
      title: firstPreset.title.en,
      message: firstPreset.message.en,
      duaArabic: firstPreset.duaArabic,
      duaMeaning: firstPreset.duaMeaning.en,
      bonusStars: 5,
    });
    const fetched = familyEngine.getLatestParentBlessingForChild('child_test_51');
    assert.ok(fetched && fetched.id === sent.id && !fetched.seenAtIso);
    const marked = familyEngine.markParentBlessingSeen(sent.id);
    assert.ok(marked && Boolean(marked.seenAtIso));
  } finally {
    (globalThis as { localStorage?: Storage }).localStorage = prevStorage;
  }

  // 2. Verify HomeUniqueValueSection wired directly on AdultHomeDashboard with real human audio & zero robotic TTS
  const homeDashSrc = readProjectFile('src/components/adult/AdultHomeDashboard.tsx');
  const uniqueHomeSrc = readProjectFile('src/components/adult/HomeUniqueValueSection.tsx');
  assert.ok(
    homeDashSrc.includes('<HomeUniqueValueSection'),
    'AdultHomeDashboard must mount HomeUniqueValueSection right on the Home screen'
  );
  assert.ok(
    uniqueHomeSrc.includes('HEART_RESCUE_MOODS') &&
      uniqueHomeSrc.includes('SALAH_KHUSHU_SECTIONS') &&
      uniqueHomeSrc.includes('playHeartRescueHumanDuaAudio') &&
      uniqueHomeSrc.includes('<SalahKhushuExplorerCard'),
    'HomeUniqueValueSection must surface 60-Sec Spiritual First Aid and 7-Day Salah Khushu Journey with real audio'
  );
  assert.equal(uniqueHomeSrc.includes('speakText'), false, 'HomeUniqueValueSection must NEVER use robotic speakText');

  // 3. Verify Kids Pocket Ustad LiveWuduSalahBuddyModal & Bol Kar Seekho wiring
  const buddySrc = readProjectFile('src/components/kids/LiveWuduSalahBuddyModal.tsx');
  const kidsViewSrc = readProjectFile('src/components/kids/KidsWorldView.tsx');
  const guidedSrc = readProjectFile('src/components/kids/GuidedTenMinQuestModal.tsx');
  const familySectionSrc = readProjectFile('src/components/adult/AdultFamilyAndAiCoachSection.tsx');

  assert.ok(
    buddySrc.includes('WUDU_BUDDY_STEPS') &&
      buddySrc.includes('LIVE_SALAH_STEPS') &&
      buddySrc.includes('<SalahPostureGuide') &&
      buddySrc.includes('playKidsSalahStepHumanAudio'),
    'LiveWuduSalahBuddyModal must offer Wudu Buddy (8 steps) and 2-Rakaat Pray With Me with real human audio'
  );
  assert.equal(buddySrc.includes('speakText'), false, 'LiveWuduSalahBuddyModal must NEVER use robotic speakText');
  assert.ok(
    kidsViewSrc.includes('<LiveWuduSalahBuddyModal') &&
      kidsViewSrc.includes('latestParentBlessing') &&
      kidsViewSrc.includes('markParentBlessingSeen'),
    'KidsWorldView must wire LiveWuduSalahBuddyModal and live Parent Shabash & Dua celebration'
  );
  assert.ok(
    guidedSrc.includes('Bol Kar Seekho') && guidedSrc.includes('onOpenStories'),
    'GuidedTenMinQuestModal must include Bol Kar Seekho active speaking boost and Hero Story unlock CTA'
  );
  assert.ok(
    familySectionSrc.includes('sendParentBlessingToChild') &&
      familySectionSrc.includes('PARENT_BLESSING_PRESETS'),
    'AdultFamilyAndAiCoachSection must include 1-tap Parent -> Kid Shabash & Dua Card sender'
  );

  // 4. Design hygiene across all newly created/updated Phase 51 components
  for (const [name, src] of [
    ['HomeUniqueValueSection', uniqueHomeSrc],
    ['LiveWuduSalahBuddyModal', buddySrc],
    ['AdultFamilyAndAiCoachSection', familySectionSrc],
  ]) {
    assert.equal(src.includes('bg-[#FDFBF7]'), false, `${name} must not hardcode bg-[#FDFBF7]`);
    assert.equal(/text-\[(9|10)px\]/.test(src), false, `${name} must not use 9px/10px micro text`);
    assert.equal(src.includes('animate-pulse'), false, `${name} must not use animate-pulse`);
    assert.equal(/<select[\s>]/.test(src), false, `${name} must not use native <select>`);
  }
});

