import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  Flame,
  Moon,
  Play,
  RotateCcw,
  Search,
  Sparkles,
  Sun,
} from 'lucide-react';
import {
  AdultRoute,
  AppMode,
  ChildProfile,
  DailyVerseActivity,
  HifzPlan,
  PrayerName,
  PrayerStatus,
  UserProfile,
} from '../../types/ilmizo';
import { AdultFamilyAndAiCoachSection } from './AdultFamilyAndAiCoachSection';
import { HomeUniqueValueSection } from './HomeUniqueValueSection';
import { CharacterAvatar } from '../pwa/PWAComponents';
import {
  computeDailyFocusProgress,
  computeNextPrayerState,
  getLocalDateKey,
  Islamic3DIcon,
  IslamicIconVariant,
} from './AdultDesignSystem';
import { SpecialModuleId } from './SpecialModulesHub';
import {
  KhatamPresetDays,
  useKhatamPlanner,
} from '../../services/khatamPlannerService';
import { MUSHAF_TOTAL_PAGES } from '../../data/mushafPageMap';
import { BottomSheet } from '../sheets/BottomSheet';
import {
  triggerLightHaptic,
  triggerSelectionHaptic,
  triggerSuccessHaptic,
} from '../../services/hapticsService';
import { getAppShellLocaleLabels } from '../../services/bookTranslationService';
import { getDeepUiCopy, localizePrayerName } from '../../services/deepUiLocalization';
import {
  AdhkarPeriod,
  GlobalSearchResultItem,
  loadDailyAdhkarProgress,
  resolveSmartTimeContext,
} from '../../services/dailyHabitsEngine';
import { GlobalQuickSearchSheet } from './GlobalQuickSearchSheet';

export interface AdultHomeDashboardProps {
  user: UserProfile;
  hijriLabel: string;
  prayerTimings: Record<PrayerName, string>;
  activeSalahPrayers: Record<PrayerName, PrayerStatus>;
  isLiveTimingsSynced: boolean;
  activeHifzPlan?: HifzPlan;
  dailyVerseActivity?: DailyVerseActivity;
  activeChild?: ChildProfile;
  childrenProfiles?: ChildProfile[];
  onOpenAiVoiceCoach?: (surahNumber?: number) => void;
  onSelectMode: (mode: AppMode) => void;
  onSelectRoute: (route: AdultRoute) => void;
  onOpenTop600: () => void;
  onContinueReading: () => void;
  onOpenSurahAyah?: (surahNumber: number, ayahNumber: number) => void;
  onOpenTodayInMushaf: (surahNumber: number, ayahNumber: number, targetPage: number) => void;
  onOpenSpecialModule: (moduleId: SpecialModuleId) => void;
  onOpenProfile: () => void;
  onOpenProgress: () => void;
  onOpenGuidedAdhkar?: (period: AdhkarPeriod) => void;
  onOpenDuaCategory?: (categoryId: string) => void;
  onOpenDuaSearch?: (query: string) => void;
  onPlaySurahDirectly?: (surahNumber: number) => void;
  onToast?: (msg: string) => void;
  t: (key: any) => string;
}

const KHATAM_PRESETS: Array<{ days: KhatamPresetDays; label: string; desc: string }> = [
  { days: 30, label: '30 Days', desc: '1 Juz / day (~20 pages)' },
  { days: 60, label: '60 Days', desc: '½ Juz / day (~10 pages)' },
  { days: 90, label: '90 Days', desc: 'Steady (~7 pages / day)' },
  { days: 180, label: '180 Days', desc: 'Gentle (~4 pages / day)' },
];

function getFirstName(fullName: string): string {
  const trimmed = (fullName || '').trim();
  if (!trimmed) return 'Friend';
  return trimmed.split(/\s+/)[0];
}

function compactHijriLabel(label: string): string {
  return label
    .replace(/Jumādá al-ākhirah|Jumada al-Akhirah|Jumada al-Thani/gi, 'Jumada II')
    .replace(/Jumādá al-ūlá|Jumada al-Ula|Jumada al-Awwal/gi, 'Jumada I')
    .replace(/Rabīʻ al-ākhir|Rabiʻ al-Thani|Rabi al-Thani/gi, 'Rabi II')
    .replace(/Rabīʻ al-awwal|Rabiʻ al-Awwal|Rabi al-Awwal/gi, 'Rabi I')
    .replace(/Dhū al-Ḥijjah|Dhu al-Hijjah/gi, 'Dhul-Hijjah')
    .replace(/Dhū al-Qaʻdah|Dhu al-Qadah/gi, 'Dhul-Qadah')
    .trim();
}

function resolveDisplayHijriDate(rawHijriLabel: string, now: Date): string {
  const cleaned = (rawHijriLabel || '').trim();
  if (cleaned && cleaned.length > 8) {
    return compactHijriLabel(cleaned);
  }
  try {
    const formatted = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(now);
    return compactHijriLabel(formatted.replace(/\s*AH$/i, '') + ' AH');
  } catch {
    return cleaned || '1448 AH';
  }
}

/**
 * Golden Mihrab-Arch Mosque Emblem matching the Prayer Hero card reference
 */
const PrayerArchEmblem: React.FC = () => (
  <svg viewBox="0 0 60 64" className="w-11 h-12 sm:w-12 sm:h-13 shrink-0" aria-hidden="true">
    <defs>
      <linearGradient id="ilmizoMihrabFill" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#165E38" stopOpacity="0.95" />
        <stop offset="100%" stopColor="#082417" stopOpacity="0.98" />
      </linearGradient>
      <linearGradient id="ilmizoMihrabGold" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FEF08A" />
        <stop offset="55%" stopColor="#EAB308" />
        <stop offset="100%" stopColor="#CA8A04" />
      </linearGradient>
    </defs>
    {/* Pointed Mihrab Arch Frame */}
    <path
      d="M7 57 V28 C7 16 20 8 30 4 C40 8 53 16 53 28 V57 Z"
      fill="url(#ilmizoMihrabFill)"
      stroke="url(#ilmizoMihrabGold)"
      strokeWidth="2.2"
    />
    {/* Glowing Crescent above dome */}
    <path
      d="M32 14.5 A5 5 0 1 1 26.8 19.6 A3.9 3.9 0 1 0 32 14.5 Z"
      fill="#FEF08A"
    />
    {/* Left & Right Minarets */}
    <rect x="13" y="31" width="3.5" height="23" rx="1" fill="#FDE68A" opacity="0.92" />
    <path d="M12.5 31 L14.75 25 L17 31 Z" fill="#F59E0B" />
    <rect x="43.5" y="31" width="3.5" height="23" rx="1" fill="#FDE68A" opacity="0.92" />
    <path d="M43 31 L45.25 25 L47.5 31 Z" fill="#F59E0B" />
    {/* Central Dome & Facade */}
    <path d="M19 42 C19 31 41 31 41 42 Z" fill="#22C55E" opacity="0.4" />
    <path d="M19.5 42 C19.5 32 40.5 32 40.5 42" fill="none" stroke="#FDE68A" strokeWidth="1.6" />
    <rect x="18" y="42" width="24" height="12" rx="1.5" fill="#FEF3C7" opacity="0.92" />
    <path d="M26 54 V46.5 C26 44 34 44 34 46.5 V54 Z" fill="#0F3826" />
    <path d="M21 54 V48.5 C21 47 24 47 24 48.5 V54 Z" fill="#0F3826" opacity="0.7" />
    <path d="M36 54 V48.5 C36 47 39 47 39 48.5 V54 Z" fill="#0F3826" opacity="0.7" />
  </svg>
);

/**
 * Illuminated Open Golden Mushaf icon for Top 600 shortcut
 */
const Top600ShortcutIcon: React.FC = () => (
  <svg viewBox="0 0 64 64" className="w-10 h-10" aria-hidden="true">
    <defs>
      <linearGradient id="top600Cover" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#166534" />
        <stop offset="100%" stopColor="#0A291B" />
      </linearGradient>
      <linearGradient id="top600Pages" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FFFBEB" />
        <stop offset="100%" stopColor="#FDE68A" />
      </linearGradient>
    </defs>
    <circle cx="32" cy="32" r="24" fill="#FEF3C7" opacity="0.55" />
    {/* Emerald binding */}
    <path
      d="M8 21 C15 17 25 17 32 22 C39 17 49 17 56 21 V48 C49 44 39 44 32 49 C25 44 15 44 8 48 Z"
      fill="url(#top600Cover)"
      stroke="#CA8A04"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    {/* Open golden pages */}
    <path
      d="M11 18 C17 15 26 15 32 20 C38 15 47 15 53 18 V44 C47 41 38 41 32 46 C26 41 17 41 11 44 Z"
      fill="url(#top600Pages)"
      stroke="#D97706"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <line x1="32" y1="20" x2="32" y2="46" stroke="#B45309" strokeWidth="1.5" />
    <line x1="16" y1="25" x2="27" y2="25" stroke="#B45309" strokeWidth="1.6" strokeLinecap="round" opacity="0.65" />
    <line x1="16" y1="30" x2="27" y2="30" stroke="#B45309" strokeWidth="1.6" strokeLinecap="round" opacity="0.55" />
    <line x1="16" y1="35" x2="25" y2="35" stroke="#B45309" strokeWidth="1.6" strokeLinecap="round" opacity="0.45" />
    <line x1="37" y1="25" x2="48" y2="25" stroke="#B45309" strokeWidth="1.6" strokeLinecap="round" opacity="0.65" />
    <line x1="37" y1="30" x2="48" y2="30" stroke="#B45309" strokeWidth="1.6" strokeLinecap="round" opacity="0.55" />
    <line x1="37" y1="35" x2="46" y2="35" stroke="#B45309" strokeWidth="1.6" strokeLinecap="round" opacity="0.45" />
  </svg>
);

/**
 * Stacked Emerald & Gold Islamic Books Library icon matching the 4x2 shortcut aesthetic
 */
const IslamicBooksShortcutIcon: React.FC = () => (
  <svg viewBox="0 0 64 64" className="w-10 h-10" aria-hidden="true">
    <defs>
      <linearGradient id="booksTopCover" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#166534" />
        <stop offset="100%" stopColor="#0A2E1B" />
      </linearGradient>
      <linearGradient id="booksGoldSpine" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FEF08A" />
        <stop offset="55%" stopColor="#F59E0B" />
        <stop offset="100%" stopColor="#B45309" />
      </linearGradient>
    </defs>
    <circle cx="32" cy="32" r="24" fill="#FEF3C7" opacity="0.55" />
    {/* Bottom warm gold book */}
    <rect x="12" y="38" width="40" height="11" rx="3" fill="url(#booksGoldSpine)" stroke="#92400E" strokeWidth="1.3" />
    <rect x="17" y="40.5" width="31" height="6" rx="1.5" fill="#FFFBEB" />
    {/* Middle emerald hardcover book */}
    <rect x="15" y="26" width="37" height="11" rx="3" fill="#15803D" stroke="#0B3B21" strokeWidth="1.3" />
    <rect x="20" y="28.5" width="28" height="6" rx="1.5" fill="#FEF9E7" />
    {/* Top emerald & gold collector's book with crescent crest */}
    <rect x="13" y="14" width="38" height="11.5" rx="3.2" fill="url(#booksTopCover)" stroke="#CA8A04" strokeWidth="1.4" />
    <line x1="20" y1="15" x2="20" y2="24.5" stroke="#FDE68A" strokeWidth="1.6" />
    <path d="M35.5 17.5 A3 3 0 1 1 32.3 20.6 A2.3 2.3 0 1 0 35.5 17.5 Z" fill="#FDE68A" />
    <line x1="24" y1="19.8" x2="30" y2="19.8" stroke="#FDE68A" strokeWidth="1.4" strokeLinecap="round" opacity="0.85" />
    <line x1="39" y1="19.8" x2="46" y2="19.8" stroke="#FDE68A" strokeWidth="1.4" strokeLinecap="round" opacity="0.85" />
  </svg>
);

/**
 * Compact Islamic Dome silhouette icon for section headers
 */
const MiniMosqueGlyph: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 32 32" className={className} fill="currentColor" aria-hidden="true">
    <path d="M16 4 C16.6 5.4 17.5 6.4 17.5 7.4 C17.5 8.2 16.8 8.8 16 8.8 C15.2 8.8 14.5 8.2 14.5 7.4 C14.5 6.4 15.4 5.4 16 4 Z" />
    <path d="M9 17 C9 11.8 23 11.8 23 17 V26 H9 Z" />
    <rect x="4.5" y="13" width="2.8" height="13" rx="0.8" />
    <path d="M4.5 13 L5.9 9.5 L7.3 13 Z" />
    <rect x="24.7" y="13" width="2.8" height="13" rx="0.8" />
    <path d="M24.7 13 L26.1 9.5 L27.5 13 Z" />
    <rect x="3" y="25.5" width="26" height="2.2" rx="1" />
  </svg>
);

/**
 * Rich custom companion illustrations matching the Islamic Companions strip in the reference
 */
const CarDriveCompanionIcon: React.FC = () => (
  <svg viewBox="0 0 56 56" className="w-10 h-10" aria-hidden="true">
    <path
      d="M11 32 L15 21 C16 18.5 18.2 17 21 17 H35 C37.8 17 40 18.5 41 21 L45 32 Z"
      fill="#14532D"
    />
    <path d="M17 28 L19.5 21.5 H36.5 L39 28 Z" fill="#D1FAE5" />
    <rect x="9" y="29" width="38" height="11" rx="4" fill="#0F3826" />
    <circle cx="16.5" cy="34.5" r="2.2" fill="#FDE68A" />
    <circle cx="39.5" cy="34.5" r="2.2" fill="#FDE68A" />
    <rect x="23" y="33.5" width="10" height="2.2" rx="1" fill="#A7F3D0" opacity="0.7" />
    <rect x="12" y="39" width="7" height="5" rx="2" fill="#092418" />
    <rect x="37" y="39" width="7" height="5" rx="2" fill="#092418" />
  </svg>
);

const ReminderCardCompanionIcon: React.FC = () => (
  <svg viewBox="0 0 56 56" className="w-10 h-10" aria-hidden="true">
    <rect x="11" y="13" width="30" height="34" rx="5" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.6" />
    <rect x="11" y="13" width="30" height="7" rx="3.5" fill="#D97706" />
    <circle cx="18" cy="26" r="2" fill="#15803D" />
    <line x1="23" y1="26" x2="35" y2="26" stroke="#78350F" strokeWidth="2" strokeLinecap="round" />
    <circle cx="18" cy="33" r="2" fill="#15803D" />
    <line x1="23" y1="33" x2="34" y2="33" stroke="#78350F" strokeWidth="2" strokeLinecap="round" />
    <circle cx="18" cy="40" r="2" fill="#15803D" />
    <line x1="23" y1="40" x2="31" y2="40" stroke="#78350F" strokeWidth="2" strokeLinecap="round" />
    {/* Gold pen accent */}
    <path d="M35 37 L45 25 L48 28 L38 40 L33.5 41.5 Z" fill="#F59E0B" stroke="#92400E" strokeWidth="1.2" />
  </svg>
);

const ProphetsTreeCompanionIcon: React.FC = () => (
  <svg viewBox="0 0 56 56" className="w-10 h-10" aria-hidden="true">
    <path d="M25 36 H31 L33 49 H23 Z" fill="#78350F" />
    <path d="M23 48 Q28 45 33 48" stroke="#92400E" strokeWidth="2" fill="none" />
    <circle cx="28" cy="22" r="11" fill="#15803D" />
    <circle cx="19" cy="27" r="8.5" fill="#166534" />
    <circle cx="37" cy="27" r="8.5" fill="#166534" />
    <circle cx="23" cy="18" r="7" fill="#22C55E" opacity="0.7" />
    <circle cx="33" cy="19" r="6.5" fill="#22C55E" opacity="0.55" />
    <circle cx="28" cy="29" r="8" fill="#15803D" />
  </svg>
);

const FridayMosqueCompanionIcon: React.FC = () => (
  <svg viewBox="0 0 56 50" className="w-10 h-9" aria-hidden="true">
    <rect x="8" y="20" width="3.5" height="22" rx="1" fill="#EAB308" />
    <path d="M7.5 20 L9.75 14 L12 20 Z" fill="#15803D" />
    <rect x="44.5" y="20" width="3.5" height="22" rx="1" fill="#EAB308" />
    <path d="M44 20 L46.25 14 L48.5 20 Z" fill="#15803D" />
    <path d="M16 30 C16 17 40 17 40 30 Z" fill="#FDE68A" stroke="#CA8A04" strokeWidth="1.4" />
    <path d="M28 11 L28 17" stroke="#CA8A04" strokeWidth="1.6" strokeLinecap="round" />
    <circle cx="28" cy="10" r="1.8" fill="#EAB308" />
    <rect x="13" y="30" width="30" height="12" rx="2" fill="#FEF9E7" stroke="#CA8A04" strokeWidth="1.3" />
    <path d="M24 42 V34.5 C24 32 32 32 32 34.5 V42 Z" fill="#14532D" />
    <rect x="6" y="41.5" width="44" height="2.5" rx="1.2" fill="#15803D" />
  </svg>
);

export const AdultHomeDashboard: React.FC<AdultHomeDashboardProps> = ({
  user,
  hijriLabel,
  prayerTimings,
  activeSalahPrayers,
  activeHifzPlan,
  dailyVerseActivity,
  activeChild,
  childrenProfiles,
  onOpenAiVoiceCoach,
  onSelectMode,
  onSelectRoute,
  onOpenTop600,
  onContinueReading,
  onOpenSurahAyah,
  onOpenTodayInMushaf,
  onOpenSpecialModule,
  onOpenProfile,
  onOpenProgress,
  onOpenGuidedAdhkar,
  onOpenDuaCategory,
  onOpenDuaSearch,
  onPlaySurahDirectly,
  onToast,
  t,
}) => {
  const [globalSearchOpen, setGlobalSearchOpen] = useState(false);
  // Live clock ticking every 15s + immediate refresh on resume/visibility change
  const [now, setNow] = useState<Date>(() => new Date());
  useEffect(() => {
    const syncNow = () => setNow(new Date());
    const timer = window.setInterval(syncNow, 15000);
    const onVisibility = () => {
      if (document.visibilityState === 'visible') syncNow();
    };
    window.addEventListener('focus', syncNow);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener('focus', syncNow);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  const firstName = useMemo(() => getFirstName(user.name), [user.name]);
  const shell = useMemo(() => getAppShellLocaleLabels(user.language), [user.language]);
  const ui = useMemo(() => getDeepUiCopy(user.language), [user.language]);
  const displayHijri = useMemo(
    () => resolveDisplayHijriDate(hijriLabel, now),
    [hijriLabel, now]
  );
  const isFriday = now.getDay() === 5;
  const adhkarProgress = useMemo(() => loadDailyAdhkarProgress(now), [now]);
  const smartMoment = useMemo(
    () => resolveSmartTimeContext(now, adhkarProgress, user.lastRead),
    [now, adhkarProgress, user.lastRead]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === '/' &&
        !globalSearchOpen &&
        !(e.target instanceof HTMLInputElement) &&
        !(e.target instanceof HTMLTextAreaElement)
      ) {
        e.preventDefault();
        setGlobalSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [globalSearchOpen]);

  const handleGlobalSearchSelect = (item: GlobalSearchResultItem) => {
    const act = item.action;
    if (act.type === 'open_surah') {
      if (onOpenSurahAyah) {
        onOpenSurahAyah(act.surahNumber, act.ayahNumber);
      } else {
        onContinueReading();
      }
      return;
    }
    if (act.type === 'guided_adhkar') {
      if (onOpenGuidedAdhkar) {
        onOpenGuidedAdhkar(act.period);
      } else {
        onSelectRoute('duas');
      }
      return;
    }
    if (act.type === 'open_dua') {
      if (onOpenDuaSearch) {
        onOpenDuaSearch(act.queryTitle);
      } else {
        onSelectRoute('duas');
      }
      return;
    }
    if (act.type === 'special_module') {
      onOpenSpecialModule(act.moduleId);
      return;
    }
    onSelectRoute(act.route);
  };

  const handleSmartPrimaryAction = () => {
    void triggerSelectionHaptic();
    const act = smartMoment.primaryAction;
    if (act.type === 'guided_adhkar') {
      if (onOpenGuidedAdhkar) onOpenGuidedAdhkar(act.period);
      else onSelectRoute('duas');
      return;
    }
    if (act.type === 'play_surah') {
      if (onPlaySurahDirectly) onPlaySurahDirectly(act.surahNumber);
      else onOpenSurahAyah?.(act.surahNumber, 1);
      return;
    }
    if (act.type === 'open_surah') {
      onOpenSurahAyah?.(act.surahNumber, act.ayahNumber);
      return;
    }
    onSelectRoute(act.route);
  };

  const handleSmartSecondaryAction = () => {
    void triggerLightHaptic();
    const act = smartMoment.secondaryAction;
    if (act.type === 'special_module') {
      onOpenSpecialModule(act.moduleId);
      return;
    }
    if (act.type === 'open_surah') {
      onOpenSurahAyah?.(act.surahNumber, act.ayahNumber);
      return;
    }
    if (act.type === 'duas_category') {
      if (onOpenDuaCategory) onOpenDuaCategory(act.categoryId);
      else onSelectRoute('duas');
      return;
    }
    onSelectRoute(act.route);
  };

  // Live Prayer Hero state from actual configured prayer timings & daily log
  const computedPrayer = useMemo(
    () => computeNextPrayerState(prayerTimings, now, activeSalahPrayers),
    [prayerTimings, now, activeSalahPrayers]
  );

  const prayerOrder: PrayerName[] = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];
  const prayedTodayCount = prayerOrder.filter((p) => {
    const st = activeSalahPrayers[p];
    return st === 'prayed_on_time' || st === 'prayed';
  }).length;

  // Unified Today's Qur'an state (Khatam 604-Page Planner + Daily Verse Focus + Surah Hifz)
  const { state: khatamState, target: khatamTarget, setGoalDays, completeTodayPortion, resetPlan } =
    useKhatamPlanner();
  const [goalSheetOpen, setGoalSheetOpen] = useState(false);
  const [customDays, setCustomDays] = useState<number>(khatamState.targetDays);

  const dailyFocus = useMemo(
    () =>
      computeDailyFocusProgress(
        dailyVerseActivity,
        activeHifzPlan?.dailyTargetAyahs ?? 5,
        getLocalDateKey(now)
      ),
    [dailyVerseActivity, activeHifzPlan?.dailyTargetAyahs, now]
  );

  const totalMemorizedInSurah = activeHifzPlan?.memorizedAyahs ?? 0;
  const totalSurahAyahs = activeHifzPlan?.totalAyahs ?? 286;

  const handleMarkKhatamPortionDone = () => {
    void triggerSuccessHaptic();
    completeTodayPortion();
    onToast?.(
      `MashaAllah! Logged Pages ${khatamTarget.startPage}–${khatamTarget.endPage} (${khatamTarget.pagesTargetToday}p) toward your Khatam.`
    );
  };

  // Exact 4x2 Core Shortcuts matching reference icons & hierarchy
  const coreShortcuts: Array<{
    id: string;
    label: string;
    icon?: IslamicIconVariant;
    customIcon?: React.ReactNode;
    onClick: () => void;
  }> = [
    {
      id: 'quran',
      label: t('quran') || 'Quran',
      icon: 'quran_rehal',
      onClick: () => onSelectRoute('quran_list'),
    },
    {
      id: 'salah',
      label: t('salah') || 'Salah',
      icon: 'mosque_dome',
      onClick: () => onSelectRoute('salah'),
    },
    {
      id: 'qibla',
      label: 'Qibla',
      icon: 'kaaba',
      onClick: () => onSelectRoute('qibla'),
    },
    {
      id: 'duas',
      label: t('duas') || 'Duas',
      icon: 'dua_hands',
      onClick: () => onSelectRoute('duas'),
    },
    {
      id: 'hifz',
      label: t('hifz') || 'Hifz',
      icon: 'hifz_mushaf',
      onClick: () => onSelectRoute('hifz'),
    },
    {
      id: 'tasbih',
      label: 'Tasbih',
      icon: 'tasbih_beads',
      onClick: () => onSelectRoute('tasbih'),
    },
    {
      id: 'top600',
      label: 'Top 600',
      customIcon: <Top600ShortcutIcon />,
      onClick: onOpenTop600,
    },
    {
      id: 'books',
      label: 'Books',
      customIcon: <IslamicBooksShortcutIcon />,
      onClick: () => onSelectRoute('books'),
    },
  ];

  // Islamic Companions Carousel (6 curated companions matching reference)
  const companions: Array<{
    id: string;
    title: string;
    badge?: string;
    icon: React.ReactNode;
    onClick: () => void;
  }> = [
    {
      id: 'friday_hub',
      title: 'Friday Hub',
      badge: isFriday ? 'Friday' : undefined,
      icon: <FridayMosqueCompanionIcon />,
      onClick: () => onOpenSpecialModule('friday_hub'),
    },
    {
      id: 'car_drive',
      title: 'Car Drive Mode',
      icon: <CarDriveCompanionIcon />,
      onClick: () => onOpenSpecialModule('car_drive'),
    },
    {
      id: 'reminder_cards',
      title: 'Reminder Cards',
      icon: <ReminderCardCompanionIcon />,
      onClick: () => onOpenSpecialModule('reminder_cards'),
    },
    {
      id: 'names99',
      title: '99 Names',
      icon: (
        <span className="w-10 h-10 rounded-full bg-gradient-to-br from-[#FEF08A] via-[#F59E0B] to-[#B45309] border-2 border-[#FEF9C3]/90 ring-1 ring-[#B45309]/50 text-[#5C2D05] text-base font-black flex items-center justify-center shadow-[0_3px_8px_rgba(180,83,9,0.35),inset_0_1px_2px_rgba(255,255,255,0.8)] tabular-nums">
          99
        </span>
      ),
      onClick: () => onSelectRoute('names99'),
    },
    {
      id: 'seerah',
      title: 'Seerah',
      icon: <Islamic3DIcon variant="mosque_dome" size="md" />,
      onClick: () => onSelectRoute('seerah'),
    },
    {
      id: 'prophets_tree',
      title: 'Prophets Tree',
      icon: <ProphetsTreeCompanionIcon />,
      onClick: () => onOpenSpecialModule('prophets_tree'),
    },
  ];

  return (
    <div className="pb-[calc(1.75rem+env(safe-area-inset-bottom))] lg:pb-10 bg-[var(--bg-app)] text-[var(--text-primary)] min-h-full transition-colors">
      {/* 1. VIBRANT GOLDEN MOSQUE DAWN SKY HEADER */}
      <div className="relative overflow-hidden bg-[#082B1D] text-white">
        {/* Vibrant Golden Sunrise Mosque Artwork — clearly visible like reference */}
        <img
          src="/assets/illustrations/adult_mosque_banner.webp"
          alt=""
          aria-hidden="true"
          loading="eager"
          decoding="async"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-[54%_38%] scale-[1.03] brightness-105 contrast-[1.04] pointer-events-none select-none"
        />
        {/* Measured Directional Scrim: keeps left greeting crisp while letting golden dome & sunrise shine */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(100deg, rgba(6,33,22,0.88) 0%, rgba(8,40,26,0.58) 44%, rgba(8,36,23,0.16) 76%, rgba(6,28,19,0.42) 100%), linear-gradient(180deg, rgba(5,25,17,0.55) 0%, rgba(5,25,17,0.08) 52%, rgba(7,31,20,0.45) 100%)',
          }}
        />
        {/* Subtle Crescent Moon Glow in Top Center Sky */}
        <svg
          viewBox="0 0 36 36"
          aria-hidden="true"
          className="w-7 h-7 absolute top-2.5 left-[46%] -translate-x-1/2 text-[#FEF3C7] opacity-90 drop-shadow-[0_0_10px_rgba(253,230,138,0.75)] pointer-events-none"
          fill="currentColor"
        >
          <path d="M22.5 23.5 A10 10 0 1 1 14 7.5 A8.2 8.2 0 1 0 22.5 23.5 Z" />
        </svg>

        {/* Compact Personalized Greeting + Kids Switcher + Profile Avatar */}
        <div className="relative z-10 px-4 pt-safe pb-12 max-w-5xl mx-auto">
          <header className="pt-2.5 space-y-1.5">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <h1 className="leading-tight">
                  <span className="sr-only">
                    {shell.greetingLine} {firstName}
                  </span>
                  <span
                    aria-hidden="true"
                    className="block text-[16px] sm:text-lg font-bold text-white/95 tracking-tight drop-shadow-[0_1px_3px_rgba(0,0,0,0.5)]"
                  >
                    {shell.greetingLine}
                  </span>
                  <span
                    aria-hidden="true"
                    className="inline-flex items-center gap-2 text-[25px] sm:text-[28px] font-extrabold text-[#FDE68A] tracking-tight leading-none mt-0.5 drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)]"
                  >
                    <span className="truncate max-w-[165px]">{firstName}</span>
                    <span className="w-8 h-[1.5px] rounded-full bg-gradient-to-r from-[#FDE68A]/90 to-transparent shrink-0" />
                  </span>
                </h1>
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2 shrink-0 pt-0.5">
                <button
                  type="button"
                  onClick={() => {
                    void triggerLightHaptic();
                    setGlobalSearchOpen(true);
                  }}
                  aria-label="Global Quick Search"
                  title="Search Surahs, Duas, Ayahs & Tools"
                  className="min-w-[44px] min-h-[44px] w-11 h-11 rounded-full bg-[#082B1B]/75 border border-[#DFB958]/70 hover:bg-[#0B3B25] text-[#FDE68A] flex items-center justify-center shadow-[0_4px_12px_rgba(0,0,0,0.28)] active:scale-95 transition shrink-0"
                >
                  <Search className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    void triggerSelectionHaptic();
                    onSelectMode('kids');
                  }}
                  aria-label="Switch to Kids World"
                  className="min-h-[44px] pl-1.5 pr-2.5 rounded-full bg-gradient-to-b from-[#FEF9E7] via-[#FDE68A] to-[#F3CA67] border-[1.5px] border-[#DFB958] text-[#14281D] text-xs font-extrabold inline-flex items-center gap-1.5 shadow-[0_4px_14px_rgba(0,0,0,0.28)] hover:brightness-105 active:scale-95 transition whitespace-nowrap shrink-0"
                >
                  <img
                    src="/assets/illustrations/avatar_ayaan_3d.webp"
                    alt=""
                    aria-hidden="true"
                    referrerPolicy="no-referrer"
                    className="w-7 h-7 rounded-full object-cover border-2 border-white shadow-2xs shrink-0"
                  />
                  <span>{shell.kidsBtn}</span>
                  <ChevronRight className="w-3.5 h-3.5 text-[#14532D] stroke-[2.6] shrink-0" />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    void triggerLightHaptic();
                    onOpenProfile();
                  }}
                  aria-label={`Open ${firstName}'s Profile`}
                  title="Profile"
                  className="min-w-[46px] min-h-[46px] w-[46px] h-[46px] rounded-full flex items-center justify-center ring-2 ring-[#FDE68A] shadow-[0_4px_14px_rgba(0,0,0,0.35)] hover:scale-105 active:scale-95 transition shrink-0"
                >
                  <CharacterAvatar character="Aqib" size="sm" interactive={false} />
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                void triggerLightHaptic();
                onSelectRoute('calendar');
              }}
              aria-label={`Open Islamic Calendar · ${displayHijri}`}
              className="text-xs font-semibold text-white/95 inline-flex items-center gap-1.5 drop-shadow-[0_1px_3px_rgba(0,0,0,0.65)] max-w-full hover:text-[#FDE68A] active:scale-[0.98] transition text-left"
            >
              <Calendar className="w-3.5 h-3.5 text-[#FEF3C7] shrink-0" aria-hidden="true" />
              <span className="truncate">
                {displayHijri}
                <span aria-hidden="true" className="mx-1.5 text-[#FDE68A]/80">
                  ·
                </span>
                {user.city || 'Jamshedpur'}
              </span>
            </button>
          </header>
        </div>
      </div>

      {/* Main Warm Ivory / Deep Forest Body */}
      <div className="px-3.5 sm:px-4 space-y-3.5 max-w-5xl mx-auto">
        {/* 2. FLOATING EMERALD & GOLD SIDE-BY-SIDE PRAYER HERO CARD */}
        <section aria-label="Next Prayer and Daily Schedule" className="-mt-9 relative z-20">
          <button
            type="button"
            onClick={() => {
              void triggerLightHaptic();
              onSelectRoute('salah');
            }}
            className="w-full rounded-[24px] bg-gradient-to-br from-[#0F4B2E] via-[#0B3923] to-[#072517] text-white border-[1.8px] border-[#DFB958] ring-[3px] ring-[#FAF3DF]/90 dark:ring-[#071610] px-2.5 py-3 sm:px-5 sm:py-3.5 shadow-[0_10px_26px_rgba(7,34,21,0.22)] text-left relative overflow-hidden active:scale-[0.99] transition group"
          >
            {/* Subtle Islamic Corner Glow */}
            <div
              aria-hidden="true"
              className="absolute -top-10 left-1/3 w-44 h-24 rounded-full bg-emerald-400/10 blur-2xl pointer-events-none"
            />

            <div className="relative z-10 flex items-center gap-1.5 min-[380px]:gap-2 sm:gap-4">
              {/* LEFT SIDE: Golden Arch Mosque + Next Prayer + Countdown Pill (360px + Maghrib stress-safe) */}
              <div className="flex items-center gap-1.5 min-[380px]:gap-2 shrink-0">
                <div className="w-9 h-10 min-[380px]:w-11 min-[380px]:h-12 flex items-center justify-center shrink-0">
                  <PrayerArchEmblem />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold text-emerald-100/90 leading-tight whitespace-nowrap">
                    {shell.nextPrayerLabel}
                  </p>
                  <h2 className="text-[19px] min-[380px]:text-[22px] sm:text-[27px] font-extrabold tracking-tight text-white leading-none mt-0.5 whitespace-nowrap">
                    {localizePrayerName(computedPrayer.nextPrayer, user.language)}
                  </h2>
                  <span className="mt-1.5 inline-flex items-center gap-1 px-1.5 min-[380px]:px-2 py-0.5 rounded-full bg-[#1C4829]/95 border border-[#DFB958]/45 text-[11px] font-extrabold text-[#FDE68A] tabular-nums whitespace-nowrap">
                    <Clock className="w-3 h-3 text-[#FDE68A] shrink-0" aria-hidden="true" />
                    <span>{computedPrayer.countdownLabel}</span>
                  </span>
                </div>
              </div>

              {/* Subtle Vertical Gold Hairline Divider */}
              <div
                aria-hidden="true"
                className="w-px self-stretch my-1 bg-gradient-to-b from-transparent via-[#DFB958]/50 to-transparent shrink-0"
              />

              {/* RIGHT SIDE: Today's Prayer Times 5-Column Strip */}
              <div className="flex-1 min-w-0 flex flex-col justify-between">
                <div
                  className={`flex items-center gap-1 mb-1.5 ${
                    prayedTodayCount > 0 ? 'justify-between' : 'justify-center'
                  }`}
                >
                  <span className="text-[11px] sm:text-xs font-bold text-white/95 tracking-tight truncate">
                    {shell.todaysPrayerTimes}
                  </span>
                  {prayedTodayCount > 0 && (
                    <span className="text-[11px] font-extrabold text-emerald-300 tabular-nums shrink-0">
                      {prayedTodayCount}/5
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between gap-0.5 min-[380px]:gap-1">
                  {computedPrayer.timeline.map((item) => {
                    const status = activeSalahPrayers[item.name] || 'pending';
                    const isPrayed = status === 'prayed_on_time' || status === 'prayed';
                    const isNext = item.state === 'next';

                    return (
                      <div key={item.name} className="flex flex-col items-center text-center min-w-0">
                        <span
                          className={`px-1 sm:px-1.5 py-0.5 rounded-full text-[11px] font-bold leading-none whitespace-nowrap transition inline-flex items-center gap-0.5 ${
                            isNext
                              ? 'bg-[#1D6B41] text-[#FDE68A] ring-1 ring-[#FDE68A]/70 shadow-2xs'
                              : isPrayed
                              ? 'bg-emerald-500/25 text-emerald-200'
                              : 'bg-white/10 text-emerald-50/90'
                          }`}
                        >
                          {isPrayed && (
                            <Check className="w-2.5 h-2.5 text-[#4ADE80] stroke-[3] shrink-0" aria-label="Prayed" />
                          )}
                          <span>{localizePrayerName(item.name, user.language)}</span>
                        </span>
                        <span
                          className={`text-[11px] sm:text-xs font-extrabold tabular-nums leading-tight mt-1 whitespace-nowrap ${
                            isNext ? 'text-[#FEF3C7]' : 'text-white/95'
                          }`}
                        >
                          {item.time.replace(/\s?(AM|PM)$/i, '')}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Restrained Gold Ornamental Filigree Flourish matching Reference */}
                <div aria-hidden="true" className="mt-1.5 flex items-center justify-center gap-1.5 opacity-80">
                  <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#DFB958]/70" />
                  <span className="w-1.5 h-1.5 rotate-45 bg-[#DFB958] rounded-[1px]" />
                  <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#DFB958]/70" />
                </div>
              </div>
            </div>
          </button>
        </section>

        {/* 3. EXACT 4×2 ELEVATED IVORY-CREAM QUICK-ACCESS GRID */}
        <section aria-label="Core Islamic Shortcuts">
          <div className="grid grid-cols-4 lg:grid-cols-8 gap-2 sm:gap-2.5">
            {coreShortcuts.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  void triggerSelectionHaptic();
                  item.onClick();
                }}
                className="min-h-[82px] lg:min-h-[90px] rounded-[20px] bg-gradient-to-b from-[#FFFFFF] to-[#F9F3E4] dark:from-[#102B20] dark:to-[#0C2118] border border-[#E8DEC8] dark:border-amber-400/20 hover:border-[#14532D]/45 dark:hover:border-amber-400/45 px-1.5 py-2 shadow-[0_4px_12px_rgba(20,55,35,0.06),inset_0_1px_0_rgba(255,255,255,0.95)] dark:shadow-none flex flex-col items-center justify-center gap-1 text-center active:scale-95 transition group"
              >
                <div className="w-11 h-11 rounded-2xl bg-[radial-gradient(circle_at_50%_40%,rgba(254,243,199,0.65),transparent_72%)] dark:bg-[radial-gradient(circle_at_50%_40%,rgba(251,191,36,0.14),transparent_72%)] flex items-center justify-center drop-shadow-[0_3px_5px_rgba(15,41,30,0.16)] group-hover:scale-105 transition">
                  {item.customIcon ? (
                    item.customIcon
                  ) : (
                    <Islamic3DIcon variant={item.icon!} size="md" />
                  )}
                </div>
                <span className="text-xs font-extrabold text-[#112A1E] dark:text-emerald-50 leading-tight whitespace-nowrap">
                  {item.id === 'qibla'
                    ? shell.shortcutQibla
                    : item.id === 'tasbih'
                    ? shell.shortcutTasbih
                    : item.id === 'top600'
                    ? shell.shortcutTop600
                    : item.id === 'books'
                    ? shell.shortcutBooks
                    : item.label}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* 3B. CALM EDITORIAL SMART TIME-OF-DAY BARAKAH CARD */}
        <section aria-label="Recommended Right Now">
          <div className="rounded-[22px] bg-[var(--bg-surface)] border border-[#E6DBC2] dark:border-amber-400/25 px-4 py-3.5 shadow-[0_4px_14px_rgba(20,55,35,0.05)] dark:shadow-none flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="min-w-0 space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#14532D] dark:text-amber-300">
                {smartMoment.id === 'night_mulk' || smartMoment.id === 'evening_adhkar' ? (
                  <Moon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                ) : (
                  <Sun className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                )}
                <span>{smartMoment.kicker}</span>
                {smartMoment.progressLabel && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums text-[var(--text-secondary)]">
                      {smartMoment.progressLabel}
                    </span>
                  </>
                )}
              </div>
              <h2 className="text-[15px] font-extrabold text-[var(--text-primary)] leading-snug">
                {smartMoment.title}
              </h2>
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                {smartMoment.subtitle}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleSmartPrimaryAction}
                className="flex-1 sm:flex-initial min-h-[44px] px-4 rounded-xl bg-[#14532D] hover:bg-emerald-800 text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 active:scale-95 transition whitespace-nowrap"
              >
                <span>{smartMoment.primaryLabel}</span>
                <ArrowRight className="w-3.5 h-3.5 text-amber-300 shrink-0" />
              </button>
              <button
                type="button"
                onClick={handleSmartSecondaryAction}
                className="min-h-[44px] px-3.5 rounded-xl bg-[var(--bg-elevated)] hover:bg-emerald-950/[0.05] dark:hover:bg-white/10 border border-[var(--border-subtle)] text-[var(--text-primary)] text-xs font-extrabold inline-flex items-center justify-center active:scale-95 transition whitespace-nowrap"
              >
                {smartMoment.secondaryLabel}
              </button>
            </div>
          </div>
        </section>

        {/* 4. CURVED-SPLIT UNIFIED TODAY'S QUR'AN CARD */}
        <section aria-label="Today's Quran Reading and Khatam Plan">
          <div className="rounded-[24px] bg-gradient-to-br from-[#FFFFFF] via-[#FFFDF7] to-[#FAF1DC] dark:from-[#0E281D] dark:via-[#0C2219] dark:to-[#112F22] border-[1.5px] border-[#DFB958]/70 dark:border-amber-400/35 shadow-[0_6px_20px_rgba(20,55,35,0.08)] dark:shadow-none overflow-hidden">
            <div className="flex items-stretch">
              {/* Left Carved Rehal & Illuminated Mushaf Artwork with Curved Edge */}
              <div className="relative w-[108px] sm:w-[148px] shrink-0 overflow-hidden bg-[#0A2B1D] rounded-br-[22px]">
                <img
                  src="/assets/illustrations/tile_kids_quran.webp"
                  alt="Holy Quran on wooden Rehal"
                  loading="eager"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover object-center scale-110"
                />
                {/* Soft Curved Transition Edge matching the reference card */}
                <div
                  aria-hidden="true"
                  className="absolute inset-y-0 right-0 w-6 pointer-events-none bg-gradient-to-r from-transparent to-[#FFFDF7] dark:to-[#0C2219]"
                />
              </div>

              {/* Right Content Column: Badge, Surah, Live Khatam + Daily Focus Progress, Pill CTAs */}
              <div className="flex-1 min-w-0 p-3 sm:p-4 flex flex-col justify-between gap-2">
                {/* Top Row: Emerald TODAY'S QUR'AN Pill + Goal/Streak Action */}
                <div className="flex items-center justify-between gap-1.5">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-gradient-to-r from-[#0E4428] to-[#166534] text-[#FEF3C7] text-[11px] font-extrabold uppercase tracking-wide shadow-2xs whitespace-nowrap">
                    <BookOpen className="w-3 h-3 text-[#FDE68A] shrink-0" aria-hidden="true" />
                    <span>{shell.todaysQuranBadge}</span>
                  </span>

                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        void triggerLightHaptic();
                        onOpenProgress();
                      }}
                      aria-label={`View ${user.streakDays} day reading streak`}
                      className="min-h-[34px] px-1.5 rounded-full inline-flex items-center gap-0.5 text-[11px] font-extrabold text-amber-700 dark:text-amber-300 hover:bg-amber-500/10 tabular-nums whitespace-nowrap"
                    >
                      <Flame className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                      <span>{user.streakDays}d</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        void triggerLightHaptic();
                        setCustomDays(khatamState.targetDays);
                        setGoalSheetOpen(true);
                      }}
                      aria-label="Configure Khatam Goal"
                      title={`Khatam Goal: ${khatamState.targetDays} days`}
                      className="min-w-[34px] min-h-[34px] rounded-full inline-flex items-center justify-center text-[#0F291E] dark:text-emerald-200 hover:bg-black/5 dark:hover:bg-white/10 active:scale-95 transition"
                    >
                      <ChevronRight className="w-4 h-4 stroke-[2.4]" />
                    </button>
                  </div>
                </div>

                {/* Bold Surah & Ayah Headline */}
                <div>
                  <h2 className="text-[16px] sm:text-lg font-extrabold text-[#0F291E] dark:text-white leading-tight truncate">
                    {user.lastRead.surahName} · {ui.ayahWord} {user.lastRead.ayahNumber}
                  </h2>
                  <p className="mt-1 text-[11px] font-bold text-[var(--text-secondary)] flex items-center gap-1.5 tabular-nums flex-wrap">
                    <span className="inline-flex items-center gap-1 text-[#0F291E] dark:text-emerald-100">
                      <BookOpen className="w-3 h-3 text-[#14532D] dark:text-emerald-300 shrink-0" aria-hidden="true" />
                      <span>
                        {khatamTarget.isComplete
                          ? ui.khatamComplete
                          : `${ui.pagesWord} ${khatamTarget.startPage}–${khatamTarget.endPage}`}
                      </span>
                    </span>
                    <span aria-hidden="true" className="text-[var(--text-muted)]">
                      |
                    </span>
                    <span>
                      {khatamState.completedPages.length}/{MUSHAF_TOTAL_PAGES}p ({khatamTarget.progressPct}%)
                    </span>
                  </p>
                </div>

                {/* Progress Bar + Quiet Daily/Hifz Metrics */}
                <div className="space-y-1">
                  <div className="h-2 rounded-full bg-[#E9E0CA] dark:bg-emerald-950/90 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#14532D] via-[#22C55E] to-[#EAB308] transition-all duration-500"
                      style={{
                        width: `${Math.max(
                          khatamState.completedPages.length > 0 ? 4 : 0,
                          khatamTarget.progressPct
                        )}%`,
                      }}
                    />
                  </div>
                  <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-[var(--text-secondary)] tabular-nums">
                    <span>
                      {ui.dailyLabel}: {dailyFocus.dailyCompleted}/{dailyFocus.dailyGoal} {ui.versesWord}
                    </span>
                    <span>
                      {ui.hifzLabel}: {totalMemorizedInSurah}/{totalSurahAyahs} {ui.ayahsWord}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Full-Width Pill Action Row (44px+ Touch Targets, Zero Cramping!) */}
            <div className="px-3 pb-3 pt-1.5 sm:px-4 sm:pb-3.5 grid grid-cols-2 gap-2.5 bg-gradient-to-t from-[#F8EED6]/60 to-transparent dark:from-black/15">
              <button
                type="button"
                onClick={() => {
                  void triggerSelectionHaptic();
                  onContinueReading();
                }}
                className="min-h-[44px] px-3.5 rounded-full bg-gradient-to-b from-[#176A39] to-[#0D3F23] hover:brightness-110 text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 shadow-[0_4px_10px_rgba(13,63,35,0.28)] active:scale-95 transition whitespace-nowrap"
              >
                <Play className="w-3.5 h-3.5 fill-current text-[#FEF3C7] shrink-0" />
                <span>{user.language === 'en' ? 'Continue Reading' : ui.continueReadingBtn}</span>
              </button>

              {khatamTarget.isComplete ? (
                <button
                  type="button"
                  onClick={() => {
                    void triggerLightHaptic();
                    setCustomDays(khatamState.targetDays);
                    setGoalSheetOpen(true);
                  }}
                  className="min-h-[44px] px-3.5 rounded-full bg-gradient-to-b from-[#FFFDF5] to-[#FBE5A4] dark:from-amber-500/20 dark:to-amber-600/20 border border-[#DFB958] text-[#14281D] dark:text-amber-200 text-xs font-extrabold inline-flex items-center justify-center gap-1.5 active:scale-95 transition whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5 shrink-0" />
                  <span>{ui.newKhatamBtn}</span>
                </button>
              ) : khatamTarget.todayCompleted ? (
                <button
                  type="button"
                  onClick={() => {
                    void triggerSelectionHaptic();
                    onOpenTodayInMushaf(
                      khatamTarget.startMeta.startSurah,
                      khatamTarget.startMeta.startAyah,
                      khatamTarget.startPage
                    );
                  }}
                  className="min-h-[44px] px-3.5 rounded-full bg-emerald-50 dark:bg-emerald-900/40 border border-emerald-500/50 text-[#14532D] dark:text-emerald-200 text-xs font-extrabold inline-flex items-center justify-center gap-1.5 active:scale-95 transition whitespace-nowrap"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{ui.openMushafBtn}</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleMarkKhatamPortionDone}
                  className="min-h-[44px] px-3.5 rounded-full bg-gradient-to-b from-[#FFFDF5] to-[#FBE5A4] dark:from-amber-500/20 dark:to-amber-600/20 hover:brightness-105 border border-[#DFB958] text-[#14281D] dark:text-amber-200 text-xs font-extrabold inline-flex items-center justify-center gap-1.5 shadow-[0_3px_8px_rgba(180,83,9,0.14)] active:scale-95 transition whitespace-nowrap"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#B45309] dark:text-amber-300 shrink-0" />
                  <span>
                    {ui.markPagesDonePrefix} {khatamTarget.pagesTargetToday}
                    {ui.markPagesDoneSuffix}
                  </span>
                </button>
              )}
            </div>
          </div>
        </section>

        {/* 4A. ILMIZO UNIQUE VALUE: 60-SEC SPIRITUAL FIRST AID + 7-DAY SALAH KHUSHU JOURNEY */}
        <HomeUniqueValueSection
          language={user.language}
          reciterName={user.reciterName}
          onOpenSurahAyah={onOpenSurahAyah}
          onToast={onToast}
        />

        {/* 4B. 100% FREE AI VOICE COACH SPOTLIGHT + TODAY'S FAMILY BARAKAH BRIDGE */}
        <AdultFamilyAndAiCoachSection
          user={user}
          activeChild={activeChild}
          childrenProfiles={childrenProfiles}
          onOpenAiVoiceCoach={(surahNum) => {
            if (onOpenAiVoiceCoach) {
              onOpenAiVoiceCoach(surahNum);
            } else {
              onSelectRoute('lessons');
            }
          }}
          onSelectMode={onSelectMode}
          onToast={onToast}
        />

        {/* 5. ISLAMIC COMPANIONS HORIZONTAL STRIP */}
        <section aria-label="Islamic Companions" className="space-y-2">
          <div className="flex items-center justify-between px-0.5">
            <h2 className="text-[15px] font-extrabold text-[var(--text-primary)] tracking-tight inline-flex items-center gap-1.5">
              <MiniMosqueGlyph className="w-5 h-5 text-[#14532D] dark:text-amber-300 shrink-0" />
              <span>{ui.companionsHeading}</span>
            </h2>
            <button
              type="button"
              onClick={() => {
                void triggerLightHaptic();
                onSelectRoute('lessons');
              }}
              className="min-h-[44px] px-1 text-xs font-bold text-[#14532D] dark:text-amber-300 inline-flex items-center gap-1 hover:underline whitespace-nowrap"
            >
              <span>{ui.exploreMoreBtn}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="relative">
            <div className="flex items-stretch gap-2 overflow-x-auto pb-1.5 pr-6 lg:pr-0 snap-x snap-mandatory no-scrollbar lg:grid lg:grid-cols-6 lg:overflow-visible">
              {companions.map((item) => {
                const companionTitleMap: Record<string, string> = {
                  friday_hub: ui.companionFridayHub,
                  car_drive: ui.companionCarDrive,
                  reminder_cards: ui.companionReminderCards,
                  names99: ui.companionNames99,
                  seerah: ui.companionSeerah,
                  prophets_tree: ui.companionProphetsTree,
                };
                const localizedTitle = companionTitleMap[item.id] || item.title;
                const localizedBadge = item.badge ? ui.companionFridayBadge : undefined;
                return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    void triggerSelectionHaptic();
                    item.onClick();
                  }}
                  aria-label={localizedTitle}
                  className={`snap-start w-[94px] sm:w-[108px] lg:w-auto min-h-[108px] rounded-[18px] px-2 py-2.5 border text-center flex flex-col items-center justify-between gap-1.5 shrink-0 active:scale-95 transition relative overflow-hidden shadow-[0_4px_12px_rgba(20,55,35,0.06)] dark:shadow-none ${
                    localizedBadge
                      ? 'bg-gradient-to-b from-[#FFFFFF] to-[#F3F8F3] dark:from-[#123023] dark:to-[#0C2218] border-[#15803D]/55 dark:border-emerald-400/50'
                      : 'bg-gradient-to-b from-[#FFFFFF] to-[#FAF4E6] dark:from-[#102B20] dark:to-[#0C2118] border-[#E8DEC8] dark:border-amber-400/20 hover:border-[#14532D]/45 dark:hover:border-amber-400/40'
                  }`}
                >
                  {localizedBadge && (
                    <span className="absolute top-0 inset-x-0 py-0.5 bg-gradient-to-r from-[#14532D] via-[#166534] to-[#14532D] text-[#FEF3C7] text-[11px] font-extrabold leading-tight tracking-wide shadow-2xs">
                      {localizedBadge}
                    </span>
                  )}
                  <div
                    className={`w-11 h-11 rounded-2xl bg-[radial-gradient(circle_at_50%_40%,rgba(254,243,199,0.55),transparent_72%)] dark:bg-[radial-gradient(circle_at_50%_40%,rgba(251,191,36,0.12),transparent_72%)] flex items-center justify-center shrink-0 drop-shadow-[0_3px_5px_rgba(15,41,30,0.16)] ${
                      localizedBadge ? 'mt-3.5' : 'mt-1'
                    }`}
                  >
                    {item.icon}
                  </div>
                  <p className="text-[11px] font-extrabold text-[#112A1E] dark:text-emerald-50 leading-tight line-clamp-2">
                    {localizedTitle}
                  </p>
                </button>
                );
              })}
            </div>
            {/* Subtle right-edge scroll fade indicator on mobile carousel */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-7 bg-gradient-to-l from-[var(--bg-app)] via-[var(--bg-app)]/70 to-transparent lg:hidden"
            />
          </div>
        </section>
      </div>

      {/* Khatam Goal Configuration BottomSheet */}
      <BottomSheet
        open={goalSheetOpen}
        onClose={() => setGoalSheetOpen(false)}
        title={ui.khatamPlannerTitle}
        subtitle={ui.khatamPlannerSub}
      >
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-2.5">
            {KHATAM_PRESETS.map((preset) => {
              const active = khatamState.targetDays === preset.days;
              return (
                <button
                  key={preset.days}
                  type="button"
                  onClick={() => {
                    void triggerSelectionHaptic();
                    setCustomDays(preset.days);
                    setGoalDays(preset.days, false);
                    onToast?.(`Khatam goal updated to ${preset.days} days`);
                  }}
                  className={`min-h-[64px] p-3.5 rounded-2xl border text-left transition active:scale-95 ${
                    active
                      ? 'bg-[#14532D] text-white border-[#D4AF37]'
                      : 'bg-[var(--bg-elevated)] text-[var(--text-primary)] border-[var(--border-subtle)]'
                  }`}
                >
                  <p className="text-sm font-extrabold">
                    {preset.days} {ui.daysWord}
                  </p>
                  <p
                    className={`text-[11px] mt-0.5 ${
                      active ? 'text-emerald-100' : 'text-[var(--text-secondary)]'
                    }`}
                  >
                    {preset.desc}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-3.5 space-y-2.5">
            <div className="flex items-center justify-between text-xs font-extrabold">
              <span className="text-[var(--text-primary)]">{ui.customKhatamTimeline}</span>
              <span className="text-[#14532D] dark:text-amber-300 tabular-nums">
                {customDays} {ui.daysWord} (~
                {Math.max(
                  1,
                  Math.ceil(khatamTarget.pagesRemainingTotal / Math.max(1, customDays))
                )}{' '}
                {ui.pagesPerDayWord})
              </span>
            </div>
            <input
              type="range"
              min={15}
              max={365}
              step={5}
              value={customDays}
              onChange={(e) => setCustomDays(Number(e.target.value))}
              className="w-full accent-[#14532D]"
            />
            <button
              type="button"
              onClick={() => {
                void triggerSuccessHaptic();
                setGoalDays(customDays, false);
                onToast?.(`Custom ${customDays}-day Khatam pace saved!`);
                setGoalSheetOpen(false);
              }}
              className="w-full min-h-[46px] rounded-xl bg-[#14532D] text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>
                {ui.saveGoalPrefix} {customDays}
                {ui.saveGoalSuffix}
              </span>
            </button>
          </div>

          <div className="rounded-2xl bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/30 p-3 text-xs text-amber-950 dark:text-amber-200 leading-relaxed">
            <strong>{ui.guiltFreeTitle}</strong> {khatamTarget.pagesRemainingTotal}{' '}
            {ui.pagesWord} / {khatamTarget.daysRemaining} {ui.daysWord} ·{' '}
            <strong className="tabular-nums">
              {khatamTarget.recalculatedPagesPerDay} {ui.pagesPerDayWord}
            </strong>
          </div>

          <button
            type="button"
            onClick={() => {
              void triggerLightHaptic();
              resetPlan(khatamState.targetDays);
              onToast?.('Started a fresh 604-page Khatam from Page 1.');
              setGoalSheetOpen(false);
            }}
            className="w-full min-h-[44px] rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-xs font-bold text-[var(--text-secondary)] inline-flex items-center justify-center gap-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{ui.resetKhatamBtn}</span>
          </button>
        </div>
      </BottomSheet>

      <GlobalQuickSearchSheet
        open={globalSearchOpen}
        onClose={() => setGlobalSearchOpen(false)}
        language={user.language}
        onSelectResult={handleGlobalSearchSelect}
      />
    </div>
  );
};
