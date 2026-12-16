import React, { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Bookmark,
  BookOpen,
  Calendar,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Compass,
  Copy,
  Download,
  Eye,
  EyeOff,
  FileText,
  HardDrive,
  Heart,
  Home,
  Info,
  List,
  Loader2,
  Lock,
  MapPin,
  Maximize2,
  Mic,
  MoreHorizontal,
  Moon,
  Pause,
  Play,
  Plus,
  Repeat,
  RotateCcw,
  Search,
  Settings,
  Share2,
  Shuffle,
  SlidersHorizontal,
  Sparkles,
  Square,
  Sun,
  Trash2,
  User,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useIlmizo, useTranslation } from '../../context/IlmizoContext';
import {
  ALL_114_SURAHS,
  getSurahOfflineAvailability,
  getSurahPayload,
  resolveReciterConfig,
} from '../../data/quranData';
import { getCachedPrayerTimings, saveCachedPrayerTimings } from '../../services/localDatabase';
import { OfflineQuranSearchResult, searchOfflineQuran } from '../../services/quranOfflineManager';
import { audioDownloadManager } from '../../services/audioDownloadManager';
import { syncNativePrayerWidget } from '../../services/capacitorNativeBridge';
import {
  ASMA_UL_HUSNA,
  ISLAMIC_LESSONS,
  SALAH_STEPS,
  SEERAH_TIMELINE,
  VERIFIED_DUAS,
  WUDU_STEPS,
} from '../../data/islamicContent';
import { AsmaUlHusnaItem, AyahItem, PrayerName, PrayerStatus, SurahPayload } from '../../types/ilmizo';
import {
  ALL_30_JUZ_BOUNDARIES,
  computeSalahHistoricalSummary,
  createEmptySalahDayRecord,
  getLocalDateKeyWithOffset,
  parseHifzAyahRange,
  PRAYER_CALCULATION_METHODS,
  resolveAyahIndexByNumber,
} from '../../engines/adultLearningEngines';
import {
  CharacterAvatar,
  MobileStatusBar,
  ScreenBackButton,
  VerifiedSourceFooter,
} from '../pwa/PWAComponents';
import { audioManager, useAudioManager } from '../../services/audioManager';
import { useQuranAudioSync } from '../../hooks/useQuranAudioSync';
import {
  AdultBottomNav,
  computeNextPrayerState,
  formatRevisionReference,
} from './AdultDesignSystem';
import { AdultHomeDashboard } from './AdultHomeDashboard';
import { AdultQuranListScreen } from './AdultQuranListScreen';
import { FlagshipScreenHeader } from './FlagshipScreenHeader';
import { FullScreenQuranPlayer } from './FullScreenQuranPlayer';
import { QuranFocusModeOverlay } from './QuranFocusModeOverlay';
import { WorshipHubTabs } from './WorshipHubTabs';
import { RecitationPracticeModal } from './RecitationPracticeModal';
import { SalahHubOverview, formatPrayerTime12h } from './SalahHubOverview';
import { ADULT_ROUTE_ORDER, useSwipeNavigation } from '../../hooks/useSwipeNavigation';
import { getDeepUiCopy } from '../../services/deepUiLocalization';
import {
  InteractiveTajweedAyahView,
  NativeApkAndAzanNotificationStudio,
  QuranAdvancedAudioPlayerBar,
  QuranJournalScreen,
  SalahCompleteGuideAndExcusedPanel,
  WordByWordHifzRevealPanel,
} from './Phase7To11Widgets';
import { SpecialModulesHub, SpecialModuleId } from './SpecialModulesHub';
import { SurahMemorizationCheckCard } from './SurahMemorizationCheckCard';
import {
  playHumanDuaAudio,
  resolveDuaHumanAudio,
} from '../../services/humanDuaAndQaidaAudio';
import {
  FREE_CUSTOM_HIFZ_LIMIT,
  canAccessWordByWordHifzStudio,
  canAddCustomHifzPlan,
  canUseAiTajweedCheck,
  isAdultPlusActive,
  recordAiTajweedUsagePatch,
} from '../../services/subscriptionEngine';
import { FamilyPlusPaywallModal } from '../shared/FamilyPlusPaywallModal';
import {
  AiTajweedFeedbackResult,
  analyzeRecitationWithAiTajweed,
} from '../../services/studioAudioAndTajweedService';
import { pickSupportedAudioMimeType } from '../../services/storyVoiceRecorder';
import { QuranMushafView } from './QuranMushafView';
import { SalahKhushuExplorerCard } from './SalahKhushuExplorerCard';
import { SalahFocusModeCard } from './SalahFocusModeCard';
import { HeartRescueCard } from './HeartRescueCard';
import { NamazSurahMasteryCard } from './NamazSurahMasteryCard';
import {
  loadQuranReaderPreferences,
  QuranReaderViewMode,
  saveQuranReaderPreferences,
} from '../../services/mushafPaginationEngine';
import {
  formatAyahTextForScript,
  getArabicScriptFontClass,
  useQuranScriptStyle,
} from '../../services/quranScriptEngine';
import { triggerLightHaptic, triggerSelectionHaptic } from '../../services/hapticsService';
import { BottomSheet } from '../sheets/BottomSheet';
import { SelectSheetField } from '../sheets/SelectSheet';
import {
  InfoDisclosure,
  ScreenSkeleton,
  SkeletonList,
  ThemeModeSegmentedControl,
} from '../design-system/IlmizoPrimitives';
import { BookmarkPopButton, SalahStatusButton } from '../feedback/AdultMicroInteractions';
import { KhatamPlannerCard } from './KhatamPlannerModal';
import { OemBatteryGuardSheet } from './OemBatteryGuardSheet';
import { GuidedAdhkarPanel } from './GuidedAdhkarPanel';
import { AdhkarPeriod } from '../../services/dailyHabitsEngine';
import { AsmaCollectorCard } from '../shared/AsmaCollectorCard';
import {
  AsmaArtStyle,
  getDailyAsmaNumber,
  getEnrichedAsmaCard,
} from '../../data/asmaUlHusna3DDeck';
import { useSeniorMinimalMode } from '../../services/seniorModeService';
import type { CustomReminderAyahPayload } from './SpecialModulesHub';

const AdultCalendarScreen = lazy(() =>
  import('./AdultExtraScreens').then((m) => ({ default: m.AdultCalendarScreen }))
);
const IslamicBooksLibraryScreen = lazy(() =>
  import('./IslamicBooksLibraryScreen').then((m) => ({ default: m.IslamicBooksLibraryScreen }))
);
const AdultLessonsScreen = lazy(() =>
  import('./AdultExtraScreens').then((m) => ({ default: m.AdultLessonsScreen }))
);
const AdultMoreSettingsScreen = lazy(() =>
  import('./AdultExtraScreens').then((m) => ({ default: m.AdultMoreSettingsScreen }))
);
const AdultProfileScreen = lazy(() =>
  import('./AdultExtraScreens').then((m) => ({ default: m.AdultProfileScreen }))
);
const AdultProgressScreen = lazy(() =>
  import('./AdultExtraScreens').then((m) => ({ default: m.AdultProgressScreen }))
);
const AdultQiblaScreen = lazy(() =>
  import('./AdultExtraScreens').then((m) => ({ default: m.AdultQiblaScreen }))
);
const AdultQuizzesScreen = lazy(() =>
  import('./AdultExtraScreens').then((m) => ({ default: m.AdultQuizzesScreen }))
);
const AdultTasbihScreen = lazy(() =>
  import('./AdultExtraScreens').then((m) => ({ default: m.AdultTasbihScreen }))
);
const AdultTasksAndExpensesScreen = lazy(() =>
  import('./AdultExtraScreens').then((m) => ({ default: m.AdultTasksAndExpensesScreen }))
);

export interface Names99QuizOption {
  number: number;
  transliteration: string;
  meaning: string;
  isCorrect: boolean;
}

export interface Names99QuizQuestion {
  target: AsmaUlHusnaItem;
  options: Names99QuizOption[];
}

export function build99NamesQuizQuestion(
  allNames: AsmaUlHusnaItem[],
  targetIdx: number,
  randomFn?: () => number
): Names99QuizQuestion {
  const safeList = allNames.length > 0 ? allNames : ASMA_UL_HUSNA;
  const normalizedIdx = ((targetIdx % safeList.length) + safeList.length) % safeList.length;
  const target = safeList[normalizedIdx];

  // Collect 3 distinct distractors from the full 99-name dataset (preventing duplicate meanings or numbers)
  const pool = safeList.filter(
    (item) => item.number !== target.number && item.meaning !== target.meaning
  );
  const distractors: AsmaUlHusnaItem[] = [];
  const usedMeanings = new Set<string>([target.meaning]);
  const usedNumbers = new Set<number>([target.number]);

  if (randomFn) {
    const candidates = [...pool];
    while (distractors.length < 3 && candidates.length > 0) {
      const pickIdx = Math.floor(randomFn() * candidates.length) % candidates.length;
      const picked = candidates.splice(pickIdx, 1)[0];
      if (!usedMeanings.has(picked.meaning) && !usedNumbers.has(picked.number)) {
        distractors.push(picked);
        usedMeanings.add(picked.meaning);
        usedNumbers.add(picked.number);
      }
    }
  } else {
    // Deterministic well-distributed step across the full 99 names when no randomFn is supplied
    const offsets = [17, 41, 67, 29, 53, 83];
    for (const off of offsets) {
      if (distractors.length >= 3) break;
      const candidate = pool[(normalizedIdx * 13 + off) % pool.length];
      if (
        candidate &&
        !usedMeanings.has(candidate.meaning) &&
        !usedNumbers.has(candidate.number)
      ) {
        distractors.push(candidate);
        usedMeanings.add(candidate.meaning);
        usedNumbers.add(candidate.number);
      }
    }
    for (const candidate of pool) {
      if (distractors.length >= 3) break;
      if (!usedMeanings.has(candidate.meaning) && !usedNumbers.has(candidate.number)) {
        distractors.push(candidate);
        usedMeanings.add(candidate.meaning);
        usedNumbers.add(candidate.number);
      }
    }
  }

  const rawOptions: Names99QuizOption[] = [
    {
      number: target.number,
      transliteration: target.transliteration,
      meaning: target.meaning,
      isCorrect: true,
    },
    ...distractors.map((d) => ({
      number: d.number,
      transliteration: d.transliteration,
      meaning: d.meaning,
      isCorrect: false,
    })),
  ];

  // Shuffle answer positions for every question
  const options = [...rawOptions];
  if (randomFn) {
    for (let i = options.length - 1; i > 0; i--) {
      const j = Math.floor(randomFn() * (i + 1)) % (i + 1);
      [options[i], options[j]] = [options[j], options[i]];
    }
  } else {
    // Rotate/permute deterministically by target index so answer position varies across questions 0..98
    const targetSlot = (normalizedIdx * 3 + 1) % options.length;
    const correctOpt = options[0];
    options.splice(0, 1);
    options.splice(targetSlot, 0, correctOpt);
  }

  return {
    target,
    options,
  };
}

export function validate99NamesQuizAnswer(
  target: AsmaUlHusnaItem,
  selectedOption: Pick<Names99QuizOption, 'number' | 'meaning'> | null | undefined
): boolean {
  if (!selectedOption) return false;
  return (
    selectedOption.number === target.number &&
    selectedOption.meaning === target.meaning
  );
}

export const AdultModeView: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const {
    mode,
    adultRoute,
    setAdultRoute,
    setMode,
    user,
    themeMode,
    setThemeMode,
    updateUser,
    autoPlayRecitation,
    toggleAutoPlayRecitation,
    openSurahForReading,
    dailyVerseActivity,
    recordVerseRead,
    selectedSurahNumber,
    bookmarks,
    toggleBookmark,
    recentlyOpenedSurahs,
    hifzPlans,
    updateHifzProgress,
    addHifzPlan,
    resetHifzPlan,
    canUndoHifz,
    undoLastHifzAction,
    revisionItems,
    recordRevisionAttempt,
    salahRecords,
    togglePrayerStatus,
    setPrayerStatusExplicit,
    favoriteDuaIds,
    toggleFavoriteDua,
    seerahMilestoneIds,
    toggleSeerahMilestone,
    completedLessonIds,
    recordQuizAttempt,
    personalNotes,
    addPersonalNote,
    deletePersonalNote,
    studiedNames99Numbers,
    markName99Studied,
    storageMetrics,
    downloadSurahOffline,
    deleteOfflineSurah,
    isAudioMuted,
    toggleAudioMute,
    registerSubScreenBackHandler,
    activeChild,
    childrenProfiles,
  } = useIlmizo();

  const { t, resolveText, isRTL, language, setLanguage, supportedLanguages } = useTranslation();
  const deepUi = getDeepUiCopy(language);

  const {
    feedback: swipeFeedback,
    swipeHandlers,
  } = useSwipeNavigation({
    routes: ADULT_ROUTE_ORDER,
    activeRoute: adultRoute,
    onSelectRoute: setAdultRoute,
    isRTL,
  });

  // Global toast message for copy/share/save actions
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const triggerToast = (msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => {
      setToastMsg((prev) => (prev === msg ? null : prev));
    }, 2600);
  };
  const [adultPaywallOpen, setAdultPaywallOpen] = useState(false);
  const [adultPaywallReason, setAdultPaywallReason] = useState<string | undefined>(undefined);
  const openAdultPaywall = (reason: string) => {
    setAdultPaywallReason(reason);
    setAdultPaywallOpen(true);
  };

  // Quran Surah List & Reader Mode state
  const [quranTab, setQuranTab] = useState<'Surah' | 'Juz' | 'Bookmarks'>('Surah');
  const [readerViewMode, setReaderViewMode] = useState<QuranReaderViewMode>(
    () => loadQuranReaderPreferences().viewMode
  );
  const [adultScriptStyle, setAdultScriptStyle] = useQuranScriptStyle();
  const [activeSpecialModule, setActiveSpecialModule] = useState<SpecialModuleId | null>(null);
  const [customReminderAyah, setCustomReminderAyah] = useState<CustomReminderAyahPayload | null>(null);
  const [seniorMinimalMode, setSeniorMinimalMode] = useSeniorMinimalMode();
  const [batteryGuardOpen, setBatteryGuardOpen] = useState(false);
  const [fullScreenPlayerOpen, setFullScreenPlayerOpen] = useState(false);
  const [readerFocusMode, setReaderFocusMode] = useState(false);
  const [homeRecitationModal, setHomeRecitationModal] = useState<{
    open: boolean;
    surahNumber: number;
  }>({ open: false, surahNumber: 1 });

  useEffect(() => {
    if (adultRoute !== 'quran_read' && readerFocusMode) {
      setReaderFocusMode(false);
    }
  }, [adultRoute, readerFocusMode]);
  const [lessonsTabRequest, setLessonsTabRequest] = useState<{
    tab: 'Hub' | 'All' | 'Vocab600';
    nonce: number;
  }>({ tab: 'Hub', nonce: 0 });
  const [distractionFreeNavHidden, setDistractionFreeNavHidden] = useState(false);

  const openTop600FromHome = () => {
    setLessonsTabRequest((prev) => ({ tab: 'Vocab600', nonce: prev.nonce + 1 }));
    setAdultRoute('lessons');
  };

  const openAyahInReminderStudio = (ayah: AyahItem, surahMeta: { number: number; nameTranslit: string }) => {
    void triggerSelectionHaptic();
    setCustomReminderAyah({
      surahNumber: surahMeta.number,
      surahName: surahMeta.nameTranslit,
      ayahNumber: ayah.numberInSurah,
      arabic: ayah.arabicUthmani,
      transliteration: ayah.transliteration,
      translation: resolveText(ayah.translations, ayah.translations.en),
    });
    setActiveSpecialModule('reminder_cards');
  };

  useEffect(() => {
    const onOpenSpecial = (e: Event) => {
      const custom = e as CustomEvent<SpecialModuleId>;
      if (custom.detail) {
        if (custom.detail !== 'reminder_cards') setCustomReminderAyah(null);
        setActiveSpecialModule(custom.detail);
      }
    };
    window.addEventListener('ilmizo:open-special-module', onOpenSpecial as EventListener);
    const onOpenHifzTab = (e: Event) => {
      const custom = e as CustomEvent<'My Hifz' | 'Revision' | 'Stats'>;
      if (custom.detail === 'My Hifz' || custom.detail === 'Revision' || custom.detail === 'Stats') {
        setHifzTab(custom.detail);
      }
      setAdultRoute('hifz');
    };
    window.addEventListener('ilmizo:open-hifz-tab', onOpenHifzTab as EventListener);
    const onRecitationVisibility = (e: Event) => {
      const custom = e as CustomEvent<{ open?: boolean }>;
      setDistractionFreeNavHidden(Boolean(custom.detail?.open));
    };
    window.addEventListener(
      'ilmizo:recitation-studio-visibility',
      onRecitationVisibility as EventListener
    );
    return () => {
      window.removeEventListener('ilmizo:open-special-module', onOpenSpecial as EventListener);
      window.removeEventListener('ilmizo:open-hifz-tab', onOpenHifzTab as EventListener);
      window.removeEventListener(
        'ilmizo:recitation-studio-visibility',
        onRecitationVisibility as EventListener
      );
    };
  }, []);
  const handleChangeReaderViewMode = (nextMode: QuranReaderViewMode) => {
    setReaderViewMode(nextMode);
    const current = loadQuranReaderPreferences();
    saveQuranReaderPreferences({ ...current, viewMode: nextMode });
    void triggerSelectionHaptic();
  };
  const openTodayInMushaf = (surahNumber: number, ayahNumber: number) => {
    handleChangeReaderViewMode('mushaf');
    openSurahForReading(surahNumber, ayahNumber);
  };
  const [surahSearch, setSurahSearch] = useState('');
  const [offlineVerseMatches, setOfflineVerseMatches] = useState<OfflineQuranSearchResult[]>([]);

  useEffect(() => {
    let active = true;
    if (surahSearch.trim().length < 2) {
      setOfflineVerseMatches([]);
      return;
    }
    searchOfflineQuran(surahSearch, user.language, 12)
      .then((res) => {
        if (active) setOfflineVerseMatches(res);
      })
      .catch(() => {
        if (active) setOfflineVerseMatches([]);
      });
    return () => {
      active = false;
    };
  }, [surahSearch, user.language]);

  // Quran Reading state
  const [surahPayload, setSurahPayload] = useState<SurahPayload | null>(null);
  const [loadingSurah, setLoadingSurah] = useState(false);
  const [activeAyahIdx, setActiveAyahIdx] = useState(0);
  const [repeatAyah, setRepeatAyah] = useState(false);
  const [showTafsir, setShowTafsir] = useState(false);
  const [showVerseNotes, setShowVerseNotes] = useState(false);
  const [newVerseNoteBody, setNewVerseNoteBody] = useState('');
  const showTranslation = user.showTranslation ?? true;
  const setShowTranslation = (next: boolean) => updateUser({ showTranslation: next });
  const [showReaderControls, setShowReaderControls] = useState(false);
  const [downloadingQariSurah, setDownloadingQariSurah] = useState(false);
  const [showAdultTajweedCoach, setShowAdultTajweedCoach] = useState(false);
  const [adultMicActive, setAdultMicActive] = useState(false);
  const [adultRecUrl, setAdultRecUrl] = useState<string | null>(null);
  const [adultHasBlob, setAdultHasBlob] = useState(false);
  const [adultTajweedLoading, setAdultTajweedLoading] = useState(false);
  const [adultTajweedError, setAdultTajweedError] = useState<string | null>(null);
  const [adultTajweedResult, setAdultTajweedResult] = useState<AiTajweedFeedbackResult | null>(
    null
  );
  const adultMediaRecorderRef = useRef<MediaRecorder | null>(null);
  const adultMediaStreamRef = useRef<MediaStream | null>(null);
  const adultAudioChunksRef = useRef<Blob[]>([]);
  const adultRecBlobRef = useRef<Blob | null>(null);
  const adultRecUrlRef = useRef<string | null>(null);
  const audioState = useAudioManager();

  useEffect(() => {
    setAdultTajweedResult(null);
    setAdultTajweedError(null);
    setAdultHasBlob(false);
    adultRecBlobRef.current = null;
    if (adultRecUrlRef.current) {
      try {
        URL.revokeObjectURL(adultRecUrlRef.current);
      } catch {
        // ignore
      }
      adultRecUrlRef.current = null;
    }
    setAdultRecUrl(null);
  }, [selectedSurahNumber, activeAyahIdx]);

  useEffect(() => {
    return () => {
      if (adultMediaRecorderRef.current && adultMediaRecorderRef.current.state !== 'inactive') {
        try {
          adultMediaRecorderRef.current.stop();
        } catch {
          // ignore
        }
      }
      if (adultMediaStreamRef.current) {
        adultMediaStreamRef.current.getTracks().forEach((tr) => tr.stop());
      }
      if (adultRecUrlRef.current) {
        try {
          URL.revokeObjectURL(adultRecUrlRef.current);
        } catch {
          // ignore
        }
      }
    };
  }, []);

  const handleToggleAdultMic = async () => {
    if (adultMicActive) {
      if (adultMediaRecorderRef.current && adultMediaRecorderRef.current.state !== 'inactive') {
        try {
          adultMediaRecorderRef.current.stop();
        } catch {
          // ignore
        }
      }
      if (adultMediaStreamRef.current) {
        adultMediaStreamRef.current.getTracks().forEach((tr) => tr.stop());
        adultMediaStreamRef.current = null;
      }
      setAdultMicActive(false);
      return;
    }

    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
      triggerToast('Microphone recording is not supported on this browser.');
      return;
    }

    audioManager.stopAll();
    setAdultTajweedError(null);
    setAdultTajweedResult(null);
    adultRecBlobRef.current = null;
    setAdultHasBlob(false);
    if (adultRecUrlRef.current) {
      try {
        URL.revokeObjectURL(adultRecUrlRef.current);
      } catch {
        // ignore
      }
      adultRecUrlRef.current = null;
    }
    setAdultRecUrl(null);

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      adultMediaStreamRef.current = stream;
      const mimeType = pickSupportedAudioMimeType();
      const recorder = mimeType
        ? new MediaRecorder(stream, { mimeType })
        : new MediaRecorder(stream);
      adultAudioChunksRef.current = [];
      recorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) adultAudioChunksRef.current.push(ev.data);
      };
      recorder.onstop = () => {
        const finalType = recorder.mimeType || mimeType || 'audio/webm';
        const blob = new Blob(adultAudioChunksRef.current, { type: finalType });
        adultAudioChunksRef.current = [];
        if (blob.size > 0) {
          adultRecBlobRef.current = blob;
          setAdultHasBlob(true);
          const url = URL.createObjectURL(blob);
          adultRecUrlRef.current = url;
          setAdultRecUrl(url);
        }
        stream.getTracks().forEach((tr) => tr.stop());
      };
      adultMediaRecorderRef.current = recorder;
      recorder.start();
      setAdultMicActive(true);
    } catch {
      triggerToast('Microphone permission denied. Allow mic access to check Tajweed.');
    }
  };

  const handleRunAdultAiTajweed = async (arabicText: string, translit: string) => {
    const blob = adultRecBlobRef.current;
    if (!blob || blob.size < 256) {
      triggerToast('Record your Ayah recitation first!');
      return;
    }
    const todayKey = getLocalDateKeyWithOffset(0, new Date());
    const quota = canUseAiTajweedCheck(user, todayKey);
    if (!quota.allowed) {
      openAdultPaywall(
        'You used all 2 Free daily AI Tajweed checks today. Upgrade to Adult Quran Plus (₹99/yr) or Family Plus (₹199/yr) for unlimited Harakat & Makhraj feedback!'
      );
      return;
    }
    setAdultTajweedLoading(true);
    setAdultTajweedError(null);
    const res = await analyzeRecitationWithAiTajweed({
      audioBlob: blob,
      targetArabic: arabicText,
      targetTransliteration: translit,
      uiLanguage: user.language,
      mode: 'adult',
    });
    setAdultTajweedLoading(false);
    if (res.ok && res.result) {
      updateUser(recordAiTajweedUsagePatch(user, todayKey));
      setAdultTajweedResult(res.result);
    } else {
      setAdultTajweedError(res.error || 'AI Tajweed Coach unavailable.');
    }
  };

  // Hifz state
  const [hifzTab, setHifzTab] = useState<'My Hifz' | 'Revision' | 'Stats'>('My Hifz');
  const [activeRecallBlur, setActiveRecallBlur] = useState(false);
  const [revealedCardIds, setRevealedCardIds] = useState<string[]>([]);
  const [showNewHifzForm, setShowNewHifzForm] = useState(false);
  const [newHifzSurahNum, setNewHifzSurahNum] = useState<number>(67);
  const [newHifzDailyTarget, setNewHifzDailyTarget] = useState<number>(5);
  const [newHifzStartAyah, setNewHifzStartAyah] = useState<number>(1);
  const [newHifzEndAyah, setNewHifzEndAyah] = useState<number>(30);
  const [confirmResetSurahNum, setConfirmResetSurahNum] = useState<number | null>(null);

  // Salah state & Live Prayer Timings (Aladhan API with verified Jamshedpur Karachi-method calculation)
  const [salahSubView, setSalahSubView] = useState<'overview' | 'tracker' | 'prayer_guide' | 'wudu_guide'>('overview');
  const [salahReminderSheetOpen, setSalahReminderSheetOpen] = useState(false);
  const [prayerRemindersMap, setPrayerRemindersMap] = useState<Record<PrayerName, boolean>>(() => {
    try {
      const raw = localStorage.getItem('ilmizo_salah_reminders_v1');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          return {
            Fajr: Boolean(parsed.Fajr),
            Dhuhr: Boolean(parsed.Dhuhr),
            Asr: Boolean(parsed.Asr),
            Maghrib: Boolean(parsed.Maghrib),
            Isha: Boolean(parsed.Isha),
          };
        }
      }
    } catch {
      // ignore storage errors
    }
    return { Fajr: true, Dhuhr: false, Asr: false, Maghrib: true, Isha: false };
  });

  const toggleSinglePrayerReminder = (prayer: PrayerName) => {
    setPrayerRemindersMap((prev) => {
      const next = { ...prev, [prayer]: !prev[prayer] };
      try {
        localStorage.setItem('ilmizo_salah_reminders_v1', JSON.stringify(next));
      } catch {
        // ignore storage quota errors
      }
      triggerToast(
        next[prayer]
          ? `${prayer} reminder enabled (${formatPrayerTime12h(prayerTimings[prayer])})`
          : `${prayer} reminder paused`
      );
      return next;
    });
  };
  const [showSalahCalcConfig, setShowSalahCalcConfig] = useState(false);
  const [salahDayOffset, setSalahDayOffset] = useState(0);
  const [prayerTimings, setPrayerTimings] = useState<Record<PrayerName, string>>({
    Fajr: '4:52 AM',
    Dhuhr: '12:08 PM',
    Asr: '3:35 PM',
    Maghrib: '5:52 PM',
    Isha: '7:08 PM',
  });
  const [hijriLabel, setHijriLabel] = useState<string>('1448 AH');
  const [isLiveTimingsSynced, setIsLiveTimingsSynced] = useState<boolean>(false);

  useEffect(() => {
    let active = true;
    const formatTo12Hr = (raw24: string) => {
      const clean = raw24.split(' ')[0];
      const [hStr, mStr] = clean.split(':');
      const h = Number(hStr);
      const m = Number(mStr);
      if (Number.isNaN(h) || Number.isNaN(m)) return raw24;
      const suffix = h >= 12 ? 'PM' : 'AM';
      const h12 = h % 12 === 0 ? 12 : h % 12;
      return `${h12}:${String(m).padStart(2, '0')} ${suffix}`;
    };

    const rawCity = user.city || 'Jamshedpur';
    const rawCountry = user.country || 'India';
    const city = encodeURIComponent(rawCity);
    const country = encodeURIComponent(rawCountry);
    const method = user.prayerCalculationMethod || 1;
    const school = user.prayerAsrSchool ?? 1;
    const todayDateKey = getLocalDateKeyWithOffset(0, new Date());

    // First hydrate any cached prayer timings from IndexedDB for instant/offline availability
    getCachedPrayerTimings(rawCity, rawCountry, method, school, todayDateKey)
      .then((cached) => {
        if (!active || !cached) return;
        setPrayerTimings(cached.timings);
        if (cached.hijriLabel) {
          setHijriLabel(cached.hijriLabel);
        }
        setIsLiveTimingsSynced(true);
      })
      .catch(() => {});

    fetch(
      `https://api.aladhan.com/v1/timingsByCity?city=${city}&country=${country}&method=${method}&school=${school}`
    )
      .then((res) => res.json())
      .then((json) => {
        if (!active || !json?.data?.timings) return;
        const tData = json.data.timings;
        const nextTimings: Record<PrayerName, string> = {
          Fajr: formatTo12Hr(tData.Fajr || '05:12'),
          Dhuhr: formatTo12Hr(tData.Dhuhr || '12:28'),
          Asr: formatTo12Hr(tData.Asr || '16:01'),
          Maghrib: formatTo12Hr(tData.Maghrib || '18:18'),
          Isha: formatTo12Hr(tData.Isha || '19:46'),
        };
        setPrayerTimings(nextTimings);
        let computedHijri = hijriLabel;
        if (json.data?.date?.hijri) {
          const hj = json.data.date.hijri;
          computedHijri = `${hj.day} ${hj.month?.en || ''} ${hj.year} AH`;
          setHijriLabel(computedHijri);
        }
        setIsLiveTimingsSynced(true);
        saveCachedPrayerTimings({
          city: rawCity,
          country: rawCountry,
          method,
          school,
          dateKey: todayDateKey,
          timings: nextTimings,
          hijriLabel: computedHijri,
        }).catch(() => {});
      })
      .catch(() => {
        // Keep cached timings if available
      });

    return () => {
      active = false;
    };
  }, [user.city, user.country, user.prayerCalculationMethod, user.prayerAsrSchool]);

  useEffect(() => {
    void syncNativePrayerWidget({
      city: user.city || 'Jamshedpur',
      hijriDate: hijriLabel,
      prayerTimes: prayerTimings,
    });
  }, [user.city, hijriLabel, prayerTimings]);

  // Duas & Guided Adhkar state
  const [duaTab, setDuaTab] = useState<'Categories' | 'Daily' | 'Favorites'>('Categories');
  const [selectedDuaCategory, setSelectedDuaCategory] = useState<string | null>(null);
  const [duaSearch, setDuaSearch] = useState('');
  const [guidedAdhkarPeriod, setGuidedAdhkarPeriod] = useState<AdhkarPeriod>(() =>
    new Date().getHours() >= 15 ? 'evening' : 'morning'
  );

  // Quran Card View swipe + Quick Ayah Jumper state
  const [ayahJumperOpen, setAyahJumperOpen] = useState(false);
  const [ayahJumpInput, setAyahJumpInput] = useState('');
  const cardSwipeStartRef = useRef<{ x: number; y: number } | null>(null);

  // 99 Names state
  const [nameIdx, setNameIdx] = useState(0);
  const [namesViewMode, setNamesViewMode] = useState<'card' | 'list' | 'quiz'>('card');
  const [namesArtStyle, setNamesArtStyle] = useState<AsmaArtStyle>('adult');
  const [namesSearch, setNamesSearch] = useState('');
  const [namesQuizIdx, setNamesQuizIdx] = useState(0);
  const [namesQuizSelected, setNamesQuizSelected] = useState<Names99QuizOption | null>(null);
  const [namesQuizScore, setNamesQuizScore] = useState(0);
  const [namesQuizDone, setNamesQuizDone] = useState(false);

  // Seerah state
  const [seerahTab, setSeerahTab] = useState<'Timeline' | 'Stories' | 'Lessons' | 'Map'>('Timeline');
  const [selectedSeerahId, setSelectedSeerahId] = useState<string>(SEERAH_TIMELINE[0]?.id || 'seerah_1');
  const [seerahSearch, setSeerahSearch] = useState('');
  const [seerahLocationFilter, setSeerahLocationFilter] = useState<'All' | 'Makkah' | 'Madinah'>('All');

  // Register sub-screen back handlers for Salah (Guide -> Tracker -> Overview) and Duas (Category detail)
  useEffect(() => {
    if (adultRoute === 'salah' && (salahSubView === 'prayer_guide' || salahSubView === 'wudu_guide')) {
      registerSubScreenBackHandler(() => {
        setSalahSubView('tracker');
        return true;
      });
      return () => registerSubScreenBackHandler(null);
    }
    if (adultRoute === 'salah' && salahSubView === 'tracker') {
      registerSubScreenBackHandler(() => {
        setSalahSubView('overview');
        return true;
      });
      return () => registerSubScreenBackHandler(null);
    }
    if (adultRoute === 'duas' && selectedDuaCategory !== null) {
      registerSubScreenBackHandler(() => {
        setSelectedDuaCategory(null);
        setDuaSearch('');
        return true;
      });
      return () => registerSubScreenBackHandler(null);
    }
    registerSubScreenBackHandler(null);
    return () => registerSubScreenBackHandler(null);
  }, [adultRoute, salahSubView, selectedDuaCategory, registerSubScreenBackHandler]);

  const startPlayback = (audioUrl?: string, arabicText?: string, trackId = 'adult_audio') => {
    const rate = user.playbackRate || 1;
    audioManager.playAudioUrl({
      id: trackId,
      url: audioUrl,
      fallbackText: arabicText,
      fallbackLang: 'ar-SA',
      rate,
      repeat: repeatAyah,
      onError: (msg) => triggerToast(msg),
    });
  };

  useEffect(() => {
    audioManager.setRepeatEnabled(repeatAyah);
  }, [repeatAyah]);

  const [surahReloadTick, setSurahReloadTick] = useState(0);

  // Load Surah payload WITHOUT ever auto-starting audio on mount, Surah switch, or Ayah navigation
  useEffect(() => {
    let mounted = true;
    setLoadingSurah(true);
    audioManager.stopAll();
    getSurahPayload(selectedSurahNumber, user.language, user.reciterName).then((payload) => {
      if (mounted) {
        setSurahPayload(payload);
        const targetAyahNum =
          user.lastRead.surahNumber === selectedSurahNumber ? user.lastRead.ayahNumber : 1;
        const initialIdx = resolveAyahIndexByNumber(payload.ayahs, targetAyahNum);
        setActiveAyahIdx(initialIdx);
        setLoadingSurah(false);
        if (adultRoute === 'quran_read' && payload.ayahs.length > 0 && !payload.offlineUnavailable) {
          const firstAyah = payload.ayahs[initialIdx] || payload.ayahs[0];
          recordVerseRead(payload.meta.number, firstAyah.numberInSurah);
        }
      }
    });
    return () => {
      mounted = false;
    };
  }, [selectedSurahNumber, user.language, user.reciterName, surahReloadTick]);

  const speakArabicOrPlayAudio = (audioUrl?: string, arabicText?: string, trackId = 'adult_audio') => {
    if (audioState.status === 'playing' && (!trackId || audioState.activeTrackId === trackId)) {
      audioManager.pause();
      return;
    }
    if (audioState.status === 'paused' && audioState.activeTrackId === trackId) {
      audioManager.resume();
      return;
    }
    startPlayback(audioUrl, arabicText, trackId);
  };

  const playQuranAyahAudio = (
    surahNumber: number,
    ayahNumberInSurah: number,
    globalAyahNumber?: number
  ) => {
    const trackId = `quran_${surahNumber}_${ayahNumberInSurah}`;
    const isSameSurahActive =
      audioState.activeTrackId === trackId ||
      (audioState.quranSequence.surahNumber === surahNumber &&
        audioState.quranSequence.currentAyah === ayahNumberInSurah);

    if (audioState.status === 'playing' && isSameSurahActive) {
      audioManager.pause();
      return;
    }
    if (audioState.status === 'paused' && isSameSurahActive) {
      audioManager.resume();
      return;
    }

    if (repeatAyah) {
      void audioManager.playQariRecitationAyah({
        id: trackId,
        surahNumber,
        ayahNumberInSurah,
        globalAyahNumber,
        reciterName: user.reciterName,
        rate: user.playbackRate || 1,
        repeat: true,
        repeatOption: 'infinite',
        onError: (msg) => triggerToast(msg),
      });
      return;
    }

    // Continuous Surah recitation starting at the selected Ayah -> auto-advances Ayah by Ayah
    void audioManager.playFullSurah({
      surahNumber,
      startFromAyah: ayahNumberInSurah,
      reciterName: user.reciterName,
      rate: user.playbackRate || 1,
      repeatOption: 1,
      onAyahChange: (_sNum, nextAyahNum) => {
        if (!surahPayload || surahPayload.meta.number !== surahNumber) return;
        const nextIdx = surahPayload.ayahs.findIndex((a) => a.numberInSurah === nextAyahNum);
        if (nextIdx >= 0) {
          setActiveAyahIdx(nextIdx);
        }
      },
      onError: (msg) => triggerToast(msg),
    });
  };

  // Unified Quran audio sync: auto-advances active Ayah, triggers subtle @capacitor/haptics
  // on verse transitions, and smoothly auto-scrolls the active Ayah into focus.
  const {
    isAyahHighlighted: isAdultAyahHighlighted,
    registerAyahElement: registerAdultAyahElement,
  } = useQuranAudioSync({
    surahNumber: surahPayload?.meta.number || selectedSurahNumber,
    ayahs: surahPayload?.ayahs || [],
    activeAyahIdx,
    onAyahIndexChange: setActiveAyahIdx,
    enabled: adultRoute === 'quran_read',
    enableHaptics: true,
    autoScroll: true,
  });

  const getDateKeyWithOffset = (offsetDays: number) => {
    return getLocalDateKeyWithOffset(offsetDays, new Date());
  };

  const activeSalahDateKey = getDateKeyWithOffset(salahDayOffset);
  const activeSalahDateLabel = (() => {
    const d = new Date();
    d.setDate(d.getDate() + salahDayOffset);
    return d.toLocaleDateString('en-US', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  })();

  const activeSalahPrayers =
    salahRecords[activeSalahDateKey]?.prayers ||
    createEmptySalahDayRecord(activeSalahDateKey).prayers;

  const fontScaleClass =
    {
      1: 'text-[22px] leading-[2.05]',
      2: 'text-[26px] sm:text-3xl leading-[2.1]',
      3: 'text-[31px] sm:text-4xl leading-[2.15]',
      4: 'text-4xl sm:text-5xl leading-[2.2]',
    }[user.arabicFontScale] || 'text-[26px] sm:text-3xl leading-[2.1]';

  const handleCopyText = (text: string, label: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    triggerToast(label);
  };

  const renderScreen = () => {
    switch (adultRoute) {
      case 'home': {
        const activeHifzPlan =
          hifzPlans.find((p) => p.surahNumber === user.lastRead.surahNumber) ||
          hifzPlans.find((p) => p.status !== 'completed') ||
          hifzPlans[0];

        if (seniorMinimalMode) {
          return (
            <div className="pb-24 bg-[var(--bg-app)] text-[var(--text-primary)] min-h-full transition-colors">
              {/* Calm High-Readability Senior / Minimal Mode Home */}
              <div className="bg-gradient-to-b from-[#0F3826] to-[#14532D] text-white rounded-b-[28px] px-5 pt-safe pb-6 shadow-md space-y-2">
                <p className="text-sm font-bold text-amber-300">Assalamu Alaikum, {user.name}</p>
                <h1 className="text-2xl font-black tracking-tight">Daily Worship Essentials</h1>
                <p className="text-sm text-emerald-100/90 tabular-nums">
                  {user.city} · Fajr {prayerTimings.Fajr} · Maghrib {prayerTimings.Maghrib}
                </p>
              </div>

              <div className="px-4 pt-5 space-y-4 max-w-xl mx-auto">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <button
                    type="button"
                    onClick={() => openTodayInMushaf(user.lastRead.surahNumber, user.lastRead.ayahNumber)}
                    className="min-h-[108px] rounded-[24px] bg-[#14532D] text-white p-5 text-left shadow-md flex flex-col justify-between active:scale-[0.98] transition"
                  >
                    <BookOpen className="w-8 h-8 text-amber-300" />
                    <div>
                      <p className="text-xl font-black">Read Qur&apos;an</p>
                      <p className="text-sm text-emerald-100 mt-0.5">
                        Continue Surah {user.lastRead.surahNumber} · Large Mushaf
                      </p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setAdultRoute('salah')}
                    className="min-h-[108px] rounded-[24px] bg-[var(--bg-surface)] border-2 border-[#14532D]/30 p-5 text-left shadow-xs flex flex-col justify-between active:scale-[0.98] transition"
                  >
                    <Clock className="w-8 h-8 text-[#14532D] dark:text-amber-300" />
                    <div>
                      <p className="text-xl font-black text-[var(--text-primary)]">Prayer Times</p>
                      <p className="text-sm text-[var(--text-secondary)] mt-0.5">
                        5 Daily Salah & Adhan Guard
                      </p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setAdultRoute('duas')}
                    className="min-h-[108px] rounded-[24px] bg-[var(--bg-surface)] border-2 border-amber-400/50 p-5 text-left shadow-xs flex flex-col justify-between active:scale-[0.98] transition"
                  >
                    <Heart className="w-8 h-8 text-amber-600 dark:text-amber-300" />
                    <div>
                      <p className="text-xl font-black text-[var(--text-primary)]">Daily Duas</p>
                      <p className="text-sm text-[var(--text-secondary)] mt-0.5">
                        Morning, Evening & Healing Adhkar
                      </p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setAdultRoute('tasbih')}
                    className="min-h-[108px] rounded-[24px] bg-[var(--bg-surface)] border-2 border-emerald-500/40 p-5 text-left shadow-xs flex flex-col justify-between active:scale-[0.98] transition"
                  >
                    <Sparkles className="w-8 h-8 text-emerald-700 dark:text-emerald-300" />
                    <div>
                      <p className="text-xl font-black text-[var(--text-primary)]">Tasbih Counter</p>
                      <p className="text-sm text-[var(--text-secondary)] mt-0.5">
                        SubhanAllah · Alhamdulillah · Allahu Akbar
                      </p>
                    </div>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    void triggerSelectionHaptic();
                    setSeniorMinimalMode(false);
                    triggerToast('Switched back to Full Ilmizo Mode');
                  }}
                  className="w-full min-h-[54px] rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-sm font-extrabold text-[#14532D] dark:text-emerald-200 active:scale-[0.98] transition"
                >
                  Switch Back to Full Ilmizo Mode
                </button>
              </div>
            </div>
          );
        }

        return (
          <AdultHomeDashboard
            user={user}
            hijriLabel={hijriLabel}
            prayerTimings={prayerTimings}
            activeSalahPrayers={activeSalahPrayers}
            isLiveTimingsSynced={isLiveTimingsSynced}
            activeHifzPlan={activeHifzPlan}
            dailyVerseActivity={dailyVerseActivity}
            activeChild={activeChild}
            childrenProfiles={childrenProfiles}
            onOpenAiVoiceCoach={(surahNum) =>
              setHomeRecitationModal({
                open: true,
                surahNumber: surahNum || user.lastRead.surahNumber || 1,
              })
            }
            onSelectMode={setMode}
            onSelectRoute={(route) => {
              if (route === 'lessons') {
                setLessonsTabRequest((prev) => ({ tab: 'Hub', nonce: prev.nonce + 1 }));
              }
              setAdultRoute(route);
            }}
            onOpenTop600={openTop600FromHome}
            onContinueReading={() =>
              openSurahForReading(user.lastRead.surahNumber, user.lastRead.ayahNumber)
            }
            onOpenSurahAyah={(surahNum, ayahNum) => openSurahForReading(surahNum, ayahNum)}
            onOpenTodayInMushaf={(surahNum, ayahNum) => openTodayInMushaf(surahNum, ayahNum)}
            onOpenSpecialModule={(moduleId) => {
              if (moduleId !== 'reminder_cards') setCustomReminderAyah(null);
              setActiveSpecialModule(moduleId);
            }}
            onOpenProfile={() => setAdultRoute('profile')}
            onOpenProgress={() => setAdultRoute('progress')}
            onOpenGuidedAdhkar={(period) => {
              setGuidedAdhkarPeriod(period);
              setDuaTab('Daily');
              setSelectedDuaCategory(null);
              setDuaSearch('');
              setAdultRoute('duas');
            }}
            onOpenDuaCategory={(catId) => {
              setDuaTab('Categories');
              setSelectedDuaCategory(catId);
              setDuaSearch('');
              setAdultRoute('duas');
            }}
            onOpenDuaSearch={(query) => {
              setDuaTab('Categories');
              setSelectedDuaCategory('all');
              setDuaSearch(query);
              setAdultRoute('duas');
            }}
            onPlaySurahDirectly={(surahNum) => {
              void audioManager.playFullSurah({
                surahNumber: surahNum,
                startFromAyah: 1,
                reciterName: user.reciterName,
                rate: user.playbackRate || 1,
                repeatOption: 1,
                onError: (msg) => triggerToast(msg),
              });
              openSurahForReading(surahNum, 1);
            }}
            onToast={triggerToast}
            t={t}
          />
        );
      }

      case 'quran_list': {
        return (
          <AdultQuranListScreen
            user={user}
            quranTab={quranTab}
            onChangeQuranTab={setQuranTab}
            surahSearch={surahSearch}
            onChangeSurahSearch={setSurahSearch}
            offlineVerseMatches={offlineVerseMatches}
            bookmarks={bookmarks}
            downloadedSurahNumbers={storageMetrics.downloadedSurahNumbers}
            cachedSurahNumbers={storageMetrics.cachedSurahNumbers}
            versesReadToday={dailyVerseActivity.ayahKeys.length}
            audioState={audioState}
            khatamCard={
              <KhatamPlannerCard
                onOpenTodayInMushaf={(surahNum, ayahNum) => openTodayInMushaf(surahNum, ayahNum)}
                onToast={triggerToast}
              />
            }
            onOpenSurah={(surahNum, ayahNum) => openSurahForReading(surahNum, ayahNum)}
            onToggleBookmark={(payload) => toggleBookmark(payload)}
            onDownloadSurahOffline={downloadSurahOffline}
            onDeleteOfflineSurah={deleteOfflineSurah}
            onToggleRecitationSurah={(surahNum) => {
              const isSameSurah = audioState.quranSequence.surahNumber === surahNum;
              if (audioState.status === 'playing' && isSameSurah) {
                audioManager.pause();
                return;
              }
              if (audioState.status === 'paused' && isSameSurah) {
                audioManager.resume();
                return;
              }
              void audioManager.playFullSurah({
                surahNumber: surahNum,
                startFromAyah: 1,
                reciterName: user.reciterName,
                rate: user.playbackRate || 1,
                repeatOption: 1,
                onError: (msg) => triggerToast(msg),
              });
            }}
            onSwitchRecitationSurah={(surahNum) => {
              void audioManager.playFullSurah({
                surahNumber: surahNum,
                startFromAyah: 1,
                reciterName: user.reciterName,
                rate: user.playbackRate || 1,
                repeatOption: 1,
                onError: (msg) => triggerToast(msg),
              });
            }}
            onOpenFullPlayer={() => setFullScreenPlayerOpen(true)}
            onToast={triggerToast}
            t={t}
          />
        );
      }

      case 'quran_read': {
        const currentAyah = surahPayload?.ayahs[activeAyahIdx] || surahPayload?.ayahs[0];
        const isBookmarked =
          currentAyah &&
          bookmarks.some(
            (b) =>
              b.surahNumber === selectedSurahNumber && b.ayahNumber === currentAyah.numberInSurah
          );

        const jumpToAyahIndex = (targetIdx: number) => {
          if (!surahPayload || surahPayload.ayahs.length === 0) return;
          const clampedIdx = Math.max(0, Math.min(surahPayload.ayahs.length - 1, targetIdx));
          audioManager.stopAll();
          setActiveAyahIdx(clampedIdx);
          const targetAyah = surahPayload.ayahs[clampedIdx];
          if (targetAyah) {
            recordVerseRead(surahPayload.meta.number, targetAyah.numberInSurah);
            updateUser({
              lastRead: {
                surahNumber: surahPayload.meta.number,
                surahName: surahPayload.meta.nameTranslit,
                ayahNumber: targetAyah.numberInSurah,
              },
            });
          }
        };

        return (
          <div className="pb-40 min-h-full transition-colors bg-[var(--bg-app)] text-[var(--text-primary)]">
            {/* Screen 3: Ornamental Quran Reading View */}
            <div className="bg-gradient-to-b from-[#0F3826] to-[#14532D] text-white pb-3 shadow-md">
              <MobileStatusBar light />
              <div className="flex items-center justify-between gap-2 px-3.5 pt-1">
                <ScreenBackButton variant="dark" />
                <div className="text-center min-w-0 flex-1">
                  <div className="flex items-center justify-center gap-1">
                    <SelectSheetField
                      title="Select Surah"
                      subtitle="Jump to any of the 114 Surahs"
                      ariaLabel="Switch Surah"
                      variant="dark-pill"
                      searchable
                      searchPlaceholder="Search Surah name or number…"
                      className="max-w-[185px] sm:max-w-[225px]"
                      value={String(selectedSurahNumber)}
                      onChange={(val) => {
                        audioManager.stopAll();
                        openSurahForReading(Number(val), 1);
                      }}
                      options={ALL_114_SURAHS.map((s) => ({
                        value: String(s.number),
                        label: `${s.number}. ${s.nameTranslit}`,
                        subtitle: `${s.nameEnglish} · ${s.nameArabic}`,
                        badge: `${s.ayahCount} ayahs`,
                      }))}
                    />
                  </div>
                  <p className="text-xs text-emerald-200 tabular-nums truncate">
                    {currentAyah?.mushafPage ? `Page ${currentAyah.mushafPage} · ` : ''}
                    Juz {currentAyah?.juzNumber || surahPayload?.meta.juz || 1}
                    {surahPayload?.offlineSourceType === 'bundled_full'
                      ? ' · Bundled'
                      : surahPayload?.offlineSourceType === 'downloaded_idb'
                      ? ' · Saved Offline'
                      : surahPayload?.offlineSourceType === 'cached_idb'
                      ? ' · Cached'
                      : surahPayload?.isPartialOfflineBundle
                      ? ' · Key Verses'
                      : ''}
                  </p>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  {surahPayload &&
                    surahPayload.offlineSourceType !== 'bundled_full' &&
                    surahPayload.offlineSourceType !== 'downloaded_idb' && (
                      <button
                        type="button"
                        onClick={async () => {
                          const res = await downloadSurahOffline(selectedSurahNumber);
                          triggerToast(
                            res.ok
                              ? `Saved Surah ${selectedSurahNumber} on this device for offline reading`
                              : res.error || 'Unable to download Surah while offline'
                          );
                          if (res.ok) {
                            setSurahReloadTick((t) => t + 1);
                          }
                        }}
                        className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-amber-300 transition"
                        title="Save full Surah on this device for offline reading"
                      >
                        <HardDrive className="w-4 h-4" />
                      </button>
                    )}
                  {/* Global Audio Mute Toggle */}
                  <button
                    type="button"
                    onClick={toggleAudioMute}
                    aria-pressed={isAudioMuted}
                    className={`px-2.5 h-10 rounded-full flex items-center gap-1 text-xs font-extrabold border transition ${
                      !isAudioMuted
                        ? 'bg-white/15 text-emerald-100 border-white/20 hover:bg-white/25'
                        : 'bg-rose-500/25 text-rose-200 border-rose-400/40'
                    }`}
                    title={
                      isAudioMuted
                        ? 'Audio is Muted — Tap to Unmute'
                        : 'Audio Sound On — Tap to Mute'
                    }
                  >
                    {!isAudioMuted ? (
                      <Volume2 className="w-3.5 h-3.5 text-amber-300" />
                    ) : (
                      <VolumeX className="w-3.5 h-3.5 text-rose-300" />
                    )}
                    <span className="hidden xs:inline">{!isAudioMuted ? 'Sound' : 'Muted'}</span>
                  </button>
                  {/* Distraction-Free Focus Mode Toggle */}
                  <button
                    type="button"
                    onClick={() => {
                      void triggerSelectionHaptic();
                      setReaderFocusMode(true);
                    }}
                    className="min-w-[40px] h-10 px-2.5 flex items-center justify-center gap-1 rounded-full border border-[#DFB958]/45 bg-[#082B1B]/80 hover:bg-white/20 text-[#FDE68A] text-xs font-extrabold transition active:scale-95"
                    title="Enter Distraction-Free Focus Mode"
                    aria-label="Enter Focus Mode"
                  >
                    <Maximize2 className="w-3.5 h-3.5 shrink-0" />
                    <span className="hidden xs:inline">Focus</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowReaderControls(true)}
                    className="w-10 h-10 flex items-center justify-center rounded-full border border-white/15 bg-white/10 hover:bg-white/20 transition"
                    title="Reader Settings, Qari Reciter & Appearance"
                    aria-label="Open Reader Settings and Reciter Selector"
                  >
                    <SlidersHorizontal className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Native BottomSheet for Quran Reader Settings & Qari Reciter Selector */}
            <BottomSheet
              open={showReaderControls}
              onClose={() => setShowReaderControls(false)}
              title="Reader Settings & Reciter"
              subtitle="Customize Arabic script size, Qari audio, playback speed, and appearance."
            >
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <p className="text-xs font-extrabold text-[var(--text-secondary)]">Appearance</p>
                  <ThemeModeSegmentedControl value={themeMode} onChange={setThemeMode} compact />
                </div>

                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold text-[var(--text-primary)]">Mushaf Script</span>
                  <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)]">
                    {(
                      [
                        { id: 'uthmani', label: 'Madani' },
                        { id: 'indopak', label: 'IndoPak' },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        aria-pressed={adultScriptStyle === opt.id}
                        onClick={() => setAdultScriptStyle(opt.id)}
                        className={`min-h-[34px] px-3 rounded-lg text-xs font-extrabold transition ${
                          adultScriptStyle === opt.id
                            ? 'bg-[#14532D] text-amber-300'
                            : 'text-[var(--text-secondary)]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold text-[var(--text-primary)]">Arabic Script Size</span>
                  <div className="flex items-center gap-1.5">
                    {[1, 2, 3, 4].map((scale) => (
                      <button
                        key={scale}
                        type="button"
                        onClick={() => updateUser({ arabicFontScale: scale })}
                        className={`min-w-[40px] min-h-[38px] px-2.5 rounded-xl font-extrabold text-xs border transition ${
                          user.arabicFontScale === scale
                            ? 'bg-[#14532D] text-amber-300 border-[#14532D]'
                            : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
                        }`}
                      >
                        {scale === 1 ? 'A-' : scale === 4 ? 'A+' : `${scale}x`}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold text-[var(--text-primary)]">Audio Speed</span>
                  <div className="flex items-center gap-1.5">
                    {([0.75, 1, 1.25, 1.5] as const).map((rate) => (
                      <button
                        key={rate}
                        type="button"
                        onClick={() => updateUser({ playbackRate: rate })}
                        className={`min-h-[38px] px-2.5 rounded-xl font-extrabold text-xs tabular-nums border transition ${
                          (user.playbackRate || 1) === rate
                            ? 'bg-[#14532D] text-amber-300 border-[#14532D]'
                            : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
                        }`}
                      >
                        {rate}x
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-xs font-extrabold text-[var(--text-primary)]">Qari Reciter</p>
                  <div className="space-y-1.5">
                    {[
                      { id: 'Mishary Rashid Alafasy', edition: 'ar.alafasy', style: 'Murattal · Balanced pace' },
                      { id: 'Abdul Basit Abdus Samad', edition: 'ar.abdulbasitmurattal', style: 'Classic Murattal' },
                      { id: 'Abdur-Rahman as-Sudais', edition: 'ar.abdurrahmaansudais', style: 'Haramain · Clear articulation' },
                      { id: 'Mahmoud Khalil Al-Husary', edition: 'ar.husary', style: 'Tajweed teacher pace' },
                    ].map((qari) => {
                      const selected = (user.reciterName || 'Mishary Rashid Alafasy') === qari.id;
                      return (
                        <button
                          key={qari.id}
                          type="button"
                          onClick={() => {
                            updateUser({ reciterName: qari.id });
                            triggerToast(`Reciter switched to ${qari.id}`);
                          }}
                          className={`w-full min-h-[48px] px-3.5 py-2.5 rounded-2xl border text-left flex items-center justify-between gap-2 transition ${
                            selected
                              ? 'bg-[#14532D] text-white border-[#D4AF37]'
                              : 'bg-[var(--bg-elevated)] text-[var(--text-primary)] border-[var(--border-subtle)] hover:border-[#14532D]/50'
                          }`}
                        >
                          <div>
                            <p className="text-xs font-extrabold">{qari.id}</p>
                            <p className={`text-[11px] ${selected ? 'text-emerald-200' : 'text-[var(--text-muted)]'}`}>
                              {qari.style}
                            </p>
                          </div>
                          {selected && <Check className="w-4 h-4 text-amber-300 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 pt-2 border-t border-[var(--divider)]">
                  <div>
                    <p className="text-xs font-extrabold text-[var(--text-primary)]">Offline Qari Audio</p>
                    <p className="text-[11px] text-[var(--text-muted)]">Save Surah {selectedSurahNumber} on device</p>
                  </div>
                  {(() => {
                    const activeReciterCfg = resolveReciterConfig(user.reciterName);
                    const audioKey = `${activeReciterCfg.editionId}:${selectedSurahNumber}`;
                    const isQariDownloaded = storageMetrics.downloadedAudioKeys.includes(audioKey);
                    return isQariDownloaded ? (
                      <span className="px-3 py-1.5 rounded-xl bg-emerald-500/15 border border-emerald-500/35 text-emerald-700 dark:text-emerald-300 font-bold text-xs">
                        Saved Offline
                      </span>
                    ) : (
                      <button
                        type="button"
                        disabled={downloadingQariSurah}
                        onClick={async () => {
                          setDownloadingQariSurah(true);
                          triggerToast(
                            `Downloading ${activeReciterCfg.label} audio for Surah ${selectedSurahNumber}...`
                          );
                          const res = await audioDownloadManager.downloadSurahQariAudio({
                            surahNumber: selectedSurahNumber,
                            reciterName: activeReciterCfg.id,
                          });
                          setDownloadingQariSurah(false);
                          triggerToast(
                            res.ok
                              ? `Saved ${activeReciterCfg.label} audio for Surah ${selectedSurahNumber} offline!`
                              : res.error || 'Could not download Qari audio.'
                          );
                        }}
                        className="min-h-[40px] px-3.5 rounded-xl bg-amber-400 text-emerald-950 font-extrabold text-xs flex items-center gap-1.5"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>{downloadingQariSurah ? 'Downloading…' : 'Download'}</span>
                      </button>
                    );
                  })()}
                </div>

                <div className="flex items-center justify-between gap-2 pt-2 border-t border-[var(--divider)]">
                  <span className="text-xs font-extrabold text-[var(--text-primary)]">Repeat Current Ayah</span>
                  <button
                    type="button"
                    onClick={() => {
                      const nextRepeat = !repeatAyah;
                      setRepeatAyah(nextRepeat);
                      audioManager.setRepeatEnabled(nextRepeat);
                      triggerToast(nextRepeat ? 'Repeat Ayah: ON' : 'Repeat Ayah: OFF');
                    }}
                    className={`min-h-[40px] px-3.5 rounded-xl font-extrabold text-xs border transition ${
                      repeatAyah
                        ? 'bg-[#14532D] text-amber-200 border-[#14532D]'
                        : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
                    }`}
                  >
                    {repeatAyah ? 'Loop ON' : 'Loop OFF'}
                  </button>
                </div>

                <div className="flex items-center justify-between gap-2 pt-2 border-t border-[var(--divider)]">
                  <span className="text-xs font-extrabold text-[var(--text-primary)]">Translation Display</span>
                  <button
                    type="button"
                    onClick={() => setShowTranslation(!showTranslation)}
                    className={`min-h-[40px] px-3.5 rounded-xl font-extrabold text-xs border transition ${
                      showTranslation
                        ? 'bg-[#14532D] text-amber-200 border-[#14532D]'
                        : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
                    }`}
                  >
                    {showTranslation ? 'Shown' : 'Hidden'}
                  </button>
                </div>
              </div>
            </BottomSheet>

            {/* Quick Ayah Jumper BottomSheet */}
            <BottomSheet
              open={ayahJumperOpen}
              onClose={() => setAyahJumperOpen(false)}
              title="Jump to Ayah"
              subtitle={
                surahPayload
                  ? `${surahPayload.meta.nameTranslit} · ${surahPayload.ayahs.length} Ayahs available`
                  : 'Select an Ayah number'
              }
            >
              {surahPayload && surahPayload.ayahs.length > 0 && (
                <div className="space-y-4">
                  {/* Direct Numeric Input + Go */}
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      const requested = Number.parseInt(ayahJumpInput, 10);
                      if (!Number.isFinite(requested)) return;
                      const exactIdx = surahPayload.ayahs.findIndex(
                        (a) => a.numberInSurah === requested
                      );
                      if (exactIdx >= 0) {
                        void triggerSelectionHaptic();
                        jumpToAyahIndex(exactIdx);
                        setAyahJumperOpen(false);
                      } else {
                        triggerToast(
                          `Ayah ${requested} is outside the loaded range (1–${surahPayload.ayahs[surahPayload.ayahs.length - 1]?.numberInSurah || surahPayload.meta.ayahCount})`
                        );
                      }
                    }}
                    className="flex items-center gap-2"
                  >
                    <input
                      type="number"
                      inputMode="numeric"
                      min={1}
                      max={surahPayload.meta.ayahCount}
                      value={ayahJumpInput}
                      onChange={(e) => setAyahJumpInput(e.target.value)}
                      placeholder={`Enter Ayah (1–${surahPayload.meta.ayahCount})`}
                      className="flex-1 min-h-[46px] rounded-xl ilmizo-input px-3.5 text-sm font-bold tabular-nums"
                    />
                    <button
                      type="submit"
                      className="min-h-[46px] px-5 rounded-xl bg-[#14532D] text-[#FDE68A] text-xs font-extrabold active:scale-95 transition"
                    >
                      Go
                    </button>
                  </form>

                  {/* Contextual Landmark Jumps */}
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        void triggerSelectionHaptic();
                        jumpToAyahIndex(0);
                        setAyahJumperOpen(false);
                      }}
                      className="min-h-[36px] px-3 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-xs font-bold text-[var(--text-primary)] hover:border-[#14532D]/40 transition"
                    >
                      Ayah 1
                    </button>
                    {surahPayload.meta.number === 2 &&
                      surahPayload.ayahs.some((a) => a.numberInSurah === 255) && (
                        <button
                          type="button"
                          onClick={() => {
                            const idx = surahPayload.ayahs.findIndex((a) => a.numberInSurah === 255);
                            if (idx >= 0) {
                              void triggerSelectionHaptic();
                              jumpToAyahIndex(idx);
                              setAyahJumperOpen(false);
                            }
                          }}
                          className="min-h-[36px] px-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300/60 dark:border-amber-400/30 text-xs font-extrabold text-amber-900 dark:text-amber-200 transition"
                        >
                          255 · Ayat al-Kursi
                        </button>
                      )}
                    {surahPayload.meta.number === 18 &&
                      surahPayload.ayahs.some((a) => a.numberInSurah === 10) && (
                        <button
                          type="button"
                          onClick={() => {
                            const idx = surahPayload.ayahs.findIndex((a) => a.numberInSurah === 10);
                            if (idx >= 0) {
                              void triggerSelectionHaptic();
                              jumpToAyahIndex(idx);
                              setAyahJumperOpen(false);
                            }
                          }}
                          className="min-h-[36px] px-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-700/40 text-xs font-bold text-[#14532D] dark:text-emerald-200 transition"
                        >
                          Ayah 10 · First 10
                        </button>
                      )}
                    {surahPayload.ayahs.length > 1 && (
                      <button
                        type="button"
                        onClick={() => {
                          void triggerSelectionHaptic();
                          jumpToAyahIndex(surahPayload.ayahs.length - 1);
                          setAyahJumperOpen(false);
                        }}
                        className="min-h-[36px] px-3 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-xs font-bold text-[var(--text-primary)] hover:border-[#14532D]/40 transition"
                      >
                        Last Ayah ({surahPayload.ayahs[surahPayload.ayahs.length - 1]?.numberInSurah})
                      </button>
                    )}
                  </div>

                  {/* Responsive 5-Column Ayah Number Grid */}
                  <div className="grid grid-cols-5 sm:grid-cols-6 gap-2 max-h-60 overflow-y-auto pr-0.5">
                    {surahPayload.ayahs.map((ayah, idx) => {
                      const isCurrent = idx === activeAyahIdx;
                      return (
                        <button
                          key={ayah.numberInSurah}
                          type="button"
                          onClick={() => {
                            void triggerSelectionHaptic();
                            jumpToAyahIndex(idx);
                            setAyahJumperOpen(false);
                          }}
                          className={`min-h-[44px] rounded-xl text-xs font-extrabold tabular-nums transition active:scale-95 border ${
                            isCurrent
                              ? 'bg-[#14532D] text-[#FDE68A] border-[#D4AF37] shadow-xs'
                              : 'bg-[var(--bg-elevated)] text-[var(--text-primary)] border-[var(--border-subtle)] hover:border-[#14532D]/40'
                          }`}
                        >
                          {ayah.numberInSurah}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </BottomSheet>

            <div className="p-3.5">
              {loadingSurah ? (
                <div className="space-y-3" aria-busy="true" aria-label="Loading Surah">
                  <SkeletonList count={4} />
                </div>
              ) : surahPayload && (surahPayload.offlineUnavailable || surahPayload.ayahs.length === 0) ? (
                <div
                  className={`rounded-3xl border-2 border-[#D4AF37] p-6 text-center shadow-md space-y-4 ${
                    user.darkMode ? 'bg-[#0B291C] text-white' : 'bg-[#FFFDF7] text-slate-900'
                  }`}
                >
                  <div className="w-12 h-12 rounded-2xl bg-amber-400/20 border border-[#D4AF37] flex items-center justify-center mx-auto text-amber-500">
                    <BookOpen className="w-6 h-6" />
                  </div>
                  <div className="space-y-1">
                    <span className="inline-block px-3 py-0.5 rounded-full bg-amber-500/15 border border-amber-400/40 text-[11px] font-extrabold uppercase tracking-wider text-amber-600 dark:text-amber-300">
                      Offline Mode — Not Saved on Device
                    </span>
                    <h2 className="text-lg font-extrabold">
                      Surah {surahPayload.meta.number}: {surahPayload.meta.nameTranslit} ({surahPayload.meta.nameEnglish})
                    </h2>
                    <p
                      className={`text-xs leading-relaxed max-w-xs mx-auto ${
                        user.darkMode ? 'text-emerald-100/90' : 'text-slate-600'
                      }`}
                    >
                      Surah {surahPayload.meta.nameTranslit} ({surahPayload.meta.ayahCount} Ayahs) has not been downloaded to your offline storage yet. Connect to the internet once to cache its verified Uthmani text and audio.
                    </p>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-2 justify-center pt-1">
                    <button
                      type="button"
                      onClick={() => setSurahReloadTick((t) => t + 1)}
                      className="px-4 py-2.5 rounded-xl bg-[#14532D] text-white text-xs font-extrabold shadow-xs hover:bg-emerald-800 transition"
                    >
                      Retry Connection
                    </button>
                    <button
                      type="button"
                      onClick={() => setAdultRoute('quran_list')}
                      className="px-4 py-2.5 rounded-xl bg-amber-400 text-emerald-950 text-xs font-extrabold shadow-xs hover:bg-amber-300 transition"
                    >
                      Browse Offline-Ready Surahs
                    </button>
                  </div>
                </div>
              ) : (
                surahPayload &&
                currentAyah && (
                  <div className="space-y-3">
                    {/* 3-Mode Quran Reading Switcher: Card View | Mushaf (Reflowable Uthmani) | Study View */}
                    <div
                      role="tablist"
                      aria-label="Quran Reading Mode"
                      className="grid grid-cols-3 gap-1.5 p-1 rounded-2xl border bg-[var(--bg-surface)] border-[var(--border-subtle)] shadow-2xs"
                    >
                      {(
                        [
                          { id: 'card', label: 'Card View' },
                          { id: 'mushaf', label: 'Mushaf Mode' },
                          { id: 'study', label: 'Study View' },
                        ] as const
                      ).map((tab) => {
                        const active = readerViewMode === tab.id;
                        return (
                          <button
                            key={tab.id}
                            type="button"
                            role="tab"
                            aria-selected={active}
                            onClick={() => handleChangeReaderViewMode(tab.id)}
                            className={`min-h-[44px] rounded-xl text-xs font-extrabold transition ${
                              active
                                ? 'bg-[#14532D] text-amber-300 shadow-2xs'
                                : 'text-[var(--text-secondary)] hover:bg-emerald-500/10'
                            }`}
                          >
                            {tab.label}
                          </button>
                        );
                      })}
                    </div>

                    {readerViewMode === 'mushaf' ? (
                      <QuranMushafView
                        surahPayload={surahPayload}
                        activeAyahNumber={currentAyah.numberInSurah}
                        arabicFontScale={user.arabicFontScale || 2}
                        darkMode={user.darkMode}
                        language={language}
                        onSelectAyah={(ayahNum) => {
                          const idx = surahPayload.ayahs.findIndex(
                            (a) => a.numberInSurah === ayahNum
                          );
                          if (idx >= 0) setActiveAyahIdx(idx);
                          recordVerseRead(surahPayload.meta.number, ayahNum);
                        }}
                        onPlayAyahAudio={(ayah) =>
                          playQuranAyahAudio(
                            surahPayload.meta.number,
                            ayah.numberInSurah,
                            ayah.globalNumber
                          )
                        }
                        onToggleBookmarkAyah={(ayah) => {
                          toggleBookmark({
                            surahNumber: surahPayload.meta.number,
                            surahName: surahPayload.meta.nameTranslit,
                            ayahNumber: ayah.numberInSurah,
                            arabicSnippet: ayah.arabicUthmani.slice(0, 64),
                          });
                          triggerToast(
                            `Updated bookmark for ${surahPayload.meta.nameTranslit} ${surahPayload.meta.number}:${ayah.numberInSurah}`
                          );
                        }}
                        isAyahBookmarked={(ayahNum) =>
                          bookmarks.some(
                            (b) =>
                              b.surahNumber === surahPayload.meta.number &&
                              b.ayahNumber === ayahNum
                          )
                        }
                        onNavigateToSurahAyah={(nextSurah, nextAyah) =>
                          openSurahForReading(nextSurah, nextAyah)
                        }
                        onCreateReminderCard={(ayah) =>
                          openAyahInReminderStudio(ayah, surahPayload.meta)
                        }
                        onToast={triggerToast}
                      />
                    ) : readerViewMode === 'study' ? (
                      <div className="space-y-3">
                        <div className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                          <span className="font-extrabold text-[#14532D] dark:text-amber-300">
                            Study View · {surahPayload.meta.nameTranslit} ({surahPayload.ayahs.length} Ayahs)
                          </span>
                          <div className="flex items-center gap-1 bg-[var(--bg-subtle)] p-0.5 rounded-xl border border-[var(--border-subtle)]">
                            {(
                              [
                                { id: 'uthmani', label: 'Madani' },
                                { id: 'indopak', label: 'IndoPak' },
                              ] as const
                            ).map((opt) => (
                              <button
                                key={opt.id}
                                type="button"
                                aria-pressed={adultScriptStyle === opt.id}
                                onClick={() => setAdultScriptStyle(opt.id)}
                                className={`min-h-[32px] px-2.5 rounded-lg text-[11px] font-extrabold transition ${
                                  adultScriptStyle === opt.id
                                    ? 'bg-[#14532D] text-amber-300'
                                    : 'text-[var(--text-secondary)]'
                                }`}
                              >
                                {opt.label}
                              </button>
                            ))}
                          </div>
                        </div>
                        {surahPayload.ayahs
                          .slice(0, Math.max(40, activeAyahIdx + 12))
                          .map((ayah) => {
                            const saved = bookmarks.some(
                              (b) =>
                                b.surahNumber === surahPayload.meta.number &&
                                b.ayahNumber === ayah.numberInSurah
                            );
                            const isReciting = isAdultAyahHighlighted(ayah.numberInSurah);
                            return (
                              <div
                                key={ayah.numberInSurah}
                                ref={registerAdultAyahElement(ayah.numberInSurah)}
                                data-study-ayah={ayah.numberInSurah}
                                className={`rounded-3xl border p-4 space-y-2.5 shadow-2xs transition-all duration-300 ${
                                  isReciting
                                    ? 'ilmizo-ayah-playing bg-amber-50/70 dark:bg-emerald-950/70 text-[var(--text-primary)]'
                                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)]'
                                }`}
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <div className="flex items-center gap-2">
                                    <span className="text-xs font-extrabold text-amber-700 dark:text-amber-300 tabular-nums">
                                      {surahPayload.meta.number}:{ayah.numberInSurah}
                                    </span>
                                    {isReciting && (
                                      <span className="px-2 py-0.5 rounded-full bg-amber-400/25 border border-amber-400/60 text-[11px] font-extrabold text-amber-900 dark:text-amber-200 inline-flex items-center gap-1">
                                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                                        <span>Reciting</span>
                                      </span>
                                    )}
                                  </div>
                                  <div className="flex items-center gap-1.5">
                                    <button
                                      type="button"
                                      onClick={() =>
                                        playQuranAyahAudio(
                                          surahPayload.meta.number,
                                          ayah.numberInSurah,
                                          ayah.globalNumber
                                        )
                                      }
                                      className={`min-h-[40px] px-3 rounded-xl text-xs font-extrabold inline-flex items-center gap-1 transition ${
                                        isReciting
                                          ? 'bg-amber-400 text-emerald-950'
                                          : 'bg-[#14532D] text-white'
                                      }`}
                                    >
                                      <Volume2
                                        className={`w-3.5 h-3.5 ${
                                          isReciting ? 'text-emerald-950' : 'text-amber-300'
                                        }`}
                                      />
                                      <span>{isReciting ? 'Playing' : 'Play'}</span>
                                    </button>
                                    <BookmarkPopButton
                                      saved={saved}
                                      onToggle={() =>
                                        toggleBookmark({
                                          surahNumber: surahPayload.meta.number,
                                          surahName: surahPayload.meta.nameTranslit,
                                          ayahNumber: ayah.numberInSurah,
                                          arabicSnippet: ayah.arabicUthmani.slice(0, 64),
                                        })
                                      }
                                    />
                                  </div>
                                </div>
                                <p
                                  dir="rtl"
                                  lang="ar"
                                  className={`${getArabicScriptFontClass(adultScriptStyle)} text-2xl sm:text-3xl text-right`}
                                >
                                  {formatAyahTextForScript(ayah.arabicUthmani, adultScriptStyle)}
                                </p>
                                {ayah.transliteration && (
                                  <p className="text-xs italic text-emerald-800 dark:text-emerald-200">
                                    {ayah.transliteration}
                                  </p>
                                )}
                                <p className="text-sm leading-relaxed">
                                  {resolveText(ayah.translations, ayah.translations.en)}
                                </p>
                                {ayah.tafsirBrief && (
                                  <p className="text-xs text-slate-600 dark:text-emerald-100/80 border-t border-slate-100 dark:border-white/10 pt-2">
                                    <strong>Brief Tafsir:</strong> {ayah.tafsirBrief}
                                  </p>
                                )}
                              </div>
                            );
                          })}
                      </div>
                    ) : (
                  <div
                    ref={registerAdultAyahElement(currentAyah.numberInSurah)}
                    data-card-ayah={currentAyah.numberInSurah}
                    onTouchStart={(e) => {
                      const touch = e.touches[0];
                      if (touch) {
                        cardSwipeStartRef.current = { x: touch.clientX, y: touch.clientY };
                      }
                    }}
                    onTouchEnd={(e) => {
                      const start = cardSwipeStartRef.current;
                      cardSwipeStartRef.current = null;
                      const touch = e.changedTouches[0];
                      if (!start || !touch) return;
                      const dx = touch.clientX - start.x;
                      const dy = touch.clientY - start.y;
                      if (Math.abs(dx) >= 56 && Math.abs(dx) > Math.abs(dy) * 1.5) {
                        if (dx < 0 && activeAyahIdx < surahPayload.ayahs.length - 1) {
                          void triggerLightHaptic();
                          jumpToAyahIndex(activeAyahIdx + 1);
                        } else if (dx > 0 && activeAyahIdx > 0) {
                          void triggerLightHaptic();
                          jumpToAyahIndex(activeAyahIdx - 1);
                        }
                      }
                    }}
                    className={`rounded-3xl border p-3.5 sm:p-4 shadow-sm space-y-3.5 relative overflow-hidden transition-all duration-300 ${
                      isAdultAyahHighlighted(currentAyah.numberInSurah)
                        ? 'ilmizo-ayah-playing border-[#D4AF37]'
                        : 'border-[var(--border-subtle)]'
                    } ${
                      user.darkMode ? 'bg-[#0B291C] text-white' : 'bg-[var(--bg-surface)] text-slate-900'
                    }`}
                  >
                    {/* Sleek Compact Mushaf Verse Canvas (Arabic starts immediately at top) */}
                    <div
                      className={`rounded-2xl border px-3 py-3 text-center space-y-2 ${
                        user.darkMode
                          ? 'bg-gradient-to-b from-[#113626] to-[#0A2318] border-amber-400/25'
                          : 'bg-gradient-to-b from-[#FBF6E8] to-[#FFFDF9] border-[#E6D5A7]'
                      }`}
                    >
                      {/* Subtle Single-Line Surah & Ayah Header Strip with 1-Tap Ayah Jumper */}
                      <div className="flex items-center justify-between gap-2 pb-1.5 border-b border-amber-500/15 text-[11px] font-bold">
                        <span className="text-[#14532D] dark:text-amber-300 tracking-wide uppercase tabular-nums">
                          Surah {surahPayload.meta.number} · Juz {currentAyah.juzNumber || surahPayload.meta.juz}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            void triggerSelectionHaptic();
                            setAyahJumpInput(String(currentAyah.numberInSurah));
                            setAyahJumperOpen(true);
                          }}
                          className="inline-flex items-center gap-1 rounded-lg px-2 py-0.5 text-[11px] font-extrabold text-[#14532D] dark:text-amber-200 hover:bg-emerald-950/10 dark:hover:bg-white/10 transition tabular-nums"
                          aria-label="Open Quick Ayah Jumper"
                        >
                          <span>
                            Ayah {currentAyah.numberInSurah} of {surahPayload.meta.ayahCount}
                          </span>
                          <ChevronRight className="w-3 h-3 opacity-70" />
                        </button>
                      </div>

                      {/* Show Bismillah cleanly only at the opening Ayah (except Surah 1 & 9) */}
                      {surahPayload.meta.number !== 1 &&
                        surahPayload.meta.number !== 9 &&
                        currentAyah.numberInSurah === 1 && (
                          <p
                            dir="rtl"
                            className={`font-arabic text-xl font-bold pt-0.5 ${
                              user.darkMode ? 'text-amber-200' : 'text-emerald-950'
                            }`}
                          >
                            بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ
                          </p>
                        )}

                      {/* Interactive Color-Coded Tajweed + Word-by-Word Meaning View (Compact Sheet Mode) */}
                      <InteractiveTajweedAyahView
                        ayah={currentAyah}
                        surahNumber={surahPayload.meta.number}
                        fontScaleClass={fontScaleClass}
                        darkMode={user.darkMode}
                        compactHeader
                        onPlayAyahAudio={() =>
                          playQuranAyahAudio(
                            surahPayload.meta.number,
                            currentAyah.numberInSurah,
                            currentAyah.globalNumber
                          )
                        }
                      />
                    </div>

                    {/* Clean Transliteration & Translation */}
                    {showTranslation && (
                      <div className="space-y-2 text-left">
                        {currentAyah.transliteration && (
                          <p
                            className={`rounded-xl px-3 py-2 text-xs font-semibold italic leading-relaxed ${
                              user.darkMode
                                ? 'bg-white/5 text-emerald-200'
                                : 'bg-emerald-950/[0.04] text-emerald-900'
                            }`}
                          >
                            {currentAyah.transliteration}
                          </p>
                        )}
                        <p
                          className={`text-[15px] leading-relaxed px-0.5 ${
                            user.darkMode ? 'text-emerald-50' : 'text-slate-800'
                          }`}
                        >
                          <strong className="tabular-nums mr-1.5 text-[#14532D] dark:text-amber-300">
                            {currentAyah.numberInSurah}.
                          </strong>
                          {resolveText(currentAyah.translations, currentAyah.translations.en)}
                        </p>
                      </div>
                    )}

                    {/* Modern Single-Row Verse Utility Strip (Zero duplicate audio controls!) */}
                    {(() => {
                      const verseNoteCount = personalNotes.filter(
                        (n) =>
                          (n.surahNumber === surahPayload.meta.number &&
                            n.ayahNumber === currentAyah.numberInSurah) ||
                          n.surahReference?.includes(
                            `${surahPayload.meta.number}:${currentAyah.numberInSurah}`
                          )
                      ).length;
                      return (
                        <div className="flex items-center justify-between gap-1.5 pt-2 border-t border-[var(--divider)]">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <button
                              type="button"
                              onClick={() => setShowTafsir(!showTafsir)}
                              className={`min-h-[38px] px-2.5 rounded-xl text-xs font-extrabold inline-flex items-center gap-1.5 border transition active:scale-95 ${
                                showTafsir
                                  ? 'bg-[#14532D] text-amber-300 border-[#14532D]'
                                  : 'bg-[var(--bg-elevated)] text-[var(--text-primary)] border-[var(--border-subtle)]'
                              }`}
                            >
                              <BookOpen className="w-3.5 h-3.5 shrink-0" />
                              <span>{t('tafsir')}</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => {
                                toggleBookmark({
                                  surahNumber: surahPayload.meta.number,
                                  surahName: surahPayload.meta.nameTranslit,
                                  ayahNumber: currentAyah.numberInSurah,
                                  arabicSnippet: currentAyah.arabicUthmani,
                                });
                                triggerToast(
                                  isBookmarked
                                    ? 'Removed verse bookmark'
                                    : `Bookmarked ${surahPayload.meta.nameTranslit} ${surahPayload.meta.number}:${currentAyah.numberInSurah}`
                                );
                              }}
                              className={`min-h-[38px] px-2.5 rounded-xl text-xs font-extrabold inline-flex items-center gap-1.5 border transition active:scale-95 ${
                                isBookmarked
                                  ? 'bg-amber-400/25 text-amber-900 dark:text-amber-200 border-amber-400/60'
                                  : 'bg-[var(--bg-elevated)] text-[var(--text-primary)] border-[var(--border-subtle)]'
                              }`}
                            >
                              <Bookmark className="w-3.5 h-3.5 shrink-0" />
                              <span>{isBookmarked ? t('saved') : t('bookmark')}</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => setShowVerseNotes(!showVerseNotes)}
                              className={`min-h-[38px] px-2.5 rounded-xl text-xs font-extrabold inline-flex items-center gap-1.5 border transition active:scale-95 tabular-nums ${
                                showVerseNotes
                                  ? 'bg-[#14532D] text-amber-300 border-[#14532D]'
                                  : 'bg-[var(--bg-elevated)] text-[var(--text-primary)] border-[var(--border-subtle)]'
                              }`}
                            >
                              <FileText className="w-3.5 h-3.5 shrink-0" />
                              <span>Notes{verseNoteCount > 0 ? ` (${verseNoteCount})` : ''}</span>
                            </button>
                          </div>

                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              type="button"
                              onClick={() => openAyahInReminderStudio(currentAyah, surahPayload.meta)}
                              title="Create Shareable Reminder Card"
                              aria-label="Create Shareable Reminder Card"
                              className="w-9 h-9 rounded-xl bg-amber-400/20 hover:bg-amber-400/35 text-amber-900 dark:text-amber-200 border border-amber-400/45 flex items-center justify-center transition active:scale-95"
                            >
                              <Sparkles className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                handleCopyText(
                                  `${currentAyah.arabicUthmani}\n"${resolveText(
                                    currentAyah.translations,
                                    currentAyah.translations.en
                                  )}"\n— Quran ${surahPayload.meta.nameTranslit} (${surahPayload.meta.number}:${currentAyah.numberInSurah})`,
                                  `Copied ${surahPayload.meta.nameTranslit} ${surahPayload.meta.number}:${currentAyah.numberInSurah}`
                                )
                              }
                              title="Share / Copy Ayah"
                              aria-label="Share or Copy Ayah"
                              className="w-9 h-9 rounded-xl bg-[var(--bg-elevated)] hover:bg-emerald-950/10 text-[var(--text-primary)] border border-[var(--border-subtle)] flex items-center justify-center transition active:scale-95"
                            >
                              <Share2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      );
                    })()}

                    {showTafsir && (
                      <div
                        className={`rounded-2xl border p-3 text-xs space-y-1 ${
                          user.darkMode
                            ? 'bg-black/30 border-emerald-700/40 text-emerald-100'
                            : 'bg-emerald-950/[0.04] border-emerald-900/15 text-slate-700'
                        }`}
                      >
                        <p className="font-bold text-amber-600 dark:text-amber-400">Tafsir & Reflection</p>
                        <p className="leading-relaxed">{currentAyah.tafsirBrief}</p>
                      </div>
                    )}

                    {showVerseNotes && (
                      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)] p-3 text-xs space-y-2.5">
                        <form
                          onSubmit={(e) => {
                            e.preventDefault();
                            if (!newVerseNoteBody.trim()) return;
                            addPersonalNote(
                              `${surahPayload.meta.nameTranslit} ${surahPayload.meta.number}:${currentAyah.numberInSurah}`,
                              newVerseNoteBody.trim(),
                              `${surahPayload.meta.nameTranslit} ${surahPayload.meta.number}:${currentAyah.numberInSurah}`,
                              surahPayload.meta.number,
                              currentAyah.numberInSurah
                            );
                            setNewVerseNoteBody('');
                            triggerToast('Saved reflection note for this Ayah');
                          }}
                          className="flex gap-2"
                        >
                          <input
                            type="text"
                            value={newVerseNoteBody}
                            onChange={(e) => setNewVerseNoteBody(e.target.value)}
                            placeholder={`Write a personal reflection on ${surahPayload.meta.nameTranslit} ${surahPayload.meta.number}:${currentAyah.numberInSurah}...`}
                            className="flex-1 rounded-xl ilmizo-input px-3 py-2 text-xs"
                          />
                          <button
                            type="submit"
                            className="px-3.5 py-2 rounded-xl bg-[#14532D] text-white font-extrabold text-xs shrink-0"
                          >
                            Save
                          </button>
                        </form>
                        {personalNotes
                          .filter(
                            (n) =>
                              (n.surahNumber === surahPayload.meta.number &&
                                n.ayahNumber === currentAyah.numberInSurah) ||
                              n.surahReference?.includes(
                                `${surahPayload.meta.number}:${currentAyah.numberInSurah}`
                              )
                          )
                          .map((note) => (
                            <div
                              key={note.id}
                              className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-2.5 flex items-start justify-between gap-2"
                            >
                              <div>
                                <p className="font-bold text-[#14532D] dark:text-amber-300 text-[11px]">
                                  {note.surahReference || note.title} · {note.createdAt}
                                </p>
                                <p className="text-[var(--text-secondary)] mt-0.5">{note.body}</p>
                              </div>
                              <button
                                type="button"
                                onClick={() => deletePersonalNote(note.id)}
                                className="text-[var(--text-muted)] hover:text-rose-500 p-1"
                                title="Delete Note"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          ))}
                      </div>
                    )}

                    {/* Clean Prev / Next Ayah Navigation Bar with 1-Tap Jumper */}
                    <div className="flex items-center gap-2.5 pt-1">
                      <button
                        type="button"
                        disabled={activeAyahIdx === 0}
                        aria-label="Previous Ayah"
                        onClick={() => {
                          void triggerLightHaptic();
                          jumpToAyahIndex(activeAyahIdx - 1);
                        }}
                        className="min-h-[44px] px-3.5 rounded-2xl bg-[var(--bg-elevated)] hover:bg-emerald-950/10 border border-[var(--border-subtle)] disabled:opacity-35 inline-flex items-center gap-1.5 text-xs font-extrabold text-[var(--text-primary)] transition active:scale-95 shrink-0"
                      >
                        <ArrowLeft className="w-4 h-4" />
                        <span>Prev</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          void triggerSelectionHaptic();
                          setAyahJumpInput(String(currentAyah.numberInSurah));
                          setAyahJumperOpen(true);
                        }}
                        className="flex-1 min-h-[44px] px-2 rounded-2xl hover:bg-[var(--bg-elevated)] text-center space-y-1 min-w-0 transition"
                        aria-label="Jump to any Ayah in this Surah"
                      >
                        <div className="h-1.5 rounded-full bg-emerald-100 dark:bg-white/15 overflow-hidden">
                          <div
                            className="h-full bg-[#14532D] dark:bg-amber-400 rounded-full transition-all"
                            style={{
                              width: `${((activeAyahIdx + 1) / Math.max(1, surahPayload.ayahs.length)) * 100}%`,
                            }}
                          />
                        </div>
                        <p className="text-[11px] font-bold tabular-nums text-[var(--text-muted)] truncate">
                          Ayah {currentAyah.numberInSurah} / {surahPayload.meta.ayahCount} · Tap to jump
                        </p>
                      </button>
                      <button
                        type="button"
                        disabled={activeAyahIdx >= surahPayload.ayahs.length - 1}
                        aria-label="Next Ayah"
                        onClick={() => {
                          void triggerLightHaptic();
                          jumpToAyahIndex(activeAyahIdx + 1);
                        }}
                        className="min-h-[44px] px-3.5 rounded-2xl bg-[#14532D] hover:bg-emerald-800 text-white disabled:opacity-35 inline-flex items-center gap-1.5 text-xs font-extrabold transition active:scale-95 shrink-0"
                      >
                        <span>Next</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Tarteel-Style AI Tajweed & Harakat Recitation Check */}
                    <div
                      className="rounded-2xl border p-3 space-y-2.5 bg-[var(--bg-elevated)] border-[var(--border-subtle)]"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <p
                            className={`text-xs font-extrabold ${
                              user.darkMode ? 'text-white' : 'text-slate-900'
                            }`}
                          >
                            AI Tajweed & Harakat Coach
                          </p>
                          <p
                            className={`text-[11px] tabular-nums ${
                              user.darkMode ? 'text-emerald-200' : 'text-slate-600'
                            }`}
                          >
                            {(() => {
                              const q = canUseAiTajweedCheck(
                                user,
                                getLocalDateKeyWithOffset(0, new Date())
                              );
                              return q.limit === null
                                ? 'Unlimited Ayah checks active'
                                : `${q.remaining}/${q.limit} free checks left today`;
                            })()}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setShowAdultTajweedCoach((prev) => !prev)}
                          className="px-3 min-h-[40px] rounded-xl bg-[#14532D] text-white text-xs font-extrabold flex items-center gap-1.5"
                        >
                          <Mic className="w-3.5 h-3.5 text-amber-300" />
                          <span>{showAdultTajweedCoach ? 'Hide Mic' : 'Check Recitation'}</span>
                        </button>
                      </div>

                      {showAdultTajweedCoach && (
                        <div className="space-y-2.5 pt-1 border-t border-emerald-950/10">
                          <div className="flex flex-wrap items-center gap-2">
                            <button
                              type="button"
                              onClick={() => void handleToggleAdultMic()}
                              className={`px-3.5 min-h-[44px] rounded-xl text-xs font-extrabold flex items-center gap-1.5 transition ${
                                adultMicActive
                                  ? 'bg-rose-600 text-white'
                                  : 'bg-[#22C55E] text-emerald-950'
                              }`}
                            >
                              {adultMicActive ? (
                                <>
                                  <Square className="w-3.5 h-3.5 fill-current" />
                                  <span>Stop Recording</span>
                                </>
                              ) : (
                                <>
                                  <Mic className="w-3.5 h-3.5" />
                                  <span>Recite Ayah</span>
                                </>
                              )}
                            </button>

                            {adultRecUrl && !adultMicActive && (
                              <button
                                type="button"
                                onClick={() =>
                                  audioManager.playAudioUrl({
                                    id: `adult-rec-${currentAyah.numberInSurah}`,
                                    url: adultRecUrl,
                                  })
                                }
                                className="px-3 min-h-[44px] rounded-xl bg-amber-100 text-amber-950 text-xs font-extrabold flex items-center gap-1.5"
                              >
                                <Play className="w-3.5 h-3.5" />
                                <span>Play Mine</span>
                              </button>
                            )}

                            {adultHasBlob && !adultMicActive && (
                              <button
                                type="button"
                                disabled={adultTajweedLoading}
                                onClick={() =>
                                  void handleRunAdultAiTajweed(
                                    currentAyah.arabicUthmani,
                                    currentAyah.transliteration
                                  )
                                }
                                className="px-3.5 min-h-[44px] rounded-xl bg-[#14532D] hover:bg-emerald-800 disabled:opacity-60 text-white text-xs font-extrabold flex items-center gap-1.5"
                              >
                                {adultTajweedLoading ? (
                                  <>
                                    <Loader2 className="w-3.5 h-3.5 animate-spin text-amber-300" />
                                    <span>Analyzing…</span>
                                  </>
                                ) : (
                                  <>
                                    <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                                    <span>Analyze Tajweed</span>
                                  </>
                                )}
                              </button>
                            )}
                          </div>

                          {adultTajweedError && (
                            <p className="text-xs font-semibold text-rose-600">
                              {adultTajweedError}
                            </p>
                          )}

                          {adultTajweedResult && (
                            <div className="rounded-xl bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-subtle)] p-3 space-y-2.5">
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-xs font-extrabold text-[#14532D] dark:text-amber-300">
                                  {adultTajweedResult.accuracyLabel}
                                </span>
                                <span className="text-sm font-black tabular-nums text-[#14532D] dark:text-emerald-300">
                                  {adultTajweedResult.overallScore}%
                                </span>
                              </div>
                              {adultTajweedResult.wordFeedback.length > 0 && (
                                <div dir="rtl" className="flex flex-wrap gap-1.5">
                                  {adultTajweedResult.wordFeedback.map((wf, idx) => (
                                    <div
                                      key={`${wf.word}-${idx}`}
                                      className={`rounded-xl border px-2 py-1 text-center ${
                                        wf.status === 'correct'
                                          ? 'bg-emerald-50 dark:bg-emerald-900/40 border-emerald-300 dark:border-emerald-700 text-emerald-950 dark:text-emerald-100'
                                          : wf.status === 'harakat_issue'
                                          ? 'bg-amber-50 dark:bg-amber-900/30 border-amber-300 dark:border-amber-700 text-amber-950 dark:text-amber-100'
                                          : 'bg-rose-50 dark:bg-rose-900/30 border-rose-300 dark:border-rose-700 text-rose-900 dark:text-rose-100'
                                      }`}
                                    >
                                      <p className="font-arabic text-lg font-bold">{wf.word}</p>
                                      <p dir="ltr" className="text-[11px] font-semibold">
                                        {wf.note}
                                      </p>
                                    </div>
                                  ))}
                                </div>
                              )}
                              <p className="text-xs font-semibold text-[var(--text-primary)]">
                                {adultTajweedResult.feedbackSummary}
                              </p>
                              <p className="text-xs font-bold text-[#14532D] dark:text-emerald-300">
                                Makhraj Tip: {adultTajweedResult.makhrajTip}
                              </p>
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    <VerifiedSourceFooter
                      source={surahPayload.verification.source}
                      reference={surahPayload.verification.reference}
                      reviewer={surahPayload.verification.reviewer}
                    />
                  </div>
                    )}
                  </div>
                )
              )}
            </div>

            {/* Persistent Floating Sticky Quran Audio Dock (pinned cleanly above Bottom Nav across Card, Mushaf & Study views) */}
            {!loadingSurah &&
              surahPayload &&
              !surahPayload.offlineUnavailable &&
              surahPayload.ayahs.length > 0 && (
                <QuranAdvancedAudioPlayerBar
                  floatingDock
                  surahPayload={surahPayload}
                  activeAyahIdx={activeAyahIdx}
                  onSelectAyahIdx={(idx) => setActiveAyahIdx(idx)}
                  onTriggerToast={triggerToast}
                />
              )}
          </div>
        );
      }

      case 'hifz': {
        const completedCount = hifzPlans.filter((p) => p.status === 'completed').length;
        const pct = Math.round((completedCount / 114) * 100);
        const totalMemorizedAyahs = hifzPlans.reduce((acc, p) => acc + p.memorizedAyahs, 0);
        const totalRevisionsLogged = revisionItems.reduce((acc, r) => acc + r.attemptsCount, 0);
        const adultPlusUnlocked = isAdultPlusActive(user);
        const wordByWordUnlocked = canAccessWordByWordHifzStudio(user);
        const defaultHifzSurahs = new Set([1, 2, 3, 4, 67, 103, 108, 109, 110, 112, 113, 114]);
        const customHifzCount = hifzPlans.filter((p) => !defaultHifzSurahs.has(p.surahNumber)).length;

        const toggleRevealCard = (id: string) => {
          setRevealedCardIds((prev) =>
            prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
          );
        };

        return (
          <div className="pb-24 bg-[var(--bg-app)] text-[var(--text-primary)] min-h-full transition-colors">
            {/* Screen 4: Hifz Mastery Studio */}
            <div className="bg-gradient-to-b from-[#0F3826] to-[#14532D] text-white rounded-b-[28px] pb-4 shadow-md">
              <MobileStatusBar light />
              <div className="flex items-center justify-between px-4 pt-1 pb-3">
                <ScreenBackButton variant="dark" />
                <h1 className="text-lg font-extrabold">Hifz Mastery</h1>
                <button
                  type="button"
                  onClick={() => {
                    setActiveRecallBlur(!activeRecallBlur);
                    setRevealedCardIds([]);
                    triggerToast(
                      !activeRecallBlur
                        ? 'Active Recall Blur ON: Tap blurred Arabic to test memory'
                        : 'Active Recall Blur OFF'
                    );
                  }}
                  className={`px-3 h-9 rounded-full flex items-center gap-1 text-xs font-extrabold border transition ${
                    activeRecallBlur
                      ? 'bg-amber-400 text-emerald-950 border-amber-300'
                      : 'bg-white/10 text-amber-300 border-white/15'
                  }`}
                  title="Toggle Active Recall Blur"
                >
                  {activeRecallBlur ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  <span>{activeRecallBlur ? 'Blur ON' : 'Recall'}</span>
                </button>
              </div>

              <div className="mx-4 grid grid-cols-3 gap-1.5 bg-black/25 p-1 rounded-full">
                {(['My Hifz', 'Revision', 'Stats'] as const).map((tName) => (
                  <button
                    key={tName}
                    type="button"
                    onClick={() => setHifzTab(tName)}
                    className={`min-h-[38px] py-1.5 rounded-full text-xs font-extrabold transition ${
                      hifzTab === tName
                        ? 'bg-amber-400 text-emerald-950 shadow-xs'
                        : 'text-emerald-100 hover:bg-white/10'
                    }`}
                  >
                    {tName}
                  </button>
                ))}
              </div>
            </div>

            <div className="px-4 pt-4 space-y-4">
              {/* Namaz Top-10 Surahs Mastery & Auto Spaced Revision Queue */}
              <NamazSurahMasteryCard
                onPracticeWithAiCoach={(surahNum) =>
                  setHomeRecitationModal({ open: true, surahNumber: surahNum })
                }
                onToast={triggerToast}
              />

              {/* Progress Overview Card */}
              <div className="rounded-3xl bg-[var(--bg-surface)] p-4 shadow-xs border border-[var(--border-subtle)] space-y-3.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <div className="min-w-0">
                      <p className="text-sm font-extrabold text-[var(--text-primary)]">
                        Progress Overview
                      </p>
                      <p className="text-xs text-[var(--text-secondary)]">
                        Spaced-repetition review schedule
                      </p>
                    </div>
                    <InfoDisclosure
                      label="SRS Info"
                      sheetTitle="How Hifz Spaced Repetition Works"
                      sheetSubtitle="Honest self-assessment scheduling stored privately on your device."
                    >
                      <p>
                        Ilmizo uses a self-assessment spaced-repetition schedule (not automated AI
                        recitation grading). After reciting from memory, rate your own fluency:
                      </p>
                      <ul className="list-disc pl-5 space-y-1">
                        <li>
                          <strong>Needs Work:</strong> Reschedules review in 1 day.
                        </li>
                        <li>
                          <strong>Good:</strong> Expands interval by ×1.8.
                        </li>
                        <li>
                          <strong>Fluent:</strong> Expands interval by ×2.5.
                        </li>
                      </ul>
                      <p>
                        All Hifz plans and revision attempts stay 100% private on this device with
                        zero cloud tracking.
                      </p>
                    </InfoDisclosure>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {canUndoHifz && (
                      <button
                        type="button"
                        onClick={() => {
                          undoLastHifzAction();
                          triggerToast('Undid last Hifz change');
                        }}
                        className="min-h-[36px] text-xs font-extrabold text-amber-900 dark:text-amber-200 bg-amber-100 dark:bg-amber-500/20 border border-amber-300 dark:border-amber-400/40 px-2.5 py-1 rounded-full flex items-center gap-1"
                        title="Undo last Hifz action"
                      >
                        <RotateCcw className="w-3 h-3" />
                        <span>Undo</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setShowNewHifzForm(!showNewHifzForm)}
                      className="min-h-[36px] text-xs font-extrabold text-[#14532D] dark:text-emerald-200 bg-emerald-50 dark:bg-emerald-900/40 border border-emerald-200 dark:border-emerald-700/50 px-3 py-1 rounded-full flex items-center gap-1"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>{showNewHifzForm ? 'Close' : 'Add Plan'}</span>
                    </button>
                  </div>
                </div>

                {showNewHifzForm && (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      const alreadyTracked = hifzPlans.some(
                        (p) => p.surahNumber === newHifzSurahNum
                      );
                      if (!alreadyTracked && !canAddCustomHifzPlan(user, customHifzCount)) {
                        openAdultPaywall(
                          `Free plan includes 12 starter Surahs + ${FREE_CUSTOM_HIFZ_LIMIT} custom Surah plan. Unlock unlimited custom Hifz targets across all 114 Surahs with Adult Quran Plus (₹99/yr).`
                        );
                        return;
                      }
                      addHifzPlan(
                        newHifzSurahNum,
                        newHifzDailyTarget,
                        `Ayahs ${newHifzStartAyah}-${newHifzEndAyah}`
                      );
                      setShowNewHifzForm(false);
                      const sMeta = ALL_114_SURAHS.find((s) => s.number === newHifzSurahNum);
                      triggerToast(
                        `Saved ${sMeta?.nameTranslit || 'Surah'} (Ayahs ${newHifzStartAyah}-${newHifzEndAyah}) to Hifz Plan`
                      );
                    }}
                    className="rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-3.5 space-y-2.5"
                  >
                    <p className="text-xs font-extrabold text-[var(--text-primary)]">
                      Create / Update Surah & Ayah Range Target
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <SelectSheetField
                        title="Select Surah for Hifz Plan"
                        ariaLabel="Hifz Surah"
                        variant="compact"
                        searchable
                        searchPlaceholder="Search Surah…"
                        className="w-full"
                        value={String(newHifzSurahNum)}
                        onChange={(val) => {
                          const sNum = Number(val);
                          setNewHifzSurahNum(sNum);
                          const meta = ALL_114_SURAHS.find((s) => s.number === sNum);
                          setNewHifzStartAyah(1);
                          setNewHifzEndAyah(meta?.ayahCount || 7);
                        }}
                        options={ALL_114_SURAHS.map((s) => ({
                          value: String(s.number),
                          label: `${s.number}. ${s.nameTranslit}`,
                          subtitle: s.nameEnglish,
                          badge: `${s.ayahCount} ayahs`,
                        }))}
                      />
                      <SelectSheetField
                        title="Daily Memorization Target"
                        ariaLabel="Daily Ayah target"
                        variant="compact"
                        className="w-full"
                        value={String(newHifzDailyTarget)}
                        onChange={(val) => setNewHifzDailyTarget(Number(val))}
                        options={[
                          { value: '3', label: '3 Ayahs / day', subtitle: 'Gentle steady pace' },
                          { value: '5', label: '5 Ayahs / day', badge: 'Recommended' },
                          { value: '10', label: '10 Ayahs / day', subtitle: 'Focused study' },
                          { value: '15', label: '15 Ayahs / day', subtitle: 'Intensive revision' },
                        ]}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <label className="text-xs font-bold text-[var(--text-secondary)]">
                        Start Ayah
                        <input
                          type="number"
                          min={1}
                          value={newHifzStartAyah}
                          onChange={(e) => setNewHifzStartAyah(Math.max(1, Number(e.target.value)))}
                          className="mt-1 w-full min-h-[40px] rounded-xl ilmizo-input px-2.5 py-1.5 text-xs font-bold tabular-nums"
                        />
                      </label>
                      <label className="text-xs font-bold text-[var(--text-secondary)]">
                        End Ayah
                        <input
                          type="number"
                          min={newHifzStartAyah}
                          value={newHifzEndAyah}
                          onChange={(e) =>
                            setNewHifzEndAyah(Math.max(newHifzStartAyah, Number(e.target.value)))
                          }
                          className="mt-1 w-full min-h-[40px] rounded-xl ilmizo-input px-2.5 py-1.5 text-xs font-bold tabular-nums"
                        />
                      </label>
                    </div>
                    <button
                      type="submit"
                      className="w-full min-h-[44px] py-2 rounded-xl bg-[#14532D] hover:bg-emerald-800 text-white text-xs font-extrabold transition"
                    >
                      Save Hifz Plan
                    </button>
                  </form>
                )}

                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-3xl font-extrabold text-[var(--text-primary)] tabular-nums">
                      {completedCount} / 114
                    </p>
                    <p className="text-xs text-[var(--text-secondary)] mt-0.5">{t('surahs_completed')}</p>
                  </div>
                  <div className="w-16 h-16 rounded-full border-[5px] border-amber-400 flex items-center justify-center font-extrabold text-sm text-[var(--text-primary)] tabular-nums shadow-inner">
                    {pct}%
                  </div>
                </div>

                {(() => {
                  const dueRev =
                    revisionItems.find((r) => r.dueStatus === 'overdue') ||
                    revisionItems.find((r) => r.dueStatus === 'due_today') ||
                    revisionItems[0];
                  const targetSurah = dueRev?.surahNumber || 2;
                  const parsedRange = dueRev
                    ? parseHifzAyahRange(
                        dueRev.ayahRange,
                        ALL_114_SURAHS.find((s) => s.number === targetSurah)?.ayahCount || 286
                      )
                    : { startAyah: 255, endAyah: 255 };
                  const targetAyah = dueRev?.startAyah || parsedRange.startAyah;
                  return (
                    <button
                      type="button"
                      onClick={() => openSurahForReading(targetSurah, targetAyah)}
                      className="w-full min-h-[56px] rounded-2xl bg-[#14532D] text-white p-3.5 flex items-center justify-between hover:bg-emerald-800 transition shadow-sm"
                    >
                      <div className="flex items-center gap-3 text-left">
                        <div className="w-9 h-9 rounded-xl bg-amber-400/20 text-amber-300 flex items-center justify-center">
                          <BookOpen className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-sm font-extrabold">
                            Practice Loop · {t('continue_hifz')}
                          </p>
                          <p className="text-xs text-emerald-200">
                            {dueRev ? formatRevisionReference(dueRev) : 'Al-Baqarah · Ayah 255'}
                          </p>
                        </div>
                      </div>
                      <ArrowRight className="w-5 h-5 text-white" />
                    </button>
                  );
                })()}
              </div>

              {/* Phase 10 Interactive Word-by-Word Hifz Active Recall Panel (Adult Quran Plus) */}
              {wordByWordUnlocked ? (
                <WordByWordHifzRevealPanel surahPayload={surahPayload} />
              ) : (
                <div className="rounded-3xl bg-[var(--bg-surface)] border border-amber-400/50 p-4 shadow-xs space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <p className="text-[11px] font-extrabold uppercase tracking-wider text-amber-700 dark:text-amber-300 flex items-center gap-1">
                        <Lock className="w-3 h-3" />
                        <span>Adult Quran Plus · ₹99/yr</span>
                      </p>
                      <h3 className="text-sm font-extrabold text-[var(--text-primary)] mt-0.5">
                        Word-by-Word Hifz Active Recall Studio
                      </h3>
                    </div>
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    Hide and reveal Arabic words one by one inside any Ayah to test exact word-order memorization. Included with Adult Quran Plus (₹99/yr) & Family Plus (₹199/yr).
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      openAdultPaywall(
                        'Unlock Word-by-Word Hifz Studio, unlimited custom Surah plans, 600+ Core Quranic words, and retention analytics with Adult Quran Plus (₹99/yr · 7-Day Free Trial).'
                      )
                    }
                    className="w-full min-h-[44px] rounded-2xl bg-[#14532D] hover:bg-emerald-800 text-white text-xs font-extrabold transition"
                  >
                    Start 7-Day Free Trial · Unlock Hifz Studio
                  </button>
                </div>
              )}

              {hifzTab === 'Revision' ? (
                <div className="space-y-2.5">
                  {activeRecallBlur && (
                    <div className="rounded-2xl bg-amber-50 dark:bg-amber-500/15 border border-amber-300 dark:border-amber-400/35 px-3.5 py-2.5 text-xs font-bold text-amber-950 dark:text-amber-200">
                      Active Recall Mode is ON. Recite from memory, tap the blurred verse to verify, then grade yourself honestly.
                    </div>
                  )}
                  {revisionItems.map((rev) => {
                    const surahMeta = ALL_114_SURAHS.find((s) => s.number === rev.surahNumber);
                    const isBlurred = activeRecallBlur && !revealedCardIds.includes(rev.id);
                    const parsedRange = parseHifzAyahRange(
                      rev.ayahRange,
                      surahMeta?.ayahCount || 286
                    );
                    const targetStartAyah = rev.startAyah || parsedRange.startAyah;
                    return (
                      <div
                        key={rev.id}
                        className="rounded-2xl bg-[var(--bg-surface)] p-4 shadow-xs border border-[var(--border-subtle)] space-y-2.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div>
                            <h3 className="text-sm font-bold text-[var(--text-primary)]">
                              {formatRevisionReference(rev)}
                            </h3>
                            <p className="text-xs text-[var(--text-secondary)]">
                              {rev.dueDate} · {rev.attemptsCount} logged · {rev.dueStatus.replace('_', ' ')}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => openSurahForReading(rev.surahNumber, targetStartAyah)}
                            className="min-h-[36px] text-xs font-extrabold text-[#14532D] dark:text-amber-300 bg-emerald-50 dark:bg-emerald-900/40 border border-emerald-200 dark:border-emerald-700/50 px-3 py-1 rounded-full hover:brightness-95 transition shrink-0"
                          >
                            Practice
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => toggleRevealCard(rev.id)}
                          className="w-full rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-3 flex items-center justify-between"
                        >
                          <span className="text-xs font-bold text-[var(--text-muted)]">
                            {isBlurred ? 'Tap to reveal Surah prompt' : 'Surah Calligraphic Prompt'}
                          </span>
                          <span
                            className={`font-arabic text-xl font-bold text-[#14532D] dark:text-amber-300 transition ${
                              isBlurred ? 'blur-xs select-none' : ''
                            }`}
                          >
                            {surahMeta?.nameArabic || 'سورة'}
                          </span>
                        </button>

                        <div className="grid grid-cols-3 gap-2">
                          {(['Needs Work', 'Good', 'Fluent'] as const).map((rating) => (
                            <button
                              key={rating}
                              type="button"
                              onClick={() => {
                                recordRevisionAttempt(rev.id, rating);
                                triggerToast(`Self-assessed "${rating}" for ${rev.surahName}`);
                              }}
                              className="min-h-[40px] py-2 rounded-xl bg-[var(--bg-elevated)] hover:bg-[#14532D] hover:text-white border border-[var(--border-subtle)] text-xs font-bold text-[var(--text-primary)] transition"
                            >
                              {rating}
                            </button>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : hifzTab === 'Stats' ? (
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="rounded-2xl bg-[var(--bg-surface)] p-4 border border-[var(--border-subtle)] shadow-2xs">
                      <p className="text-xs font-bold text-[var(--text-secondary)]">Memorized Ayahs</p>
                      <p className="text-2xl font-extrabold text-[var(--text-primary)] tabular-nums mt-1">
                        {totalMemorizedAyahs}
                      </p>
                      <p className="text-[11px] text-[var(--text-muted)] mt-0.5">
                        Across {hifzPlans.length} tracked Surahs
                      </p>
                    </div>
                    <div className="rounded-2xl bg-[var(--bg-surface)] p-4 border border-[var(--border-subtle)] shadow-2xs">
                      <p className="text-xs font-bold text-[var(--text-secondary)]">Revision Sessions</p>
                      <p className="text-2xl font-extrabold text-[var(--text-primary)] tabular-nums mt-1">
                        {totalRevisionsLogged}
                      </p>
                      <p className="text-[11px] text-[var(--text-muted)] mt-0.5">
                        Recorded self-assessments
                      </p>
                    </div>
                  </div>
                  {adultPlusUnlocked ? (
                    <div className="rounded-3xl bg-[var(--bg-surface)] p-4 border border-[var(--border-subtle)] shadow-2xs space-y-2.5">
                      <h3 className="text-xs font-extrabold text-[var(--text-primary)]">
                        Retention Strength Breakdown (Self-Reported)
                      </h3>
                      {(['Fluent', 'Good', 'Needs Work'] as const).map((strength) => {
                        const count = revisionItems.filter((r) => r.lastSelfReport === strength).length;
                        return (
                          <div key={strength} className="flex items-center justify-between text-xs">
                            <span className="font-bold text-[var(--text-secondary)]">
                              {strength}
                            </span>
                            <span className="font-extrabold text-[#14532D] dark:text-amber-300 tabular-nums">
                              {count} Surahs
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="rounded-3xl bg-gradient-to-br from-[#0F3826] to-[#14532D] text-white p-4 shadow-md border border-amber-400/40 space-y-2">
                      <p className="text-[11px] font-extrabold uppercase tracking-wider text-amber-300 flex items-center gap-1">
                        <Lock className="w-3 h-3" />
                        <span>Adult Quran Plus · ₹99/yr</span>
                      </p>
                      <h3 className="text-sm font-extrabold">
                        Retention Strength & Weak-Surah Analytics
                      </h3>
                      <p className="text-xs text-emerald-100 leading-relaxed">
                        See which Surahs are Fluent vs. Needs Work across your spaced-repetition history with Adult Quran Plus (₹99/yr · 7-Day Free Trial).
                      </p>
                      <button
                        type="button"
                        onClick={() =>
                          openAdultPaywall(
                            'Unlock Retention Strength Analytics, Word-by-Word Hifz Studio, and Full 600+ Core Quranic Vocabulary with Adult Quran Plus (₹99/yr).'
                          )
                        }
                        className="w-full min-h-[44px] rounded-2xl bg-amber-400 hover:bg-amber-300 text-emerald-950 text-xs font-extrabold transition"
                      >
                        Unlock Hifz Analytics · 7-Day Free Trial
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="space-y-2">
                  <div className="flex items-center justify-between px-1">
                    <h3 className="text-sm font-extrabold text-[var(--text-primary)]">Surah Progress</h3>
                    <span className="text-xs font-bold text-[var(--text-muted)]">
                      Tap +1 to log memorized Ayah
                    </span>
                  </div>
                  <div className="bg-[var(--bg-surface)] rounded-3xl border border-[var(--border-subtle)] divide-y divide-[var(--divider)] shadow-xs overflow-hidden">
                    {hifzPlans.map((plan) => {
                      const surahMeta = ALL_114_SURAHS.find((s) => s.number === plan.surahNumber);
                      const isBlurred =
                        activeRecallBlur && !revealedCardIds.includes(`plan_${plan.surahNumber}`);
                      const isConfirmingReset = confirmResetSurahNum === plan.surahNumber;
                      return (
                        <div
                          key={plan.surahNumber}
                          className="p-3.5 flex items-center justify-between gap-3"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <button
                              type="button"
                              onClick={() => toggleRevealCard(`plan_${plan.surahNumber}`)}
                              className={`font-arabic text-lg text-[#14532D] dark:text-amber-300 font-bold w-12 text-center transition shrink-0 ${
                                isBlurred ? 'blur-xs select-none' : ''
                              }`}
                            >
                              {surahMeta?.nameArabic || 'سورة'}
                            </button>
                            <div className="min-w-0">
                              <h4 className="text-sm font-extrabold text-[var(--text-primary)] truncate">
                                {plan.surahName}
                              </h4>
                              <p className="text-xs text-[var(--text-secondary)] tabular-nums">
                                {plan.memorizedAyahs}/{plan.totalAyahs} Ayahs · Range{' '}
                                {plan.startAyah || 1}-{plan.endAyah || plan.totalAyahs} ·{' '}
                                {(plan.memorizationState || plan.status).replace('_', ' ')}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            {isConfirmingReset ? (
                              <>
                                <button
                                  type="button"
                                  onClick={() => {
                                    resetHifzPlan(plan.surahNumber);
                                    setConfirmResetSurahNum(null);
                                    triggerToast(`Reset ${plan.surahName} progress to 0`);
                                  }}
                                  className="min-h-[34px] px-2.5 rounded-lg bg-rose-600 text-white text-xs font-extrabold"
                                >
                                  Reset
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmResetSurahNum(null)}
                                  className="min-h-[34px] px-2.5 rounded-lg bg-[var(--bg-elevated)] text-[var(--text-secondary)] text-xs font-bold"
                                >
                                  Cancel
                                </button>
                              </>
                            ) : (
                              <>
                                {plan.memorizedAyahs > 0 && (
                                  <button
                                    type="button"
                                    onClick={() => setConfirmResetSurahNum(plan.surahNumber)}
                                    title="Reset Surah Hifz Progress"
                                    className="w-9 h-9 rounded-full flex items-center justify-center text-[var(--text-muted)] hover:text-rose-500 hover:bg-rose-500/10"
                                  >
                                    <RotateCcw className="w-3.5 h-3.5" />
                                  </button>
                                )}
                                {plan.status === 'completed' ? (
                                  <div className="flex items-center gap-2">
                                    <span className="text-xs font-bold text-[var(--text-secondary)] tabular-nums">
                                      {plan.memorizedAyahs}/{plan.totalAyahs}
                                    </span>
                                    <div className="w-7 h-7 rounded-full bg-[#14532D] text-white flex items-center justify-center">
                                      <Check className="w-3.5 h-3.5" />
                                    </div>
                                  </div>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      updateHifzProgress(plan.surahNumber, plan.memorizedAyahs + 1)
                                    }
                                    className="min-h-[36px] flex items-center gap-1.5 text-xs font-extrabold text-[#14532D] dark:text-emerald-200 bg-emerald-50 dark:bg-emerald-900/40 border border-emerald-300 dark:border-emerald-700/60 px-3 py-1 rounded-full tabular-nums active:scale-95 transition"
                                  >
                                    <span>
                                      {plan.memorizedAyahs}/{plan.totalAyahs}
                                    </span>
                                    <span className="text-emerald-700 dark:text-amber-300">+1</span>
                                  </button>
                                )}
                              </>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Dedicated Interactive Surah Memorization Check */}
              <SurahMemorizationCheckCard
                defaultSurahNumber={user.lastRead.surahNumber || 112}
                reciterName={user.reciterName || 'Mishary Rashid Alafasy'}
                onCompleteCheck={(summary) => {
                  triggerToast(
                    `${summary.surahName} Check: ${summary.accuracyPct}% (${summary.solidCount}/${summary.totalChecked} solid)`
                  );
                }}
              />
            </div>
          </div>
        );
      }

      case 'salah': {
        const salahHistory = computeSalahHistoricalSummary(salahRecords, new Date());
        const last7Days = salahHistory.last7Days;
        const nextPrayerHero = computeNextPrayerState(
          prayerTimings,
          new Date(),
          activeSalahPrayers
        );
        const loggedTodayCount = (
          ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'] as PrayerName[]
        ).filter((pName) => {
          const st = activeSalahPrayers[pName];
          return st === 'prayed_on_time' || st === 'prayed' || st === 'qaza' || st === 'excused';
        }).length;

        const remindersEnabledCount = (
          ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'] as PrayerName[]
        ).filter((p) => prayerRemindersMap[p]).length;

        return (
          <div className="pb-[calc(6.75rem+env(safe-area-inset-bottom))] lg:pb-12 bg-[var(--bg-app)] text-[var(--text-primary)] min-h-full overflow-x-hidden transition-colors">
            {/* Flagship Emerald Mosque-Arch Salah & Guides Header */}
            <FlagshipScreenHeader
              bannerOpacity="vibrant"
              title={
                salahSubView === 'tracker'
                  ? 'Salah Tracker'
                  : salahSubView === 'prayer_guide'
                  ? t('prayer_guide')
                  : salahSubView === 'wudu_guide'
                  ? t('wudu_guide')
                  : t('salah') || 'Salah'
              }
              subtitle={
                salahSubView === 'overview'
                  ? 'Pray • Track • Be Closer to Allah'
                  : `${user.city} · ${hijriLabel}`
              }
              rightSlot={
                <button
                  type="button"
                  onClick={() => {
                    void triggerSelectionHaptic();
                    setShowSalahCalcConfig(true);
                  }}
                  className="min-w-[44px] min-h-[44px] w-11 h-11 rounded-full bg-[#082B1B]/75 border border-[#DFB958]/70 hover:bg-white/10 text-[#FDE68A] flex items-center justify-center active:scale-95 transition"
                  title="Calculation Method & Asr School Settings"
                  aria-label="Open Prayer Calculation Method Settings"
                >
                  <Settings className="w-4 h-4" />
                </button>
              }
            >
              {/* Worship Hub 4-Tab Golden Pill Switcher (Salah | Qibla | Tasbih | Calendar) */}
              <WorshipHubTabs activeRoute="salah" onSelectRoute={setAdultRoute} variant="dark" />

              {/* Interactive Date Selector Pill (shown inside Salah Tracker drill-down) */}
              {salahSubView === 'tracker' && (
                <div className="flex items-center justify-between text-xs font-bold text-[#FEF3C7] bg-[#051E13]/75 border border-[#DFB958]/25 rounded-full px-2.5 py-1">
                  <button
                    type="button"
                    onClick={() => {
                      void triggerSelectionHaptic();
                      setSalahDayOffset((d) => d - 1);
                    }}
                    className="min-w-[36px] min-h-[36px] rounded-full hover:bg-white/10 flex items-center justify-center transition"
                    aria-label="Previous Day"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="tabular-nums tracking-tight">{activeSalahDateLabel}</span>
                  <button
                    type="button"
                    disabled={salahDayOffset >= 0}
                    onClick={() => {
                      void triggerSelectionHaptic();
                      setSalahDayOffset((d) => Math.min(0, d + 1));
                    }}
                    className="min-w-[36px] min-h-[36px] rounded-full hover:bg-white/10 disabled:opacity-30 flex items-center justify-center transition"
                    aria-label="Next Day"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </FlagshipScreenHeader>

            {/* Native BottomSheet for Prayer Calculation Method & Madhhab */}
            <BottomSheet
              open={showSalahCalcConfig}
              onClose={() => setShowSalahCalcConfig(false)}
              title="Prayer Timing Method & Madhhab"
              subtitle={`Timings for ${user.city}, ${user.country} · ${
                isLiveTimingsSynced ? 'Aladhan Live Sync' : 'Offline Preset'
              }`}
            >
              <div className="space-y-4">
                <div className="space-y-2">
                  <p className="text-xs font-extrabold text-[var(--text-primary)]">
                    Calculation Convention
                  </p>
                  <div className="space-y-1.5">
                    {PRAYER_CALCULATION_METHODS.map((m) => {
                      const active = (user.prayerCalculationMethod || 1) === m.id;
                      return (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => {
                            updateUser({
                              prayerCalculationMethod: m.id as 1 | 2 | 3 | 4,
                            });
                            triggerToast(`Prayer method set to ${m.label}`);
                          }}
                          className={`w-full min-h-[46px] px-3.5 py-2.5 rounded-2xl border text-left flex items-center justify-between gap-2 text-xs font-extrabold transition ${
                            active
                              ? 'bg-[#14532D] text-white border-[#D4AF37]'
                              : 'bg-[var(--bg-elevated)] text-[var(--text-primary)] border-[var(--border-subtle)]'
                          }`}
                        >
                          <span>{m.label}</span>
                          {active && <Check className="w-4 h-4 text-amber-300 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-2 pt-2 border-t border-[var(--divider)]">
                  <p className="text-xs font-extrabold text-[var(--text-primary)]">
                    Asr Juristic School
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { id: 0 as const, label: 'Standard', desc: 'Shafi, Maliki, Hanbali' },
                      { id: 1 as const, label: 'Hanafi', desc: 'Later shadow ratio' },
                    ].map((sch) => {
                      const active = (user.prayerAsrSchool ?? 1) === sch.id;
                      return (
                        <button
                          key={sch.id}
                          type="button"
                          onClick={() => {
                            updateUser({ prayerAsrSchool: sch.id });
                            triggerToast(`Asr school set to ${sch.label}`);
                          }}
                          className={`min-h-[54px] p-3 rounded-2xl border text-left transition ${
                            active
                              ? 'bg-[#14532D] text-white border-[#D4AF37]'
                              : 'bg-[var(--bg-elevated)] text-[var(--text-primary)] border-[var(--border-subtle)]'
                          }`}
                        >
                          <p className="text-xs font-extrabold">{sch.label}</p>
                          <p className={`text-[11px] ${active ? 'text-emerald-200' : 'text-[var(--text-muted)]'}`}>
                            {sch.desc}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </BottomSheet>

            {/* Dedicated Salah Reminder & Azan Alerts BottomSheet */}
            <BottomSheet
              open={salahReminderSheetOpen}
              onClose={() => setSalahReminderSheetOpen(false)}
              title="Salah Reminders & Azan Alerts"
              subtitle={`${user.city}, ${user.country} · ${remindersEnabledCount}/5 prayers active`}
            >
              <div className="space-y-4 pb-2">
                {/* Per-Prayer 1-Tap Reminder Toggles */}
                <div className="space-y-2">
                  <p className="text-xs font-extrabold text-[var(--text-primary)]">
                    Daily Prayer Alerts
                  </p>
                  <div className="space-y-1.5">
                    {(['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'] as PrayerName[]).map((pName) => {
                      const active = prayerRemindersMap[pName];
                      return (
                        <button
                          key={pName}
                          type="button"
                          onClick={() => {
                            void triggerSelectionHaptic();
                            toggleSinglePrayerReminder(pName);
                          }}
                          className={`w-full min-h-[48px] px-3.5 py-2.5 rounded-2xl border flex items-center justify-between gap-3 text-left transition ${
                            active
                              ? 'bg-[#EAF5E4] dark:bg-emerald-950/60 border-[#8CC184] dark:border-emerald-600/60'
                              : 'bg-[var(--bg-elevated)] border-[var(--border-subtle)]'
                          }`}
                        >
                          <div>
                            <p className="text-sm font-extrabold text-[var(--text-primary)]">
                              {pName}
                            </p>
                            <p className="text-xs text-[var(--text-secondary)] tabular-nums">
                              {formatPrayerTime12h(prayerTimings[pName])}
                            </p>
                          </div>
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-extrabold ${
                              active
                                ? 'bg-[#14532D] text-[#FDE68A]'
                                : 'bg-[var(--bg-surface)] text-[var(--text-muted)] border border-[var(--border-subtle)]'
                            }`}
                          >
                            {active ? 'On' : 'Off'}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Full Native Azan Notification Scheduler */}
                <NativeApkAndAzanNotificationStudio
                  prayerTimes24h={prayerTimings}
                  city={user.city || 'Jamshedpur'}
                  hijriDate={hijriLabel}
                  onTriggerToast={triggerToast}
                />

                {/* 1-Tap OEM Battery-Guard Wizard */}
                <button
                  type="button"
                  onClick={() => {
                    void triggerSelectionHaptic();
                    setSalahReminderSheetOpen(false);
                    setBatteryGuardOpen(true);
                  }}
                  className="w-full min-h-[54px] rounded-2xl bg-[var(--bg-surface)] border border-[#DFB958]/60 px-4 py-3 flex items-center justify-between gap-3 text-left active:scale-[0.99] transition"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold text-[#14532D] dark:text-[#FDE68A]">
                      Adhan Alarm Battery-Guard Wizard
                    </p>
                    <p className="text-xs text-[var(--text-secondary)] truncate mt-0.5">
                      Prevent Xiaomi, Samsung, Vivo &amp; Oppo from silencing Fajr alerts
                    </p>
                  </div>
                  <span className="min-h-[34px] px-3 rounded-full bg-gradient-to-b from-[#FDE073] to-[#F5B935] text-[#112A1E] text-xs font-extrabold inline-flex items-center shrink-0">
                    Fix Alerts
                  </span>
                </button>
              </div>
            </BottomSheet>

            <div className="px-4 pt-4 space-y-3.5 max-w-4xl mx-auto">
              {salahSubView === 'overview' ? (
                <>
                  <SalahHubOverview
                    prayerTimings={prayerTimings}
                    activeSalahPrayers={activeSalahPrayers}
                    nextPrayer={nextPrayerHero.nextPrayer}
                    countdownLabel={nextPrayerHero.countdownLabel}
                    isRolloverToTomorrow={nextPrayerHero.isRolloverToTomorrow}
                    loggedTodayCount={loggedTodayCount}
                    remindersEnabledCount={remindersEnabledCount}
                    isNextPrayerReminderOn={prayerRemindersMap[nextPrayerHero.nextPrayer]}
                    onTogglePrayer={(pName) => {
                      togglePrayerStatus(activeSalahDateKey, pName);
                      const wasDone =
                        activeSalahPrayers[pName] === 'prayed_on_time' ||
                        activeSalahPrayers[pName] === 'prayed';
                      triggerToast(
                        wasDone ? `${pName} unmarked for today` : `MashaAllah! ${pName} logged today`
                      );
                    }}
                    onOpenSalahTracker={() => setSalahSubView('tracker')}
                    onOpenQibla={() => setAdultRoute('qibla')}
                    onOpenTasbih={() => setAdultRoute('tasbih')}
                    onOpenReminders={() => setSalahReminderSheetOpen(true)}
                    onQuickNotifyNextPrayer={() => {
                      if (!prayerRemindersMap[nextPrayerHero.nextPrayer]) {
                        toggleSinglePrayerReminder(nextPrayerHero.nextPrayer);
                      }
                      setSalahReminderSheetOpen(true);
                    }}
                  />
                  <SalahFocusModeCard
                    nextPrayer={nextPrayerHero.nextPrayer}
                    countdownLabel={nextPrayerHero.countdownLabel}
                    isNextPrayerLogged={
                      activeSalahPrayers[nextPrayerHero.nextPrayer] === 'prayed_on_time' ||
                      activeSalahPrayers[nextPrayerHero.nextPrayer] === 'prayed'
                    }
                    onMarkPrayerLogged={(pName) => {
                      const alreadyDone =
                        activeSalahPrayers[pName] === 'prayed_on_time' ||
                        activeSalahPrayers[pName] === 'prayed';
                      if (!alreadyDone) {
                        togglePrayerStatus(activeSalahDateKey, pName);
                      }
                    }}
                    onToast={triggerToast}
                  />
                  <SalahKhushuExplorerCard
                    language={user.language}
                    reciterName={user.reciterName}
                    onToast={triggerToast}
                  />
                </>
              ) : salahSubView === 'tracker' ? (
                <>
                  {/* Quick Return to Main Salah Overview */}
                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        void triggerSelectionHaptic();
                        setSalahSubView('overview');
                      }}
                      className="min-h-[40px] px-3.5 rounded-full bg-[var(--bg-surface)] border border-[#EAE0CA] dark:border-[var(--border-subtle)] text-xs font-extrabold text-[#14532D] dark:text-[#FDE68A] inline-flex items-center gap-1.5 active:scale-95 transition"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span>Back to Salah</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        void triggerSelectionHaptic();
                        setSalahReminderSheetOpen(true);
                      }}
                      className="min-h-[40px] px-3.5 rounded-full bg-[#EAF5E4] dark:bg-emerald-900/50 border border-[#9CD08E] dark:border-emerald-700/50 text-xs font-extrabold text-[#14532D] dark:text-[#FDE68A] inline-flex items-center gap-1.5 active:scale-95 transition"
                    >
                      <span>Reminders ({remindersEnabledCount}/5)</span>
                    </button>
                  </div>

                  {/* 7-Day & 30-Day Consistency Strip */}
                  <div className="rounded-[22px] bg-[var(--bg-surface)] px-4 py-3.5 shadow-[0_3px_12px_rgba(20,55,35,0.04)] dark:shadow-none border border-[#EAE0CA] dark:border-[var(--border-subtle)] space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <span className="text-sm font-extrabold text-[var(--text-primary)]">
                          7-Day Log
                        </span>
                        <span className="text-xs text-[var(--text-secondary)] ml-2 tabular-nums">
                          {salahHistory.weeklyPrayedCount}/35 week · {salahHistory.monthlyPrayedCount}/150 in 30d
                        </span>
                      </div>
                      <InfoDisclosure
                        label="Method"
                        sheetTitle="Prayer Timings & Local Log"
                        sheetSubtitle={`${user.city}, ${user.country}`}
                      >
                        <p>
                          Timings are calculated for <strong>{user.city}</strong> using{' '}
                          <strong>
                            {PRAYER_CALCULATION_METHODS.find(
                              (m) => m.id === (user.prayerCalculationMethod || 1)
                            )?.label || 'Karachi'}
                          </strong>{' '}
                          ({(user.prayerAsrSchool ?? 1) === 1 ? 'Hanafi Asr' : 'Standard Asr'}).
                        </p>
                        <p>
                          Your self-reported prayer log and excused-day entries are stored privately
                          on your device and never leave your phone.
                        </p>
                      </InfoDisclosure>
                    </div>
                    <div className="grid grid-cols-7 gap-1">
                      {last7Days.map((d) => (
                        <button
                          key={d.key}
                          type="button"
                          onClick={() => {
                            void triggerSelectionHaptic();
                            setSalahDayOffset(d.offset);
                          }}
                          className={`min-h-[54px] flex flex-col items-center justify-center gap-1 py-1.5 rounded-2xl transition ${
                            salahDayOffset === d.offset
                              ? 'bg-[#EDF5E4] dark:bg-emerald-900/50 ring-1 ring-[#14532D] dark:ring-[#DFB958]'
                              : 'hover:bg-[var(--bg-elevated)]'
                          }`}
                        >
                          <span className="text-[11px] font-bold text-[var(--text-muted)]">
                            {d.dayLabel}
                          </span>
                          <span
                            className={`w-7 h-7 rounded-full text-xs font-extrabold flex items-center justify-center tabular-nums ${
                              d.doneCount === 5
                                ? 'bg-[#14532D] text-[#FEF3C7]'
                                : d.doneCount > 0
                                ? 'bg-[#FEF3C7] dark:bg-amber-500/20 text-[#92400E] dark:text-[#FDE68A]'
                                : 'bg-[var(--bg-elevated)] text-[var(--text-muted)]'
                            }`}
                          >
                            {d.doneCount}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* 5 Daily Prayer Cards */}
                  <div className="space-y-2.5">
                    {(() => {
                      const nextPrayerState = nextPrayerHero;
                      return (
                        [
                          { name: 'Fajr' as PrayerName, time: prayerTimings.Fajr, icon: 'crescent' },
                          { name: 'Dhuhr' as PrayerName, time: prayerTimings.Dhuhr, icon: 'sun' },
                          { name: 'Asr' as PrayerName, time: prayerTimings.Asr, icon: 'sun' },
                          { name: 'Maghrib' as PrayerName, time: prayerTimings.Maghrib, icon: 'crescent' },
                          { name: 'Isha' as PrayerName, time: prayerTimings.Isha, icon: 'moon' },
                        ] as const
                      ).map((p) => {
                        const status: PrayerStatus = activeSalahPrayers[p.name] || 'pending';
                        const isDone = status === 'prayed_on_time' || status === 'prayed';
                        const statusLabel =
                          status === 'prayed_on_time'
                            ? 'On Time'
                            : status === 'prayed'
                            ? 'Prayed'
                            : status === 'qaza'
                            ? 'Qaza'
                            : status === 'excused'
                            ? 'Excused'
                            : 'Log';
                        const isNextPendingToday =
                          salahDayOffset === 0 &&
                          !nextPrayerState.isRolloverToTomorrow &&
                          nextPrayerState.nextPrayer === p.name &&
                          status === 'pending';
                        const isNextTomorrowRollover =
                          salahDayOffset === 0 &&
                          nextPrayerState.isRolloverToTomorrow &&
                          p.name === 'Fajr';
                        const highlightPrayer = isNextPendingToday || isNextTomorrowRollover;

                        return (
                          <div
                            key={p.name}
                            className={`w-full rounded-[20px] px-4 py-3.5 flex items-center justify-between gap-2.5 transition ${
                              highlightPrayer
                                ? 'bg-gradient-to-r from-[#FFFDF2] via-[#FFFFFF] to-[#FEF7DF] dark:from-[#123123] dark:via-[#0F2A1E] dark:to-[#133223] border-[1.6px] border-[#DFB958] shadow-[0_4px_16px_rgba(212,175,55,0.16)] dark:shadow-none'
                                : 'bg-[var(--bg-surface)] border border-[#EAE0CA] dark:border-[var(--border-subtle)] shadow-[0_3px_12px_rgba(20,55,35,0.04)] dark:shadow-none'
                            }`}
                          >
                            <button
                              type="button"
                              onClick={() => togglePrayerStatus(activeSalahDateKey, p.name)}
                              className="flex items-center gap-3.5 text-left flex-1 min-w-0"
                            >
                              <div
                                className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 ${
                                  isDone
                                    ? 'bg-[#D3E7C2] dark:bg-emerald-900/60 text-[#14532D] dark:text-emerald-200'
                                    : 'bg-[#FEF3C7] dark:bg-amber-500/15 text-[#B45309] dark:text-[#FDE68A]'
                                }`}
                              >
                                {p.icon === 'sun' ? (
                                  <Sun className="w-5 h-5" />
                                ) : (
                                  <Moon className="w-5 h-5" />
                                )}
                              </div>
                              <div className="min-w-0">
                                <div className="flex items-center gap-1.5 flex-wrap">
                                  <p className="text-[15px] font-extrabold text-[var(--text-primary)] leading-tight">
                                    {p.name}
                                  </p>
                                  {isNextPendingToday && (
                                    <span className="px-1.5 py-0.5 rounded-full bg-[#FEF3C7] dark:bg-amber-500/20 text-[#92400E] dark:text-[#FDE68A] text-[11px] font-extrabold leading-none tabular-nums whitespace-nowrap">
                                      {nextPrayerState.countdownLabel.replace(' left', '')}
                                    </span>
                                  )}
                                  {isNextTomorrowRollover && (
                                    <span className="px-1.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-900/40 text-[#14532D] dark:text-emerald-200 text-[11px] font-extrabold leading-none whitespace-nowrap">
                                      Next
                                    </span>
                                  )}
                                </div>
                                <p className="text-xs font-medium text-[var(--text-secondary)] mt-0.5 tabular-nums whitespace-nowrap">
                                  {p.time}
                                </p>
                              </div>
                            </button>

                            <div className="flex items-center gap-2 shrink-0">
                              <SelectSheetField
                                title={`${p.name} Prayer Status`}
                                subtitle={`Update status for ${activeSalahDateKey}`}
                                ariaLabel={`${p.name} status`}
                                variant="inline"
                                value={status}
                                onChange={(val) =>
                                  setPrayerStatusExplicit(
                                    activeSalahDateKey,
                                    p.name,
                                    val as PrayerStatus
                                  )
                                }
                                options={[
                                  { value: 'pending', label: 'Pending', subtitle: 'Not logged yet' },
                                  { value: 'prayed_on_time', label: 'On Time', subtitle: 'Prayed within its time' },
                                  { value: 'prayed', label: 'Prayed', subtitle: 'Completed' },
                                  { value: 'qaza', label: 'Qaza', subtitle: 'Made up after time' },
                                  { value: 'excused', label: 'Excused', subtitle: 'Exempt (streak protected)' },
                                ]}
                              />

                              <SalahStatusButton
                                active={isDone || status === 'qaza' || status === 'excused'}
                                label={statusLabel}
                                ariaLabel={`Toggle ${p.name} (${statusLabel})`}
                                activeClassName={
                                  isDone
                                    ? 'bg-[#14532D] border-[#14532D] text-white'
                                    : status === 'qaza'
                                    ? 'bg-amber-500 border-amber-500 text-emerald-950'
                                    : 'bg-purple-600 border-purple-600 text-white'
                                }
                                onClick={() => togglePrayerStatus(activeSalahDateKey, p.name)}
                              />
                            </div>
                          </div>
                        );
                      });
                    })()}
                  </div>

                  {/* Phase 11 Complete Salah Guides, Madhhab Selector & Women's Excused Prayer Mode */}
                  <SalahCompleteGuideAndExcusedPanel
                    activeDateKey={activeSalahDateKey}
                    onTriggerToast={triggerToast}
                  />

                  {/* Native Azan Notification Scheduler & Home-Screen Salah Widget Studio */}
                  <NativeApkAndAzanNotificationStudio
                    prayerTimes24h={prayerTimings}
                    city={user.city || 'Jamshedpur'}
                    hijriDate={hijriLabel}
                    onTriggerToast={triggerToast}
                  />

                  {/* Prayer Guide & Wudu Guide Cards at Bottom */}
                  <div className="grid grid-cols-2 gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        void triggerSelectionHaptic();
                        setSalahSubView('prayer_guide');
                      }}
                      className="min-h-[76px] rounded-[20px] bg-[var(--bg-surface)] p-3.5 border border-[#EAE0CA] dark:border-[var(--border-subtle)] shadow-[0_3px_12px_rgba(20,55,35,0.04)] dark:shadow-none text-left flex items-center gap-3 hover:border-[#DFB958] active:scale-[0.98] transition"
                    >
                      <div className="w-11 h-11 rounded-2xl bg-[#EDF5E4] dark:bg-emerald-900/50 border border-[#D7E6C7] dark:border-emerald-700/40 text-[#14532D] dark:text-[#FDE68A] flex items-center justify-center shrink-0">
                        <BookOpen className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-extrabold text-[var(--text-primary)] leading-tight truncate">
                          {t('prayer_guide')}
                        </p>
                        <p className="text-xs text-[var(--text-secondary)] mt-0.5 truncate">
                          Step by step · Audio
                        </p>
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        void triggerSelectionHaptic();
                        setSalahSubView('wudu_guide');
                      }}
                      className="min-h-[76px] rounded-[20px] bg-[var(--bg-surface)] p-3.5 border border-[#EAE0CA] dark:border-[var(--border-subtle)] shadow-[0_3px_12px_rgba(20,55,35,0.04)] dark:shadow-none text-left flex items-center gap-3 hover:border-[#DFB958] active:scale-[0.98] transition"
                    >
                      <div className="w-11 h-11 rounded-2xl bg-[#FEF3C7] dark:bg-amber-500/15 border border-[#F5D68A]/70 dark:border-amber-500/30 text-[#B45309] dark:text-[#FDE68A] flex items-center justify-center shrink-0">
                        <Sparkles className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-extrabold text-[var(--text-primary)] leading-tight truncate">
                          {t('wudu_guide')}
                        </p>
                        <p className="text-xs text-[var(--text-secondary)] mt-0.5 truncate">
                          Prophetic steps
                        </p>
                      </div>
                    </button>
                  </div>
                </>
              ) : (
                <div className="space-y-3">
                  <button
                    type="button"
                    onClick={() => {
                      void triggerSelectionHaptic();
                      setSalahSubView('tracker');
                    }}
                    className="min-h-[44px] px-3.5 rounded-full bg-[var(--bg-surface)] border border-[#EAE0CA] dark:border-[var(--border-subtle)] text-xs font-extrabold text-[#14532D] dark:text-[#FDE68A] inline-flex items-center gap-1.5 shadow-2xs active:scale-95 transition"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back to Daily Salah Tracker</span>
                  </button>
                  {(salahSubView === 'prayer_guide' ? SALAH_STEPS : WUDU_STEPS).map((s: any) => (
                    <div
                      key={s.step}
                      className="rounded-[22px] bg-[var(--bg-surface)] p-4 shadow-[0_3px_12px_rgba(20,55,35,0.04)] dark:shadow-none border border-[#EAE0CA] dark:border-[var(--border-subtle)] space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2.5">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className="w-8 h-8 rounded-full bg-[#D3E7C2] dark:bg-emerald-900/60 text-[#14532D] dark:text-emerald-200 text-xs font-extrabold inline-flex items-center justify-center shrink-0 tabular-nums">
                            {s.step}
                          </span>
                          <span className="text-sm font-extrabold text-[var(--text-primary)] truncate">
                            {s.title}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          {s.arabic && (
                            <span className="font-arabic text-xl text-[#14532D] dark:text-[#FDE68A] font-bold">
                              {s.arabic}
                            </span>
                          )}
                          {s.arabic && (
                            <button
                              type="button"
                              onClick={() => {
                                speakArabicOrPlayAudio(undefined, s.arabic);
                                triggerToast('Playing Arabic pronunciation');
                              }}
                              className="min-w-[40px] min-h-[40px] w-10 h-10 rounded-full bg-[#EDF5E4] dark:bg-emerald-900/50 text-[#14532D] dark:text-[#FDE68A] flex items-center justify-center active:scale-95 transition"
                              title="Listen to Arabic pronunciation"
                              aria-label={`Listen to step ${s.step} Arabic pronunciation`}
                            >
                              <Volume2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </div>
                      {s.transliteration && (
                        <p className="text-xs font-semibold text-[#14532D] dark:text-emerald-300 italic">
                          {s.transliteration}
                        </p>
                      )}
                      <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                        {s.meaning || s.desc}
                      </p>
                    </div>
                  ))}
                  <VerifiedSourceFooter
                    source={
                      salahSubView === 'prayer_guide'
                        ? 'Sahih al-Bukhari (Book of Adhan / Sifat as-Salah) & Sahih Muslim'
                        : 'Quran 5:6 & Sahih al-Bukhari 159 (Hadith of Humran on Prophetic Wudu)'
                    }
                    reference="Verified Sunni Fiqh & Hadith Compendium"
                  />
                </div>
              )}
            </div>
          </div>
        );
      }

      case 'duas': {
        const categories = [
          {
            id: 'morning_evening',
            title: 'Morning & Evening',
            sub: 'Daily protection',
            tone: 'gold' as const,
            icon: Sun,
          },
          {
            id: 'eating',
            title: 'Before Eating',
            sub: 'Blessed meals',
            tone: 'emerald' as const,
            icon: Heart,
          },
          {
            id: 'after_eating',
            title: 'After Eating',
            sub: 'Gratitude to Allah',
            tone: 'emerald' as const,
            icon: Sparkles,
          },
          {
            id: 'travel',
            title: 'Travel',
            sub: 'Safe journey',
            tone: 'emerald' as const,
            icon: Compass,
          },
          {
            id: 'sleep',
            title: 'Sleep',
            sub: 'Peaceful rest',
            tone: 'gold' as const,
            icon: Moon,
          },
          {
            id: 'family',
            title: 'Family',
            sub: 'For loved ones',
            tone: 'gold' as const,
            icon: User,
          },
          {
            id: 'health',
            title: 'Health',
            sub: 'Healing & strength',
            tone: 'emerald' as const,
            icon: Heart,
          },
          {
            id: 'all',
            title: 'All Duas',
            sub: 'Full verified archive',
            tone: 'emerald' as const,
            icon: BookOpen,
          },
        ];

        const getCategoryDuaCount = (catId: string) => {
          if (catId === 'all') return VERIFIED_DUAS.length;
          if (catId === 'after_eating') {
            return VERIFIED_DUAS.filter((d) => d.id === 'dua_after_eating' || d.category === 'eating').length;
          }
          return VERIFIED_DUAS.filter((d) => d.category === catId).length;
        };

        const displayedDuas = VERIFIED_DUAS.filter((d) => {
          if (duaTab === 'Favorites' && !favoriteDuaIds.includes(d.id)) return false;
          if (selectedDuaCategory && selectedDuaCategory !== 'all') {
            if (selectedDuaCategory === 'after_eating') {
              if (d.id !== 'dua_after_eating' && d.category !== 'eating') return false;
            } else if (selectedDuaCategory === 'eating') {
              if (d.category !== 'eating') return false;
            } else if (d.category !== selectedDuaCategory) {
              return false;
            }
          }
          if (duaSearch.trim()) {
            const q = duaSearch.toLowerCase();
            return (
              d.title.toLowerCase().includes(q) ||
              d.transliteration.toLowerCase().includes(q) ||
              d.translations.en.toLowerCase().includes(q)
            );
          }
          return true;
        });

        return (
          <div className="pb-[calc(6.75rem+env(safe-area-inset-bottom))] lg:pb-12 bg-[var(--bg-app)] text-[var(--text-primary)] min-h-full overflow-x-clip transition-colors">
            {/* Screen 6: Calm Editorial Duas & Guided Adhkar Library */}
            <FlagshipScreenHeader
              bannerOpacity="vibrant"
              title={t('duas')}
              subtitle={deepUi.duasSubtitle}
              rightSlot={
                <button
                  type="button"
                  onClick={() => {
                    void triggerSelectionHaptic();
                    setDuaTab('Favorites');
                  }}
                  className="min-w-[44px] min-h-[44px] w-11 h-11 rounded-full bg-[#082B1B]/75 border border-[#DFB958]/70 hover:bg-white/10 flex items-center justify-center text-[#FDE68A] active:scale-95 transition"
                  title="Saved Duas"
                  aria-label="Open Saved Favorite Duas"
                >
                  <Sparkles className="w-4 h-4" />
                </button>
              }
            >
              <div className="grid grid-cols-3 gap-1.5 bg-[#051E13]/80 border border-[#DFB958]/25 p-1 rounded-full">
                {(['Categories', 'Daily', 'Favorites'] as const).map((tName) => (
                  <button
                    key={tName}
                    type="button"
                    onClick={() => {
                      void triggerSelectionHaptic();
                      setDuaTab(tName);
                      if (tName !== 'Categories') setSelectedDuaCategory(null);
                    }}
                    className={`min-h-[38px] py-1.5 rounded-full text-xs font-extrabold transition active:scale-95 whitespace-nowrap ${
                      duaTab === tName
                        ? 'bg-gradient-to-b from-[#FDE073] via-[#F5B935] to-[#E5A31E] text-[#112A1E] shadow-[0_3px_10px_rgba(245,185,53,0.35)]'
                        : 'text-emerald-100/90 hover:bg-white/10'
                    }`}
                  >
                    {tName === 'Daily'
                      ? 'Guided Adhkar'
                      : tName === 'Favorites'
                      ? `Favorites (${favoriteDuaIds.length})`
                      : tName}
                  </button>
                ))}
              </div>
            </FlagshipScreenHeader>

            <div className="px-4 pt-4 space-y-4 max-w-4xl mx-auto">
              {/* Guided Morning & Evening Adhkar Deck when on Daily tab */}
              {duaTab === 'Daily' && !duaSearch.trim() && (
                <GuidedAdhkarPanel
                  key={guidedAdhkarPeriod}
                  initialPeriod={guidedAdhkarPeriod}
                  language={user.language}
                  reciterName={user.reciterName}
                  playbackRate={user.playbackRate || 1}
                  onToast={triggerToast}
                />
              )}

              {/* Heart Rescue: Instant Mood-to-Quran, Dua & Calming Dhikr */}
              {duaTab !== 'Daily' && (
                <HeartRescueCard
                  language={user.language}
                  reciterName={user.reciterName}
                  onOpenSurahAyah={(surahNum, ayahNum) => openSurahForReading(surahNum, ayahNum)}
                  onToast={triggerToast}
                />
              )}

              {/* Search Bar across all Duas */}
              <div className="relative">
                <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={duaSearch}
                  onChange={(e) => {
                    setDuaSearch(e.target.value);
                    if (e.target.value.trim() && duaTab === 'Categories' && !selectedDuaCategory) {
                      setSelectedDuaCategory('all');
                    }
                  }}
                  placeholder="Search Duas by topic, meaning or transliteration..."
                  className="w-full min-h-[44px] rounded-full ilmizo-input pl-10 pr-4 py-2.5 text-xs font-medium shadow-2xs"
                />
              </div>

              {duaTab === 'Categories' && !selectedDuaCategory && (
                <div className="space-y-3.5">
                  {/* Editorial Guided Adhkar Launch Card */}
                  <div className="rounded-3xl bg-gradient-to-br from-[#0B2D1E] via-[#103D29] to-[#14532D] border border-[#D4AF37]/35 p-4 text-white shadow-sm space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0 space-y-0.5">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#FDE68A]">
                          Daily Sunnah Routine · Step-by-Step
                        </p>
                        <h3 className="text-base font-extrabold text-white leading-snug">
                          Guided Morning & Evening Adhkar
                        </h3>
                        <p className="text-xs text-emerald-100/85">
                          Recite with verified audio, live repetition counters, and daily completion progress.
                        </p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          void triggerSelectionHaptic();
                          setGuidedAdhkarPeriod('morning');
                          setDuaTab('Daily');
                        }}
                        className="min-h-[44px] rounded-2xl bg-[#FDE68A] hover:bg-amber-200 text-[#0B2D1E] text-xs font-extrabold flex items-center justify-center gap-1.5 active:scale-[0.98] transition"
                      >
                        <Sun className="w-4 h-4" />
                        <span>Morning Adhkar</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          void triggerSelectionHaptic();
                          setGuidedAdhkarPeriod('evening');
                          setDuaTab('Daily');
                        }}
                        className="min-h-[44px] rounded-2xl bg-white/10 hover:bg-white/15 border border-white/20 text-white text-xs font-extrabold flex items-center justify-center gap-1.5 active:scale-[0.98] transition"
                      >
                        <Moon className="w-4 h-4 text-[#FDE68A]" />
                        <span>Evening Adhkar</span>
                      </button>
                    </div>
                  </div>

                  {/* Calm Editorial Category Grid (Emerald, Ivory & Warm Gold) */}
                  <div className="grid grid-cols-2 gap-3">
                    {categories.map((cat) => {
                      const Icon = cat.icon;
                      const count = getCategoryDuaCount(cat.id);
                      const isGold = cat.tone === 'gold';
                      return (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => {
                            void triggerSelectionHaptic();
                            setSelectedDuaCategory(cat.id);
                          }}
                          className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[#14532D]/40 dark:hover:border-amber-400/35 p-4 text-left shadow-2xs active:scale-[0.98] transition min-h-[112px] flex flex-col justify-between gap-2.5"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div
                              className={`w-10 h-10 rounded-xl flex items-center justify-center border ${
                                isGold
                                  ? 'bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border-amber-300/50 dark:border-amber-400/25'
                                  : 'bg-emerald-50 dark:bg-emerald-950/60 text-[#14532D] dark:text-emerald-200 border-emerald-900/10 dark:border-emerald-700/35'
                              }`}
                            >
                              <Icon className="w-5 h-5" />
                            </div>
                            <span className="text-[11px] font-bold text-[var(--text-muted)] tabular-nums">
                              {count} Duas
                            </span>
                          </div>
                          <div>
                            <h3 className="text-sm font-extrabold text-[var(--text-primary)] leading-tight">
                              {cat.title}
                            </h3>
                            <p className="text-xs text-[var(--text-secondary)] mt-0.5">{cat.sub}</p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {(selectedDuaCategory || duaTab !== 'Categories') && (
                <div className="space-y-3">
                  {selectedDuaCategory && (
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedDuaCategory(null);
                        setDuaSearch('');
                      }}
                      className="min-h-[38px] text-xs font-extrabold text-[#14532D] dark:text-amber-300 flex items-center gap-1"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Back to Categories Grid</span>
                    </button>
                  )}
                  {duaTab === 'Daily' && !duaSearch.trim() && (
                    <div className="pt-1">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                        Verified Daily Duas Archive · {displayedDuas.length} Supplications
                      </p>
                    </div>
                  )}
                  {displayedDuas.map((dua) => {
                    const isFav = favoriteDuaIds.includes(dua.id);
                    return (
                      <div
                        key={dua.id}
                        className="rounded-3xl bg-[var(--bg-surface)] p-4 shadow-xs border border-[var(--border-subtle)] space-y-2.5"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <h3 className="text-sm font-extrabold text-[var(--text-primary)]">
                              {dua.title}
                            </h3>
                            <p className="text-[11px] font-semibold text-[#14532D] dark:text-emerald-300 mt-0.5">
                              {dua.verification.status === 'Verified' ? 'Verified' : 'Review'} ·{' '}
                              {resolveDuaHumanAudio(dua).reciterName}
                            </p>
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() => {
                                void playHumanDuaAudio({
                                  dua,
                                  rate: user.playbackRate || 1,
                                  onStatus: (msg) => triggerToast(msg),
                                });
                              }}
                              className="px-3 h-9 rounded-full bg-[#14532D] text-amber-200 flex items-center gap-1 text-xs font-extrabold shadow-2xs hover:bg-emerald-800 transition"
                              title="Listen to Real Human Qari Audio (MP3)"
                            >
                              <Volume2 className="w-3.5 h-3.5 text-amber-300" />
                              <span>Audio</span>
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                handleCopyText(
                                  `${dua.title}\n${dua.arabic}\n${dua.transliteration}\n"${resolveText(
                                    dua.translations,
                                    dua.translations.en
                                  )}"\nSource: ${dua.verification.source}`,
                                  `Copied "${dua.title}" with verified source`
                                )
                              }
                              className="w-9 h-9 rounded-full bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] flex items-center justify-center"
                              title="Share / Copy Dua"
                            >
                              <Copy className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => toggleFavoriteDua(dua.id)}
                              className={`w-9 h-9 rounded-full flex items-center justify-center transition active:scale-90 ${
                                isFav
                                  ? 'bg-rose-100 dark:bg-rose-500/20 text-rose-600 dark:text-rose-300'
                                  : 'bg-[var(--bg-elevated)] text-[var(--text-muted)]'
                              }`}
                              title="Save to Favorites"
                            >
                              <Heart className="w-4 h-4 fill-current" />
                            </button>
                          </div>
                        </div>
                        <p className="font-arabic text-2xl text-[var(--text-primary)] text-right leading-[2.05]" dir="rtl" lang="ar">
                          {dua.arabic}
                        </p>
                        <p className="text-xs font-semibold text-[#14532D] dark:text-emerald-300 italic">
                          {dua.transliteration}
                        </p>
                        <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                          {resolveText(dua.translations, dua.translations.en)}
                        </p>
                        {dua.whenToUse && (
                          <p className="text-xs text-amber-900 dark:text-amber-200 bg-amber-50 dark:bg-amber-500/15 border border-amber-200 dark:border-amber-400/30 rounded-xl px-3 py-2">
                            <strong>When to recite:</strong> {dua.whenToUse}
                          </p>
                        )}
                        <VerifiedSourceFooter
                          source={dua.verification.source}
                          reference={dua.verification.reference}
                        />
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        );
      }

      case 'names99': {
        const currentName = ASMA_UL_HUSNA[nameIdx] || ASMA_UL_HUSNA[0];
        const enrichedCurrentName = getEnrichedAsmaCard(currentName);
        const todayNameNumber = getDailyAsmaNumber();
        const filteredNames = ASMA_UL_HUSNA.filter(
          (n) =>
            n.transliteration.toLowerCase().includes(namesSearch.toLowerCase()) ||
            n.meaning.toLowerCase().includes(namesSearch.toLowerCase()) ||
            String(n.number).includes(namesSearch)
        );
        const quizQuestion = build99NamesQuizQuestion(ASMA_UL_HUSNA, namesQuizIdx);
        const quizTarget = quizQuestion.target;
        const quizOptions = quizQuestion.options;

        return (
          <div className="pb-[calc(6.75rem+env(safe-area-inset-bottom))] lg:pb-12 bg-[var(--bg-app)] text-[var(--text-primary)] min-h-full overflow-x-clip transition-colors">
            {/* Screen 7: Flagship 99 Names of Allah — 3D Illustrated Collector Studio */}
            <FlagshipScreenHeader
              bannerOpacity="vibrant"
              title={t('names_99')}
              subtitle={deepUi.names99Subtitle}
              rightSlot={
                <InfoDisclosure
                  label="Sources"
                  variant="dark"
                  sheetTitle="Scholarly Note on the 99 Names"
                  sheetSubtitle="Enumeration & Educational Reflections"
                >
                  <p>
                    The virtue of learning and living by Allah’s 99 Names is established in{' '}
                    <strong>Sahih al-Bukhari (2736)</strong> and{' '}
                    <strong>Sahih Muslim (2677)</strong>.
                  </p>
                  <p>
                    The widely taught 99-Name listing follows the narration of Al-Walid ibn Muslim
                    in <strong>Jami` at-Tirmidhi (3507)</strong>. Reflections shown alongside each
                    Name are educational Tadabbur and not normative fiqh rulings.
                  </p>
                </InfoDisclosure>
              }
            >
              <div className="grid grid-cols-3 gap-1.5 bg-[#051E13]/80 border border-[#DFB958]/25 p-1 rounded-full">
                {[
                  { id: 'card' as const, label: '3D Cards' },
                  { id: 'list' as const, label: 'Browse All' },
                  { id: 'quiz' as const, label: 'Recall Quiz' },
                ].map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => {
                      void triggerSelectionHaptic();
                      setNamesViewMode(m.id);
                    }}
                    className={`min-h-[38px] py-1 rounded-full text-xs font-extrabold transition active:scale-95 ${
                      namesViewMode === m.id
                        ? 'bg-gradient-to-b from-[#FDE073] via-[#F5B935] to-[#E5A31E] text-[#112A1E] shadow-[0_3px_10px_rgba(245,185,53,0.35)]'
                        : 'text-emerald-100/90 hover:bg-white/10'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </FlagshipScreenHeader>

            <div className="px-4 pt-4 space-y-4 max-w-4xl mx-auto">
              {/* Calm Dual Artwork Style Switcher (Majestic 3D Art vs Family Kids 3D Scenes) */}
              {namesViewMode !== 'quiz' && (
                <div className="flex items-center justify-between gap-2 max-w-xl mx-auto">
                  <span className="text-xs font-bold text-[var(--text-secondary)]">
                    3D Artwork Theme
                  </span>
                  <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
                    {(
                      [
                        { id: 'adult', label: 'Majestic 3D' },
                        { id: 'kids', label: 'Family Kids 3D' },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          void triggerSelectionHaptic();
                          setNamesArtStyle(opt.id);
                        }}
                        className={`min-h-[34px] px-3 rounded-lg text-xs font-extrabold transition whitespace-nowrap ${
                          namesArtStyle === opt.id
                            ? 'bg-[#14532D] text-[#FDE68A] shadow-2xs'
                            : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {namesViewMode === 'card' && (
                <>
                  <AsmaCollectorCard
                    card={enrichedCurrentName}
                    variant="adult"
                    artStyle={namesArtStyle}
                    localizedMeaning={resolveText(currentName.translations, currentName.meaning)}
                    isLearned={studiedNames99Numbers.includes(currentName.number)}
                    learnedCount={studiedNames99Numbers.length}
                    isTodaySpotlight={currentName.number === todayNameNumber}
                    onPrev={() =>
                      setNameIdx((i) => (i > 0 ? i - 1 : ASMA_UL_HUSNA.length - 1))
                    }
                    onNext={() =>
                      setNameIdx((i) => (i + 1) % ASMA_UL_HUSNA.length)
                    }
                    onRandom={() =>
                      setNameIdx(Math.floor(Math.random() * ASMA_UL_HUSNA.length))
                    }
                    onJumpToToday={() => {
                      const idx = ASMA_UL_HUSNA.findIndex((n) => n.number === todayNameNumber);
                      if (idx >= 0) setNameIdx(idx);
                    }}
                    onPlayAudio={(c) => speakArabicOrPlayAudio(undefined, c.arabic)}
                    onMarkLearned={(c) => {
                      markName99Studied(c.number, c.transliteration);
                      triggerToast(`Studied ${c.transliteration} — ${c.meaning}`);
                    }}
                    onToast={triggerToast}
                  />

                  <VerifiedSourceFooter
                    source={currentName.verification.source}
                    reference={currentName.verification.reference}
                  />
                </>
              )}

              {namesViewMode === 'list' && (
                <div className="space-y-3.5">
                  <div className="relative">
                    <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={namesSearch}
                      onChange={(e) => setNamesSearch(e.target.value)}
                      placeholder="Search Name of Allah, number (1–99), or meaning..."
                      className="w-full min-h-[44px] rounded-full ilmizo-input pl-10 pr-4 py-2.5 text-xs font-medium shadow-2xs"
                    />
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {filteredNames.map((item) => {
                      const enriched = getEnrichedAsmaCard(item);
                      const idxInFull = ASMA_UL_HUSNA.findIndex((n) => n.number === item.number);
                      const isStudied = studiedNames99Numbers.includes(item.number);
                      const thumbSrc =
                        namesArtStyle === 'kids'
                          ? enriched.collector.kidsArt
                          : enriched.collector.adultArt;
                      return (
                        <button
                          key={item.number}
                          type="button"
                          onClick={() => {
                            void triggerSelectionHaptic();
                            setNameIdx(Math.max(0, idxInFull));
                            setNamesViewMode('card');
                          }}
                          className="rounded-2xl bg-[#FAF6EC] dark:bg-[#0C291C] border border-[#14532D]/20 dark:border-amber-400/25 hover:border-[#14532D] dark:hover:border-amber-400 overflow-hidden text-left shadow-2xs active:scale-[0.98] transition flex flex-col"
                        >
                          <div className="relative aspect-[4/3] w-full overflow-hidden bg-emerald-950">
                            <img
                              src={thumbSrc}
                              alt={item.transliteration}
                              loading="lazy"
                              decoding="async"
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover"
                            />
                            <span className="absolute top-2 left-2 w-7 h-7 rounded-full bg-[#14532D]/90 border border-[#FDE68A]/70 text-[#FDE68A] text-[11px] font-extrabold tabular-nums flex items-center justify-center">
                              {String(item.number).padStart(2, '0')}
                            </span>
                            {isStudied && (
                              <span className="absolute top-2 right-2 w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center shadow-xs">
                                <Check className="w-3.5 h-3.5" />
                              </span>
                            )}
                          </div>
                          <div className="p-2.5 text-center space-y-0.5">
                            <p
                              dir="rtl"
                              className="font-arabic text-xl font-bold text-[#14532D] dark:text-[#FDE68A] leading-tight"
                            >
                              {item.arabic}
                            </p>
                            <h3 className="text-xs font-extrabold text-[var(--text-primary)] truncate">
                              {item.transliteration}
                            </h3>
                            <p className="text-[11px] font-medium text-[#B47B19] dark:text-amber-300 truncate">
                              {resolveText(item.translations, item.meaning)}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {namesViewMode === 'quiz' && (
                <div className="rounded-3xl bg-[var(--bg-surface)] p-5 border border-[var(--border-subtle)] shadow-xs space-y-4">
                  {namesQuizDone ? (
                    <div className="text-center space-y-3">
                      <div className="w-14 h-14 rounded-full bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300 flex items-center justify-center mx-auto">
                        <Award className="w-7 h-7" />
                      </div>
                      <h3 className="text-lg font-extrabold text-[var(--text-primary)]">
                        Asma ul-Husna Recall Complete!
                      </h3>
                      <p className="text-xs text-[var(--text-secondary)]">
                        You scored{' '}
                        <strong className="text-[#14532D] dark:text-amber-300 tabular-nums">
                          {namesQuizScore} / {ASMA_UL_HUSNA.length}
                        </strong>
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setNamesQuizIdx(0);
                          setNamesQuizScore(0);
                          setNamesQuizSelected(null);
                          setNamesQuizDone(false);
                        }}
                        className="w-full min-h-[44px] py-2.5 rounded-2xl bg-[#14532D] text-white text-xs font-extrabold"
                      >
                        Practice Again
                      </button>
                    </div>
                  ) : (
                    <>
                      <div className="flex items-center justify-between text-xs font-bold text-[var(--text-secondary)]">
                        <span>Match the Divine Name</span>
                        <span className="tabular-nums">
                          {namesQuizIdx + 1} / {ASMA_UL_HUSNA.length}
                        </span>
                      </div>
                      <div className="rounded-2xl bg-[#0F3826] text-white p-4 text-center">
                        <p className="font-arabic text-4xl text-amber-300 font-bold">
                          {quizTarget.arabic}
                        </p>
                        <p className="text-base font-extrabold mt-1">
                          {quizTarget.transliteration}
                        </p>
                      </div>
                      <div className="space-y-2">
                        {quizOptions.map((opt) => {
                          const isCorrect = validate99NamesQuizAnswer(quizTarget, opt);
                          const isPicked =
                            namesQuizSelected !== null &&
                            namesQuizSelected.number === opt.number &&
                            namesQuizSelected.meaning === opt.meaning;
                          return (
                            <button
                              key={`${opt.number}_${opt.meaning}`}
                              type="button"
                              disabled={namesQuizSelected !== null}
                              onClick={() => {
                                setNamesQuizSelected(opt);
                                if (validate99NamesQuizAnswer(quizTarget, opt)) {
                                  setNamesQuizScore((s) => s + 1);
                                }
                              }}
                              className={`w-full min-h-[46px] text-left p-3 rounded-2xl border text-xs font-bold transition flex items-center justify-between ${
                                namesQuizSelected !== null
                                  ? isCorrect
                                    ? 'bg-emerald-50 dark:bg-emerald-900/40 border-emerald-600 text-emerald-950 dark:text-emerald-100'
                                    : isPicked
                                    ? 'bg-rose-50 dark:bg-rose-900/40 border-rose-500 text-rose-900 dark:text-rose-100'
                                    : 'bg-[var(--bg-elevated)] border-[var(--border-subtle)] text-[var(--text-muted)]'
                                  : 'bg-[var(--bg-elevated)] border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[#14532D]'
                              }`}
                            >
                              <span>{opt.meaning}</span>
                              {namesQuizSelected !== null && isCorrect && (
                                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                              )}
                            </button>
                          );
                        })}
                      </div>
                      <button
                        type="button"
                        disabled={namesQuizSelected === null}
                        onClick={() => {
                          if (namesQuizIdx + 1 < ASMA_UL_HUSNA.length) {
                            setNamesQuizIdx((i) => i + 1);
                            setNamesQuizSelected(null);
                          } else {
                            recordQuizAttempt({
                              quizId: 'quiz_names_99_recall',
                              quizTitle: '99 Names of Allah Recall',
                              score: namesQuizScore,
                              total: ASMA_UL_HUSNA.length,
                              mode: 'adult',
                            });
                            setNamesQuizDone(true);
                          }
                        }}
                        className="w-full min-h-[44px] py-2.5 rounded-2xl bg-[#14532D] disabled:opacity-40 text-white text-xs font-extrabold"
                      >
                        {namesQuizIdx + 1 < ASMA_UL_HUSNA.length ? 'Next Name' : 'Finish Quiz'}
                      </button>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        );
      }

      case 'seerah': {
        const activeSeerah =
          SEERAH_TIMELINE.find((ev) => ev.id === selectedSeerahId) || SEERAH_TIMELINE[0];
        const thumbs = [
          '/assets/illustrations/adult_mosque_banner.webp',
          '/assets/illustrations/adult_calendar_mosque.webp',
          '/assets/illustrations/adult_99names_scenic.webp',
        ];

        return (
          <div className="pb-[calc(6.75rem+env(safe-area-inset-bottom))] lg:pb-12 bg-[var(--bg-app)] text-[var(--text-primary)] min-h-full overflow-x-clip transition-colors">
            {/* Screen 8: Flagship Seerah Timeline */}
            <FlagshipScreenHeader
              bannerOpacity="vibrant"
              title={deepUi.seerahTitle}
              subtitle={deepUi.seerahSubtitle}
              rightSlot={
                <button
                  type="button"
                  onClick={() => {
                    void triggerSelectionHaptic();
                    setSeerahTab(seerahTab === 'Map' ? 'Timeline' : 'Map');
                  }}
                  className="min-w-[44px] min-h-[44px] w-11 h-11 rounded-full bg-[#082B1B]/75 border border-[#DFB958]/70 hover:bg-white/10 flex items-center justify-center text-[#FDE68A] active:scale-95 transition"
                  title="Toggle Hijaz Map View"
                  aria-label="Toggle Hijaz Map View"
                >
                  <MapPin className="w-4 h-4" />
                </button>
              }
            >
              <div className="grid grid-cols-4 gap-1 bg-[#051E13]/80 border border-[#DFB958]/25 p-1 rounded-full">
                {(['Timeline', 'Stories', 'Lessons', 'Map'] as const).map((tName) => (
                  <button
                    key={tName}
                    type="button"
                    onClick={() => {
                      void triggerSelectionHaptic();
                      setSeerahTab(tName);
                    }}
                    className={`min-h-[38px] py-1.5 rounded-full text-[11.5px] min-[390px]:text-xs font-extrabold transition active:scale-95 ${
                      seerahTab === tName
                        ? 'bg-gradient-to-b from-[#FDE073] via-[#F5B935] to-[#E5A31E] text-[#112A1E] shadow-[0_3px_10px_rgba(245,185,53,0.35)]'
                        : 'text-emerald-100/90 hover:bg-white/10'
                    }`}
                  >
                    {tName}
                  </button>
                ))}
              </div>
            </FlagshipScreenHeader>

            <div className="px-4 pt-4 space-y-3 max-w-4xl mx-auto">
              {/* Seerah Search & Period Filter */}
              <div className="flex flex-col sm:flex-row gap-2">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={seerahSearch}
                    onChange={(e) => setSeerahSearch(e.target.value)}
                    placeholder="Search Seerah events, years or lessons..."
                    className="w-full min-h-[42px] rounded-full ilmizo-input pl-10 pr-4 py-2 text-xs font-medium shadow-2xs"
                  />
                </div>
                <div className="flex gap-1.5">
                  {(['All', 'Makkah', 'Madinah'] as const).map((loc) => (
                    <button
                      key={loc}
                      type="button"
                      onClick={() => setSeerahLocationFilter(loc)}
                      className={`min-h-[40px] px-3.5 py-1.5 rounded-full text-xs font-extrabold transition ${
                        seerahLocationFilter === loc
                          ? 'bg-[#14532D] text-white'
                          : 'bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-secondary)]'
                      }`}
                    >
                      {loc}
                    </button>
                  ))}
                </div>
              </div>

              {seerahTab === 'Map' ? (
                <div className="space-y-3">
                  {/* Interactive Hijaz Seerah Map Card */}
                  <div className="rounded-3xl bg-[#0F3826] text-white p-4 border-2 border-[#D4AF37] shadow-md space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-[11px] uppercase tracking-wider text-amber-300 font-extrabold">
                          Interactive Seerah Atlas
                        </p>
                        <h2 className="text-sm font-extrabold">
                          Makkah, Cave Hira & Al-Madinah Route
                        </h2>
                      </div>
                      <Compass className="w-5 h-5 text-amber-300" />
                    </div>

                    {/* Visual Hijaz Route Nodes */}
                    <div className="relative rounded-2xl bg-[#092418] border border-emerald-700/50 p-4 space-y-2.5">
                      {SEERAH_TIMELINE.map((ev, i) => {
                        const isSelected = ev.id === activeSeerah?.id;
                        const isSaved = seerahMilestoneIds.includes(ev.id);
                        return (
                          <button
                            key={ev.id}
                            type="button"
                            onClick={() => setSelectedSeerahId(ev.id)}
                            className={`w-full text-left rounded-xl p-2.5 border transition flex items-center justify-between ${
                              isSelected
                                ? 'bg-amber-400/20 border-amber-300 text-white'
                                : 'bg-white/5 border-white/10 text-emerald-100 hover:bg-white/10'
                            }`}
                          >
                            <div className="flex items-center gap-2.5">
                              <span className="w-6 h-6 rounded-full bg-amber-400 text-emerald-950 font-extrabold text-xs flex items-center justify-center tabular-nums">
                                {i + 1}
                              </span>
                              <div>
                                <p className="text-xs font-extrabold">{ev.location}</p>
                                <p className="text-[11px] text-emerald-200">
                                  {ev.title} ({ev.years})
                                </p>
                              </div>
                            </div>
                            {isSaved && <Bookmark className="w-3.5 h-3.5 text-amber-300 fill-current" />}
                          </button>
                        );
                      })}
                    </div>

                    {activeSeerah && (
                      <div className="rounded-2xl bg-[var(--bg-surface)] text-[var(--text-primary)] p-3.5 space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="text-sm font-extrabold text-[var(--text-primary)]">
                            {activeSeerah.title}
                          </h3>
                          <span className="text-xs font-bold text-amber-700 dark:text-amber-300">
                            {activeSeerah.years}
                          </span>
                        </div>
                        <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                          <strong>Historical Summary:</strong> {activeSeerah.summary}
                        </p>
                        <p className="text-xs font-semibold text-[#14532D] dark:text-emerald-200 bg-emerald-50 dark:bg-emerald-900/35 p-2.5 rounded-xl">
                          <strong>Educational Reflection:</strong> {activeSeerah.keyLesson}
                        </p>
                        <VerifiedSourceFooter
                          source={activeSeerah.verification.source}
                          reference={activeSeerah.verification.reference}
                        />
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                SEERAH_TIMELINE.filter((ev) => {
                  if (
                    seerahLocationFilter !== 'All' &&
                    !ev.location.toLowerCase().includes(seerahLocationFilter.toLowerCase())
                  ) {
                    return false;
                  }
                  if (seerahSearch.trim()) {
                    const q = seerahSearch.toLowerCase();
                    return (
                      ev.title.toLowerCase().includes(q) ||
                      ev.summary.toLowerCase().includes(q) ||
                      ev.keyLesson.toLowerCase().includes(q) ||
                      ev.years.toLowerCase().includes(q)
                    );
                  }
                  return true;
                }).map((ev, idx) => {
                  const isExpanded = selectedSeerahId === ev.id;
                  const isSaved = seerahMilestoneIds.includes(ev.id);
                  return (
                    <div
                      key={ev.id}
                      className="rounded-2xl bg-[var(--bg-surface)] p-3.5 shadow-2xs border border-[var(--border-subtle)] space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => setSelectedSeerahId(isExpanded ? '' : ev.id)}
                          className="flex items-center gap-3 text-left flex-1 min-w-0"
                        >
                          <img
                            src={thumbs[idx % thumbs.length]}
                            alt={ev.title}
                            loading="lazy"
                            decoding="async"
                            className="w-14 h-14 rounded-xl object-cover shrink-0 border border-amber-300/40"
                          />
                          <div className="min-w-0">
                            <h3 className="text-sm font-extrabold text-[var(--text-primary)]">
                              {ev.title}
                            </h3>
                            <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                              {ev.years} · {ev.location} ·{' '}
                              {ev.verification.status === 'Verified' ? 'Verified' : 'Review'}
                            </p>
                          </div>
                        </button>
                        <div className="flex items-center gap-1 shrink-0">
                          <BookmarkPopButton
                            saved={isSaved}
                            onToggle={() => {
                              toggleSeerahMilestone(ev.id);
                              triggerToast(
                                isSaved
                                  ? `Removed "${ev.title}" from studied milestones`
                                  : `Marked "${ev.title}" studied & saved`
                              );
                            }}
                          />
                          <ChevronRight
                            className={`w-4 h-4 text-[var(--text-muted)] transition-transform ${
                              isExpanded ? 'rotate-90' : ''
                            }`}
                          />
                        </div>
                      </div>
                      {(seerahTab !== 'Timeline' || isExpanded) && (
                        <div className="pt-2 border-t border-[var(--divider)] space-y-2 text-xs text-[var(--text-secondary)]">
                          <p className="leading-relaxed">
                            <strong className="text-[var(--text-primary)]">Verified Historical Account:</strong>{' '}
                            {seerahTab === 'Lessons' ? ev.keyLesson : ev.summary}
                          </p>
                          {seerahTab !== 'Lessons' && (
                            <p className="text-xs font-semibold text-[#14532D] dark:text-emerald-200 bg-emerald-50 dark:bg-emerald-900/35 p-2.5 rounded-xl">
                              <strong>Educational Reflection:</strong> {ev.keyLesson}
                            </p>
                          )}
                          <VerifiedSourceFooter
                            source={ev.verification.source}
                            reference={ev.verification.reference}
                          />
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </div>
        );
      }

      case 'quran_journal':
        return <QuranJournalScreen onTriggerToast={triggerToast} />;
      case 'lessons':
        return (
          <AdultLessonsScreen
            initialTab={lessonsTabRequest.tab}
            tabRequestNonce={lessonsTabRequest.nonce}
            onOpenSpecialModule={(moduleId) => {
              if (moduleId !== 'reminder_cards') setCustomReminderAyah(null);
              setActiveSpecialModule(moduleId);
            }}
          />
        );
      case 'books':
        return (
          <IslamicBooksLibraryScreen
            defaultLanguage={language}
            onLanguageChange={setLanguage}
            onToast={triggerToast}
          />
        );
      case 'quizzes':
        return <AdultQuizzesScreen />;
      case 'progress':
        return <AdultProgressScreen />;
      case 'qibla':
        return <AdultQiblaScreen />;
      case 'tasbih':
        return <AdultTasbihScreen />;
      case 'calendar':
        return <AdultCalendarScreen />;
      case 'tasks_expenses':
        return <AdultTasksAndExpensesScreen />;
      case 'more':
        return <AdultMoreSettingsScreen />;
      case 'profile':
        return <AdultProfileScreen />;
      default:
        return null;
    }
  };

  return (
    <div
      {...swipeHandlers}
      className="relative min-h-dvh flex-1 flex flex-col bg-[var(--bg-app)] text-[var(--text-primary)] touch-pan-y transition-colors"
    >
      {/* Floating Toast Confirmation */}
      {toastMsg && (
        <div className="fixed top-14 left-1/2 -translate-x-1/2 z-50 bg-[#0F3826] text-amber-200 border border-amber-400/50 px-4 py-2 rounded-full shadow-lg text-xs font-extrabold flex items-center gap-2 max-w-[90vw]">
          <CheckCircle2 className="w-4 h-4 text-amber-300 shrink-0" />
          <span className="truncate">{toastMsg}</span>
        </div>
      )}

      <div
        className="flex-1 will-change-transform"
        style={{
          transform: swipeFeedback.offsetX
            ? `translateX(${swipeFeedback.offsetX}px)`
            : undefined,
          transition: swipeFeedback.swiping
            ? 'none'
            : 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        <Suspense fallback={<ScreenSkeleton />}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={adultRoute}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: 0.17, ease: [0.22, 1, 0.36, 1] }}
              className="min-h-full"
            >
              {renderScreen()}
            </motion.div>
          </AnimatePresence>
        </Suspense>
      </div>

      {/* Adult 5-Tab Bottom Navigation Bar (hidden during distraction-free Recitation Practice) */}
      {!distractionFreeNavHidden && (
        <AdultBottomNav
          activeRoute={adultRoute}
          onSelectRoute={(route) => {
            if (route === 'lessons') {
              setLessonsTabRequest((prev) => ({ tab: 'Hub', nonce: prev.nonce + 1 }));
            }
            setAdultRoute(route);
          }}
          t={t}
        />
      )}

      <FamilyPlusPaywallModal
        open={adultPaywallOpen}
        onClose={() => setAdultPaywallOpen(false)}
        triggerReason={adultPaywallReason}
        skipParentGate
        onUnlocked={(msg) => triggerToast(msg)}
      />

      <SpecialModulesHub
        activeModule={activeSpecialModule}
        onClose={() => {
          setActiveSpecialModule(null);
          setCustomReminderAyah(null);
        }}
        onNavigateAdultRoute={(route) => setAdultRoute(route)}
        onOpenSurahInReader={(surahNum, ayahNum) => openSurahForReading(surahNum, ayahNum || 1)}
        reciterName={user.reciterName || 'Mishary Rashid Alafasy'}
        language={language}
        initialCustomAyah={customReminderAyah}
      />

      <OemBatteryGuardSheet
        open={batteryGuardOpen}
        onClose={() => setBatteryGuardOpen(false)}
        onToast={triggerToast}
      />

      <FullScreenQuranPlayer
        open={fullScreenPlayerOpen}
        onClose={() => setFullScreenPlayerOpen(false)}
        user={user}
        audioState={audioState}
        bookmarks={bookmarks}
        onToggleBookmark={(payload) => toggleBookmark(payload)}
        onOpenSurahInReader={(surahNum, ayahNum) => openSurahForReading(surahNum, ayahNum)}
        onSelectReciter={(reciterName) => updateUser({ reciterName })}
        onSelectPlaybackRate={(playbackRate) => updateUser({ playbackRate })}
        onToast={triggerToast}
      />

      <RecitationPracticeModal
        open={homeRecitationModal.open}
        onClose={() => setHomeRecitationModal((prev) => ({ ...prev, open: false }))}
        user={user}
        initialSurahNumber={homeRecitationModal.surahNumber}
      />

      {surahPayload && (
        <QuranFocusModeOverlay
          open={readerFocusMode && adultRoute === 'quran_read'}
          onExit={() => setReaderFocusMode(false)}
          surahPayload={surahPayload}
          activeAyahIdx={activeAyahIdx}
          scriptStyle={adultScriptStyle}
          arabicFontScale={user.arabicFontScale || 2}
          darkMode={user.darkMode}
          translationText={
            surahPayload.ayahs[activeAyahIdx]
              ? resolveText(
                  surahPayload.ayahs[activeAyahIdx].translations,
                  surahPayload.ayahs[activeAyahIdx].translations.en
                )
              : ''
          }
          audioState={audioState}
          onChangeFontScale={(scale) => updateUser({ arabicFontScale: scale })}
          onPrevAyah={() => {
            setActiveAyahIdx((idx) => {
              const next = Math.max(0, idx - 1);
              const target = surahPayload.ayahs[next];
              if (target) recordVerseRead(surahPayload.meta.number, target.numberInSurah);
              return next;
            });
          }}
          onNextAyah={() => {
            setActiveAyahIdx((idx) => {
              const next = Math.min(surahPayload.ayahs.length - 1, idx + 1);
              const target = surahPayload.ayahs[next];
              if (target) recordVerseRead(surahPayload.meta.number, target.numberInSurah);
              return next;
            });
          }}
          onTogglePlayAyah={(ayah) => {
            const isSameAyahPlaying =
              audioState.status === 'playing' &&
              audioState.quranSequence.surahNumber === surahPayload.meta.number &&
              audioState.quranSequence.currentAyah === ayah.numberInSurah;
            if (isSameAyahPlaying) {
              audioManager.pause();
            } else if (
              audioState.status === 'paused' &&
              audioState.quranSequence.surahNumber === surahPayload.meta.number &&
              audioState.quranSequence.currentAyah === ayah.numberInSurah
            ) {
              audioManager.resume();
            } else {
              void audioManager.playFullSurah({
                surahNumber: surahPayload.meta.number,
                startFromAyah: ayah.numberInSurah,
                reciterName: user.reciterName,
                rate: user.playbackRate || 1,
                onAyahChange: (sNum, aNum) => {
                  if (sNum === surahPayload.meta.number) {
                    const nextIdx = surahPayload.ayahs.findIndex(
                      (a) => a.numberInSurah === aNum
                    );
                    if (nextIdx >= 0) setActiveAyahIdx(nextIdx);
                  }
                },
                onError: (msg) => triggerToast(msg),
              });
            }
          }}
        />
      )}
    </div>
  );
};
