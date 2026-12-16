import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Bell,
  Bookmark,
  BookOpen,
  Calendar,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Compass,
  Download,
  FileText,
  Globe,
  HelpCircle,
  LocateFixed,
  Lock,
  Plus,
  RotateCcw,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  Star,
  Trash2,
  User,
  Volume2,
  Wallet,
  X,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useIlmizo, useTranslation } from '../../context/IlmizoContext';
import { useAudioManager } from '../../services/audioManager';
import {
  ISLAMIC_LESSONS,
  KIDS_STORIES,
  QUIZ_PACKS,
  TOP_QURAN_VOCAB,
} from '../../data/islamicContent';
import { ALL_114_SURAHS } from '../../data/quranData';
import { getStoryCoverArtwork } from '../../services/storyArtworkAndAudio';
import { QuranVocabMasteryView } from './QuranVocabMasteryView';
import { FlagshipScreenHeader } from './FlagshipScreenHeader';
import { LearnHubOverview } from './LearnHubOverview';
import { HifzStudioModal } from './HifzStudioModal';
import { QuranVocabularyModal } from './QuranVocabularyModal';
import { RecitationPracticeModal } from './RecitationPracticeModal';
import { SurahMemorizationModal } from './SurahMemorizationModal';
import { WorshipHubTabs } from './WorshipHubTabs';
import type { SpecialModuleId } from './SpecialModulesHub';
import { OemBatteryGuardSheet } from './OemBatteryGuardSheet';
import { useSeniorMinimalMode } from '../../services/seniorModeService';
import { useQuranScriptStyle } from '../../services/quranScriptEngine';
import {
  CharacterAvatar,
  ScreenBackButton,
  SyncStatusBadge,
  VerifiedSourceFooter,
} from '../pwa/PWAComponents';
import { PrayerName } from '../../types/ilmizo';
import { getAppShellLocaleLabels } from '../../services/bookTranslationService';
import { getDeepUiCopy } from '../../services/deepUiLocalization';

const LocalDataManagerCard = lazy(() =>
  import('../pwa/LocalDataManagerCard').then((m) => ({ default: m.LocalDataManagerCard }))
);
import {
  aggregateAdultProgressByPeriod,
  computeHijriDate,
  computeLearningStreak,
  computeQiblaFromCoords,
  getLocalDateKeyWithOffset,
  scoreQuizSubmission,
} from '../../engines/adultLearningEngines';
import {
  FREE_VOCAB_LIMIT,
  canAccessVocabIndex,
  isAdultPlusActive,
} from '../../services/subscriptionEngine';
import { FamilyPlusPaywallModal } from '../shared/FamilyPlusPaywallModal';
import {
  isHapticsEnabled,
  setHapticsEnabled,
  triggerLightHaptic,
  triggerSelectionHaptic,
  triggerSuccessHaptic,
} from '../../services/hapticsService';
import { playGentleCelebrationChime } from '../../services/celebrationEffects';
import {
  getPrayerWidgetPlatformCapability,
  isPersistentPrayerCountdownEnabled,
  setPersistentPrayerCountdownEnabled,
} from '../../services/capacitorNativeBridge';
import { BottomSheet } from '../sheets/BottomSheet';
import { SelectSheetField } from '../sheets/SelectSheet';
import {
  EmptyState,
  InfoDisclosure,
  PrimaryButton,
  SettingsGroup,
  SettingsRow,
  ThemeModeSegmentedControl,
} from '../design-system/IlmizoPrimitives';
import { TasbihTapRing } from '../feedback/AdultMicroInteractions';

export type AdultLessonsTab = 'Hub' | 'All' | 'Aqidah' | 'Akhlaq' | 'Fiqh' | 'Vocab600' | 'Stories';

export const AdultLessonsScreen: React.FC<{
  initialTab?: AdultLessonsTab;
  tabRequestNonce?: number;
  onOpenSpecialModule?: (moduleId: SpecialModuleId) => void;
}> = ({ initialTab = 'Hub', tabRequestNonce = 0, onOpenSpecialModule }) => {
  const {
    user,
    setAdultRoute,
    completedLessonIds,
    markLessonCompleted,
    masteredVocabIds,
    toggleVocabMastered,
    hifzPlans,
    updateHifzProgress,
    addHifzPlan,
    revisionItems,
    recordRevisionAttempt,
    bookmarks,
    personalNotes,
    studiedNames99Numbers,
    seerahMilestoneIds,
    registerSubScreenBackHandler,
  } = useIlmizo();
  const { t, language } = useTranslation();
  const learnUi = getDeepUiCopy(language);
  const prefersReducedMotion = useReducedMotion();
  const audioState = useAudioManager();
  const [tab, setTab] = useState<AdultLessonsTab>(initialTab);
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null);
  const [activeStoryId, setActiveStoryId] = useState<string | null>(null);
  const [storyFilter, setStoryFilter] = useState<'All' | 'Prophets' | 'Companions' | 'Character'>('All');
  const [storySearch, setStorySearch] = useState('');
  const [hubSearchOpen, setHubSearchOpen] = useState(false);
  const [hubSearchQuery, setHubSearchQuery] = useState('');
  const [lessonSearch, setLessonSearch] = useState('');
  const [vocabSearch, setVocabSearch] = useState('');
  const [checkSelected, setCheckSelected] = useState<number | null>(null);
  const [vocabPaywallOpen, setVocabPaywallOpen] = useState(false);
  const [hifzStudioModalOpen, setHifzStudioModalOpen] = useState(false);
  const [quranVocabModalOpen, setQuranVocabModalOpen] = useState(false);
  const [recitationModalOpen, setRecitationModalOpen] = useState(false);
  const [memorizationModalOpen, setMemorizationModalOpen] = useState(false);

  const triggerSpecialModule = (moduleId: SpecialModuleId) => {
    if (onOpenSpecialModule) {
      onOpenSpecialModule(moduleId);
    } else {
      window.dispatchEvent(new CustomEvent('ilmizo:open-special-module', { detail: moduleId }));
    }
  };

  useEffect(() => {
    if (tabRequestNonce > 0) {
      setTab(initialTab);
      setActiveLessonId(null);
      setActiveStoryId(null);
      setCheckSelected(null);
    }
  }, [initialTab, tabRequestNonce]);

  useEffect(() => {
    if (activeLessonId) {
      registerSubScreenBackHandler(() => {
        setActiveLessonId(null);
        setCheckSelected(null);
        return true;
      });
      return () => registerSubScreenBackHandler(null);
    }
    if (activeStoryId) {
      registerSubScreenBackHandler(() => {
        setActiveStoryId(null);
        return true;
      });
      return () => registerSubScreenBackHandler(null);
    }
    if (tab !== 'Hub') {
      registerSubScreenBackHandler(() => {
        setTab('Hub');
        setCheckSelected(null);
        setActiveStoryId(null);
        return true;
      });
      return () => registerSubScreenBackHandler(null);
    }
    registerSubScreenBackHandler(null);
    return () => registerSubScreenBackHandler(null);
  }, [activeLessonId, activeStoryId, tab, registerSubScreenBackHandler]);

  const filteredLessons = ISLAMIC_LESSONS.filter((l) => {
    if (tab !== 'All' && tab !== 'Hub' && tab !== 'Vocab600' && tab !== 'Stories' && l.category !== tab) return false;
    if (lessonSearch.trim()) {
      const q = lessonSearch.toLowerCase();
      return (
        l.title.toLowerCase().includes(q) ||
        l.subtitle.toLowerCase().includes(q) ||
        l.keyTakeaway.toLowerCase().includes(q)
      );
    }
    return true;
  });
  const activeLesson = ISLAMIC_LESSONS.find((l) => l.id === activeLessonId);

  const indexedVocab = TOP_QURAN_VOCAB.map((word, originalIdx) => ({ word, originalIdx }));
  const filteredVocab = indexedVocab.filter(
    ({ word }) =>
      word.transliteration.toLowerCase().includes(vocabSearch.toLowerCase()) ||
      word.meaning.toLowerCase().includes(vocabSearch.toLowerCase()) ||
      word.arabic.includes(vocabSearch)
  );
  const adultPlusUnlocked = isAdultPlusActive(user);
  const visibleVocab = filteredVocab.filter(({ originalIdx }) =>
    canAccessVocabIndex(user, originalIdx)
  );
  const lockedVocabCount = Math.max(0, TOP_QURAN_VOCAB.length - FREE_VOCAB_LIMIT);

  const iconStyles = [
    'bg-amber-100 dark:bg-amber-500/20 text-amber-800 dark:text-amber-300 border-amber-300 dark:border-amber-400/30',
    'bg-teal-100 dark:bg-teal-500/20 text-teal-800 dark:text-teal-300 border-teal-300 dark:border-teal-400/30',
    'bg-orange-100 dark:bg-orange-500/20 text-orange-800 dark:text-orange-300 border-orange-300 dark:border-orange-400/30',
    'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 border-emerald-300 dark:border-emerald-400/30',
    'bg-sky-100 dark:bg-sky-500/20 text-sky-800 dark:text-sky-300 border-sky-300 dark:border-sky-400/30',
  ];

  const isLessonsMode = tab === 'All' || tab === 'Aqidah' || tab === 'Akhlaq' || tab === 'Fiqh';
  const isStoriesMode = tab === 'Stories';
  const activeStory = KIDS_STORIES.find((s) => s.id === activeStoryId);

  const filteredStories = KIDS_STORIES.filter((s) => {
    if (storyFilter === 'Prophets' && s.category !== 'Prophets') return false;
    if (storyFilter === 'Companions' && s.category !== 'Companions') return false;
    if (storyFilter === 'Character' && (s.category === 'Prophets' || s.category === 'Companions')) return false;
    if (storySearch.trim()) {
      const q = storySearch.toLowerCase();
      return (
        s.title.toLowerCase().includes(q) ||
        s.summary.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const handleContinueJourney = () => {
    const nextUnfinishedLesson = ISLAMIC_LESSONS.find(
      (lesson) => !completedLessonIds.includes(lesson.id)
    );
    if (nextUnfinishedLesson) {
      setTab('All');
      setActiveLessonId(nextUnfinishedLesson.id);
      setCheckSelected(null);
    } else {
      setTab('Vocab600');
    }
  };

  const quickSearchModules = [
    { label: 'Hifz Studio', kind: 'Quran Learning', action: () => { window.dispatchEvent(new CustomEvent('ilmizo:open-hifz-tab', { detail: 'My Hifz' })); setAdultRoute('hifz'); } },
    { label: 'Surah Memorization', kind: 'Quran Learning', action: () => setMemorizationModalOpen(true) },
    { label: 'Top 600 Quran Words & Vocabulary', kind: 'Quran Learning', action: () => setTab('Vocab600') },
    { label: 'Recitation Practice (Hidden Surah)', kind: 'Quran Learning', action: () => setRecitationModalOpen(true) },
    { label: 'Islamic Lessons', kind: 'Islamic Knowledge', action: () => setTab('All') },
    { label: 'Quizzes', kind: 'Islamic Knowledge', action: () => setAdultRoute('quizzes') },
    { label: 'Seerah Timeline', kind: 'Islamic Knowledge', action: () => setAdultRoute('seerah') },
    { label: '99 Names of Allah', kind: 'Islamic Knowledge', action: () => setAdultRoute('names99') },
    { label: 'New Muslim Pathway', kind: 'Special Learning', action: () => triggerSpecialModule('new_muslim') },
    { label: 'Friday Hub', kind: 'Special Learning', action: () => triggerSpecialModule('friday_hub') },
    { label: 'Islamic Stories', kind: 'Special Learning', action: () => { setTab('Stories'); setActiveStoryId(null); } },
    { label: 'Prophets Family Tree', kind: 'Special Learning', action: () => triggerSpecialModule('prophets_tree') },
  ];

  const normalizedHubQuery = hubSearchQuery.trim().toLowerCase();
  const matchedHubModules = normalizedHubQuery
    ? quickSearchModules.filter(
        (m) =>
          m.label.toLowerCase().includes(normalizedHubQuery) ||
          m.kind.toLowerCase().includes(normalizedHubQuery)
      )
    : [];
  const matchedHubLessons = normalizedHubQuery
    ? ISLAMIC_LESSONS.filter(
        (l) =>
          l.title.toLowerCase().includes(normalizedHubQuery) ||
          l.subtitle.toLowerCase().includes(normalizedHubQuery) ||
          l.category.toLowerCase().includes(normalizedHubQuery)
      ).slice(0, 5)
    : [];
  const matchedHubStories = normalizedHubQuery
    ? KIDS_STORIES.filter(
        (s) =>
          s.title.toLowerCase().includes(normalizedHubQuery) ||
          s.category.toLowerCase().includes(normalizedHubQuery)
      ).slice(0, 4)
    : [];
  const matchedHubWords = normalizedHubQuery
    ? TOP_QURAN_VOCAB.filter(
        (w) =>
          w.transliteration.toLowerCase().includes(normalizedHubQuery) ||
          w.meaning.toLowerCase().includes(normalizedHubQuery) ||
          w.arabic.includes(hubSearchQuery.trim())
      ).slice(0, 4)
    : [];

  const headerTitle =
    tab === 'Hub'
      ? learnUi.learnHubTitle
      : tab === 'Vocab600'
      ? learnUi.top600Title
      : isStoriesMode
      ? learnUi.tileIslamicStories
      : t('islamic_lessons');

  return (
    <div className="pb-[calc(5.25rem+env(safe-area-inset-bottom))] lg:pb-12 bg-[var(--bg-app)] text-[var(--text-primary)] min-h-full transition-colors">
      {/* Flagship Emerald Mosque-Arch Learn Header */}
      <FlagshipScreenHeader
        title={headerTitle}
        subtitle={
          tab === 'Hub'
            ? learnUi.learnHubSubtitle
            : isStoriesMode
            ? `${KIDS_STORIES.length} · ${learnUi.tileIslamicStories}`
            : learnUi.learnHubSubtitle
        }
        bannerOpacity={tab === 'Hub' ? 'vibrant' : 'subtle'}
        extraBottomPadding={tab === 'Hub' && !hubSearchOpen}
        rightSlot={
          tab === 'Hub' ? (
            <button
              type="button"
              onClick={() => {
                void triggerLightHaptic();
                setHubSearchOpen((prev) => {
                  const next = !prev;
                  if (!next) setHubSearchQuery('');
                  return next;
                });
              }}
              aria-label={hubSearchOpen ? 'Close Learn search' : 'Search Learn'}
              aria-expanded={hubSearchOpen}
              className="w-11 h-11 rounded-full bg-[#082B1B]/75 border border-[#DFB958]/70 text-[#FDE68A] flex items-center justify-center shadow-xs hover:bg-[#0C3B24] active:scale-95 transition"
            >
              {hubSearchOpen ? <X className="w-5 h-5" /> : <Search className="w-5 h-5" />}
            </button>
          ) : (
            <div className="min-w-[44px] h-10 px-3 rounded-full bg-[#082B1B]/75 border border-[#DFB958]/60 flex items-center justify-center text-[#FDE68A] text-xs font-extrabold tabular-nums">
              {tab === 'Vocab600'
                ? `${masteredVocabIds.length}/${TOP_QURAN_VOCAB.length}`
                : isStoriesMode
                ? `${KIDS_STORIES.length}`
                : `${completedLessonIds.length}/${ISLAMIC_LESSONS.length}`}
            </div>
          )
        }
      >
        {/* Live Universal Search Bar on Learn Hub when Search icon tapped */}
        {tab === 'Hub' && hubSearchOpen && (
          <div className="pt-0.5 pb-1">
            <div className="relative">
              <Search className="w-4 h-4 text-[#FDE68A]/80 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                autoFocus
                value={hubSearchQuery}
                onChange={(e) => setHubSearchQuery(e.target.value)}
                placeholder="Search Hifz, lessons, stories, Quran words..."
                className="w-full min-h-[44px] rounded-full bg-[#051E13]/85 border border-[#DFB958]/45 text-white placeholder:text-emerald-100/65 pl-10 pr-10 py-2 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#F5B935]/60"
              />
              {hubSearchQuery && (
                <button
                  type="button"
                  onClick={() => setHubSearchQuery('')}
                  aria-label="Clear Learn search"
                  className="w-8 h-8 rounded-full flex items-center justify-center text-emerald-100/80 hover:text-white absolute right-1.5 top-1/2 -translate-y-1/2"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        )}

        {/* Flagship 3-Segment Golden Pill Switcher shown on sub-tabs (Lessons / Top 600 / Stories) */}
        {tab !== 'Hub' && (
          <div className="grid grid-cols-3 gap-1 bg-[#051E13]/80 border border-[#DFB958]/25 p-1 rounded-full shadow-inner">
            {[
              { id: 'Hub' as const, label: 'Learn Hub', active: false },
              { id: 'All' as const, label: 'Lessons', active: isLessonsMode },
              { id: 'Vocab600' as const, label: 'Top 600', active: tab === 'Vocab600' },
            ].map((seg) => (
              <button
                key={seg.id}
                type="button"
                onClick={() => {
                  void triggerLightHaptic();
                  setTab(seg.id);
                  setActiveLessonId(null);
                  setActiveStoryId(null);
                  setCheckSelected(null);
                }}
                className={`min-h-[40px] px-2.5 py-1.5 rounded-full text-xs font-extrabold transition whitespace-nowrap active:scale-95 ${
                  seg.active
                    ? 'bg-gradient-to-b from-[#FDE073] via-[#F5B935] to-[#E5A31E] text-[#112A1E] shadow-[0_3px_10px_rgba(245,185,53,0.35)]'
                    : 'text-emerald-100/90 hover:text-white hover:bg-white/10'
                }`}
              >
                {seg.label}
              </button>
            ))}
          </div>
        )}

        {/* Category Filter Strip only when browsing Islamic Lessons */}
        {isLessonsMode && !activeLesson && (
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pt-0.5">
            {(['All', 'Aqidah', 'Akhlaq', 'Fiqh'] as const).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => {
                  setTab(item);
                  setActiveLessonId(null);
                  setCheckSelected(null);
                }}
                className={`min-h-[36px] px-3.5 py-1 rounded-full text-xs font-extrabold transition whitespace-nowrap flex-1 ${
                  tab === item
                    ? 'bg-white/20 text-[#FDE68A] border border-[#DFB958]/50'
                    : 'bg-white/8 text-emerald-100/85 hover:bg-white/15 border border-transparent'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        )}
      </FlagshipScreenHeader>

      {/* Persistent Sticky Curriculum & Recitation Progress Indicator (shown on Lessons view) */}
      {isLessonsMode && (() => {
        const curriculumPct = Math.round(
          (completedLessonIds.length / Math.max(1, ISLAMIC_LESSONS.length)) * 100
        );
        const hasLiveAudio =
          audioState.status !== 'idle' && Boolean(audioState.quranSequence.surahName);
        const liveAudioPct = Math.max(4, audioState.quranSequence.progressPercent || 0);

        return (
          <div
            aria-label="Persistent Learning Progress"
            className="sticky top-0 z-20 bg-[var(--bg-app)]/92 backdrop-blur-md border-b border-[var(--border-subtle)] px-4 py-2 transition-colors"
          >
            <div className="flex items-center justify-between gap-2 text-[11px] font-extrabold">
              <span className="text-[#14532D] dark:text-emerald-300 tabular-nums">
                Curriculum: {completedLessonIds.length}/{ISLAMIC_LESSONS.length} ({curriculumPct}%)
              </span>
              {hasLiveAudio ? (
                <span className="inline-flex items-center gap-1.5 text-amber-800 dark:text-amber-300 tabular-nums truncate max-w-[55%]">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse shrink-0" />
                  <span className="truncate">
                    {audioState.quranSequence.surahName} · Ayah{' '}
                    {audioState.quranSequence.currentAyah || 1} ({liveAudioPct}%)
                  </span>
                </span>
              ) : (
                <span className="text-[var(--text-muted)] tabular-nums">
                  {masteredVocabIds.length} words mastered
                </span>
              )}
            </div>
            <div className="mt-1.5 h-1.5 rounded-full bg-[var(--bg-elevated)] overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#14532D] via-[#22C55E] to-[#F59E0B] transition-all duration-300"
                style={{ width: `${Math.max(3, curriculumPct)}%` }}
              />
            </div>
          </div>
        );
      })()}

      <div className="px-4 pt-4">
        {activeLesson ? (
          <div className="rounded-3xl bg-[var(--bg-surface)] p-5 shadow-xs border border-[var(--border-subtle)] space-y-4">
            <div className="flex items-center justify-between text-xs text-emerald-800 dark:text-emerald-300 font-bold">
              <div className="flex items-center gap-2">
                <span>
                  {activeLesson.category} · {activeLesson.durationMin} min read
                </span>
                <span className="text-[11px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-900/40 text-[#14532D] dark:text-emerald-200 border border-emerald-200 dark:border-emerald-700/40">
                  {activeLesson.verification.status === 'Verified' ? '✓ Verified' : 'Under Review'}
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setActiveLessonId(null);
                  setCheckSelected(null);
                }}
                className="underline"
              >
                ← Back
              </button>
            </div>
            <h2 className="text-xl font-extrabold text-[var(--text-primary)]">{activeLesson.title}</h2>
            <p className="text-xs text-[var(--text-secondary)]">{activeLesson.subtitle}</p>
            <div className="rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-3.5 space-y-2.5 text-sm text-[var(--text-primary)] leading-relaxed">
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#14532D] dark:text-emerald-300">
                Verified Textual Summary
              </p>
              {activeLesson.content.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
            <div className="rounded-2xl bg-amber-50 dark:bg-amber-500/15 border border-amber-300 dark:border-amber-400/30 p-3.5">
              <p className="text-xs font-extrabold text-amber-900 dark:text-amber-300">
                Educational Takeaway & Personal Reflection
              </p>
              <p className="text-xs text-amber-950 dark:text-amber-100 mt-1">{activeLesson.keyTakeaway}</p>
            </div>

            {/* Quick Knowledge Check inside Lesson */}
            <div className="rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-3.5 space-y-2">
              <p className="text-xs font-extrabold text-[var(--text-primary)]">
                Quick Reflection Check: What is the primary focus of "{activeLesson.title}"?
              </p>
              {[
                activeLesson.keyTakeaway,
                'Skipping daily reflection and rushing through worship without presence of heart.',
              ].map((opt, idx) => {
                const isPicked = checkSelected === idx;
                const isCorrect = idx === 0;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setCheckSelected(idx)}
                    className={`w-full text-left p-2.5 rounded-xl border text-xs font-semibold transition flex items-center justify-between gap-2 ${
                      isPicked
                        ? isCorrect
                          ? 'bg-emerald-50 dark:bg-emerald-900/40 border-emerald-600 text-emerald-950 dark:text-emerald-100 font-bold'
                          : 'bg-rose-50 dark:bg-rose-950/40 border-rose-500 text-rose-900 dark:text-rose-200'
                        : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-primary)]'
                    }`}
                  >
                    <span className="line-clamp-2">{opt}</span>
                    {isPicked && isCorrect && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            <VerifiedSourceFooter
              source={activeLesson.verification.source}
              reference={activeLesson.verification.reference}
            />
            <button
              type="button"
              onClick={() => {
                markLessonCompleted(activeLesson.id);
                setActiveLessonId(null);
                setCheckSelected(null);
              }}
              className="w-full min-h-[46px] rounded-2xl bg-[#14532D] text-white font-extrabold text-xs hover:bg-emerald-800 transition flex items-center justify-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>
                {completedLessonIds.includes(activeLesson.id)
                  ? 'Completed ✓ (Tap to Return)'
                  : 'Mark Lesson Complete'}
              </span>
            </button>
          </div>
        ) : tab === 'Hub' ? (
          hubSearchOpen && normalizedHubQuery ? (
            <div className="space-y-4 max-w-4xl mx-auto">
              {matchedHubModules.length === 0 &&
              matchedHubLessons.length === 0 &&
              matchedHubStories.length === 0 &&
              matchedHubWords.length === 0 ? (
                <div className="rounded-[22px] bg-[var(--bg-surface)] border border-[#EAE0CA] dark:border-[var(--border-subtle)] p-6 text-center space-y-1.5">
                  <p className="text-sm font-extrabold text-[var(--text-primary)]">
                    No Learn results for &ldquo;{hubSearchQuery}&rdquo;
                  </p>
                  <p className="text-xs text-[var(--text-secondary)]">
                    Try searching Hifz, Seerah, Wudu, Prophet Yusuf, or a Quran word.
                  </p>
                </div>
              ) : (
                <>
                  {matchedHubModules.length > 0 && (
                    <div className="space-y-2">
                      <p className="text-xs font-extrabold uppercase tracking-wider text-[var(--text-muted)] px-1">
                        Learning Tools ({matchedHubModules.length})
                      </p>
                      <div className="rounded-[20px] bg-[var(--bg-surface)] border border-[#EAE0CA] dark:border-[var(--border-subtle)] divide-y divide-[var(--divider)] overflow-hidden">
                        {matchedHubModules.map((mod) => (
                          <button
                            key={mod.label}
                            type="button"
                            onClick={() => {
                              setHubSearchOpen(false);
                              setHubSearchQuery('');
                              mod.action();
                            }}
                            className="w-full min-h-[52px] px-4 py-3 flex items-center justify-between gap-2 text-left hover:bg-[#FAF6EC]/80 dark:hover:bg-white/5 transition"
                          >
                            <div>
                              <p className="text-sm font-extrabold text-[var(--text-primary)]">{mod.label}</p>
                              <p className="text-xs text-[var(--text-secondary)]">{mod.kind}</p>
                            </div>
                            <ChevronRight className="w-4 h-4 text-[#14532D] dark:text-emerald-300 shrink-0" />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {matchedHubLessons.length > 0 && (
                    <div className="space-y-2">
                      <p className="text-xs font-extrabold uppercase tracking-wider text-[var(--text-muted)] px-1">
                        Islamic Lessons ({matchedHubLessons.length})
                      </p>
                      <div className="rounded-[20px] bg-[var(--bg-surface)] border border-[#EAE0CA] dark:border-[var(--border-subtle)] divide-y divide-[var(--divider)] overflow-hidden">
                        {matchedHubLessons.map((l) => (
                          <button
                            key={l.id}
                            type="button"
                            onClick={() => {
                              setHubSearchOpen(false);
                              setHubSearchQuery('');
                              setTab('All');
                              setActiveLessonId(l.id);
                            }}
                            className="w-full min-h-[52px] px-4 py-3 flex items-center justify-between gap-2 text-left hover:bg-[#FAF6EC]/80 dark:hover:bg-white/5 transition"
                          >
                            <div className="min-w-0">
                              <p className="text-sm font-extrabold text-[var(--text-primary)] truncate">{l.title}</p>
                              <p className="text-xs text-[var(--text-secondary)] truncate">{l.category} · {l.durationMin} min</p>
                            </div>
                            <ChevronRight className="w-4 h-4 text-[#14532D] dark:text-emerald-300 shrink-0" />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {matchedHubStories.length > 0 && (
                    <div className="space-y-2">
                      <p className="text-xs font-extrabold uppercase tracking-wider text-[var(--text-muted)] px-1">
                        Islamic Stories ({matchedHubStories.length})
                      </p>
                      <div className="rounded-[20px] bg-[var(--bg-surface)] border border-[#EAE0CA] dark:border-[var(--border-subtle)] divide-y divide-[var(--divider)] overflow-hidden">
                        {matchedHubStories.map((s) => (
                          <button
                            key={s.id}
                            type="button"
                            onClick={() => {
                              setHubSearchOpen(false);
                              setHubSearchQuery('');
                              setTab('Stories');
                              setActiveStoryId(s.id);
                            }}
                            className="w-full min-h-[52px] px-4 py-3 flex items-center justify-between gap-2 text-left hover:bg-[#FAF6EC]/80 dark:hover:bg-white/5 transition"
                          >
                            <div className="min-w-0">
                              <p className="text-sm font-extrabold text-[var(--text-primary)] truncate">{s.title}</p>
                              <p className="text-xs text-[var(--text-secondary)] truncate">{s.category} · {s.duration}</p>
                            </div>
                            <ChevronRight className="w-4 h-4 text-[#14532D] dark:text-emerald-300 shrink-0" />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {matchedHubWords.length > 0 && (
                    <div className="space-y-2">
                      <p className="text-xs font-extrabold uppercase tracking-wider text-[var(--text-muted)] px-1">
                        Top 600 Quran Words ({matchedHubWords.length})
                      </p>
                      <div className="rounded-[20px] bg-[var(--bg-surface)] border border-[#EAE0CA] dark:border-[var(--border-subtle)] divide-y divide-[var(--divider)] overflow-hidden">
                        {matchedHubWords.map((w) => (
                          <button
                            key={w.id}
                            type="button"
                            onClick={() => {
                              setHubSearchOpen(false);
                              setHubSearchQuery('');
                              setTab('Vocab600');
                            }}
                            className="w-full min-h-[52px] px-4 py-3 flex items-center justify-between gap-2 text-left hover:bg-[#FAF6EC]/80 dark:hover:bg-white/5 transition"
                          >
                            <div className="min-w-0">
                              <p className="text-sm font-extrabold text-[var(--text-primary)] truncate">
                                {w.transliteration} — {w.meaning}
                              </p>
                            </div>
                            <span className="font-arabic text-lg font-bold text-[#14532D] dark:text-[#FDE68A] shrink-0">
                              {w.arabic}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          ) : (
            <LearnHubOverview
              words={TOP_QURAN_VOCAB}
              masteredVocabIds={masteredVocabIds}
              completedLessonIds={completedLessonIds}
              hifzPlans={hifzPlans}
              revisionItems={revisionItems}
              bookmarksCount={bookmarks.length}
              notesCount={personalNotes.length}
              studiedNames99Count={studiedNames99Numbers.length}
              seerahMilestoneCount={seerahMilestoneIds.length}
              streakDays={user.streakDays}
              onOpenTop600={() => setTab('Vocab600')}
              onOpenLessonsList={() => setTab('All')}
              onOpenStories={() => {
                setTab('Stories');
                setActiveStoryId(null);
              }}
              onOpenHifzStudio={() => setHifzStudioModalOpen(true)}
              onOpenQuranVocabulary={() => setQuranVocabModalOpen(true)}
              onOpenRecitationPractice={() => setRecitationModalOpen(true)}
              onOpenSurahMemorization={() => setMemorizationModalOpen(true)}
              onContinueJourney={handleContinueJourney}
              onSelectRoute={setAdultRoute}
              onOpenSpecialModule={triggerSpecialModule}
              overlapHeader={!hubSearchOpen}
            />
          )
        ) : isStoriesMode ? (
          activeStory ? (
            <div className="max-w-3xl mx-auto rounded-[24px] bg-[var(--bg-surface)] border border-[#EAE0CA] dark:border-[var(--border-subtle)] overflow-hidden shadow-xs">
              <div className="relative h-48 sm:h-56 overflow-hidden bg-[#0B3320]">
                <img
                  src={getStoryCoverArtwork(activeStory)}
                  alt={activeStory.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#062216]/90 via-[#062216]/30 to-transparent" />
                <div className="absolute bottom-3.5 left-4 right-4 text-white">
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#F5B935] text-[#112A1E] text-[11px] font-extrabold mb-1.5">
                    {activeStory.category} · {activeStory.duration}
                  </span>
                  <h2 className="text-xl font-extrabold leading-snug">{activeStory.title}</h2>
                </div>
              </div>

              <div className="p-5 space-y-4">
                <div className="flex items-center justify-between gap-2 text-xs font-bold text-[#14532D] dark:text-emerald-300">
                  <span>{activeStory.authenticityLabel}</span>
                  <button
                    type="button"
                    onClick={() => setActiveStoryId(null)}
                    className="underline min-h-[36px] px-1"
                  >
                    ← All Stories
                  </button>
                </div>

                <div className="space-y-3 text-sm text-[var(--text-primary)] leading-relaxed">
                  {activeStory.pages.map((para, i) => (
                    <p
                      key={i}
                      className="rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-3.5"
                    >
                      {para}
                    </p>
                  ))}
                </div>

                <div className="rounded-2xl bg-amber-50 dark:bg-amber-500/15 border border-amber-300 dark:border-amber-400/30 p-4">
                  <p className="text-xs font-extrabold text-amber-900 dark:text-amber-300">
                    Moral &amp; Reflection
                  </p>
                  <p className="text-xs text-amber-950 dark:text-amber-100 mt-1 leading-relaxed">
                    {activeStory.moral}
                  </p>
                </div>

                <VerifiedSourceFooter
                  source={activeStory.authenticityLabel || 'Verified Islamic Heritage'}
                  reference={activeStory.sourceReference || 'Quran & Classical Seerah Sources'}
                />

                <button
                  type="button"
                  onClick={() => setActiveStoryId(null)}
                  className="w-full min-h-[46px] rounded-full bg-[#14532D] text-white font-extrabold text-xs hover:bg-emerald-800 transition"
                >
                  Back to Islamic Stories Library
                </button>
              </div>
            </div>
          ) : (
            <div className="max-w-4xl mx-auto space-y-3.5">
              {/* Filter Pills + Search */}
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                {(['All', 'Prophets', 'Companions', 'Character'] as const).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setStoryFilter(cat)}
                    className={`min-h-[38px] px-3.5 rounded-full text-xs font-extrabold transition whitespace-nowrap ${
                      storyFilter === cat
                        ? 'bg-[#14532D] text-white shadow-xs'
                        : 'bg-[var(--bg-surface)] border border-[#EAE0CA] dark:border-[var(--border-subtle)] text-[var(--text-secondary)]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="relative">
                <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={storySearch}
                  onChange={(e) => setStorySearch(e.target.value)}
                  placeholder="Search stories of Prophets, Sahaba & character..."
                  className="w-full min-h-[44px] rounded-full bg-[var(--bg-surface)] border border-[#EAE0CA] dark:border-[var(--border-subtle)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] pl-10 pr-4 py-2 text-xs font-medium"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {filteredStories.map((story) => (
                  <button
                    key={story.id}
                    type="button"
                    onClick={() => {
                      void triggerLightHaptic();
                      setActiveStoryId(story.id);
                    }}
                    className="rounded-[20px] bg-[var(--bg-surface)] border border-[#EAE0CA] dark:border-[var(--border-subtle)] hover:border-[#DFB958] p-3 flex items-center gap-3 text-left shadow-[0_3px_10px_rgba(20,55,35,0.05)] dark:shadow-none active:scale-[0.98] transition"
                  >
                    <img
                      src={getStoryCoverArtwork(story)}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-16 h-16 rounded-2xl object-cover shrink-0 border border-[#EAE0CA] dark:border-[var(--border-subtle)]"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] font-extrabold text-[#14532D] dark:text-[#FDE68A]">
                        {story.category} · {story.duration}
                      </p>
                      <p className="text-sm font-extrabold text-[var(--text-primary)] leading-snug line-clamp-1 mt-0.5">
                        {story.title}
                      </p>
                      <p className="text-xs text-[var(--text-secondary)] line-clamp-2 mt-0.5">
                        {story.summary}
                      </p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-[#14532D]/60 dark:text-emerald-200/60 shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )
        ) : tab === 'Vocab600' ? (
          <QuranVocabMasteryView
            words={TOP_QURAN_VOCAB}
            masteredVocabIds={masteredVocabIds}
            onToggleMastered={toggleVocabMastered}
            freeVocabLimit={FREE_VOCAB_LIMIT}
            adultPlusUnlocked={adultPlusUnlocked}
            onOpenPaywall={() => setVocabPaywallOpen(true)}
          />
        ) : (
          <div className="space-y-3">
            {/* Emerald-Gold Learning Journey Hero Anchor */}
            {(() => {
              const nextIncomplete =
                ISLAMIC_LESSONS.find((l) => !completedLessonIds.includes(l.id)) ||
                ISLAMIC_LESSONS[0];
              const pct = Math.round(
                (completedLessonIds.length / Math.max(1, ISLAMIC_LESSONS.length)) * 100
              );
              return (
                <div className="rounded-3xl bg-gradient-to-br from-[#0F3826] via-[#14532D] to-[#0B2D1E] text-white p-4 shadow-md border border-amber-400/25 space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[11px] font-extrabold uppercase tracking-wider text-amber-300">
                        Structured Islamic Curriculum
                      </p>
                      <h2 className="text-base font-extrabold leading-snug mt-0.5 truncate">
                        {nextIncomplete ? nextIncomplete.title : 'All Lessons Completed'}
                      </h2>
                      <p className="text-xs text-emerald-100/80 mt-0.5">
                        {completedLessonIds.length} of {ISLAMIC_LESSONS.length} lessons completed · {pct}% mastery
                      </p>
                    </div>
                    {nextIncomplete && (
                      <button
                        type="button"
                        onClick={() => {
                          setActiveLessonId(nextIncomplete.id);
                          setCheckSelected(null);
                        }}
                        className="min-h-[40px] px-3.5 py-2 rounded-full bg-gradient-to-r from-[#FDE68A] to-[#F59E0B] text-emerald-950 font-extrabold text-xs shrink-0 shadow-sm active:scale-95 transition"
                      >
                        {completedLessonIds.length > 0 ? 'Continue' : 'Start'}
                      </button>
                    )}
                  </div>
                  <div className="h-2 rounded-full bg-black/30 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#4ADE80] via-[#FDE68A] to-[#F59E0B] transition-all duration-300"
                      style={{ width: `${Math.max(4, pct)}%` }}
                    />
                  </div>
                </div>
              );
            })()}

            <div className="relative">
              <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={lessonSearch}
                onChange={(e) => setLessonSearch(e.target.value)}
                placeholder="Search lessons by title, topic or takeaway..."
                className="w-full rounded-full ilmizo-input pl-10 pr-4 py-2.5 text-xs font-medium shadow-2xs"
              />
            </div>
            {filteredLessons.length === 0 ? (
              <div className="rounded-2xl bg-[var(--bg-surface)] p-6 text-center border border-[var(--border-subtle)] text-xs text-[var(--text-secondary)]">
                No lessons match "{lessonSearch}". Try clearing your search filter.
              </div>
            ) : (
              filteredLessons.map((lesson, idx) => {
                const done = completedLessonIds.includes(lesson.id);
                return (
                  <motion.button
                    key={lesson.id}
                    type="button"
                    initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
                    animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                    transition={{
                      duration: prefersReducedMotion ? 0.01 : 0.22,
                      delay: prefersReducedMotion ? 0 : Math.min(idx * 0.03, 0.24),
                      ease: 'easeOut',
                    }}
                    onClick={() => {
                      setActiveLessonId(lesson.id);
                      setCheckSelected(null);
                    }}
                    className="w-full text-left rounded-2xl bg-[var(--bg-surface)] p-3.5 shadow-2xs border border-[var(--border-subtle)] hover:border-emerald-700/40 active:scale-[0.99] transition flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-12 h-12 rounded-2xl border flex items-center justify-center shrink-0 ${
                          iconStyles[idx % iconStyles.length]
                        }`}
                      >
                        <BookOpen className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <h3 className="text-sm font-extrabold text-[var(--text-primary)]">{lesson.title}</h3>
                          <span className="text-[11px] font-bold text-[var(--text-muted)]">
                            · {lesson.durationMin}m
                          </span>
                        </div>
                        <p className="text-xs text-[var(--text-secondary)] mt-0.5">{lesson.subtitle}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      {done && <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />}
                      <ChevronRight className="w-4 h-4 text-[var(--text-muted)]" />
                    </div>
                  </motion.button>
                );
              })
            )}
          </div>
        )}
      </div>

      <FamilyPlusPaywallModal
        open={vocabPaywallOpen}
        onClose={() => setVocabPaywallOpen(false)}
        skipParentGate
        triggerReason="Unlock all High-Frequency Quranic Words, Word-by-Word Hifz Studio, and Retention Analytics with Adult Quran Plus (₹99/yr) or Family Plus (₹199/yr)."
      />

      {/* Dedicated Full-Screen Hifz Studio Shadow-Blur Recall Window */}
      <HifzStudioModal
        open={hifzStudioModalOpen}
        onClose={() => setHifzStudioModalOpen(false)}
        user={user}
        hifzPlans={hifzPlans}
        revisionItems={revisionItems}
        onUpdateHifzProgress={updateHifzProgress}
        onAddHifzPlan={addHifzPlan}
        onRecordRevisionAttempt={recordRevisionAttempt}
        onOpenFullHifzRoute={() => {
          window.dispatchEvent(new CustomEvent('ilmizo:open-hifz-tab', { detail: 'My Hifz' }));
          setAdultRoute('hifz');
        }}
      />

      {/* Dedicated Full-Screen Quran Vocabulary Flip Deck & Meaning Sprint Window */}
      <QuranVocabularyModal
        open={quranVocabModalOpen}
        onClose={() => setQuranVocabModalOpen(false)}
        words={TOP_QURAN_VOCAB}
        masteredVocabIds={masteredVocabIds}
        onToggleMastered={toggleVocabMastered}
        freeVocabLimit={FREE_VOCAB_LIMIT}
        adultPlusUnlocked={adultPlusUnlocked}
        onOpenPaywall={() => {
          setQuranVocabModalOpen(false);
          setVocabPaywallOpen(true);
        }}
      />

      {/* Dedicated Blind Recitation Practice Window (Hidden Surah -> Reveal only on right recitation) */}
      <RecitationPracticeModal
        open={recitationModalOpen}
        onClose={() => setRecitationModalOpen(false)}
        user={user}
        initialSurahNumber={user.lastRead.surahNumber || 1}
      />

      {/* Dedicated 3-Step Scientific Surah Memorization Challenge Window */}
      <SurahMemorizationModal
        open={memorizationModalOpen}
        onClose={() => setMemorizationModalOpen(false)}
        user={user}
        onOpenFullHifzStudio={() => {
          window.dispatchEvent(new CustomEvent('ilmizo:open-hifz-tab', { detail: 'My Hifz' }));
          setAdultRoute('hifz');
        }}
      />
    </div>
  );
};

export interface AdultQuizCardConfig {
  id: string;
  title: string;
  count: string;
  level: 'Beginner' | 'Intermediate';
  tint: string;
  targetId?: string;
}

export const ADULT_QUIZ_CARDS: AdultQuizCardConfig[] = [
  {
    id: 'quiz_quran_knowledge',
    title: 'Quran Knowledge',
    count: '10 Questions',
    level: 'Beginner',
    tint: 'bg-sky-100 dark:bg-sky-500/20 text-sky-800 dark:text-sky-300',
  },
  {
    id: 'quiz_seerah_history',
    title: 'Islamic History',
    count: '10 Questions',
    level: 'Intermediate',
    tint: 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300',
  },
  {
    id: 'quiz_daily_duas',
    title: 'Daily Duas',
    count: '10 Questions',
    level: 'Beginner',
    tint: 'bg-amber-100 dark:bg-amber-500/20 text-amber-800 dark:text-amber-300',
  },
  {
    id: 'quiz_salah_wudu',
    title: 'Salah & Wudu',
    count: '10 Questions',
    level: 'Beginner',
    tint: 'bg-indigo-100 dark:bg-indigo-500/20 text-indigo-800 dark:text-indigo-300',
  },
  {
    id: 'quiz_names_99',
    title: '99 Names of Allah',
    count: '10 Questions',
    level: 'Intermediate',
    tint: 'bg-rose-100 dark:bg-rose-500/20 text-rose-800 dark:text-rose-300',
  },
];

export const AdultQuizzesScreen: React.FC = () => {
  const { quizAttempts, recordQuizAttempt, registerSubScreenBackHandler } = useIlmizo();
  const { t, language } = useTranslation();
  const quizUi = getDeepUiCopy(language);
  const [filter, setFilter] = useState<'All' | 'Beginner' | 'Intermediate'>('All');
  const [activePackId, setActivePackId] = useState<string | null>(null);
  const [qIndex, setQIndex] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [selectedByQuestionId, setSelectedByQuestionId] = useState<Record<string, number>>({});
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [hasSubmittedAttempt, setHasSubmittedAttempt] = useState(false);
  const [missedQuestionIndices, setMissedQuestionIndices] = useState<number[]>([]);
  const [retryOnlyMissed, setRetryOnlyMissed] = useState(false);

  const activePack = QUIZ_PACKS.find((p) => p.id === activePackId);

  useEffect(() => {
    if (activePackId) {
      registerSubScreenBackHandler(() => {
        setActivePackId(null);
        return true;
      });
      return () => registerSubScreenBackHandler(null);
    }
    registerSubScreenBackHandler(null);
    return () => registerSubScreenBackHandler(null);
  }, [activePackId, registerSubScreenBackHandler]);

  const activeQuestions =
    activePack && retryOnlyMissed && missedQuestionIndices.length > 0
      ? activePack.questions.filter((_, i) => missedQuestionIndices.includes(i))
      : activePack?.questions || [];

  const startQuiz = (id: string) => {
    setActivePackId(id);
    setQIndex(0);
    setSelectedOpt(null);
    setSelectedByQuestionId({});
    setScore(0);
    setFinished(false);
    setHasSubmittedAttempt(false);
    setMissedQuestionIndices([]);
    setRetryOnlyMissed(false);
  };

  const extraQuizCards = ADULT_QUIZ_CARDS.filter((c) =>
    filter === 'All' ? true : c.level === filter
  );

  return (
    <div className="pb-[calc(6.75rem+env(safe-area-inset-bottom))] lg:pb-12 bg-[var(--bg-app)] text-[var(--text-primary)] min-h-full overflow-x-clip transition-colors">
      {/* Screen 10: Flagship Quizzes Header */}
      <FlagshipScreenHeader
        bannerOpacity="vibrant"
        title={t('quizzes')}
        subtitle={quizUi.quizzesSubtitle}
        rightSlot={
          <div className="min-w-[44px] min-h-[36px] px-2.5 rounded-full bg-[#082B1B]/75 border border-[#DFB958]/70 flex items-center justify-center text-xs font-extrabold text-[#FDE68A] tabular-nums">
            {quizAttempts.length}
          </div>
        }
      >
        {!activePack && (
          <div className="grid grid-cols-3 gap-1.5 bg-[#051E13]/80 border border-[#DFB958]/25 p-1 rounded-full">
            {(['All', 'Beginner', 'Intermediate'] as const).map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => {
                  void triggerSelectionHaptic();
                  setFilter(lvl);
                }}
                className={`min-h-[38px] py-1.5 rounded-full text-xs font-extrabold transition active:scale-95 ${
                  filter === lvl
                    ? 'bg-gradient-to-b from-[#FDE073] via-[#F5B935] to-[#E5A31E] text-[#112A1E] shadow-[0_3px_10px_rgba(245,185,53,0.35)]'
                    : 'text-emerald-100/90 hover:bg-white/10'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        )}
      </FlagshipScreenHeader>

      <div className="px-4 pt-4 space-y-4 max-w-4xl mx-auto">
        {activePack && activeQuestions.length === 0 ? (
          <div className="rounded-3xl bg-[var(--bg-surface)] p-6 shadow-xs border border-[var(--border-subtle)] text-center space-y-3">
            <p className="text-sm font-extrabold text-[var(--text-primary)]">
              No questions available in this quiz pack.
            </p>
            <button
              type="button"
              onClick={() => setActivePackId(null)}
              className="px-4 py-2 rounded-xl bg-[#14532D] text-white text-xs font-extrabold"
            >
              Back to All Quizzes
            </button>
          </div>
        ) : activePack && activeQuestions.length > 0 ? (
          finished ? (
            <div className="rounded-3xl bg-[var(--bg-surface)] p-6 shadow-xs border border-[var(--border-subtle)] text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-amber-100 dark:bg-amber-500/20 text-amber-600 dark:text-amber-300 flex items-center justify-center mx-auto">
                <Award className="w-8 h-8" />
              </div>
              <h2 className="text-xl font-extrabold text-[var(--text-primary)]">
                MashaAllah! Quiz Completed
              </h2>
              <p className="text-sm text-[var(--text-secondary)]">
                You scored{' '}
                <strong className="text-emerald-700 dark:text-emerald-300 tabular-nums">
                  {score} / {activeQuestions.length}
                </strong>{' '}
                in {activePack.title}.
              </p>
              {missedQuestionIndices.length > 0 && !retryOnlyMissed && (
                <button
                  type="button"
                  onClick={() => {
                    setRetryOnlyMissed(true);
                    setQIndex(0);
                    setSelectedOpt(null);
                    setSelectedByQuestionId({});
                    setScore(0);
                    setFinished(false);
                    setHasSubmittedAttempt(false);
                  }}
                  className="w-full min-h-[44px] rounded-2xl bg-amber-100 dark:bg-amber-500/20 text-amber-950 dark:text-amber-200 border border-amber-300 dark:border-amber-400/30 font-extrabold text-xs"
                >
                  Retry {missedQuestionIndices.length} Missed Question(s)
                </button>
              )}
              <button
                type="button"
                onClick={() => setActivePackId(null)}
                className="w-full min-h-[46px] rounded-2xl bg-[#14532D] text-white font-extrabold text-xs"
              >
                Back to All Quizzes
              </button>
            </div>
          ) : (
            <div className="rounded-3xl bg-[var(--bg-surface)] p-5 shadow-xs border border-[var(--border-subtle)] space-y-4">
              <div className="flex items-center justify-between text-xs font-bold text-[var(--text-secondary)]">
                <span>
                  {activePack.title} {retryOnlyMissed ? '(Retry Missed)' : ''}
                </span>
                <span className="tabular-nums">
                  {qIndex + 1}/{activeQuestions.length}
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-emerald-100 dark:bg-emerald-950 overflow-hidden">
                <div
                  className="h-full bg-[#14532D] dark:bg-emerald-400 transition-all"
                  style={{ width: `${((qIndex + 1) / activeQuestions.length) * 100}%` }}
                />
              </div>
              <h2 className="text-base font-extrabold text-[var(--text-primary)]">
                {activeQuestions[qIndex].prompt}
              </h2>
              <div className="space-y-2">
                {activeQuestions[qIndex].options.map((opt, idx) => {
                  const isSelected = selectedOpt === idx;
                  const isCorrect = idx === activeQuestions[qIndex].correctIndex;
                  let style =
                    'bg-[var(--bg-elevated)] border-[var(--border-subtle)] text-[var(--text-primary)]';
                  if (selectedOpt !== null) {
                    if (isCorrect)
                      style =
                        'bg-emerald-50 dark:bg-emerald-900/40 border-emerald-600 text-emerald-950 dark:text-emerald-100 font-bold';
                    else if (isSelected)
                      style =
                        'bg-rose-50 dark:bg-rose-950/40 border-rose-500 text-rose-900 dark:text-rose-200';
                  }
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={selectedOpt !== null}
                      onClick={() => {
                        const currentQ = activeQuestions[qIndex];
                        setSelectedOpt(idx);
                        const nextMap = { ...selectedByQuestionId, [currentQ.id]: idx };
                        setSelectedByQuestionId(nextMap);
                        if (isCorrect) {
                          setScore((s) => s + 1);
                        } else {
                          setMissedQuestionIndices((prev) =>
                            prev.includes(qIndex) ? prev : [...prev, qIndex]
                          );
                        }
                      }}
                      className={`w-full text-left p-3.5 rounded-2xl border text-xs font-semibold transition flex items-center justify-between ${style}`}
                    >
                      <span>{opt}</span>
                      {selectedOpt !== null && isCorrect && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>
              {selectedOpt !== null && (
                <div className="rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-3 text-xs text-[var(--text-secondary)] space-y-1">
                  <p className="font-bold text-[var(--text-primary)]">
                    {activeQuestions[qIndex].explanation}
                  </p>
                  <p className="text-[11px] text-[var(--text-muted)]">
                    Ref: {activeQuestions[qIndex].reference}
                  </p>
                </div>
              )}
              <button
                type="button"
                disabled={selectedOpt === null || hasSubmittedAttempt}
                onClick={() => {
                  if (qIndex + 1 < activeQuestions.length) {
                    setQIndex((i) => i + 1);
                    setSelectedOpt(null);
                  } else if (!hasSubmittedAttempt) {
                    setHasSubmittedAttempt(true);
                    const scored = scoreQuizSubmission(activeQuestions, selectedByQuestionId);
                    setScore(scored.score);
                    recordQuizAttempt({
                      quizId: activePack.id,
                      quizTitle: activePack.title,
                      score: scored.score,
                      total: scored.total,
                      mode: 'adult',
                    });
                    setFinished(true);
                  }
                }}
                className="w-full min-h-[46px] rounded-2xl bg-[#14532D] disabled:opacity-40 text-white font-extrabold text-xs"
              >
                {qIndex + 1 < activeQuestions.length ? 'Next Question' : 'Complete Quiz'}
              </button>
            </div>
          )
        ) : (
          <>
            <div className="space-y-2.5">
              {extraQuizCards.map((card) => (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => startQuiz(card.targetId || card.id)}
                  className="w-full text-left rounded-2xl bg-[var(--bg-surface)] p-3.5 shadow-2xs border border-[var(--border-subtle)] hover:border-emerald-700/40 transition flex items-center justify-between"
                >
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`w-11 h-11 rounded-2xl ${card.tint} flex items-center justify-center shrink-0`}
                    >
                      <BookOpen className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-extrabold text-[var(--text-primary)]">{card.title}</h3>
                      <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                        {card.count} · {card.level}
                      </p>
                    </div>
                  </div>
                  <Star className="w-5 h-5 text-amber-400 fill-current shrink-0" />
                </button>
              ))}
            </div>

            {/* Recorded Quiz Attempt History */}
            {quizAttempts.length > 0 && (
              <div className="rounded-3xl bg-[var(--bg-surface)] p-4 border border-[var(--border-subtle)] shadow-2xs space-y-2">
                <h3 className="text-xs font-extrabold text-[var(--text-primary)]">
                  Recent Recorded Quiz Attempts
                </h3>
                <div className="divide-y divide-[var(--divider)]">
                  {quizAttempts.slice(0, 5).map((att) => (
                    <div
                      key={att.id}
                      className="py-2 flex items-center justify-between text-xs"
                    >
                      <div>
                        <p className="font-bold text-[var(--text-primary)]">{att.quizTitle}</p>
                        <p className="text-[11px] text-[var(--text-muted)]">{att.completedAt}</p>
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-900/40 text-[#14532D] dark:text-emerald-200 font-extrabold tabular-nums">
                        {att.score}/{att.total}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export const AdultProgressScreen: React.FC = () => {
  const {
    hifzPlans,
    favoriteDuaIds,
    quizAttempts,
    completedLessonIds,
    masteredVocabIds,
    recentlyOpenedSurahs,
    salahRecords,
    bookmarks,
    learningEvents,
    dailyVerseActivity,
  } = useIlmizo();
  const { language } = useTranslation();
  const progressUi = getDeepUiCopy(language);
  const [tab, setTab] = useState<'Overview' | 'Streak' | 'Achievements'>('Overview');
  const [period, setPeriod] = useState<'daily' | 'weekly' | 'monthly' | 'all_time'>('weekly');

  const completedSurahsCount = hifzPlans.filter((p) => p.status === 'completed').length;
  const realLessonsCount = completedLessonIds.length;
  const realDuasSavedCount = favoriteDuaIds.length;
  const realQuizzesCount = quizAttempts.length;

  const periodStats = aggregateAdultProgressByPeriod({
    period,
    learningEvents,
    salahRecords,
    dailyVerseActivity,
    quizAttempts,
    baseDate: new Date(),
  });

  const streakDetails = computeLearningStreak({
    learningEvents,
    salahRecords,
    dailyVerseActivity,
    baseDate: new Date(),
  });

  // Build 7-day activity bars strictly from recorded salahRecords & learningEvents (zero fake offsets)
  const weeklyBars = Array.from({ length: 7 }, (_, idx) => {
    const offset = idx - 6;
    const key = getLocalDateKeyWithOffset(offset, new Date());
    const d = new Date();
    d.setDate(d.getDate() + offset);
    const dayLabel = d.toLocaleDateString('en-US', { weekday: 'short' });
    const prayers = salahRecords[key]?.prayers;
    const prayedCount = prayers
      ? Object.values(prayers).filter((s) => s === 'prayed_on_time' || s === 'prayed').length
      : 0;
    const eventsOnDay = learningEvents.filter((e) => e.dateKey === key).length;
    const totalActivityUnits = prayedCount + eventsOnDay;
    const heightPx = totalActivityUnits > 0 ? Math.min(60, 12 + totalActivityUnits * 8) : 6;
    return { key, day: dayLabel, h: heightPx, prayedCount, eventsOnDay };
  });

  const adultAchievements = [
    {
      id: 'ach_quran_reader',
      title: 'Consistent Quran Reader',
      desc: `Read ${periodStats.versesReadCount} verses (${period}) & saved ${bookmarks.length} bookmarks`,
      unlocked: periodStats.versesReadCount >= 1 || bookmarks.length >= 1,
    },
    {
      id: 'ach_hifz_guardian',
      title: 'Hifz Guardian (Juz Amma)',
      desc: `${completedSurahsCount} Surahs completed in Hifz Tracker`,
      unlocked: completedSurahsCount >= 5,
    },
    {
      id: 'ach_seeker_ilm',
      title: 'Seeker of Sacred Knowledge',
      desc: `Completed ${realLessonsCount} Islamic lessons & ${masteredVocabIds.length} Quranic words`,
      unlocked: realLessonsCount >= 1 || masteredVocabIds.length >= 3,
    },
    {
      id: 'ach_dua_memorizer',
      title: 'Hisn al-Muslim Companion',
      desc: `${realDuasSavedCount} verified Duas saved to favorites`,
      unlocked: realDuasSavedCount >= 3,
    },
  ];

  return (
    <div className="pb-[calc(6.75rem+env(safe-area-inset-bottom))] lg:pb-12 bg-[var(--bg-app)] text-[var(--text-primary)] min-h-full overflow-x-clip transition-colors">
      {/* Screen 11: Flagship My Progress Header */}
      <FlagshipScreenHeader
        bannerOpacity="vibrant"
        title={progressUi.myProgressTitle}
        subtitle={progressUi.myProgressSubtitle}
        rightSlot={<SyncStatusBadge compact />}
      >
        <div className="grid grid-cols-3 gap-1.5 bg-[#051E13]/80 border border-[#DFB958]/25 p-1 rounded-full">
          {(['Overview', 'Streak', 'Achievements'] as const).map((tName) => (
            <button
              key={tName}
              type="button"
              onClick={() => {
                void triggerSelectionHaptic();
                setTab(tName);
              }}
              className={`min-h-[38px] py-1.5 rounded-full text-xs font-extrabold transition active:scale-95 ${
                tab === tName
                  ? 'bg-gradient-to-b from-[#FDE073] via-[#F5B935] to-[#E5A31E] text-[#112A1E] shadow-[0_3px_10px_rgba(245,185,53,0.35)]'
                  : 'text-emerald-100/90 hover:bg-white/10'
              }`}
            >
              {tName}
            </button>
          ))}
        </div>
      </FlagshipScreenHeader>

      <div className="px-4 pt-4 space-y-3.5 max-w-4xl mx-auto">
        {tab === 'Overview' && (
          <>
            {/* Period Filter: Daily | Weekly | Monthly | All-Time */}
            <div className="grid grid-cols-4 gap-1 bg-[var(--bg-surface)] p-1 rounded-full border border-[var(--border-subtle)] shadow-2xs">
              {(
                [
                  { id: 'daily', label: 'Daily' },
                  { id: 'weekly', label: 'Weekly' },
                  { id: 'monthly', label: 'Monthly' },
                  { id: 'all_time', label: 'All-Time' },
                ] as const
              ).map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPeriod(p.id)}
                  className={`py-1.5 rounded-full text-[11px] font-extrabold transition ${
                    period === p.id
                      ? 'bg-[#14532D] text-white shadow-2xs'
                      : 'text-[var(--text-secondary)]'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>

            <div className="rounded-3xl bg-[var(--bg-surface)] p-5 shadow-xs border border-[var(--border-subtle)] space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-extrabold text-[var(--text-primary)]">Your Learning Journey</h2>
                <span className="text-[11px] font-bold text-emerald-800 dark:text-emerald-200 bg-emerald-50 dark:bg-emerald-900/40 px-2.5 py-0.5 rounded-full">
                  {streakDetails.activeDateKeys.length} Active Day(s)
                </span>
              </div>

              {/* Dynamic Emerald-Gold Circular Mastery Ring */}
              {(() => {
                const pct = Math.min(
                  100,
                  Math.round((realLessonsCount / Math.max(1, ISLAMIC_LESSONS.length)) * 100)
                );
                const radius = 56;
                const circumference = 2 * Math.PI * radius;
                const dashOffset = circumference - (circumference * Math.max(pct, 3)) / 100;
                return (
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-5 py-2">
                    <div className="relative w-36 h-36 flex items-center justify-center shrink-0">
                      <svg className="w-36 h-36 -rotate-90" viewBox="0 0 132 132" aria-hidden="true">
                        <defs>
                          <linearGradient id="ilmizoProgressGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#14532D" />
                            <stop offset="55%" stopColor="#22C55E" />
                            <stop offset="100%" stopColor="#F59E0B" />
                          </linearGradient>
                        </defs>
                        <circle
                          cx="66"
                          cy="66"
                          r={radius}
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="11"
                          className="text-emerald-950/10 dark:text-white/10"
                        />
                        <circle
                          cx="66"
                          cy="66"
                          r={radius}
                          fill="none"
                          stroke="url(#ilmizoProgressGrad)"
                          strokeWidth="11"
                          strokeLinecap="round"
                          strokeDasharray={circumference}
                          strokeDashoffset={dashOffset}
                          className="transition-all duration-500"
                        />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                        <span className="text-2xl font-extrabold text-[var(--text-primary)] tabular-nums leading-none">
                          {pct}%
                        </span>
                        <span className="text-[11px] font-bold text-[var(--text-secondary)] mt-1">
                          Overall
                        </span>
                      </div>
                    </div>

                    <div className="text-center sm:text-left space-y-1.5">
                      <p className="text-xs font-extrabold text-[#14532D] dark:text-amber-300 uppercase tracking-wider">
                        Curriculum Progress
                      </p>
                      <p className="text-base font-extrabold text-[var(--text-primary)] tabular-nums">
                        {realLessonsCount} of {ISLAMIC_LESSONS.length} Lessons Completed
                      </p>
                      <p className="text-xs text-[var(--text-secondary)]">
                        {streakDetails.currentStreakDays}-day active streak · {masteredVocabIds.length} Quranic words mastered
                      </p>
                    </div>
                  </div>
                );
              })()}

              {/* Period Activity Breakdown */}
              <div className="grid grid-cols-3 gap-2 text-center bg-[var(--bg-elevated)] rounded-2xl p-2.5 border border-[var(--border-subtle)]">
                <div>
                  <p className="text-base font-extrabold text-[#14532D] dark:text-emerald-300 tabular-nums">
                    {periodStats.versesReadCount}
                  </p>
                  <p className="text-[11px] font-bold text-[var(--text-secondary)]">Verses Read</p>
                </div>
                <div>
                  <p className="text-base font-extrabold text-[#14532D] dark:text-emerald-300 tabular-nums">
                    {periodStats.hifzRevisionsCount}
                  </p>
                  <p className="text-[11px] font-bold text-[var(--text-secondary)]">Hifz Reviews</p>
                </div>
                <div>
                  <p className="text-base font-extrabold text-[#14532D] dark:text-emerald-300 tabular-nums">
                    {periodStats.prayersCompletedCount}
                  </p>
                  <p className="text-[11px] font-bold text-[var(--text-secondary)]">Prayers Logged</p>
                </div>
              </div>

              {/* This Week Vertical Bar Chart */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <p className="text-xs font-bold text-[var(--text-primary)]">Last 7 Days (Recorded Activity)</p>
                  <p className="text-[11px] text-[var(--text-muted)]">
                    Quran words mastered: {masteredVocabIds.length}
                  </p>
                </div>
                <div className="grid grid-cols-7 gap-2 items-end h-24 pt-2 px-2">
                  {weeklyBars.map((b) => (
                    <div key={b.key} className="flex flex-col items-center gap-1.5">
                      <div
                        className={`w-4 rounded-md transition-all ${
                          b.prayedCount + b.eventsOnDay > 0
                            ? 'bg-[#14532D] dark:bg-emerald-400'
                            : 'bg-slate-200 dark:bg-emerald-950'
                        }`}
                        style={{ height: `${b.h}px` }}
                        title={`${b.day}: ${b.prayedCount} prayers, ${b.eventsOnDay} learning events`}
                      />
                      <span className="text-[11px] font-semibold text-[var(--text-muted)]">{b.day}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 3 Bottom Stat Cards */}
            <div className="grid grid-cols-3 gap-2.5 text-center">
              <div className="rounded-2xl bg-[var(--bg-surface)] p-3.5 shadow-2xs border border-[var(--border-subtle)]">
                <p className="text-2xl font-extrabold text-[var(--text-primary)] tabular-nums">
                  {completedSurahsCount}
                </p>
                <p className="text-xs font-bold text-[var(--text-secondary)] mt-0.5">Surahs</p>
                <p className="text-[11px] text-[var(--text-muted)]">
                  Memorized ({recentlyOpenedSurahs.length} opened)
                </p>
              </div>
              <div className="rounded-2xl bg-[var(--bg-surface)] p-3.5 shadow-2xs border border-[var(--border-subtle)]">
                <p className="text-2xl font-extrabold text-[var(--text-primary)] tabular-nums">
                  {realDuasSavedCount}
                </p>
                <p className="text-xs font-bold text-[var(--text-secondary)] mt-0.5">Duas</p>
                <p className="text-[11px] text-[var(--text-muted)]">Saved</p>
              </div>
              <div className="rounded-2xl bg-[var(--bg-surface)] p-3.5 shadow-2xs border border-[var(--border-subtle)]">
                <p className="text-2xl font-extrabold text-[var(--text-primary)] tabular-nums">
                  {realQuizzesCount}
                </p>
                <p className="text-xs font-bold text-[var(--text-secondary)] mt-0.5">Quizzes</p>
                <p className="text-[11px] text-[var(--text-muted)]">Completed</p>
              </div>
            </div>
          </>
        )}

        {tab === 'Streak' && (
          <div className="rounded-3xl bg-[var(--bg-surface)] p-5 shadow-xs border border-[var(--border-subtle)] space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-xs font-bold text-[var(--text-secondary)]">Current Learning Streak</p>
                <p className="text-3xl font-extrabold text-[var(--text-primary)] tabular-nums mt-0.5">
                  {streakDetails.currentStreakDays} Day{streakDetails.currentStreakDays === 1 ? '' : 's'}
                </p>
                <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                  Longest Streak: <strong className="text-[var(--text-primary)]">{streakDetails.longestStreakDays}d</strong> · Today:{' '}
                  <strong className="text-emerald-700 dark:text-emerald-300">
                    {streakDetails.isTodayActive ? 'Active ✓' : 'Not yet logged'}
                  </strong>
                </p>
              </div>
              <div className="flex items-center gap-2">
                <InfoDisclosure
                  label="Streak Rule"
                  sheetTitle="Streak & Local Timezone Rule"
                  sheetSubtitle="How Ilmizo records your daily consistency"
                >
                  <p>
                    A calendar day (<code>YYYY-MM-DD</code> in your local device timezone) counts as active when you read a Quran verse, complete a Hifz revision, log a Salah prayer, finish a lesson, or submit a quiz.
                  </p>
                  <p>
                    Merely opening a Surah list or browsing without reading does not count. Missing a full local calendar day resets the current streak to 0.
                  </p>
                </InfoDisclosure>
                <div className="w-11 h-11 rounded-2xl bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300 flex items-center justify-center">
                  <Sparkles className="w-5 h-5" />
                </div>
              </div>
            </div>
            <div className="grid grid-cols-7 gap-1.5 pt-1">
              {weeklyBars.map((b) => (
                <div
                  key={b.key}
                  className="rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-2 text-center"
                >
                  <p className="text-[11px] font-bold text-[var(--text-muted)]">{b.day}</p>
                  <p className="text-xs font-extrabold text-[#14532D] dark:text-emerald-300 mt-1 tabular-nums">
                    {b.prayedCount}/5
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'Achievements' && (
          <div className="space-y-2.5">
            {adultAchievements.map((ach) => (
              <div
                key={ach.id}
                className={`rounded-2xl p-4 border flex items-center justify-between gap-3 ${
                  ach.unlocked
                    ? 'bg-[var(--bg-surface)] border-[var(--border-subtle)] shadow-2xs'
                    : 'bg-[var(--bg-elevated)] border-[var(--border-subtle)] opacity-75'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 ${
                      ach.unlocked
                        ? 'bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300'
                        : 'bg-slate-200 dark:bg-emerald-950 text-[var(--text-muted)]'
                    }`}
                  >
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-extrabold text-[var(--text-primary)]">{ach.title}</h3>
                    <p className="text-xs text-[var(--text-secondary)] mt-0.5">{ach.desc}</p>
                  </div>
                </div>
                <span
                  className={`text-[11px] font-extrabold px-2.5 py-1 rounded-full shrink-0 ${
                    ach.unlocked
                      ? 'bg-emerald-100 dark:bg-emerald-900/50 text-[#14532D] dark:text-emerald-200'
                      : 'bg-[var(--bg-surface)] text-[var(--text-muted)] border border-[var(--border-subtle)]'
                  }`}
                >
                  {ach.unlocked ? 'Earned' : 'In Progress'}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export const AdultQiblaScreen: React.FC = () => {
  const { setAdultRoute, user, updateUser } = useIlmizo();
  const { language } = useTranslation();
  const qiblaUi = getDeepUiCopy(language);
  const [selectedCity, setSelectedCity] = useState(user.city || 'Jamshedpur');
  const [gpsStatus, setGpsStatus] = useState<string | null>(null);
  const [liveBearing, setLiveBearing] = useState<{
    bearing: number;
    dir: string;
    distKm: number;
  } | null>(null);
  const [deviceHeading, setDeviceHeading] = useState<number>(0);
  const [sensorActive, setSensorActive] = useState<boolean>(false);
  const [showAlignmentDetails, setShowAlignmentDetails] = useState(false);

  const cityBearings: Record<
    string,
    { bearing: number; dir: string; distKm: number; lat: number; lon: number }
  > = {
    Jamshedpur: { bearing: 278, dir: '278° WNW', distKm: 4720, lat: 22.8046, lon: 86.2029 },
    'New Delhi': { bearing: 266, dir: '266° W', distKm: 3815, lat: 28.6139, lon: 77.209 },
    Mumbai: { bearing: 280, dir: '280° WNW', distKm: 3520, lat: 19.076, lon: 72.8777 },
    London: { bearing: 119, dir: '119° ESE', distKm: 4790, lat: 51.5072, lon: -0.1276 },
    Istanbul: { bearing: 151, dir: '151° SSE', distKm: 2400, lat: 41.0082, lon: 28.9784 },
  };

  useEffect(() => {
    const handleOrientation = (e: DeviceOrientationEvent) => {
      const webkitCompass = (e as any).webkitCompassHeading;
      if (typeof webkitCompass === 'number') {
        setDeviceHeading(Math.round(webkitCompass));
        setSensorActive(true);
      } else if (typeof e.alpha === 'number') {
        setDeviceHeading(Math.round((360 - e.alpha) % 360));
        setSensorActive(true);
      }
    };

    window.addEventListener('deviceorientation', handleOrientation, true);
    return () => {
      window.removeEventListener('deviceorientation', handleOrientation, true);
    };
  }, []);

  const requestCompassSensor = async () => {
    const DOEvent = window.DeviceOrientationEvent as any;
    if (DOEvent && typeof DOEvent.requestPermission === 'function') {
      try {
        const res = await DOEvent.requestPermission();
        if (res === 'granted') {
          setGpsStatus('Compass permission granted. Rotate your device to receive live heading events.');
        } else {
          setGpsStatus('Compass permission denied; use interactive dial slider below.');
        }
      } catch {
        setGpsStatus('Compass sensor permission denied; use interactive dial slider below.');
      }
    } else {
      setGpsStatus('Rotate your phone (if equipped with a magnetometer) or drag the compass heading slider below.');
    }
  };

  const handleUseLiveGps = () => {
    if (!('geolocation' in navigator)) {
      setGpsStatus('Geolocation is not supported by this browser. Using selected city preset.');
      return;
    }
    setGpsStatus('Requesting GPS coordinates...');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const res = computeQiblaFromCoords(pos.coords.latitude, pos.coords.longitude);
        setLiveBearing(res);
        setSelectedCity('Live GPS');
        setGpsStatus(
          `Calibrated from live GPS (${pos.coords.latitude.toFixed(2)}°, ${pos.coords.longitude.toFixed(2)}°)`
        );
      },
      () => {
        setGpsStatus(
          'Location permission declined or unavailable. Using selected city preset.'
        );
      },
      { timeout: 6000 }
    );
  };

  const info =
    liveBearing ||
    cityBearings[selectedCity] || { bearing: 142, dir: '142° SE', distKm: 4720 };

  const relativeNeedleRotation = (info.bearing - deviceHeading + 360) % 360;
  const angularDiff = Math.min(
    Math.abs(info.bearing - deviceHeading),
    360 - Math.abs(info.bearing - deviceHeading)
  );
  const isAlignedWithQibla = angularDiff <= 6;
  const prevQiblaAlignedRef = useRef<boolean>(false);

  useEffect(() => {
    if (isAlignedWithQibla && !prevQiblaAlignedRef.current) {
      void triggerSuccessHaptic();
      playGentleCelebrationChime('star');
    }
    prevQiblaAlignedRef.current = isAlignedWithQibla;
  }, [isAlignedWithQibla]);

  return (
    <div className="pb-[calc(6.75rem+env(safe-area-inset-bottom))] lg:pb-12 bg-[var(--bg-app)] text-[var(--text-primary)] min-h-full overflow-x-clip transition-colors">
      {/* Flagship Worship Hub Qibla Header */}
      <FlagshipScreenHeader
        bannerOpacity="vibrant"
        title={qiblaUi.qiblaTitle}
        subtitle={qiblaUi.qiblaSubtitle}
        rightSlot={
          <button
            type="button"
            onClick={() => {
              void triggerSelectionHaptic();
              handleUseLiveGps();
            }}
            className="min-w-[44px] min-h-[44px] w-11 h-11 rounded-full bg-[#082B1B]/75 border border-[#DFB958]/70 hover:bg-white/10 text-[#FDE68A] flex items-center justify-center active:scale-95 transition"
            title="Calibrate from Live GPS"
            aria-label="Calibrate Qibla from Live GPS"
          >
            <LocateFixed className="w-4 h-4" />
          </button>
        }
      >
        <WorshipHubTabs activeRoute="qibla" onSelectRoute={setAdultRoute} variant="dark" />
      </FlagshipScreenHeader>

      <div className="px-4 pt-4 space-y-3.5 max-w-4xl mx-auto">
        {/* Framed 3D Qibla Compass & Live Bearing Card */}
        <section
          aria-label="Qibla Compass Dial"
          className="rounded-[24px] bg-[var(--bg-surface)] border border-[#E5E5D8] dark:border-[var(--border-subtle)] p-3.5 shadow-[0_6px_22px_rgba(18,52,32,0.08)] dark:shadow-none space-y-3.5"
        >
          <div className="relative overflow-hidden rounded-[20px] bg-[#0B2E1E] border border-[#C6DFB8]/50 dark:border-emerald-800/60 h-[268px] sm:h-[300px]">
            <img
              src="/assets/illustrations/adult_qibla_compass.webp"
              alt="3D Kaaba Qibla Compass"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#072215]/35 via-transparent to-[#072215]/55 pointer-events-none" />

            {/* Live Rotating Golden/Emerald Qibla Pointer Ring */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div
                className={`w-48 h-48 sm:w-52 sm:h-52 rounded-full border-2 transition-all duration-300 flex items-center justify-center relative ${
                  isAlignedWithQibla
                    ? 'border-emerald-400 shadow-[0_0_32px_rgba(52,211,153,0.75)]'
                    : 'border-amber-300/60'
                }`}
                style={{ transform: `rotate(${relativeNeedleRotation}deg)` }}
              >
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 flex flex-col items-center">
                  <div
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-extrabold uppercase tracking-wider shadow-md border ${
                      isAlignedWithQibla
                        ? 'bg-emerald-400 text-emerald-950 border-white'
                        : 'bg-gradient-to-b from-[#FDE073] to-[#F5B935] text-[#112A1E] border-amber-100'
                    }`}
                  >
                    {isAlignedWithQibla ? 'Aligned' : 'Qibla'}
                  </div>
                  <div
                    className={`w-0 h-0 border-l-[7px] border-l-transparent border-r-[7px] border-r-transparent border-b-[11px] ${
                      isAlignedWithQibla ? 'border-b-emerald-400' : 'border-b-amber-400'
                    }`}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Crisp Sage Bearing Summary matching Salah Next Prayer Card */}
          <div className="text-center space-y-1.5">
            <div className="flex items-center justify-center gap-2 flex-wrap">
              <span className="inline-flex items-center justify-center rounded-[14px] bg-[#D6E9C9] dark:bg-emerald-900/60 border border-[#C3DFB2] dark:border-emerald-700/50 px-4 py-1.5 text-[22px] font-extrabold tracking-tight text-[#112A1E] dark:text-[#FDE68A] tabular-nums">
                {info.dir}
              </span>
              {isAlignedWithQibla && (
                <span className="px-3 py-1 rounded-full bg-gradient-to-r from-[#14532D] to-[#166534] border border-[#F5B921]/70 text-[#FDE68A] text-xs font-extrabold shadow-sm">
                  Locked on Qibla ✓
                </span>
              )}
            </div>
            <p className="text-xs font-semibold text-[#3B5446] dark:text-emerald-100/85 leading-snug">
              From {selectedCity} · {info.distKm.toLocaleString()} km to Makkah
            </p>
            {gpsStatus && (
              <p className="text-xs font-bold text-[#14532D] dark:text-emerald-200 bg-[#EAF4E2] dark:bg-emerald-900/40 border border-[#C6DFB8] dark:border-emerald-700/40 rounded-2xl px-3.5 py-2 text-left leading-snug">
                {gpsStatus}
              </p>
            )}
          </div>
        </section>

        {/* Interactive Phone Heading Calibrator */}
        <div className="rounded-[22px] bg-[var(--bg-surface)] px-4 py-3.5 border border-[#E5E5D8] dark:border-[var(--border-subtle)] shadow-[0_4px_14px_rgba(18,52,32,0.05)] dark:shadow-none space-y-2.5">
          <div className="flex items-center justify-between gap-2 text-xs font-bold text-[var(--text-secondary)]">
            <span>
              Phone Heading:{' '}
              <strong className="text-[var(--text-primary)] tabular-nums">{deviceHeading}°</strong>
              {sensorActive ? ' (Sensor Live)' : ''}
            </span>
            <button
              type="button"
              onClick={() => {
                void triggerSuccessHaptic();
                setDeviceHeading(info.bearing);
              }}
              className="min-h-[36px] px-3 rounded-full bg-[#EAF4E2] dark:bg-emerald-900/50 border border-[#C3DFB2] dark:border-emerald-700/50 text-xs font-extrabold text-[#14532D] dark:text-[#FDE68A] whitespace-nowrap active:scale-95 transition"
            >
              Snap to {info.bearing}°
            </button>
          </div>
          <input
            type="range"
            min={0}
            max={359}
            value={deviceHeading}
            onChange={(e) => setDeviceHeading(Number(e.target.value))}
            aria-label="Rotate Compass Heading"
            className="w-full accent-[#14532D] dark:accent-amber-400 cursor-pointer h-2"
          />
        </div>

        {/* City Preset Selector */}
        <div className="flex flex-wrap justify-center gap-2">
          {Object.keys(cityBearings).map((city) => (
            <button
              key={city}
              type="button"
              onClick={() => {
                void triggerSelectionHaptic();
                setLiveBearing(null);
                setSelectedCity(city);
                updateUser({ city });
                setGpsStatus(null);
              }}
              className={`min-h-[40px] px-3.5 py-1.5 rounded-full text-xs font-extrabold transition active:scale-95 ${
                selectedCity === city
                  ? 'bg-[#14532D] text-white shadow-xs'
                  : 'bg-[var(--bg-surface)] border border-[#E5E5D8] dark:border-[var(--border-subtle)] text-[#2B4536] dark:text-emerald-100/85'
              }`}
            >
              {city}
            </button>
          ))}
        </div>

        {/* Action Row: GPS/Compass + Map Details */}
        <div className="grid grid-cols-1 min-[350px]:grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => {
              void triggerSelectionHaptic();
              handleUseLiveGps();
              requestCompassSensor();
            }}
            className="min-h-[46px] px-4 py-2.5 rounded-full bg-[var(--bg-surface)] border border-[#BFD8B6] dark:border-[var(--border-subtle)] text-[#14532D] dark:text-emerald-200 font-extrabold text-xs shadow-xs inline-flex items-center justify-center gap-1.5 active:scale-95 transition"
          >
            <LocateFixed className="w-4 h-4 shrink-0" />
            <span>Use GPS &amp; Compass</span>
          </button>
          <button
            type="button"
            onClick={() => {
              void triggerSelectionHaptic();
              setShowAlignmentDetails(!showAlignmentDetails);
            }}
            className="min-h-[46px] px-4 py-2.5 rounded-full bg-gradient-to-b from-[#175B32] to-[#0D3D20] text-white font-extrabold text-xs shadow-[0_3px_10px_rgba(20,83,45,0.28)] inline-flex items-center justify-center gap-1.5 active:scale-95 transition"
          >
            <span>{showAlignmentDetails ? 'Hide Map Info' : 'View Map Details'}</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>
        </div>

        {showAlignmentDetails && (
          <div className="rounded-[22px] bg-[var(--bg-surface)] p-4 border border-[#E5E5D8] dark:border-[var(--border-subtle)] text-left text-xs space-y-2 shadow-[0_4px_14px_rgba(18,52,32,0.05)] dark:shadow-none">
            <p className="font-extrabold text-[var(--text-primary)]">
              Great-Circle Qibla Vector to Al-Masjid al-Haram
            </p>
            <p className="text-[var(--text-secondary)] leading-relaxed">
              Target: Holy Kaaba (21.4225° N, 39.8262° E) · Bearing:{' '}
              <strong className="tabular-nums text-[var(--text-primary)]">{info.bearing}°</strong> clockwise from True North.
            </p>
            <p className="text-xs text-[var(--text-muted)]">
              Sensor Mode:{' '}
              <strong className="text-[var(--text-primary)]">
                {sensorActive ? 'Live Hardware Magnetometer Active' : 'Manual Heading Dial / Static Bearing'}
              </strong>
            </p>
            <a
              href="https://www.google.com/maps/dir/?api=1&destination=21.4225,39.8262"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#14532D] dark:text-[#FDE68A] underline pt-1"
            >
              <span>Open Holy Kaaba in External Google Maps</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        )}
      </div>
    </div>
  );
};

export const AdultTasbihScreen: React.FC = () => {
  const { setAdultRoute, user, updateUser, incrementTasbih, resetTasbih, setActiveDhikr } =
    useIlmizo();
  const { language } = useTranslation();
  const tasbihUi = getDeepUiCopy(language);
  const [tab, setTab] = useState<'Counter' | 'Guided' | 'Benefits'>('Counter');
  const [targetGoal, setTargetGoal] = useState<number>(33);
  const [confirmReset, setConfirmReset] = useState(false);
  const [milestoneNotice, setMilestoneNotice] = useState<string | null>(null);
  const milestoneTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (milestoneTimerRef.current) window.clearTimeout(milestoneTimerRef.current);
    };
  }, []);

  const showMilestone = (msg: string) => {
    setMilestoneNotice(msg);
    if (milestoneTimerRef.current) window.clearTimeout(milestoneTimerRef.current);
    milestoneTimerRef.current = window.setTimeout(() => setMilestoneNotice(null), 3200);
  };

  const dhikrList = [
    {
      arabic: 'سُبْحَانَ اللَّهِ',
      translit: 'SubhanAllah',
      meaning: 'Glory be to Allah',
      target: 33,
    },
    {
      arabic: 'الْحَمْدُ لِلَّهِ',
      translit: 'Alhamdulillah',
      meaning: 'All praise is due to Allah',
      target: 33,
    },
    {
      arabic: 'اللَّهُ أَكْبَرُ',
      translit: 'Allahu Akbar',
      meaning: 'Allah is the Greatest',
      target: 34,
    },
    {
      arabic: 'أَسْتَغْفِرُ اللَّهَ',
      translit: 'Astaghfirullah',
      meaning: 'I seek forgiveness from Allah',
      target: 100,
    },
    {
      arabic: 'اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ',
      translit: 'Salawat',
      meaning: 'O Allah, send blessings upon Muhammad ﷺ',
      target: 100,
    },
    {
      arabic: 'لَا إِلَٰهَ إِلَّا اللَّهُ',
      translit: 'La ilaha illallah',
      meaning: 'There is no deity worthy of worship except Allah',
      target: 100,
    },
  ];

  const activeIndex = user.activeDhikrIndex < dhikrList.length ? user.activeDhikrIndex : 0;
  const activeDhikr = dhikrList[activeIndex] || dhikrList[0];

  const handleTapCounter = () => {
    setConfirmReset(false);
    const activeTarget = tab === 'Guided' ? activeDhikr.target : targetGoal;
    const nextVal = user.tasbihCount + 1;
    if (nextVal >= activeTarget) {
      void triggerSuccessHaptic();
    } else {
      void triggerLightHaptic();
    }
    if ('vibrate' in navigator) {
      try {
        navigator.vibrate(nextVal >= activeTarget ? [20, 40, 20] : 18);
      } catch {
        // ignore vibration restriction
      }
    }
    incrementTasbih();
    // In Guided mode, auto-advance smoothly through Tasbihat Fatima (33 -> 33 -> 34)
    if (tab === 'Guided' && nextVal >= activeDhikr.target) {
      const guidedIdx = activeIndex < 3 ? activeIndex : 0;
      const nextIdx = (guidedIdx + 1) % 3;
      showMilestone(
        guidedIdx === 2
          ? 'MashaAllah! Completed full Tasbihat Fatima (33 · 33 · 34).'
          : `${activeDhikr.translit} (${activeDhikr.target}) complete · Next: ${dhikrList[nextIdx].translit}`
      );
      setActiveDhikr(nextIdx);
      resetTasbih();
    } else if (nextVal === activeTarget) {
      showMilestone(`Alhamdulillah! Completed ${activeTarget}x ${activeDhikr.translit}.`);
    }
  };

  const handleUndoTap = () => {
    if (user.tasbihCount <= 0) return;
    void triggerLightHaptic();
    setConfirmReset(false);
    updateUser({
      tasbihCount: Math.max(0, user.tasbihCount - 1),
      tasbihTotal: Math.max(0, user.tasbihTotal - 1),
    });
  };

  return (
    <div className="pb-[calc(6.75rem+env(safe-area-inset-bottom))] lg:pb-12 bg-[var(--bg-app)] text-[var(--text-primary)] min-h-full overflow-x-clip transition-colors">
      {/* Flagship Worship Hub Tasbih Header */}
      <FlagshipScreenHeader
        bannerOpacity="vibrant"
        title={tasbihUi.tasbihTitle}
        subtitle={tasbihUi.tasbihSubtitle}
        rightSlot={
          <div className="min-h-[36px] px-2.5 rounded-full bg-[#082B1B]/75 border border-[#DFB958]/70 flex items-center justify-center text-[11px] font-extrabold text-[#FDE68A] tabular-nums whitespace-nowrap">
            {user.tasbihTotal}
          </div>
        }
      >
        <WorshipHubTabs activeRoute="tasbih" onSelectRoute={setAdultRoute} variant="dark" />
        <div className="grid grid-cols-3 gap-1.5 bg-[#051E13]/80 border border-[#DFB958]/25 p-1 rounded-full">
          {(['Counter', 'Guided', 'Benefits'] as const).map((tName) => (
            <button
              key={tName}
              type="button"
              onClick={() => {
                void triggerSelectionHaptic();
                setTab(tName);
                if (tName === 'Guided' && activeIndex >= 3) {
                  setActiveDhikr(0);
                }
              }}
              className={`min-h-[36px] py-1.5 rounded-full text-xs font-extrabold transition active:scale-95 ${
                tab === tName
                  ? 'bg-gradient-to-b from-[#FDE073] via-[#F5B935] to-[#E5A31E] text-[#112A1E] shadow-[0_3px_10px_rgba(245,185,53,0.35)]'
                  : 'text-emerald-100/90 hover:bg-white/10'
              }`}
            >
              {tName}
            </button>
          ))}
        </div>
      </FlagshipScreenHeader>

      <div className="px-4 pt-4 text-center space-y-3.5 max-w-4xl mx-auto">
        {tab === 'Benefits' ? (
          <div className="rounded-[24px] bg-[var(--bg-surface)] p-5 shadow-[0_4px_14px_rgba(18,52,32,0.06)] dark:shadow-none border border-[#E5E5D8] dark:border-[var(--border-subtle)] text-left space-y-2.5">
            <h2 className="text-base font-extrabold text-[var(--text-primary)]">
              Virtues of Tasbihat Fatima
            </h2>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
              Glorifying Allah 33 times (SubhanAllah), praising Him 33 times (Alhamdulillah), and magnifying Him 34 times (Allahu Akbar) after every obligatory prayer brings forgiveness of sins even if they are like the foam of the sea.
            </p>
            <VerifiedSourceFooter source="Sahih Muslim 597" reference="Book of Prayer" />
          </div>
        ) : (
          <>
            {milestoneNotice && (
              <div
                role="status"
                aria-live="polite"
                className="rounded-2xl bg-[#14532D] text-white border border-[#DFB958]/60 px-4 py-2.5 text-xs font-extrabold flex items-center justify-center gap-2 shadow-sm"
              >
                <CheckCircle2 className="w-4 h-4 text-[#FDE68A] shrink-0" />
                <span>{milestoneNotice}</span>
              </div>
            )}

            {/* Active Dhikr Emerald & Gold Focus Card */}
            <div className="relative overflow-hidden rounded-[24px] bg-gradient-to-br from-[#0B2E1F] via-[#14532D] to-[#0F3826] border border-[#D4AF37]/45 px-5 py-4 text-white shadow-[0_6px_22px_rgba(11,46,31,0.2)] space-y-1">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 w-40 h-40 rounded-full bg-amber-400/15 blur-2xl"
              />
              <p className="font-arabic text-3xl text-[#FDE68A] font-bold drop-shadow-xs relative">
                {activeDhikr.arabic}
              </p>
              <p className="text-sm font-extrabold text-white relative">
                {activeDhikr.translit}
              </p>
              <p className="text-xs text-emerald-100/85 relative">{activeDhikr.meaning}</p>
            </div>

            {/* Target Loop Selector (Counter mode) or Guided Step Indicator */}
            {tab === 'Guided' ? (
              <div className="flex items-center justify-center gap-2 text-xs font-bold text-[var(--text-secondary)] tabular-nums">
                <span className={activeIndex === 0 ? 'text-[#14532D] dark:text-amber-300 font-extrabold' : ''}>
                  1. SubhanAllah 33
                </span>
                <span aria-hidden="true">·</span>
                <span className={activeIndex === 1 ? 'text-[#14532D] dark:text-amber-300 font-extrabold' : ''}>
                  2. Alhamdulillah 33
                </span>
                <span aria-hidden="true">·</span>
                <span className={activeIndex === 2 ? 'text-[#14532D] dark:text-amber-300 font-extrabold' : ''}>
                  3. Allahu Akbar 34
                </span>
              </div>
            ) : (
              <div className="flex items-center justify-center gap-1.5 flex-wrap">
                {[33, 99, 100, 1000].map((goal) => (
                  <button
                    key={goal}
                    type="button"
                    onClick={() => {
                      void triggerSelectionHaptic();
                      setTargetGoal(goal);
                    }}
                    className={`min-h-[38px] px-3.5 py-1 rounded-full text-xs font-extrabold tabular-nums transition active:scale-95 ${
                      targetGoal === goal
                        ? 'bg-[#14532D] text-white shadow-xs'
                        : 'bg-[var(--bg-surface)] border border-[#E5E5D8] dark:border-[var(--border-subtle)] text-[#2B4536] dark:text-emerald-100/85'
                    }`}
                  >
                    Target: {goal}
                  </button>
                ))}
              </div>
            )}

            {/* Expanded Thumb-Zone Tactile Surface wrapping TasbihTapRing */}
            <div
              onClick={handleTapCounter}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === ' ' || e.key === 'Enter') {
                  e.preventDefault();
                  handleTapCounter();
                }
              }}
              aria-label={`Tap anywhere to count ${activeDhikr.translit}`}
              className="rounded-[28px] bg-[var(--bg-surface)] border border-[#E5E5D8] dark:border-[var(--border-subtle)] py-4 px-4 shadow-2xs flex flex-col items-center justify-center gap-2 cursor-pointer select-none active:scale-[0.99] transition"
            >
              <div
                onClick={(e) => {
                  e.stopPropagation();
                }}
              >
                <TasbihTapRing
                  count={user.tasbihCount}
                  target={tab === 'Guided' ? activeDhikr.target : targetGoal}
                  onTap={handleTapCounter}
                />
              </div>
              <p className="text-xs font-semibold text-[var(--text-muted)]">
                Tap anywhere on this pad to count · Total today: <span className="tabular-nums font-extrabold text-[var(--text-primary)]">{user.tasbihTotal}</span>
              </p>
            </div>

            {/* Undo (-1) + Reset Controls */}
            <div className="flex items-center justify-center gap-2 flex-wrap">
              {confirmReset ? (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      void triggerLightHaptic();
                      resetTasbih();
                      setConfirmReset(false);
                    }}
                    className="min-h-[44px] px-5 py-2 rounded-full bg-rose-600 text-white font-extrabold text-xs shadow-xs active:scale-95 transition"
                  >
                    Confirm Reset to 0
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="min-h-[44px] px-4 py-2 rounded-full bg-[var(--bg-surface)] border border-[#E5E5D8] dark:border-[var(--border-subtle)] text-[var(--text-secondary)] font-extrabold text-xs active:scale-95 transition"
                  >
                    Cancel
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    disabled={user.tasbihCount <= 0}
                    onClick={handleUndoTap}
                    className="min-h-[44px] px-4 py-2 rounded-full bg-[var(--bg-surface)] border border-[#E5E5D8] dark:border-[var(--border-subtle)] text-[var(--text-primary)] disabled:opacity-35 font-extrabold text-xs inline-flex items-center gap-1.5 active:scale-95 transition tabular-nums"
                  >
                    <span>Undo -1</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      void triggerSelectionHaptic();
                      setConfirmReset(true);
                    }}
                    className="min-h-[44px] px-6 py-2 rounded-full bg-[#F3F8EE] dark:bg-amber-500/20 border border-[#B5D6A8] dark:border-amber-400/50 text-[#14532D] dark:text-[#FDE68A] font-extrabold text-xs shadow-xs inline-flex items-center gap-1.5 active:scale-95 transition"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset Counter</span>
                  </button>
                </>
              )}
            </div>

            {/* Curated Sunnah Dhikr Presets Grid */}
            <div className="space-y-2 pt-1 text-left">
              <p className="text-xs font-extrabold text-[var(--text-secondary)] px-1">
                Sunnah Dhikr Presets
              </p>
              <div className="grid grid-cols-3 gap-2 sm:gap-2.5">
                {dhikrList.map((d, idx) => (
                  <button
                    key={d.translit}
                    type="button"
                    onClick={() => {
                      void triggerSelectionHaptic();
                      setActiveDhikr(idx);
                      setTargetGoal(d.target);
                      if (idx >= 3 && tab === 'Guided') setTab('Counter');
                    }}
                    className={`min-h-[72px] rounded-[20px] px-1.5 py-3 border text-center transition active:scale-[0.97] ${
                      activeIndex === idx
                        ? 'bg-gradient-to-b from-[#E1F3D4] to-[#D6ECC5] dark:from-[#123B26] dark:to-[#0C2919] border-[#96CB88] dark:border-emerald-500/60 shadow-xs'
                        : 'bg-[var(--bg-surface)] border-[#E5E5D8] dark:border-[var(--border-subtle)]'
                    }`}
                  >
                    <p className="text-lg font-extrabold text-[#112A1E] dark:text-white tabular-nums leading-none">
                      {d.target}
                    </p>
                    <p className="text-[11px] min-[390px]:text-xs font-extrabold tracking-[-0.015em] text-[#284234] dark:text-emerald-100/90 mt-1.5 leading-tight truncate px-0.5">
                      {d.translit}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export const AdultCalendarScreen: React.FC = () => {
  const { setAdultRoute, user, updateUser } = useIlmizo();
  const { language } = useTranslation();
  const calendarUi = getDeepUiCopy(language);
  const [selectedSection, setSelectedSection] = useState<string | null>('events');

  const hijriToday = computeHijriDate(new Date(), user.hijriAdjustmentDays || 0);
  const [monthIdx, setMonthIdx] = useState(() =>
    Math.max(0, Math.min(11, hijriToday.monthNumber - 1))
  );
  const [selectedHijriDay, setSelectedHijriDay] = useState<number>(hijriToday.day);

  const hijriMonths = [
    { name: `Muharram ${hijriToday.year} AH`, greg: 'Month 1 · Sacred Month', event: '1st Muharram (Islamic New Year) & 10th Muharram (Day of Ashura)' },
    { name: `Safar ${hijriToday.year} AH`, greg: 'Month 2', event: 'Ayyam al-Beed (13th, 14th, 15th White Days Fasting)' },
    { name: `Rabi’ al-Awwal ${hijriToday.year} AH`, greg: 'Month 3', event: 'Prophetic Seerah Reflections & Hijrah Arrival in Madinah' },
    { name: `Rabi’ al-Thani ${hijriToday.year} AH`, greg: 'Month 4', event: 'Ayyam al-Beed Sunnah Fasting (13th–15th Rabi’ al-Thani)' },
    { name: `Jumada al-Ula ${hijriToday.year} AH`, greg: 'Month 5', event: 'White Days & Monday/Thursday Sunnah Fasts' },
    { name: `Jumada al-Akhirah ${hijriToday.year} AH`, greg: 'Month 6', event: 'Mid-Year Hijri Reflection & Hifz Review' },
    { name: `Rajab ${hijriToday.year} AH`, greg: 'Month 7 · Sacred Month', event: 'Sacred Month of Allah · Preparation for Ramadan' },
    { name: `Sha’ban ${hijriToday.year} AH`, greg: 'Month 8', event: 'Increased Sunnah Fasting ahead of Blessed Ramadan' },
    { name: `Ramadan ${hijriToday.year} AH`, greg: 'Month 9 · Fasting', event: 'Month of Obligatory Fasting, Quran Revelation & Laylat al-Qadr' },
    { name: `Shawwal ${hijriToday.year} AH`, greg: 'Month 10', event: '1st Shawwal: Eid al-Fitr & 6 Days of Shawwal Fasting' },
    { name: `Dhu al-Qa’dah ${hijriToday.year} AH`, greg: 'Month 11 · Sacred Month', event: 'Sacred Month · Preparation for Hajj' },
    { name: `Dhu al-Hijjah ${hijriToday.year} AH`, greg: 'Month 12 · Sacred Month', event: '9th Day of Arafah & 10th Eid al-Adha' },
  ];

  const activeMonth = hijriMonths[monthIdx] || hijriMonths[0];
  const reminders = user.calendarReminders || {
    whiteDays: true,
    mondayThursday: false,
    ashura: true,
    ramadan: true,
    arafah: true,
  };

  const rows = [
    {
      id: 'events',
      label: 'Islamic Events',
      sub: `${activeMonth.name}: ${activeMonth.event}`,
    },
    {
      id: 'dates',
      label: 'Important Dates (Estimated vs Confirmed)',
      sub: '10th Muharram (Ashura), 1st–30th Ramadan, 1st Shawwal (Eid al-Fitr), 9th Dhu al-Hijjah (Arafah), 10th Dhu al-Hijjah (Eid al-Adha). All future Islamic dates are astronomical/tabular estimates until confirmed by local crescent sighting.',
    },
    {
      id: 'months',
      label: 'Learn about Months',
      sub: 'The 4 Sacred Months (Al-Ashhur al-Hurum) are Muharram, Rajab, Dhu al-Qa’dah, and Dhu al-Hijjah (Quran 9:36).',
    },
    {
      id: 'reminders',
      label: 'In-App Observing Preferences',
      sub: 'Toggle your personal observance reminders below (persisted locally on this device; does not schedule background OS push notifications).',
    },
  ];

  return (
    <div className="pb-[calc(6.75rem+env(safe-area-inset-bottom))] lg:pb-12 bg-[var(--bg-app)] text-[var(--text-primary)] min-h-full overflow-x-clip transition-colors">
      {/* Flagship Worship Hub Islamic Calendar Header */}
      <FlagshipScreenHeader
        bannerOpacity="vibrant"
        title={calendarUi.calendarTitle}
        subtitle={calendarUi.calendarSubtitle}
        rightSlot={
          <InfoDisclosure
            variant="dark"
            label="Note"
            sheetTitle="Hijri Lunar Date Convention"
            sheetSubtitle="Umm al-Qura / Tabular Islamic Estimate"
          >
            <p>
              Hijri lunar dates are calculated using the Umm al-Qura / Tabular Islamic convention and may vary by ±1–2 days depending on local crescent moon sighting.
            </p>
            <p>
              Use the Moon-Sighting Offset controls (-2d to +2d) to match your local Islamic authority.
            </p>
          </InfoDisclosure>
        }
      >
        <WorshipHubTabs activeRoute="calendar" onSelectRoute={setAdultRoute} variant="dark" />
      </FlagshipScreenHeader>

      <div className="px-4 pt-4 text-center space-y-3.5 max-w-4xl mx-auto">
        {/* Framed Scenic Hijri Hero Card + Moon Sighting Offset */}
        <div className="rounded-[24px] bg-[var(--bg-surface)] p-3.5 border border-[#E5E5D8] dark:border-[var(--border-subtle)] shadow-[0_6px_22px_rgba(18,52,32,0.08)] dark:shadow-none space-y-3">
          <div className="relative h-28 sm:h-32 w-full rounded-[18px] overflow-hidden border border-[#D8E5CF] dark:border-emerald-900/60">
            <img
              src="/assets/illustrations/adult_calendar_mosque.webp"
              alt="Hijri Mosque"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#072215]/75 via-[#072215]/20 to-transparent flex items-end justify-center pb-2.5 px-3">
              <h2 className="text-lg sm:text-xl font-extrabold text-white drop-shadow-xs">
                {hijriToday.formatted}
              </h2>
            </div>
          </div>

          <p className="text-xs font-semibold text-[#3B5446] dark:text-emerald-100/85">
            Gregorian:{' '}
            {new Date().toLocaleDateString('en-US', {
              weekday: 'short',
              day: 'numeric',
              month: 'short',
              year: 'numeric',
            })}
          </p>

          <div className="flex items-center justify-center gap-1.5 flex-wrap">
            <span className="text-xs font-bold text-[var(--text-secondary)]">Moon Offset:</span>
            {([-2, -1, 0, 1, 2] as const).map((adj) => (
              <button
                key={adj}
                type="button"
                onClick={() => {
                  void triggerSelectionHaptic();
                  updateUser({ hijriAdjustmentDays: adj });
                }}
                className={`min-h-[36px] min-w-[40px] px-2.5 py-1 rounded-full text-xs font-extrabold tabular-nums transition active:scale-95 ${
                  (user.hijriAdjustmentDays || 0) === adj
                    ? 'bg-[#14532D] text-white shadow-xs'
                    : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border border-[#E5E5D8] dark:border-[var(--border-subtle)]'
                }`}
              >
                {adj > 0 ? `+${adj}d` : `${adj}d`}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Hijri Month Selector + Visual Sun–Sat Lunar Calendar Grid */}
        <div className="rounded-[24px] bg-[var(--bg-surface)] border border-[#E5E5D8] dark:border-[var(--border-subtle)] shadow-[0_4px_14px_rgba(18,52,32,0.06)] dark:shadow-none p-4 space-y-3.5">
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => {
                void triggerSelectionHaptic();
                setMonthIdx((i) => (i > 0 ? i - 1 : hijriMonths.length - 1));
                setSelectedHijriDay(1);
              }}
              className="min-w-[44px] min-h-[44px] w-11 h-11 rounded-full bg-[#EAF4E2] dark:bg-emerald-900/40 border border-[#D4E6C8] dark:border-emerald-700/40 text-[#14532D] dark:text-[#FDE68A] flex items-center justify-center active:scale-95 transition shrink-0"
              aria-label="Previous Hijri Month"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div className="min-w-0">
              <h3 className="text-base font-extrabold text-[#112A1E] dark:text-white leading-snug">
                {activeMonth.name}
              </h3>
              <p className="text-xs font-semibold text-[#3B5446] dark:text-emerald-100/80 mt-0.5">
                {activeMonth.greg}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                void triggerSelectionHaptic();
                setMonthIdx((i) => (i + 1) % hijriMonths.length);
                setSelectedHijriDay(1);
              }}
              className="min-w-[44px] min-h-[44px] w-11 h-11 rounded-full bg-[#EAF4E2] dark:bg-emerald-900/40 border border-[#D4E6C8] dark:border-emerald-700/40 text-[#14532D] dark:text-[#FDE68A] flex items-center justify-center active:scale-95 transition shrink-0"
              aria-label="Next Hijri Month"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {(() => {
            const viewedMonthNumber = monthIdx + 1;
            const daysInMonth = viewedMonthNumber % 2 === 1 ? 30 : 29;
            const todayWeekday = new Date().getDay();
            const isCurrentHijriMonth = viewedMonthNumber === hijriToday.monthNumber;
            // Anchor weekday cleanly from today for the current month, or deterministic lunar offset for adjacent months
            const firstDayOffset = isCurrentHijriMonth
              ? (((todayWeekday - ((hijriToday.day - 1) % 7)) % 7) + 7) % 7
              : (monthIdx * 2 + 1) % 7;

            const specialDayLabels: Record<number, string> = {
              13: 'Ayyam al-Beed (White Day Fast)',
              14: 'Ayyam al-Beed (White Day Fast)',
              15: 'Ayyam al-Beed (White Day Fast)',
            };
            if (viewedMonthNumber === 1) {
              specialDayLabels[1] = 'Islamic New Year (1st Muharram)';
              specialDayLabels[10] = 'Day of Ashura (10th Muharram)';
            } else if (viewedMonthNumber === 9) {
              specialDayLabels[1] = 'Beginning of Blessed Ramadan';
              specialDayLabels[27] = '27th Night of Ramadan (Seek Laylat al-Qadr)';
            } else if (viewedMonthNumber === 10) {
              specialDayLabels[1] = 'Eid al-Fitr (1st Shawwal)';
            } else if (viewedMonthNumber === 12) {
              specialDayLabels[9] = 'Day of Arafah (9th Dhu al-Hijjah)';
              specialDayLabels[10] = 'Eid al-Adha (10th Dhu al-Hijjah)';
            }

            const cells: Array<number | null> = [
              ...Array.from({ length: firstDayOffset }, () => null),
              ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
            ];
            const activeDayNote = specialDayLabels[selectedHijriDay];

            return (
              <div className="space-y-2.5">
                <div className="grid grid-cols-7 gap-1 text-[11px] font-bold text-[var(--text-muted)]">
                  {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
                    <div key={d} className={`py-1 ${d === 'Fri' ? 'text-[#14532D] dark:text-[#FDE68A]' : ''}`}>
                      {d}
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-7 gap-1">
                  {cells.map((dayNum, idx) => {
                    if (dayNum === null) {
                      return <div key={`empty-${idx}`} className="h-10" />;
                    }
                    const isTodayCell = isCurrentHijriMonth && dayNum === hijriToday.day;
                    const isSelectedCell = dayNum === selectedHijriDay;
                    const hasSpecialEvent = Boolean(specialDayLabels[dayNum]);
                    return (
                      <button
                        key={dayNum}
                        type="button"
                        onClick={() => {
                          void triggerLightHaptic();
                          setSelectedHijriDay(dayNum);
                        }}
                        className={`h-10 rounded-xl flex flex-col items-center justify-center relative text-xs font-extrabold tabular-nums transition ${
                          isTodayCell
                            ? 'bg-gradient-to-br from-[#14532D] to-[#16A34A] text-white ring-2 ring-amber-400 shadow-xs'
                            : isSelectedCell
                            ? 'bg-[#DDF0CE] dark:bg-emerald-900/60 text-[#112A1E] dark:text-[#FDE68A] border border-[#96CB88] dark:border-emerald-500/60'
                            : 'text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]'
                        }`}
                      >
                        <span>{dayNum}</span>
                        {hasSpecialEvent && (
                          <span
                            className={`w-1.5 h-1.5 rounded-full mt-0.5 ${
                              isTodayCell ? 'bg-amber-300' : 'bg-[#F59E0B]'
                            }`}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                <div className="rounded-2xl bg-[#F3F8EE] dark:bg-[var(--bg-elevated)] border border-[#D4E6C8] dark:border-[var(--border-subtle)] px-3.5 py-2.5 text-left flex items-start justify-between gap-2">
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-extrabold text-[#112A1E] dark:text-white tabular-nums">
                      {selectedHijriDay} {activeMonth.name}
                    </p>
                    <p className="text-[11.5px] text-[#3B5446] dark:text-emerald-100/80 leading-snug mt-0.5">
                      {activeDayNote || 'Lunar calendar estimate · Confirm with local crescent sighting'}
                    </p>
                  </div>
                  {activeDayNote && (
                    <span className="px-2.5 py-0.5 rounded-full bg-[#14532D] text-[#FDE68A] text-[11px] font-extrabold shrink-0">
                      Notable
                    </span>
                  )}
                </div>
              </div>
            );
          })()}
        </div>

        <div className="space-y-2.5 text-left">
          {rows.map((r) => (
            <div
              key={r.id}
              className="rounded-[22px] bg-[var(--bg-surface)] border border-[#E5E5D8] dark:border-[var(--border-subtle)] shadow-[0_4px_14px_rgba(18,52,32,0.05)] dark:shadow-none overflow-hidden"
            >
              <button
                type="button"
                onClick={() => {
                  void triggerSelectionHaptic();
                  setSelectedSection(selectedSection === r.id ? null : r.id);
                }}
                className="w-full min-h-[58px] px-4 py-3.5 flex items-center justify-between gap-3 text-left"
              >
                <div className="flex items-center gap-3 min-w-0 flex-1">
                  <div className="w-10 h-10 rounded-full bg-[#EAF4E2] dark:bg-emerald-900/40 border border-[#D4E6C8] dark:border-emerald-700/40 text-[#14532D] dark:text-[#FDE68A] flex items-center justify-center shrink-0">
                    <Calendar className="w-4 h-4" />
                  </div>
                  <span className="text-sm font-extrabold text-[#112A1E] dark:text-white leading-snug">
                    {r.label}
                  </span>
                </div>
                <ChevronRight
                  className={`w-4 h-4 text-[#14532D]/70 dark:text-emerald-200/70 shrink-0 transition-transform ${
                    selectedSection === r.id ? 'rotate-90' : ''
                  }`}
                />
              </button>
              {selectedSection === r.id && (
                <div className="px-4 pb-3.5 text-xs text-[var(--text-secondary)] border-t border-[var(--divider)] pt-2.5 leading-relaxed space-y-2">
                  <p>{r.sub}</p>
                  {r.id === 'reminders' && (
                    <div className="grid grid-cols-1 min-[350px]:grid-cols-2 gap-2 pt-1">
                      {(
                        [
                          { key: 'ashura', label: '10th Muharram (Ashura)' },
                          { key: 'whiteDays', label: 'Ayyam al-Beed (13-15th)' },
                          { key: 'ramadan', label: 'Ramadan Moon Sighting' },
                          { key: 'arafah', label: '9th Dhu al-Hijjah (Arafah)' },
                        ] as const
                      ).map((item) => {
                        const enabled = reminders[item.key];
                        return (
                          <button
                            key={item.key}
                            type="button"
                            onClick={() => {
                              void triggerSelectionHaptic();
                              updateUser({
                                calendarReminders: {
                                  ...reminders,
                                  [item.key]: !enabled,
                                },
                              });
                            }}
                            className={`min-h-[44px] p-2.5 rounded-2xl border text-left text-xs font-bold flex items-center justify-between gap-2 transition active:scale-[0.98] ${
                              enabled
                                ? 'bg-[#EAF4E2] dark:bg-emerald-900/40 border-[#96CB88] dark:border-emerald-700/50 text-[#14532D] dark:text-[#FDE68A]'
                                : 'bg-[var(--bg-elevated)] border-[var(--border-subtle)] text-[var(--text-muted)]'
                            }`}
                          >
                            <span className="leading-snug">{item.label}</span>
                            <span className="shrink-0 font-extrabold">{enabled ? 'ON' : 'OFF'}</span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const AdultTasksAndExpensesScreen: React.FC = () => {
  const {
    tasks,
    addTask,
    toggleTask,
    deleteTask,
    expenses,
    addExpense,
    deleteExpense,
  } = useIlmizo();

  const [tab, setTab] = useState<'tasks' | 'expenses' | 'zakat'>('tasks');
  const [addTaskSheetOpen, setAddTaskSheetOpen] = useState(false);
  const [addEntrySheetOpen, setAddEntrySheetOpen] = useState(false);
  const [pendingDelete, setPendingDelete] = useState<{
    kind: 'task' | 'expense';
    id: string;
    title: string;
  } | null>(null);

  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskCategory, setNewTaskCategory] = useState<'Deen' | 'Family' | 'Work' | 'Personal'>(
    'Deen'
  );
  const [newTaskPrayer, setNewTaskPrayer] = useState<PrayerName | 'Anytime'>('Fajr');

  const [expTitle, setExpTitle] = useState('');
  const [expAmount, setExpAmount] = useState('');
  const [expType, setExpType] = useState<'income' | 'expense' | 'sadaqah' | 'zakat'>('sadaqah');
  const [expCategory, setExpCategory] = useState<
    'Household' | 'Food' | 'Education' | 'Sadaqah' | 'Zakat' | 'Salary' | 'Other'
  >('Sadaqah');

  const [zakatableSavings, setZakatableSavings] = useState(250000);

  const openTasksCount = tasks.filter((t) => !t.completed).length;
  const completedTasksCount = tasks.filter((t) => t.completed).length;
  const totalIncome = expenses
    .filter((e) => e.type === 'income')
    .reduce((acc, e) => acc + e.amount, 0);
  const totalOutflow = expenses
    .filter((e) => e.type === 'expense')
    .reduce((acc, e) => acc + e.amount, 0);
  const totalCharity = expenses
    .filter((e) => e.type === 'sadaqah' || e.type === 'zakat')
    .reduce((acc, e) => acc + e.amount, 0);

  return (
    <div className="pb-28 bg-[var(--bg-app)] text-[var(--text-primary)] min-h-full transition-colors">
      <FlagshipScreenHeader
        title="Tasks & Sadaqah"
        subtitle={`${completedTasksCount} of ${tasks.length} tasks done · ₹${totalCharity.toLocaleString()} charity`}
        rightSlot={
          <button
            type="button"
            onClick={() => {
              void triggerLightHaptic();
              if (tab === 'expenses') {
                setAddEntrySheetOpen(true);
              } else {
                setAddTaskSheetOpen(true);
              }
            }}
            aria-label={tab === 'expenses' ? 'Log Sadaqah or Expense' : 'Add New Task'}
            className="min-w-[44px] min-h-[44px] rounded-full bg-gradient-to-b from-[#FCE18A] to-[#EAB308] text-[#0F291E] flex items-center justify-center shadow-xs active:scale-95 transition"
          >
            <Plus className="w-5 h-5" />
          </button>
        }
      >
        <div className="grid grid-cols-3 gap-1 bg-black/25 p-1 rounded-full border border-[#DFB958]/25">
          {[
            { id: 'tasks' as const, label: `Tasks (${openTasksCount})` },
            { id: 'expenses' as const, label: 'Sadaqah & Log' },
            { id: 'zakat' as const, label: 'Zakat 2.5%' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`min-h-[38px] py-1.5 rounded-full text-xs transition ${
                tab === item.id
                  ? 'bg-gradient-to-b from-[#FDE073] via-[#F5B935] to-[#E5A31E] text-[#112A1E] font-bold shadow-xs'
                  : 'text-emerald-100/85 hover:text-white font-semibold'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </FlagshipScreenHeader>

      <div className="px-4 pt-4 space-y-4 max-w-2xl mx-auto">
        {tab === 'tasks' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between px-1">
              <div>
                <h2 className="text-sm font-extrabold text-[var(--text-primary)]">
                  Today’s Deeds & Tasks
                </h2>
                <p className="text-xs text-[var(--text-secondary)]">
                  Anchored around your five daily prayers
                </p>
              </div>
              <PrimaryButton onClick={() => setAddTaskSheetOpen(true)} className="min-h-[40px] px-4 py-2 text-xs">
                <Plus className="w-4 h-4" />
                <span>Add Task</span>
              </PrimaryButton>
            </div>

            {tasks.length === 0 ? (
              <EmptyState
                icon={<CheckCircle2 className="w-6 h-6" />}
                title="No tasks scheduled yet"
                description="Add a simple daily goal like reading Surah Al-Mulk after Isha or calling your parents."
                action={
                  <PrimaryButton onClick={() => setAddTaskSheetOpen(true)}>
                    <Plus className="w-4 h-4" />
                    <span>Add Your First Task</span>
                  </PrimaryButton>
                }
              />
            ) : (
              <div className="rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] divide-y divide-[var(--divider)] overflow-hidden shadow-2xs">
                {tasks.map((task) => (
                  <div
                    key={task.id}
                    className="px-4 py-3.5 flex items-center justify-between gap-3 hover:bg-[var(--bg-elevated)]/50 transition"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        void triggerLightHaptic();
                        toggleTask(task.id);
                      }}
                      className="flex items-center gap-3.5 text-left flex-1 min-h-[44px]"
                    >
                      <div
                        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 transition ${
                          task.completed
                            ? 'bg-[#14532D] border-[#14532D] text-white'
                            : 'border-[var(--border-strong)] bg-[var(--bg-elevated)]'
                        }`}
                      >
                        {task.completed && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
                      </div>
                      <div className="min-w-0">
                        <p
                          className={`text-sm font-bold leading-snug ${
                            task.completed
                              ? 'line-through text-[var(--text-muted)]'
                              : 'text-[var(--text-primary)]'
                          }`}
                        >
                          {task.title}
                        </p>
                        <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                          {task.category} · {task.prayerAnchor === 'Anytime' ? 'Anytime' : `After ${task.prayerAnchor}`}
                        </p>
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setPendingDelete({ kind: 'task', id: task.id, title: task.title })
                      }
                      className="min-w-[40px] min-h-[40px] rounded-xl text-[var(--text-muted)] hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 flex items-center justify-center transition"
                      aria-label={`Delete task ${task.title}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {tab === 'expenses' && (
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-2.5">
              <div className="rounded-2xl bg-[var(--bg-surface)] p-3.5 border border-[var(--border-subtle)] shadow-2xs">
                <p className="text-xs text-[var(--text-secondary)] font-semibold">Income</p>
                <p className="text-base font-extrabold text-emerald-700 dark:text-emerald-300 tabular-nums mt-0.5">
                  ₹{totalIncome.toLocaleString()}
                </p>
              </div>
              <div className="rounded-2xl bg-[var(--bg-surface)] p-3.5 border border-[var(--border-subtle)] shadow-2xs">
                <p className="text-xs text-[var(--text-secondary)] font-semibold">Expenses</p>
                <p className="text-base font-extrabold text-[var(--text-primary)] tabular-nums mt-0.5">
                  ₹{totalOutflow.toLocaleString()}
                </p>
              </div>
              <div className="rounded-2xl bg-amber-50 dark:bg-amber-500/15 p-3.5 border border-amber-300/80 dark:border-amber-400/35 shadow-2xs">
                <p className="text-xs text-amber-900 dark:text-amber-300 font-bold">Sadaqah</p>
                <p className="text-base font-extrabold text-amber-950 dark:text-amber-100 tabular-nums mt-0.5">
                  ₹{totalCharity.toLocaleString()}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between px-1">
              <h2 className="text-sm font-extrabold text-[var(--text-primary)]">
                Charity & Expense History
              </h2>
              <PrimaryButton onClick={() => setAddEntrySheetOpen(true)} className="min-h-[40px] px-4 py-2 text-xs">
                <Plus className="w-4 h-4" />
                <span>Log Entry</span>
              </PrimaryButton>
            </div>

            {expenses.length === 0 ? (
              <EmptyState
                icon={<Wallet className="w-6 h-6" />}
                title="No entries logged yet"
                description="Track your Sadaqah, Zakat, and household spending privately on this device."
                action={
                  <PrimaryButton onClick={() => setAddEntrySheetOpen(true)}>
                    <Plus className="w-4 h-4" />
                    <span>Log First Entry</span>
                  </PrimaryButton>
                }
              />
            ) : (
              <div className="rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] divide-y divide-[var(--divider)] overflow-hidden shadow-2xs">
                {expenses.map((item) => (
                  <div
                    key={item.id}
                    className="px-4 py-3.5 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-[var(--text-primary)] truncate">
                        {item.title}
                      </p>
                      <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                        {item.category} · {item.type.charAt(0).toUpperCase() + item.type.slice(1)} · {item.date}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span
                        className={`text-sm font-extrabold tabular-nums ${
                          item.type === 'income'
                            ? 'text-emerald-700 dark:text-emerald-300'
                            : item.type === 'sadaqah' || item.type === 'zakat'
                            ? 'text-amber-700 dark:text-amber-300'
                            : 'text-[var(--text-primary)]'
                        }`}
                      >
                        {item.type === 'income' ? '+' : '-'}₹{item.amount.toLocaleString()}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setPendingDelete({ kind: 'expense', id: item.id, title: item.title })
                        }
                        className="min-w-[40px] min-h-[40px] rounded-xl text-[var(--text-muted)] hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 flex items-center justify-center transition"
                        aria-label={`Delete entry ${item.title}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {tab === 'zakat' && (
          <div className="rounded-3xl bg-[var(--bg-surface)] p-5 shadow-2xs border border-[var(--border-subtle)] space-y-4">
            <div>
              <h2 className="text-base font-extrabold text-[var(--text-primary)]">
                Annual Zakat (2.5%) Calculator
              </h2>
              <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                Enter your net Zakatable savings held for one lunar year above Nisab.
              </p>
            </div>
            <div className="space-y-1.5">
              <label
                htmlFor="zakat-savings-input"
                className="text-xs font-bold text-[var(--text-secondary)] block"
              >
                Zakatable Savings (₹)
              </label>
              <input
                id="zakat-savings-input"
                type="number"
                value={zakatableSavings}
                onChange={(e) => setZakatableSavings(Math.max(0, Number(e.target.value)))}
                className="w-full min-h-[48px] rounded-2xl ilmizo-input px-4 py-3 text-base font-extrabold tabular-nums"
              />
            </div>
            <div className="rounded-2xl bg-[#0F3826] text-white p-4 flex items-center justify-between gap-3">
              <div>
                <p className="text-xs text-emerald-200">Obligatory Zakat (2.5%)</p>
                <p className="text-2xl font-extrabold text-amber-300 tabular-nums mt-0.5">
                  ₹{Math.round(zakatableSavings * 0.025).toLocaleString()}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  addExpense({
                    title: 'Zakat Payment Logged',
                    amount: Math.round(zakatableSavings * 0.025),
                    type: 'zakat',
                    category: 'Zakat',
                    date: new Date().toISOString().slice(0, 10),
                  });
                  setTab('expenses');
                }}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-amber-400 text-emerald-950 font-extrabold text-xs shrink-0 active:scale-95 transition"
              >
                Log Zakat
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Add Task Bottom Sheet */}
      <BottomSheet
        open={addTaskSheetOpen}
        onClose={() => setAddTaskSheetOpen(false)}
        title="Add Daily Task"
        subtitle="Anchor a beneficial deed or reminder to a daily prayer"
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!newTaskTitle.trim()) return;
            addTask({
              title: newTaskTitle.trim(),
              category: newTaskCategory,
              prayerAnchor: newTaskPrayer,
              priority: 'high',
              dueDate: new Date().toISOString().slice(0, 10),
            });
            setNewTaskTitle('');
            setAddTaskSheetOpen(false);
          }}
          className="space-y-4"
        >
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-[var(--text-secondary)] block">
              Task Description
            </label>
            <input
              type="text"
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
              placeholder="e.g., Read Surah Al-Mulk after Isha"
              className="w-full min-h-[46px] rounded-2xl ilmizo-input px-4 py-2.5 text-sm"
              autoFocus
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <span className="text-xs font-bold text-[var(--text-secondary)] block">Category</span>
              <SelectSheetField
                value={newTaskCategory}
                onChange={(val) => setNewTaskCategory(val as any)}
                title="Task Category"
                options={[
                  { value: 'Deen', label: 'Deen' },
                  { value: 'Family', label: 'Family' },
                  { value: 'Work', label: 'Work' },
                  { value: 'Personal', label: 'Personal' },
                ]}
              />
            </div>
            <div className="space-y-1.5">
              <span className="text-xs font-bold text-[var(--text-secondary)] block">Prayer Anchor</span>
              <SelectSheetField
                value={newTaskPrayer}
                onChange={(val) => setNewTaskPrayer(val as any)}
                title="Prayer Anchor"
                options={[
                  { value: 'Fajr', label: 'After Fajr' },
                  { value: 'Dhuhr', label: 'After Dhuhr' },
                  { value: 'Asr', label: 'After Asr' },
                  { value: 'Maghrib', label: 'After Maghrib' },
                  { value: 'Isha', label: 'After Isha' },
                  { value: 'Anytime', label: 'Anytime' },
                ]}
              />
            </div>
          </div>

          <PrimaryButton type="submit" fullWidth disabled={!newTaskTitle.trim()}>
            <Plus className="w-4 h-4" />
            <span>Save Task</span>
          </PrimaryButton>
        </form>
      </BottomSheet>

      {/* Log Charity / Expense Bottom Sheet */}
      <BottomSheet
        open={addEntrySheetOpen}
        onClose={() => setAddEntrySheetOpen(false)}
        title="Log Sadaqah or Expense"
        subtitle="Saved privately on this device"
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const num = Number(expAmount);
            if (!expTitle.trim() || !num || num <= 0) return;
            addExpense({
              title: expTitle.trim(),
              amount: num,
              type: expType,
              category: expCategory,
              date: new Date().toISOString().slice(0, 10),
            });
            setExpTitle('');
            setExpAmount('');
            setAddEntrySheetOpen(false);
          }}
          className="space-y-4"
        >
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-[var(--text-secondary)] block">
              Description
            </label>
            <input
              type="text"
              value={expTitle}
              onChange={(e) => setExpTitle(e.target.value)}
              placeholder="e.g., Friday Masjid Sadaqah"
              className="w-full min-h-[46px] rounded-2xl ilmizo-input px-4 py-2.5 text-sm"
              autoFocus
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-[var(--text-secondary)] block">
                Amount (₹)
              </label>
              <input
                type="number"
                value={expAmount}
                onChange={(e) => setExpAmount(e.target.value)}
                placeholder="500"
                className="w-full min-h-[46px] rounded-2xl ilmizo-input px-4 py-2.5 text-sm font-bold tabular-nums"
              />
            </div>
            <div className="space-y-1.5">
              <span className="text-xs font-bold text-[var(--text-secondary)] block">Entry Type</span>
              <SelectSheetField
                value={expType}
                onChange={(val) => {
                  const next = val as any;
                  setExpType(next);
                  if (next === 'sadaqah') setExpCategory('Sadaqah');
                  else if (next === 'zakat') setExpCategory('Zakat');
                  else if (next === 'income') setExpCategory('Salary');
                  else setExpCategory('Household');
                }}
                title="Entry Type"
                options={[
                  { value: 'sadaqah', label: 'Sadaqah' },
                  { value: 'zakat', label: 'Zakat' },
                  { value: 'expense', label: 'Expense' },
                  { value: 'income', label: 'Income' },
                ]}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <span className="text-xs font-bold text-[var(--text-secondary)] block">Category</span>
            <SelectSheetField
              value={expCategory}
              onChange={(val) => setExpCategory(val as any)}
              title="Expense Category"
              options={[
                { value: 'Sadaqah', label: 'Sadaqah' },
                { value: 'Zakat', label: 'Zakat' },
                { value: 'Household', label: 'Household' },
                { value: 'Food', label: 'Food' },
                { value: 'Education', label: 'Education' },
                { value: 'Salary', label: 'Salary' },
                { value: 'Other', label: 'Other' },
              ]}
            />
          </div>

          <PrimaryButton
            type="submit"
            fullWidth
            disabled={!expTitle.trim() || !Number(expAmount) || Number(expAmount) <= 0}
          >
            <Plus className="w-4 h-4" />
            <span>Save Entry</span>
          </PrimaryButton>
        </form>
      </BottomSheet>

      {/* Delete Confirmation Sheet */}
      <BottomSheet
        open={pendingDelete !== null}
        onClose={() => setPendingDelete(null)}
        title="Confirm Removal"
        subtitle={pendingDelete?.title}
      >
        <p className="text-sm text-[var(--text-secondary)]">
          Remove this {pendingDelete?.kind === 'task' ? 'task' : 'entry'} from your device?
        </p>
        <div className="grid grid-cols-2 gap-2.5 pt-2">
          <button
            type="button"
            onClick={() => setPendingDelete(null)}
            className="min-h-[46px] rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-sm font-bold text-[var(--text-primary)]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => {
              if (pendingDelete) {
                if (pendingDelete.kind === 'task') deleteTask(pendingDelete.id);
                else deleteExpense(pendingDelete.id);
              }
              setPendingDelete(null);
            }}
            className="min-h-[46px] rounded-2xl bg-rose-600 text-white text-sm font-extrabold"
          >
            Remove
          </button>
        </div>
      </BottomSheet>
    </div>
  );
};

export const AdultMoreSettingsScreen: React.FC = () => {
  const {
    user,
    updateUser,
    setAdultRoute,
    setMode,
    isAudioMuted,
    toggleAudioMute,
    themeMode,
    setThemeMode,
  } = useIlmizo();
  const { language, setLanguage, supportedLanguages } = useTranslation();
  const [activeSheetRow, setActiveSheetRow] = useState<string | null>(null);
  const [hapticsOn, setHapticsOn] = useState<boolean>(() => isHapticsEnabled());
  const [persistentCountdownOn, setPersistentCountdownOn] = useState<boolean>(() =>
    isPersistentPrayerCountdownEnabled()
  );
  const [seniorModeOn, setSeniorModeOn] = useSeniorMinimalMode();
  const [scriptStyle, setScriptStyle] = useQuranScriptStyle();
  const [batteryGuardOpen, setBatteryGuardOpen] = useState(false);
  const [langFeedback, setLangFeedback] = useState<string | null>(null);
  const widgetCapability = getPrayerWidgetPlatformCapability();

  useEffect(() => {
    if (!langFeedback) return;
    const timer = window.setTimeout(() => setLangFeedback(null), 3200);
    return () => window.clearTimeout(timer);
  }, [langFeedback]);

  const shell = getAppShellLocaleLabels(language);
  const ui = getDeepUiCopy(language);
  const currentLangOption = supportedLanguages.find((l) => l.code === language);
  const currentLangLabel = currentLangOption
    ? currentLangOption.nativeLabel === currentLangOption.label
      ? currentLangOption.label
      : `${currentLangOption.nativeLabel} · ${currentLangOption.label}`
    : language.toUpperCase();
  const scriptLabel = scriptStyle === 'indopak' ? 'IndoPak (15-Line)' : 'Madani Uthmani';

  const sheetMetaMap: Record<string, { label: string; sub: string }> = {
    quran_settings: { label: shell.scriptFontTitle, sub: `${scriptLabel} · ${user.arabicFontScale}x` },
    language: { label: shell.languageSheetTitle, sub: currentLangLabel },
    audio: { label: ui.reciterSoundTitle, sub: isAudioMuted ? ui.badgeMuted : user.reciterName || 'Alafasy' },
    offline: { label: ui.offlineBackupTitle, sub: ui.offlineBackupSub },
    notifications: { label: ui.prayerRemindersTitle, sub: persistentCountdownOn ? ui.badgeOn : ui.badgeOptIn },
    appearance: { label: shell.appearanceGroup, sub: `${themeMode}` },
    help: { label: ui.privacyAboutTitle, sub: ui.privacyAboutSub },
  };
  const activeRowMeta = activeSheetRow ? sheetMetaMap[activeSheetRow] : null;

  return (
    <div className="pb-[calc(5.75rem+env(safe-area-inset-bottom))] lg:pb-12 bg-[var(--bg-app)] text-[var(--text-primary)] min-h-full transition-colors">
      {/* Flagship Emerald Mosque-Arch More & Settings Header */}
      <FlagshipScreenHeader
        title={shell.settingsTitle}
        subtitle={shell.settingsSubtitle}
        rightSlot={
          <button
            type="button"
            onClick={() => {
              void triggerLightHaptic();
              setAdultRoute('profile');
            }}
            aria-label="Open Profile"
            className="min-w-[44px] min-h-[44px] w-11 h-11 rounded-full bg-[#082B1B]/75 border border-[#DFB958]/70 hover:bg-white/10 text-[#FDE68A] flex items-center justify-center active:scale-95 transition"
          >
            <User className="w-4 h-4" />
          </button>
        }
      />

      <div className="px-4 pt-4 space-y-5 max-w-2xl mx-auto">
        {langFeedback && (
          <div
            role="status"
            aria-live="polite"
            className="rounded-2xl bg-[#14532D] text-white border border-[#DFB958]/60 px-4 py-3 text-xs font-bold flex items-center gap-2.5 shadow-sm"
          >
            <CheckCircle2 className="w-4 h-4 text-[#FDE68A] shrink-0" />
            <span className="truncate">{langFeedback}</span>
          </div>
        )}
        {/* Flagship Compact Member Sanctuary Card */}
        <div className="rounded-[24px] bg-gradient-to-r from-[#09321F] via-[#0F462A] to-[#082A1A] text-white border border-[#DFB958]/45 px-4 py-3.5 shadow-[0_8px_22px_rgba(7,32,20,0.2)] flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              void triggerLightHaptic();
              setAdultRoute('profile');
            }}
            className="flex items-center gap-3 min-w-0 flex-1 text-left group"
          >
            <div className="w-12 h-12 rounded-full bg-gradient-to-b from-[#FDE073] to-[#E5A31E] text-[#112A1E] font-extrabold text-lg flex items-center justify-center shrink-0 ring-2 ring-[#FEF3C7]/60">
              {(user.name || 'A').trim().charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0">
              <p className="text-base font-extrabold text-white leading-tight truncate group-hover:text-[#FDE68A] transition">
                {user.name}
              </p>
              <p className="text-xs text-emerald-100/85 mt-0.5 truncate tabular-nums">
                {user.city} · {user.streakDays}{ui.dayStreakSuffix}
              </p>
            </div>
          </button>
          <button
            type="button"
            onClick={() => {
              void triggerLightHaptic();
              setMode('kids');
            }}
            className="min-h-[40px] px-3.5 rounded-full bg-gradient-to-b from-[#FDE073] via-[#F5B935] to-[#E5A31E] text-[#112A1E] text-xs font-extrabold shrink-0 active:scale-95 transition shadow-xs whitespace-nowrap"
          >
            {ui.kidsWorldPill}
          </button>
        </div>
        {/* Group 1: Account */}
        <SettingsGroup title={shell.accountGroup}>
          <SettingsRow
            icon={<User className="w-4 h-4" />}
            title={shell.editProfileTitle}
            subtitle={shell.editProfileSub}
            onClick={() => setAdultRoute('profile')}
          />
          <SettingsRow
            icon={<Award className="w-4 h-4" />}
            title={shell.myProgressTitle}
            subtitle={shell.myProgressSub}
            onClick={() => setAdultRoute('progress')}
          />
          <SettingsRow
            icon={<Sparkles className="w-4 h-4" />}
            title={shell.personalizePlanTitle}
            subtitle={shell.personalizePlanSub}
            onClick={() => window.dispatchEvent(new Event('ilmizo:open-onboarding'))}
          />
        </SettingsGroup>

        {/* Group 2: Appearance */}
        <SettingsGroup title={shell.appearanceGroup}>
          <div className="p-4 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="text-sm font-bold text-[var(--text-primary)]">{shell.themeLabel}</p>
                <p className="text-xs text-[var(--text-secondary)]">
                  {ui.themeSub}
                </p>
              </div>
              <SyncStatusBadge compact tone="surface" />
            </div>
            <ThemeModeSegmentedControl value={themeMode} onChange={setThemeMode} />
          </div>
          <SettingsRow
            icon={<Globe className="w-4 h-4" />}
            title={shell.languageTitle}
            subtitle={shell.languageSub}
            value={currentLangLabel}
            onClick={() => setActiveSheetRow('language')}
          />
          <SettingsRow
            icon={<BookOpen className="w-4 h-4" />}
            title={shell.scriptFontTitle}
            subtitle={`${scriptLabel} · ${user.showTranslation ? ui.scriptTranslationVisible : ui.scriptTranslationHidden}`}
            value={`${user.arabicFontScale}x`}
            onClick={() => setActiveSheetRow('quran_settings')}
          />
          <SettingsRow
            icon={<Sparkles className="w-4 h-4" />}
            title={shell.hapticsTitle}
            subtitle={ui.hapticsSub}
            value={hapticsOn ? ui.badgeOn : ui.badgeOff}
            onClick={() => setActiveSheetRow('appearance')}
          />
          <SettingsRow
            icon={<User className="w-4 h-4" />}
            title={shell.seniorModeTitle}
            subtitle={ui.seniorModeSub}
            value={seniorModeOn ? ui.badgeOn : ui.badgeOff}
            onClick={() => {
              void triggerLightHaptic();
              setSeniorModeOn(!seniorModeOn);
            }}
          />
        </SettingsGroup>

        {/* Group 3: Family */}
        <SettingsGroup title={shell.familyGroup}>
          <SettingsRow
            icon={<Lock className="w-4 h-4" />}
            title={ui.parentHubLabel}
            subtitle={ui.parentHubRowSub}
            value={ui.badgeOpen}
            onClick={() => {
              void triggerLightHaptic();
              setMode('parent');
            }}
          />
          <SettingsRow
            icon={<Sparkles className="w-4 h-4" />}
            title={ui.kidsWorldPill}
            subtitle={ui.kidsWorldRowSub}
            value={ui.badgeSwitch}
            onClick={() => {
              void triggerLightHaptic();
              setMode('kids');
            }}
          />
        </SettingsGroup>

        {/* Group 4: Offline & Storage */}
        <SettingsGroup title={shell.offlineGroup}>
          <SettingsRow
            icon={<Volume2 className="w-4 h-4" />}
            title={ui.reciterSoundTitle}
            subtitle={user.reciterName || 'Mishary Rashid Alafasy'}
            value={isAudioMuted ? ui.badgeMuted : ui.badgeOn}
            onClick={() => setActiveSheetRow('audio')}
          />
          <SettingsRow
            icon={<Download className="w-4 h-4" />}
            title={ui.offlineBackupTitle}
            subtitle={ui.offlineBackupSub}
            value={ui.badgeOnDevice}
            onClick={() => setActiveSheetRow('offline')}
          />
        </SettingsGroup>

        {/* Group 5: Notifications */}
        <SettingsGroup title={shell.notificationsGroup}>
          <SettingsRow
            icon={<Bell className="w-4 h-4" />}
            title={ui.prayerRemindersTitle}
            subtitle={ui.prayerRemindersSub}
            value={persistentCountdownOn ? ui.badgeOn : ui.badgeOptIn}
            onClick={() => setActiveSheetRow('notifications')}
          />
          <SettingsRow
            icon={<ShieldCheck className="w-4 h-4" />}
            title={ui.batteryGuardTitle}
            subtitle={ui.batteryGuardSub}
            value={ui.badgeSetup}
            onClick={() => {
              void triggerLightHaptic();
              setBatteryGuardOpen(true);
            }}
          />
        </SettingsGroup>

        {/* Group 6: Privacy & About */}
        <SettingsGroup title={shell.privacyGroup}>
          <SettingsRow
            icon={<HelpCircle className="w-4 h-4" />}
            title={ui.privacyAboutTitle}
            subtitle={ui.privacyAboutSub}
            onClick={() => setActiveSheetRow('help')}
          />
        </SettingsGroup>
      </div>

      {/* Native-Style BottomSheet for all Settings Panels */}
      <BottomSheet
        open={activeSheetRow !== null}
        onClose={() => setActiveSheetRow(null)}
        title={activeRowMeta?.label || 'Settings'}
        subtitle={activeRowMeta?.sub}
      >
        {activeSheetRow === 'language' && (
          <div className="grid grid-cols-2 gap-2.5">
            {supportedLanguages.map((lang) => {
              const isSelected = language === lang.code;
              return (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => {
                    void triggerSelectionHaptic();
                    setLanguage(lang.code);
                    setActiveSheetRow(null);
                    const nextShell = getAppShellLocaleLabels(lang.code);
                    setLangFeedback(`${nextShell.languageChangedToast} ${lang.nativeLabel} (${lang.label})`);
                  }}
                  className={`min-h-[56px] p-3 rounded-2xl border text-left text-xs transition active:scale-[0.98] flex items-center justify-between gap-2 ${
                    isSelected
                      ? 'bg-[#14532D] text-white border-[#D4AF37] font-bold shadow-sm'
                      : 'bg-[var(--bg-elevated)] text-[var(--text-primary)] border-[var(--border-subtle)] hover:border-[#14532D]/40'
                  }`}
                >
                  <div className="min-w-0">
                    <p className="font-bold text-sm truncate">{lang.nativeLabel}</p>
                    <p className={`text-xs truncate ${isSelected ? 'text-emerald-100' : 'opacity-75'}`}>
                      {lang.label}
                    </p>
                  </div>
                  {isSelected && <Check className="w-4 h-4 text-[#FDE68A] shrink-0" />}
                </button>
              );
            })}
          </div>
        )}

        {activeSheetRow === 'quran_settings' && (
          <div className="space-y-4">
            <div className="space-y-2">
              <span className="text-sm font-bold text-[var(--text-primary)] block">
                Qur&apos;an Arabic Script
              </span>
              <div className="grid grid-cols-2 gap-2">
                {(
                  [
                    { id: 'uthmani', label: 'Madani Uthmani', sub: 'King Fahd standard' },
                    { id: 'indopak', label: 'IndoPak 15-Line', sub: 'South Asian Naskh' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      void triggerLightHaptic();
                      setScriptStyle(opt.id);
                    }}
                    className={`min-h-[54px] p-3 rounded-2xl border text-left transition ${
                      scriptStyle === opt.id
                        ? 'bg-[#14532D] text-white border-[#D4AF37]'
                        : 'bg-[var(--bg-elevated)] text-[var(--text-primary)] border-[var(--border-subtle)]'
                    }`}
                  >
                    <p className="text-xs font-extrabold">{opt.label}</p>
                    <p
                      className={`text-[11px] mt-0.5 ${
                        scriptStyle === opt.id ? 'text-emerald-100' : 'text-[var(--text-secondary)]'
                      }`}
                    >
                      {opt.sub}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-[var(--divider)]">
              <span className="text-sm font-bold text-[var(--text-primary)]">Arabic Font Scale</span>
              <div className="flex gap-1.5">
                {[1, 2, 3, 4].map((scale) => (
                  <button
                    key={scale}
                    type="button"
                    onClick={() => updateUser({ arabicFontScale: scale })}
                    className={`min-w-[44px] min-h-[44px] rounded-xl text-xs font-bold transition ${
                      user.arabicFontScale === scale
                        ? 'bg-[#14532D] text-white'
                        : 'bg-[var(--bg-elevated)] text-[var(--text-primary)] border border-[var(--border-subtle)]'
                    }`}
                  >
                    {scale}x
                  </button>
                ))}
              </div>
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-[var(--divider)]">
              <span className="text-sm font-bold text-[var(--text-primary)]">
                Show Translation in Reader
              </span>
              <button
                type="button"
                onClick={() => updateUser({ showTranslation: !user.showTranslation })}
                className={`min-h-[42px] px-4 rounded-xl text-xs font-extrabold ${
                  user.showTranslation
                    ? 'bg-[#14532D] text-white'
                    : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border border-[var(--border-subtle)]'
                }`}
              >
                {user.showTranslation ? 'Visible' : 'Hidden'}
              </button>
            </div>
          </div>
        )}

        {activeSheetRow === 'audio' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <span className="text-sm font-bold text-[var(--text-primary)] block">
                  App Audio & Voice
                </span>
                <span className="text-xs text-[var(--text-secondary)]">
                  Plays only when you tap Play or Read Aloud
                </span>
              </div>
              <button
                type="button"
                onClick={toggleAudioMute}
                className={`min-h-[44px] px-4 py-1.5 rounded-xl text-xs font-extrabold shrink-0 ${
                  !isAudioMuted
                    ? 'bg-[#14532D] text-white'
                    : 'bg-rose-100 dark:bg-rose-950/50 text-rose-800 dark:text-rose-200 border border-rose-300 dark:border-rose-700/50'
                }`}
              >
                {!isAudioMuted ? 'Sound On' : 'Muted'}
              </button>
            </div>
            <div className="space-y-2 pt-3 border-t border-[var(--divider)]">
              <span className="text-sm font-bold text-[var(--text-primary)] block">
                Preferred Reciter
              </span>
              <SelectSheetField
                value={user.reciterName || 'Mishary Rashid Alafasy'}
                onChange={(val) => updateUser({ reciterName: val })}
                title="Choose Preferred Reciter"
                subtitle="Used across Quran Reader and Hifz Studio"
                options={[
                  { value: 'Mishary Rashid Alafasy', label: 'Mishary Rashid Alafasy' },
                  { value: 'Abdul Basit Abdus Samad', label: 'Abdul Basit Abdus Samad' },
                  { value: 'Abdur-Rahman as-Sudais', label: 'Abdur-Rahman as-Sudais' },
                  { value: 'Mahmoud Khalil Al-Husary', label: 'Mahmoud Khalil Al-Husary' },
                ]}
              />
            </div>
          </div>
        )}

        {activeSheetRow === 'appearance' && (
          <div className="space-y-4">
            <div className="space-y-2">
              <span className="text-sm font-bold text-[var(--text-primary)] block">Theme Mode</span>
              <ThemeModeSegmentedControl value={themeMode} onChange={setThemeMode} />
            </div>
            <div className="flex items-center justify-between border-t border-[var(--divider)] pt-3 gap-3">
              <div>
                <span className="text-sm font-bold text-[var(--text-primary)] block">Subtle Haptics</span>
                <span className="text-xs text-[var(--text-secondary)]">
                  Gentle tactile feedback on Tasbih, Salah & tabs
                </span>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={hapticsOn}
                onClick={() => {
                  const next = !hapticsOn;
                  setHapticsOn(next);
                  setHapticsEnabled(next);
                  if (next) void triggerLightHaptic();
                }}
                className={`min-h-[44px] px-4 py-1.5 rounded-xl text-xs font-extrabold shrink-0 ${
                  hapticsOn
                    ? 'bg-[#14532D] text-white'
                    : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border border-[var(--border-subtle)]'
                }`}
              >
                {hapticsOn ? 'Haptics On' : 'Off'}
              </button>
            </div>
          </div>
        )}

        {activeSheetRow === 'offline' && (
          <Suspense fallback={<div className="p-3 text-xs text-[var(--text-secondary)]">Loading offline tools…</div>}>
            <LocalDataManagerCard compact />
          </Suspense>
        )}

        {activeSheetRow === 'help' && (
          <div className="space-y-2.5 text-xs text-[var(--text-secondary)] leading-relaxed">
            <p className="text-sm font-extrabold text-[var(--text-primary)]">
              Ilmizo Verified Content & Privacy
            </p>
            <p>• Quran Arabic: Tanzil / King Fahd Glorious Quran Printing Complex Uthmani Script.</p>
            <p>• Duas & Adhkar: Hisn al-Muslim, Sahih al-Bukhari, Sahih Muslim, Sunan Abi Dawud & Jami` at-Tirmidhi.</p>
            <p>• Seerah: Ar-Raheeq Al-Makhtum & Sahih Hadith Compendiums.</p>
            <div className="pt-3 flex items-center justify-between border-t border-[var(--divider)]">
              <span className="text-xs font-bold text-emerald-800 dark:text-emerald-300">
                Saved on this device · Zero ads
              </span>
              <a
                href="/privacy-policy.html"
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[40px] px-4 inline-flex items-center rounded-full bg-[#14532D] text-white text-xs font-extrabold hover:brightness-110"
              >
                Privacy Policy
              </a>
            </div>
          </div>
        )}

        {activeSheetRow === 'notifications' && (
          <div className="space-y-3 text-xs text-[var(--text-secondary)]">
            <p className="leading-relaxed">
              Daily Salah & Hifz reminders configured for{' '}
              <strong className="text-[var(--text-primary)]">{user.name}</strong> ({user.city}).
            </p>
            <div className="rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-4 space-y-3">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-bold text-[var(--text-primary)]">
                    Persistent Next-Prayer Bar
                  </p>
                  <p className="text-xs text-[var(--text-secondary)]">
                    Silent ongoing status notification showing your next Salah time on Android.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={async () => {
                    const next = !persistentCountdownOn;
                    setPersistentCountdownOn(next);
                    void triggerLightHaptic();
                    await setPersistentPrayerCountdownEnabled(next);
                  }}
                  className={`min-h-[42px] px-3.5 rounded-xl text-xs font-extrabold border shrink-0 transition ${
                    persistentCountdownOn
                      ? 'bg-[#14532D] text-white border-[#14532D]'
                      : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
                  }`}
                >
                  {persistentCountdownOn ? 'Enabled' : 'Off'}
                </button>
              </div>
              <div className="rounded-xl bg-emerald-50/70 dark:bg-emerald-900/30 border border-emerald-900/15 dark:border-emerald-500/20 p-3">
                <p className="text-xs font-extrabold text-[#14532D] dark:text-emerald-300">
                  Home-Screen Prayer Widgets ({widgetCapability.platform.toUpperCase()})
                </p>
                <p className="text-xs text-[var(--text-secondary)] mt-0.5 leading-relaxed">
                  {widgetCapability.honestStatusNote}
                </p>
              </div>
            </div>
          </div>
        )}
      </BottomSheet>

      <OemBatteryGuardSheet
        open={batteryGuardOpen}
        onClose={() => setBatteryGuardOpen(false)}
      />
    </div>
  );
};

export const AdultProfileScreen: React.FC = () => {
  const {
    user,
    updateUser,
    bookmarks,
    openSurahForReading,
    personalNotes,
    addPersonalNote,
    deletePersonalNote,
    recentlyOpenedSurahs,
    quizAttempts,
    completedLessonIds,
    hifzPlans,
  } = useIlmizo();
  const { language } = useTranslation();
  const profileUi = getDeepUiCopy(language);
  const [activeSheet, setActiveSheet] = useState<string | null>(null);
  const [noteTitle, setNoteTitle] = useState('');
  const [noteBody, setNoteBody] = useState('');
  const [noteRef, setNoteRef] = useState('');
  const [editName, setEditName] = useState(user.name);
  const [editCity, setEditCity] = useState(user.city);

  const profileRows = [
    { id: 'bookmarks', label: `My Bookmarks (${bookmarks.length})`, icon: Bookmark },
    { id: 'notes', label: `My Notes (${personalNotes.length})`, icon: FileText },
    { id: 'achievements', label: 'My Achievements', icon: Award },
    { id: 'history', label: 'Learning History', icon: Clock },
    { id: 'account', label: 'Account Settings & Backup', icon: Settings },
  ];

  const activeRowMeta = profileRows.find((r) => r.id === activeSheet);

  return (
    <div className="pb-[calc(6.75rem+env(safe-area-inset-bottom))] lg:pb-12 bg-[var(--bg-app)] text-[var(--text-primary)] min-h-full overflow-x-clip transition-colors">
      {/* Screen 16: Flagship My Profile Header */}
      <FlagshipScreenHeader
        bannerOpacity="vibrant"
        title={profileUi.myProfileTitle}
        subtitle={`${user.city}, ${user.country} · ${user.streakDays}${profileUi.dayStreakSuffix}`}
        rightSlot={<SyncStatusBadge compact />}
      />

      <div className="px-4 pt-5 space-y-4 max-w-2xl mx-auto">
        {/* Centered Circular 3D Avatar */}
        <div className="flex flex-col items-center text-center">
          <CharacterAvatar character="Aqib" size="xl" />
          <h2 className="text-xl font-extrabold text-[var(--text-primary)] mt-2.5">{user.name}</h2>
          <p className="text-xs text-[var(--text-secondary)]">
            {user.city}, {user.country} · Streak: {user.streakDays} days
          </p>
        </div>

        {/* Keep Learning & Optional 7-Day Calm Plan Customizer */}
        <div className="rounded-2xl bg-amber-50 dark:bg-amber-500/15 border border-amber-300 dark:border-amber-400/35 p-4 flex flex-wrap items-center justify-between gap-3 shadow-2xs">
          <div className="flex items-center gap-3.5 min-w-0 flex-1">
            <div className="w-11 h-11 rounded-2xl bg-amber-400/30 flex items-center justify-center text-amber-900 dark:text-amber-300 shrink-0">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-[var(--text-primary)]">Your Calm Daily Routine</h3>
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed mt-0.5">
                Adjust your personal goals, child age band, or 7-day plan anytime — stored locally.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event('ilmizo:open-onboarding'))}
            className="min-h-[44px] px-4 rounded-xl bg-[#14532D] text-white text-xs font-extrabold shrink-0"
          >
            Edit 7-Day Plan
          </button>
        </div>

        {/* 5 Profile List Rows opening Native BottomSheet */}
        <div className="rounded-3xl bg-[var(--bg-surface)] divide-y divide-[var(--divider)] shadow-xs border border-[var(--border-subtle)] overflow-hidden">
          {profileRows.map((row) => {
            const Icon = row.icon;
            return (
              <button
                key={row.id}
                type="button"
                onClick={() => {
                  void triggerLightHaptic();
                  setActiveSheet(row.id);
                }}
                className="w-full min-h-[54px] px-4 py-3.5 flex items-center justify-between hover:bg-[var(--bg-elevated)] transition text-left"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-emerald-50 dark:bg-emerald-900/40 text-[#14532D] dark:text-emerald-300 flex items-center justify-center">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-sm font-bold text-[var(--text-primary)]">{row.label}</span>
                </div>
                <ChevronRight className="w-4 h-4 text-[var(--text-muted)]" />
              </button>
            );
          })}
        </div>
      </div>

      <BottomSheet
        open={activeSheet !== null}
        onClose={() => setActiveSheet(null)}
        title={activeRowMeta?.label || 'Profile'}
      >
        {activeSheet === 'bookmarks' && (
          <div className="space-y-2">
            {bookmarks.length === 0 ? (
              <p className="text-xs text-[var(--text-secondary)] py-4 text-center">
                No bookmarks saved yet. Tap the bookmark icon on any Quran verse to save it here.
              </p>
            ) : (
              bookmarks.map((bm) => (
                <button
                  key={bm.id}
                  type="button"
                  onClick={() => {
                    setActiveSheet(null);
                    openSurahForReading(bm.surahNumber, bm.ayahNumber);
                  }}
                  className="w-full text-left rounded-2xl bg-[var(--bg-elevated)] p-3 border border-[var(--border-subtle)] text-xs"
                >
                  <strong className="text-[var(--text-primary)]">
                    {bm.surahName} · Ayah {bm.ayahNumber}
                  </strong>
                  <p className="font-arabic text-lg text-[var(--text-primary)] mt-1">{bm.arabicSnippet}</p>
                </button>
              ))
            )}
          </div>
        )}

        {activeSheet === 'notes' && (
          <div className="space-y-3">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!noteTitle.trim() || !noteBody.trim()) return;
                addPersonalNote(
                  noteTitle.trim(),
                  noteBody.trim(),
                  noteRef.trim() || undefined
                );
                setNoteTitle('');
                setNoteBody('');
                setNoteRef('');
              }}
              className="space-y-2 rounded-2xl bg-[var(--bg-elevated)] p-3.5 border border-[var(--border-subtle)]"
            >
              <p className="text-xs font-extrabold text-[var(--text-primary)]">Add Reflection Note</p>
              <input
                type="text"
                value={noteTitle}
                onChange={(e) => setNoteTitle(e.target.value)}
                placeholder="Note title (e.g., Ayat al-Kursi reflection)..."
                className="w-full rounded-xl ilmizo-input px-3 py-2 text-xs"
              />
              <input
                type="text"
                value={noteRef}
                onChange={(e) => setNoteRef(e.target.value)}
                placeholder="Reference (optional, e.g. Al-Baqarah 2:255)..."
                className="w-full rounded-xl ilmizo-input px-3 py-2 text-xs"
              />
              <textarea
                rows={2}
                value={noteBody}
                onChange={(e) => setNoteBody(e.target.value)}
                placeholder="Write your reflection..."
                className="w-full rounded-xl ilmizo-input px-3 py-2 text-xs"
              />
              <button
                type="submit"
                className="w-full min-h-[42px] py-2 rounded-xl bg-[#14532D] text-white text-xs font-extrabold"
              >
                Save Note
              </button>
            </form>
            <div className="space-y-2">
              {personalNotes.map((note) => (
                <div
                  key={note.id}
                  className="rounded-xl bg-[var(--bg-elevated)] p-3 border border-[var(--border-subtle)] text-xs flex items-start justify-between gap-2"
                >
                  <div>
                    <p className="font-extrabold text-[var(--text-primary)]">{note.title}</p>
                    {note.surahReference && (
                      <p className="text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                        {note.surahReference} · {note.createdAt}
                      </p>
                    )}
                    <p className="text-[var(--text-secondary)] mt-1">{note.body}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => deletePersonalNote(note.id)}
                    className="text-[var(--text-muted)] hover:text-rose-500 p-1"
                    aria-label="Delete note"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeSheet === 'achievements' && (
          <div className="space-y-2 text-xs">
            <div className="rounded-xl bg-[var(--bg-elevated)] p-3 border border-[var(--border-subtle)] flex items-center justify-between">
              <span className="font-bold text-[var(--text-primary)]">Hifz Surahs Completed</span>
              <span className="font-extrabold text-[#14532D] dark:text-emerald-300 tabular-nums">
                {hifzPlans.filter((p) => p.status === 'completed').length} / 114
              </span>
            </div>
            <div className="rounded-xl bg-[var(--bg-elevated)] p-3 border border-[var(--border-subtle)] flex items-center justify-between">
              <span className="font-bold text-[var(--text-primary)]">Lessons Completed</span>
              <span className="font-extrabold text-[#14532D] dark:text-emerald-300 tabular-nums">
                {completedLessonIds.length} / {ISLAMIC_LESSONS.length}
              </span>
            </div>
          </div>
        )}

        {activeSheet === 'history' && (
          <div className="space-y-2.5 text-xs">
            <p className="font-bold text-[var(--text-primary)]">Recently Opened Surahs</p>
            <div className="flex flex-wrap gap-1.5">
              {recentlyOpenedSurahs.map((sNum) => {
                const sMeta = ALL_114_SURAHS.find((s) => s.number === sNum);
                return (
                  <button
                    key={sNum}
                    type="button"
                    onClick={() => {
                      setActiveSheet(null);
                      openSurahForReading(sNum, 1);
                    }}
                    className="px-3 py-1.5 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-xs font-bold text-[#14532D] dark:text-emerald-300"
                  >
                    {sNum}. {sMeta?.nameTranslit}
                  </button>
                );
              })}
            </div>
            {quizAttempts.length > 0 && (
              <p className="text-xs text-[var(--text-secondary)] pt-1">
                Last Quiz: {quizAttempts[0].quizTitle} ({quizAttempts[0].score}/
                {quizAttempts[0].total})
              </p>
            )}
          </div>
        )}

        {activeSheet === 'account' && (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                placeholder="Your Name"
                className="rounded-xl ilmizo-input px-3 py-2 text-xs font-bold"
              />
              <input
                type="text"
                value={editCity}
                onChange={(e) => setEditCity(e.target.value)}
                placeholder="Your City"
                className="rounded-xl ilmizo-input px-3 py-2 text-xs font-bold"
              />
            </div>
            <button
              type="button"
              onClick={() => {
                updateUser({
                  name: editName.trim() || user.name,
                  city: editCity.trim() || user.city,
                });
                setActiveSheet(null);
              }}
              className="w-full min-h-[42px] py-2 rounded-xl bg-amber-400 text-emerald-950 text-xs font-extrabold"
            >
              Save Profile Details
            </button>
            <Suspense fallback={<div className="p-3 text-xs text-[var(--text-secondary)]">Loading backup tools...</div>}>
              <LocalDataManagerCard compact />
            </Suspense>
          </div>
        )}
      </BottomSheet>
    </div>
  );
};
