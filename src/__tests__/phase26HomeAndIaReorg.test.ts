import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { TOP_QURAN_VOCAB } from '../data/islamicContent';

const WORKSPACE_ROOT = process.cwd();

function readProjectFile(relativePath: string): string {
  return fs.readFileSync(path.join(WORKSPACE_ROOT, relativePath), 'utf8');
}

test('Phase 26 Stage 1: Adult Home Dashboard is prayer-first, compact, unified, and removes marketing/duplicate clutter', () => {
  const homeSrc = readProjectFile('src/components/adult/AdultHomeDashboard.tsx');
  const adultModeSrc = readProjectFile('src/components/adult/AdultModeView.tsx');

  // Mounted in AdultModeView
  assert.ok(
    adultModeSrc.includes('<AdultHomeDashboard') && adultModeSrc.includes('openTop600FromHome'),
    'AdultModeView must mount AdultHomeDashboard and deep-link Top 600 shortcut'
  );

  // Compact header + live Prayer Hero with visibilitychange refresh
  assert.ok(
    (homeSrc.includes('Assalamu Alaikum, {firstName}') ||
      homeSrc.includes('{shell.greetingLine} {firstName}')) &&
      homeSrc.includes('visibilitychange') &&
      homeSrc.includes('computeNextPrayerState'),
    'AdultHomeDashboard must render compact greeting header and live auto-refreshing Prayer Hero'
  );

  // Core 8 shortcuts present
  for (const shortcut of ['quran_list', 'salah', 'qibla', 'duas', 'hifz', 'tasbih', 'Top 600', 'calendar']) {
    assert.ok(homeSrc.includes(shortcut), `AdultHomeDashboard missing Core 8 shortcut: ${shortcut}`);
  }

  // Unified Today's Quran card (merges Khatam + Daily Focus + Hifz without mixing pages & verses)
  assert.ok(
    (homeSrc.includes("Today&apos;s Qur&apos;an") || homeSrc.includes('{shell.todaysQuranBadge}')) &&
      homeSrc.includes('useKhatamPlanner') &&
      homeSrc.includes('computeDailyFocusProgress') &&
      homeSrc.includes('Continue Reading'),
    'AdultHomeDashboard must render the unified Todays Quran card'
  );

  // Compact Islamic Companions strip
  for (const comp of ['Friday Hub', 'Car Drive', 'Reminder Cards', '99 Names', 'Seerah', 'Prophets Tree']) {
    assert.ok(homeSrc.includes(comp), `AdultHomeDashboard missing companion: ${comp}`);
  }

  // Zero light-only canvas, tiny micro-text, or calculation-method clutter in main Prayer Hero
  assert.equal(homeSrc.includes('bg-[#FDFBF7]'), false, 'AdultHomeDashboard must use semantic tokens');
  assert.equal(/text-\[(9|10)px\]/.test(homeSrc), false, 'AdultHomeDashboard must not use 9px/10px text');
  assert.equal(
    homeSrc.includes('Karachi Calc') || homeSrc.includes('Aladhan'),
    false,
    'AdultHomeDashboard Prayer Hero must keep calculation method details in prayer settings'
  );
});

test('Phase 26 Stage 2: Learn Hub features live Top 600 progress & Worship Hub unifies Salah, Qibla, Tasbih & Calendar', () => {
  const learnHubSrc = readProjectFile('src/components/adult/LearnHubOverview.tsx');
  const worshipTabsSrc = readProjectFile('src/components/adult/WorshipHubTabs.tsx');
  const extraSrc = readProjectFile('src/components/adult/AdultExtraScreens.tsx');
  const adultModeSrc = readProjectFile('src/components/adult/AdultModeView.tsx');

  // Learn Hub live Top 600 stats + structured sections
  assert.ok(
    learnHubSrc.includes('computeVocabCoverageStats') &&
      learnHubSrc.includes('Top 600 Qur&apos;an Words') &&
      learnHubSrc.includes('Hifz Studio') &&
      learnHubSrc.includes('Islamic Lessons') &&
      learnHubSrc.includes('New Muslim Pathway') &&
      learnHubSrc.includes('Prophets Family Tree'),
    'LearnHubOverview must render live Top 600 stats and all structured learning sections'
  );

  // AdultLessonsScreen defaults to Learn Hub while keeping Vocab600 deep-link
  assert.ok(
    extraSrc.includes("initialTab = 'Hub'") && extraSrc.includes('<LearnHubOverview'),
    'AdultLessonsScreen must default to Learn Hub and wire LearnHubOverview'
  );

  // WorshipHubTabs covers all 4 worship routes and is mounted on all 4 screens
  for (const route of ["'salah'", "'qibla'", "'tasbih'", "'calendar'"]) {
    assert.ok(worshipTabsSrc.includes(route), `WorshipHubTabs missing route ${route}`);
  }
  assert.ok(
    adultModeSrc.includes('<WorshipHubTabs activeRoute="salah"'),
    'Salah screen must mount WorshipHubTabs'
  );
  assert.ok(
    extraSrc.includes('<WorshipHubTabs activeRoute="qibla"') &&
      extraSrc.includes('<WorshipHubTabs activeRoute="tasbih"') &&
      extraSrc.includes('<WorshipHubTabs activeRoute="calendar"'),
    'Qibla, Tasbih, and Calendar screens must all mount WorshipHubTabs'
  );

  // Zero semantic/typography violations in new Stage 2 files
  for (const src of [learnHubSrc, worshipTabsSrc]) {
    assert.equal(src.includes('bg-[#FDFBF7]'), false);
    assert.equal(/text-\[(9|10)px\]/.test(src), false);
  }
});

test('Phase 26 Stage 3: More/Settings is cleanly grouped into 6 settings sections, Kids Home elevates quick shortcuts, and Onboarding offers Senior/Simple Mode', () => {
  const extraSrc = readProjectFile('src/components/adult/AdultExtraScreens.tsx');
  const kidsSrc = readProjectFile('src/components/kids/KidsWorldView.tsx');
  const onboardingSrc = readProjectFile('src/components/shared/FirstRunOnboardingModal.tsx');

  // Clean 6 settings groups in AdultMoreSettingsScreen (localized across all 11 languages)
  for (const groupTitle of [
    'title={shell.accountGroup}',
    'title={shell.appearanceGroup}',
    'title={shell.familyGroup}',
    'title={shell.offlineGroup}',
    'title={shell.notificationsGroup}',
    'title={shell.privacyGroup}',
  ]) {
    assert.ok(extraSrc.includes(groupTitle), `AdultMoreSettingsScreen missing ${groupTitle}`);
  }

  // Buried Quick Access learning dump removed from Settings
  assert.equal(
    extraSrc.includes('title="Quick Access"'),
    false,
    'AdultMoreSettingsScreen must no longer dump learning tools under Quick Access'
  );

  // Arabic script switch exposed cleanly in Settings
  assert.ok(
    (extraSrc.includes('Arabic Script & Font Size') || extraSrc.includes('shell.scriptFontTitle')) &&
      extraSrc.includes('IndoPak 15-Line'),
    'Settings Appearance group must expose Arabic Script & Font Size (Uthmani / IndoPak)'
  );

  // Kids Home quick launch shortcuts elevated
  assert.ok(
    kidsSrc.includes('aria-label="Kids Quick Shortcuts"') &&
      kidsSrc.includes("label: 'Qaida'") &&
      kidsSrc.includes("label: 'Stories'") &&
      kidsSrc.includes("label: 'Kids Duas'"),
    'Kids Home must expose 1-tap Qaida, Stories, Kids Duas, and Salah quick shortcuts'
  );

  // Onboarding offers optional Senior / Simple Mode layout
  assert.ok(
    onboardingSrc.includes('saveSeniorMinimalMode') &&
      onboardingSrc.includes('Senior / Simple'),
    'FirstRunOnboardingModal must offer optional Senior / Simple layout mode'
  );
});

test('Phase 26 QA Polish: sticky bottom nav clip, scroll reset, zero duplicate Top 600 words, and Light Mode badge contrast', () => {
  const appSrc = readProjectFile('src/App.tsx');
  const extraSrc = readProjectFile('src/components/adult/AdultExtraScreens.tsx');
  const homeSrc = readProjectFile('src/components/adult/AdultHomeDashboard.tsx');

  // Sticky bottom nav requires overflow-x-clip (not overflow-x-hidden) on shell containers
  assert.equal(
    appSrc.includes('overflow-x-hidden'),
    false,
    'App.tsx must use overflow-x-clip instead of overflow-x-hidden so sticky bottom nav stays pinned'
  );
  assert.ok(
    appSrc.includes('overflow-x-clip') && appSrc.includes('window.scrollTo(0, 0)'),
    'App.tsx must clip horizontal overflow safely and reset scroll on route/mode change'
  );

  // Top 600 must have zero duplicate canonical (arabicSkeleton|transliteration) entries
  const norm = (t: string) =>
    t
      .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, '')
      .replace(/[إأآٱ]/g, 'ا')
      .replace(/ى/g, 'ي')
      .trim();
  const seen = new Set<string>();
  for (const w of TOP_QURAN_VOCAB) {
    const key = `${norm(w.arabic)}|${w.transliteration.toLowerCase().replace(/[^a-z]/g, '')}`;
    assert.equal(seen.has(key), false, `Duplicate word found in TOP_QURAN_VOCAB: ${w.transliteration} (${w.arabic})`);
    seen.add(key);
  }

  // #1 Min must keep its curated Quran example verse (113:2) and not collide with Man (2:112)
  assert.equal(TOP_QURAN_VOCAB[0].transliteration, 'Min');
  assert.equal(TOP_QURAN_VOCAB[0].exampleRef, '113:2');
  const manWord = TOP_QURAN_VOCAB.find((w) => w.transliteration === 'Man');
  assert.ok(manWord && manWord.exampleRef === '2:112', 'Distinct word Man (Who) must remain separate from Min (From)');

  // High-contrast surface badge in Settings + New Delhi spacing + non-nested avatar button
  assert.ok(extraSrc.includes('<SyncStatusBadge compact tone="surface" />'));
  assert.equal(extraSrc.includes('NewDelhi:'), false, 'Qibla city preset must use "New Delhi" with a space');
  assert.ok(homeSrc.includes('interactive={false}'), 'Profile avatar inside header button must not nest interactive handlers');
});

test('Phase 27 Gapless Audio Engine: prebuffers next 2 Ayahs during playback and clears cleanly on stopAll', async () => {
  const { audioManager } = await import('../services/audioManager');
  const played: number[] = [];
  const completionQueue: Array<() => void> = [];

  audioManager.stopAll();
  audioManager.setCustomAyahPlaybackDriver((ctx) => {
    played.push(ctx.ayahNumberInSurah);
    completionQueue.push(ctx.onComplete);
  });

  try {
    const startRes = await audioManager.playFullSurah({
      surahNumber: 1,
      startFromAyah: 1,
      reciterName: 'Mishary Rashid Alafasy',
      isOnline: true,
    });
    assert.equal(startRes.ok, true);
    assert.deepEqual(played, [1]);

    // Allow microtasks for background 2-Ayah lookahead preloading to resolve
    await new Promise((r) => setTimeout(r, 25));
    const preloadedAfterAyah1 = audioManager.getPreloadedAyahKeys();
    assert.ok(
      preloadedAfterAyah1.includes('ar.alafasy:1:2') &&
        preloadedAfterAyah1.includes('ar.alafasy:1:3'),
      `Expected Ayahs 2 and 3 preloaded while Ayah 1 plays, got: ${JSON.stringify(preloadedAfterAyah1)}`
    );

    // Completing Ayah 1 must synchronously advance to Ayah 2 using preloaded entry (zero await gap)
    const finishAyah1 = completionQueue.shift();
    assert.ok(finishAyah1, 'Expected active Ayah 1 completion callback');
    finishAyah1();
    assert.deepEqual(played, [1, 2], 'Ayah 2 must start synchronously on Ayah 1 end');

    // Allow background preload of Ayah 4
    await new Promise((r) => setTimeout(r, 25));
    const preloadedAfterAyah2 = audioManager.getPreloadedAyahKeys();
    assert.ok(
      preloadedAfterAyah2.includes('ar.alafasy:1:3') &&
        preloadedAfterAyah2.includes('ar.alafasy:1:4'),
      `Expected Ayahs 3 and 4 preloaded while Ayah 2 plays, got: ${JSON.stringify(preloadedAfterAyah2)}`
    );

    audioManager.stopAll();
    assert.deepEqual(
      audioManager.getPreloadedAyahKeys(),
      [],
      'stopAll() must clear all preloaded audio entries'
    );
  } finally {
    audioManager.setCustomAyahPlaybackDriver(null);
    audioManager.stopAll();
  }
});

test('Phase 27 Quran Player & List UX: FullScreenQuranPlayer mounted, offline HardDrive icon, collapsible idle bar & bottom clearance', () => {
  const quranListSrc = readProjectFile('src/components/adult/AdultQuranListScreen.tsx');
  const fullPlayerSrc = readProjectFile('src/components/adult/FullScreenQuranPlayer.tsx');
  const adultModeSrc = readProjectFile('src/components/adult/AdultModeView.tsx');

  // Offline indicator uses HardDrive (not confusing checkmark)
  assert.ok(quranListSrc.includes('<HardDrive'), 'AdultQuranListScreen must use HardDrive icon for offline availability');
  assert.equal(quranListSrc.includes('<Check '), false, 'AdultQuranListScreen must not use confusing checkmark for offline status');

  // Collapsible idle bar + Surah #114 bottom clearance + Full-Screen Player trigger
  assert.ok(
    quranListSrc.includes('idleMiniBarCollapsed') &&
      quranListSrc.includes('pb-[calc(5.5rem+env(safe-area-inset-bottom))]') &&
      quranListSrc.includes('onOpenFullPlayer'),
    'AdultQuranListScreen must support collapsible idle bar, Surah #114 clearance, and Full-Screen Player trigger'
  );

  // FullScreenQuranPlayer wired in AdultModeView with portal mounting and real controls
  assert.ok(
    adultModeSrc.includes('<FullScreenQuranPlayer') &&
      fullPlayerSrc.includes('createPortal') &&
      fullPlayerSrc.includes('useAudioPlaybackClock') &&
      fullPlayerSrc.includes('VERIFIED_RECITER_EDITIONS') &&
      fullPlayerSrc.includes('getSurahPayload'),
    'FullScreenQuranPlayer must be mounted in AdultModeView via portal and wired to real audio clock, Qari list, and Surah verses'
  );

  // Design system hygiene
  assert.equal(fullPlayerSrc.includes('bg-[#FDFBF7]'), false);
  assert.equal(/text-\[(9|10)px\]/.test(fullPlayerSrc), false);
});

test('Phase 28 Seamless Audio Buffer: primes next Ayah inside final 500ms window and resets cleanly', async () => {
  const { audioManager } = await import('../services/audioManager');
  audioManager.stopAll();
  audioManager.setCustomAyahPlaybackDriver(() => {
    // Keep Ayah 1 active so we can simulate playback clock positions
  });

  try {
    const startRes = await audioManager.playFullSurah({
      surahNumber: 1,
      startFromAyah: 1,
      reciterName: 'Mishary Rashid Alafasy',
      isOnline: true,
    });
    assert.equal(startRes.ok, true);
    await new Promise((r) => setTimeout(r, 20));

    const beforeWindow = audioManager.getSeamlessBufferState();
    assert.equal(beforeWindow.preloadWindowMs, 500);
    assert.equal(beforeWindow.finalWindowPrimedForKey, null);

    // 800ms remaining -> outside final 500ms window
    assert.equal(audioManager.handleFinalWindowPreloadCheck(4.2, 5.0), false);
    assert.equal(audioManager.getSeamlessBufferState().finalWindowPrimedForKey, null);

    // 400ms remaining -> inside final 500ms window, primes next Ayah (1:2)
    assert.equal(audioManager.handleFinalWindowPreloadCheck(4.6, 5.0), true);
    assert.equal(
      audioManager.getSeamlessBufferState().finalWindowPrimedForKey,
      'ar.alafasy:1:2',
      'Final 500ms check must prime immediate next Ayah key'
    );

    audioManager.stopAll();
    const afterStop = audioManager.getSeamlessBufferState();
    assert.equal(afterStop.finalWindowPrimedForKey, null);
    assert.deepEqual(afterStop.preloadedKeys, []);
  } finally {
    audioManager.setCustomAyahPlaybackDriver(null);
    audioManager.stopAll();
  }
});

test('Phase 28 Quran Focus Mode & Flagship Consistency across Salah, Learn, and More', () => {
  const headerSrc = readProjectFile('src/components/adult/FlagshipScreenHeader.tsx');
  const focusSrc = readProjectFile('src/components/adult/QuranFocusModeOverlay.tsx');
  const adultModeSrc = readProjectFile('src/components/adult/AdultModeView.tsx');
  const extraSrc = readProjectFile('src/components/adult/AdultExtraScreens.tsx');
  const learnHubSrc = readProjectFile('src/components/adult/LearnHubOverview.tsx');
  const worshipTabsSrc = readProjectFile('src/components/adult/WorshipHubTabs.tsx');

  // Focus Mode mounted in AdultModeView and rendered via portal with distraction-free controls
  assert.ok(
    adultModeSrc.includes('<QuranFocusModeOverlay') &&
      adultModeSrc.includes('aria-label="Enter Focus Mode"') &&
      focusSrc.includes('createPortal') &&
      focusSrc.includes('h-dvh') &&
      focusSrc.includes('Exit Focus Mode'),
    'Quran Reader must wire portal-mounted QuranFocusModeOverlay with Enter/Exit Focus Mode'
  );

  // FlagshipScreenHeader shared across Salah, Learn, and More
  assert.ok(
    adultModeSrc.includes('<FlagshipScreenHeader') &&
      extraSrc.includes('<FlagshipScreenHeader') &&
      headerSrc.includes('adult_mosque_banner.webp'),
    'Salah, Learn, and More must use the shared FlagshipScreenHeader emerald mosque-arch header'
  );

  // Salah flagship Next Prayer & daily completion hero + golden WorshipHubTabs
  assert.ok(
    adultModeSrc.includes('computeNextPrayerState') &&
      worshipTabsSrc.includes('#F5B935') &&
      learnHubSrc.includes('adult_mosque_banner.webp'),
    'Salah, WorshipHubTabs, and LearnHubOverview must follow the flagship emerald & gold design language'
  );

  // Zero semantic/typography violations in new Phase 28 files
  for (const src of [headerSrc, focusSrc]) {
    assert.equal(src.includes('bg-[#FDFBF7]'), false);
    assert.equal(/text-\[(9|10)px\]/.test(src), false);
  }
});

test('Phase 29 Learn Hub Flagship Redesign: 12 real functional tiles, live search, Islamic Stories library & Journey CTA', () => {
  const learnHubSrc = readProjectFile('src/components/adult/LearnHubOverview.tsx');
  const extraSrc = readProjectFile('src/components/adult/AdultExtraScreens.tsx');

  // All 12 reference tiles present and wired
  for (const tile of [
    'Hifz Studio',
    'Surah Memorization',
    'Quran Vocabulary',
    'Recitation Practice',
    'Islamic Lessons',
    'Quizzes',
    'Seerah',
    '99 Names of Allah',
    'New Muslim Pathway',
    'Friday Hub',
    'Islamic Stories',
    'Prophets Family Tree',
    'Continue Your Learning Journey',
  ]) {
    assert.ok(learnHubSrc.includes(tile), `LearnHubOverview missing functional tile/banner: ${tile}`);
  }

  // Live Universal Learn Search + full offline Islamic Stories reader wired in AdultLessonsScreen
  assert.ok(
    extraSrc.includes('aria-label={hubSearchOpen ? \'Close Learn search\' : \'Search Learn\'}') &&
      extraSrc.includes("tab === 'Stories'") &&
      extraSrc.includes('getStoryCoverArtwork') &&
      extraSrc.includes('handleContinueJourney'),
    'AdultLessonsScreen must wire live Learn search, Islamic Stories library/reader, and Continue Journey handler'
  );

  // Zero light-only canvas or micro-text violations
  assert.equal(learnHubSrc.includes('bg-[#FDFBF7]'), false);
  assert.equal(/text-\[(9|10)px\]/.test(learnHubSrc), false);
});

test('Phase 30 Blind Recitation Engine & Dedicated Quran Learning Windows: reveals only on correct Arabic, blocks on mistake', async () => {
  const {
    evaluateRecitationTranscript,
    normalizeArabicForRecitation,
    tokenizeArabicAyahWords,
  } = await import('../engines/recitationBlindEngine');

  const fatiha1 = 'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ';
  const words = tokenizeArabicAyahWords(fatiha1);
  assert.equal(words.length, 4);

  const tokens = words.map((w, i) => ({
    globalIndex: i,
    ayahNumber: 1,
    wordIndexInAyah: i,
    displayText: w,
    normalized: normalizeArabicForRecitation(w),
  }));

  // 1. Correct recitation advances cursor and reveals matching words
  const okStep1 = evaluateRecitationTranscript(tokens, 0, 'بسم الله');
  assert.equal(okStep1.isMistake, false);
  assert.equal(okStep1.matchedCount, 2);
  assert.equal(okStep1.nextCursor, 2);

  // 2. Wrong recitation MUST NOT advance cursor and MUST flag mistake
  const wrongStep = evaluateRecitationTranscript(tokens, 2, 'الحمد لله');
  assert.equal(wrongStep.isMistake, true);
  assert.equal(wrongStep.matchedCount, 0);
  assert.equal(wrongStep.nextCursor, 2, 'Cursor must stay locked when user recites wrong word');

  // 3. Correct remaining words finish Ayah cleanly
  const okStep2 = evaluateRecitationTranscript(tokens, 2, 'الرحمن الرحيم');
  assert.equal(okStep2.isMistake, false);
  assert.equal(okStep2.matchedCount, 2);
  assert.equal(okStep2.nextCursor, 4);

  // 4. Both dedicated portal windows wired in AdultExtraScreens & clean of regressions
  const recitationSrc = readProjectFile('src/components/adult/RecitationPracticeModal.tsx');
  const memorizationSrc = readProjectFile('src/components/adult/SurahMemorizationModal.tsx');
  const extraSrc = readProjectFile('src/components/adult/AdultExtraScreens.tsx');

  assert.ok(
    extraSrc.includes('<RecitationPracticeModal') &&
      extraSrc.includes('<SurahMemorizationModal') &&
      recitationSrc.includes('createPortal') &&
      memorizationSrc.includes('createPortal'),
    'Both RecitationPracticeModal and SurahMemorizationModal must be portal-mounted in AdultLessonsScreen'
  );

  for (const src of [recitationSrc, memorizationSrc]) {
    assert.equal(src.includes('bg-[#FDFBF7]'), false);
    assert.equal(/text-\[(9|10)px\]/.test(src), false);
  }
});




