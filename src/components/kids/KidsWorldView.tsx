import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  Compass,
  Download,
  Droplets,
  Gift,
  Heart,
  Home,
  Loader2,
  Lock,
  Mic,
  Moon,
  MoreHorizontal,
  Pause,
  Play,
  Printer,
  RefreshCw,
  Repeat,
  Share2,
  ShieldCheck,
  Sparkles,
  Square,
  Star,
  Trash2,
  Trophy,
  Users,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useIlmizo, useTranslation } from '../../context/IlmizoContext';
import { getDeepUiCopy } from '../../services/deepUiLocalization';
import { ALL_114_SURAHS, BUNDLED_SURAH_AYAHS, getSurahPayload } from '../../data/quranData';
import {
  canMarkKidsSurahCompleted,
  JUZ_AMMA_37_SURAHS,
  KIDS_BADGES_CATALOG,
  KIDS_STORIES,
  QUIZ_PACKS,
  SALAH_STEPS,
  VERIFIED_DUAS,
} from '../../data/islamicContent';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useQuranAudioSync } from '../../hooks/useQuranAudioSync';
import { SelectSheetField } from '../sheets/SelectSheet';
import {
  CharacterAvatar,
  Kids3DMetallicBadge,
  MobileStatusBar,
  ScreenBackButton,
  SyncStatusBadge,
} from '../pwa/PWAComponents';
import { KIDS_ROUTE_ORDER, useSwipeNavigation } from '../../hooks/useSwipeNavigation';
import {
  aggregateKidsProgressByPeriod,
  assessVoiceActivityMetrics,
  getChildCertificateAchievements,
  normalizeSurahCertificateTitle,
  scoreKidsArabicRecitationMatch,
  supportsArabicSpeechRecognition,
  VoiceActivityAssessment,
} from '../../engines/kidsLearningEngines';
import {
  playKidsSalahStepHumanAudio,
  playKidsStudioHumanNarration,
  playStudioArabicPhraseWithoutRobotTts,
} from '../../services/realHumanArabicAudioService';
import { audioManager, useAudioManager } from '../../services/audioManager';
import { AyahItem } from '../../types/ilmizo';
import { InteractiveTajweedAyahView } from '../adult/Phase7To11Widgets';
import {
  playHumanDuaAudio,
  resolveDuaHumanAudio,
} from '../../services/humanDuaAndQaidaAudio';
import { NooraniQaidaCourseView } from './NooraniQaidaCourseView';
import { DailyTarbiyahPlanCard } from './DailyTarbiyahPlanCard';
import { GuidedTenMinQuestModal } from './GuidedTenMinQuestModal';
import { LiveWuduSalahBuddyModal } from './LiveWuduSalahBuddyModal';
import {
  CelebrationIntensity,
  QuestStarsShowerCelebration,
} from './QuestStarsShowerCelebration';
import { PersonalizedHeroStoryModal } from './PersonalizedHeroStoryModal';
import { SafeKidsAskIslamModal } from './SafeKidsAskIslamModal';
import { MadrasahHifzCheckinModal } from './MadrasahHifzCheckinModal';
import { SALAH_POSTURE_META, SalahPostureGuide } from './SalahPostureGuide';
import { getActiveMadrasahAssignmentForChild } from '../../services/tarbiyahPlusEngine';
import { QuranGardenView } from './QuranGardenView';
import { KidsNames99Screen } from './KidsNames99Screen';
import { loadKidsLearnedNames99 } from '../../data/asmaUlHusna3DDeck';
import {
  getNextTargetRewardForChild,
  requestRewardRedemption,
} from '../../services/parentRewardsEngine';
import {
  computeFamilyBarakahStreak,
  getLatestParentBlessingForChild,
  getLocalDateKeyForBarakah,
  getTodaysFamilyChallenge,
  isAdultFamilyBarakahDone,
  isChildFamilyBarakahDone,
  loadFamilyBarakahState,
  markChildFamilyBarakahDone,
  markParentBlessingSeen,
  PARENT_BLESSING_UPDATED_EVENT,
  ParentBlessingNote,
} from '../../services/familyBarakahEngine';
import { SleepTimerSheet, SleepTimerTriggerButton } from '../shared/SleepTimerSheet';
import { FamilyPlusPaywallModal } from '../shared/FamilyPlusPaywallModal';
import { CelebrationBurst } from '../shared/CelebrationBurst';
import { LivingMascot, inferAmbientMascotState } from '../shared/LivingMascot';
import {
  triggerAdventureMilestoneHaptic,
  triggerQuizCorrectHaptic,
  triggerSelectionHaptic,
} from '../../services/hapticsService';
import {
  getSpeechLangForUiLanguage,
  getStoryCoverArtwork,
  playStoryQuranVerse,
  splitStoryPageIntoSentences,
  STORY_QURAN_VERSES_MAP,
  TOP_FEATURED_STORY_IDS,
} from '../../services/storyArtworkAndAudio';
import { buildInteractiveStorybook } from '../../services/interactiveStorybookEngine';
import { buildDailyTarbiyahPlan } from '../../services/dailyTarbiyahPlanEngine';
import {
  ALL_STORIES_PACK_COUNT,
  canAccessStoryIndex,
  canCacheSingleStoryOffline,
  canDownloadFullStoryLibraryAudioPack,
  canDownloadTopStoriesAudioPack,
  canRecordFamilyStoryVoice,
  canUseAiTajweedCheck,
  isFamilyPlusActive,
  recordAiTajweedUsagePatch,
  TOP_STORIES_PACK_COUNT,
} from '../../services/subscriptionEngine';
import {
  deleteStoryVoiceRecording,
  getStoryVoiceRecording,
  isVoiceRecorderSupported,
  pickSupportedAudioMimeType,
  saveStoryVoiceRecording,
} from '../../services/storyVoiceRecorder';
import { playGentleCelebrationChime } from '../../services/celebrationEffects';
import {
  AiTajweedFeedbackResult,
  StudioVoiceStyle,
  analyzeRecitationWithAiTajweed,
} from '../../services/studioAudioAndTajweedService';
import {
  clearAllCachedStoryAudio,
  formatAudioCacheSizeMb,
  getStoryLibraryCacheSummary,
  resolveStoryPageHumanAudio,
  scheduleStarterStoriesWarmup,
  scheduleStoryReaderLookahead,
  StoryLibraryCacheSummary,
  StoryPrefetchProgressState,
  storyAudioPrefetchManager,
} from '../../services/storyAudioPrefetchService';
import { getLocalDateKeyWithOffset } from '../../engines/adultLearningEngines';
import { ArabicWordAdventureView } from './arabic-adventure/ArabicWordAdventureView';
import { ARABIC_ADVENTURE_HERO_IMAGE } from './arabic-adventure/arabicAdventureMedia';
import { computeArabicAdventureStats } from '../../services/arabicWordAdventureStore';

export { normalizeSurahCertificateTitle, getChildCertificateAchievements };

const KIDS_SURAH_OPTIONS = [
  ...JUZ_AMMA_37_SURAHS.slice()
    .reverse()
    .map((s) => ({
      number: s.surahNumber,
      title: `${s.surahNumber}. Surah ${s.meta.nameTranslit} (${s.meta.ayahCount} Ayahs)`,
    })),
];

export const KidsWorldView: React.FC = () => {
  const {
    kidsRoute,
    setKidsRoute,
    setMode,
    activeChild,
    childrenProfiles,
    setActiveChildId,
    updateChildProfile,
    completeKidsQuestStep,
    completeKidsStory,
    addNeedsPracticeItem,
    resolveNeedsPracticeItem,
    submitKidsGoodDeed,
    recordQuizAttempt,
    learningEvents,
    logLearningEvent,
    isAudioMuted,
    toggleAudioMute,
    registerSubScreenBackHandler,
    isKidsScreenTimeLocked,
    unlockKidsScreenTime,
    unlockKidsScreenTimeAsync,
    redeemParentTimeVoucherAsync,
    resetParentPinWithRecoveryCode,
    resetParentPinWithRecoveryCodeAsync,
    user,
    updateUser,
    resolvedTheme,
  } = useIlmizo();

  const audioState = useAudioManager();
  const { t, resolveText, isRTL, language } = useTranslation();
  const kidsNavUi = getDeepUiCopy(language);

  const {
    feedback: kidsSwipeFeedback,
    swipeHandlers: kidsSwipeHandlers,
  } = useSwipeNavigation({
    routes: KIDS_ROUTE_ORDER,
    activeRoute: kidsRoute,
    onSelectRoute: setKidsRoute,
    isRTL,
  });

  const [kidsToast, setKidsToast] = useState<string | null>(null);
  const [guidedQuestOpen, setGuidedQuestOpen] = useState(false);
  const [liveBuddyModal, setLiveBuddyModal] = useState<{
    open: boolean;
    mode: 'wudu' | 'salah';
  }>({ open: false, mode: 'salah' });
  const [latestParentBlessing, setLatestParentBlessing] = useState<ParentBlessingNote | null>(() =>
    getLatestParentBlessingForChild(activeChild.id)
  );
  const [rewardRefreshNonce, setRewardRefreshNonce] = useState(0);
  const [showRewardsPanel, setShowRewardsPanel] = useState(false);
  const [littleExplorerMode, setLittleExplorerMode] = useState<boolean>(
    () => activeChild.age <= 7
  );
  const [showMoreExplorerActivities, setShowMoreExplorerActivities] = useState(false);
  const [arabicInitialSubScreen, setArabicInitialSubScreen] = useState<'home' | 'stickers'>('home');

  useEffect(() => {
    setLittleExplorerMode(activeChild.age <= 7);
    setShowMoreExplorerActivities(false);
  }, [activeChild.id, activeChild.age]);

  useEffect(() => {
    const syncBlessing = () => {
      setLatestParentBlessing(getLatestParentBlessingForChild(activeChild.id));
    };
    syncBlessing();
    window.addEventListener(PARENT_BLESSING_UPDATED_EVENT, syncBlessing);
    window.addEventListener('storage', syncBlessing);
    return () => {
      window.removeEventListener(PARENT_BLESSING_UPDATED_EVENT, syncBlessing);
      window.removeEventListener('storage', syncBlessing);
    };
  }, [activeChild.id]);
  const showKidsToast = (msg: string) => {
    setKidsToast(msg);
    window.setTimeout(() => {
      setKidsToast((prev) => (prev === msg ? null : prev));
    }, 2600);
  };

  // Parent Screen-Time Lock Screen state
  const [lockPinDigits, setLockPinDigits] = useState<string>('');
  const [lockUnlockAction, setLockUnlockAction] = useState<'grant_10m' | 'grant_15m' | 'unlock_today'>('grant_10m');
  const [lockErrorMsg, setLockErrorMsg] = useState<string | null>(null);
  const [showLockRecovery, setShowLockRecovery] = useState(false);
  const [lockRecoveryCodeInput, setLockRecoveryCodeInput] = useState('');
  const [lockRecoveryNewPin, setLockRecoveryNewPin] = useState('');
  const [lockRecoveryMsg, setLockRecoveryMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [showLockVoucher, setShowLockVoucher] = useState(false);
  const [lockVoucherInput, setLockVoucherInput] = useState('');
  const [lockVoucherMsg, setLockVoucherMsg] = useState<{ ok: boolean; text: string } | null>(null);

  // Screen 3: Quran Learning state (Learn -> Practice -> Demonstrate -> Review -> Next Step)
  const [kidsSurahNum, setKidsSurahNum] = useState<number>(112); // Surah Al-Ikhlas default
  const [kidsAyahIdx, setKidsAyahIdx] = useState<number>(0);
  const [quranModeTab, setQuranModeTab] = useState<'Learn' | 'Practice' | 'Recite' | 'Meaning'>(
    'Learn'
  );
  const [playbackSpeed, setPlaybackSpeed] = useState<1 | 0.75>(1);
  const [wordPracticeAnswered, setWordPracticeAnswered] = useState<'correct' | 'wrong' | null>(
    null
  );
  const prefersReducedMotion = useReducedMotion();
  const isPlayingKidsAudio =
    audioState.status === 'playing' || audioState.status === 'loading';

  // Screen 4: Recitation Practice state (Web Audio AnalyserNode RMS + MediaRecorder + optional Web Speech Arabic recognition)
  const [isRecordingMic, setIsRecordingMic] = useState(false);
  const [micDone, setMicDone] = useState(false);
  const [recordedAudioUrl, setRecordedAudioUrl] = useState<string | null>(null);
  const [recognizedArabic, setRecognizedArabic] = useState<string>('');
  const [speechMatchScore, setSpeechMatchScore] = useState<number | null>(null);
  const [voiceBands, setVoiceBands] = useState<number[]>([
    8, 16, 24, 14, 28, 20, 12, 26, 18, 10, 22, 14, 8,
  ]);
  const [voiceAssessment, setVoiceAssessment] = useState<VoiceActivityAssessment | null>(null);
  const [micPermissionError, setMicPermissionError] = useState<string | null>(null);
  const [recitationSelfRating, setRecitationSelfRating] = useState<'clear' | 'practice' | null>(
    null
  );
  const [ayaanTapCheer, setAyaanTapCheer] = useState<string | null>(null);
  const hasSpeechRecognition = React.useMemo(() => supportsArabicSpeechRecognition(), []);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const speechRecRef = useRef<any>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const rafIdRef = useRef<number | null>(null);
  const rmsSamplesRef = useRef<number[]>([]);
  const recordingStartRef = useRef<number>(0);
  const recordedAudioBlobRef = useRef<Blob | null>(null);
  const [hasRecordedBlob, setHasRecordedBlob] = useState(false);
  const [aiTajweedLoading, setAiTajweedLoading] = useState(false);
  const [aiTajweedError, setAiTajweedError] = useState<string | null>(null);
  const [aiTajweedResult, setAiTajweedResult] = useState<AiTajweedFeedbackResult | null>(null);

  // Screen 5: Duas Learning state
  const [kidsDuaIdx, setKidsDuaIdx] = useState(0);
  const [duaSituationFilter, setDuaSituationFilter] = useState<
    'All' | 'Morning' | 'Eating' | 'Sleeping' | 'Masjid' | 'Home'
  >('All');
  const [duaPracticeCountById, setDuaPracticeCountById] = useState<Record<string, number>>({});
  const [duaPracticeMode, setDuaPracticeMode] = useState<'card' | 'quiz' | 'use_it'>('card');
  const [duaQuizPicked, setDuaQuizPicked] = useState<number | null>(null);

  // Screen 6: Salah Learning state
  const [salahStepIdx, setSalahStepIdx] = useState(0);
  const [salahQuizPicked, setSalahQuizPicked] = useState<number | null>(null);
  const [salahSlowVoice, setSalahSlowVoice] = useState<boolean>(true);

  // Screen 7: Stories state
  const [storyCat, setStoryCat] = useState<
    'Featured' | 'All' | 'Prophets' | 'Companions' | 'Akhlaq'
  >('All');
  const [activeStoryId, setActiveStoryId] = useState<string | null>(null);
  const [storyPageIdx, setStoryPageIdx] = useState(0);
  const [storyMoralChecked, setStoryMoralChecked] = useState(false);
  const [storyChoicePicked, setStoryChoicePicked] = useState<number | null>(null);
  const [storySpeed, setStorySpeed] = useState<0.85 | 1>(0.85);
  const [storyActiveSentenceIdx, setStoryActiveSentenceIdx] = useState<number | null>(null);
  const [storyQuizPicked, setStoryQuizPicked] = useState<number | null>(null);
  const [storyVoiceMode, setStoryVoiceMode] = useState<'studio' | 'device'>('studio');
  const [storyVoicePersona, setStoryVoicePersona] = useState<StudioVoiceStyle>('storyteller');
  const [loadingStudioStoryAudio, setLoadingStudioStoryAudio] = useState(false);
  const [studioOfflineNotice, setStudioOfflineNotice] = useState<{
    storyId: string;
    pageIndex: number;
    message: string;
    isOfflineUncached: boolean;
  } | null>(null);
  const [storyLibrarySummary, setStoryLibrarySummary] = useState<StoryLibraryCacheSummary>({
    totalStories: KIDS_STORIES.length,
    totalPages: KIDS_STORIES.reduce(
      (sum, s) => sum + (s.localizedPages?.[user.language]?.length ?? s.pages.length),
      0
    ),
    cachedStoriesCount: 0,
    partiallyCachedStoriesCount: 0,
    cachedPagesCount: 0,
    totalBytes: 0,
    storyStatusMap: {},
  });
  const [prefetchState, setPrefetchState] = useState<StoryPrefetchProgressState>(() =>
    storyAudioPrefetchManager.getState()
  );
  const studioStoryBlobUrlRef = useRef<string | null>(null);
  const [storyCelebration, setStoryCelebration] = useState<{
    visible: boolean;
    title: string;
    subtitle: string;
  }>({ visible: false, title: '', subtitle: '' });
  const [heroStoryModalOpen, setHeroStoryModalOpen] = useState(false);
  const [askIslamModalOpen, setAskIslamModalOpen] = useState(false);
  const [madrasahHifzModalOpen, setMadrasahHifzModalOpen] = useState(false);
  const [madrasahNonce, setMadrasahNonce] = useState(0);
  const storyNarrationTokenRef = useRef<number>(0);
  const [customStoryVoiceUrl, setCustomStoryVoiceUrl] = useState<string | null>(null);
  const [customStoryVoiceDuration, setCustomStoryVoiceDuration] = useState<number>(0);
  const [isRecordingStoryVoice, setIsRecordingStoryVoice] = useState<boolean>(false);
  const storyVoiceRecorderRef = useRef<MediaRecorder | null>(null);
  const storyVoiceStreamRef = useRef<MediaStream | null>(null);
  const storyVoiceChunksRef = useRef<Blob[]>([]);
  const storyVoiceStartRef = useRef<number>(0);
  const customStoryVoiceUrlRef = useRef<string | null>(null);

  const refreshStoryLibrarySummary = React.useCallback(() => {
    void getStoryLibraryCacheSummary({
      stories: KIDS_STORIES,
      language: user.language,
      voiceStyle: storyVoicePersona,
    }).then((summary) => {
      setStoryLibrarySummary(summary);
    });
  }, [user.language, storyVoicePersona]);

  useEffect(() => {
    const unsubscribe = storyAudioPrefetchManager.subscribe((nextState) => {
      setPrefetchState(nextState);
    });
    return () => {
      unsubscribe();
    };
  }, []);

  useEffect(() => {
    refreshStoryLibrarySummary();
  }, [
    refreshStoryLibrarySummary,
    prefetchState.completedTasks,
    prefetchState.status,
    activeStoryId,
    storyPageIdx,
  ]);

  useEffect(() => {
    setStudioOfflineNotice(null);
  }, [activeStoryId, storyPageIdx, storyVoiceMode, storyVoicePersona]);

  useEffect(() => {
    if (kidsRoute !== 'stories') return;
    if (!activeStoryId) {
      const featuredFirst = [
        ...TOP_FEATURED_STORY_IDS.map((id) => KIDS_STORIES.find((s) => s.id === id)).filter(
          (s): s is (typeof KIDS_STORIES)[number] => Boolean(s)
        ),
        ...KIDS_STORIES.filter((s) => !TOP_FEATURED_STORY_IDS.includes(s.id)),
      ];
      return scheduleStarterStoriesWarmup({
        stories: featuredFirst,
        language: user.language,
        voiceStyle: storyVoicePersona,
        count: 10,
        onCachedUpdated: refreshStoryLibrarySummary,
      });
    }
    return scheduleStoryReaderLookahead({
      stories: KIDS_STORIES,
      currentStoryId: activeStoryId,
      currentPageIndex: storyPageIdx,
      language: user.language,
      voiceStyle: storyVoicePersona,
      onCachedUpdated: refreshStoryLibrarySummary,
    });
  }, [
    kidsRoute,
    activeStoryId,
    storyPageIdx,
    user.language,
    storyVoicePersona,
    refreshStoryLibrarySummary,
  ]);

  useEffect(() => {
    return () => {
      storyAudioPrefetchManager.cancelPrefetch();
      if (studioStoryBlobUrlRef.current) {
        try {
          URL.revokeObjectURL(studioStoryBlobUrlRef.current);
        } catch {
          // ignore
        }
        studioStoryBlobUrlRef.current = null;
      }
    };
  }, []);

  const stopActiveStoryVoiceCapture = (discard: boolean) => {
    const rec = storyVoiceRecorderRef.current;
    if (rec && rec.state !== 'inactive') {
      if (discard) {
        rec.onstop = null;
      }
      try {
        rec.stop();
      } catch {
        // Ignore stop error if already inactive
      }
    }
    storyVoiceRecorderRef.current = null;
    if (storyVoiceStreamRef.current) {
      storyVoiceStreamRef.current.getTracks().forEach((tr) => tr.stop());
      storyVoiceStreamRef.current = null;
    }
    setIsRecordingStoryVoice(false);
  };

  useEffect(() => {
    let active = true;
    stopActiveStoryVoiceCapture(true);
    if (customStoryVoiceUrlRef.current) {
      URL.revokeObjectURL(customStoryVoiceUrlRef.current);
      customStoryVoiceUrlRef.current = null;
    }
    setCustomStoryVoiceUrl(null);
    setCustomStoryVoiceDuration(0);

    if (!activeStoryId) return () => {
      active = false;
    };

    void getStoryVoiceRecording(activeStoryId, storyPageIdx).then((rec) => {
      if (!active || !rec?.blob) return;
      const objUrl = URL.createObjectURL(rec.blob);
      customStoryVoiceUrlRef.current = objUrl;
      setCustomStoryVoiceUrl(objUrl);
      setCustomStoryVoiceDuration(rec.durationSec || 1);
    });

    return () => {
      active = false;
      stopActiveStoryVoiceCapture(true);
      if (customStoryVoiceUrlRef.current) {
        URL.revokeObjectURL(customStoryVoiceUrlRef.current);
        customStoryVoiceUrlRef.current = null;
      }
    };
  }, [activeStoryId, storyPageIdx]);

  // Parent-Gated Family Plus Paywall state
  const [kidsPaywallOpen, setKidsPaywallOpen] = useState(false);
  const [kidsPaywallReason, setKidsPaywallReason] = useState<string | undefined>(undefined);
  const openKidsPaywall = (reason: string) => {
    setKidsPaywallReason(reason);
    setKidsPaywallOpen(true);
  };

  // Screen 8: Adventure Map selected island preview & milestone haptic tracking
  const [selectedIslandNum, setSelectedIslandNum] = useState<number | null>(null);
  const [celebratedIslandNums, setCelebratedIslandNums] = useState<number[]>([]);
  const prevAdventureMilestonesRef = useRef<{
    childId: string;
    completedCount: number;
    unlockedCount: number;
    unlockedNode: number;
  } | null>(null);

  // Compute Adventure Map milestone progress for activeChild and fire subtle haptic on newly completed/unlocked milestones
  useEffect(() => {
    const completedStepTotal = Object.values(activeChild.questStepsCompleted).filter(Boolean).length;
    const completedStoryCount = activeChild.completedStoryIds?.length || 0;
    const completedFlags = [
      completedStepTotal >= 1 || activeChild.questStepsCompleted.family, // Island 1: Ilmizo Home
      activeChild.questStepsCompleted.quran || activeChild.completedSurahs.length > 0, // Island 2: Quran Valley
      activeChild.questStepsCompleted.dua, // Island 3: Dua Garden
      activeChild.stars >= 5 && activeChild.questStepsCompleted.salah, // Island 5: Salah Garden
      activeChild.stars >= 10 && completedStoryCount > 0, // Island 7: Story Village
      activeChild.stars >= 15, // Island 8: Stars & Night Journey
    ];
    const completedCount = completedFlags.filter(Boolean).length;
    const unlockedCount = [0, 0, 0, 5, 10, 15].filter((req) => activeChild.stars >= req).length;
    const unlockedNode = activeChild.unlockedAdventureNode || 1;

    const prev = prevAdventureMilestonesRef.current;
    if (prev && prev.childId === activeChild.id) {
      if (
        completedCount > prev.completedCount ||
        unlockedCount > prev.unlockedCount ||
        unlockedNode > prev.unlockedNode
      ) {
        void triggerAdventureMilestoneHaptic();
      }
    }
    prevAdventureMilestonesRef.current = {
      childId: activeChild.id,
      completedCount,
      unlockedCount,
      unlockedNode,
    };
  }, [
    activeChild.id,
    activeChild.stars,
    activeChild.unlockedAdventureNode,
    activeChild.questStepsCompleted.quran,
    activeChild.questStepsCompleted.dua,
    activeChild.questStepsCompleted.quiz,
    activeChild.questStepsCompleted.salah,
    activeChild.questStepsCompleted.family,
    activeChild.completedSurahs.length,
    activeChild.completedStoryIds?.length,
  ]);

  // Framer Motion Confetti & Stars Shower state for Kids quest completions
  const [questShower, setQuestShower] = useState<{
    visible: boolean;
    burstId: number;
    intensity: CelebrationIntensity;
    overlayOnly: boolean;
    title: string;
    subtitle: string;
    starsEarned?: number;
  }>({
    visible: false,
    burstId: 0,
    intensity: 'step',
    overlayOnly: false,
    title: '',
    subtitle: '',
  });
  const lastQuestShowerAtRef = useRef<number>(0);

  const triggerQuestShower = React.useCallback(
    (opts: {
      intensity: CelebrationIntensity;
      overlayOnly?: boolean;
      title?: string;
      subtitle?: string;
      starsEarned?: number;
      chime?: 'star' | 'lesson_complete';
      force?: boolean;
    }) => {
      const now = Date.now();
      if (!opts.force && now - lastQuestShowerAtRef.current < 550) return;
      lastQuestShowerAtRef.current = now;
      playGentleCelebrationChime(
        opts.chime ?? (opts.intensity === 'grand' ? 'lesson_complete' : 'star')
      );
      void triggerAdventureMilestoneHaptic();
      setQuestShower((prev) => ({
        visible: true,
        burstId: prev.burstId + 1,
        intensity: opts.intensity,
        overlayOnly: Boolean(opts.overlayOnly),
        title: opts.title ?? `MashaAllah, ${activeChild.name}!`,
        subtitle: opts.subtitle ?? 'Quest completed! Keep shining!',
        starsEarned: opts.starsEarned,
      }));
    },
    [activeChild.name]
  );

  // Detect any newly completed Daily Quest step for activeChild and shower confetti & stars
  const prevQuestStepsRef = useRef<{
    childId: string;
    steps: typeof activeChild.questStepsCompleted;
  } | null>(null);

  useEffect(() => {
    const currentSteps = activeChild.questStepsCompleted;
    const prev = prevQuestStepsRef.current;

    if (prev && prev.childId === activeChild.id && !guidedQuestOpen) {
      const stepLabels: Record<keyof typeof currentSteps, string> = {
        quran: 'Quran Time',
        dua: 'Sunnah Dua',
        quiz: 'Daily Quiz',
        salah: 'Salah Practice',
        family: 'Family Good Deed',
      };
      const newlyCompleted = (
        Object.keys(stepLabels) as Array<keyof typeof currentSteps>
      ).filter((key) => currentSteps[key] && !prev.steps[key]);

      if (newlyCompleted.length > 0) {
        const totalDone = Object.values(currentSteps).filter(Boolean).length;
        const isAllComplete = totalDone >= 5;
        const label = stepLabels[newlyCompleted[0]];
        triggerQuestShower({
          intensity: isAllComplete ? 'grand' : 'step',
          overlayOnly: kidsRoute === 'mission_complete',
          title: isAllComplete
            ? `All 5 Quests Complete, ${activeChild.name}!`
            : `MashaAllah, ${activeChild.name}!`,
          subtitle: isAllComplete
            ? 'You finished Today’s full Tarbiyah Mission!'
            : `${label} Quest Complete!`,
          starsEarned: isAllComplete ? 25 : 5,
          chime: isAllComplete ? 'lesson_complete' : 'star',
        });
      }
    }

    prevQuestStepsRef.current = {
      childId: activeChild.id,
      steps: { ...currentSteps },
    };
  }, [
    activeChild.id,
    activeChild.name,
    activeChild.questStepsCompleted.quran,
    activeChild.questStepsCompleted.dua,
    activeChild.questStepsCompleted.quiz,
    activeChild.questStepsCompleted.salah,
    activeChild.questStepsCompleted.family,
    guidedQuestOpen,
    kidsRoute,
    triggerQuestShower,
  ]);

  // Launch a Grand Confetti & Stars Shower whenever a child arrives on Mission Complete
  useEffect(() => {
    if (kidsRoute !== 'mission_complete') return;
    triggerQuestShower({
      intensity: 'grand',
      overlayOnly: true,
      chime: 'lesson_complete',
    });
  }, [kidsRoute, triggerQuestShower]);

  // Screen 9: Daily Quiz state
  const [quizQIdx, setQuizQIdx] = useState(0);
  const [quizSelected, setQuizSelected] = useState<number | null>(null);
  const [kidsQuizScore, setKidsQuizScore] = useState(0);

  // Screen 10 & 11: Good Deed & Family Challenge selection
  const [selectedDeedIdx, setSelectedDeedIdx] = useState(0);
  const [selectedFamilyIdx, setSelectedFamilyIdx] = useState(0);

  // Screen 13: Progress state
  const [progressRange, setProgressRange] = useState<'Week' | 'Month' | 'All Time'>('Week');

  // Screen 15 & 16: Badges & Certificate state
  const [badgeTab, setBadgeTab] = useState<'Badges' | 'Certificates'>('Badges');
  const [selectedBadgeId, setSelectedBadgeId] = useState<string | null>(null);
  const [certAchievementIdx, setCertAchievementIdx] = useState(0);
  const [showQuranGarden, setShowQuranGarden] = useState(false);
  const [kidsSleepSheetOpen, setKidsSleepSheetOpen] = useState(false);

  const [dynamicKidsAyahs, setDynamicKidsAyahs] = useState<Record<number, AyahItem[]>>({});
  const [practicedAyahsBySurah, setPracticedAyahsBySurah] = useState<Record<number, number[]>>({});
  const practicedAyahsBySurahRef = useRef<Record<number, number[]>>({});

  React.useEffect(() => {
    if (BUNDLED_SURAH_AYAHS[kidsSurahNum] || dynamicKidsAyahs[kidsSurahNum]) return;
    let active = true;
    getSurahPayload(kidsSurahNum, user.language, user.reciterName)
      .then((payload) => {
        if (active && payload.ayahs.length > 0) {
          setDynamicKidsAyahs((prev) => ({ ...prev, [kidsSurahNum]: payload.ayahs }));
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [kidsSurahNum, user.language, user.reciterName, dynamicKidsAyahs]);

  const kidsSurahAyahs =
    BUNDLED_SURAH_AYAHS[kidsSurahNum] ||
    dynamicKidsAyahs[kidsSurahNum] ||
    BUNDLED_SURAH_AYAHS[112];
  const currentKidsAyah = kidsSurahAyahs[kidsAyahIdx] || kidsSurahAyahs[0];
  const currentSurahMeta =
    ALL_114_SURAHS.find((s) => s.number === kidsSurahNum) || ALL_114_SURAHS[111];

  const stopRecordingPractice = React.useCallback(() => {
    setIsRecordingMic(false);
    if (rafIdRef.current !== null) {
      cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }
    if (recordingStartRef.current > 0) {
      const durationMs = Date.now() - recordingStartRef.current;
      recordingStartRef.current = 0;
      const assessment = assessVoiceActivityMetrics(rmsSamplesRef.current, durationMs);
      setVoiceAssessment(assessment);
    }
    setVoiceBands([8, 16, 24, 14, 28, 20, 12, 26, 18, 10, 22, 14, 8]);
    if (audioCtxRef.current) {
      try {
        void audioCtxRef.current.close();
      } catch {
        // ignore AudioContext close errors
      }
      audioCtxRef.current = null;
    }
    analyserRef.current = null;
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      try {
        mediaRecorderRef.current.stop();
      } catch {
        // ignore recorder stop errors
      }
    }
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
    }
    if (speechRecRef.current) {
      try {
        speechRecRef.current.stop();
      } catch {
        // ignore speech recognition stop errors
      }
      speechRecRef.current = null;
    }
  }, []);

  React.useEffect(() => {
    const unregister = audioManager.registerExternalCleanup(stopRecordingPractice);
    return () => {
      unregister();
      stopRecordingPractice();
    };
  }, [stopRecordingPractice]);

  React.useEffect(() => {
    if (isKidsScreenTimeLocked) {
      stopRecordingPractice();
      audioManager.stopAll();
    }
  }, [isKidsScreenTimeLocked, stopRecordingPractice]);

  React.useEffect(() => {
    if (kidsRoute !== 'stories' || !activeStoryId) {
      registerSubScreenBackHandler(null);
      return;
    }
    registerSubScreenBackHandler(() => {
      audioManager.stopAll();
      setActiveStoryId(null);
      setStoryMoralChecked(false);
      return true;
    });
    return () => registerSubScreenBackHandler(null);
  }, [kidsRoute, activeStoryId, registerSubScreenBackHandler]);

  const speakArabic = (text: string, audioUrl?: string, trackId?: string, _title?: string) => {
    if (isAudioMuted) {
      showKidsToast('Sound is muted. Tap Sound to unmute.');
      return;
    }
    audioManager.setPlaybackRate(playbackSpeed);
    if (audioUrl) {
      audioManager.playAudioUrl({
        id: trackId || `kids-arabic-${kidsSurahNum}-${kidsAyahIdx}`,
        url: audioUrl,
        allowTtsFallback: false,
        rate: playbackSpeed,
        onError: (err) => showKidsToast(err),
      });
      return;
    }

    void playStudioArabicPhraseWithoutRobotTts({
      trackId: trackId || `kids-arabic-studio-${text.slice(0, 16)}`,
      arabicText: text,
      rate: playbackSpeed,
      onStatus: showKidsToast,
    });
  };

  const markKidsAyahPracticed = (ayahNumberInSurah: number) => {
    const prevPracticed = practicedAyahsBySurahRef.current[kidsSurahNum] || [];
    const nextPracticed = prevPracticed.includes(ayahNumberInSurah)
      ? prevPracticed
      : [...prevPracticed, ayahNumberInSurah];
    practicedAyahsBySurahRef.current = {
      ...practicedAyahsBySurahRef.current,
      [kidsSurahNum]: nextPracticed,
    };
    setPracticedAyahsBySurah((prev) => ({
      ...prev,
      [kidsSurahNum]: nextPracticed,
    }));
    const isSurahFullyPracticed = canMarkKidsSurahCompleted({
      surahNumber: kidsSurahNum,
      practicedAyahNumbers: nextPracticed,
    }).eligible;
    completeKidsQuestStep(
      'quran',
      `${currentSurahMeta.nameTranslit} Ayah ${ayahNumberInSurah}`,
      isSurahFullyPracticed ? currentSurahMeta.nameTranslit : undefined
    );
  };

  // Unified Quran audio sync for Kids: auto-advances Ayah, triggers subtle @capacitor/haptics
  // on verse transition, smoothly auto-scrolls, and marks each recited Ayah practiced.
  const {
    isAyahHighlighted: isKidsAyahHighlighted,
    registerAyahElement: registerKidsAyahElement,
  } = useQuranAudioSync({
    surahNumber: kidsSurahNum,
    ayahs: kidsSurahAyahs,
    activeAyahIdx: kidsAyahIdx,
    onAyahIndexChange: setKidsAyahIdx,
    onVerseAdvance: markKidsAyahPracticed,
    enabled: kidsRoute === 'quran_learning',
    enableHaptics: true,
    autoScroll: true,
  });

  const playKidsSurahContinuous = () => {
    if (isAudioMuted) {
      showKidsToast('Sound is muted. Tap Sound to unmute.');
      return;
    }
    audioManager.setPlaybackRate(playbackSpeed);
    markKidsAyahPracticed(currentKidsAyah.numberInSurah);

    void audioManager.playFullSurah({
      surahNumber: kidsSurahNum,
      startFromAyah: currentKidsAyah.numberInSurah,
      reciterName: user.reciterName,
      rate: playbackSpeed,
      repeatOption: 1,
      onAyahChange: (_sNum, nextAyahNum) => {
        const nextIdx = kidsSurahAyahs.findIndex((a) => a.numberInSurah === nextAyahNum);
        if (nextIdx >= 0) {
          setKidsAyahIdx(nextIdx);
        }
      },
      onSequenceComplete: () => {
        showKidsToast(`MashaAllah! Finished ${currentSurahMeta.nameTranslit}`);
      },
      onError: (msg) => showKidsToast(msg),
    });
  };

  const speakEnglishText = (text: string, trackId?: string, _title?: string) => {
    if (isAudioMuted) {
      showKidsToast('Sound is muted. Tap Sound to unmute.');
      return;
    }
    const cleanId = trackId || `kids-en-${text.slice(0, 20)}`;
    void playKidsStudioHumanNarration({
      trackId: cleanId,
      storyId: cleanId,
      pageIndex: 0,
      text,
      language: 'en',
      voiceStyle: 'teacher',
      rate: 0.96,
      onStatus: showKidsToast,
    });
  };

  const handleToggleMicRecording = async () => {
    if (isRecordingMic) {
      setMicDone(true);
      stopRecordingPractice();
      return;
    }

    audioManager.stopAll();
    setRecitationSelfRating(null);
    setRecognizedArabic('');
    setSpeechMatchScore(null);
    setVoiceAssessment(null);
    setMicPermissionError(null);
    setAiTajweedError(null);
    setAiTajweedResult(null);
    recordedAudioBlobRef.current = null;
    setHasRecordedBlob(false);
    if (recordedAudioUrl) {
      try {
        URL.revokeObjectURL(recordedAudioUrl);
      } catch {
        // ignore revoke error
      }
      setRecordedAudioUrl(null);
    }
    rmsSamplesRef.current = [];
    recordingStartRef.current = Date.now();
    setIsRecordingMic(true);
    setMicDone(false);

    // Start Web Speech API Arabic recognition if available in browser
    const SpeechRecognitionCtor =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognitionCtor) {
      try {
        const recognition = new SpeechRecognitionCtor();
        recognition.lang = 'ar-SA';
        recognition.interimResults = true;
        recognition.continuous = false;
        recognition.onresult = (event: any) => {
          const transcript = Array.from(event.results)
            .map((r: any) => r[0]?.transcript || '')
            .join(' ');
          setRecognizedArabic(transcript);
          const matchResult = scoreKidsArabicRecitationMatch(
            currentKidsAyah.arabicUthmani,
            transcript
          );
          if (matchResult.totalWords > 0 && transcript.trim().length > 0) {
            setSpeechMatchScore(matchResult.percentage);
          }
        };
        recognition.start();
        speechRecRef.current = recognition;
      } catch {
        // Fallback gracefully if SpeechRecognition cannot start
      }
    }

    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        mediaStreamRef.current = stream;

        // Live Web Audio API RMS metering (cross-platform iOS Safari, Firefox, Chrome, Android WebView)
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (AudioCtx) {
          try {
            const audioCtx = new AudioCtx();
            audioCtxRef.current = audioCtx;
            const source = audioCtx.createMediaStreamSource(stream);
            const analyser = audioCtx.createAnalyser();
            analyser.fftSize = 256;
            source.connect(analyser);
            analyserRef.current = analyser;

            const timeDomain = new Uint8Array(analyser.fftSize);
            const freqData = new Uint8Array(analyser.frequencyBinCount);
            const tickMeter = () => {
              if (!analyserRef.current) return;
              analyserRef.current.getByteTimeDomainData(timeDomain);
              let sumSq = 0;
              for (let i = 0; i < timeDomain.length; i++) {
                const centered = (timeDomain[i] - 128) / 128;
                sumSq += centered * centered;
              }
              const rms = Math.sqrt(sumSq / timeDomain.length);
              rmsSamplesRef.current.push(rms);

              analyserRef.current.getByteFrequencyData(freqData);
              const step = Math.max(1, Math.floor(freqData.length / 13));
              const nextBands = Array.from({ length: 13 }, (_, idx) => {
                const binVal = freqData[Math.min(freqData.length - 1, idx * step)] || 0;
                return Math.max(6, Math.min(32, Math.round(6 + (binVal / 255) * 26)));
              });
              setVoiceBands(nextBands);
              rafIdRef.current = requestAnimationFrame(tickMeter);
            };
            rafIdRef.current = requestAnimationFrame(tickMeter);
          } catch {
            // AudioContext setup optional if browser restricts Web Audio
          }
        }

        if (typeof MediaRecorder !== 'undefined') {
          const recorder = new MediaRecorder(stream);
          audioChunksRef.current = [];
          recorder.ondataavailable = (ev) => {
            if (ev.data.size > 0) audioChunksRef.current.push(ev.data);
          };
          recorder.onstop = () => {
            const mimeType = recorder.mimeType || 'audio/webm';
            const blob = new Blob(audioChunksRef.current, { type: mimeType });
            if (blob.size > 0) {
              recordedAudioBlobRef.current = blob;
              setHasRecordedBlob(true);
              const url = URL.createObjectURL(blob);
              setRecordedAudioUrl(url);
            }
            stream.getTracks().forEach((track) => track.stop());
          };
          mediaRecorderRef.current = recorder;
          recorder.start();
        }
      } catch {
        setMicPermissionError(
          'Microphone permission was denied or unavailable on this device. Tap "Listen to Qari" to practice along aloud.'
        );
        stopRecordingPractice();
      }
    } else {
      setMicPermissionError(
        'Microphone capture is not supported in this browser context. Tap "Listen to Qari" to practice along aloud.'
      );
      stopRecordingPractice();
    }
  };

  const handleRunKidsAiTajweed = async () => {
    const blob = recordedAudioBlobRef.current;
    if (!blob || blob.size < 256) {
      showKidsToast('Record your recitation with the mic first!');
      return;
    }
    const todayKey = getLocalDateKeyWithOffset(0, new Date());
    const quota = canUseAiTajweedCheck(user, todayKey);
    if (!quota.allowed) {
      openKidsPaywall(
        'You used all 2 Free daily AI Tajweed checks today. Upgrade to Adult Quran Plus (₹99/yr) or Family Plus (₹199/yr) for unlimited Harakat & Makhraj AI feedback!'
      );
      return;
    }
    setAiTajweedLoading(true);
    setAiTajweedError(null);
    const res = await analyzeRecitationWithAiTajweed({
      audioBlob: blob,
      targetArabic: currentKidsAyah.arabicUthmani,
      targetTransliteration: currentKidsAyah.transliteration,
      uiLanguage: user.language,
      mode: 'kids',
    });
    setAiTajweedLoading(false);
    if (res.ok && res.result) {
      updateUser(recordAiTajweedUsagePatch(user, todayKey));
      setAiTajweedResult(res.result);
      if (res.result.overallScore >= 80) {
        playGentleCelebrationChime('star');
      }
    } else {
      setAiTajweedError(res.error || 'AI Tajweed check unavailable.');
    }
  };

  const triggerAyaanInteraction = (phrase: string) => {
    setAyaanTapCheer(phrase);
    speakEnglishText(phrase, 'ayaan-cheer', 'Ayaan Helper');
    window.setTimeout(() => {
      setAyaanTapCheer((prev) => (prev === phrase ? null : prev));
    }, 2400);
  };

  const handleSwitchKidsSurah = (nextSurahNum: number) => {
    audioManager.stopAll();
    setKidsSurahNum(nextSurahNum);
    setKidsAyahIdx(0);
    setWordPracticeAnswered(null);
    setAiTajweedResult(null);
    setAiTajweedError(null);
    recordedAudioBlobRef.current = null;
    setHasRecordedBlob(false);
  };

  const handleDownloadCertificateSvg = (achievementTitle: string) => {
    const svgContent = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="560" viewBox="0 0 800 560">
      <rect width="800" height="560" rx="32" fill="#FFFDF7" stroke="#D4AF37" stroke-width="14"/>
      <rect x="28" y="28" width="744" height="504" rx="20" fill="none" stroke="#14532D" stroke-width="3" stroke-dasharray="8 6"/>
      <text x="400" y="95" text-anchor="middle" font-family="sans-serif" font-size="28" font-weight="800" fill="#14532D">iLMiZO KIDS</text>
      <text x="400" y="145" text-anchor="middle" font-family="serif" font-size="34" font-weight="bold" fill="#0F3826">Certificate of Achievement</text>
      <text x="400" y="195" text-anchor="middle" font-family="sans-serif" font-size="18" fill="#64748B">This is to celebrate that</text>
      <text x="400" y="255" text-anchor="middle" font-family="sans-serif" font-size="44" font-weight="800" fill="#14532D">${activeChild.name}</text>
      <text x="400" y="300" text-anchor="middle" font-family="sans-serif" font-size="18" fill="#64748B">has completed</text>
      <text x="400" y="350" text-anchor="middle" font-family="sans-serif" font-size="30" font-weight="800" fill="#0F172A">${achievementTitle}</text>
      <text x="400" y="405" text-anchor="middle" font-family="sans-serif" font-size="16" fill="#475569">With effort, sincerity and love for Allah. May Allah increase you in knowledge and Iman.</text>
      <text x="400" y="475" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#B45309">Stars Earned: ${activeChild.stars} ★ · Verified Ilmizo Seal · ${new Date().toLocaleDateString()}</text>
    </svg>`;
    const blob = new Blob([svgContent], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ilmizo-certificate-${activeChild.name.toLowerCase()}.svg`;
    a.click();
    URL.revokeObjectURL(url);
    showKidsToast(`Downloaded ${activeChild.name}'s Certificate!`);
  };

  const completedStepsCount = Object.values(activeChild.questStepsCompleted).filter(Boolean).length;
  const unresolvedPracticeItems = activeChild.needsPractice.filter((np) => !np.resolved);

  const getNextIncompleteQuestRoute = () => {
    if (!activeChild.questStepsCompleted.quran) return 'quran_learning' as const;
    if (!activeChild.questStepsCompleted.dua) return 'duas_learning' as const;
    if (!activeChild.questStepsCompleted.quiz) return 'daily_quiz' as const;
    if (!activeChild.questStepsCompleted.salah) return 'salah_learning' as const;
    if (!activeChild.questStepsCompleted.family) return 'family_challenge' as const;
    return 'mission_complete' as const;
  };

  const renderKidsScreen = () => {
    switch (kidsRoute) {
      case 'kids_home': {
        void rewardRefreshNonce;
        const qaidaCompletedCount = (activeChild.completedQaidaLessonIds || []).length;
        const todayBarakahKey = getLocalDateKeyForBarakah();
        const barakahState = loadFamilyBarakahState();
        const parentWaitingOnChild =
          isAdultFamilyBarakahDone(barakahState, todayBarakahKey) &&
          !isChildFamilyBarakahDone(barakahState, activeChild.id, todayBarakahKey);
        const todaysSharedChallenge = getTodaysFamilyChallenge(todayBarakahKey);

        const dailyPlan = buildDailyTarbiyahPlan({
          child: activeChild,
          language: user.language,
          dateKey: getLocalDateKeyWithOffset(0, new Date()),
          hasFamilyPlus: isFamilyPlusActive(user),
        });
        const nextPlanStep = dailyPlan.steps.find((s) => !s.completed);
        const nextLessonTitle = nextPlanStep ? nextPlanStep.title : 'The 5 Pillars of Islam';

        // Real live journey ring: tracks completed daily + Qaida milestones out of 7
        const journeyTotal = 7;
        const journeyCompleted = Math.min(
          journeyTotal,
          Math.max(completedStepsCount, qaidaCompletedCount + completedStepsCount)
        );
        const ringRadius = 32;
        const ringCircumference = 2 * Math.PI * ringRadius;
        const ringProgress = Math.max(0.08, journeyCompleted / journeyTotal);
        const ringDashOffset = ringCircumference * (1 - ringProgress);

        const nextReward = getNextTargetRewardForChild(activeChild.id, activeChild.stars);
        const isRewardPendingApproval = nextReward?.reward.status === 'requested';

        const avatarSrc =
          activeChild.avatar === 'Ayla'
            ? '/assets/illustrations/avatar_ayla_3d.webp'
            : activeChild.avatar === 'Mizo'
            ? '/assets/illustrations/avatar_mizo_3d.webp'
            : '/assets/illustrations/avatar_ayaan_3d.webp';

        const heroBannerSrc =
          activeChild.avatar === 'Ayla'
            ? '/assets/illustrations/kids_ref_hero_ayla.webp'
            : '/assets/illustrations/kids_ref_hero_ayaan.webp';

        const quickTiles = [
          {
            id: 'qaida',
            label: 'Qaida',
            line1: 'Quran',
            line2: 'For Kids',
            route: 'quran_learning' as const,
            img: '/assets/illustrations/kids_ref_icon_quran.webp',
          },
          {
            id: 'stories',
            label: 'Stories',
            line1: 'Islamic',
            line2: 'Stories',
            route: 'stories' as const,
            img: '/assets/illustrations/kids_ref_icon_stories.webp',
          },
          {
            id: 'kids_duas',
            label: 'Kids Duas',
            line1: 'Duas &',
            line2: 'Adhkar',
            route: 'duas_learning' as const,
            img: '/assets/illustrations/kids_ref_icon_duas.webp',
          },
          {
            id: 'fun_games',
            label: 'Fun Games',
            line1: 'Fun',
            line2: 'Games',
            route: 'daily_quiz' as const,
            img: '/assets/illustrations/kids_ref_icon_games.webp',
          },
        ];

        return (
          <div className="pb-28 bg-[var(--bg-app)] text-[var(--text-primary)] min-h-full overflow-x-clip">
            {/* 1. FULL-BLEED 3D GARDEN HERO WITH DYNAMIC AYAAN/AYLA, BRAND WORDMARK & SCALLOPED SPEECH BUBBLE */}
            <div className="relative overflow-hidden bg-[#1D6B42] min-h-[272px] sm:min-h-[304px]">
              <img
                src={heroBannerSrc}
                alt={`${activeChild.name} holding Holy Quran in sunny Islamic garden`}
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover object-[78%_20%] select-none pointer-events-none"
              />
              {/* Soft directional readability veil ONLY on top-left sky so Ayaan & Mosque stay vivid */}
              <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(125deg, rgba(8,46,27,0.48) 0%, rgba(8,46,27,0.16) 44%, rgba(8,46,27,0.0) 70%)',
                }}
              />

              <div className="relative z-10 flex flex-col justify-between min-h-[272px] sm:min-h-[304px] pb-11">
                <MobileStatusBar light />

                {/* Top Brand Wordmark + Avatar & Quick Adult Switch */}
                <div className="px-4 pt-1 flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="inline-flex items-baseline gap-1.5 leading-none select-none">
                      <span className="relative text-[27px] sm:text-[31px] font-black tracking-tight text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.35)]">
                        Ilmizo
                        <Star
                          aria-hidden="true"
                          className="w-3.5 h-3.5 text-[#FDE047] fill-[#FACC15] absolute -top-1.5 left-[29px] sm:left-[33px] drop-shadow-xs"
                        />
                      </span>
                      <span className="relative text-[27px] sm:text-[31px] font-black tracking-tight text-[#FACC15] drop-shadow-[0_2px_6px_rgba(0,0,0,0.35)]">
                        Kids
                        <Star
                          aria-hidden="true"
                          className="w-3 h-3 text-[#FEF08A] fill-[#FDE047] absolute -top-1 left-[17px] sm:left-[19px] drop-shadow-xs"
                        />
                      </span>
                    </div>
                    <p className="text-xs sm:text-[13px] font-extrabold text-white/95 tracking-wide drop-shadow-[0_1px_4px_rgba(0,0,0,0.45)] mt-0.5">
                      Learn · Play · Grow
                    </p>
                  </div>

                  {/* Right: Subtle Adult Mode Switch + Circular 3D Child Avatar */}
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        void triggerSelectionHaptic();
                        setMode('adult');
                      }}
                      aria-label="Switch to Adult Mode"
                      title="Switch to Adult Mode"
                      className="min-h-[38px] px-3 rounded-full bg-black/35 border border-white/35 backdrop-blur-xs text-xs font-extrabold text-white hover:bg-black/50 active:scale-95 transition"
                    >
                      Adult
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        void triggerSelectionHaptic();
                        if (childrenProfiles.length > 1) {
                          const curIdx = childrenProfiles.findIndex((c) => c.id === activeChild.id);
                          const nextChild =
                            childrenProfiles[(curIdx + 1) % childrenProfiles.length];
                          if (nextChild) {
                            setActiveChildId(nextChild.id);
                            showKidsToast(`Switched to ${nextChild.name}`);
                          }
                        } else {
                          setKidsRoute('badges');
                        }
                      }}
                      aria-label={
                        childrenProfiles.length > 1
                          ? `Switch child profile (current: ${activeChild.name})`
                          : `${activeChild.name} Profile & Badges`
                      }
                      className="w-12 h-12 rounded-full border-[2.5px] border-white ring-2 ring-[#22C55E]/80 shadow-[0_4px_12px_rgba(0,0,0,0.3)] overflow-hidden bg-[#FDFBF0] active:scale-95 transition shrink-0"
                    >
                      <img
                        src={avatarSrc}
                        alt={activeChild.name}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  </div>
                </div>

                {/* Scalloped Islamic Cream Speech Bubble (Left Side — Zero Overlap with Ayaan!) */}
                <div className="px-4 mt-4">
                  <div className="relative max-w-[58%] min-[390px]:max-w-[55%] sm:max-w-[48%]">
                    {/* Right-pointing bubble tail toward Ayaan */}
                    <span
                      aria-hidden="true"
                      className="absolute -right-2.5 top-1/2 -translate-y-1/2 w-5 h-5 rotate-45 rounded-[4px] bg-[#FDFBF2] dark:bg-[#0D281D] border-t border-r border-[#1F6A3B]/25 dark:border-emerald-500/40"
                    />
                    <div className="relative rounded-[24px] bg-[#FDFBF2]/96 dark:bg-[#0D281D]/95 border-2 border-[#236B3D]/30 dark:border-emerald-500/45 shadow-[0_8px_22px_rgba(12,48,26,0.22)] px-3.5 py-3 overflow-hidden">
                      {/* Decorative Emerald Scalloped Islamic Corner Accents */}
                      <span
                        aria-hidden="true"
                        className="absolute -top-2.5 -left-2.5 w-6 h-6 rounded-full bg-[#1C6E3B]/85 dark:bg-emerald-500/60"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute -top-2.5 -right-2.5 w-6 h-6 rounded-full bg-[#1C6E3B]/85 dark:bg-emerald-500/60"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute -bottom-2.5 -left-2.5 w-6 h-6 rounded-full bg-[#1C6E3B]/85 dark:bg-emerald-500/60"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute -bottom-2.5 -right-2.5 w-6 h-6 rounded-full bg-[#1C6E3B]/85 dark:bg-emerald-500/60"
                      />

                      <div className="relative z-10">
                        <p className="text-[13px] sm:text-sm font-extrabold text-[#14532D] dark:text-emerald-200 leading-tight">
                          Assalamu Alaikum,
                        </p>
                        <h1 className="text-[22px] sm:text-[26px] font-black text-[#0F4C28] dark:text-amber-300 tracking-tight leading-tight mt-0.5 flex items-center gap-1.5">
                          <span className="truncate">{activeChild.name}!</span>
                          <span aria-hidden="true" className="text-xl shrink-0">
                            👋
                          </span>
                        </h1>
                        <p className="text-[11px] sm:text-xs font-bold text-[#1F4A33] dark:text-emerald-100/90 leading-snug mt-1">
                          Let’s learn something beautiful today!{' '}
                          <span aria-hidden="true" className="text-[#16A34A]">
                            💚
                          </span>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* MAIN WARM IVORY / DEEP FOREST BODY */}
            <div className="px-3.5 sm:px-4 -mt-6 relative z-20 space-y-3.5 max-w-2xl mx-auto">
              {/* 2. FLOATING "YOUR LEARNING JOURNEY" CARD */}
              <section
                aria-label="Your Learning Journey"
                className="rounded-[26px] bg-gradient-to-b from-[#FFFFFF] via-[#FFFDF7] to-[#FAF3E1] dark:from-[#0F2A1E] dark:via-[#0D2419] dark:to-[#0A1E15] border border-[#EDE3C9] dark:border-emerald-800/60 shadow-[0_10px_26px_rgba(18,52,32,0.10)] dark:shadow-none p-3.5 sm:p-4 overflow-hidden"
              >
                {/* Header Row: Star + Title + Mint View Progress Pill */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2 min-w-0">
                    <Star
                      aria-hidden="true"
                      className="w-6 h-6 text-[#F59E0B] fill-[#FACC15] shrink-0 drop-shadow-2xs"
                    />
                    <h2 className="text-[16px] sm:text-[18px] font-black text-[#0F3D23] dark:text-white tracking-tight truncate">
                      Your Learning Journey
                    </h2>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      void triggerSelectionHaptic();
                      setKidsRoute('kids_progress');
                    }}
                    className="min-h-[36px] px-3 rounded-full bg-[#E3F5DE] dark:bg-emerald-900/65 hover:brightness-95 border border-[#BCE3B2] dark:border-emerald-700/50 text-[#14532D] dark:text-emerald-200 text-xs font-extrabold inline-flex items-center gap-1 whitespace-nowrap shrink-0 active:scale-95 transition"
                  >
                    <span>View Progress</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                  </button>
                </div>

                {/* Balanced 3-Column Body: Ring | Next Lesson + CTA | Mosque Artwork (Zero Overlap) */}
                <div className="flex items-center gap-2.5 sm:gap-3.5">
                  {/* Left: Circular Progress Ring */}
                  <div className="relative w-[78px] h-[78px] sm:w-[86px] sm:h-[86px] shrink-0 flex items-center justify-center">
                    <svg
                      viewBox="0 0 80 80"
                      className="w-full h-full -rotate-90"
                      aria-hidden="true"
                    >
                      <circle
                        cx="40"
                        cy="40"
                        r={ringRadius}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="6.5"
                        className="text-[#C7E6C1] dark:text-emerald-950"
                      />
                      <circle
                        cx="40"
                        cy="40"
                        r={ringRadius}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="6.5"
                        strokeLinecap="round"
                        strokeDasharray={ringCircumference}
                        strokeDashoffset={ringDashOffset}
                        className="text-[#146C3B] dark:text-emerald-400 transition-all duration-500"
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                      <Star
                        aria-hidden="true"
                        className="w-5 h-5 text-[#F59E0B] fill-[#FACC15] mb-0.5"
                      />
                      <span className="text-[14px] sm:text-[15px] font-black text-[#0F291E] dark:text-white leading-none tabular-nums">
                        {journeyCompleted}/{journeyTotal}
                      </span>
                      <span className="text-[11px] font-bold text-[#3D594A] dark:text-emerald-200/80 leading-tight">
                        Lessons
                      </span>
                    </div>
                  </div>

                  {/* Subtle Vertical Gold Hairline */}
                  <div
                    aria-hidden="true"
                    className="w-px self-stretch my-1 bg-[#E5D7AE] dark:bg-emerald-800/70 shrink-0"
                  />

                  {/* Middle: Next Lesson + Bold Emerald Continue Learning Pill */}
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-[#4B6658] dark:text-emerald-200/80 leading-tight">
                      Next Lesson
                    </p>
                    <p className="text-[14px] sm:text-[16px] font-black text-[#0F291E] dark:text-white leading-snug mt-0.5 line-clamp-2">
                      {nextLessonTitle}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        void triggerSelectionHaptic();
                        setGuidedQuestOpen(true);
                      }}
                      className="mt-2.5 min-h-[42px] px-3.5 sm:px-4 rounded-full bg-gradient-to-b from-[#166534] to-[#0D4625] hover:brightness-110 text-white text-xs font-extrabold inline-flex items-center gap-1.5 shadow-[0_4px_12px_rgba(13,70,37,0.28)] active:scale-95 transition whitespace-nowrap"
                    >
                      <Play className="w-3.5 h-3.5 fill-current text-[#FEF08A] shrink-0" />
                      <span>Continue Learning</span>
                    </button>
                  </div>

                  {/* Right: Dedicated Mosque Artwork Area (Never Overlaps Text!) */}
                  <div className="hidden min-[375px]:block w-[74px] sm:w-[96px] h-[84px] sm:h-[96px] shrink-0 rounded-2xl overflow-hidden self-end">
                    <img
                      src="/assets/illustrations/kids_ref_mosque.webp"
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-bottom mix-blend-multiply dark:mix-blend-normal"
                    />
                  </div>
                </div>
              </section>

              {/* Optional Live Parent Family Barakah Invite (Only Appears When Parent Checked Off Today!) */}
              {parentWaitingOnChild && (
                <button
                  type="button"
                  onClick={() => {
                    void triggerSelectionHaptic();
                    setSelectedFamilyIdx(0);
                    setKidsRoute('family_challenge');
                  }}
                  className="w-full rounded-[20px] bg-gradient-to-r from-[#E6F8E1] to-[#D4F2CD] dark:from-emerald-950/80 dark:to-emerald-900/60 border border-[#9CD991] dark:border-emerald-600/50 px-3.5 py-2.5 text-left flex items-center justify-between gap-2.5 shadow-2xs active:scale-[0.99] transition"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-[#14532D] text-amber-300 flex items-center justify-center shrink-0">
                      <Users className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-extrabold text-[#14532D] dark:text-emerald-200">
                        Mom/Dad finished Today’s Family Sunnah!
                      </p>
                      <p className="text-[11px] font-semibold text-[#2E563B] dark:text-emerald-100/85 truncate">
                        {todaysSharedChallenge.title} · Tap to finish together
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#14532D] dark:text-emerald-200 shrink-0" />
                </button>
              )}

              {/* Optional Live Parent Shabash & Dua Card (Only Appears When Unseen Blessing Exists) */}
              {latestParentBlessing && !latestParentBlessing.seenAtIso && (
                <button
                  type="button"
                  onClick={() => {
                    void triggerSelectionHaptic();
                    setSelectedFamilyIdx(0);
                    setKidsRoute('family_challenge');
                  }}
                  className="w-full rounded-[20px] bg-gradient-to-r from-[#0F4B2E] via-[#14532D] to-[#0B331E] text-white border border-[#DFB958]/70 px-3.5 py-2.5 text-left flex items-center justify-between gap-2.5 shadow-sm active:scale-[0.99] transition"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-amber-300/20 border border-[#FDE68A]/50 text-[#FDE68A] flex items-center justify-center shrink-0">
                      <Heart className="w-4 h-4 fill-current" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-extrabold text-[#FDE68A]">
                        {latestParentBlessing.senderName} sent you a Shabash &amp; Dua Card!
                      </p>
                      <p className="text-[11px] font-semibold text-emerald-100/90 truncate">
                        {latestParentBlessing.title} · Tap to open (+{latestParentBlessing.bonusStars} ★)
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#FDE68A] shrink-0" />
                </button>
              )}

              {/* Clean Kids View Mode Switcher: Little Explorer (4 Big 3D Tiles) vs All Activities */}
              <div className="flex items-center justify-between gap-2 pt-0.5">
                <p className="text-xs font-semibold text-[var(--text-secondary)]">
                  {littleExplorerMode ? 'Little Explorer View' : 'All Kids Activities'}
                </p>
                <div
                  role="tablist"
                  aria-label="Kids Home Layout Mode"
                  className="inline-flex items-center gap-1 p-1 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={littleExplorerMode}
                    onClick={() => {
                      void triggerSelectionHaptic();
                      setLittleExplorerMode(true);
                    }}
                    className={`min-h-[34px] px-3 rounded-lg text-xs font-bold transition whitespace-nowrap ${
                      littleExplorerMode
                        ? 'bg-[#14532D] text-amber-200 shadow-2xs'
                        : 'text-[var(--text-secondary)]'
                    }`}
                  >
                    Little Explorer
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={!littleExplorerMode}
                    onClick={() => {
                      void triggerSelectionHaptic();
                      setLittleExplorerMode(false);
                    }}
                    className={`min-h-[34px] px-3 rounded-lg text-xs font-bold transition whitespace-nowrap ${
                      !littleExplorerMode
                        ? 'bg-[#14532D] text-amber-200 shadow-2xs'
                        : 'text-[var(--text-secondary)]'
                    }`}
                  >
                    All Tools
                  </button>
                </div>
              </div>

              {littleExplorerMode ? (() => {
                const arabicStats = computeArabicAdventureStats(
                  activeChild.id,
                  activeChild.age
                );
                const explorerTiles = [
                  {
                    id: 'arabic_play',
                    title: 'Arabic Play',
                    subtitle: `${arabicStats.todayCompletedCount}/${arabicStats.todayTarget} today · 3D Path`,
                    img: '/assets/arabic-3d-objects/obj_book.webp',
                    accent: 'from-[#FFFFFF] via-[#FFFDF7] to-[#EDF9EE] dark:from-[#102E21] dark:to-[#0A2218]',
                    border: 'border-[#CFE7D2] dark:border-emerald-700/60',
                    onClick: () => {
                      setArabicInitialSubScreen('home');
                      setKidsRoute('arabic_learn');
                    },
                  },
                  {
                    id: 'quran_qaida',
                    title: 'Quran & Qaida',
                    subtitle: 'Surahs & letters',
                    img: '/assets/arabic-3d-objects/obj_quran.webp',
                    accent: 'from-[#FFFFFF] via-[#FFFDF7] to-[#FEF7E2] dark:from-[#142D21] dark:to-[#0C2118]',
                    border: 'border-[#EFE2BC] dark:border-amber-600/40',
                    onClick: () => setKidsRoute('quran_learning'),
                  },
                  {
                    id: 'stories',
                    title: 'Stories',
                    subtitle: 'Prophet & Akhlaq tales',
                    img: '/assets/arabic-3d-objects/obj_masjid.webp',
                    accent: 'from-[#FFFFFF] via-[#FFFDF7] to-[#EFF7FF] dark:from-[#0F2A36] dark:to-[#0A1E28]',
                    border: 'border-[#CEE3F7] dark:border-sky-700/50',
                    onClick: () => setKidsRoute('stories'),
                  },
                  {
                    id: 'my_stickers',
                    title: 'My Stickers',
                    subtitle: `${arabicStats.masteredCount} 3D stickers unlocked`,
                    img: '/assets/arabic-3d-objects/obj_lantern.webp',
                    accent: 'from-[#FFFFFF] via-[#FFFDF7] to-[#FFF4D6] dark:from-[#2F240E] dark:to-[#211809]',
                    border: 'border-[#EED597] dark:border-amber-500/45',
                    onClick: () => {
                      setArabicInitialSubScreen('stickers');
                      setKidsRoute('arabic_learn');
                    },
                  },
                ];

                return (
                  <div className="space-y-4">
                    {/* 4 BIG 3D ILLUSTRATED TILES (ZERO CLUTTER) */}
                    <section aria-label="Little Explorer Main Activities">
                      <div className="grid grid-cols-2 gap-3">
                        {explorerTiles.map((tile) => (
                          <button
                            key={tile.id}
                            type="button"
                            onClick={() => {
                              void triggerSelectionHaptic();
                              tile.onClick();
                            }}
                            className={`rounded-[26px] bg-gradient-to-b ${tile.accent} border ${tile.border} shadow-[0_8px_20px_rgba(18,52,32,0.08)] dark:shadow-none p-4 min-h-[164px] flex flex-col items-center justify-between text-center active:scale-[0.97] transition group`}
                          >
                            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-[#FAF8F2] p-1.5 border border-[#EFE6D2] shadow-2xs flex items-center justify-center">
                              <img
                                src={tile.img}
                                alt={tile.title}
                                loading="lazy"
                                decoding="async"
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-contain group-hover:scale-105 transition duration-200"
                              />
                            </div>
                            <div className="mt-2.5 w-full">
                              <h2 className="text-base font-bold text-[#0F3D23] dark:text-white leading-tight">
                                {tile.title}
                              </h2>
                              <p className="text-xs font-medium text-[#466354] dark:text-emerald-200/80 mt-0.5 truncate tabular-nums">
                                {tile.subtitle}
                              </p>
                            </div>
                          </button>
                        ))}
                      </div>
                    </section>

                    {/* 99 NAMES OF ALLAH 3D PIXAR COLLECTOR DECK SPOTLIGHT */}
                    <section aria-label="99 Names of Allah 3D Cards">
                      <button
                        type="button"
                        onClick={() => {
                          void triggerSelectionHaptic();
                          setKidsRoute('names99_kids');
                        }}
                        className="w-full relative overflow-hidden rounded-[24px] border-2 border-[#D4AF37]/75 bg-[#0F3D24] text-white text-left shadow-[0_10px_24px_rgba(12,52,30,0.16)] active:scale-[0.985] transition group"
                      >
                        <img
                          src="/assets/asma3d/asma_kids_mercy_dua.webp"
                          alt="99 Names of Allah 3D Collector Cards"
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:scale-[1.03] transition duration-300"
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-[#072617]/95 via-[#0E3F24]/82 to-[#0E3F24]/35" />
                        <div className="relative z-10 p-4 flex items-center justify-between gap-3">
                          <div className="min-w-0 space-y-1">
                            <p className="text-xs font-bold text-[#FDE68A]">
                              1 Name a Day · 3D Collector Deck
                            </p>
                            <h2 className="text-lg font-extrabold leading-tight text-white">
                              99 Names of Allah
                            </h2>
                            <p className="text-xs text-emerald-100/90 font-medium tabular-nums">
                              {loadKidsLearnedNames99(activeChild.id).length}/99 learned · Flip cards & earn +2 ★
                            </p>
                          </div>
                          <span className="min-h-[42px] px-3.5 rounded-full bg-gradient-to-b from-[#FDE073] to-[#F5B935] text-[#112A1E] text-xs font-extrabold inline-flex items-center gap-1 shrink-0 shadow-sm">
                            <span>Open 3D</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </button>
                    </section>

                    {/* CLEAN EXPANDABLE MORE ACTIVITIES & PARENT HUB DRAWER */}
                    <section aria-label="More Kids Tools">
                      <button
                        type="button"
                        onClick={() => {
                          void triggerSelectionHaptic();
                          setShowMoreExplorerActivities((v) => !v);
                        }}
                        className="w-full min-h-[50px] px-4 rounded-[22px] bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-primary)] text-xs font-bold flex items-center justify-between active:scale-[0.99] transition"
                      >
                        <span>
                          {showMoreExplorerActivities
                            ? 'Hide Extra Tools'
                            : 'More Activities (Salah, Duas, Quizzes & Parent Hub)'}
                        </span>
                        <ArrowRight
                          className={`w-4 h-4 text-[#14532D] dark:text-amber-300 transition-transform ${
                            showMoreExplorerActivities ? 'rotate-90' : ''
                          }`}
                        />
                      </button>

                      {showMoreExplorerActivities && (
                        <div className="mt-3 rounded-[24px] bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-3.5 grid grid-cols-2 gap-2.5">
                          <button
                            type="button"
                            onClick={() => setKidsRoute('salah_learning')}
                            className="min-h-[48px] px-3 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-xs font-bold text-[var(--text-primary)] text-left flex items-center justify-between"
                          >
                            <span>Salah for Kids</span>
                            <ArrowRight className="w-3.5 h-3.5 text-[#14532D] dark:text-amber-300" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setKidsRoute('duas_learning')}
                            className="min-h-[48px] px-3 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-xs font-bold text-[var(--text-primary)] text-left flex items-center justify-between"
                          >
                            <span>Daily Duas</span>
                            <ArrowRight className="w-3.5 h-3.5 text-[#14532D] dark:text-amber-300" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setKidsRoute('daily_quiz')}
                            className="min-h-[48px] px-3 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-xs font-bold text-[var(--text-primary)] text-left flex items-center justify-between"
                          >
                            <span>Islamic Quizzes</span>
                            <ArrowRight className="w-3.5 h-3.5 text-[#14532D] dark:text-amber-300" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setKidsRoute('badges')}
                            className="min-h-[48px] px-3 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-xs font-bold text-[var(--text-primary)] text-left flex items-center justify-between"
                          >
                            <span>Badges ({activeChild.stars} ★)</span>
                            <ArrowRight className="w-3.5 h-3.5 text-[#14532D] dark:text-amber-300" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setShowQuranGarden((v) => !v)}
                            className="min-h-[48px] px-3 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-xs font-bold text-[var(--text-primary)] text-left flex items-center justify-between"
                          >
                            <span>Quran Garden</span>
                            <ArrowRight className="w-3.5 h-3.5 text-[#14532D] dark:text-amber-300" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setMode('parent')}
                            className="min-h-[48px] px-3 rounded-2xl bg-[#14532D] text-amber-200 text-xs font-bold text-left flex items-center justify-between"
                          >
                            <span>Parent Hub</span>
                            <Lock className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}

                      {showQuranGarden && (
                        <div className="mt-3">
                          <QuranGardenView
                            child={activeChild}
                            completedStoryCount={activeChild.completedStoryIds?.length || 0}
                            practicedSurahCount={Object.keys(practicedAyahsBySurah).length}
                            qaidaCompletedCount={qaidaCompletedCount}
                            onClose={() => setShowQuranGarden(false)}
                            onOpenQuran={() => {
                              setShowQuranGarden(false);
                              setKidsRoute('quran_learning');
                            }}
                          />
                        </div>
                      )}
                    </section>
                  </div>
                );
              })() : (
              <>
              {/* 3. FOUR 3D ILLUSTRATED CATEGORY CARDS (QURAN · STORIES · DUAS · GAMES) */}
              <section aria-label="Kids Quick Shortcuts">
                <div className="grid grid-cols-4 gap-2 sm:gap-2.5">
                  {quickTiles.map((tile) => (
                    <button
                      key={tile.id}
                      type="button"
                      onClick={() => {
                        void triggerSelectionHaptic();
                        setKidsRoute(tile.route);
                      }}
                      aria-label={`${tile.line1} ${tile.line2}`}
                      className="rounded-[20px] bg-gradient-to-b from-[#FFFFFF] via-[#FFFDF7] to-[#FAF2DF] dark:from-[#102B20] dark:to-[#0B2017] border border-[#EFE5CA] dark:border-emerald-800/60 hover:border-[#14532D]/40 dark:hover:border-amber-400/40 shadow-[0_5px_14px_rgba(20,55,35,0.07)] dark:shadow-none px-2 py-2.5 min-h-[126px] sm:min-h-[138px] flex flex-col justify-between items-stretch text-left active:scale-[0.97] transition group"
                    >
                      <div className="w-12 h-12 sm:w-15 sm:h-15 mx-auto flex items-center justify-center overflow-hidden rounded-xl">
                        <img
                          src={tile.img}
                          alt=""
                          aria-hidden="true"
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-contain group-hover:scale-105 transition duration-200 mix-blend-multiply dark:mix-blend-normal"
                        />
                      </div>

                      <div className="mt-1.5 flex items-end justify-between gap-0.5">
                        <div className="min-w-0">
                          <span className="block text-[11px] sm:text-xs font-extrabold text-[#102E1E] dark:text-emerald-50 leading-tight">
                            {tile.line1}
                          </span>
                          <span className="block text-[11px] sm:text-xs font-extrabold text-[#102E1E] dark:text-emerald-50 leading-tight">
                            {tile.line2}
                          </span>
                        </div>
                        <span
                          aria-hidden="true"
                          className="w-5 h-5 rounded-full bg-[#D8F2D2] dark:bg-emerald-800/90 text-[#15803D] dark:text-emerald-200 flex items-center justify-center shrink-0"
                        >
                          <ArrowRight className="w-3 h-3 stroke-[2.6]" />
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </section>

              {/* 3B. "ARABIC LEARN" 3D WORD ADVENTURE SECTION */}
              {(() => {
                const arabicStats = computeArabicAdventureStats(
                  activeChild.id,
                  activeChild.age
                );
                return (
                  <section aria-label="Arabic Learn">
                    <button
                      type="button"
                      onClick={() => {
                        void triggerSelectionHaptic();
                        setArabicInitialSubScreen('home');
                        setKidsRoute('arabic_learn');
                      }}
                      className="w-full relative overflow-hidden rounded-[24px] border border-[#E5C97B] dark:border-amber-500/45 shadow-[0_10px_24px_rgba(12,52,30,0.16)] bg-[#0E3B25] text-white text-left active:scale-[0.985] transition group"
                    >
                      <img
                        src={ARABIC_ADVENTURE_HERO_IMAGE}
                        alt="Arabic Learn 3D Word Adventure"
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="absolute inset-0 w-full h-full object-cover opacity-55 group-hover:scale-[1.03] transition duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-[#072617]/94 via-[#0B3923]/80 to-[#0B3923]/42" />

                      <div className="relative z-10 p-4 flex items-center justify-between gap-3">
                        <div className="min-w-0 flex-1 space-y-1.5">
                          <p className="text-xs font-semibold text-amber-200">
                            Arabic Learn · 3D Adventure Path
                          </p>
                          <h2 className="text-lg sm:text-xl font-bold tracking-tight leading-tight text-white">
                            Arabic Word Adventure
                          </h2>
                          <p className="text-xs font-medium text-emerald-50/92 leading-snug tabular-nums">
                            {arabicStats.masteredCount}/{arabicStats.totalWords} stickers · Today:{' '}
                            {arabicStats.todayCompletedCount}/{arabicStats.todayTarget}
                          </p>
                          <div className="h-1.5 max-w-[210px] rounded-full bg-white/18 overflow-hidden">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-[#FDE047] to-[#22C55E]"
                              style={{
                                width: `${Math.min(
                                  100,
                                  Math.round(
                                    (arabicStats.todayCompletedCount /
                                      Math.max(1, arabicStats.todayTarget)) *
                                      100
                                  )
                                )}%`,
                              }}
                            />
                          </div>
                        </div>

                        <div className="shrink-0 flex flex-col items-end gap-1.5">
                          <span
                            dir="rtl"
                            lang="ar"
                            className="font-arabic text-2xl font-bold text-amber-200 drop-shadow-xs"
                          >
                            عَرَبِيّ
                          </span>
                          <span className="min-h-[40px] px-3.5 rounded-full bg-gradient-to-b from-[#FDE047] to-[#F5B921] text-[#0F3D23] text-xs font-bold shadow-sm inline-flex items-center gap-1">
                            <span>Play & Learn</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </div>
                    </button>
                  </section>
                );
              })()}

              {/* 3C. "99 NAMES OF ALLAH" 3D PIXAR COLLECTOR CARDS BANNER */}
              <section aria-label="99 Names of Allah 3D Cards">
                <button
                  type="button"
                  onClick={() => {
                    void triggerSelectionHaptic();
                    setKidsRoute('names99_kids');
                  }}
                  className="w-full relative overflow-hidden rounded-[24px] border border-[#E5C97B] dark:border-amber-500/45 shadow-[0_10px_24px_rgba(12,52,30,0.16)] bg-[#0E3B25] text-white text-left active:scale-[0.985] transition group"
                >
                  <img
                    src="/assets/asma3d/asma_kids_mercy_dua.webp"
                    alt="99 Names of Allah 3D Collector Cards"
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:scale-[1.03] transition duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#072617]/95 via-[#0B3923]/82 to-[#0B3923]/38" />
                  <div className="relative z-10 p-4 flex items-center justify-between gap-3">
                    <div className="min-w-0 flex-1 space-y-1">
                      <p className="text-xs font-semibold text-amber-200">
                        Asma-ul-Husna · 3D Flip Cards
                      </p>
                      <h2 className="text-lg sm:text-xl font-bold tracking-tight leading-tight text-white">
                        99 Names of Allah
                      </h2>
                      <p className="text-xs font-medium text-emerald-50/92 leading-snug tabular-nums">
                        {loadKidsLearnedNames99(activeChild.id).length}/99 learned · Stories, Duas & +2 ★ each
                      </p>
                    </div>
                    <div className="shrink-0 flex flex-col items-end gap-1.5">
                      <span
                        dir="rtl"
                        lang="ar"
                        className="font-arabic text-2xl font-bold text-amber-200 drop-shadow-xs"
                      >
                        ٱلرَّحْمَـٰنُ
                      </span>
                      <span className="min-h-[40px] px-3.5 rounded-full bg-gradient-to-b from-[#FDE047] to-[#F5B921] text-[#0F3D23] text-xs font-bold shadow-sm inline-flex items-center gap-1">
                        <span>Explore 3D</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </button>
              </section>

              {/* 4. GOLDEN "KIDS REWARDS" BANNER (LINKED TO FAMILY REWARDS + JANNAH GARDEN + BADGES) */}
              <section aria-label="Kids Rewards" className="space-y-2.5">
                <div className="rounded-[22px] bg-gradient-to-r from-[#FFF7DA] via-[#FCE5A2] to-[#F7CE6D] dark:from-[#3B2B0E] dark:via-[#4A3611] dark:to-[#3E2C0D] border border-[#E7C261] dark:border-amber-500/45 shadow-[0_6px_18px_rgba(180,120,10,0.14)] px-3 py-2.5 sm:px-4 sm:py-3 flex items-center gap-2.5 sm:gap-3.5">
                  <div className="w-16 h-16 sm:w-[72px] sm:h-[72px] shrink-0 rounded-2xl overflow-hidden flex items-center justify-center">
                    <img
                      src="/assets/illustrations/kids_ref_gift.webp"
                      alt="Kids Rewards Gift"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-contain mix-blend-multiply dark:mix-blend-normal"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <h2 className="text-[16px] sm:text-[18px] font-black text-[#0F3D23] dark:text-amber-100 leading-tight">
                      Kids Rewards
                    </h2>
                    <p className="text-[11px] sm:text-xs font-bold text-[#2D4F38] dark:text-amber-200/90 leading-snug mt-0.5 tabular-nums">
                      {nextReward
                        ? isRewardPendingApproval
                          ? `Claim sent: ${nextReward.reward.title}`
                          : nextReward.isReadyToClaim
                          ? `Goal reached! Claim ${nextReward.reward.title} ★`
                          : `${activeChild.stars}/${nextReward.reward.starCost} ★ · ${nextReward.reward.title}`
                        : `Complete lessons & earn rewards! (${activeChild.stars} ★)`}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      void triggerSelectionHaptic();
                      setShowRewardsPanel((prev) => !prev);
                    }}
                    className="min-h-[42px] px-3 sm:px-3.5 rounded-full bg-gradient-to-b from-[#FDE047] to-[#F5B921] hover:brightness-105 text-[#0F3D23] text-xs font-extrabold border border-[#FEF08A] shadow-[0_3px_10px_rgba(202,138,4,0.28)] inline-flex items-center gap-1 whitespace-nowrap shrink-0 active:scale-95 transition"
                  >
                    <span>{showRewardsPanel ? 'Hide' : 'View Rewards'}</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                  </button>
                </div>

                {/* Expandable Family Rewards + Interactive Quran Garden Panel */}
                {showRewardsPanel && (
                  <div className="rounded-[24px] bg-[var(--bg-surface)] border border-amber-300/60 dark:border-amber-500/35 p-4 space-y-3 shadow-sm">
                    {nextReward ? (
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between gap-2">
                          <div className="min-w-0">
                            <p className="text-xs font-extrabold text-amber-800 dark:text-amber-300">
                              {isRewardPendingApproval
                                ? 'Claim Sent to Mom/Dad'
                                : nextReward.isReadyToClaim
                                ? 'Family Reward Unlocked!'
                                : 'Active Family Reward Goal'}
                            </p>
                            <p className="text-sm font-black text-[var(--text-primary)] truncate">
                              {nextReward.reward.title}
                            </p>
                          </div>
                          <span className="text-xs font-extrabold text-[#14532D] dark:text-amber-300 tabular-nums shrink-0">
                            {Math.min(activeChild.stars, nextReward.reward.starCost)}/
                            {nextReward.reward.starCost} ★
                          </span>
                        </div>
                        <div className="h-2.5 rounded-full bg-[var(--bg-elevated)] overflow-hidden border border-[var(--border-subtle)]">
                          <div
                            className={`h-full rounded-full transition-all duration-300 ${
                              nextReward.isReadyToClaim || isRewardPendingApproval
                                ? 'bg-[#22C55E]'
                                : 'bg-[#F59E0B]'
                            }`}
                            style={{ width: `${nextReward.progressPct}%` }}
                          />
                        </div>
                        {nextReward.isReadyToClaim && !isRewardPendingApproval && (
                          <button
                            type="button"
                            onClick={() => {
                              const res = requestRewardRedemption({
                                rewardId: nextReward.reward.id,
                                childId: activeChild.id,
                                childStars: activeChild.stars,
                              });
                              if (res.ok) {
                                setRewardRefreshNonce((n) => n + 1);
                                if (!isAudioMuted) playGentleCelebrationChime('star');
                                void triggerAdventureMilestoneHaptic();
                                showKidsToast(
                                  `Asked Mom/Dad for "${nextReward.reward.title}"!`
                                );
                              }
                            }}
                            className="w-full min-h-[46px] px-4 rounded-full bg-gradient-to-r from-[#F59E0B] to-[#D97706] text-white text-xs font-extrabold shadow-xs active:scale-[0.98] transition"
                          >
                            Claim Reward: Ask Mom or Dad ★
                          </button>
                        )}
                      </div>
                    ) : (
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-xs font-semibold text-[var(--text-secondary)]">
                          Parents can add real family rewards (like Ice Cream Night) in Parent Hub.
                        </p>
                        <button
                          type="button"
                          onClick={() => setMode('parent')}
                          className="min-h-[38px] px-3 rounded-full bg-[#14532D] text-white text-xs font-extrabold shrink-0"
                        >
                          Set Goal
                        </button>
                      </div>
                    )}

                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => setShowQuranGarden((v) => !v)}
                        className="min-h-[44px] px-3 rounded-2xl bg-[#14532D] text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 active:scale-95 transition"
                      >
                        <Sparkles className="w-4 h-4 text-amber-300 shrink-0" />
                        <span>{showQuranGarden ? 'Close Garden' : 'Quran Garden'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setKidsRoute('badges')}
                        className="min-h-[44px] px-3 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--text-primary)] text-xs font-extrabold inline-flex items-center justify-center gap-1.5 active:scale-95 transition"
                      >
                        <Trophy className="w-4 h-4 text-amber-500 shrink-0" />
                        <span>All Badges ({activeChild.stars} ★)</span>
                      </button>
                    </div>
                  </div>
                )}

                {showQuranGarden && (
                  <QuranGardenView
                    child={activeChild}
                    completedStoryCount={activeChild.completedStoryIds?.length || 0}
                    practicedSurahCount={Object.keys(practicedAyahsBySurah).length}
                    qaidaCompletedCount={qaidaCompletedCount}
                    onClose={() => setShowQuranGarden(false)}
                    onOpenQuran={() => {
                      setShowQuranGarden(false);
                      setKidsRoute('quran_learning');
                    }}
                  />
                )}
              </section>

              {/* 5. TWO BOTTOM ILLUSTRATED SPLIT CARDS (SALAH FOR KIDS & PARENT HUB) */}
              <section aria-label="Salah for Kids and Parent Hub">
                <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                  {/* Left: Salah for Kids */}
                  <button
                    type="button"
                    onClick={() => {
                      void triggerSelectionHaptic();
                      setKidsRoute('salah_learning');
                    }}
                    className="rounded-[22px] bg-gradient-to-br from-[#F4FAFF] via-[#E5F2FE] to-[#D6EBFD] dark:from-[#0E2A38] dark:to-[#0A1F2B] border border-[#CBE4FA] dark:border-sky-800/50 shadow-[0_5px_16px_rgba(14,70,110,0.08)] dark:shadow-none overflow-hidden min-h-[100px] sm:min-h-[108px] flex items-stretch text-left active:scale-[0.98] transition group"
                  >
                    <div className="w-[62px] min-[390px]:w-[70px] sm:w-[86px] shrink-0 overflow-hidden self-end">
                      <img
                        src="/assets/illustrations/kids_ref_mosque.webp"
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        decoding="async"
                        className="w-full h-[94px] sm:h-[104px] object-cover object-bottom group-hover:scale-105 transition duration-200 mix-blend-multiply dark:mix-blend-normal"
                      />
                    </div>
                    <div className="flex-1 min-w-0 py-2.5 pr-2.5 pl-1 flex flex-col justify-between">
                      <div>
                        <h3 className="text-[13px] sm:text-sm font-black text-[#0D3522] dark:text-white leading-tight">
                          Salah for Kids
                        </h3>
                        <p className="text-[11px] font-semibold text-[#3B594B] dark:text-sky-200/85 leading-snug mt-0.5">
                          Learn Salah step by step
                        </p>
                      </div>
                      <div className="flex justify-end mt-1">
                        <span
                          aria-hidden="true"
                          className="w-5 h-5 rounded-full bg-[#C3E2FA] dark:bg-sky-800 text-[#0B5D8A] dark:text-sky-100 flex items-center justify-center shrink-0"
                        >
                          <ArrowRight className="w-3 h-3 stroke-[2.6]" />
                        </span>
                      </div>
                    </div>
                  </button>

                  {/* Right: Parent Hub */}
                  <button
                    type="button"
                    onClick={() => {
                      void triggerSelectionHaptic();
                      setMode('parent');
                    }}
                    className="rounded-[22px] bg-gradient-to-br from-[#F4FAFF] via-[#E5F2FE] to-[#D6EBFD] dark:from-[#0E2A38] dark:to-[#0A1F2B] border border-[#CBE4FA] dark:border-sky-800/50 shadow-[0_5px_16px_rgba(14,70,110,0.08)] dark:shadow-none overflow-hidden min-h-[100px] sm:min-h-[108px] flex items-stretch text-left active:scale-[0.98] transition group"
                  >
                    <div className="w-[64px] min-[390px]:w-[74px] sm:w-[88px] shrink-0 overflow-hidden self-end">
                      <img
                        src="/assets/illustrations/kids_ref_parent_hub.webp"
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        decoding="async"
                        className="w-full h-[96px] sm:h-[106px] object-cover object-top group-hover:scale-105 transition duration-200 mix-blend-multiply dark:mix-blend-normal"
                      />
                    </div>
                    <div className="flex-1 min-w-0 py-2.5 pr-2.5 pl-1 flex flex-col justify-between">
                      <div>
                        <h3 className="text-[13px] sm:text-sm font-black text-[#0D3522] dark:text-white leading-tight">
                          Parent Hub
                        </h3>
                        <p className="text-[11px] font-semibold text-[#3B594B] dark:text-sky-200/85 leading-snug mt-0.5">
                          Guide for Parents
                        </p>
                      </div>
                      <div className="flex justify-end mt-1">
                        <span
                          aria-hidden="true"
                          className="w-5 h-5 rounded-full bg-[#C3E2FA] dark:bg-sky-800 text-[#0B5D8A] dark:text-sky-100 flex items-center justify-center shrink-0"
                        >
                          <ArrowRight className="w-3 h-3 stroke-[2.6]" />
                        </span>
                      </div>
                    </div>
                  </button>
                </div>
              </section>
              </>
              )}
            </div>
          </div>
        );
      }

      case 'todays_quest':
        return (
          <div className="pb-24 bg-[var(--bg-app)] text-[var(--text-primary)] min-h-full">
            {/* Screen 2: Today's Quest 10-Minute Mission matching Reference */}
            <div className="relative overflow-hidden rounded-b-[32px] bg-[#0F3826] text-white shadow-lg">
              <MobileStatusBar light />
              <div className="flex items-center justify-between px-4 pt-1 pb-2 relative z-10">
                <ScreenBackButton variant="light" label="Back" />
                <div className="text-center">
                  <h1 className="text-base font-extrabold">Today’s Quest</h1>
                  <p className="text-xs text-amber-300 font-bold">10-Minute Mission</p>
                </div>
                <div className="w-11 h-11 rounded-full bg-amber-400/20 flex items-center justify-center text-amber-300 text-xs font-extrabold tabular-nums">
                  {completedStepsCount}/5
                </div>
              </div>

              {/* 3D Illustration of Ayaan with Open Glowing Quran */}
              <div className="relative h-44 w-full">
                <img
                  src="/assets/illustrations/kids_quest_ayaan.webp"
                  alt="Ayaan Today's Quest"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F3826] via-transparent to-transparent" />
                <p className="absolute bottom-2.5 inset-x-4 text-center text-xs font-bold text-white drop-shadow-xs">
                  Let’s complete 5 activities today and grow closer to Allah!
                </p>
              </div>
            </div>

            <div className="px-4 pt-3.5 space-y-3">
              <DailyTarbiyahPlanCard
                plan={buildDailyTarbiyahPlan({
                  child: activeChild,
                  language: user.language,
                  dateKey: getLocalDateKeyWithOffset(0, new Date()),
                  hasFamilyPlus: isFamilyPlusActive(user),
                })}
                onStartGuidedTenMin={() => setGuidedQuestOpen(true)}
                onLaunchStep={(step) => {
                  if (step.targetRoute === 'stories' && step.recommendedItemId) {
                    setActiveStoryId(step.recommendedItemId);
                    setStoryPageIdx(0);
                    setStoryChoicePicked(null);
                    setStoryQuizPicked(null);
                    setStoryMoralChecked(false);
                  }
                  setKidsRoute(step.targetRoute);
                }}
              />

              {[
                {
                  key: 'quran' as const,
                  title: 'Quran',
                  sub: 'Read or listen',
                  time: '3 min',
                  route: 'quran_learning' as const,
                  tint: 'bg-emerald-100 text-emerald-800',
                },
                {
                  key: 'dua' as const,
                  title: 'Dua',
                  sub: 'Learn a new dua',
                  time: '2 min',
                  route: 'duas_learning' as const,
                  tint: 'bg-amber-100 text-amber-800',
                },
                {
                  key: 'quiz' as const,
                  title: 'Quiz',
                  sub: 'Answer a few questions',
                  time: '2 min',
                  route: 'daily_quiz' as const,
                  tint: 'bg-rose-100 text-rose-800',
                },
                {
                  key: 'salah' as const,
                  title: 'Salah',
                  sub: 'Learn a simple step',
                  time: '2 min',
                  route: 'salah_learning' as const,
                  tint: 'bg-purple-100 text-purple-800',
                },
                {
                  key: 'family' as const,
                  title: 'Family Challenge',
                  sub: 'Do a good deed',
                  time: '1 min',
                  route: 'family_challenge' as const,
                  tint: 'bg-orange-100 text-orange-800',
                },
              ].map((step) => {
                const done = activeChild.questStepsCompleted[step.key];
                return (
                  <button
                    key={step.key}
                    type="button"
                    onClick={() => setKidsRoute(step.route)}
                    className="w-full rounded-2xl bg-[var(--bg-surface)] p-3.5 shadow-2xs border border-[var(--border-subtle)] flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3 text-left">
                      <div
                        className={`w-10 h-10 rounded-xl ${step.tint} flex items-center justify-center font-extrabold text-xs`}
                      >
                        {step.title[0]}
                      </div>
                      <div>
                        <p className="text-sm font-extrabold text-[var(--text-primary)]">{step.title}</p>
                        <p className="text-[11px] text-[var(--text-secondary)]">{step.sub}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <span className="text-xs font-bold text-[var(--text-muted)] tabular-nums">
                        {step.time}
                      </span>
                      <div
                        className={`w-6 h-6 rounded-full flex items-center justify-center ${
                          done ? 'bg-[#22C55E] text-white' : 'border-2 border-[var(--border-strong)]'
                        }`}
                      >
                        {done && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                      </div>
                    </div>
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => setKidsRoute(getNextIncompleteQuestRoute())}
                className="w-full py-3.5 rounded-full bg-gradient-to-r from-[#16A34A] to-[#15803D] text-white font-extrabold text-sm shadow-md mt-2"
              >
                {completedStepsCount === 5
                  ? 'View Mission Complete! ★'
                  : `Continue Mission (${5 - completedStepsCount} left)`}
              </button>
            </div>
          </div>
        );

      case 'quran_learning': {
        const arabicWords = currentKidsAyah.arabicUthmani.split(' ');
        const targetWord = arabicWords[arabicWords.length - 1] || arabicWords[0];
        const distractorWord = 'ٱلْعَـٰلَمِينَ';

        return (
          <div className="pb-28 bg-[var(--bg-app)] text-[var(--text-primary)] min-h-full overflow-x-clip">
            {/* Screen 3: Kids Quran & Qaida Storybook Header */}
            <div className="relative overflow-hidden bg-gradient-to-b from-[#0E3F24] via-[#14532D] to-[#1A6539] text-white rounded-b-[28px] border-b border-[#DFB958]/45 pb-4 shadow-md">
              <img
                src="/assets/illustrations/adult_mosque_banner.webp"
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none select-none"
              />
              <div className="relative z-10">
                <MobileStatusBar light />
                <div className="flex items-center justify-between gap-2 px-4 pt-1">
                  <ScreenBackButton variant="light" label="Back" />
                  <div className="flex flex-col items-center min-w-0">
                    <SelectSheetField
                      value={String(kidsSurahNum)}
                      onChange={(val) => handleSwitchKidsSurah(Number(val))}
                      title="Choose a Surah"
                      subtitle="Juz Amma Surahs for kids learning"
                      ariaLabel="Select Kids Surah"
                      variant="dark-pill"
                      searchable
                      searchPlaceholder="Search Juz Amma Surah…"
                      className="max-w-[200px]"
                      options={KIDS_SURAH_OPTIONS.map((opt) => ({
                        value: String(opt.number),
                        label: opt.title,
                      }))}
                    />
                    <p className="text-[11px] text-[#FDE68A] font-extrabold tabular-nums mt-1">
                      {kidsAyahIdx + 1} of {kidsSurahAyahs.length} Ayahs
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {/* Global Mute Toggle */}
                    <button
                      type="button"
                      onClick={toggleAudioMute}
                      aria-pressed={!isAudioMuted}
                      className={`px-2.5 min-h-[38px] rounded-full flex items-center gap-1 text-[11px] font-extrabold border transition ${
                        !isAudioMuted
                          ? 'bg-gradient-to-b from-[#FDE047] to-[#F5B921] text-[#0F3D23] border-[#FEF08A] shadow-2xs'
                          : 'bg-rose-500/85 text-white border-rose-300/60'
                      }`}
                    >
                      {!isAudioMuted ? (
                        <Volume2 className="w-3.5 h-3.5" />
                      ) : (
                        <VolumeX className="w-3.5 h-3.5" />
                      )}
                      <span>{!isAudioMuted ? 'Sound' : 'Muted'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setKidsRoute('recitation_practice')}
                      className="w-9 h-9 rounded-full bg-white/15 border border-white/20 text-[#FDE68A] flex items-center justify-center active:scale-95 transition"
                      title="Recite with Mic"
                    >
                      <Mic className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="px-4 pt-3 space-y-3">
              {/* Compact Weekly Madrasah Hifz Homework Voice Check-In Strip */}
              {(() => {
                void madrasahNonce;
                const hifzTask = getActiveMadrasahAssignmentForChild(activeChild.id);
                return (
                  <div className="rounded-2xl bg-gradient-to-r from-[#0F3D24] via-[#14532D] to-[#1A6338] text-white border border-[#DFB958]/45 px-3.5 py-3 shadow-xs flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[11px] font-extrabold text-[#FDE68A] truncate">
                        Madrasah Hifz Homework · Due {hifzTask.dueLabel}
                      </p>
                      <p className="text-xs font-extrabold text-white truncate mt-0.5">
                        {hifzTask.surahName} (Ayah {hifzTask.startAyah}–{hifzTask.endAyah}) · +
                        {hifzTask.bonusStars} ★
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        void triggerSelectionHaptic();
                        setMadrasahHifzModalOpen(true);
                      }}
                      className="min-h-[44px] px-3.5 rounded-xl bg-gradient-to-b from-[#FDE073] to-[#F5B935] text-[#112A1E] text-xs font-extrabold inline-flex items-center gap-1.5 shrink-0 active:scale-95 transition whitespace-nowrap"
                    >
                      <Mic className="w-3.5 h-3.5" />
                      <span>{hifzTask.status === 'submitted' ? 'Sent ✓' : 'Record'}</span>
                    </button>
                  </div>
                );
              })()}

              {/* Ornate Cream Mushaf Arch Card matching Screen 3 */}
              <div
                ref={registerKidsAyahElement(currentKidsAyah.numberInSurah)}
                data-kids-ayah={currentKidsAyah.numberInSurah}
                className={`rounded-3xl bg-[#FFFDF7] dark:bg-[var(--bg-surface)] border border-[#D4AF37]/50 dark:border-amber-500/35 p-4 text-center shadow-md space-y-3.5 relative overflow-hidden transition-all duration-300 ${
                  isKidsAyahHighlighted(currentKidsAyah.numberInSurah) ? 'ilmizo-ayah-playing' : ''
                }`}
              >
                {/* Golden Floral Archway Header with Interactive Color-Coded Tajweed & Word-by-Word Tooltip */}
                <div className="relative rounded-t-2xl bg-gradient-to-b from-[#FDE68A]/50 via-[#FEF3C7]/30 to-transparent dark:from-amber-500/15 dark:via-amber-500/5 dark:to-transparent border-t-2 border-x-2 border-[#D4AF37]/70 dark:border-amber-500/35 pt-3 pb-2 px-3">
                  <div className="flex items-center justify-center gap-2 text-amber-700/80 dark:text-amber-300/80 text-xs font-bold mb-1">
                    <span>❁</span>
                    <span>
                      {isKidsAyahHighlighted(currentKidsAyah.numberInSurah)
                        ? `Reciting Ayah ${currentKidsAyah.numberInSurah}`
                        : '─── ❖ ───'}
                    </span>
                    <span>❁</span>
                  </div>
                  <InteractiveTajweedAyahView
                    ayah={currentKidsAyah}
                    surahNumber={kidsSurahNum}
                    fontScaleClass="text-3xl sm:text-4xl"
                    darkMode={resolvedTheme === 'dark'}
                    onPlayAyahAudio={() => playKidsSurahContinuous()}
                  />
                </div>

                <p className="text-sm font-extrabold text-[var(--text-primary)]">
                  {currentKidsAyah.transliteration}
                </p>
                <p className="text-xs text-[var(--text-secondary)]">
                  {resolveText(currentKidsAyah.translations, currentKidsAyah.translations.en)}
                </p>

                {/* Audio Controls Row: 1x | Play/Pause (Auto-Advance Surah) | Stop | Repeat Ayah */}
                <div className="flex items-center justify-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      const nextSpeed = playbackSpeed === 1 ? 0.75 : 1;
                      setPlaybackSpeed(nextSpeed);
                      audioManager.setPlaybackRate(nextSpeed);
                    }}
                    className="w-11 h-11 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--text-primary)] font-extrabold text-xs tabular-nums shadow-2xs"
                  >
                    {playbackSpeed}x
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (isPlayingKidsAudio) {
                        audioManager.pause();
                        return;
                      }
                      if (audioState.status === 'paused') {
                        audioManager.resume();
                        return;
                      }
                      playKidsSurahContinuous();
                    }}
                    aria-label={isPlayingKidsAudio ? 'Pause Surah Recitation' : 'Play Surah'}
                    className="w-14 h-14 rounded-full bg-[#16A34A] text-white flex items-center justify-center shadow-lg ring-4 ring-emerald-100 dark:ring-emerald-900/50 active:scale-95 transition"
                  >
                    {isPlayingKidsAudio ? (
                      <Pause className="w-6 h-6" />
                    ) : (
                      <Play className="w-6 h-6 ml-0.5 fill-current" />
                    )}
                  </button>
                  {(isPlayingKidsAudio || audioState.status === 'paused') && (
                    <button
                      type="button"
                      onClick={() => audioManager.stopAll()}
                      aria-label="Stop Audio"
                      className="w-11 h-11 rounded-full bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-700/40 text-rose-700 dark:text-rose-300 flex items-center justify-center shadow-2xs"
                    >
                      <Square className="w-4 h-4 fill-current" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      if (isAudioMuted) {
                        showKidsToast('Sound is muted. Tap Sound to unmute.');
                        return;
                      }
                      void audioManager.playQariRecitationAyah({
                        id: `kids-quran-repeat-${kidsSurahNum}-${currentKidsAyah.numberInSurah}`,
                        surahNumber: kidsSurahNum,
                        ayahNumberInSurah: currentKidsAyah.numberInSurah,
                        globalAyahNumber: currentKidsAyah.globalNumber,
                        reciterName: user.reciterName,
                        rate: playbackSpeed,
                        repeat: true,
                        repeatOption: 'infinite',
                        onError: (msg) => showKidsToast(msg),
                      });
                      showKidsToast(`Repeating Ayah ${currentKidsAyah.numberInSurah}`);
                    }}
                    aria-label="Repeat Current Ayah"
                    title="Repeat Current Ayah"
                    className="w-11 h-11 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--text-primary)] flex items-center justify-center shadow-2xs active:scale-95 transition"
                  >
                    <Repeat className="w-4 h-4" />
                  </button>
                </div>

                {/* 4 Pill Mode Tabs: Learn | Practice | Recite | Meaning */}
                <div className="grid grid-cols-4 gap-1 bg-[var(--bg-subtle)] p-1 rounded-full">
                  {(['Learn', 'Practice', 'Recite', 'Meaning'] as const).map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => {
                        setQuranModeTab(m);
                        setWordPracticeAnswered(null);
                        if (m === 'Recite') setKidsRoute('recitation_practice');
                      }}
                      className={`py-1.5 rounded-full text-[11px] font-extrabold transition ${
                        quranModeTab === m
                          ? 'bg-[#14532D] dark:bg-emerald-600 text-white shadow-2xs'
                          : 'text-[var(--text-secondary)]'
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>

                {/* Dynamic Content for Learn / Practice / Meaning Stages */}
                {quranModeTab === 'Practice' && (
                  <div className="rounded-2xl bg-emerald-50 dark:bg-emerald-950/35 border border-emerald-200 dark:border-emerald-700/40 p-3 text-left space-y-2">
                    <p className="text-xs font-extrabold text-emerald-950 dark:text-emerald-200">
                      Practice Stage: Tap the final Arabic word of this Ayah!
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      {[targetWord, distractorWord].map((w, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => {
                            if (w === targetWord) {
                              setWordPracticeAnswered('correct');
                              completeKidsQuestStep(
                                'quran',
                                `Practiced ${currentSurahMeta.nameTranslit}`,
                                currentSurahMeta.nameTranslit
                              );
                              showKidsToast('MashaAllah! Correct word!');
                            } else {
                              setWordPracticeAnswered('wrong');
                              addNeedsPracticeItem(
                                'quran',
                                `${currentSurahMeta.nameTranslit} Ayah ${currentKidsAyah.numberInSurah}`,
                                currentKidsAyah.transliteration,
                                'quran_learning'
                              );
                            }
                          }}
                          className="py-2 px-3 rounded-xl bg-[var(--bg-surface)] border border-emerald-300 dark:border-emerald-700/50 font-arabic text-2xl font-bold text-emerald-950 dark:text-emerald-100 text-center"
                        >
                          {w}
                        </button>
                      ))}
                    </div>
                    {wordPracticeAnswered === 'correct' && (
                      <p className="text-[11px] font-bold text-emerald-800 dark:text-emerald-300">
                        ★ Awesome job! Now tap Recite to practice with Ayaan.
                      </p>
                    )}
                    {wordPracticeAnswered === 'wrong' && (
                      <p className="text-[11px] font-bold text-amber-800 dark:text-amber-300">
                        Added to Ayla’s Practice Queue so we can review it together!
                      </p>
                    )}
                  </div>
                )}

                {quranModeTab === 'Meaning' && (
                  <div className="rounded-2xl bg-[#FEF3C7]/90 dark:bg-amber-950/35 border border-amber-300 dark:border-amber-700/40 p-3 flex items-center gap-3 text-left">
                    <CharacterAvatar character="Mizo" size="md" />
                    <div className="space-y-1">
                      <p className="text-xs font-extrabold text-amber-950 dark:text-amber-200">
                        What Allah Teaches Us Here:
                      </p>
                      <p className="text-xs text-amber-900 dark:text-amber-100/90 leading-relaxed">
                        {currentKidsAyah.tafsirBrief}
                      </p>
                    </div>
                  </div>
                )}

                {/* 3D Ayaan Character Cutout with Framer Motion Idle & Tap Interaction matching Screen 3 */}
                <div className="flex items-center gap-2.5 pt-1">
                  <motion.div
                    onClick={() =>
                      triggerAyaanInteraction('MashaAllah! Listen carefully and repeat with me!')
                    }
                    animate={
                      isPlayingKidsAudio
                        ? { y: [0, -7, 0], rotate: [0, 3, -3, 0], scale: [1, 1.06, 1] }
                        : { y: [0, -4, 0], rotate: [0, 1.5, -1.5, 0] }
                    }
                    transition={{
                      duration: isPlayingKidsAudio ? 1.4 : 3.0,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    whileHover={{ scale: 1.08, rotate: 4 }}
                    whileTap={{ scale: 0.9, rotate: -8 }}
                    className="relative cursor-pointer shrink-0 -ml-1 select-none"
                    title="Tap Ayaan for encouragement!"
                  >
                    <img
                      src="/assets/illustrations/avatar_ayaan_3d.webp"
                      alt="Ayaan"
                      loading="lazy"
                      decoding="async"
                      className="w-24 h-24 object-contain rounded-2xl drop-shadow-md"
                    />
                    <span className="absolute -top-1 -right-1 px-1.5 py-0.5 rounded-full bg-amber-400 text-emerald-950 text-[11px] font-black shadow-2xs">
                      Tap me!
                    </span>
                  </motion.div>
                  <motion.div
                    key={ayaanTapCheer || quranModeTab}
                    initial={{ opacity: 0.7, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="relative flex-1 rounded-2xl bg-[var(--bg-elevated)] border border-amber-200 dark:border-amber-700/40 p-3 text-left shadow-xs"
                  >
                    <p className="text-xs font-extrabold text-[var(--text-primary)] leading-snug">
                      {ayaanTapCheer
                        ? ayaanTapCheer
                        : quranModeTab === 'Practice'
                        ? 'Can you spot the right Arabic word from this verse?'
                        : quranModeTab === 'Meaning'
                        ? 'Reflecting on the meaning helps our hearts love Allah!'
                        : 'Listen and repeat after me!'}
                    </p>
                  </motion.div>
                </div>

                {/* Bottom Prev / 1/4 / Next Bar */}
                <div className="flex items-center justify-between pt-1">
                  <button
                    type="button"
                    disabled={kidsAyahIdx === 0}
                    onClick={() => {
                      audioManager.stopAll();
                      setKidsAyahIdx((i) => Math.max(0, i - 1));
                      setWordPracticeAnswered(null);
                    }}
                    className="w-11 h-11 rounded-full bg-[#16A34A] disabled:opacity-30 text-white flex items-center justify-center shadow-xs"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <span className="text-xs font-extrabold text-[var(--text-secondary)] tabular-nums">
                    {kidsAyahIdx + 1} / {kidsSurahAyahs.length}
                  </span>
                  <button
                    type="button"
                    disabled={kidsAyahIdx >= kidsSurahAyahs.length - 1}
                    onClick={() => {
                      audioManager.stopAll();
                      setKidsAyahIdx((i) => Math.min(kidsSurahAyahs.length - 1, i + 1));
                      setWordPracticeAnswered(null);
                    }}
                    className="w-11 h-11 rounded-full bg-[#16A34A] disabled:opacity-30 text-white flex items-center justify-center shadow-xs"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Complete Interactive 17-Lesson Noorani Qaida Course + Letter Joiner + Vowel Lab */}
              <NooraniQaidaCourseView
                onOpenPaywall={openKidsPaywall}
                onTriggerToast={showKidsToast}
              />
            </div>
          </div>
        );
      }

      case 'recitation_practice':
        return (
          <div className="pb-24 bg-[var(--bg-app)] text-[var(--text-primary)] min-h-full">
            {/* Screen 4: Recite with Ayaan matching Reference */}
            <div className="bg-[var(--bg-app)] text-[var(--text-primary)]">
              <MobileStatusBar light={resolvedTheme === 'dark'} />
              <div className="flex items-center justify-between px-4 pt-1 pb-2">
                <ScreenBackButton variant="kids" label="Back" />
                <div className="flex flex-col items-center gap-1">
                  <h1 className="text-base font-extrabold text-[var(--text-primary)]">
                    {t('recite_with_ayaan')}
                  </h1>
                  <SelectSheetField
                    value={String(kidsSurahNum)}
                    onChange={(val) => handleSwitchKidsSurah(Number(val))}
                    title="Choose Surah to Recite"
                    subtitle="Practice verse by verse with Ayaan"
                    ariaLabel="Switch Recitation Surah"
                    variant="inline"
                    searchable
                    searchPlaceholder="Search Juz Amma Surah…"
                    className="max-w-[190px]"
                    options={KIDS_SURAH_OPTIONS.map((opt) => ({
                      value: String(opt.number),
                      label: opt.title,
                    }))}
                  />
                </div>
                {/* Global Mute Toggle */}
                <button
                  type="button"
                  onClick={toggleAudioMute}
                  aria-pressed={!isAudioMuted}
                  className={`px-2.5 min-h-[38px] rounded-full flex items-center gap-1 text-[11px] font-extrabold border transition ${
                    !isAudioMuted
                      ? 'bg-[#16A34A] text-white border-[#15803D] shadow-2xs'
                      : 'bg-rose-100 dark:bg-rose-950/50 text-rose-800 dark:text-rose-200 border-rose-300 dark:border-rose-700/50'
                  }`}
                >
                  {!isAudioMuted ? (
                    <Volume2 className="w-3.5 h-3.5" />
                  ) : (
                    <VolumeX className="w-3.5 h-3.5" />
                  )}
                  <span>{!isAudioMuted ? 'Sound' : 'Muted'}</span>
                </button>
              </div>
            </div>

            <div className="px-4 pt-2 text-center space-y-4">
              <p className="text-xs font-bold text-[var(--text-secondary)]">
                {isRecordingMic
                  ? 'Listening to your voice — tap mic again when finished'
                  : 'Tap the mic and recite this ayah'}
              </p>

              {!hasSpeechRecognition && (
                <div className="rounded-2xl bg-amber-50 dark:bg-amber-950/35 border border-amber-200 dark:border-amber-700/40 px-3 py-2 text-[11px] font-semibold text-amber-950 dark:text-amber-200">
                  Voice Activity & Qari Comparison Mode — Live mic waveform & playback work offline; automatic Arabic transcript is not supported in this browser.
                </div>
              )}

              <div className="rounded-3xl bg-[var(--bg-surface)] border border-amber-200 dark:border-amber-700/40 p-5 shadow-xs space-y-2">
                <p className="font-arabic text-4xl text-[var(--text-primary)] font-bold">
                  {currentKidsAyah.arabicUthmani}
                </p>
                <p className="text-xs font-bold text-emerald-800 dark:text-emerald-300">
                  {currentKidsAyah.transliteration}
                </p>
              </div>

              {/* Huge Glowing Green Mic Circle + Live Web Audio AnalyserNode Waveform */}
              <div className="py-1 flex flex-col items-center gap-3">
                <button
                  type="button"
                  onClick={handleToggleMicRecording}
                  className={`w-28 h-28 rounded-full flex items-center justify-center shadow-xl transition ${
                    isRecordingMic
                      ? 'bg-[#22C55E] ring-8 ring-emerald-200 dark:ring-emerald-800/60 scale-105 text-white'
                      : 'bg-gradient-to-b from-[#4ADE80] to-[#16A34A] text-white ring-8 ring-emerald-100 dark:ring-emerald-900/50'
                  }`}
                >
                  <Mic className="w-12 h-12" />
                </button>

                {/* Live AnalyserNode Green Waveform Bars */}
                <div className="flex items-center justify-center gap-1 h-8">
                  {voiceBands.map((h, i) => (
                    <div
                      key={i}
                      className="w-1.5 rounded-full bg-[#22C55E] transition-all duration-75"
                      style={{ height: `${isRecordingMic ? h : Math.max(6, Math.round(h * 0.45))}px` }}
                    />
                  ))}
                </div>

                {micPermissionError && (
                  <p className="text-[11px] font-bold text-rose-700 dark:text-rose-200 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-700/40 rounded-xl px-3 py-2 max-w-sm">
                    {micPermissionError}
                  </p>
                )}

                {/* Compare With Qari / Play Recorded Voice / AI Tajweed Check */}
                <div className="flex items-center justify-center gap-2 flex-wrap">
                  <button
                    type="button"
                    onClick={() =>
                      speakArabic(currentKidsAyah.arabicUthmani, currentKidsAyah.audioUrl)
                    }
                    className="px-3.5 min-h-[44px] py-2 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs font-extrabold text-[var(--text-primary)] flex items-center gap-1.5 shadow-2xs"
                  >
                    <Volume2 className="w-3.5 h-3.5 text-[#16A34A]" />
                    <span>Listen to Qari</span>
                  </button>
                  {recordedAudioUrl && (
                    <button
                      type="button"
                      onClick={() => {
                        audioManager.playAudioUrl({
                          id: 'kids-recorded-voice',
                          url: recordedAudioUrl,
                        });
                      }}
                      className="px-3.5 min-h-[44px] py-2 rounded-full bg-amber-100 dark:bg-amber-950/50 border border-amber-300 dark:border-amber-700/50 text-xs font-extrabold text-amber-950 dark:text-amber-200 flex items-center gap-1.5"
                    >
                      <Play className="w-3.5 h-3.5" />
                      <span>Play My Voice</span>
                    </button>
                  )}
                  {hasRecordedBlob && !isRecordingMic && (
                    <button
                      type="button"
                      disabled={aiTajweedLoading}
                      onClick={handleRunKidsAiTajweed}
                      className="px-4 min-h-[44px] py-2 rounded-full bg-[#14532D] hover:bg-emerald-800 disabled:opacity-60 text-white text-xs font-extrabold flex items-center gap-1.5 shadow-sm transition"
                    >
                      {aiTajweedLoading ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin text-amber-300" />
                          <span>Checking Tajweed…</span>
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                          <span>AI Tajweed Check</span>
                        </>
                      )}
                    </button>
                  )}
                </div>
                {hasRecordedBlob && !isRecordingMic && (() => {
                  const quota = canUseAiTajweedCheck(user, getLocalDateKeyWithOffset(0, new Date()));
                  return (
                    <p className="text-[11px] font-bold text-[var(--text-muted)] tabular-nums">
                      {quota.limit === null
                        ? 'AI Harakat & Makhraj Coach · Unlimited active'
                        : `AI Harakat & Makhraj Coach · ${quota.remaining}/${quota.limit} free checks left today`}
                    </p>
                  );
                })()}
              </div>

              {/* AI Tajweed & Harakat Word-by-Word Feedback Card */}
              {(aiTajweedResult || aiTajweedError) && (
                <div className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-3.5 space-y-3 text-left shadow-xs">
                  {aiTajweedError ? (
                    <p className="text-xs font-semibold text-rose-700 dark:text-rose-300">{aiTajweedError}</p>
                  ) : aiTajweedResult ? (
                    <>
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <p className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                            AI Tajweed & Harakat Review
                          </p>
                          <p className="text-sm font-extrabold text-slate-900">
                            {aiTajweedResult.accuracyLabel}
                          </p>
                        </div>
                        <span
                          className={`text-lg font-black tabular-nums ${
                            aiTajweedResult.overallScore >= 80
                              ? 'text-[#14532D]'
                              : aiTajweedResult.overallScore >= 55
                              ? 'text-amber-600'
                              : 'text-rose-600'
                          }`}
                        >
                          {aiTajweedResult.overallScore}%
                        </span>
                      </div>

                      {aiTajweedResult.wordFeedback.length > 0 && (
                        <div dir="rtl" className="flex flex-wrap gap-1.5 pt-0.5">
                          {aiTajweedResult.wordFeedback.map((wf, idx) => {
                            const toneClass =
                              wf.status === 'correct'
                                ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-700/50 text-emerald-950 dark:text-emerald-200'
                                : wf.status === 'harakat_issue'
                                ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-300 dark:border-amber-700/50 text-amber-950 dark:text-amber-200'
                                : 'bg-rose-50 dark:bg-rose-950/40 border-rose-300 dark:border-rose-700/50 text-rose-900 dark:text-rose-200';
                            return (
                              <div
                                key={`${wf.word}-${idx}`}
                                className={`rounded-xl border px-2.5 py-1.5 text-center ${toneClass}`}
                              >
                                <p className="font-arabic text-xl font-bold leading-snug">
                                  {wf.word}
                                </p>
                                <p dir="ltr" className="text-[11px] font-semibold leading-tight mt-0.5">
                                  {wf.note}
                                </p>
                              </div>
                            );
                          })}
                        </div>
                      )}

                      <div className="space-y-1 text-xs text-[var(--text-secondary)] bg-[var(--bg-subtle)] rounded-xl p-2.5 border border-amber-200/70 dark:border-amber-700/40">
                        <p className="font-bold text-[var(--text-primary)]">{aiTajweedResult.feedbackSummary}</p>
                        <p className="text-[11px] font-semibold text-emerald-900 dark:text-emerald-300">
                          Makhraj Tip: {aiTajweedResult.makhrajTip}
                        </p>
                        {aiTajweedResult.transcriptArabic && (
                          <p className="text-[11px] text-[var(--text-muted)]">
                            Heard:{' '}
                            <span dir="rtl" className="font-arabic text-sm font-bold text-[var(--text-primary)]">
                              {aiTajweedResult.transcriptArabic}
                            </span>
                          </p>
                        )}
                      </div>
                    </>
                  ) : null}
                </div>
              )}

              {/* Voice Activity Metrics + Optional Live Arabic Speech Recognition + Self-Check Rubric */}
              {(micDone || recognizedArabic || voiceAssessment) && (
                <div className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-3.5 space-y-2.5 text-left">
                  {voiceAssessment && (
                    <div
                      className={`rounded-xl border p-2.5 text-xs ${
                        voiceAssessment.hasClearVoiceActivity
                          ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-700/40 text-emerald-950 dark:text-emerald-200'
                          : 'bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-700/40 text-amber-950 dark:text-amber-200'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-0.5">
                        <span className="text-[11px] font-extrabold uppercase tracking-wider">
                          Microphone Voice Activity Check
                        </span>
                        <span className="text-[11px] font-bold tabular-nums">
                          {(voiceAssessment.durationMs / 1000).toFixed(1)}s · Peak{' '}
                          {Math.round(voiceAssessment.peakLevel * 100)}%
                        </span>
                      </div>
                      <p className="font-semibold text-[11px]">{voiceAssessment.summary}</p>
                    </div>
                  )}
                  {recognizedArabic && (
                    <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-700/40 p-2.5 flex items-center justify-between gap-2">
                      <div>
                        <p className="text-[11px] font-extrabold uppercase text-emerald-800 dark:text-emerald-300">
                          Live Arabic Voice Check
                        </p>
                        <p className="font-arabic text-lg font-bold text-[var(--text-primary)]">
                          {recognizedArabic}
                        </p>
                      </div>
                      {speechMatchScore !== null && (
                        <span className="px-2.5 py-1 rounded-full bg-[#16A34A] text-white text-xs font-extrabold tabular-nums">
                          {speechMatchScore}% Match
                        </span>
                      )}
                    </div>
                  )}
                  <p className="text-xs font-extrabold text-[var(--text-primary)] text-center">
                    How did your recitation sound compared to the Qari?
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setRecitationSelfRating('clear')}
                      className={`py-2 rounded-xl text-xs font-extrabold border inline-flex items-center justify-center gap-1.5 transition ${
                        recitationSelfRating === 'clear'
                          ? 'bg-emerald-100 dark:bg-emerald-900/50 border-emerald-500 text-emerald-950 dark:text-emerald-100'
                          : 'bg-[var(--bg-subtle)] border-[var(--border-subtle)] text-[var(--text-secondary)]'
                      }`}
                    >
                      <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />
                      <span>Clear & Smooth!</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setRecitationSelfRating('practice');
                        addNeedsPracticeItem(
                          'quran',
                          `Recite ${currentSurahMeta.nameTranslit} Ayah ${currentKidsAyah.numberInSurah}`,
                          currentKidsAyah.transliteration,
                          'recitation_practice'
                        );
                      }}
                      className={`py-2 rounded-xl text-xs font-extrabold border inline-flex items-center justify-center gap-1.5 transition ${
                        recitationSelfRating === 'practice'
                          ? 'bg-amber-100 dark:bg-amber-900/50 border-amber-500 text-amber-950 dark:text-amber-100'
                          : 'bg-[var(--bg-subtle)] border-[var(--border-subtle)] text-[var(--text-secondary)]'
                      }`}
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>Practice Again Later</span>
                    </button>
                  </div>
                </div>
              )}

              {/* 3D Ayaan with Framer Motion Listening/Idle Animation matching Screen 4 */}
              <div className="flex items-center gap-2.5 px-1">
                <motion.div
                  onClick={() =>
                    triggerAyaanInteraction('Bismillah! Take a deep breath and recite clearly!')
                  }
                  animate={
                    isRecordingMic
                      ? { scale: [1, 1.08, 1], rotate: [0, 3, -3, 0], y: [0, -6, 0] }
                      : { y: [0, -5, 0], rotate: [0, 1.5, -1.5, 0] }
                  }
                  transition={{
                    duration: isRecordingMic ? 1.2 : 2.8,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.9, rotate: -8 }}
                  className="relative cursor-pointer shrink-0 select-none"
                  title="Tap Ayaan!"
                >
                  <img
                    src="/assets/illustrations/avatar_ayaan_3d.webp"
                    alt="Ayaan"
                    loading="lazy"
                    decoding="async"
                    className="w-24 h-24 object-contain rounded-2xl drop-shadow-md"
                  />
                </motion.div>
                <div className="flex-1 rounded-2xl bg-[var(--bg-surface)] border border-amber-200 dark:border-amber-700/40 p-3.5 text-left shadow-xs">
                  <p className="text-xs font-extrabold text-[var(--text-primary)] leading-snug">
                    {ayaanTapCheer
                      ? ayaanTapCheer
                      : isRecordingMic
                      ? 'I’m listening closely... Take your time!'
                      : micDone
                      ? 'MashaAllah! Listening to the Qari and repeating builds strong Tajweed!'
                      : 'Tap the green mic or tap me for a tip!'}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  completeKidsQuestStep(
                    'quran',
                    `Recited ${currentSurahMeta.nameTranslit}`,
                    currentSurahMeta.nameTranslit
                  );
                  showKidsToast(`Completed ${currentSurahMeta.nameTranslit} recitation!`);
                  setKidsRoute('todays_quest');
                }}
                className="w-full py-3.5 rounded-full bg-gradient-to-r from-[#16A34A] to-[#15803D] text-white font-extrabold text-sm shadow-md"
              >
                Finish Recitation
              </button>
            </div>
          </div>
        );

      case 'duas_learning': {
        const situationMatches = VERIFIED_DUAS.filter((d) => {
          if (duaSituationFilter === 'All') return true;
          const hay = `${d.title} ${d.kidsTitle || ''} ${d.category || ''} ${d.whenToUse || ''}`.toLowerCase();
          if (duaSituationFilter === 'Morning') return hay.includes('morning') || hay.includes('waking') || hay.includes('evening') || hay.includes('protection');
          if (duaSituationFilter === 'Eating') return hay.includes('eat') || hay.includes('meal') || hay.includes('food') || hay.includes('drink') || hay.includes('milk');
          if (duaSituationFilter === 'Sleeping') return hay.includes('sleep') || hay.includes('bed') || hay.includes('night') || hay.includes('waking');
          if (duaSituationFilter === 'Masjid') return hay.includes('masjid') || hay.includes('mosque') || hay.includes('adhan') || hay.includes('wudu') || hay.includes('prayer');
          if (duaSituationFilter === 'Home') return hay.includes('home') || hay.includes('house') || hay.includes('parent') || hay.includes('family') || hay.includes('travel');
          return true;
        });
        const filteredDuas = situationMatches.length > 0 ? situationMatches : VERIFIED_DUAS;
        const safeDuaIdx = kidsDuaIdx % filteredDuas.length;
        const activeDua = filteredDuas[safeDuaIdx] || VERIFIED_DUAS[0];
        const practiceCount = duaPracticeCountById[activeDua.id] || 0;
        const isDuaMastered3x = practiceCount >= 3;
        const ringRadius = 18;
        const ringCircumference = 2 * Math.PI * ringRadius;
        const ringOffset = ringCircumference * (1 - Math.min(3, practiceCount) / 3);

        const handleRecite3xTap = () => {
          void playHumanDuaAudio({
            dua: activeDua,
            rate: playbackSpeed,
            onStatus: (msg) => showKidsToast(msg),
          });
          const nextCount = Math.min(3, practiceCount + 1);
          setDuaPracticeCountById((prev) => ({
            ...prev,
            [activeDua.id]: nextCount,
          }));
          if (nextCount >= 3) {
            void triggerQuizCorrectHaptic();
            completeKidsQuestStep('dua', `Mastered 3x: ${activeDua.title}`);
            triggerQuestShower({
              intensity: 'step',
              title: 'MashaAllah! 3x Dua Mastered!',
              subtitle: `You recited "${activeDua.kidsTitle || activeDua.title}" 3 times!`,
              starsEarned: 15,
              chime: 'star',
            });
          } else {
            void triggerSelectionHaptic();
            playGentleCelebrationChime('star');
            showKidsToast(`Great! Recitation ${nextCount} of 3 — keep going!`);
          }
        };

        return (
          <div className="pb-28 bg-[var(--bg-app)] text-[var(--text-primary)] min-h-full overflow-x-clip">
            {/* Screen 5: Kids Duas & Adhkar Storybook Header */}
            <div className="relative overflow-hidden bg-gradient-to-b from-[#0E3F24] via-[#14532D] to-[#1A6539] text-white rounded-b-[28px] border-b border-[#DFB958]/45 pb-4 shadow-md mb-3.5">
              <img
                src="/assets/illustrations/adult_mosque_banner.webp"
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none select-none"
              />
              <div className="relative z-10">
                <MobileStatusBar light />
                <div className="flex items-center justify-between gap-2 px-4 pt-1">
                  <ScreenBackButton variant="light" label="Back" />
                  <div className="flex items-center gap-2 min-w-0">
                    <div className="w-9 h-9 rounded-2xl bg-[#FFFDF6] p-1 shadow-xs shrink-0 flex items-center justify-center">
                      <img
                        src="/assets/illustrations/kids_ref_icon_duas.webp"
                        alt=""
                        aria-hidden="true"
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="min-w-0">
                      <h1 className="text-[15px] font-black text-white truncate leading-tight">
                        {activeDua.kidsTitle || activeDua.title}
                      </h1>
                      <p className="text-[11px] font-extrabold text-[#FDE68A] tabular-nums">
                        Dua {safeDuaIdx + 1} of {filteredDuas.length}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      audioManager.stopAll();
                      void triggerSelectionHaptic();
                      setKidsDuaIdx((i) => (i + 1) % filteredDuas.length);
                      setDuaPracticeMode('card');
                      setDuaQuizPicked(null);
                    }}
                    className="w-11 h-11 rounded-full bg-gradient-to-b from-[#FDE047] to-[#F5B921] text-[#0F3D23] border border-[#FEF08A] flex items-center justify-center shrink-0 active:scale-95 transition"
                    title="Next Dua"
                    aria-label="Next Dua"
                  >
                    <Sparkles className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            <div className="px-4 space-y-3.5">
              {/* Situation Quick-Filter Chips (Morning / Eating / Sleeping / Masjid / Home) */}
              <div
                role="tablist"
                aria-label="Dua Situations"
                className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar"
              >
                {(['All', 'Morning', 'Eating', 'Sleeping', 'Masjid', 'Home'] as const).map(
                  (sit) => (
                    <button
                      key={sit}
                      type="button"
                      role="tab"
                      aria-selected={duaSituationFilter === sit}
                      onClick={() => {
                        void triggerSelectionHaptic();
                        setDuaSituationFilter(sit);
                        setKidsDuaIdx(0);
                        setDuaPracticeMode('card');
                        setDuaQuizPicked(null);
                      }}
                      className={`min-h-[38px] px-3.5 rounded-full text-xs font-extrabold whitespace-nowrap border transition active:scale-95 ${
                        duaSituationFilter === sit
                          ? 'bg-[#14532D] text-[#FDE68A] border-[#DFB958]/70 shadow-xs'
                          : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
                      }`}
                    >
                      {sit}
                    </button>
                  )
                )}
              </div>

              {/* Full 3D Illustration of Ayla at Meal Table from Reference */}
              <div className="rounded-3xl overflow-hidden border border-amber-200 dark:border-amber-700/40 shadow-sm h-40 relative">
                <img
                  src="/assets/illustrations/kids_dua_ayla.webp"
                  alt="Ayla Dua Before Eating"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-2 right-2 bg-black/55 text-white text-[11px] font-extrabold px-2.5 py-1 rounded-full backdrop-blur-xs">
                  {activeDua.verification.source}
                </div>
              </div>

              {/* Cream Dua Card matching Screen 5 with Real Human Qari Audio */}
              <div className="rounded-3xl bg-[var(--bg-surface)] border border-amber-200 dark:border-amber-700/40 p-4 text-center shadow-xs space-y-2">
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-700/40 text-[#14532D] dark:text-emerald-300 text-[11px] font-extrabold">
                  ✓ Real Human Qari Audio ({resolveDuaHumanAudio(activeDua).reciterName})
                </span>
                <p className="font-arabic text-3xl text-[var(--text-primary)] font-bold leading-[1.9]">
                  {activeDua.arabic}
                </p>
                <p className="text-sm font-extrabold text-[var(--text-primary)]">{activeDua.transliteration}</p>
                <p className="text-xs text-[var(--text-secondary)]">
                  {resolveText(activeDua.translations, activeDua.translations.en)}
                </p>

                <div className="pt-2 flex items-center justify-center gap-4">
                  <button
                    type="button"
                    onClick={() => setPlaybackSpeed(playbackSpeed === 1 ? 0.75 : 1)}
                    className="w-11 h-11 rounded-full bg-[var(--bg-subtle)] text-[var(--text-primary)] font-extrabold text-xs flex items-center justify-center tabular-nums"
                  >
                    {playbackSpeed}x
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      void playHumanDuaAudio({
                        dua: activeDua,
                        rate: playbackSpeed,
                        onStatus: (msg) => showKidsToast(msg),
                      });
                      completeKidsQuestStep('dua', activeDua.title);
                    }}
                    className="w-12 h-12 rounded-full bg-[#16A34A] text-white flex items-center justify-center shadow-md active:scale-95 transition"
                    title="Play Human Qari Audio"
                    aria-label="Play Human Qari Audio"
                  >
                    <Play className="w-5 h-5 ml-0.5 fill-current" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      void playHumanDuaAudio({
                        dua: activeDua,
                        rate: playbackSpeed,
                        onStatus: (msg) => showKidsToast(msg),
                      });
                    }}
                    className="w-11 h-11 rounded-full bg-[var(--bg-subtle)] text-[var(--text-primary)] flex items-center justify-center active:scale-95 transition"
                    title="Repeat Human Qari Audio"
                    aria-label="Repeat Human Qari Audio"
                  >
                    <Repeat className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Interactive "Recite 3 Times to Master" Circular Counter Ring */}
              <button
                type="button"
                onClick={handleRecite3xTap}
                aria-label={`Recite 3 times to master, currently ${practiceCount} of 3`}
                className={`w-full rounded-3xl p-3.5 border shadow-xs flex items-center justify-between gap-3 text-left active:scale-[0.98] transition ${
                  isDuaMastered3x
                    ? 'bg-gradient-to-r from-[#14532D] to-[#166534] border-[#DFB958] text-white'
                    : 'bg-[var(--bg-surface)] border-emerald-200 dark:border-emerald-700/50 text-[var(--text-primary)]'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="relative w-12 h-12 shrink-0 flex items-center justify-center">
                    <svg className="w-12 h-12 -rotate-90" viewBox="0 0 44 44" aria-hidden="true">
                      <circle
                        cx="22"
                        cy="22"
                        r={ringRadius}
                        fill="none"
                        stroke="currentColor"
                        className={isDuaMastered3x ? 'text-white/25' : 'text-emerald-900/15 dark:text-emerald-200/20'}
                        strokeWidth="4"
                      />
                      <circle
                        cx="22"
                        cy="22"
                        r={ringRadius}
                        fill="none"
                        stroke={isDuaMastered3x ? '#FDE047' : '#16A34A'}
                        strokeWidth="4"
                        strokeLinecap="round"
                        strokeDasharray={ringCircumference}
                        strokeDashoffset={ringOffset}
                        className="transition-all duration-300"
                      />
                    </svg>
                    <span
                      className={`absolute text-xs font-black tabular-nums ${
                        isDuaMastered3x ? 'text-[#FDE047]' : 'text-[#14532D] dark:text-emerald-300'
                      }`}
                    >
                      {practiceCount}/3
                    </span>
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold leading-tight">
                      {isDuaMastered3x
                        ? 'MashaAllah! Mastered 3x ★'
                        : 'Recite 3 Times to Master'}
                    </p>
                    <p
                      className={`text-[11px] font-semibold mt-0.5 leading-snug ${
                        isDuaMastered3x ? 'text-emerald-100' : 'text-[var(--text-secondary)]'
                      }`}
                    >
                      {isDuaMastered3x
                        ? 'Tap anytime to celebrate & review again'
                        : `Tap after each recitation (${3 - practiceCount} left for Stars Shower!)`}
                    </p>
                  </div>
                </div>
                <span
                  className={`px-3 py-1.5 rounded-full text-[11px] font-extrabold shrink-0 ${
                    isDuaMastered3x
                      ? 'bg-[#FDE047] text-[#0F3D23]'
                      : 'bg-[#16A34A] text-white'
                  }`}
                >
                  {isDuaMastered3x ? 'Done ✓' : '+1 Recite'}
                </span>
              </button>

              {/* Interactive Quiz or Use-It Stage when selected */}
              {duaPracticeMode === 'quiz' && (
                <div className="rounded-2xl bg-emerald-50 dark:bg-emerald-950/35 border border-emerald-200 dark:border-emerald-700/40 p-3.5 space-y-2">
                  <p className="text-xs font-extrabold text-emerald-950 dark:text-emerald-200">
                    When do we recite "{activeDua.kidsTitle || activeDua.title}"?
                  </p>
                  {[
                    activeDua.whenToUse,
                    'Only once a year on Eid morning.',
                  ].map((opt, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setDuaQuizPicked(idx);
                        if (idx === 0) {
                          completeKidsQuestStep('dua', `Mastered ${activeDua.title}`);
                          showKidsToast('MashaAllah! You know when to use this Dua!');
                        }
                      }}
                      className={`w-full text-left p-2.5 rounded-xl border text-xs font-bold ${
                        duaQuizPicked === idx
                          ? idx === 0
                            ? 'bg-emerald-100 dark:bg-emerald-900/50 border-emerald-600 text-emerald-950 dark:text-emerald-100'
                            : 'bg-rose-50 dark:bg-rose-950/40 border-rose-400 text-rose-900 dark:text-rose-200'
                          : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-primary)]'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              )}

              {duaPracticeMode === 'use_it' && (
                <div className="rounded-2xl bg-[#FEF3C7] dark:bg-amber-950/40 border border-amber-300 dark:border-amber-700/40 p-3.5 space-y-2">
                  <p className="text-xs font-extrabold text-amber-950 dark:text-amber-200">
                    Real-Life Action: {activeDua.whenToUse}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      completeKidsQuestStep('dua', `Used ${activeDua.title}`);
                      showKidsToast('★ Star awarded for practicing this Sunnah Dua!');
                      setDuaPracticeMode('card');
                    }}
                    className="w-full py-2 rounded-xl bg-[#16A34A] text-white text-xs font-extrabold"
                  >
                    I Said This Dua Today! ✓
                  </button>
                </div>
              )}

              {/* 4 Practice Action Tiles matching Screen 5: Listen | Repeat | Quiz | Use It */}
              <div>
                <p className="text-xs font-extrabold text-[var(--text-primary)] mb-2">Practice</p>
                <div className="grid grid-cols-4 gap-2">
                  {[
                    {
                      label: 'Listen',
                      action: () =>
                        void playHumanDuaAudio({
                          dua: activeDua,
                          rate: playbackSpeed,
                          onStatus: (msg) => showKidsToast(msg),
                        }),
                      bg: 'bg-orange-100 text-orange-900',
                    },
                    {
                      label: 'Repeat',
                      action: () =>
                        void playHumanDuaAudio({
                          dua: activeDua,
                          rate: playbackSpeed,
                          onStatus: (msg) => showKidsToast(msg),
                        }),
                      bg: 'bg-sky-100 text-sky-900',
                    },
                    {
                      label: 'Quiz',
                      action: () => setDuaPracticeMode(duaPracticeMode === 'quiz' ? 'card' : 'quiz'),
                      bg: 'bg-emerald-100 text-emerald-900',
                    },
                    {
                      label: 'Use It',
                      action: () =>
                        setDuaPracticeMode(duaPracticeMode === 'use_it' ? 'card' : 'use_it'),
                      bg: 'bg-amber-100 text-amber-900',
                    },
                  ].map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={item.action}
                      className={`rounded-2xl ${item.bg} py-2.5 px-2 font-extrabold text-[11px] flex flex-col items-center justify-center gap-1 shadow-2xs`}
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>{item.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      }

      case 'salah_learning': {
        const currentSalahStep = SALAH_STEPS[salahStepIdx] || SALAH_STEPS[0];
        const SALAH_SHORT_LABELS = ['Niyyah', 'Takbir', 'Qiyam', 'Ruku', 'Sujud', 'Salam'];
        const postureInfo =
          SALAH_POSTURE_META[currentSalahStep.step] || SALAH_POSTURE_META[1];
        const progressPercent = Math.round(((salahStepIdx + 1) / SALAH_STEPS.length) * 100);

        const handlePlaySalahStepAudio = (overrideSlow?: boolean) => {
          if (isAudioMuted) {
            showKidsToast('Sound is muted. Tap Sound to unmute.');
            return;
          }
          const useSlow = overrideSlow !== undefined ? overrideSlow : salahSlowVoice;
          void playKidsSalahStepHumanAudio({
            stepNumber: currentSalahStep.step,
            arabicText: currentSalahStep.arabic,
            slowMode: useSlow,
            onStatus: showKidsToast,
          });
        };

        return (
          <div className="pb-28 bg-[var(--bg-app)] text-[var(--text-primary)] min-h-full overflow-x-clip">
            {/* Screen 6: Salah for Kids Storybook Header */}
            <div className="relative overflow-hidden bg-gradient-to-b from-[#0E3F24] via-[#14532D] to-[#1A6539] text-white rounded-b-[28px] border-b border-[#DFB958]/45 pb-4 shadow-md">
              <img
                src="/assets/illustrations/adult_mosque_banner.webp"
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none select-none"
              />
              <div className="relative z-10">
                <MobileStatusBar light />
                <div className="flex items-center justify-between gap-2 px-4 pt-1">
                  <ScreenBackButton variant="light" label="Back" />
                  <div className="flex items-center gap-2 min-w-0">
                    <div className="w-9 h-9 rounded-2xl bg-[#EFF7FF] p-0.5 shadow-xs shrink-0 overflow-hidden">
                      <img
                        src="/assets/illustrations/kids_ref_mosque.webp"
                        alt=""
                        aria-hidden="true"
                        className="w-full h-full object-cover rounded-xl"
                      />
                    </div>
                    <div className="min-w-0">
                      <h1 className="text-[15px] font-black text-white leading-tight truncate">
                        Salah for Kids
                      </h1>
                      <p className="text-[11px] font-extrabold text-[#FDE68A] tabular-nums">
                        Step {currentSalahStep.step} of {SALAH_STEPS.length} · {activeChild.name}
                      </p>
                    </div>
                  </div>
                  <div className="min-w-[44px] h-10 px-2.5 rounded-full bg-black/25 border border-[#FDE68A]/50 flex items-center justify-center text-[#FDE68A] text-xs font-extrabold tabular-nums shrink-0">
                    {currentSalahStep.step}/{SALAH_STEPS.length}
                  </div>
                </div>
              </div>
            </div>

            <div className="px-4 pt-3 space-y-3.5">
              {/* Pocket Ustad: Interactive Live Wudu & 2-Rak'ah Pray With Me Launcher */}
              <div className="rounded-3xl bg-gradient-to-br from-[#0F4B2E] via-[#14532D] to-[#0B331E] text-white border border-[#DFB958]/60 p-3.5 shadow-sm space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-[11px] font-extrabold text-[#FDE68A]">
                      Pocket Ustad · Follow Along Live
                    </p>
                    <h2 className="text-sm font-extrabold text-white leading-tight">
                      Wudu Buddy &amp; Pray With Me (2 Rak&apos;ahs)
                    </h2>
                  </div>
                  <span className="text-[11px] font-extrabold text-[#FDE68A] tabular-nums shrink-0">
                    +15 ★
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      void triggerSelectionHaptic();
                      setLiveBuddyModal({ open: true, mode: 'wudu' });
                    }}
                    className="min-h-[46px] px-3 rounded-2xl bg-white/12 hover:bg-white/18 border border-white/20 text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 active:scale-95 transition"
                  >
                    <Droplets className="w-4 h-4 text-sky-200 shrink-0" />
                    <span>Wudu Buddy</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      void triggerSelectionHaptic();
                      setLiveBuddyModal({ open: true, mode: 'salah' });
                    }}
                    className="min-h-[46px] px-3 rounded-2xl bg-gradient-to-b from-[#FCE18A] to-[#EAB308] text-[#0F291E] text-xs font-extrabold inline-flex items-center justify-center gap-1.5 shadow-xs active:scale-95 transition"
                  >
                    <Sparkles className="w-4 h-4 shrink-0" />
                    <span>Pray With Me</span>
                  </button>
                </div>
              </div>

              {/* Visual Progress Timeline Bar + Interactive Step Nodes */}
              <div className="rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-3 shadow-2xs space-y-2.5">
                <div className="flex items-center justify-between text-xs font-extrabold">
                  <span className="text-[#14532D] dark:text-emerald-300">
                    Namaz Progress Timeline
                  </span>
                  <span className="text-[11px] text-amber-700 dark:text-[#FDE68A] tabular-nums">
                    Step {currentSalahStep.step} of {SALAH_STEPS.length} · {progressPercent}%
                  </span>
                </div>
                <div
                  role="progressbar"
                  aria-label="Salah step progress"
                  aria-valuenow={currentSalahStep.step}
                  aria-valuemin={1}
                  aria-valuemax={SALAH_STEPS.length}
                  className="h-2 w-full rounded-full bg-[var(--bg-subtle)] overflow-hidden"
                >
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#16A34A] via-[#22C55E] to-[#F59E0B] transition-all duration-300"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
                <div
                  role="tablist"
                  aria-label="Salah Steps Timeline"
                  className="flex items-stretch gap-1.5 overflow-x-auto no-scrollbar"
                >
                  {SALAH_STEPS.map((st, idx) => {
                    const isActive = idx === salahStepIdx;
                    const isDone = idx < salahStepIdx;
                    return (
                      <button
                        key={st.step}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => {
                          audioManager.stopAll();
                          void triggerSelectionHaptic();
                          setSalahStepIdx(idx);
                        }}
                        className={`flex-1 min-w-[50px] min-h-[44px] rounded-2xl px-1 py-1.5 flex flex-col items-center justify-center border text-center transition active:scale-95 ${
                          isActive
                            ? 'bg-[#14532D] border-[#F5B921] text-[#FDE68A] shadow-xs'
                            : isDone
                            ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-700/50 text-[#14532D] dark:text-emerald-200'
                            : 'bg-[var(--bg-subtle)] border-[var(--border-subtle)] text-[var(--text-secondary)]'
                        }`}
                      >
                        <span className="text-[11px] font-black tabular-nums leading-none inline-flex items-center gap-0.5">
                          {isDone ? <Check className="w-3 h-3 stroke-[3]" /> : st.step}
                        </span>
                        <span className="text-[11px] font-bold truncate max-w-full mt-0.5 leading-tight">
                          {SALAH_SHORT_LABELS[idx] || `S${st.step}`}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Dynamic Per-Posture Visual Guide (Adapts to Ayla / Ayaan + All 6 Postures) */}
              <div className="relative">
                <SalahPostureGuide
                  step={currentSalahStep.step}
                  title={currentSalahStep.title}
                  childName={activeChild.name}
                  childAvatar={activeChild.avatar}
                />
                <button
                  type="button"
                  onClick={() => handlePlaySalahStepAudio()}
                  className="absolute bottom-3 right-3 min-h-[44px] px-4 rounded-full bg-[#16A34A] text-white text-xs font-extrabold shadow-md flex items-center gap-1.5 active:scale-95 transition"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>Listen</span>
                </button>
              </div>

              {/* Dedicated Slow Audio Mode Toggle for Each Namaz Step */}
              <div className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] px-3.5 py-2.5 flex items-center justify-between gap-3 shadow-2xs">
                <div className="min-w-0">
                  <p className="text-xs font-extrabold text-[var(--text-primary)] leading-tight">
                    Slow Audio Mode
                  </p>
                  <p className="text-[11px] text-[var(--text-secondary)] leading-snug">
                    {salahSlowVoice
                      ? '0.75x gentle speed — easier for kids to repeat'
                      : '1.0x normal recitation speed'}
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={salahSlowVoice}
                  aria-label="Toggle Slow Audio Mode for this Salah step"
                  onClick={() => {
                    void triggerSelectionHaptic();
                    const nextSlow = !salahSlowVoice;
                    setSalahSlowVoice(nextSlow);
                    showKidsToast(
                      nextSlow
                        ? 'Slow Audio Mode ON (0.75x gentle speed)'
                        : 'Normal Audio Speed (1.0x)'
                    );
                  }}
                  className={`min-h-[44px] px-3.5 rounded-full text-xs font-extrabold border inline-flex items-center gap-2 shrink-0 active:scale-95 transition ${
                    salahSlowVoice
                      ? 'bg-[#14532D] border-[#F5B921] text-[#FDE68A] shadow-xs'
                      : 'bg-[var(--bg-subtle)] border-[var(--border-subtle)] text-[var(--text-secondary)]'
                  }`}
                >
                  <span className="tabular-nums">{salahSlowVoice ? 'Slow · 0.75x' : 'Normal · 1x'}</span>
                </button>
              </div>

              {/* Simplified Kid-Friendly Posture Checklist */}
              <div className="rounded-3xl bg-emerald-50/75 dark:bg-emerald-950/30 border border-emerald-200/80 dark:border-emerald-700/40 p-3.5 space-y-2">
                <p className="text-xs font-extrabold text-[#14532D] dark:text-emerald-300">
                  How to Do {currentSalahStep.title}
                </p>
                <ol className="space-y-1.5">
                  {postureInfo.simpleSteps.map((cueText, cIdx) => (
                    <li
                      key={cIdx}
                      className="flex items-start gap-2 text-xs text-[var(--text-primary)] leading-snug"
                    >
                      <span className="w-5 h-5 rounded-full bg-[#14532D] text-[#FDE68A] text-[11px] font-black flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                        {cIdx + 1}
                      </span>
                      <span className="font-semibold">{cueText}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Arabic Recitation, Transliteration & Clear Meaning */}
              <div className="rounded-3xl bg-[var(--bg-surface)] p-4 shadow-xs border border-[var(--border-subtle)] text-center space-y-2">
                <p className="text-xs font-extrabold text-emerald-800 dark:text-emerald-300">
                  Step {currentSalahStep.step}: What to Say
                </p>
                <p className="text-sm font-extrabold text-[var(--text-primary)] leading-snug">
                  {currentSalahStep.kidsDesc}
                </p>
                <p className="font-arabic text-2xl text-emerald-950 dark:text-emerald-100 font-bold">
                  {currentSalahStep.arabic}
                </p>
                <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-300 italic">
                  {currentSalahStep.transliteration}
                </p>
                {currentSalahStep.meaning && (
                  <p className="text-xs text-[var(--text-secondary)] bg-[var(--bg-subtle)] rounded-2xl px-3 py-2 leading-relaxed">
                    {currentSalahStep.meaning}
                  </p>
                )}
              </div>

              {/* Demonstrate Step Check on final step */}
              {salahStepIdx === SALAH_STEPS.length - 1 && (
                <div className="rounded-2xl bg-emerald-50 dark:bg-emerald-950/35 border border-emerald-200 dark:border-emerald-700/40 p-3.5 space-y-2">
                  <p className="text-xs font-extrabold text-emerald-950 dark:text-emerald-200">
                    Quick Salah Check: What do we say when bowing in Ruku?
                  </p>
                  {[
                    'Subhana Rabbiyal-Azim (Glory to my Lord, the Most Great)',
                    'Subhana Rabbiyal-A’la',
                  ].map((opt, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSalahQuizPicked(idx)}
                      className={`w-full text-left p-2.5 rounded-xl border text-xs font-bold ${
                        salahQuizPicked === idx
                          ? idx === 0
                            ? 'bg-emerald-100 dark:bg-emerald-900/50 border-emerald-600 text-emerald-950 dark:text-emerald-100'
                            : 'bg-rose-50 dark:bg-rose-950/40 border-rose-400 text-rose-900 dark:text-rose-200'
                          : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-primary)]'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              )}

              <div className="flex items-center justify-between pt-1">
                <button
                  type="button"
                  disabled={salahStepIdx === 0}
                  onClick={() => {
                    audioManager.stopAll();
                    setSalahStepIdx((i) => Math.max(0, i - 1));
                  }}
                  className="px-4 py-2.5 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] disabled:opacity-40 text-[var(--text-primary)] font-extrabold text-xs min-h-[44px]"
                >
                  Previous
                </button>
                <span className="text-xs font-extrabold text-[var(--text-secondary)] tabular-nums">
                  {salahStepIdx + 1} / {SALAH_STEPS.length}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    audioManager.stopAll();
                    if (salahStepIdx + 1 < SALAH_STEPS.length) {
                      setSalahStepIdx((i) => i + 1);
                    } else {
                      completeKidsQuestStep('salah', 'Completed Salah Steps');
                      showKidsToast('MashaAllah! Completed all 6 Salah steps!');
                      setKidsRoute('todays_quest');
                    }
                  }}
                  className="px-5 py-2.5 rounded-full bg-[#16A34A] text-white font-extrabold text-xs shadow-sm min-h-[44px]"
                >
                  {salahStepIdx + 1 < SALAH_STEPS.length ? 'Next ›' : 'Finish ✓'}
                </button>
              </div>
            </div>
          </div>
        );
      }

      case 'stories': {
        const activeStory = KIDS_STORIES.find((s) => s.id === activeStoryId);
        const filteredStories =
          storyCat === 'Featured'
            ? TOP_FEATURED_STORY_IDS.map((id) => KIDS_STORIES.find((s) => s.id === id)).filter(
                (s): s is (typeof KIDS_STORIES)[number] => Boolean(s)
              )
            : KIDS_STORIES.filter((s) => (storyCat === 'All' ? true : s.category === storyCat));
        const familyUnlocked = isFamilyPlusActive(user);

        const activeLocalizedTitle = activeStory
          ? activeStory.localizedTitles?.[user.language] || activeStory.title
          : t('stories');
        const activeLocalizedPages = activeStory
          ? activeStory.localizedPages?.[user.language] || activeStory.pages
          : [];
        const activeStorybook = activeStory
          ? buildInteractiveStorybook(activeStory, user.language)
          : null;
        const activeScenes = activeStorybook ? activeStorybook.scenes : [];
        const currentScene = activeScenes[storyPageIdx] || activeScenes[0] || null;
        const activeLocalizedMoral = activeStory
          ? activeStory.localizedMorals?.[user.language] || activeStory.moral
          : '';
        const currentPageText = currentScene
          ? currentScene.narrationParagraphs.join(' ')
          : activeLocalizedPages[storyPageIdx] || '';
        const pageSentences = splitStoryPageIntoSentences(currentPageText);
        // Map core narrative scenes (0, 1, 3) to pre-fetched raw story pages (0, 1, 2) for 100% offline Studio Voice reuse
        const mappedAudioPageIdx =
          storyPageIdx === 0
            ? 0
            : storyPageIdx === 1
            ? Math.min(1, Math.max(0, activeLocalizedPages.length - 1))
            : storyPageIdx === 3
            ? Math.min(2, Math.max(0, activeLocalizedPages.length - 1))
            : storyPageIdx;
        const relatedQuranRef = activeStory ? STORY_QURAN_VERSES_MAP[activeStory.id] : undefined;
        const activeQuiz = activeStory?.comprehensionQuestions?.[0];

        const currentStoryTrackPrefix = activeStory
          ? `story-${activeStory.id}-p${storyPageIdx}`
          : '';
        const isCurrentStorySpeaking =
          Boolean(activeStory) &&
          Boolean(audioState.activeTrackId?.startsWith(currentStoryTrackPrefix)) &&
          (audioState.status === 'playing' || audioState.status === 'loading');
        const isCurrentStoryPaused =
          Boolean(activeStory) &&
          Boolean(audioState.activeTrackId?.startsWith(currentStoryTrackPrefix)) &&
          audioState.status === 'paused';
        const isActiveStoryAlreadyCompleted = Boolean(
          activeStory && activeChild.completedStoryIds?.includes(activeStory.id)
        );

        const speakKaraokeFromSentence = (startIdx: number, tokenAtStart: number) => {
          if (!activeStory || tokenAtStart !== storyNarrationTokenRef.current) return;
          if (startIdx >= pageSentences.length) {
            setStoryActiveSentenceIdx(null);
            return;
          }
          setStoryActiveSentenceIdx(startIdx);
          audioManager.speakText({
            id: `${currentStoryTrackPrefix}-s${startIdx}`,
            text: pageSentences[startIdx],
            lang: getSpeechLangForUiLanguage(user.language),
            rate: storySpeed,
            pitch: 1.04,
            onEnded: () => {
              if (tokenAtStart !== storyNarrationTokenRef.current) return;
              speakKaraokeFromSentence(startIdx + 1, tokenAtStart);
            },
            onError: (msg) => {
              setStoryActiveSentenceIdx(null);
              showKidsToast(msg);
            },
          });
        };

        const isPrefetchActive =
          prefetchState.status === 'running' || prefetchState.status === 'paused';

        const top10Stories = KIDS_STORIES.slice(0, TOP_STORIES_PACK_COUNT);
        const top10CachedCount = top10Stories.filter(
          (st) => storyLibrarySummary.storyStatusMap[st.id]?.isFullyCached
        ).length;
        const all49Cached =
          KIDS_STORIES.length > 0 &&
          storyLibrarySummary.cachedStoriesCount >= KIDS_STORIES.length;

        const handlePrefetchSingleStory = async (
          story: (typeof KIDS_STORIES)[number],
          storyGlobalIdx: number
        ) => {
          const title = story.localizedTitles?.[user.language] || story.title;
          if (!canCacheSingleStoryOffline(user, storyGlobalIdx)) {
            openKidsPaywall(
              `Unlock "${title}" and offline human storytelling for all ${KIDS_STORIES.length} stories with Family Plus (₹199/yr · 7-Day Free Trial).`
            );
            return;
          }
          const finalState = await storyAudioPrefetchManager.startPrefetch({
            stories: [story],
            scope: 'single_story',
            language: user.language,
            voiceStyle: storyVoicePersona,
          });
          refreshStoryLibrarySummary();
          if (finalState.status === 'completed') {
            setStudioOfflineNotice(null);
            showKidsToast(`Saved "${title}" (${finalState.totalTasks} pages) offline!`);
          } else if (finalState.lastError) {
            showKidsToast(finalState.lastError);
          }
        };

        const handleDownloadTop10Pack = async () => {
          if (!canDownloadTopStoriesAudioPack(user)) {
            openKidsPaywall(
              'Save Top 10 Prophet & Companion stories human-voice audio offline with Family Plus (₹199/yr · 7-Day Free Trial).'
            );
            return;
          }
          const finalState = await storyAudioPrefetchManager.startPrefetch({
            stories: top10Stories,
            scope: 'top_10',
            language: user.language,
            voiceStyle: storyVoicePersona,
          });
          refreshStoryLibrarySummary();
          if (finalState.status === 'completed') {
            showKidsToast(
              `Saved Top ${TOP_STORIES_PACK_COUNT} Stories (${finalState.completedTasks} pages) offline!`
            );
          } else if (finalState.lastError) {
            showKidsToast(finalState.lastError);
          }
        };

        const handleDownloadAllStoriesPack = async () => {
          if (!canDownloadFullStoryLibraryAudioPack(user)) {
            openKidsPaywall(
              `Download warm Studio Storyteller human voice for all ${ALL_STORIES_PACK_COUNT} stories (${storyLibrarySummary.totalPages} pages) offline with Family Plus (₹199/yr · 7-Day Free Trial).`
            );
            return;
          }
          const finalState = await storyAudioPrefetchManager.startPrefetch({
            stories: KIDS_STORIES,
            scope: 'all_49',
            language: user.language,
            voiceStyle: storyVoicePersona,
          });
          refreshStoryLibrarySummary();
          if (finalState.status === 'completed') {
            showKidsToast(
              `Saved all ${KIDS_STORIES.length} stories (${finalState.completedTasks} pages) for offline listening!`
            );
          } else if (finalState.lastError) {
            showKidsToast(finalState.lastError);
          }
        };

        const handleClearOfflineStoryCache = async () => {
          storyAudioPrefetchManager.cancelPrefetch();
          await clearAllCachedStoryAudio();
          refreshStoryLibrarySummary();
          showKidsToast('Cleared saved offline story audio cache.');
        };

        const handleToggleStoryNarration = async () => {
          if (isCurrentStorySpeaking) {
            audioManager.pause();
            return;
          }
          if (isCurrentStoryPaused) {
            audioManager.resume();
            return;
          }
          if (!activeStory || !currentPageText.trim()) return;

          if (storyVoiceMode === 'studio') {
            setLoadingStudioStoryAudio(true);
            setStudioOfflineNotice(null);
            setStoryActiveSentenceIdx(null);
            const res = await resolveStoryPageHumanAudio({
              storyId: activeStory.id,
              pageIndex: mappedAudioPageIdx,
              text: currentPageText,
              language: user.language,
              voiceStyle: storyVoicePersona,
            });
            setLoadingStudioStoryAudio(false);

            if (res.ok && res.blobUrl) {
              if (studioStoryBlobUrlRef.current && studioStoryBlobUrlRef.current !== res.blobUrl) {
                try {
                  URL.revokeObjectURL(studioStoryBlobUrlRef.current);
                } catch {
                  // ignore
                }
              }
              studioStoryBlobUrlRef.current = res.blobUrl;
              audioManager.playAudioUrl({
                id: `${currentStoryTrackPrefix}-studio-${res.voiceStyleUsed || storyVoicePersona}`,
                url: res.blobUrl,
                rate: storySpeed,
                allowTtsFallback: false,
                onError: (msg) => {
                  setStudioOfflineNotice({
                    storyId: activeStory.id,
                    pageIndex: storyPageIdx,
                    message: msg,
                    isOfflineUncached: false,
                  });
                },
              });
              refreshStoryLibrarySummary();
              const label =
                (res.voiceStyleUsed || storyVoicePersona) === 'teacher'
                  ? 'Teacher'
                  : 'Storyteller';
              showKidsToast(
                res.fromCache
                  ? `Playing offline Studio ${label} voice`
                  : `Playing Studio ${label} voice (saved offline)`
              );
              return;
            }

            // Strictly bypass default robotic speechSynthesis TTS fallback
            setStudioOfflineNotice({
              storyId: activeStory.id,
              pageIndex: storyPageIdx,
              message:
                res.error ||
                'Human Studio narration for this page is not saved offline yet.',
              isOfflineUncached: Boolean(res.offlineUncached),
            });
            return;
          }

          storyNarrationTokenRef.current += 1;
          speakKaraokeFromSentence(0, storyNarrationTokenRef.current);
        };

        const handleStopStoryNarration = () => {
          storyNarrationTokenRef.current += 1;
          setStoryActiveSentenceIdx(null);
          setLoadingStudioStoryAudio(false);
          audioManager.stopAll();
        };

        const totalStoryScenes = activeScenes.length || activeLocalizedPages.length;
        const isLastStoryPage = Boolean(
          activeStory && storyPageIdx + 1 >= totalStoryScenes
        );
        const canCompleteStoryNow =
          !activeQuiz || storyQuizPicked === activeQuiz.correctIndex;

        return (
          <div className="pb-28 bg-[var(--bg-app)] text-[var(--text-primary)] min-h-full overflow-x-clip">
            {/* Screen 7: Kids Islamic Stories Storybook Header */}
            <div className="relative overflow-hidden bg-gradient-to-b from-[#0E3F24] via-[#14532D] to-[#1A6539] text-white rounded-b-[28px] border-b border-[#DFB958]/45 pb-4 shadow-md mb-3.5">
              <img
                src="/assets/illustrations/adult_mosque_banner.webp"
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none select-none"
              />
              <div className="relative z-10">
                <MobileStatusBar light />
                <div className="flex items-center justify-between gap-2 px-4 pt-1">
                  <ScreenBackButton
                    variant="light"
                    label={activeStory ? 'Stories' : 'Back'}
                  />
                  <div className="flex items-center gap-2 min-w-0 max-w-[58%]">
                    <div className="w-9 h-9 rounded-2xl bg-[#FFFDF6] p-1 shadow-xs shrink-0 flex items-center justify-center">
                      <img
                        src="/assets/illustrations/kids_ref_icon_stories.webp"
                        alt=""
                        aria-hidden="true"
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="min-w-0">
                      <h1 className="text-[15px] font-black text-white truncate leading-tight">
                        {activeLocalizedTitle}
                      </h1>
                      <p className="text-[11px] font-extrabold text-[#FDE68A] tabular-nums truncate">
                        {activeStory
                          ? `${currentScene?.sceneLabel || `Scene ${storyPageIdx + 1}`} · ${storyPageIdx + 1}/${totalStoryScenes}`
                          : `${KIDS_STORIES.length} Illustrated Tales`}
                      </p>
                    </div>
                  </div>
                  <SleepTimerTriggerButton
                    compact
                    onClick={() => setKidsSleepSheetOpen(true)}
                  />
                </div>
              </div>
            </div>

            <div className="px-4 space-y-3">
              {!activeStory && (
                <>
                  {/* Tarbiyah Studio Quick Entry: Child-as-Hero Bedtime Stories & Safe Ask About Islam */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        void triggerSelectionHaptic();
                        setHeroStoryModalOpen(true);
                      }}
                      className="min-h-[72px] rounded-2xl bg-gradient-to-br from-[#0F3D24] via-[#14532D] to-[#1A6338] text-white border border-[#DFB958]/55 px-4 py-3 text-left shadow-sm flex items-center justify-between gap-2.5 active:scale-[0.98] transition"
                    >
                      <div className="min-w-0">
                        <p className="text-[11px] font-extrabold text-[#FDE68A]">
                          100% Music-Free Bedtime
                        </p>
                        <p className="text-sm font-extrabold text-white truncate">
                          Make {activeChild.name} the Hero
                        </p>
                        <p className="text-[11px] text-emerald-100/90 truncate">
                          Personalized Quran moral story
                        </p>
                      </div>
                      <div className="w-10 h-10 rounded-xl bg-[#FDE073]/20 border border-[#FDE073]/40 flex items-center justify-center text-[#FDE073] shrink-0">
                        <Moon className="w-5 h-5" />
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        void triggerSelectionHaptic();
                        setAskIslamModalOpen(true);
                      }}
                      className="min-h-[72px] rounded-2xl bg-[var(--bg-surface)] border border-emerald-300/80 dark:border-emerald-700/50 px-4 py-3 text-left shadow-xs flex items-center justify-between gap-2.5 active:scale-[0.98] transition"
                    >
                      <div className="min-w-0">
                        <p className="text-[11px] font-extrabold text-amber-700 dark:text-amber-300">
                          Safe Kids Q&A Companion
                        </p>
                        <p className="text-sm font-extrabold text-[var(--text-primary)] truncate">
                          Ask Mizo About Islam
                        </p>
                        <p className="text-[11px] text-[var(--text-secondary)] truncate">
                          Curious faith questions for age {activeChild.age}
                        </p>
                      </div>
                      <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-900/50 text-[#14532D] dark:text-emerald-200 flex items-center justify-center shrink-0">
                        <Sparkles className="w-5 h-5" />
                      </div>
                    </button>
                  </div>

                  <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
                    {(['Featured', 'All', 'Prophets', 'Companions', 'Akhlaq'] as const).map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setStoryCat(cat)}
                        className={`px-3.5 py-2 rounded-full text-xs font-extrabold transition whitespace-nowrap min-h-[40px] ${
                          storyCat === cat
                            ? 'bg-[#14532D] dark:bg-emerald-600 text-white shadow-2xs'
                            : 'bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-primary)]'
                        }`}
                      >
                        {cat === 'Featured' ? 'Illustrated Top 15' : cat}
                      </button>
                    ))}
                  </div>

                  {/* 49-Story Persistent Offline Human Voice Library Manager */}
                  <div className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-3.5 shadow-2xs space-y-2.5">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-extrabold text-[var(--text-primary)]">
                          Offline Human Storyteller Audio ({KIDS_STORIES.length} Stories)
                        </p>
                        <p className="text-[11px] font-semibold text-[var(--text-secondary)] tabular-nums mt-0.5">
                          {storyLibrarySummary.cachedStoriesCount}/{storyLibrarySummary.totalStories} stories
                          {' · '}
                          {storyLibrarySummary.cachedPagesCount}/{storyLibrarySummary.totalPages} pages
                          {' · '}
                          {formatAudioCacheSizeMb(storyLibrarySummary.totalBytes)} saved
                        </p>
                      </div>
                      {storyLibrarySummary.totalBytes > 0 && !isPrefetchActive && (
                        <button
                          type="button"
                          onClick={() => void handleClearOfflineStoryCache()}
                          className="px-2.5 min-h-[36px] rounded-xl text-[11px] font-bold text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] flex items-center gap-1 shrink-0"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Clear Cache</span>
                        </button>
                      )}
                    </div>

                    {isPrefetchActive ? (
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2 text-[11px] font-bold text-emerald-900 dark:text-emerald-200">
                          <span className="truncate">
                            {prefetchState.status === 'paused'
                              ? 'Paused: '
                              : 'Saving offline: '}
                            {prefetchState.currentStoryTitle}
                          </span>
                          <span className="tabular-nums shrink-0">
                            {prefetchState.completedTasks}/{prefetchState.totalTasks} pages
                          </span>
                        </div>
                        <div className="w-full h-2 rounded-full bg-[var(--bg-subtle)] overflow-hidden">
                          <div
                            className="h-full bg-[#22C55E] transition-all duration-200"
                            style={{
                              width: `${
                                prefetchState.totalTasks > 0
                                  ? Math.max(
                                      5,
                                      Math.round(
                                        (prefetchState.completedTasks / prefetchState.totalTasks) *
                                          100
                                      )
                                    )
                                  : 0
                              }%`,
                            }}
                          />
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              prefetchState.status === 'paused'
                                ? storyAudioPrefetchManager.resumePrefetch()
                                : storyAudioPrefetchManager.pausePrefetch()
                            }
                            className="flex-1 min-h-[44px] rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-700/40 text-[#14532D] dark:text-emerald-200 text-xs font-extrabold flex items-center justify-center gap-1.5"
                          >
                            {prefetchState.status === 'paused' ? (
                              <>
                                <Play className="w-3.5 h-3.5 fill-current" />
                                <span>Resume</span>
                              </>
                            ) : (
                              <>
                                <Pause className="w-3.5 h-3.5" />
                                <span>Pause</span>
                              </>
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() => storyAudioPrefetchManager.cancelPrefetch()}
                            className="px-4 min-h-[44px] rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-700/40 text-rose-700 dark:text-rose-200 text-xs font-extrabold"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => void handleDownloadTop10Pack()}
                          className={`min-h-[44px] px-3 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 transition ${
                            top10CachedCount >= TOP_STORIES_PACK_COUNT
                              ? 'bg-emerald-100 dark:bg-emerald-900/50 text-[#14532D] dark:text-emerald-200'
                              : 'bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-700/40 text-[#14532D] dark:text-emerald-200'
                          }`}
                        >
                          {!canDownloadTopStoriesAudioPack(user) ? (
                            <Lock className="w-3.5 h-3.5 text-amber-600 dark:text-amber-300 shrink-0" />
                          ) : top10CachedCount >= TOP_STORIES_PACK_COUNT ? (
                            <Check className="w-3.5 h-3.5 shrink-0" />
                          ) : (
                            <Download className="w-3.5 h-3.5 shrink-0" />
                          )}
                          <span className="truncate">
                            {top10CachedCount >= TOP_STORIES_PACK_COUNT
                              ? 'Top 10 Saved'
                              : `Save Top ${TOP_STORIES_PACK_COUNT}`}
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={() => void handleDownloadAllStoriesPack()}
                          className={`min-h-[44px] px-3 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 transition ${
                            all49Cached
                              ? 'bg-emerald-100 dark:bg-emerald-900/50 text-[#14532D] dark:text-emerald-200'
                              : 'bg-[#14532D] dark:bg-emerald-600 text-white hover:bg-emerald-800'
                          }`}
                        >
                          {!canDownloadFullStoryLibraryAudioPack(user) ? (
                            <Lock className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                          ) : all49Cached ? (
                            <Check className="w-3.5 h-3.5 shrink-0" />
                          ) : (
                            <Download className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                          )}
                          <span className="truncate">
                            {all49Cached
                              ? `All ${KIDS_STORIES.length} Saved`
                              : `Save All ${KIDS_STORIES.length}`}
                          </span>
                        </button>
                      </div>
                    )}

                    {prefetchState.status === 'error' && prefetchState.lastError && (
                      <p className="text-[11px] font-semibold text-amber-900 dark:text-amber-200 bg-amber-50 dark:bg-amber-950/40 rounded-xl px-2.5 py-2">
                        {prefetchState.lastError}
                      </p>
                    )}
                  </div>

                  {!familyUnlocked && (
                    <div className="rounded-2xl bg-amber-50 dark:bg-amber-950/35 border border-amber-300 dark:border-amber-700/40 p-3 flex items-center justify-between gap-2">
                      <p className="text-[11px] font-bold text-amber-950 dark:text-amber-200">
                        First 6 stories are Free Forever · Unlock all {KIDS_STORIES.length} illustrated stories with 7-Day Free Trial
                      </p>
                      <button
                        type="button"
                        onClick={() =>
                          openKidsPaywall(
                            `Unlock all ${KIDS_STORIES.length} illustrated Prophet & Companion stories with Family Plus (₹199/yr · 7-Day Free Trial).`
                          )
                        }
                        className="px-3 py-1.5 rounded-xl bg-[#14532D] dark:bg-emerald-600 text-white text-[11px] font-extrabold shrink-0"
                      >
                        Unlock
                      </button>
                    </div>
                  )}
                </>
              )}

              {activeStory ? (
                <motion.div
                  key={`${activeStory.id}-${storyPageIdx}`}
                  initial={{ opacity: 0.75, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className="rounded-3xl bg-[var(--bg-surface)] p-4 sm:p-5 shadow-md border border-[var(--border-subtle)] space-y-4"
                >
                  {/* Multi-Scene Progress Bar */}
                  <div className="flex items-center gap-1.5" aria-label="Story scene progress">
                    {activeScenes.map((sc, sIdx) => (
                      <button
                        key={sc.sceneIndex}
                        type="button"
                        onClick={() => {
                          handleStopStoryNarration();
                          setStoryPageIdx(sIdx);
                        }}
                        aria-label={`Jump to ${sc.sceneLabel}`}
                        className={`h-2 flex-1 rounded-full transition ${
                          sIdx === storyPageIdx
                            ? 'bg-[#14532D] dark:bg-emerald-400'
                            : sIdx < storyPageIdx
                            ? 'bg-[#22C55E]'
                            : 'bg-[var(--bg-subtle)]'
                        }`}
                      />
                    ))}
                  </div>

                  <div className="relative rounded-2xl overflow-hidden bg-emerald-950">
                    <img
                      src={currentScene?.illustrationUrl || getStoryCoverArtwork(activeStory)}
                      alt={`${activeLocalizedTitle} — ${currentScene?.chapterTitle || ''}`}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className={`w-full h-48 object-cover ${currentScene?.imageFocalClass || 'object-center'} transition duration-300`}
                    />
                    <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black/65 to-transparent pointer-events-none" />
                    <div className="absolute top-2.5 left-3 right-3 flex items-center justify-between text-white pointer-events-none">
                      <span className="text-[11px] font-extrabold text-amber-200 drop-shadow-xs">
                        {currentScene?.chapterTitle}
                      </span>
                      <span className="text-[11px] font-bold text-white/90 tabular-nums">
                        {storyPageIdx + 1}/{totalStoryScenes}
                      </span>
                    </div>
                    <div className="absolute bottom-2.5 right-2.5 flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          setStorySpeed((prev) => (prev === 0.85 ? 1 : 0.85))
                        }
                        className="px-2.5 min-h-[40px] rounded-full bg-black/65 text-amber-200 text-[11px] font-extrabold backdrop-blur-xs tabular-nums"
                        title="Toggle narration speed"
                      >
                        {storySpeed === 0.85 ? '0.85x Kids' : '1.0x'}
                      </button>
                      <button
                        type="button"
                        disabled={loadingStudioStoryAudio}
                        onClick={() => void handleToggleStoryNarration()}
                        className="px-3.5 min-h-[40px] rounded-full bg-[#16A34A] text-white text-xs font-extrabold shadow-md flex items-center gap-1.5"
                      >
                        {loadingStudioStoryAudio ? (
                          <>
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            <span>Loading Voice…</span>
                          </>
                        ) : isCurrentStorySpeaking ? (
                          <>
                            <Pause className="w-3.5 h-3.5" />
                            <span>Pause</span>
                          </>
                        ) : isCurrentStoryPaused ? (
                          <>
                            <Play className="w-3.5 h-3.5 fill-current" />
                            <span>Resume</span>
                          </>
                        ) : (
                          <>
                            <Volume2 className="w-3.5 h-3.5" />
                            <span>
                              {storyVoiceMode === 'studio' ? 'Studio Read' : 'Read Aloud'}
                            </span>
                          </>
                        )}
                      </button>
                      {(isCurrentStorySpeaking || isCurrentStoryPaused) && (
                        <button
                          type="button"
                          onClick={handleStopStoryNarration}
                          aria-label="Stop Read Aloud"
                          className="w-10 h-10 rounded-full bg-rose-600 text-white shadow-md flex items-center justify-center"
                        >
                          <Square className="w-3.5 h-3.5 fill-current" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Storyteller Persona & Playback Engine Selector */}
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)] p-2">
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => {
                          handleStopStoryNarration();
                          setStoryVoiceMode('studio');
                          setStoryVoicePersona('storyteller');
                        }}
                        className={`px-2.5 min-h-[40px] rounded-xl text-[11px] font-extrabold transition ${
                          storyVoiceMode === 'studio' && storyVoicePersona === 'storyteller'
                            ? 'bg-[#14532D] dark:bg-emerald-600 text-white'
                            : 'bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-subtle)]'
                        }`}
                      >
                        Storyteller
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          handleStopStoryNarration();
                          setStoryVoiceMode('studio');
                          setStoryVoicePersona('teacher');
                        }}
                        className={`px-2.5 min-h-[40px] rounded-xl text-[11px] font-extrabold transition ${
                          storyVoiceMode === 'studio' && storyVoicePersona === 'teacher'
                            ? 'bg-[#14532D] dark:bg-emerald-600 text-white'
                            : 'bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-subtle)]'
                        }`}
                      >
                        Gentle Teacher
                      </button>
                    </div>
                    <div className="flex items-center gap-1">
                      {(() => {
                        const activeStatus = storyLibrarySummary.storyStatusMap[activeStory.id];
                        const activeIdx = KIDS_STORIES.findIndex((s) => s.id === activeStory.id);
                        return (
                          <button
                            type="button"
                            disabled={isPrefetchActive}
                            onClick={() => void handlePrefetchSingleStory(activeStory, activeIdx)}
                            className={`px-2.5 min-h-[40px] rounded-xl text-[11px] font-extrabold flex items-center gap-1 transition ${
                              activeStatus?.isFullyCached
                                ? 'bg-emerald-100 dark:bg-emerald-900/50 text-[#14532D] dark:text-emerald-200'
                                : 'bg-[var(--bg-surface)] text-emerald-900 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-700/40'
                            }`}
                          >
                            {activeStatus?.isFullyCached ? (
                              <>
                                <Check className="w-3.5 h-3.5" />
                                <span>Saved Offline</span>
                              </>
                            ) : (
                              <>
                                <Download className="w-3.5 h-3.5" />
                                <span>Save Story</span>
                              </>
                            )}
                          </button>
                        );
                      })()}
                      <button
                        type="button"
                        onClick={() => {
                          handleStopStoryNarration();
                          setStoryVoiceMode('device');
                        }}
                        className={`px-2.5 min-h-[40px] rounded-xl text-[11px] font-bold transition ${
                          storyVoiceMode === 'device'
                            ? 'bg-amber-400 text-emerald-950 font-extrabold'
                            : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border border-[var(--border-subtle)]'
                        }`}
                      >
                        Device Voice
                      </button>
                    </div>
                  </div>

                  {/* Honest Offline Human Voice Notice (Strictly Bypasses Default TTS Fallback) */}
                  {studioOfflineNotice &&
                    studioOfflineNotice.storyId === activeStory.id &&
                    studioOfflineNotice.pageIndex === storyPageIdx && (
                      <div className="rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-700/40 p-3 space-y-2.5">
                        <p className="text-xs font-bold text-amber-950 dark:text-amber-200 leading-snug">
                          {studioOfflineNotice.message}
                        </p>
                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              const activeIdx = KIDS_STORIES.findIndex(
                                (s) => s.id === activeStory.id
                              );
                              void handlePrefetchSingleStory(activeStory, activeIdx);
                            }}
                            className="px-3.5 min-h-[44px] rounded-xl bg-[#14532D] dark:bg-emerald-600 text-white text-xs font-extrabold flex items-center gap-1.5"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>Save Story Offline</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setStudioOfflineNotice(null);
                              setStoryVoiceMode('device');
                              storyNarrationTokenRef.current += 1;
                              speakKaraokeFromSentence(0, storyNarrationTokenRef.current);
                            }}
                            className="px-3 min-h-[44px] rounded-xl bg-[var(--bg-surface)] border border-amber-300 dark:border-amber-700/50 text-amber-950 dark:text-amber-200 text-xs font-bold"
                          >
                            Switch to Device Voice
                          </button>
                        </div>
                      </div>
                    )}

                  <div>
                    <p className="text-[11px] font-bold text-emerald-700 dark:text-emerald-300 tabular-nums">
                      {activeStory.category} · {activeStory.duration || '4 min'} · {currentScene?.sceneLabel || `Scene ${storyPageIdx + 1}`}
                      {storyLibrarySummary.storyStatusMap[activeStory.id]?.isFullyCached
                        ? ' · Ready Offline'
                        : ''}
                    </p>
                    <h2 className="text-lg font-extrabold text-[var(--text-primary)] mt-0.5">
                      {activeLocalizedTitle}
                    </h2>
                    {activeStory.sourceReference && (
                      <p className="text-[11px] font-semibold text-[var(--text-muted)] mt-0.5">
                        Source: {activeStory.sourceReference}
                      </p>
                    )}
                  </div>

                  {/* Sentence-by-sentence Reader (Studio mode stays on Human Voice; Device mode supports sentence tap karaoke) */}
                  <div className="space-y-1.5 text-sm text-[var(--text-primary)] leading-relaxed">
                    {pageSentences.map((sentence, sIdx) => {
                      const isHighlighted = storyActiveSentenceIdx === sIdx && isCurrentStorySpeaking;
                      return (
                        <button
                          key={sIdx}
                          type="button"
                          onClick={() => {
                            if (storyVoiceMode === 'studio') {
                              void handleToggleStoryNarration();
                              return;
                            }
                            storyNarrationTokenRef.current += 1;
                            speakKaraokeFromSentence(sIdx, storyNarrationTokenRef.current);
                          }}
                          className={`block w-full text-left rounded-xl px-2.5 py-1.5 transition ${
                            isHighlighted
                              ? 'bg-amber-100 dark:bg-amber-900/50 text-emerald-950 dark:text-amber-100 font-semibold shadow-2xs'
                              : 'hover:bg-[var(--bg-subtle)]'
                          }`}
                        >
                          {sentence}
                        </button>
                      );
                    })}
                  </div>

                  {/* Scene Callout (Discovery Goal / Authentic Source / Dinner Family Talk) */}
                  {currentScene?.calloutText && (
                    <div className="rounded-2xl bg-[var(--bg-subtle)] border border-amber-300/70 dark:border-amber-700/40 p-3.5 space-y-1">
                      <p className="text-[11px] font-extrabold text-amber-800 dark:text-amber-300">
                        {currentScene.calloutBadge}
                      </p>
                      <p className="text-xs font-semibold text-[var(--text-primary)] leading-relaxed">
                        {currentScene.calloutText}
                      </p>
                    </div>
                  )}

                  {/* Scene 3 Interactive Moral Choice ("What Would You Do?") */}
                  {currentScene?.interactiveChoice && (
                    <div className="rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/35 border border-emerald-200 dark:border-emerald-700/40 p-4 space-y-2.5">
                      <p className="text-xs font-extrabold text-[#14532D] dark:text-emerald-300">
                        {currentScene.interactiveChoice.question}
                      </p>
                      <div className="space-y-2">
                        {currentScene.interactiveChoice.options.map((choiceOpt, cIdx) => {
                          const picked = storyChoicePicked === cIdx;
                          return (
                            <button
                              key={choiceOpt.label}
                              type="button"
                              onClick={() => {
                                setStoryChoicePicked(cIdx);
                                playGentleCelebrationChime(choiceOpt.isBestChoice ? 'star' : 'tap');
                              }}
                              className={`w-full text-left p-3 rounded-xl border-2 text-xs font-bold min-h-[48px] transition ${
                                picked
                                  ? choiceOpt.isBestChoice
                                    ? 'bg-emerald-100 dark:bg-emerald-900/50 border-emerald-600 text-emerald-950 dark:text-emerald-100'
                                    : 'bg-amber-50 dark:bg-amber-950/40 border-amber-400 text-amber-950 dark:text-amber-200'
                                  : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] hover:border-emerald-400 text-[var(--text-primary)]'
                              }`}
                            >
                              {choiceOpt.label}
                            </button>
                          );
                        })}
                      </div>
                      {storyChoicePicked !== null && (
                        <p className="text-xs font-bold text-[#14532D] dark:text-emerald-200 bg-[var(--bg-surface)] rounded-xl p-3 border border-emerald-200 dark:border-emerald-700/40">
                          {currentScene.interactiveChoice.options[storyChoicePicked]?.feedback}
                        </p>
                      )}
                    </div>
                  )}

                  {/* Authentic Quran Verse Qari Recitation Card (when story relates to a Quran Ayah) */}
                  {relatedQuranRef && (
                    <div className="rounded-2xl bg-[#0F3826] text-white p-3.5 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-300">
                          Quran Ayah in This Story · {relatedQuranRef.surahRef}
                        </span>
                        <button
                          type="button"
                          onClick={() => playStoryQuranVerse(relatedQuranRef, showKidsToast)}
                          className="px-3 py-1.5 rounded-xl bg-amber-400 text-emerald-950 text-[11px] font-extrabold flex items-center gap-1 min-h-[34px]"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                          <span>Hear Qari</span>
                        </button>
                      </div>
                      <p dir="rtl" className="font-arabic text-xl font-bold text-amber-100 leading-loose text-right">
                        {relatedQuranRef.arabicAyah}
                      </p>
                      <p className="text-[11px] text-emerald-100/90 leading-snug">
                        {relatedQuranRef.meaningEn}
                      </p>
                    </div>
                  )}

                  {/* Mama / Papa Bedtime Story Voice Recorder & Playback */}
                  <div className="rounded-2xl bg-emerald-50/80 dark:bg-emerald-950/35 border border-emerald-200 dark:border-emerald-700/40 p-3 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#14532D] dark:text-emerald-300 flex items-center gap-1.5">
                          <Mic className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400" />
                          <span>Mama / Papa Story Voice</span>
                        </p>
                        <p className="text-[11px] text-[var(--text-secondary)]">
                          {isRecordingStoryVoice
                            ? 'Recording your voice for this page… Tap Stop & Save when ready.'
                            : customStoryVoiceUrl
                            ? `Saved human family voice note (${customStoryVoiceDuration}s) for Page ${storyPageIdx + 1}`
                            : 'Record your own warm voice for bedtime reading on this page'}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5">
                        {customStoryVoiceUrl && !isRecordingStoryVoice && (
                          <>
                            <button
                              type="button"
                              onClick={() => {
                                const trackId = `story-custom-${activeStory.id}-p${storyPageIdx}`;
                                if (
                                  audioState.activeTrackId === trackId &&
                                  audioState.status === 'playing'
                                ) {
                                  audioManager.stopAll();
                                  return;
                                }
                                storyNarrationTokenRef.current += 1;
                                setStoryActiveSentenceIdx(null);
                                void audioManager.playAudioUrl({
                                  id: trackId,
                                  url: customStoryVoiceUrl,
                                  rate: 1,
                                  onError: (msg) => showKidsToast(msg),
                                });
                              }}
                              className="px-3 min-h-[38px] rounded-xl bg-[#14532D] text-white text-[11px] font-extrabold flex items-center gap-1.5"
                            >
                              {audioState.activeTrackId === `story-custom-${activeStory.id}-p${storyPageIdx}` &&
                              audioState.status === 'playing' ? (
                                <>
                                  <Square className="w-3 h-3 fill-current" />
                                  <span>Stop</span>
                                </>
                              ) : (
                                <>
                                  <Play className="w-3 h-3 fill-current" />
                                  <span>Play Mama/Papa</span>
                                </>
                              )}
                            </button>
                            <button
                              type="button"
                              aria-label="Delete Mama/Papa Voice Recording"
                              onClick={async () => {
                                audioManager.stopAll();
                                await deleteStoryVoiceRecording(activeStory.id, storyPageIdx);
                                if (customStoryVoiceUrlRef.current) {
                                  URL.revokeObjectURL(customStoryVoiceUrlRef.current);
                                  customStoryVoiceUrlRef.current = null;
                                }
                                setCustomStoryVoiceUrl(null);
                                setCustomStoryVoiceDuration(0);
                                showKidsToast('Deleted voice note for this page');
                              }}
                              className="w-9 h-9 rounded-xl bg-[var(--bg-surface)] border border-rose-200 dark:border-rose-700/50 text-rose-600 dark:text-rose-300 flex items-center justify-center"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </>
                        )}

                        <button
                          type="button"
                          onClick={async () => {
                            if (isRecordingStoryVoice) {
                              stopActiveStoryVoiceCapture(false);
                              return;
                            }
                            if (!canRecordFamilyStoryVoice(user)) {
                              openKidsPaywall(
                                'Record custom Mama/Papa bedtime voices for every story page with Family Plus (₹199/yr · 7-Day Free Trial).'
                              );
                              return;
                            }
                            if (!isVoiceRecorderSupported()) {
                              showKidsToast('Voice recording is not supported on this device browser.');
                              return;
                            }
                            handleStopStoryNarration();
                            try {
                              const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
                              storyVoiceStreamRef.current = stream;
                              const mimeType = pickSupportedAudioMimeType();
                              const recorder = mimeType
                                ? new MediaRecorder(stream, { mimeType })
                                : new MediaRecorder(stream);
                              storyVoiceChunksRef.current = [];
                              storyVoiceStartRef.current = Date.now();
                              const capturedStoryId = activeStory.id;
                              const capturedPageIdx = storyPageIdx;

                              recorder.ondataavailable = (ev) => {
                                if (ev.data && ev.data.size > 0) {
                                  storyVoiceChunksRef.current.push(ev.data);
                                }
                              };
                              recorder.onstop = async () => {
                                if (storyVoiceStreamRef.current) {
                                  storyVoiceStreamRef.current.getTracks().forEach((tr) => tr.stop());
                                  storyVoiceStreamRef.current = null;
                                }
                                setIsRecordingStoryVoice(false);
                                const finalType = recorder.mimeType || mimeType || 'audio/webm';
                                const blob = new Blob(storyVoiceChunksRef.current, { type: finalType });
                                storyVoiceChunksRef.current = [];
                                if (blob.size < 256) {
                                  showKidsToast('Recording too short. Hold and read a sentence aloud.');
                                  return;
                                }
                                const durationSec = Math.max(
                                  1,
                                  Math.round((Date.now() - storyVoiceStartRef.current) / 1000)
                                );
                                const saved = await saveStoryVoiceRecording({
                                  key: `${capturedStoryId}:${capturedPageIdx}`,
                                  storyId: capturedStoryId,
                                  pageIndex: capturedPageIdx,
                                  mimeType: finalType,
                                  blob,
                                  durationSec,
                                  recordedAtIso: new Date().toISOString(),
                                });
                                if (saved.ok) {
                                  if (customStoryVoiceUrlRef.current) {
                                    URL.revokeObjectURL(customStoryVoiceUrlRef.current);
                                  }
                                  const nextUrl = URL.createObjectURL(blob);
                                  customStoryVoiceUrlRef.current = nextUrl;
                                  setCustomStoryVoiceUrl(nextUrl);
                                  setCustomStoryVoiceDuration(durationSec);
                                  showKidsToast(`Saved Mama/Papa voice note (${durationSec}s) offline!`);
                                } else {
                                  showKidsToast(saved.error || 'Could not save voice recording.');
                                }
                              };
                              storyVoiceRecorderRef.current = recorder;
                              recorder.start();
                              setIsRecordingStoryVoice(true);
                            } catch {
                              showKidsToast('Microphone permission denied. Allow mic access to record your voice.');
                            }
                          }}
                          className={`px-3 min-h-[38px] rounded-xl text-[11px] font-extrabold flex items-center gap-1.5 transition ${
                            isRecordingStoryVoice
                              ? 'bg-rose-600 text-white animate-pulse'
                              : canRecordFamilyStoryVoice(user)
                              ? 'bg-amber-400 text-emerald-950 hover:bg-amber-300'
                              : 'bg-[var(--bg-surface)] border border-amber-300 dark:border-amber-700/50 text-amber-950 dark:text-amber-200'
                          }`}
                        >
                          {isRecordingStoryVoice ? (
                            <>
                              <Square className="w-3 h-3 fill-current" />
                              <span>Stop & Save</span>
                            </>
                          ) : canRecordFamilyStoryVoice(user) ? (
                            <>
                              <Mic className="w-3.5 h-3.5" />
                              <span>{customStoryVoiceUrl ? 'Re-record' : 'Record Voice'}</span>
                            </>
                          ) : (
                            <>
                              <Lock className="w-3 h-3 text-amber-700 dark:text-amber-300" />
                              <span>Record Voice</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-[#FEF3C7] dark:bg-amber-950/40 p-3.5 text-xs text-amber-950 dark:text-amber-200 flex items-center gap-2.5">
                    <CharacterAvatar character="Mizo" size="sm" />
                    <div>
                      <strong>Moral Lesson:</strong> {activeLocalizedMoral}
                    </div>
                  </div>

                  {/* Interactive End-of-Story Comprehension Quiz + Moral Promise */}
                  {isLastStoryPage && activeQuiz && (
                    <div className="rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)] p-3.5 space-y-2.5">
                      <p className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                        Quick Story Check (Earn +5 ★)
                      </p>
                      <p className="text-xs font-extrabold text-[var(--text-primary)]">
                        {activeQuiz.question}
                      </p>
                      <div className="space-y-1.5">
                        {activeQuiz.options.map((opt, idx) => {
                          const isPicked = storyQuizPicked === idx;
                          const isCorrect = idx === activeQuiz.correctIndex;
                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => {
                                setStoryQuizPicked(idx);
                                if (isCorrect) {
                                  playGentleCelebrationChime('star');
                                } else {
                                  playGentleCelebrationChime('tap');
                                }
                              }}
                              className={`w-full text-left px-3 py-2.5 rounded-xl border text-xs font-bold min-h-[42px] transition ${
                                isPicked
                                  ? isCorrect
                                    ? 'bg-emerald-50 dark:bg-emerald-900/50 border-emerald-600 text-emerald-950 dark:text-emerald-100'
                                    : 'bg-rose-50 dark:bg-rose-950/40 border-rose-400 text-rose-900 dark:text-rose-200'
                                  : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-amber-300'
                              }`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                      {storyQuizPicked !== null && (
                        <p className="text-[11px] font-semibold text-emerald-900 dark:text-emerald-300">
                          {storyQuizPicked === activeQuiz.correctIndex ? '✓ ' : 'Hint: '}
                          {activeQuiz.explanation}
                        </p>
                      )}
                    </div>
                  )}

                  {isLastStoryPage && (
                    <button
                      type="button"
                      onClick={() => {
                        setStoryMoralChecked(true);
                        playGentleCelebrationChime('tap');
                      }}
                      className={`w-full py-3 rounded-xl border text-xs font-extrabold transition min-h-[44px] ${
                        storyMoralChecked
                          ? 'bg-emerald-100 dark:bg-emerald-900/50 border-emerald-500 text-emerald-950 dark:text-emerald-100'
                          : 'bg-[var(--bg-subtle)] border-[var(--border-subtle)] text-[var(--text-primary)]'
                      }`}
                    >
                      {storyMoralChecked
                        ? '★ Moral Understood! Ready to Finish'
                        : 'Tap to Promise: I Will Practice This Lesson Today!'}
                    </button>
                  )}

                  <div className="flex items-center justify-between pt-1 gap-2">
                    <button
                      type="button"
                      disabled={storyPageIdx === 0}
                      onClick={() => {
                        handleStopStoryNarration();
                        setStoryPageIdx((p) => Math.max(0, p - 1));
                      }}
                      className="px-4 py-2.5 min-h-[44px] rounded-full bg-[var(--bg-subtle)] disabled:opacity-40 text-xs font-extrabold text-[var(--text-primary)]"
                    >
                      Previous
                    </button>
                    <span className="text-xs font-extrabold text-[var(--text-secondary)] tabular-nums">
                      Scene {storyPageIdx + 1} of {totalStoryScenes}
                    </span>
                    <button
                      type="button"
                      disabled={isLastStoryPage && !canCompleteStoryNow}
                      onClick={() => {
                        handleStopStoryNarration();
                        if (storyPageIdx + 1 < totalStoryScenes) {
                          setStoryPageIdx((p) => p + 1);
                        } else {
                          const completion = completeKidsStory(
                            activeStory.id,
                            activeLocalizedTitle
                          );
                          playGentleCelebrationChime('lesson_complete');
                          setStoryCelebration({
                            visible: true,
                            title: 'Story Completed!',
                            subtitle: completion.alreadyCompleted
                              ? `Finished rereading "${activeLocalizedTitle}"!`
                              : `MashaAllah ${activeChild.name}! Earned +${completion.starsAwarded} ★`,
                          });
                          window.setTimeout(() => {
                            setStoryCelebration((prev) => ({ ...prev, visible: false }));
                          }, 1800);
                          showKidsToast(
                            completion.alreadyCompleted
                              ? `Finished rereading "${activeLocalizedTitle}"!`
                              : `Finished "${activeLocalizedTitle}"! (+${completion.starsAwarded} ★)`
                          );
                          setActiveStoryId(null);
                          setStoryMoralChecked(false);
                          setStoryChoicePicked(null);
                          setStoryQuizPicked(null);
                        }
                      }}
                      className="px-4 py-2.5 min-h-[44px] rounded-full bg-[#16A34A] disabled:opacity-45 text-white text-xs font-extrabold shadow-xs"
                    >
                      {!isLastStoryPage
                        ? 'Next Scene →'
                        : !canCompleteStoryNow
                        ? 'Answer Quiz Above'
                        : isActiveStoryAlreadyCompleted
                        ? 'Finish Replay ✓'
                        : 'Complete (+5 ★)'}
                    </button>
                  </div>
                </motion.div>
              ) : (
                <div className="space-y-2.5">
                  {filteredStories.map((story) => {
                    const globalIdx = KIDS_STORIES.findIndex((item) => item.id === story.id);
                    const unlocked = canAccessStoryIndex(user, globalIdx);
                    const isCompleted = Boolean(
                      activeChild.completedStoryIds?.includes(story.id)
                    );
                    const displayTitle = story.localizedTitles?.[user.language] || story.title;
                    const cacheStatus = storyLibrarySummary.storyStatusMap[story.id];
                    const isStoryFullyCached = Boolean(cacheStatus?.isFullyCached);
                    const partialCachedPages = cacheStatus?.cachedPages ?? 0;
                    const totalStoryPages = cacheStatus?.totalPages ?? story.pages.length;

                    return (
                      <div
                        key={story.id}
                        className="relative w-full h-28 rounded-2xl overflow-hidden shadow-md group border border-emerald-950/10"
                      >
                        <button
                          type="button"
                          onClick={() => {
                            handleStopStoryNarration();
                            if (!unlocked) {
                              openKidsPaywall(
                                `Unlock "${displayTitle}" and all ${KIDS_STORIES.length} illustrated Prophet & Companion stories with Family Plus (₹199/yr · 7-Day Free Trial).`
                              );
                              return;
                            }
                            setActiveStoryId(story.id);
                            setStoryPageIdx(0);
                            setStoryMoralChecked(false);
                            setStoryQuizPicked(null);
                          }}
                          className="w-full h-full text-left relative block"
                        >
                          <img
                            src={getStoryCoverArtwork(story)}
                            alt={displayTitle}
                            loading="lazy"
                            decoding="async"
                            className={`absolute inset-0 w-full h-full object-cover transition duration-300 ${
                              unlocked ? 'group-hover:scale-105' : 'grayscale-[40%] opacity-85'
                            }`}
                          />
                          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/45 to-black/15" />
                          <div className="relative z-10 h-full p-4 pr-20 flex items-end justify-between text-white">
                            <div>
                              <p className="text-[11px] font-bold text-amber-300 tabular-nums">
                                {story.category}
                                {STORY_QURAN_VERSES_MAP[story.id] ? ' · Quran Verse' : ''}
                                {isCompleted ? ' · Completed ★' : ''}
                                {unlocked
                                  ? isStoryFullyCached
                                    ? ' · Offline Voice Ready'
                                    : partialCachedPages > 0
                                    ? ` · ${partialCachedPages}/${totalStoryPages} Cached`
                                    : ''
                                  : ' · Family Plus'}
                              </p>
                              <h3 className="text-sm font-extrabold leading-tight max-w-[235px] mt-0.5">
                                {displayTitle}
                              </h3>
                            </div>
                          </div>
                        </button>

                        {unlocked ? (
                          <button
                            type="button"
                            disabled={isPrefetchActive}
                            onClick={() => void handlePrefetchSingleStory(story, globalIdx)}
                            aria-label={
                              isStoryFullyCached
                                ? `${displayTitle} saved offline`
                                : `Save ${displayTitle} offline`
                            }
                            className={`absolute right-3 bottom-3 z-20 min-w-[44px] min-h-[44px] px-2.5 rounded-xl flex items-center justify-center gap-1 text-[11px] font-extrabold backdrop-blur-xs transition ${
                              isStoryFullyCached
                                ? 'bg-emerald-500/90 text-white'
                                : 'bg-black/60 text-amber-200 hover:bg-black/80'
                            }`}
                          >
                            {isStoryFullyCached ? (
                              <>
                                <Check className="w-3.5 h-3.5" />
                                <span>Saved</span>
                              </>
                            ) : (
                              <>
                                <Download className="w-3.5 h-3.5" />
                                <span>Save</span>
                              </>
                            )}
                          </button>
                        ) : (
                          <div className="absolute right-4 bottom-4 z-20 pointer-events-none">
                            <Lock className="w-4 h-4 text-amber-300" />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        );
      }

      case 'adventure_map': {
        const completedStoryCount = activeChild.completedStoryIds?.length || 0;
        const islandPins = [
          {
            num: 8,
            title: 'Stars & Night Journey',
            desc: 'Earn badges & certificates under the night sky',
            route: 'badges' as const,
            top: '18%',
            left: '58%',
            pinBg: 'from-amber-300 to-amber-500 text-emerald-950',
            requiredStars: 15,
            isMilestoneCompleted: activeChild.stars >= 15,
          },
          {
            num: 7,
            title: 'Story Village',
            desc: 'Prophet stories & noble character adventures',
            route: 'stories' as const,
            top: '33%',
            left: '28%',
            pinBg: 'from-amber-300 to-amber-500 text-emerald-950',
            requiredStars: 10,
            isMilestoneCompleted: activeChild.stars >= 10 && completedStoryCount > 0,
          },
          {
            num: 5,
            title: 'Salah Garden',
            desc: 'Step-by-step Wudu & prayer with Ayaan',
            route: 'salah_learning' as const,
            top: '47%',
            left: '64%',
            pinBg: 'from-emerald-400 to-emerald-600 text-white',
            requiredStars: 5,
            isMilestoneCompleted: activeChild.stars >= 5 && activeChild.questStepsCompleted.salah,
          },
          {
            num: 3,
            title: 'Dua Garden',
            desc: 'Daily Sunnah Duas with Ayla',
            route: 'duas_learning' as const,
            top: '60%',
            left: '30%',
            pinBg: 'from-amber-300 to-amber-500 text-emerald-950',
            requiredStars: 0,
            isMilestoneCompleted: activeChild.questStepsCompleted.dua,
          },
          {
            num: 2,
            title: 'Quran Valley',
            desc: 'Learn & recite short Surahs with Ayaan',
            route: 'quran_learning' as const,
            top: '73%',
            left: '66%',
            pinBg: 'from-amber-300 to-amber-500 text-emerald-950',
            requiredStars: 0,
            isMilestoneCompleted:
              activeChild.questStepsCompleted.quran || activeChild.completedSurahs.length > 0,
          },
          {
            num: 1,
            title: 'Ilmizo Home',
            desc: 'Your daily 10-minute quest basecamp',
            route: 'kids_home' as const,
            top: '87%',
            left: '42%',
            pinBg: 'from-amber-300 to-amber-500 text-emerald-950',
            requiredStars: 0,
            isMilestoneCompleted: completedStepsCount >= 1 || activeChild.questStepsCompleted.family,
          },
        ];

        const activeIsland = islandPins.find((p) => p.num === selectedIslandNum);

        return (
          <div className="bg-[#0B2838] min-h-[700px] text-white relative overflow-hidden">
            {/* Screen 8: Full-bleed 3D Floating Islands Adventure Map matching Reference */}
            <img
              src="/assets/illustrations/kids_adventure_map.webp"
              alt="Ilmizo Adventure World"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#07182E]/90 via-[#07182E]/50 to-transparent" />

            <div className="relative z-10">
              <MobileStatusBar light />
              <div className="flex items-center justify-between px-4 pt-1 pb-2">
                <ScreenBackButton variant="light" label="Back" />
                <div className="text-center">
                  <h1 className="text-base font-extrabold drop-shadow-md">Ilmizo Adventure</h1>
                  <p className="text-[11px] text-sky-100 font-semibold drop-shadow-xs">
                    Explore, learn and unlock new worlds!
                  </p>
                </div>
                <div className="px-2.5 py-1 rounded-full bg-black/40 border border-amber-300/50 text-amber-300 text-xs font-extrabold flex items-center gap-1 tabular-nums">
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <span>{activeChild.stars}</span>
                </div>
              </div>
            </div>

            {/* Interactive 3D Winding Path & Floating Island Pins matching Screen 8 */}
            <div className="relative z-10 h-[590px] w-full">
              {/* Animated Golden S-Curve Winding Trail Connecting Islands 1 -> 2 -> 3 -> 5 -> 7 -> 8 */}
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="absolute inset-0 w-full h-full pointer-events-none"
              >
                <defs>
                  <linearGradient id="adventurePathGrad" x1="0%" y1="100%" x2="0%" y2="0%">
                    <stop offset="0%" stopColor="#FDE68A" />
                    <stop offset="50%" stopColor="#4ADE80" />
                    <stop offset="100%" stopColor="#F59E0B" />
                  </linearGradient>
                </defs>
                <motion.path
                  d="M 42 87 C 68 82, 72 76, 66 73 C 54 68, 22 65, 30 60 C 38 54, 72 52, 64 47 C 54 41, 20 39, 28 33 C 36 27, 62 24, 58 18"
                  fill="none"
                  stroke="url(#adventurePathGrad)"
                  strokeWidth="1.2"
                  strokeDasharray="2.5 2"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0.4 }}
                  animate={{ pathLength: 1, opacity: 0.95 }}
                  transition={{ duration: 1.6, ease: 'easeOut' }}
                />
              </svg>

              {islandPins.map((pin, idx) => {
                const isUnlocked = activeChild.stars >= pin.requiredStars;
                const isSelectedPin = selectedIslandNum === pin.num;
                const mascotForPin: 'Ayaan' | 'Ayla' | 'Mizo' =
                  pin.num === 3 ? 'Ayla' : pin.num === 8 || pin.num === 7 ? 'Mizo' : 'Ayaan';

                return (
                  <motion.button
                    key={pin.num}
                    type="button"
                    onClick={() => {
                      void triggerSelectionHaptic();
                      setSelectedIslandNum(pin.num);
                    }}
                    style={{ top: pin.top, left: pin.left }}
                    animate={{
                      y: [0, -5, 0],
                    }}
                    transition={{
                      duration: 2.6 + idx * 0.25,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.92 }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-1.5 group z-20"
                  >
                    <span
                      className={`w-9 h-9 rounded-full bg-gradient-to-b ${pin.pinBg} border-2 ${
                        isSelectedPin ? 'border-amber-200 ring-4 ring-amber-400/60' : 'border-white'
                      } font-extrabold text-xs flex items-center justify-center shadow-[0_6px_16px_rgba(0,0,0,0.5)] tabular-nums shrink-0 relative`}
                    >
                      {isUnlocked ? pin.num : <Lock className="w-3.5 h-3.5" />}
                      {pin.isMilestoneCompleted && (
                        <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#16A34A] border border-white text-white flex items-center justify-center shadow-xs">
                          <Check className="w-2.5 h-2.5 stroke-[3]" />
                        </span>
                      )}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-[#091E3A]/90 border border-amber-300/75 text-white text-[11px] font-extrabold whitespace-nowrap shadow-lg backdrop-blur-xs flex items-center gap-1.5">
                      <span>{pin.title}</span>
                      {isSelectedPin && (
                        <CharacterAvatar character={mascotForPin} size="sm" interactive={false} />
                      )}
                    </span>
                  </motion.button>
                );
              })}

              {/* Selected Island Preview Card */}
              <AnimatePresence>
                {activeIsland && (
                  <motion.div
                    key={activeIsland.num}
                    initial={{ opacity: 0, y: 20, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 20, scale: 0.95 }}
                    className="absolute bottom-4 inset-x-4 rounded-3xl bg-[#091E3A]/95 border-2 border-amber-300 p-4 shadow-2xl backdrop-blur-md flex items-center justify-between gap-3 z-30"
                  >
                    <div className="flex items-center gap-3">
                      <CharacterAvatar
                        character={activeIsland.num === 3 ? 'Ayla' : 'Mizo'}
                        size="md"
                        mood="happy"
                      />
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="text-sm font-extrabold text-amber-300">
                            {activeIsland.title}
                          </h3>
                          {activeIsland.isMilestoneCompleted && (
                            <span className="px-2 py-0.5 rounded-full bg-emerald-500/25 border border-emerald-400/60 text-emerald-200 text-[11px] font-extrabold inline-flex items-center gap-1">
                              <Check className="w-3 h-3 stroke-[3]" />
                              Milestone
                            </span>
                          )}
                          {activeChild.stars < activeIsland.requiredStars && (
                            <span className="px-2 py-0.5 rounded-full bg-amber-400/20 border border-amber-300 text-amber-200 text-[11px] font-extrabold">
                              Requires {activeIsland.requiredStars} ★
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-sky-100">{activeIsland.desc}</p>
                      </div>
                    </div>
                    {activeChild.stars >= activeIsland.requiredStars ? (
                      <button
                        type="button"
                        onClick={() => {
                          if (
                            activeIsland.isMilestoneCompleted &&
                            !celebratedIslandNums.includes(activeIsland.num)
                          ) {
                            setCelebratedIslandNums((prev) => [...prev, activeIsland.num]);
                            void triggerAdventureMilestoneHaptic();
                          } else {
                            void triggerSelectionHaptic();
                          }
                          setKidsRoute(activeIsland.route);
                        }}
                        className="px-4 py-2 rounded-full bg-[#22C55E] text-emerald-950 font-extrabold text-xs shrink-0 shadow-md"
                      >
                        Enter →
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          showKidsToast(
                            `Earn ${activeIsland.requiredStars - activeChild.stars} more ★ in Today's Quest to unlock ${activeIsland.title}!`
                          );
                          setKidsRoute('todays_quest');
                        }}
                        className="px-3.5 py-2 rounded-full bg-amber-400 text-emerald-950 font-extrabold text-xs shrink-0 shadow-md"
                      >
                        Earn ★ →
                      </button>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        );
      }

      case 'daily_quiz': {
        const kidsQuiz = QUIZ_PACKS[0];
        const currentQ = kidsQuiz.questions[quizQIdx] || kidsQuiz.questions[0];

        return (
          <div className="pb-28 bg-[var(--bg-app)] text-[var(--text-primary)] min-h-full overflow-x-clip">
            {/* Screen 9: Kids Fun Games & Daily Quiz Storybook Header */}
            <div className="relative overflow-hidden bg-gradient-to-b from-[#0E3F24] via-[#14532D] to-[#1A6539] text-white rounded-b-[28px] border-b border-[#DFB958]/45 pb-4 shadow-md mb-4">
              <img
                src="/assets/illustrations/adult_mosque_banner.webp"
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none select-none"
              />
              <div className="relative z-10">
                <MobileStatusBar light />
                <div className="flex items-center justify-between gap-2 px-4 pt-1">
                  <ScreenBackButton variant="light" label="Back" />
                  <div className="flex items-center gap-2 min-w-0">
                    <div className="w-9 h-9 rounded-2xl bg-[#FFFDF6] p-1 shadow-xs shrink-0 flex items-center justify-center">
                      <img
                        src="/assets/illustrations/kids_ref_icon_games.webp"
                        alt=""
                        aria-hidden="true"
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="min-w-0">
                      <h1 className="text-[15px] font-black text-white leading-tight truncate">
                        Fun Games &amp; Quiz
                      </h1>
                      <p className="text-[11px] font-extrabold text-[#FDE68A] tabular-nums">
                        Question {quizQIdx + 1} of {kidsQuiz.questions.length}
                      </p>
                    </div>
                  </div>
                  <span className="min-w-[44px] h-10 px-2.5 rounded-full bg-black/25 border border-[#FDE68A]/50 flex items-center justify-center text-[#FDE68A] text-xs font-extrabold tabular-nums shrink-0">
                    {quizQIdx + 1}/{kidsQuiz.questions.length}
                  </span>
                </div>
              </div>
            </div>

            <div className="px-4 space-y-4">
              <div className="w-full h-2 rounded-full bg-[var(--bg-subtle)] overflow-hidden">
                <div
                  className="h-full bg-[#16A34A] transition-all"
                  style={{ width: `${((quizQIdx + 1) / kidsQuiz.questions.length) * 100}%` }}
                />
              </div>

              <h2 className="text-base font-extrabold text-[var(--text-primary)] pt-1">{currentQ.prompt}</h2>

              <div className="space-y-2.5">
                {currentQ.options.map((opt, idx) => {
                  const isSelected = quizSelected === idx;
                  const isCorrect = idx === currentQ.correctIndex;
                  const optionLetters = ['A', 'B', 'C', 'D'];
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={quizSelected !== null}
                      onClick={() => {
                        setQuizSelected(idx);
                        if (isCorrect) {
                          setKidsQuizScore((s) => s + 1);
                          void triggerQuizCorrectHaptic();
                        } else {
                          addNeedsPracticeItem(
                            currentQ.pillar === 'history' ? 'quran' : currentQ.pillar,
                            `Quiz Review: ${currentQ.prompt}`,
                            currentQ.explanation,
                            'daily_quiz'
                          );
                        }
                      }}
                      className={`w-full rounded-2xl p-3.5 border text-left font-extrabold text-sm flex items-center justify-between shadow-2xs transition ${
                        quizSelected !== null
                          ? isCorrect
                            ? 'bg-[#DCFCE7] dark:bg-emerald-900/50 border-[#22C55E] ring-1 ring-[#22C55E]/40 text-emerald-950 dark:text-emerald-100'
                            : isSelected
                            ? 'bg-rose-50 dark:bg-rose-950/40 border-rose-400 text-rose-900 dark:text-rose-200'
                            : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-muted)]'
                          : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-emerald-500/40'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-8 h-8 rounded-full bg-amber-50 dark:bg-amber-500/15 border border-amber-300/60 dark:border-amber-400/35 text-amber-900 dark:text-amber-200 flex items-center justify-center text-xs font-extrabold shrink-0">
                          {optionLetters[idx % optionLetters.length]}
                        </span>
                        <span>{opt}</span>
                      </div>
                      {quizSelected !== null && isCorrect && (
                        <div className="w-6 h-6 rounded-full bg-[#16A34A] text-white flex items-center justify-center">
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>

              {quizSelected !== null && (
                <div className="rounded-2xl bg-[#FEF3C7] dark:bg-amber-950/40 border border-amber-300 dark:border-amber-700/40 p-3 flex items-center gap-2.5 text-xs text-amber-950 dark:text-amber-200">
                  <CharacterAvatar character="Mizo" size="sm" />
                  <p className="font-bold">{currentQ.explanation}</p>
                </div>
              )}

              <button
                type="button"
                disabled={quizSelected === null}
                onClick={() => {
                  if (quizQIdx + 1 < kidsQuiz.questions.length) {
                    setQuizQIdx((i) => i + 1);
                    setQuizSelected(null);
                  } else {
                    recordQuizAttempt({
                      quizId: kidsQuiz.id,
                      quizTitle: kidsQuiz.title,
                      score: kidsQuizScore,
                      total: kidsQuiz.questions.length,
                      mode: 'kids',
                      childId: activeChild.id,
                    });
                    completeKidsQuestStep('quiz', 'Daily Quiz Completed');
                    void triggerAdventureMilestoneHaptic();
                    setQuizQIdx(0);
                    setQuizSelected(null);
                    setKidsQuizScore(0);
                    setKidsRoute('mission_complete');
                  }
                }}
                className="w-full py-3.5 rounded-full bg-gradient-to-r from-[#16A34A] to-[#15803D] disabled:opacity-40 text-white font-extrabold text-sm shadow-md mt-2"
              >
                {quizQIdx + 1 < kidsQuiz.questions.length ? 'Next Question' : 'Finish Quiz'}
              </button>
            </div>
          </div>
        );
      }

      case 'good_deed': {
        const deedPrompts = [
          'Help someone at home today without being asked.',
          'Water a plant or feed birds with kindness.',
          'Put away your toys and books neatly with a smile.',
        ];
        const activeDeedPrompt = deedPrompts[selectedDeedIdx] || deedPrompts[0];

        return (
          <div className="pb-24 bg-[var(--bg-app)] text-[var(--text-primary)] min-h-full">
            {/* Screen 10: Today's Good Deed with 3D Ayaan Watering Plant matching Signature Emerald-Gold Theme */}
            <div className="relative overflow-hidden rounded-b-[28px] bg-gradient-to-b from-[#072B1B] via-[#0E3F24] to-[#14532D] border-b border-[#DFB958]/45 text-white shadow-[0_8px_24px_rgba(7,32,20,0.22)]">
              <MobileStatusBar light />
              <div className="flex items-center justify-between px-4 pt-1 pb-2.5">
                <ScreenBackButton variant="light" label="Back" />
                <h1 className="text-base font-extrabold tracking-tight">{t('todays_good_deed')}</h1>
                <button
                  type="button"
                  onClick={() => setSelectedDeedIdx((i) => (i + 1) % deedPrompts.length)}
                  className="w-11 h-11 rounded-full bg-white/12 border border-[#DFB958]/40 flex items-center justify-center text-[#FDE68A] active:scale-95 transition"
                  title="Another Good Deed Idea"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
              </div>
              <div className="h-56 w-full">
                <img
                  src="/assets/illustrations/kids_good_deed.webp"
                  alt="Ayaan Watering Plant"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="px-5 pt-5 text-center space-y-4">
              <h2 className="text-lg font-extrabold text-[var(--text-primary)] leading-snug max-w-[260px] mx-auto">
                {activeDeedPrompt}
              </h2>

              <p className="text-xs font-medium text-[var(--text-secondary)] max-w-xs mx-auto leading-relaxed">
                Parent Hub Verification · Mom or Dad can confirm your Good Deed in Parent Hub.
              </p>

              <div className="space-y-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    submitKidsGoodDeed(activeDeedPrompt, 'Completed Today’s Good Deed mission.');
                    completeKidsQuestStep('family', 'Today’s Good Deed');
                    showKidsToast('Good Deed sent to Parent Hub for confirmation!');
                    setKidsRoute('mission_complete');
                  }}
                  className="w-full py-3.5 rounded-full bg-gradient-to-r from-[#16A34A] to-[#15803D] text-white font-extrabold text-sm shadow-md"
                >
                  Mark as Done
                </button>
                <button
                  type="button"
                  onClick={() => setKidsRoute('kids_home')}
                  className="w-full py-3 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-secondary)] font-extrabold text-xs"
                >
                  Maybe Later
                </button>
              </div>
            </div>
          </div>
        );
      }

      case 'family_challenge': {
        const todayBarakahKey = getLocalDateKeyForBarakah();
        const sharedDailyChallenge = getTodaysFamilyChallenge(todayBarakahKey);
        const barakahState = loadFamilyBarakahState();
        const parentDidPartToday = isAdultFamilyBarakahDone(barakahState, todayBarakahKey);
        const childDidPartToday = isChildFamilyBarakahDone(
          barakahState,
          activeChild.id,
          todayBarakahKey
        );
        const familyStreakDays = computeFamilyBarakahStreak(
          barakahState.completedTogetherDates,
          todayBarakahKey
        );

        const familyPrompts = [
          sharedDailyChallenge.kidsPrompt,
          'Help set the table for today’s meal.',
          'Recite Dua Before Eating together with your family.',
          'Say Assalamu Alaikum first to everyone at home.',
        ];
        const activeFamilyPrompt = familyPrompts[selectedFamilyIdx] || familyPrompts[0];

        return (
          <div className="pb-24 bg-[var(--bg-app)] text-[var(--text-primary)] min-h-full">
            {/* Screen 11: Family Challenge synced with Adult Home Family Barakah */}
            <div className="relative overflow-hidden rounded-b-[28px] bg-gradient-to-b from-[#072B1B] via-[#0E3F24] to-[#14532D] border-b border-[#DFB958]/45 text-white shadow-[0_8px_24px_rgba(7,32,20,0.22)]">
              <MobileStatusBar light />
              <div className="flex items-center justify-between px-4 pt-1 pb-2.5">
                <ScreenBackButton variant="light" label="Back" />
                <h1 className="text-base font-extrabold tracking-tight">{t('family_challenge')}</h1>
                <button
                  type="button"
                  onClick={() => setSelectedFamilyIdx((i) => (i + 1) % familyPrompts.length)}
                  className="w-11 h-11 rounded-full bg-white/12 border border-[#DFB958]/40 flex items-center justify-center text-[#FDE68A] active:scale-95 transition"
                  title="Switch Family Challenge"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
              </div>
              <div className="h-56 w-full">
                <img
                  src="/assets/illustrations/kids_family_challenge.webp"
                  alt="Family Challenge"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="px-5 pt-5 text-center space-y-4">
              {/* Live Parent -> Kid Shabash & Dua Blessing Card */}
              {latestParentBlessing && (
                <div className="rounded-3xl bg-gradient-to-br from-[#0F4B2E] via-[#14532D] to-[#0B331E] text-white border border-[#DFB958]/70 p-4 text-left space-y-2.5 shadow-md">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold text-[#FDE68A] inline-flex items-center gap-1.5">
                      <Heart className="w-4 h-4 text-rose-300 fill-rose-300/30 shrink-0" />
                      <span>Special Dua from {latestParentBlessing.senderName}!</span>
                    </span>
                    <span className="text-xs font-extrabold text-[#FDE68A] tabular-nums">
                      +{latestParentBlessing.bonusStars} ★
                    </span>
                  </div>
                  <p className="text-sm font-extrabold text-white leading-snug">
                    {latestParentBlessing.title}
                  </p>
                  <p className="text-xs text-emerald-100/95 leading-relaxed">
                    {latestParentBlessing.message}
                  </p>
                  <div className="rounded-2xl bg-white/10 border border-white/15 p-3 text-right space-y-1">
                    <p dir="rtl" className="font-arabic text-xl font-bold text-[#FEF3C7]">
                      {latestParentBlessing.duaArabic}
                    </p>
                    <p dir="ltr" className="text-xs text-emerald-100/90 text-left">
                      {latestParentBlessing.duaMeaning}
                    </p>
                  </div>
                  {!latestParentBlessing.seenAtIso && (
                    <button
                      type="button"
                      onClick={() => {
                        markParentBlessingSeen(latestParentBlessing.id);
                        setLatestParentBlessing(getLatestParentBlessingForChild(activeChild.id));
                        completeKidsQuestStep('family', `Parent Dua: ${latestParentBlessing.title}`);
                        void triggerAdventureMilestoneHaptic();
                        if (!isAudioMuted) playGentleCelebrationChime('star');
                        showKidsToast(`Ameen! Accepted ${latestParentBlessing.senderName}'s Dua!`);
                      }}
                      className="w-full min-h-[46px] rounded-full bg-gradient-to-b from-[#FCE18A] to-[#EAB308] text-[#0F291E] text-xs font-extrabold active:scale-95 transition"
                    >
                      Ameen! Thank You {latestParentBlessing.senderName} ★
                    </button>
                  )}
                </div>
              )}

              {/* Live Adult <-> Kids Family Sync Status Banner */}
              {(parentDidPartToday || familyStreakDays > 0) && (
                <div className="rounded-2xl bg-emerald-50 dark:bg-emerald-950/45 border border-emerald-300 dark:border-emerald-700/50 p-3 text-left flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold text-[#14532D] dark:text-emerald-200">
                      {parentDidPartToday && childDidPartToday
                        ? 'Completed Together Today!'
                        : parentDidPartToday
                          ? 'Mom/Dad finished their part!'
                          : 'Shared Family Barakah Challenge'}
                    </p>
                    <p className="text-xs text-[var(--text-secondary)]">
                      {parentDidPartToday && !childDidPartToday
                        ? 'Tap "I Did It!" below to grow your Family Streak!'
                        : familyStreakDays > 0
                          ? `Family Barakah Streak: ${familyStreakDays} day${familyStreakDays > 1 ? 's' : ''} together`
                          : sharedDailyChallenge.title}
                    </p>
                  </div>
                  {familyStreakDays > 0 && (
                    <span className="shrink-0 px-2.5 py-1 rounded-full bg-[#14532D] text-amber-300 text-xs font-extrabold tabular-nums">
                      {familyStreakDays}d
                    </span>
                  )}
                </div>
              )}

              <div className="space-y-1">
                {selectedFamilyIdx === 0 && (
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[#14532D] dark:text-amber-300">
                    Today&apos;s Shared Family Sunnah
                  </p>
                )}
                <h2 className="text-lg font-extrabold text-[var(--text-primary)] leading-snug max-w-[290px] mx-auto">
                  {activeFamilyPrompt}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => {
                  const barakahRes = markChildFamilyBarakahDone(activeChild.id, todayBarakahKey);
                  submitKidsGoodDeed(
                    `Family Challenge: ${activeFamilyPrompt}`,
                    'Completed with family'
                  );
                  completeKidsQuestStep('family', 'Family Challenge');
                  showKidsToast(
                    barakahRes.newlyCompletedTogether
                      ? 'MashaAllah! You and your parent completed Today’s Family Barakah together!'
                      : 'MashaAllah! Family Challenge recorded!'
                  );
                  setKidsRoute('mission_complete');
                }}
                className="w-full min-h-[48px] py-3.5 rounded-full bg-gradient-to-r from-[#16A34A] to-[#15803D] text-white font-extrabold text-sm shadow-md active:scale-[0.98] transition"
              >
                I Did It!
              </button>

              <div className="rounded-2xl bg-[#FEF3C7] dark:bg-amber-950/40 border border-amber-300 dark:border-amber-700/40 p-3.5 text-xs text-amber-950 dark:text-amber-200 font-bold flex items-center gap-2 text-left">
                <Trophy className="w-4 h-4 text-amber-600 dark:text-amber-300 shrink-0" />
                <span>
                  <strong>Sunnah Tip:</strong> {sharedDailyChallenge.sunnahTip}
                </span>
              </div>
            </div>
          </div>
        );
      }

      case 'mission_complete':
        return (
          <div className="pb-24 bg-[var(--bg-app)] text-[var(--text-primary)] min-h-full">
            {/* Screen 12: Mission Complete with 3 Stars & 3D Ayaan + Ayla matching Reference */}
            <div className="relative overflow-hidden rounded-b-[32px] bg-[#0F3826] text-white shadow-lg">
              <MobileStatusBar light />
              <div className="flex items-center justify-between px-4 pt-1 pb-2 relative z-10">
                <ScreenBackButton variant="light" label="Back" />
                <h1 className="text-base font-extrabold">Mission Complete</h1>
                <div className="w-11 h-11" />
              </div>
              <div className="h-56 w-full relative">
                <img
                  src="/assets/illustrations/kids_mission_complete.webp"
                  alt="Mission Complete"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-app)] via-transparent to-transparent" />
              </div>
            </div>

            <div className="px-5 pt-2 text-center space-y-4">
              {/* Interactive Celebrating Trio: Ayaan, Ayla & Mizo */}
              <div className="flex items-center justify-center gap-3 -mt-8 relative z-20">
                <CharacterAvatar character="Ayaan" size="md" mood="celebrating" />
                <CharacterAvatar character="Mizo" size="lg" mood="celebrating" />
                <CharacterAvatar character="Ayla" size="md" mood="celebrating" />
              </div>

              <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: 'spring', stiffness: 320, damping: 20 }}
              >
                <h1 className="text-2xl font-extrabold text-[#14532D] dark:text-emerald-300">MashaAllah!</h1>
                <h2 className="text-xl font-extrabold text-[var(--text-primary)]">Mission Complete!</h2>
                <p className="text-xs text-[var(--text-secondary)] mt-1">
                  You completed {completedStepsCount} of 5 learning activities today ({activeChild.stars} ★ total).
                </p>
              </motion.div>

              <div className="inline-flex items-center gap-3 rounded-2xl bg-[var(--bg-surface)] border border-amber-200 dark:border-amber-700/40 px-5 py-3 shadow-2xs">
                <Trophy className="w-7 h-7 text-amber-500" />
                <div className="text-left">
                  <p className="text-base font-extrabold text-[var(--text-primary)] tabular-nums">
                    {activeChild.activeMinutesToday} min
                  </p>
                  <p className="text-xs text-[var(--text-secondary)]">active learning</p>
                </div>
              </div>

              <div className="space-y-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setKidsRoute('kids_progress')}
                  className="w-full min-h-[48px] py-3.5 rounded-full bg-gradient-to-r from-[#16A34A] to-[#15803D] text-white font-extrabold text-sm shadow-md active:scale-[0.98] transition"
                >
                  See What I Learned →
                </button>
                <button
                  type="button"
                  onClick={() =>
                    triggerQuestShower({
                      intensity: 'grand',
                      overlayOnly: true,
                      chime: 'lesson_complete',
                      force: true,
                    })
                  }
                  className="w-full min-h-[48px] py-3 rounded-full bg-amber-100 dark:bg-amber-900/40 border border-amber-300 dark:border-amber-600/50 text-amber-900 dark:text-amber-200 font-extrabold text-xs inline-flex items-center justify-center gap-1.5 active:scale-[0.98] transition"
                >
                  <Sparkles className="w-4 h-4 text-amber-600 dark:text-amber-300" />
                  <span>Shower Stars Again</span>
                </button>
                <button
                  type="button"
                  onClick={() => setKidsRoute('kids_home')}
                  className="w-full min-h-[48px] py-3 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-primary)] font-extrabold text-xs active:scale-[0.98] transition"
                >
                  Keep Exploring
                </button>
              </div>
            </div>
          </div>
        );

      case 'kids_progress': {
        const periodStats = aggregateKidsProgressByPeriod({
          child: activeChild,
          learningEvents,
          period: progressRange,
        });
        const confirmedDeedsCount = periodStats.confirmedDeedsCount;

        return (
          <div className="pb-28 bg-[var(--bg-app)] text-[var(--text-primary)] min-h-full overflow-x-clip">
            {/* Screen 13: My Progress (Kids) — Unified Emerald-Gold Storybook Header */}
            <div className="relative overflow-hidden bg-gradient-to-b from-[#0E3F24] via-[#14532D] to-[#1A6539] text-white rounded-b-[28px] border-b border-[#DFB958]/45 pb-4 shadow-md mb-4">
              <img
                src="/assets/illustrations/adult_mosque_banner.webp"
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none select-none"
              />
              <div className="relative z-10">
                <MobileStatusBar light />
                <div className="flex items-center justify-between gap-2 px-4 pt-1">
                  <ScreenBackButton variant="light" label="Back" />
                  <div className="flex items-center gap-2 min-w-0">
                    <div className="w-9 h-9 rounded-2xl bg-[#FFFDF6] p-1 shadow-xs shrink-0 flex items-center justify-center">
                      <Trophy className="w-5 h-5 text-amber-500" />
                    </div>
                    <div className="min-w-0">
                      <h1 className="text-[15px] font-black text-white truncate leading-tight">
                        My Progress
                      </h1>
                      <p className="text-[11px] font-extrabold text-[#FDE68A] tabular-nums">
                        {activeChild.name} · {activeChild.stars} ★ · {activeChild.streakDays}d Streak
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      void triggerSelectionHaptic();
                      setKidsRoute('needs_practice');
                    }}
                    className="w-11 h-11 rounded-full bg-black/25 border border-[#FDE68A]/50 text-[#FDE68A] flex items-center justify-center shrink-0 active:scale-95 transition"
                    title="Needs Practice"
                    aria-label="Open Needs Practice"
                  >
                    <RefreshCw className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            <div className="px-4 space-y-4">
              <div className="grid grid-cols-3 gap-1 bg-[var(--bg-subtle)] p-1 rounded-full">
                {(['Week', 'Month', 'All Time'] as const).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setProgressRange(r)}
                    className={`py-1.5 rounded-full text-xs font-extrabold transition ${
                      progressRange === r
                        ? 'bg-[#16A34A] text-white shadow-2xs'
                        : 'text-[var(--text-secondary)]'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>

              {/* 3 Circular Pillar Medallions matching Screen 13 */}
              <div className="grid grid-cols-3 gap-2.5 text-center pt-1">
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-b from-sky-200 to-sky-400 border-2 border-amber-300 shadow-sm flex items-center justify-center text-sky-950">
                    <BookOpen className="w-7 h-7" />
                  </div>
                  <p className="text-xs font-extrabold text-[var(--text-primary)] mt-1.5">Quran</p>
                  <p className="text-[11px] text-[var(--text-secondary)] tabular-nums">
                    {periodStats.quranCount} lessons
                  </p>
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-b from-amber-200 to-amber-400 border-2 border-amber-300 shadow-sm flex items-center justify-center text-amber-950">
                    <Sparkles className="w-7 h-7" />
                  </div>
                  <p className="text-xs font-extrabold text-[var(--text-primary)] mt-1.5">Duas</p>
                  <p className="text-[11px] text-[var(--text-secondary)] tabular-nums">
                    {periodStats.duasCount} practiced
                  </p>
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-b from-emerald-200 to-emerald-400 border-2 border-amber-300 shadow-sm flex items-center justify-center text-emerald-950">
                    <Award className="w-7 h-7" />
                  </div>
                  <p className="text-xs font-extrabold text-[var(--text-primary)] mt-1.5">Salah</p>
                  <p className="text-[11px] text-[var(--text-secondary)] tabular-nums">
                    {periodStats.salahCount} lessons
                  </p>
                </div>
              </div>

              {/* Safe Kids Tarbiyah Extras (Ask Mizo & Hero Stories) */}
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    void triggerSelectionHaptic();
                    setAskIslamModalOpen(true);
                  }}
                  className="min-h-[60px] rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] px-3.5 py-2.5 text-left flex items-center gap-2.5 shadow-2xs active:scale-[0.98] transition"
                >
                  <div className="w-9 h-9 rounded-xl bg-emerald-100 dark:bg-emerald-900/50 text-[#14532D] dark:text-emerald-200 flex items-center justify-center shrink-0">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold text-[var(--text-primary)] truncate">
                      Ask About Islam
                    </p>
                    <p className="text-[11px] text-[var(--text-secondary)] truncate">Safe Q&A</p>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    void triggerSelectionHaptic();
                    setHeroStoryModalOpen(true);
                  }}
                  className="min-h-[60px] rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] px-3.5 py-2.5 text-left flex items-center gap-2.5 shadow-2xs active:scale-[0.98] transition"
                >
                  <div className="w-9 h-9 rounded-xl bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-300 flex items-center justify-center shrink-0">
                    <Moon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold text-[var(--text-primary)] truncate">
                      Hero Stories
                    </p>
                    <p className="text-[11px] text-[var(--text-secondary)] truncate">
                      Starring {activeChild.name}
                    </p>
                  </div>
                </button>
              </div>

              {/* Good Deeds & Sync Status Summary */}
              <div className="rounded-2xl bg-[var(--bg-surface)] p-3.5 border border-[var(--border-subtle)] flex items-center justify-between">
                <div>
                  <p className="text-xs font-extrabold text-[var(--text-primary)]">
                    Good Deeds Confirmed by Parent: {confirmedDeedsCount}/{activeChild.goodDeeds.length}
                  </p>
                  <p className="text-[11px] text-[var(--text-secondary)]">
                    Streak: {activeChild.streakDays} days · Total Stars: {activeChild.stars} ★ · {periodStats.activeDaysInPeriod} active day(s) in {progressRange}
                  </p>
                </div>
                <SyncStatusBadge />
              </div>

              <div className="space-y-2 pt-1">
                <h3 className="text-xs font-extrabold text-[var(--text-primary)]">Recent Activity</h3>
                <div className="bg-[var(--bg-surface)] rounded-3xl border border-[var(--border-subtle)] divide-y divide-[var(--divider)] shadow-2xs overflow-hidden">
                  {activeChild.recentActivities.map((act, idx) => (
                    <div key={act.id} className="p-3 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <CharacterAvatar
                          character={
                            idx % 3 === 0 ? 'Ayaan' : idx % 3 === 1 ? 'Ayla' : 'Mizo'
                          }
                          size="sm"
                        />
                        <div>
                          <p className="text-xs font-extrabold text-[var(--text-primary)]">{act.title}</p>
                          <p className="text-[11px] text-[var(--text-muted)] capitalize">{act.pillar}</p>
                        </div>
                      </div>
                      <span className="text-[11px] text-[var(--text-muted)] font-bold">{act.timestamp}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      }

      case 'needs_practice': {
        const unresolved = activeChild.needsPractice.filter((np) => !np.resolved);
        const firstItem = unresolved[0];

        return (
          <div className="pb-28 bg-[var(--bg-app)] text-[var(--text-primary)] min-h-full overflow-x-clip">
            {/* Screen 14: Let's Practice! — Unified Emerald-Gold Storybook Header */}
            <div className="relative overflow-hidden bg-gradient-to-b from-[#0E3F24] via-[#14532D] to-[#1A6539] text-white rounded-b-[28px] border-b border-[#DFB958]/45 pb-4 shadow-md mb-3">
              <img
                src="/assets/illustrations/adult_mosque_banner.webp"
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none select-none"
              />
              <div className="relative z-10">
                <MobileStatusBar light />
                <div className="flex items-center justify-between gap-2 px-4 pt-1">
                  <ScreenBackButton variant="light" label="Back" />
                  <div className="flex items-center gap-2 min-w-0">
                    <div className="w-9 h-9 rounded-2xl bg-[#FFFDF6] p-1 shadow-xs shrink-0 flex items-center justify-center">
                      <Sparkles className="w-5 h-5 text-amber-500" />
                    </div>
                    <div className="min-w-0">
                      <h1 className="text-[15px] font-black text-white truncate leading-tight">
                        {t('lets_practice')}
                      </h1>
                      <p className="text-[11px] font-extrabold text-[#FDE68A]">
                        Gentle Review with Ayla
                      </p>
                    </div>
                  </div>
                  <span className="min-w-[44px] h-10 px-2.5 rounded-full bg-black/25 border border-[#FDE68A]/50 text-[#FDE68A] text-xs font-extrabold tabular-nums flex items-center justify-center shrink-0">
                    {unresolved.length}
                  </span>
                </div>
              </div>
            </div>

            <div className="px-4 pt-2 text-center space-y-4">
              <motion.div
                onClick={() =>
                  triggerAyaanInteraction(
                    'Every time we practice a tricky verse, Allah gives us double reward!'
                  )
                }
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="relative rounded-3xl overflow-hidden border border-pink-200/80 dark:border-pink-800/45 shadow-sm h-52 cursor-pointer"
                title="Tap Ayla for encouragement!"
              >
                <img
                  src="/assets/illustrations/kids_needs_practice_ayla.webp"
                  alt="Ayla Let's Practice"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-2.5 right-2.5 flex items-center gap-1.5 bg-[var(--bg-surface)]/95 backdrop-blur-xs px-3 py-1 rounded-full shadow-sm border border-pink-200 dark:border-pink-800/50">
                  <CharacterAvatar character="Ayla" size="sm" mood="happy" />
                  <span className="text-[11px] font-extrabold text-rose-900 dark:text-rose-200">
                    Tap Ayla for a tip!
                  </span>
                </div>
              </motion.div>

              {firstItem ? (
                <>
                  <p className="text-sm font-extrabold text-[var(--text-primary)] max-w-[260px] mx-auto leading-relaxed">
                    You had some mistakes in <strong>{firstItem.title}</strong>. Let’s practice this one more time!
                  </p>
                  <div className="space-y-2 text-left">
                    {unresolved.map((item) => (
                      <div
                        key={item.id}
                        className="rounded-2xl bg-[var(--bg-surface)] p-3 border border-amber-200 dark:border-amber-700/40 flex items-center justify-between gap-2"
                      >
                        <div>
                          <p className="text-xs font-extrabold text-[var(--text-primary)]">{item.title}</p>
                          <p className="text-[11px] text-[var(--text-secondary)]">{item.prompt}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            resolveNeedsPracticeItem(item.id);
                            setKidsRoute(item.targetRoute);
                          }}
                          className="px-3 py-1.5 rounded-xl bg-[#16A34A] text-white text-xs font-extrabold shrink-0"
                        >
                          Practice
                        </button>
                      </div>
                    ))}
                  </div>
                  <div className="space-y-2.5 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        resolveNeedsPracticeItem(firstItem.id);
                        setKidsRoute(firstItem.targetRoute);
                      }}
                      className="w-full py-3.5 rounded-full bg-gradient-to-r from-[#16A34A] to-[#15803D] text-white font-extrabold text-sm shadow-md"
                    >
                      Practice Now
                    </button>
                    <button
                      type="button"
                      onClick={() => setKidsRoute('kids_home')}
                      className="w-full py-3 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-secondary)] font-extrabold text-xs"
                    >
                      Maybe Later
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <p className="text-sm font-extrabold text-emerald-950 dark:text-emerald-200">
                    MashaAllah! You practiced all your tricky items. Let’s review Surah Al-Ikhlas together!
                  </p>
                  <div className="space-y-2.5 pt-2">
                    <button
                      type="button"
                      onClick={() => setKidsRoute('quran_learning')}
                      className="w-full py-3.5 rounded-full bg-gradient-to-r from-[#16A34A] to-[#15803D] text-white font-extrabold text-sm shadow-md"
                    >
                      Practice Now
                    </button>
                    <button
                      type="button"
                      onClick={() => setKidsRoute('kids_home')}
                      className="w-full py-3 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-secondary)] font-extrabold text-xs"
                    >
                      Maybe Later
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        );
      }

      case 'badges': {
        const inspectedBadge =
          KIDS_BADGES_CATALOG.find((b) => b.id === selectedBadgeId) || KIDS_BADGES_CATALOG[0];
        return (
          <div className="pb-28 bg-[var(--bg-app)] text-[var(--text-primary)] min-h-full overflow-x-clip">
            {/* Screen 15: My Badges — Unified Emerald-Gold Trophy Case Header */}
            <div className="relative overflow-hidden bg-gradient-to-b from-[#0E3F24] via-[#14532D] to-[#1A6539] text-white rounded-b-[28px] border-b border-[#DFB958]/45 pb-4 shadow-md">
              <img
                src="/assets/illustrations/adult_mosque_banner.webp"
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none select-none"
              />
              <div className="relative z-10">
                <MobileStatusBar light />
                <div className="flex items-center justify-between gap-2 px-4 pt-1 pb-3">
                  <ScreenBackButton variant="light" label="Back" />
                  <div className="flex items-center gap-2 min-w-0">
                    <div className="w-9 h-9 rounded-2xl bg-[#FFFDF6] p-1 shadow-xs shrink-0 flex items-center justify-center">
                      <Trophy className="w-5 h-5 text-amber-500" />
                    </div>
                    <div className="min-w-0">
                      <h1 className="text-[15px] font-black text-white truncate leading-tight">
                        {t('my_badges')}
                      </h1>
                      <p className="text-[11px] font-extrabold text-[#FDE68A] tabular-nums">
                        {activeChild.earnedBadgeIds.length} of {KIDS_BADGES_CATALOG.length} Unlocked ★
                      </p>
                    </div>
                  </div>
                  <div className="min-w-[44px] h-10 px-2.5 rounded-full bg-black/25 border border-[#FDE68A]/50 text-[#FDE68A] text-xs font-extrabold tabular-nums flex items-center justify-center shrink-0">
                    {activeChild.stars} ★
                  </div>
                </div>

                <div className="mx-4 grid grid-cols-2 gap-1.5 bg-black/25 border border-[#FDE68A]/25 p-1 rounded-full">
                  {(['Badges', 'Certificates'] as const).map((tabName) => (
                    <button
                      key={tabName}
                      type="button"
                      onClick={() => {
                        void triggerSelectionHaptic();
                        setBadgeTab(tabName);
                        if (tabName === 'Certificates') setKidsRoute('certificate');
                      }}
                      className={`min-h-[38px] rounded-full text-xs font-extrabold transition ${
                        badgeTab === tabName
                          ? 'bg-gradient-to-b from-[#FDE047] to-[#F5B921] text-[#0F3D23] shadow-2xs'
                          : 'text-emerald-100/85 hover:text-white'
                      }`}
                    >
                      {tabName}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="px-4 pt-5 space-y-4">
              <div className="grid grid-cols-3 gap-2.5">
                {KIDS_BADGES_CATALOG.map((badge) => {
                  const earned = activeChild.earnedBadgeIds.includes(badge.id);
                  return (
                    <Kids3DMetallicBadge
                      key={badge.id}
                      badgeId={badge.id}
                      title={badge.title}
                      earned={earned}
                      selected={selectedBadgeId === badge.id}
                      onClick={() => setSelectedBadgeId(badge.id)}
                    />
                  );
                })}
              </div>

              {inspectedBadge && (
                <div className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-3.5 flex items-center justify-between gap-3 shadow-2xs">
                  <div className="flex items-center gap-2.5">
                    <CharacterAvatar character="Mizo" size="sm" />
                    <div>
                      <p className="text-xs font-extrabold text-[var(--text-primary)]">
                        {inspectedBadge.title}
                      </p>
                      <p className="text-[11px] text-[var(--text-secondary)]">{inspectedBadge.subtitle}</p>
                    </div>
                  </div>
                  <span className="text-[11px] font-extrabold px-2.5 py-1 rounded-full bg-amber-100 dark:bg-amber-950/50 text-amber-900 dark:text-amber-300 shrink-0">
                    {activeChild.earnedBadgeIds.includes(inspectedBadge.id)
                      ? 'Unlocked ★'
                      : 'Keep Learning'}
                  </span>
                </div>
              )}

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setKidsRoute('certificate')}
                  className="py-3.5 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 text-emerald-950 font-extrabold text-xs shadow-md flex items-center justify-center gap-1.5"
                >
                  <Award className="w-4 h-4" />
                  <span>My Certificate</span>
                </button>
                <button
                  type="button"
                  onClick={() => setMode('parent')}
                  className="py-3.5 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[#14532D] dark:text-emerald-300 font-extrabold text-xs shadow-2xs flex items-center justify-center gap-1.5"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>Parent Hub</span>
                </button>
              </div>
            </div>
          </div>
        );
      }

      case 'certificate': {
        const achievementsList = getChildCertificateAchievements(activeChild.completedSurahs);
        const activeCertTitle =
          achievementsList[certAchievementIdx % achievementsList.length] || 'Surah Al-Ikhlas';

        return (
          <div className="pb-24 bg-[#0F3826] min-h-full text-white">
            {/* Screen 16: Certificate (Share / Print) matching Reference */}
            <MobileStatusBar light />
            <div className="flex items-center justify-between px-4 pt-1 pb-3">
              <ScreenBackButton variant="light" label="Back" />
              <h1 className="text-base font-extrabold">Certificate</h1>
              <button
                type="button"
                onClick={() => setCertAchievementIdx((i) => i + 1)}
                className="px-3.5 py-2 min-h-[40px] rounded-full border border-white/40 text-xs font-bold"
              >
                Switch
              </button>
            </div>

            <div className="px-4 pt-1 space-y-4">
              {/* Ornate Golden Certificate Frame matching Screen 16 */}
              <div className="rounded-3xl bg-[#FFFDF7] border-[5px] border-[#D4AF37] p-5 text-center text-slate-900 shadow-2xl space-y-2.5 relative overflow-hidden">
                <div className="inline-block text-sm font-extrabold text-[#14532D] tracking-wider">
                  iLMiZO <span className="text-amber-500">KIDS</span>
                </div>
                <h2 className="text-base font-extrabold text-slate-900">
                  Certificate of Achievement
                </h2>
                <p className="text-xs text-slate-500">This is to celebrate that</p>
                <p className="text-2xl font-extrabold text-[#14532D]">{activeChild.name}</p>
                <p className="text-xs text-slate-500">has completed</p>
                <p className="text-lg font-extrabold text-slate-900">{activeCertTitle}</p>
                <p className="text-[11px] text-slate-600 max-w-[230px] mx-auto leading-relaxed">
                  With effort, sincerity and love for Allah. May Allah accept and increase you in knowledge and Iman.
                </p>
                <div className="flex items-end justify-between pt-3">
                  <CharacterAvatar character={activeChild.avatar} size="lg" />
                  <div className="text-right">
                    <p className="text-[11px] font-bold text-slate-600">
                      Date: {new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </p>
                    <p className="text-[11px] text-amber-700 font-bold inline-flex items-center gap-1 justify-end">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                      <span>Verified Ilmizo Seal ({activeChild.stars} ★)</span>
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    if (navigator.share) {
                      navigator
                        .share({
                          title: `${activeChild.name}'s Ilmizo Certificate`,
                          text: `MashaAllah! ${activeChild.name} completed ${activeCertTitle} on Ilmizo Kids!`,
                        })
                        .catch(() => {});
                    } else {
                      showKidsToast(`Copied ${activeChild.name}'s certificate summary!`);
                    }
                  }}
                  className="py-2.5 rounded-full bg-[var(--bg-surface)] text-[var(--text-primary)] border border-white/15 font-extrabold text-xs flex items-center justify-center gap-1.5 shadow-xs"
                >
                  <Share2 className="w-3.5 h-3.5 text-[#14532D] dark:text-emerald-300" />
                  <span>Share</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleDownloadCertificateSvg(activeCertTitle)}
                  className="py-2.5 rounded-full bg-[var(--bg-surface)] text-[var(--text-primary)] border border-white/15 font-extrabold text-xs flex items-center justify-center gap-1.5 shadow-xs"
                >
                  <Download className="w-3.5 h-3.5 text-[#14532D] dark:text-emerald-300" />
                  <span>Download</span>
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="py-2.5 rounded-full bg-[var(--bg-surface)] text-[var(--text-primary)] border border-white/15 font-extrabold text-xs flex items-center justify-center gap-1.5 shadow-xs"
                >
                  <Printer className="w-3.5 h-3.5 text-[#14532D] dark:text-emerald-300" />
                  <span>Print</span>
                </button>
              </div>
            </div>
          </div>
        );
      }

      case 'arabic_learn': {
        return (
          <ArabicWordAdventureView
            child={activeChild}
            language={language}
            isAudioMuted={isAudioMuted}
            initialSubScreen={arabicInitialSubScreen}
            onBackToKidsHome={() => {
              setArabicInitialSubScreen('home');
              setKidsRoute('kids_home');
            }}
            onAwardStars={({ stars, activityTitle, wordId, celebrate }) => {
              if (stars > 0) {
                updateChildProfile(activeChild.id, {
                  stars: activeChild.stars + stars,
                  pillarProgress: {
                    ...activeChild.pillarProgress,
                    quranLessons: activeChild.pillarProgress.quranLessons + 1,
                  },
                });
                logLearningEvent(
                  'vocab_mastered',
                  wordId ? `arabic_adv_${wordId}` : `arabic_adv_${Date.now()}`,
                  activityTitle,
                  'kids',
                  activeChild.id,
                  stars
                );
                if (celebrate) {
                  triggerQuestShower({
                    intensity: stars >= 5 ? 'grand' : 'step',
                    overlayOnly: stars < 5,
                    title: 'Mashallah!',
                    subtitle: activityTitle,
                    starsEarned: stars,
                  });
                }
              }
            }}
            onTriggerToast={showKidsToast}
          />
        );
      }

      case 'names99_kids': {
        return (
          <KidsNames99Screen
            child={activeChild}
            language={language}
            onBack={() => setKidsRoute('kids_home')}
            onPlayArabic={(arabicText) => {
              if (isAudioMuted) {
                showKidsToast('Audio is muted. Tap the speaker icon to unmute.');
                return;
              }
              void audioManager.playAudioUrl({
                id: `kids_asma_${Date.now()}`,
                fallbackText: arabicText,
                fallbackLang: 'ar-SA',
                rate: user.playbackRate || 0.92,
                onError: (msg) => showKidsToast(msg),
              });
            }}
            onAwardStars={(stars, reason) => {
              if (stars > 0) {
                updateChildProfile(activeChild.id, {
                  stars: activeChild.stars + stars,
                  pillarProgress: {
                    ...activeChild.pillarProgress,
                    quranLessons: activeChild.pillarProgress.quranLessons + 1,
                  },
                });
                logLearningEvent(
                  'vocab_mastered',
                  `kids_asma_${Date.now()}`,
                  reason,
                  'kids',
                  activeChild.id,
                  stars
                );
                triggerQuestShower({
                  intensity: stars >= 5 ? 'grand' : 'step',
                  overlayOnly: stars < 5,
                  title: 'MashaAllah!',
                  subtitle: reason,
                  starsEarned: stars,
                });
              }
            }}
            onToast={showKidsToast}
          />
        );
      }

      default:
        return null;
    }
  };

  if (isKidsScreenTimeLocked) {
    const effectiveLimitMinutes =
      Math.max(1, activeChild.dailyGoalMinutes || 10) +
      Math.max(0, activeChild.extraMinutesGrantedToday || 0);
    const usedSeconds =
      typeof activeChild.activeSecondsToday === 'number'
        ? activeChild.activeSecondsToday
        : Math.round((activeChild.activeMinutesToday || 0) * 60);
    const usedMins = Math.floor(usedSeconds / 60);
    const resetHour = user.kidsDailyResetHour ?? 0;
    const resetTimeLabel =
      resetHour === 0
        ? '12:00 AM (Midnight)'
        : resetHour < 12
        ? `${resetHour}:00 AM`
        : resetHour === 12
        ? '12:00 PM (Noon)'
        : `${resetHour - 12}:00 PM`;

    const handleLockPinDigit = (digit: string) => {
      setLockErrorMsg(null);
      if (lockPinDigits.length >= 4) return;
      const nextPin = lockPinDigits + digit;
      setLockPinDigits(nextPin);
      if (nextPin.length === 4) {
        void unlockKidsScreenTimeAsync(nextPin, lockUnlockAction).then((res) => {
          if (res.ok) {
            setLockPinDigits('');
            setLockErrorMsg(null);
            showKidsToast(
              lockUnlockAction === 'grant_10m'
                ? 'Parent unlocked +10 extra minutes!'
                : lockUnlockAction === 'grant_15m'
                ? 'Parent unlocked +15 extra minutes!'
                : 'Parent unlocked Kids World for today!'
            );
          } else {
            setLockErrorMsg(res.error || 'Incorrect Parent PIN.');
            window.setTimeout(() => setLockPinDigits(''), 320);
          }
        });
      }
    };

    const handleLockRecoveryReset = () => {
      setLockRecoveryMsg(null);
      void resetParentPinWithRecoveryCodeAsync(lockRecoveryCodeInput, lockRecoveryNewPin).then(
        (res) => {
          if (!res.ok) {
            setLockRecoveryMsg({
              ok: false,
              text: res.error || 'Recovery verification failed.',
            });
            return;
          }
          setLockRecoveryMsg({
            ok: true,
            text: 'Parent PIN reset! Enter your new 4-digit PIN above to unlock.',
          });
          setLockRecoveryCodeInput('');
          setLockRecoveryNewPin('');
          setShowLockRecovery(false);
        }
      );
    };

    const handleRedeemVoucher = () => {
      setLockVoucherMsg(null);
      void redeemParentTimeVoucherAsync(lockVoucherInput).then((res) => {
        if (!res.ok) {
          setLockVoucherMsg({
            ok: false,
            text: res.error || 'Could not redeem time voucher.',
          });
          return;
        }
        setLockVoucherInput('');
        setShowLockVoucher(false);
        showKidsToast(
          res.action === 'grant_10m'
            ? 'Time Voucher redeemed: +10 extra minutes!'
            : res.action === 'grant_15m'
            ? 'Time Voucher redeemed: +15 extra minutes!'
            : 'Time Voucher redeemed: Unlocked for today!'
        );
      });
    };

    return (
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="kids-screen-time-lock-title"
        className="min-h-dvh flex-1 flex flex-col justify-between bg-[#0F3826] text-white p-5 select-none"
      >
        <MobileStatusBar light />

        <div className="space-y-4 my-auto py-2">
          <div className="text-center space-y-2">
            <div className="w-16 h-16 rounded-3xl bg-amber-400/20 border-2 border-amber-300/60 flex items-center justify-center mx-auto shadow-lg">
              <Lock className="w-8 h-8 text-amber-300" />
            </div>
            <span className="inline-block px-3 py-1 rounded-full bg-amber-400/20 border border-amber-300/40 text-[11px] font-extrabold text-amber-200 uppercase tracking-wider">
              Parent Screen-Time Lock Active
            </span>
            <h1 id="kids-screen-time-lock-title" className="text-xl font-extrabold text-white">
              Great Job Today, {activeChild.name}!
            </h1>
            <p className="text-xs text-emerald-100/90 leading-relaxed max-w-xs mx-auto">
              You have reached today’s Kids World learning time limit ({usedMins}m / {effectiveLimitMinutes}m used). Time to rest your eyes, play offline, or ask a parent to unlock more time.
            </p>
            <p className="text-[11px] text-amber-200/90 font-semibold">
              Automatically resets daily at {resetTimeLabel}
            </p>
          </div>

          {/* Unlock Duration Selector */}
          <div className="rounded-2xl bg-white/10 border border-white/15 p-3 space-y-2">
            <p className="text-[11px] font-bold text-emerald-100 text-center">
              Parent: Choose action & enter 4-digit Parent PIN
            </p>
            <div className="grid grid-cols-3 gap-1.5">
              {[
                { id: 'grant_10m' as const, label: '+10 Mins' },
                { id: 'grant_15m' as const, label: '+15 Mins' },
                { id: 'unlock_today' as const, label: 'Unlock Today' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    setLockUnlockAction(opt.id);
                    setLockErrorMsg(null);
                  }}
                  className={`py-2 px-2 rounded-xl text-xs font-extrabold transition ${
                    lockUnlockAction === opt.id
                      ? 'bg-amber-400 text-slate-950 shadow-xs'
                      : 'bg-white/10 text-white hover:bg-white/15'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {/* 4-Dot PIN Indicator */}
            <div className="flex justify-center gap-3 py-2">
              {[0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  className={`w-4 h-4 rounded-full border-2 transition ${
                    lockPinDigits.length > i
                      ? 'bg-amber-300 border-amber-300 scale-110'
                      : 'border-white/50 bg-transparent'
                  }`}
                />
              ))}
            </div>

            {lockErrorMsg && (
              <p className="text-xs font-bold text-rose-300 text-center bg-rose-950/50 border border-rose-400/30 rounded-xl py-1.5 px-2">
                {lockErrorMsg}
              </p>
            )}

            {/* Numeric Keypad */}
            <div className="grid grid-cols-3 gap-2 pt-1 max-w-[250px] mx-auto">
              {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((digit) => (
                <button
                  key={digit}
                  type="button"
                  onClick={() => handleLockPinDigit(digit)}
                  className="h-11 rounded-2xl bg-white/15 hover:bg-white/25 active:scale-95 text-base font-extrabold text-white transition"
                >
                  {digit}
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  setLockPinDigits('');
                  setLockErrorMsg(null);
                }}
                className="h-11 rounded-2xl bg-white/10 hover:bg-white/20 text-[11px] font-bold text-emerald-100"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={() => handleLockPinDigit('0')}
                className="h-11 rounded-2xl bg-white/15 hover:bg-white/25 active:scale-95 text-base font-extrabold text-white transition"
              >
                0
              </button>
              <button
                type="button"
                onClick={() => setLockPinDigits((p) => p.slice(0, -1))}
                className="h-11 rounded-2xl bg-white/10 hover:bg-white/20 text-[11px] font-bold text-emerald-100"
              >
                ⌫
              </button>
            </div>
          </div>

          {/* Recovery Code Reset Toggle */}
          <div className="text-center">
            <button
              type="button"
              onClick={() => {
                setShowLockRecovery((v) => !v);
                setLockRecoveryMsg(null);
              }}
              className="text-xs font-bold text-amber-200 underline underline-offset-2"
            >
              {showLockRecovery ? 'Hide Recovery Code Reset' : 'Forgot Parent PIN? Use Recovery Code'}
            </button>
          </div>

          {lockRecoveryMsg && (
            <div
              className={`rounded-xl p-2.5 text-xs font-bold text-center ${
                lockRecoveryMsg.ok
                  ? 'bg-emerald-900/70 border border-emerald-400/40 text-emerald-100'
                  : 'bg-rose-950/70 border border-rose-400/40 text-rose-200'
              }`}
            >
              {lockRecoveryMsg.text}
            </div>
          )}

          {showLockRecovery && (
            <div className="rounded-2xl bg-white/10 border border-white/20 p-3.5 space-y-2.5 text-left">
              <p className="text-xs font-extrabold text-amber-200">
                Reset Parent PIN with Saved Recovery Code
              </p>
              <p className="text-[11px] text-emerald-100/90 leading-relaxed">
                Enter the recovery code (e.g. <span className="font-mono">ILMZ-XXXX-XXXX</span>) saved when configuring your Parent PIN. Without either the PIN or recovery code, a local browser storage reset is required.
              </p>
              <input
                type="text"
                value={lockRecoveryCodeInput}
                onChange={(e) => setLockRecoveryCodeInput(e.target.value.toUpperCase())}
                placeholder="ILMZ-XXXX-XXXX"
                className="w-full px-3 py-2 rounded-xl bg-slate-900/60 border border-white/25 text-xs font-mono text-white placeholder:text-slate-400"
              />
              <input
                type="password"
                inputMode="numeric"
                maxLength={4}
                value={lockRecoveryNewPin}
                onChange={(e) => setLockRecoveryNewPin(e.target.value.replace(/\D/g, '').slice(0, 4))}
                placeholder="New 4-digit PIN"
                className="w-full px-3 py-2 rounded-xl bg-slate-900/60 border border-white/25 text-xs font-mono text-white placeholder:text-slate-400"
              />
              <button
                type="button"
                onClick={handleLockRecoveryReset}
                className="w-full py-2.5 rounded-xl bg-amber-400 text-slate-950 font-extrabold text-xs"
              >
                Verify Recovery Code & Reset PIN
              </button>
            </div>
          )}

          {/* Single-Use Offline Parent Time Voucher Redemption */}
          <div className="text-center pt-1">
            <button
              type="button"
              onClick={() => {
                setShowLockVoucher((v) => !v);
                setLockVoucherMsg(null);
              }}
              className="text-xs font-bold text-emerald-200 underline underline-offset-2"
            >
              {showLockVoucher ? 'Hide Parent Time Voucher' : 'Have a Parent Time Voucher Code?'}
            </button>
          </div>

          {lockVoucherMsg && (
            <div
              className={`rounded-xl p-2.5 text-xs font-bold text-center ${
                lockVoucherMsg.ok
                  ? 'bg-emerald-900/70 border border-emerald-400/40 text-emerald-100'
                  : 'bg-rose-950/70 border border-rose-400/40 text-rose-200'
              }`}
            >
              {lockVoucherMsg.text}
            </div>
          )}

          {showLockVoucher && (
            <div className="rounded-2xl bg-white/10 border border-white/20 p-3.5 space-y-2.5 text-left">
              <p className="text-xs font-extrabold text-emerald-200">
                Redeem Single-Use Parent Time Voucher
              </p>
              <p className="text-[11px] text-emerald-100/90 leading-relaxed">
                Enter the one-time code issued from Parent Hub (e.g.{' '}
                <span className="font-mono">ILMZ-10M-XXXXXX-YYYYYYYY</span>) to grant extra time for {activeChild.name}.
              </p>
              <input
                type="text"
                value={lockVoucherInput}
                onChange={(e) => setLockVoucherInput(e.target.value.toUpperCase())}
                placeholder="ILMZ-10M-XXXXXX-YYYYYYYY"
                className="w-full px-3 py-2 rounded-xl bg-slate-900/60 border border-white/25 text-xs font-mono text-white placeholder:text-slate-400"
              />
              <button
                type="button"
                onClick={handleRedeemVoucher}
                disabled={!lockVoucherInput.trim()}
                className="w-full py-2.5 rounded-xl bg-emerald-400 disabled:opacity-40 text-slate-950 font-extrabold text-xs"
              >
                Verify & Redeem Time Voucher
              </button>
            </div>
          )}
        </div>

        {/* Exit to Adult Mode + Honest Browser Disclosure */}
        <div className="space-y-2.5 pt-2">
          <button
            type="button"
            onClick={() => setMode('adult')}
            className="w-full py-3 rounded-2xl bg-[var(--bg-surface)] text-[#14532D] dark:text-emerald-300 border border-white/15 font-extrabold text-xs shadow-md flex items-center justify-center gap-2"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Exit Kids World to Adult Mode</span>
          </button>
          <p className="text-xs text-emerald-200/80 text-center leading-relaxed">
            App usage controls: enforces daily time limits inside Ilmizo. For full device-level locking, pair with iOS Screen Time or Android Family Link.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      {...kidsSwipeHandlers}
      className="relative min-h-dvh flex-1 flex flex-col bg-[var(--bg-app)] text-[var(--text-primary)] touch-pan-y"
    >
      {/* Floating Kids Toast Confirmation */}
      {kidsToast && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-[#14532D] text-amber-200 border border-amber-300 px-4 py-2 rounded-full shadow-lg text-xs font-extrabold flex items-center gap-2 max-w-[90vw]">
          <CheckCircle2 className="w-4 h-4 text-amber-300 shrink-0" />
          <span className="truncate">{kidsToast}</span>
        </div>
      )}

      <div
        className="flex-1 will-change-transform"
        style={{
          transform: kidsSwipeFeedback.offsetX
            ? `translateX(${kidsSwipeFeedback.offsetX}px)`
            : undefined,
          transition: kidsSwipeFeedback.swiping
            ? 'none'
            : 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={kidsRoute}
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
            transition={{ duration: prefersReducedMotion ? 0.01 : 0.17, ease: 'easeOut' }}
            className="flex-1 flex flex-col"
          >
            {renderKidsScreen()}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Kids Bottom Navigation — Floating Deep-Emerald Golden-Ring Pill Dock matching Reference */}
      <nav
        aria-label="Kids World Navigation"
        className="sticky bottom-0 left-0 right-0 z-30 px-3 pt-1.5 pb-[calc(0.55rem+env(safe-area-inset-bottom))] pointer-events-none"
      >
        <div className="pointer-events-auto max-w-2xl mx-auto rounded-[28px] bg-gradient-to-b from-[#145531] via-[#0B3D22] to-[#072916] border border-[#2B7349]/55 shadow-[0_10px_28px_rgba(5,28,15,0.42)] px-2 py-1.5 grid grid-cols-5 items-center">
          {[
            {
              id: 'kids_home',
              label: t('home'),
              icon: Home,
              match: [
                'kids_home',
                'todays_quest',
                'good_deed',
                'family_challenge',
                'mission_complete',
              ],
            },
            {
              id: 'quran_learning',
              label: t('quran') || 'Quran',
              icon: BookOpen,
              match: ['quran_learning', 'recitation_practice', 'duas_learning'],
            },
            {
              id: 'salah_learning',
              label: t('salah') || 'Salah',
              icon: Moon,
              match: ['salah_learning'],
            },
            {
              id: 'stories',
              label: kidsNavUi.navLearn,
              icon: Sparkles,
              match: ['stories', 'adventure_map', 'daily_quiz', 'arabic_learn', 'names99_kids'],
            },
            {
              id: 'kids_progress',
              label: t('more') || 'More',
              icon: MoreHorizontal,
              match: ['kids_progress', 'needs_practice', 'badges', 'certificate'],
            },
          ].map((nav) => {
            const Icon = nav.icon;
            const active = nav.match.includes(kidsRoute);
            return (
              <button
                key={nav.id}
                type="button"
                onClick={() => {
                  void triggerSelectionHaptic();
                  setKidsRoute(nav.id as any);
                }}
                aria-current={active ? 'page' : undefined}
                className="flex flex-col items-center justify-center min-h-[54px] transition active:scale-95"
              >
                <div
                  className={`min-w-[58px] px-2.5 py-1.5 rounded-[20px] flex flex-col items-center justify-center transition ${
                    active
                      ? 'bg-[#19663A]/85 ring-[1.5px] ring-[#F5C542] shadow-[0_0_16px_rgba(245,197,66,0.38)] text-[#FDE68A]'
                      : 'text-emerald-50/90 hover:text-white'
                  }`}
                >
                  <Icon className="w-[19px] h-[19px]" />
                  <span className="text-[11px] font-bold mt-0.5 whitespace-nowrap leading-none">
                    {nav.label}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </nav>

      <CelebrationBurst
        visible={storyCelebration.visible}
        title={storyCelebration.title}
        subtitle={storyCelebration.subtitle}
      />

      <QuestStarsShowerCelebration
        visible={questShower.visible}
        burstId={questShower.burstId}
        intensity={questShower.intensity}
        overlayOnly={questShower.overlayOnly}
        title={questShower.title}
        subtitle={questShower.subtitle}
        starsEarned={questShower.starsEarned}
        onDismiss={() => setQuestShower((prev) => ({ ...prev, visible: false }))}
      />

      <FamilyPlusPaywallModal
        open={kidsPaywallOpen}
        onClose={() => setKidsPaywallOpen(false)}
        triggerReason={kidsPaywallReason}
        onUnlocked={(msg) => showKidsToast(msg)}
      />

      <SleepTimerSheet
        open={kidsSleepSheetOpen}
        onClose={() => setKidsSleepSheetOpen(false)}
        title="Bedtime Sleep Timer"
      />

      <GuidedTenMinQuestModal
        open={guidedQuestOpen}
        onClose={() => {
          setGuidedQuestOpen(false);
          setRewardRefreshNonce((n) => n + 1);
        }}
        child={activeChild}
        reciterName={user.reciterName || 'Mishary Rashid Alafasy'}
        onOpenStories={() => setKidsRoute('stories')}
        onCompleteStep={(stepKey, activityTitle, goodDeedTitle) => {
          completeKidsQuestStep(stepKey, activityTitle);
          if (goodDeedTitle) {
            submitKidsGoodDeed(
              goodDeedTitle,
              'Promised during today’s 10-Minute Guided Tarbiyah Quest.'
            );
          }
          setRewardRefreshNonce((n) => n + 1);
        }}
      />

      <LiveWuduSalahBuddyModal
        open={liveBuddyModal.open}
        initialMode={liveBuddyModal.mode}
        onClose={() => {
          setLiveBuddyModal((prev) => ({ ...prev, open: false }));
          setRewardRefreshNonce((n) => n + 1);
        }}
        child={activeChild}
        isAudioMuted={isAudioMuted}
        onOpenStories={() => setKidsRoute('stories')}
        onToast={showKidsToast}
        onCompleteSession={(completedMode) => {
          completeKidsQuestStep(
            'salah',
            completedMode === 'wudu'
              ? 'Wudu Buddy (8 Steps Mastered)'
              : 'Pray With Me (2-Rakaat Guided Salah)'
          );
          setRewardRefreshNonce((n) => n + 1);
        }}
      />

      <PersonalizedHeroStoryModal
        open={heroStoryModalOpen}
        onClose={() => setHeroStoryModalOpen(false)}
        child={activeChild}
        hasFamilyPlus={isFamilyPlusActive(user)}
        onRequestUpgrade={(reason) => {
          setHeroStoryModalOpen(false);
          openKidsPaywall(reason);
        }}
        onStoryFinished={(story) => {
          completeKidsQuestStep('family', `Hero Story: ${story.title}`);
        }}
      />

      <SafeKidsAskIslamModal
        open={askIslamModalOpen}
        onClose={() => setAskIslamModalOpen(false)}
        child={activeChild}
      />

      <MadrasahHifzCheckinModal
        open={madrasahHifzModalOpen}
        onClose={() => {
          setMadrasahHifzModalOpen(false);
          setMadrasahNonce((n) => n + 1);
        }}
        child={activeChild}
        reciterName={user.reciterName || 'Mishary Rashid Alafasy'}
        onSubmitted={(updated) => {
          completeKidsQuestStep('quran', `Madrasah Hifz Check-In: ${updated.surahName}`);
          setMadrasahNonce((n) => n + 1);
        }}
      />
    </div>
  );
};
