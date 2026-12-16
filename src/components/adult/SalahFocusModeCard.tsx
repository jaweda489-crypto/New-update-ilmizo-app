import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  BellOff,
  CheckCircle2,
  Clock,
  ExternalLink,
  Lock,
  Moon,
  PauseCircle,
  Share2,
  Shield,
  ShieldCheck,
  Smartphone,
  Sparkles,
  X,
} from 'lucide-react';
import {
  computeSalahFocusStreak,
  DISTRACTION_APP_PRESETS,
  loadSalahFocusState,
  PRE_SALAH_DHIKR_PROMPTS,
  PreSalahLeadMinutes,
  recordSalahFocusSession,
  recordScrollPauseVictory,
  SalahFocusDuration,
  SalahFocusState,
  saveSalahFocusSettings,
} from '../../services/salahFocusEngine';
import {
  configureNativeAutoAzanBlock,
  createWebFallbackBlockerStatus,
  getNativeSalahBlockerStatus,
  NativeSalahBlockerStatus,
  openNativeAccessibilitySettings,
  openNativeDndSettings,
  openNativeOverlaySettings,
  resolveAndroidPackagesForAppIds,
  startNativeSalahBlock,
  stopNativeSalahBlock,
} from '../../services/nativeSalahBlockerBridge';
import { IslamicStatusCardPayload } from '../../services/statusCardShareService';
import { StatusCardShareModal } from '../shared/StatusCardShareModal';
import { playGentleCelebrationChime } from '../../services/celebrationEffects';
import {
  triggerLightHaptic,
  triggerSelectionHaptic,
  triggerSuccessHaptic,
} from '../../services/hapticsService';
import { PrayerName } from '../../types/ilmizo';

interface SalahFocusModeCardProps {
  nextPrayer: PrayerName;
  countdownLabel: string;
  isNextPrayerLogged: boolean;
  onMarkPrayerLogged: (prayer: PrayerName) => void;
  onToast?: (msg: string) => void;
}

const DURATION_OPTIONS: SalahFocusDuration[] = [5, 10, 15, 20];
const LEAD_OPTIONS: PreSalahLeadMinutes[] = [0, 5, 10, 15];

function formatMmSs(totalSec: number): string {
  const safe = Math.max(0, totalSec);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const SalahFocusModeCard: React.FC<SalahFocusModeCardProps> = ({
  nextPrayer,
  countdownLabel,
  isNextPrayerLogged,
  onMarkPrayerLogged,
  onToast,
}) => {
  const [focusState, setFocusState] = useState<SalahFocusState>(() => loadSalahFocusState());

  // Full-screen Salah Focus Sanctuary state
  const [focusModalOpen, setFocusModalOpen] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(focusState.durationMinutes * 60);
  const [focusCompleted, setFocusCompleted] = useState(false);
  const [checklist, setChecklist] = useState<{ dnd: boolean; wudu: boolean; niyyah: boolean }>({
    dnd: false,
    wudu: false,
    niyyah: false,
  });

  // Mindful Exit Gate (3x Dhikr friction when leaving Salah Focus early)
  const [exitGateOpen, setExitGateOpen] = useState(false);
  const [exitDhikrTaps, setExitDhikrTaps] = useState(0);

  // Quick "Before I Scroll" 30-second Anti-Doomscroll Dhikr Gate
  const [scrollGateOpen, setScrollGateOpen] = useState(false);
  const [scrollDhikrTaps, setScrollDhikrTaps] = useState(0);
  const [scrollPromptIdx, setScrollPromptIdx] = useState(0);

  // Native Android OS-Level App Blocker live status
  const armedAndroidPackages = resolveAndroidPackagesForAppIds(focusState.pausedAppIds);
  const [nativeStatus, setNativeStatus] = useState<NativeSalahBlockerStatus>(() =>
    createWebFallbackBlockerStatus(armedAndroidPackages, focusState.autoLockAtAzanEnabled)
  );
  const [sharePayload, setSharePayload] = useState<IslamicStatusCardPayload | null>(null);

  const wakeLockRef = useRef<{ release?: () => Promise<void> } | null>(null);
  const sessionStartSecRef = useRef(focusState.durationMinutes * 60);

  const focusStreak = computeSalahFocusStreak(focusState.completedDates);
  const activePrompt = PRE_SALAH_DHIKR_PROMPTS[scrollPromptIdx % PRE_SALAH_DHIKR_PROMPTS.length];
  const isNativeShieldReady =
    nativeStatus.supported && nativeStatus.accessibilityEnabled && nativeStatus.overlayEnabled;

  // Keep native Android Auto-Azan trigger config in sync whenever focus preferences change
  useEffect(() => {
    void configureNativeAutoAzanBlock({
      enabled: focusState.autoLockAtAzanEnabled,
      blockedPackages: resolveAndroidPackagesForAppIds(focusState.pausedAppIds),
      durationMinutes: focusState.durationMinutes,
      enableDnd: focusState.autoDndEnabled,
      mindfulExitGateEnabled: focusState.mindfulExitGateEnabled,
    }).then((status) => {
      if (status.supported) {
        setNativeStatus(status);
      }
    });
  }, [
    focusState.autoLockAtAzanEnabled,
    focusState.pausedAppIds,
    focusState.durationMinutes,
    focusState.autoDndEnabled,
    focusState.mindfulExitGateEnabled,
  ]);

  // Refresh native Android blocker permission status on mount and when returning from Settings
  useEffect(() => {
    let active = true;
    const refreshStatus = async () => {
      const next = await getNativeSalahBlockerStatus(
        resolveAndroidPackagesForAppIds(focusState.pausedAppIds)
      );
      if (active) {
        setNativeStatus(next);
      }
    };
    void refreshStatus();

    const handleVisibility = () => {
      if (typeof document === 'undefined' || document.visibilityState === 'visible') {
        void refreshStatus();
      }
    };
    if (typeof window !== 'undefined') {
      window.addEventListener('focus', handleVisibility);
    }
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', handleVisibility);
    }
    return () => {
      active = false;
      if (typeof window !== 'undefined') {
        window.removeEventListener('focus', handleVisibility);
      }
      if (typeof document !== 'undefined') {
        document.removeEventListener('visibilitychange', handleVisibility);
      }
    };
  }, [focusState.pausedAppIds]);

  // Lock body scroll & acquire Wake Lock while full-screen Focus Sanctuary is active
  useEffect(() => {
    if (!focusModalOpen && !scrollGateOpen) return;
    const prevOverflow = typeof document !== 'undefined' ? document.body.style.overflow : '';
    if (typeof document !== 'undefined') {
      document.body.style.overflow = 'hidden';
    }

    let cancelled = false;
    if (
      focusModalOpen &&
      typeof navigator !== 'undefined' &&
      'wakeLock' in navigator &&
      typeof (navigator as Navigator & { wakeLock?: { request: (type: 'screen') => Promise<{ release?: () => Promise<void> }> } }).wakeLock?.request === 'function'
    ) {
      void (navigator as Navigator & { wakeLock: { request: (type: 'screen') => Promise<{ release?: () => Promise<void> }> } }).wakeLock
        .request('screen')
        .then((sentinel) => {
          if (cancelled) {
            void sentinel.release?.();
          } else {
            wakeLockRef.current = sentinel;
          }
        })
        .catch(() => {
          // Wake Lock optional — gracefully ignored if unsupported/denied
        });
    }

    return () => {
      cancelled = true;
      if (typeof document !== 'undefined') {
        document.body.style.overflow = prevOverflow;
      }
      if (wakeLockRef.current) {
        void wakeLockRef.current.release?.().catch(() => {});
        wakeLockRef.current = null;
      }
    };
  }, [focusModalOpen, scrollGateOpen]);

  // Countdown tick inside Salah Focus Sanctuary
  useEffect(() => {
    if (!focusModalOpen || focusCompleted) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          setFocusCompleted(true);
          const updated = recordSalahFocusSession(focusState.durationMinutes);
          setFocusState(updated);
          void stopNativeSalahBlock().then(setNativeStatus);
          void triggerSuccessHaptic();
          playGentleCelebrationChime('lesson_complete');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [focusModalOpen, focusCompleted, focusState.durationMinutes]);

  const handleTogglePausedApp = (appId: string) => {
    void triggerSelectionHaptic();
    const exists = focusState.pausedAppIds.includes(appId);
    const nextIds = exists
      ? focusState.pausedAppIds.filter((id) => id !== appId)
      : [...focusState.pausedAppIds, appId];
    setFocusState(saveSalahFocusSettings({ pausedAppIds: nextIds }));
  };

  const handleStartFocusSanctuary = () => {
    void triggerSelectionHaptic();
    playGentleCelebrationChime('tap');
    const totalSec = focusState.durationMinutes * 60;
    sessionStartSecRef.current = totalSec;
    setSecondsLeft(totalSec);
    setFocusCompleted(false);
    setExitGateOpen(false);
    setExitDhikrTaps(0);
    setChecklist({ dnd: focusState.autoDndEnabled && nativeStatus.dndAccessEnabled, wudu: false, niyyah: false });
    setFocusModalOpen(true);

    // Engage real OS-level Android Accessibility app blocking & optional Auto-DND
    void startNativeSalahBlock({
      blockedPackages: resolveAndroidPackagesForAppIds(focusState.pausedAppIds),
      durationSeconds: totalSec,
      nextPrayerName: nextPrayer,
      enableDnd: focusState.autoDndEnabled,
      mindfulExitGateEnabled: focusState.mindfulExitGateEnabled,
    }).then((status) => {
      setNativeStatus(status);
      if (status.supported && status.accessibilityEnabled) {
        onToast?.(
          `Android OS Shield active: ${status.blockedPackages.length} apps paused for ${nextPrayer}.`
        );
      }
    });
  };

  const handleRequestExitFocus = () => {
    if (focusCompleted || !focusState.mindfulExitGateEnabled) {
      void stopNativeSalahBlock().then(setNativeStatus);
      setFocusModalOpen(false);
      setExitGateOpen(false);
      return;
    }
    void triggerSelectionHaptic();
    setExitDhikrTaps(0);
    setExitGateOpen(true);
  };

  const handleCompleteFocusEarlyAndLogPrayer = () => {
    const elapsedMin = Math.max(
      1,
      Math.round((sessionStartSecRef.current - secondsLeft) / 60)
    );
    const updated = recordSalahFocusSession(elapsedMin);
    setFocusState(updated);
    void stopNativeSalahBlock().then(setNativeStatus);
    if (!isNextPrayerLogged) {
      onMarkPrayerLogged(nextPrayer);
    }
    void triggerSuccessHaptic();
    playGentleCelebrationChime('star');
    setFocusModalOpen(false);
    setExitGateOpen(false);
    onToast?.(`MashaAllah! ${nextPrayer} Focus completed (+${elapsedMin}m distraction-free).`);
  };

  const handleOpenScrollGate = () => {
    void triggerSelectionHaptic();
    setScrollDhikrTaps(0);
    setScrollPromptIdx((idx) => (idx + 1) % PRE_SALAH_DHIKR_PROMPTS.length);
    setScrollGateOpen(true);
  };

  const handleTapScrollGateDhikr = () => {
    const next = Math.min(5, scrollDhikrTaps + 1);
    setScrollDhikrTaps(next);
    if (next >= 5) {
      const updated = recordScrollPauseVictory();
      setFocusState(updated);
      void triggerSuccessHaptic();
      playGentleCelebrationChime('star');
      onToast?.('Alhamdulillah! You chose Deen before scrolling.');
    } else {
      void triggerLightHaptic();
    }
  };

  const pausedLabels = DISTRACTION_APP_PRESETS.filter((a) =>
    focusState.pausedAppIds.includes(a.id)
  ).map((a) => a.label);

  const ringRadius = 72;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const progressRatio =
    sessionStartSecRef.current > 0
      ? Math.max(0, Math.min(1, 1 - secondsLeft / sessionStartSecRef.current))
      : 1;
  const ringOffset = ringCircumference * (1 - progressRatio);

  return (
    <>
      <section
        aria-label="Salah Focus and App-Pause Mode"
        className="rounded-[24px] bg-[var(--bg-surface)] border border-[#DFB958]/50 dark:border-emerald-700/55 p-4 shadow-[0_6px_22px_rgba(18,52,32,0.08)] dark:shadow-none space-y-3.5"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-2.5">
          <div className="min-w-0">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold text-[#14532D] dark:text-[#FDE68A]">
              <Shield className="w-3.5 h-3.5 text-amber-500 shrink-0" />
              <span>Salah Focus · Anti-Doomscroll Shield</span>
            </div>
            <h3 className="text-base font-extrabold text-[var(--text-primary)] leading-tight mt-0.5">
              Salah Focus &amp; App-Pause Mode
            </h3>
            <p className="text-xs text-[var(--text-secondary)] mt-0.5 leading-snug">
              Pause social scrolling around {nextPrayer} ({countdownLabel}) and step into calm Khushu.
            </p>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                void triggerSelectionHaptic();
                setSharePayload({
                  badge: 'SALAH FOCUS · DEEN BEFORE SCROLLING',
                  title: 'My Salah Focus & Anti-Doomscroll Shield',
                  arabic: 'قَدْ أَفْلَحَ ٱلْمُؤْمِنُونَ ۝ ٱلَّذِينَ هُمْ فِى صَلَاتِهِمْ خَـٰشِعُونَ',
                  translit: 'Qad aflahal-mu’minun · Alladhina hum fi salatihim khashi’un',
                  body: '“Successful indeed are the believers — those who humble themselves in their Salah.”',
                  source: 'Surah Al-Mu’minun 23:1–2',
                  stats: [
                    { label: 'Focus Streak', value: `${focusStreak}d` },
                    { label: 'Distraction-Free', value: `${focusState.totalFocusMinutes}m` },
                    { label: 'Scrolls Saved', value: `${focusState.scrollPausesSaved}` },
                  ],
                  fileNameSlug: 'salah-focus-streak',
                });
              }}
              aria-label="Share Salah Focus Streak Status Card"
              className="min-h-[36px] px-2.5 rounded-full bg-[#FEF3C7] dark:bg-amber-500/20 border border-[#F59E0B]/55 text-[#92400E] dark:text-[#FDE68A] text-[11px] font-extrabold inline-flex items-center gap-1 active:scale-95 transition"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Share</span>
            </button>
            <span className="px-2.5 py-1 rounded-full bg-[#EAF5E4] dark:bg-emerald-900/60 border border-[#C3DFB2] dark:border-emerald-700/50 text-[#14532D] dark:text-[#FDE68A] text-[11px] font-extrabold tabular-nums inline-block">
              {focusStreak}d Streak
            </span>
          </div>
        </div>

        {/* Live Focus Metrics Strip */}
        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] px-2.5 py-2">
            <p className="text-sm font-black text-[#14532D] dark:text-[#FDE68A] tabular-nums">
              {focusState.totalFocusMinutes}m
            </p>
            <p className="text-[11px] font-bold text-[var(--text-muted)]">Focused</p>
          </div>
          <div className="rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] px-2.5 py-2">
            <p className="text-sm font-black text-[#14532D] dark:text-[#FDE68A] tabular-nums">
              {focusState.sessionsCompleted}
            </p>
            <p className="text-[11px] font-bold text-[var(--text-muted)]">Salah Pauses</p>
          </div>
          <div className="rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] px-2.5 py-2">
            <p className="text-sm font-black text-[#14532D] dark:text-[#FDE68A] tabular-nums">
              {focusState.scrollPausesSaved}
            </p>
            <p className="text-[11px] font-bold text-[var(--text-muted)]">Scrolls Saved</p>
          </div>
        </div>

        {/* Distraction Apps to Pause */}
        <div className="space-y-1.5">
          <p className="text-xs font-extrabold text-[var(--text-primary)]">
            Apps to Pause During Salah
          </p>
          <div className="flex flex-wrap gap-1.5">
            {DISTRACTION_APP_PRESETS.map((app) => {
              const selected = focusState.pausedAppIds.includes(app.id);
              return (
                <button
                  key={app.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => handleTogglePausedApp(app.id)}
                  className={`min-h-[36px] px-3 rounded-full text-xs font-extrabold border inline-flex items-center gap-1.5 transition active:scale-95 ${
                    selected
                      ? 'bg-[#14532D] text-[#FDE68A] border-[#DFB958]/70 shadow-2xs'
                      : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
                  }`}
                >
                  {selected && <PauseCircle className="w-3.5 h-3.5 shrink-0" />}
                  <span>{app.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Focus Duration & Pre-Salah Lead Controls */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div className="rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-3 space-y-2">
            <span className="text-[11px] font-extrabold text-[var(--text-secondary)] inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-[#14532D] dark:text-[#FDE68A]" />
              <span>Salah Focus Duration</span>
            </span>
            <div className="grid grid-cols-4 gap-1.5">
              {DURATION_OPTIONS.map((min) => {
                const active = focusState.durationMinutes === min;
                return (
                  <button
                    key={min}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      void triggerSelectionHaptic();
                      setFocusState(saveSalahFocusSettings({ durationMinutes: min }));
                    }}
                    className={`min-h-[36px] rounded-xl text-xs font-extrabold tabular-nums border transition ${
                      active
                        ? 'bg-[#14532D] text-[#FDE68A] border-[#DFB958]/70'
                        : 'bg-[var(--bg-surface)] text-[var(--text-primary)] border-[var(--border-subtle)]'
                    }`}
                  >
                    {min}m
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-3 space-y-2">
            <span className="text-[11px] font-extrabold text-[var(--text-secondary)] inline-flex items-center gap-1">
              <BellOff className="w-3.5 h-3.5 text-[#14532D] dark:text-[#FDE68A]" />
              <span>Pre-Salah Wind-Down</span>
            </span>
            <div className="grid grid-cols-4 gap-1.5">
              {LEAD_OPTIONS.map((lead) => {
                const active = focusState.preSalahLeadMinutes === lead;
                return (
                  <button
                    key={lead}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      void triggerSelectionHaptic();
                      setFocusState(saveSalahFocusSettings({ preSalahLeadMinutes: lead }));
                      onToast?.(
                        lead === 0
                          ? 'Pre-Salah wind-down set to At Azan.'
                          : `Pre-Salah pause cue set to ${lead}m before Azan.`
                      );
                    }}
                    className={`min-h-[36px] rounded-xl text-xs font-extrabold tabular-nums border transition ${
                      active
                        ? 'bg-[#14532D] text-[#FDE68A] border-[#DFB958]/70'
                        : 'bg-[var(--bg-surface)] text-[var(--text-primary)] border-[var(--border-subtle)]'
                    }`}
                  >
                    {lead === 0 ? 'Azan' : `-${lead}m`}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Mindful Exit Gate Toggle */}
        <div className="flex items-center justify-between gap-2 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] px-3.5 py-2.5">
          <div className="min-w-0">
            <p className="text-xs font-extrabold text-[var(--text-primary)]">
              Mindful Exit Gate (3x Dhikr Lock)
            </p>
            <p className="text-[11px] text-[var(--text-secondary)] leading-snug">
              Requires 3 calm Dhikr taps before leaving Salah Focus early.
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={focusState.mindfulExitGateEnabled}
            onClick={() => {
              void triggerSelectionHaptic();
              setFocusState(
                saveSalahFocusSettings({
                  mindfulExitGateEnabled: !focusState.mindfulExitGateEnabled,
                })
              );
            }}
            className={`min-h-[36px] px-3 rounded-full text-xs font-extrabold border shrink-0 transition ${
              focusState.mindfulExitGateEnabled
                ? 'bg-[#EAF5E4] dark:bg-emerald-900/60 border-[#22C55E]/60 text-[#14532D] dark:text-[#FDE68A]'
                : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-muted)]'
            }`}
          >
            {focusState.mindfulExitGateEnabled ? 'Gate ON' : 'Gate OFF'}
          </button>
        </div>

        {/* Native Android OS-Level App Blocker Status & Permission Setup */}
        <div className="rounded-2xl bg-[var(--bg-elevated)] border border-[#DFB958]/45 dark:border-emerald-700/60 p-3.5 space-y-2.5">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[var(--text-primary)]">
                <Smartphone className="w-4 h-4 text-[#14532D] dark:text-[#FDE68A] shrink-0" />
                <span>Android OS-Level App Blocker</span>
              </div>
              <p className="text-[11px] text-[var(--text-secondary)] mt-0.5 leading-snug">
                {nativeStatus.supported
                  ? isNativeShieldReady
                    ? `OS Shield armed for ${armedAndroidPackages.length} Android app packages during Salah.`
                    : 'Enable Android Accessibility Shield & Display Over Apps to lock Instagram/YouTube at OS level.'
                  : `${armedAndroidPackages.length} Android app packages armed. Real OS-level app blocking & Auto DND activate automatically in the Ilmizo Android APK.`}
              </p>
            </div>
            <span
              className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold shrink-0 border ${
                isNativeShieldReady
                  ? 'bg-[#EAF5E4] dark:bg-emerald-900/60 border-[#22C55E]/60 text-[#14532D] dark:text-[#FDE68A]'
                  : nativeStatus.supported
                    ? 'bg-amber-50 dark:bg-amber-950/50 border-amber-400/60 text-amber-800 dark:text-amber-200'
                    : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[#14532D] dark:text-[#FDE68A]'
              }`}
            >
              {isNativeShieldReady
                ? 'OS Shield Ready'
                : nativeStatus.supported
                  ? 'Setup Needed'
                  : 'Android APK Built-In'}
            </span>
          </div>

          {nativeStatus.supported && (
            <div className="space-y-1.5">
              {[
                {
                  key: 'accessibility',
                  title: 'Accessibility Shield (Required)',
                  subtitle: 'Detects when a paused app opens during Salah',
                  granted: nativeStatus.accessibilityEnabled,
                  onEnable: async () => {
                    await openNativeAccessibilitySettings();
                    onToast?.('Turn ON "Ilmizo Salah Focus Shield" in Android Accessibility Settings.');
                  },
                },
                {
                  key: 'overlay',
                  title: 'Display Over Apps (Required)',
                  subtitle: 'Shows the calm Salah lock screen over blocked apps',
                  granted: nativeStatus.overlayEnabled,
                  onEnable: async () => {
                    await openNativeOverlaySettings();
                    onToast?.('Allow "Display over other apps" for Ilmizo.');
                  },
                },
                {
                  key: 'dnd',
                  title: 'Auto Do Not Disturb (Optional)',
                  subtitle: 'Silences notifications automatically during Salah Focus',
                  granted: nativeStatus.dndAccessEnabled,
                  onEnable: async () => {
                    await openNativeDndSettings();
                    onToast?.('Allow Do Not Disturb access for automatic Salah muting.');
                  },
                },
              ].map((perm) => (
                <div
                  key={perm.key}
                  className="flex items-center justify-between gap-2 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] px-3 py-2"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold text-[var(--text-primary)] leading-tight">
                      {perm.title}
                    </p>
                    <p className="text-[11px] text-[var(--text-secondary)] leading-snug">
                      {perm.subtitle}
                    </p>
                  </div>
                  {perm.granted ? (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#EAF5E4] dark:bg-emerald-900/60 text-[#14532D] dark:text-[#FDE68A] text-[11px] font-extrabold shrink-0">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Active</span>
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => void perm.onEnable()}
                      className="min-h-[38px] px-3 rounded-xl bg-[#14532D] text-[#FDE68A] text-xs font-extrabold inline-flex items-center gap-1 shrink-0 active:scale-95 transition"
                    >
                      <span>Enable</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Auto-Trigger at Every Azan Switch */}
          <div className="flex items-center justify-between gap-2 rounded-xl bg-[var(--bg-surface)] border border-[#DFB958]/45 px-3 py-2.5">
            <div className="min-w-0">
              <p className="text-xs font-extrabold text-[var(--text-primary)]">
                Auto-Pause Apps at Every Azan
              </p>
              <p className="text-[11px] text-[var(--text-secondary)] leading-snug">
                Automatically locks selected apps for {focusState.durationMinutes}m whenever Fajr–Isha Azan rings.
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={focusState.autoLockAtAzanEnabled}
              onClick={() => {
                void triggerSelectionHaptic();
                const nextVal = !focusState.autoLockAtAzanEnabled;
                setFocusState(saveSalahFocusSettings({ autoLockAtAzanEnabled: nextVal }));
                onToast?.(
                  nextVal
                    ? `Auto-Lock at Every Azan ON (${focusState.durationMinutes}m at each prayer).`
                    : 'Auto-Lock at Azan paused — you can still start Salah Focus anytime.'
                );
              }}
              className={`min-h-[38px] px-3 rounded-full text-xs font-extrabold border shrink-0 transition ${
                focusState.autoLockAtAzanEnabled
                  ? 'bg-[#14532D] border-[#DFB958]/70 text-[#FDE68A]'
                  : 'bg-[var(--bg-elevated)] border-[var(--border-subtle)] text-[var(--text-muted)]'
              }`}
            >
              {focusState.autoLockAtAzanEnabled ? 'Auto ON' : 'Auto OFF'}
            </button>
          </div>

          {/* Auto DND Switch + Interception Counter */}
          <div className="flex items-center justify-between gap-2 pt-0.5">
            <div className="min-w-0">
              <p className="text-xs font-extrabold text-[var(--text-primary)]">
                Auto Do Not Disturb During Focus
              </p>
              <p className="text-[11px] text-[var(--text-muted)] leading-snug">
                Privacy-first: Only checks foreground app ID while active — never reads messages or screen text.
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={focusState.autoDndEnabled}
              onClick={() => {
                void triggerSelectionHaptic();
                setFocusState(
                  saveSalahFocusSettings({ autoDndEnabled: !focusState.autoDndEnabled })
                );
              }}
              className={`min-h-[36px] px-3 rounded-full text-xs font-extrabold border shrink-0 transition ${
                focusState.autoDndEnabled
                  ? 'bg-[#EAF5E4] dark:bg-emerald-900/60 border-[#22C55E]/60 text-[#14532D] dark:text-[#FDE68A]'
                  : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-muted)]'
              }`}
            >
              {focusState.autoDndEnabled ? 'DND ON' : 'DND OFF'}
            </button>
          </div>

          {nativeStatus.blockedInterceptionsCount > 0 && (
            <div className="rounded-xl bg-[#EAF5E4] dark:bg-emerald-900/50 border border-[#C3DFB2] dark:border-emerald-700/50 px-3 py-2 text-xs font-extrabold text-[#14532D] dark:text-[#FDE68A] inline-flex items-center gap-1.5 w-full">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>
                OS Shield intercepted {nativeStatus.blockedInterceptionsCount} distraction app open
                {nativeStatus.blockedInterceptionsCount === 1 ? '' : 's'}!
              </span>
            </div>
          )}
        </div>

        {/* Primary Action CTAs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={handleStartFocusSanctuary}
            className="min-h-[48px] px-4 rounded-2xl bg-gradient-to-r from-[#0F3F24] via-[#14532D] to-[#1A6338] text-white border border-[#DFB958]/60 text-xs font-extrabold inline-flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition"
          >
            <Moon className="w-4 h-4 text-[#FDE68A]" />
            <span>Start {focusState.durationMinutes}m Salah Focus</span>
          </button>

          <button
            type="button"
            onClick={handleOpenScrollGate}
            className="min-h-[48px] px-4 rounded-2xl bg-gradient-to-b from-[#FDE073] via-[#F5B935] to-[#E5A31E] text-[#112A1E] text-xs font-extrabold inline-flex items-center justify-center gap-2 shadow-xs active:scale-[0.98] transition"
          >
            <Sparkles className="w-4 h-4" />
            <span>Before I Scroll (30s Gate)</span>
          </button>
        </div>
      </section>

      {/* FULL-SCREEN SALAH FOCUS SANCTUARY OVERLAY */}
      {focusModalOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Salah Focus Sanctuary Active"
            className="fixed inset-0 z-[98] w-screen h-dvh max-h-dvh bg-gradient-to-b from-[#061D11] via-[#0C331E] to-[#061A10] text-white flex flex-col overflow-y-auto px-5 py-6 pt-[calc(1.25rem+env(safe-area-inset-top))] pb-[calc(1.75rem+env(safe-area-inset-bottom))]"
          >
            <div className="max-w-md w-full mx-auto flex-1 flex flex-col justify-between gap-5">
              {/* Top Row */}
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 border border-[#DFB958]/40 text-xs font-extrabold text-[#FDE68A]">
                  <Lock className="w-3.5 h-3.5" />
                  <span>{nextPrayer} Focus Active</span>
                </span>
                <button
                  type="button"
                  onClick={handleRequestExitFocus}
                  className="min-h-[44px] px-3.5 rounded-full bg-white/10 border border-white/20 text-xs font-extrabold text-white inline-flex items-center gap-1.5 active:scale-95 transition"
                >
                  <X className="w-4 h-4" />
                  <span>{focusCompleted ? 'Close' : 'Leave Early'}</span>
                </button>
              </div>

              {/* Center Circular Countdown Ring */}
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="relative w-44 h-44 flex items-center justify-center">
                  <svg className="w-44 h-44 -rotate-90" viewBox="0 0 160 160" aria-hidden="true">
                    <circle
                      cx="80"
                      cy="80"
                      r={ringRadius}
                      fill="none"
                      stroke="rgba(255,255,255,0.14)"
                      strokeWidth="8"
                    />
                    <circle
                      cx="80"
                      cy="80"
                      r={ringRadius}
                      fill="none"
                      stroke={focusCompleted ? '#4ADE80' : '#F5B935'}
                      strokeWidth="8"
                      strokeLinecap="round"
                      strokeDasharray={ringCircumference}
                      strokeDashoffset={ringOffset}
                      className="transition-all duration-700"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    {focusCompleted ? (
                      <>
                        <CheckCircle2 className="w-9 h-9 text-emerald-300 mb-1" />
                        <span className="text-sm font-extrabold text-[#FDE68A]">
                          MashaAllah!
                        </span>
                      </>
                    ) : (
                      <>
                        <span className="text-4xl font-black tracking-tight tabular-nums text-white">
                          {formatMmSs(secondsLeft)}
                        </span>
                        <span className="text-xs font-bold text-emerald-200/90 mt-0.5">
                          Leave Dunya Behind
                        </span>
                      </>
                    )}
                  </div>
                </div>

                {pausedLabels.length > 0 && (
                  <div className="flex flex-wrap items-center justify-center gap-1.5">
                    {pausedLabels.map((lbl) => (
                      <span
                        key={lbl}
                        className="px-2.5 py-1 rounded-full bg-white/8 border border-white/15 text-[11px] font-bold text-emerald-100/90"
                      >
                        Paused: {lbl}
                      </span>
                    ))}
                  </div>
                )}

                {/* Calm Quranic Anchor */}
                <div className="rounded-3xl bg-white/8 border border-[#DFB958]/35 p-4 w-full space-y-1.5">
                  <p dir="rtl" className="font-arabic text-2xl font-bold text-white leading-loose">
                    قَدْ أَفْلَحَ ٱلْمُؤْمِنُونَ ۝ ٱلَّذِينَ هُمْ فِى صَلَاتِهِمْ خَـٰشِعُونَ
                  </p>
                  <p className="text-xs text-emerald-100/90 leading-snug">
                    “Successful indeed are the believers — those who humble themselves in their
                    Salah.” (Surah Al-Mu’minun 23:1–2)
                  </p>
                </div>

                {/* 3-Step Pre-Salah Khushu Transition Checklist */}
                <div className="w-full space-y-2 text-left">
                  {[
                    { key: 'dnd' as const, label: 'Phone on Silent / Do Not Disturb' },
                    { key: 'wudu' as const, label: 'Fresh, calm Wudu complete' },
                    { key: 'niyyah' as const, label: 'Standing before Allah with full presence' },
                  ].map((item) => {
                    const checked = checklist[item.key];
                    return (
                      <button
                        key={item.key}
                        type="button"
                        onClick={() => {
                          void triggerLightHaptic();
                          setChecklist((prev) => ({ ...prev, [item.key]: !prev[item.key] }));
                        }}
                        className={`w-full min-h-[44px] px-3.5 py-2 rounded-2xl border flex items-center gap-2.5 text-xs font-bold transition ${
                          checked
                            ? 'bg-emerald-500/20 border-emerald-400/60 text-emerald-100'
                            : 'bg-white/6 border-white/15 text-white/90'
                        }`}
                      >
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 ${
                            checked ? 'text-emerald-300' : 'text-white/40'
                          }`}
                        />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Mindful Exit Gate Sheet OR Bottom Complete Button */}
              {exitGateOpen ? (
                <div
                  role="alertdialog"
                  aria-label="Mindful Exit Gate"
                  className="rounded-3xl bg-[#0D3822] border border-[#F5B935]/70 p-4 space-y-3 shadow-xl text-center"
                >
                  <p className="text-xs font-extrabold text-[#FDE68A]">
                    Mindful Exit Gate · Pause Before Scrolling
                  </p>
                  <p dir="rtl" className="font-arabic text-2xl font-bold text-white">
                    سُبْحَانَ اللَّهِ وَبِحَمْدِهِ
                  </p>
                  <p className="text-xs text-emerald-100/90">
                    Tap Dhikr 3 times ({exitDhikrTaps}/3) if you truly need to leave early.
                  </p>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        void triggerSelectionHaptic();
                        setExitGateOpen(false);
                      }}
                      className="flex-1 min-h-[46px] rounded-2xl bg-white/12 text-white text-xs font-extrabold"
                    >
                      Stay in Focus
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const next = exitDhikrTaps + 1;
                        setExitDhikrTaps(next);
                        void triggerLightHaptic();
                        if (next >= 3) {
                          void stopNativeSalahBlock().then(setNativeStatus);
                          setExitGateOpen(false);
                          setFocusModalOpen(false);
                        }
                      }}
                      className="flex-1 min-h-[46px] rounded-2xl bg-[#F5B935] text-[#112A1E] text-xs font-extrabold tabular-nums"
                    >
                      {exitDhikrTaps >= 2 ? 'Unlock (3/3)' : `Recite Dhikr (${exitDhikrTaps}/3)`}
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={handleCompleteFocusEarlyAndLogPrayer}
                  className="w-full min-h-[52px] rounded-2xl bg-gradient-to-b from-[#FDE073] via-[#F5B935] to-[#E5A31E] text-[#112A1E] text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-lg active:scale-[0.98] transition"
                >
                  <ShieldCheck className="w-5 h-5" />
                  <span>
                    {isNextPrayerLogged
                      ? `Complete ${nextPrayer} Focus Session`
                      : `Finished Salah · Log ${nextPrayer} ✓`}
                  </span>
                </button>
              )}
            </div>
          </div>,
          document.body
        )}

      {/* QUICK "BEFORE I SCROLL" 30-SEC ANTI-DOOMSCROLL DHIKR GATE */}
      {scrollGateOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Before I Scroll 30-Second Dhikr Gate"
            className="fixed inset-0 z-[98] w-screen h-dvh max-h-dvh bg-black/75 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <div className="w-full max-w-md rounded-[28px] bg-gradient-to-b from-[#0E3F24] via-[#14532D] to-[#0A2C1A] text-white border border-[#DFB958]/60 p-5 shadow-2xl space-y-4 text-center">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-extrabold text-[#FDE68A] inline-flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4" />
                  <span>Deen-First Scroll Pause</span>
                </span>
                <button
                  type="button"
                  onClick={() => setScrollGateOpen(false)}
                  aria-label="Close Before I Scroll Gate"
                  className="w-10 h-10 rounded-full bg-white/12 flex items-center justify-center text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-1.5">
                <h3 className="text-lg font-extrabold leading-snug">
                  Before Opening Social Media, Remember Allah
                </h3>
                <p className="text-xs text-emerald-100/90">
                  Tap 5 calm times below to break the doomscroll impulse with Barakah.
                </p>
              </div>

              <div className="rounded-2xl bg-white/10 border border-white/15 p-4 space-y-1.5">
                <p dir="rtl" className="font-arabic text-2xl font-bold text-white leading-loose">
                  {activePrompt.arabic}
                </p>
                <p className="text-xs font-bold text-[#FDE68A]">{activePrompt.translit}</p>
                <p className="text-xs text-emerald-50/90">{activePrompt.meaning}</p>
                <p className="text-[11px] text-emerald-200/80">{activePrompt.source}</p>
              </div>

              {scrollDhikrTaps < 5 ? (
                <button
                  type="button"
                  onClick={handleTapScrollGateDhikr}
                  className="w-full min-h-[54px] rounded-2xl bg-gradient-to-b from-[#FDE073] via-[#F5B935] to-[#E5A31E] text-[#112A1E] text-sm font-black shadow-md active:scale-95 transition tabular-nums"
                >
                  Tap Dhikr ({scrollDhikrTaps} / 5)
                </button>
              ) : (
                <div className="space-y-2.5">
                  <div className="rounded-2xl bg-emerald-500/20 border border-emerald-400/50 px-3.5 py-2.5 text-xs font-extrabold text-emerald-100 inline-flex items-center justify-center gap-1.5 w-full">
                    <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                    <span>Barakah Logged! Heart Anchored Before Scrolling</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setScrollGateOpen(false)}
                    className="w-full min-h-[48px] rounded-2xl bg-white/15 border border-white/25 text-white text-xs font-extrabold"
                  >
                    Done · Close Gate
                  </button>
                </div>
              )}
            </div>
          </div>,
          document.body
        )}

      <StatusCardShareModal
        payload={sharePayload}
        onClose={() => setSharePayload(null)}
        onToast={onToast}
      />
    </>
  );
};
