/**
 * Salah Focus & Deen-First App-Pause Engine (Local-First, Privacy-Safe)
 *
 * Powers:
 *  - Distraction-free Salah Focus Sanctuary sessions (5 / 10 / 15 / 20 min)
 *  - Mindful Exit Gate (3x Dhikr friction before leaving Focus early)
 *  - "Before I Scroll" 30-second Anti-Doomscroll Dhikr Gate
 *  - Streak, total distraction-free minutes & scroll-pause victory tracking
 */

const SALAH_FOCUS_STORAGE_KEY = 'ilmizo_salah_focus_v1';

export type SalahFocusDuration = 5 | 10 | 15 | 20;
export type PreSalahLeadMinutes = 0 | 5 | 10 | 15;

export interface DistractionAppOption {
  id: string;
  label: string;
}

export const DISTRACTION_APP_PRESETS: DistractionAppOption[] = [
  { id: 'instagram', label: 'Instagram' },
  { id: 'youtube', label: 'YouTube' },
  { id: 'reels', label: 'Reels / Shorts' },
  { id: 'x_social', label: 'X / Feeds' },
  { id: 'games', label: 'Mobile Games' },
  { id: 'chat', label: 'Group Chats' },
];

export interface FocusDhikrPrompt {
  id: string;
  arabic: string;
  translit: string;
  meaning: string;
  source: string;
}

export const PRE_SALAH_DHIKR_PROMPTS: FocusDhikrPrompt[] = [
  {
    id: 'istighfar',
    arabic: 'أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ',
    translit: 'Astaghfirullaha al-‘Adhim',
    meaning: 'I seek forgiveness from Allah, the Most Great.',
    source: 'Sahih Muslim 591',
  },
  {
    id: 'subhanallah',
    arabic: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ',
    translit: 'SubhanAllahi wa bi-hamdihi',
    meaning: 'Glory and praise be to Allah.',
    source: 'Sahih al-Bukhari 6405',
  },
  {
    id: 'hawqala',
    arabic: 'لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ',
    translit: 'La hawla wa la quwwata illa billah',
    meaning: 'There is no power nor strength except through Allah.',
    source: 'Sahih al-Bukhari 4205',
  },
  {
    id: 'sakina',
    arabic: 'أَلَا بِذِكْرِ ٱللَّهِ تَطْمَئِنُّ ٱلْقُلُوبُ',
    translit: 'Ala bi-dhikrillahi tatma’innul-qulub',
    meaning: 'Unquestionably, by the remembrance of Allah do hearts find peace.',
    source: 'Surah Ar-Ra’d 13:28',
  },
];

export interface SalahFocusState {
  durationMinutes: SalahFocusDuration;
  preSalahLeadMinutes: PreSalahLeadMinutes;
  pausedAppIds: string[];
  mindfulExitGateEnabled: boolean;
  autoDndEnabled: boolean;
  autoLockAtAzanEnabled: boolean;
  totalFocusMinutes: number;
  sessionsCompleted: number;
  scrollPausesSaved: number;
  completedDates: string[];
  lastCompletedIso: string | null;
}

const DEFAULT_SALAH_FOCUS_STATE: SalahFocusState = {
  durationMinutes: 10,
  preSalahLeadMinutes: 10,
  pausedAppIds: ['instagram', 'youtube', 'reels'],
  mindfulExitGateEnabled: true,
  autoDndEnabled: true,
  autoLockAtAzanEnabled: false,
  totalFocusMinutes: 0,
  sessionsCompleted: 0,
  scrollPausesSaved: 0,
  completedDates: [],
  lastCompletedIso: null,
};

export function getFocusIsoDateKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function loadSalahFocusState(): SalahFocusState {
  if (typeof localStorage === 'undefined') return { ...DEFAULT_SALAH_FOCUS_STATE };
  try {
    const raw = localStorage.getItem(SALAH_FOCUS_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_SALAH_FOCUS_STATE };
    const parsed = JSON.parse(raw) as Partial<SalahFocusState>;
    const validDuration: SalahFocusDuration =
      parsed.durationMinutes === 5 ||
      parsed.durationMinutes === 10 ||
      parsed.durationMinutes === 15 ||
      parsed.durationMinutes === 20
        ? parsed.durationMinutes
        : 10;
    const validLead: PreSalahLeadMinutes =
      parsed.preSalahLeadMinutes === 0 ||
      parsed.preSalahLeadMinutes === 5 ||
      parsed.preSalahLeadMinutes === 10 ||
      parsed.preSalahLeadMinutes === 15
        ? parsed.preSalahLeadMinutes
        : 10;
    return {
      durationMinutes: validDuration,
      preSalahLeadMinutes: validLead,
      pausedAppIds: Array.isArray(parsed.pausedAppIds)
        ? parsed.pausedAppIds.filter((x): x is string => typeof x === 'string')
        : [...DEFAULT_SALAH_FOCUS_STATE.pausedAppIds],
      mindfulExitGateEnabled:
        typeof parsed.mindfulExitGateEnabled === 'boolean'
          ? parsed.mindfulExitGateEnabled
          : true,
      autoDndEnabled:
        typeof parsed.autoDndEnabled === 'boolean'
          ? parsed.autoDndEnabled
          : true,
      autoLockAtAzanEnabled:
        typeof parsed.autoLockAtAzanEnabled === 'boolean'
          ? parsed.autoLockAtAzanEnabled
          : false,
      totalFocusMinutes:
        typeof parsed.totalFocusMinutes === 'number' && parsed.totalFocusMinutes >= 0
          ? parsed.totalFocusMinutes
          : 0,
      sessionsCompleted:
        typeof parsed.sessionsCompleted === 'number' && parsed.sessionsCompleted >= 0
          ? parsed.sessionsCompleted
          : 0,
      scrollPausesSaved:
        typeof parsed.scrollPausesSaved === 'number' && parsed.scrollPausesSaved >= 0
          ? parsed.scrollPausesSaved
          : 0,
      completedDates: Array.isArray(parsed.completedDates)
        ? parsed.completedDates.filter((x): x is string => typeof x === 'string')
        : [],
      lastCompletedIso: typeof parsed.lastCompletedIso === 'string' ? parsed.lastCompletedIso : null,
    };
  } catch {
    return { ...DEFAULT_SALAH_FOCUS_STATE };
  }
}

function persistSalahFocusState(state: SalahFocusState): SalahFocusState {
  if (typeof localStorage !== 'undefined') {
    try {
      localStorage.setItem(SALAH_FOCUS_STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }
  return state;
}

export function saveSalahFocusSettings(
  patch: Partial<
    Pick<
      SalahFocusState,
      | 'durationMinutes'
      | 'preSalahLeadMinutes'
      | 'pausedAppIds'
      | 'mindfulExitGateEnabled'
      | 'autoDndEnabled'
      | 'autoLockAtAzanEnabled'
    >
  >
): SalahFocusState {
  const prev = loadSalahFocusState();
  return persistSalahFocusState({ ...prev, ...patch });
}

export function recordSalahFocusSession(
  minutesCompleted: number,
  now: Date = new Date()
): SalahFocusState {
  const prev = loadSalahFocusState();
  const safeMinutes = Math.max(1, Math.round(minutesCompleted));
  const todayKey = getFocusIsoDateKey(now);
  const completedDates = prev.completedDates.includes(todayKey)
    ? prev.completedDates
    : [todayKey, ...prev.completedDates].slice(0, 90);

  return persistSalahFocusState({
    ...prev,
    totalFocusMinutes: prev.totalFocusMinutes + safeMinutes,
    sessionsCompleted: prev.sessionsCompleted + 1,
    completedDates,
    lastCompletedIso: now.toISOString(),
  });
}

export function recordScrollPauseVictory(now: Date = new Date()): SalahFocusState {
  const prev = loadSalahFocusState();
  const todayKey = getFocusIsoDateKey(now);
  const completedDates = prev.completedDates.includes(todayKey)
    ? prev.completedDates
    : [todayKey, ...prev.completedDates].slice(0, 90);

  return persistSalahFocusState({
    ...prev,
    scrollPausesSaved: prev.scrollPausesSaved + 1,
    completedDates,
    lastCompletedIso: now.toISOString(),
  });
}

export function computeSalahFocusStreak(
  completedDates: string[],
  now: Date = new Date()
): number {
  if (!completedDates.length) return 0;
  const dateSet = new Set(completedDates);
  const cursor = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  let streak = 0;

  // If today not yet done, allow streak to remain alive from yesterday
  if (!dateSet.has(getFocusIsoDateKey(cursor))) {
    cursor.setDate(cursor.getDate() - 1);
    if (!dateSet.has(getFocusIsoDateKey(cursor))) return 0;
  }

  while (dateSet.has(getFocusIsoDateKey(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}
