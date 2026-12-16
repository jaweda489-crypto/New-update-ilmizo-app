import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { FlagshipHeaderBackdrop } from '../adult/FlagshipScreenHeader';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Droplets,
  Sparkles,
  Star,
  Volume2,
  X,
} from 'lucide-react';
import { ChildProfile } from '../../types/ilmizo';
import { SalahPostureGuide } from './SalahPostureGuide';
import {
  CelebrationIntensity,
  QuestStarsShowerCelebration,
} from './QuestStarsShowerCelebration';
import { audioManager } from '../../services/audioManager';
import { playKidsSalahStepHumanAudio } from '../../services/realHumanArabicAudioService';
import { playGentleCelebrationChime } from '../../services/celebrationEffects';
import {
  triggerAdventureMilestoneHaptic,
  triggerLightHaptic,
  triggerSelectionHaptic,
  triggerSuccessHaptic,
} from '../../services/hapticsService';

export interface LiveWuduSalahBuddyModalProps {
  open: boolean;
  onClose: () => void;
  initialMode?: 'wudu' | 'salah';
  child: ChildProfile;
  isAudioMuted?: boolean;
  onCompleteSession: (mode: 'wudu' | 'salah', starsEarned: number) => void;
  onOpenStories?: () => void;
  onToast?: (msg: string) => void;
}

interface WuduStepItem {
  step: number;
  title: string;
  kidCue: string;
  times: number;
  arabic?: string;
  translit?: string;
  meaning?: string;
  audioStepProxy: number;
}

interface LiveSalahStepItem {
  id: string;
  rakahLabel: string;
  title: string;
  postureStep: number;
  arabic: string;
  translit: string;
  meaning: string;
  repeatTarget: number;
  kidTip: string;
}

const WUDU_BUDDY_STEPS: readonly WuduStepItem[] = [
  {
    step: 1,
    title: 'Niyyah & Bismillah',
    kidCue: 'Make a clean intention in your heart to please Allah and say Bismillah!',
    times: 1,
    arabic: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
    translit: 'Bismillahir-Rahmanir-Rahim',
    meaning: 'In the name of Allah, the Most Merciful.',
    audioStepProxy: 1,
  },
  {
    step: 2,
    title: 'Wash Both Hands (3×)',
    kidCue: 'Wash your right hand then left hand up to the wrists, rubbing between fingers!',
    times: 3,
    meaning: 'Keep the tap gentle — Sunnah saves water!',
    audioStepProxy: 1,
  },
  {
    step: 3,
    title: 'Rinse Mouth (3×)',
    kidCue: 'Take a small scoop of water with your right hand, swish gently, and spit out.',
    times: 3,
    meaning: 'Clean mouth ready to recite Allah’s beautiful words!',
    audioStepProxy: 1,
  },
  {
    step: 4,
    title: 'Clean Nose (3×)',
    kidCue: 'Sniff a tiny bit of water gently with your right hand and blow out with your left.',
    times: 3,
    meaning: 'Gentle and neat, 3 times.',
    audioStepProxy: 1,
  },
  {
    step: 5,
    title: 'Wash Whole Face (3×)',
    kidCue: 'Wash gently from forehead hairline to chin, and ear to ear, 3 times.',
    times: 3,
    meaning: 'Faces washed in Wudu shine with light!',
    audioStepProxy: 1,
  },
  {
    step: 6,
    title: 'Wash Arms to Elbows (3×)',
    kidCue: 'Wash your right arm from fingertips past the elbow 3 times, then your left arm 3 times.',
    times: 3,
    meaning: 'Always start with the right side (Sunnah!).',
    audioStepProxy: 1,
  },
  {
    step: 7,
    title: 'Wipe Head & Ears (1×)',
    kidCue: 'Wet your hands, wipe gently over your head front-to-back, and wipe ears once.',
    times: 1,
    meaning: 'Soft wipe once — calm and neat.',
    audioStepProxy: 1,
  },
  {
    step: 8,
    title: 'Wash Feet (3×) & Closing Dua',
    kidCue: 'Wash right foot up to ankle 3 times, then left foot 3 times, and say the Wudu Dua!',
    times: 3,
    arabic: 'أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ',
    translit: 'Ash-hadu an la ilaha illallah, wa ash-hadu anna Muhammadan ‘abduhu wa rasuluh',
    meaning: 'I bear witness there is no deity but Allah, and Muhammad ﷺ is His servant & Messenger.',
    audioStepProxy: 6,
  },
];

const LIVE_SALAH_STEPS: readonly LiveSalahStepItem[] = [
  {
    id: 'r1_niyyah',
    rakahLabel: 'Rak’ah 1 of 2',
    title: 'Stand Calmly & Make Niyyah',
    postureStep: 1,
    arabic: 'بِسْمِ اللَّهِ',
    translit: 'Bismillah',
    meaning: 'Face the Qibla with a smiling, quiet heart.',
    repeatTarget: 1,
    kidTip: 'Look gently down at the spot where your forehead will touch in Sujud.',
  },
  {
    id: 'r1_takbir',
    rakahLabel: 'Rak’ah 1 of 2',
    title: 'Takbiratul Ihram (Hands Up)',
    postureStep: 2,
    arabic: 'اللَّهُ أَكْبَرُ',
    translit: 'Allahu Akbar',
    meaning: 'Allah is the Greatest.',
    repeatTarget: 1,
    kidTip: 'Raise both hands beside your ears with palms facing forward.',
  },
  {
    id: 'r1_qiyam',
    rakahLabel: 'Rak’ah 1 of 2',
    title: 'Qiyam · Recite Al-Fatiha',
    postureStep: 3,
    arabic: 'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ',
    translit: 'Alhamdu lillahi Rabbil-‘Alamin ...',
    meaning: 'Fold right hand over left and recite Surah Al-Fatiha + a short Surah.',
    repeatTarget: 1,
    kidTip: 'Take your time — Allah listens to every word you say!',
  },
  {
    id: 'r1_ruku',
    rakahLabel: 'Rak’ah 1 of 2',
    title: 'Ruku · Bow Calmly (3×)',
    postureStep: 4,
    arabic: 'سُبْحَانَ رَبِّيَ الْعَظِيمِ',
    translit: 'Subhana Rabbiyal-‘Adhim',
    meaning: 'Glory be to my Lord, the Most Great.',
    repeatTarget: 3,
    kidTip: 'Keep your back flat like a table, hands on knees. Tap 3 times as you recite!',
  },
  {
    id: 'r1_sujud1',
    rakahLabel: 'Rak’ah 1 of 2',
    title: 'Sujud · Closest to Allah (3×)',
    postureStep: 5,
    arabic: 'سُبْحَانَ رَبِّيَ الْأَعْلَىٰ',
    translit: 'Subhana Rabbiyal-A’la',
    meaning: 'Glory be to my Lord, the Most High.',
    repeatTarget: 3,
    kidTip: 'Place forehead, nose, palms & knees softly on the prayer mat. Tap 3 times!',
  },
  {
    id: 'r2_qiyam',
    rakahLabel: 'Rak’ah 2 of 2',
    title: 'Stand for Rak’ah 2 · Al-Fatiha',
    postureStep: 3,
    arabic: 'قُلْ هُوَ اللَّهُ أَحَدٌ',
    translit: 'Al-Fatiha + Surah Al-Ikhlas',
    meaning: 'Stand tall again and recite Al-Fatiha and Surah Al-Ikhlas.',
    repeatTarget: 1,
    kidTip: 'Awesome focus! Halfway through your 2-Rak’ah prayer!',
  },
  {
    id: 'r2_ruku_sujud',
    rakahLabel: 'Rak’ah 2 of 2',
    title: 'Rak’ah 2 · Ruku & 2 Sujuds (3×)',
    postureStep: 5,
    arabic: 'سُبْحَانَ رَبِّيَ الْأَعْلَىٰ',
    translit: 'Subhana Rabbiyal-A’la',
    meaning: 'Bow in Ruku, stand straight, then make 2 calm Sujuds.',
    repeatTarget: 3,
    kidTip: 'Whisper a sweet Dua for Mom, Dad, and yourself inside Sujud!',
  },
  {
    id: 'r2_salam',
    rakahLabel: 'Rak’ah 2 of 2',
    title: 'Tashahhud, Durood & Salam',
    postureStep: 6,
    arabic: 'السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ',
    translit: 'As-salamu ‘alaykum wa rahmatullah',
    meaning: 'Peace and mercy of Allah be upon you (turn right, then left).',
    repeatTarget: 1,
    kidTip: 'Sit politely, finish At-Tahiyyat & Durood, then give Salam right and left!',
  },
];

export const LiveWuduSalahBuddyModal: React.FC<LiveWuduSalahBuddyModalProps> = ({
  open,
  onClose,
  initialMode = 'salah',
  child,
  isAudioMuted = false,
  onCompleteSession,
  onOpenStories,
  onToast,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [buddyMode, setBuddyMode] = useState<'wudu' | 'salah'>(initialMode);
  const [stepIdx, setStepIdx] = useState<number>(0);
  const [tapCount, setTapCount] = useState<number>(0);
  const [slowMode, setSlowMode] = useState<boolean>(true);
  const [completed, setCompleted] = useState<boolean>(false);
  const [showerState, setShowerState] = useState<{
    visible: boolean;
    burstId: number;
    intensity: CelebrationIntensity;
  }>({ visible: false, burstId: 0, intensity: 'step' });

  useEffect(() => {
    if (!open) return;
    setBuddyMode(initialMode);
    setStepIdx(0);
    setTapCount(0);
    setCompleted(false);
    setShowerState((prev) => ({ ...prev, visible: false }));
  }, [open, initialMode]);

  useEffect(() => {
    if (!open || typeof document === 'undefined') return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        audioManager.stopAll();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
      audioManager.stopAll();
    };
  }, [open, onClose]);

  if (typeof document === 'undefined') return null;

  const totalSteps = buddyMode === 'wudu' ? WUDU_BUDDY_STEPS.length : LIVE_SALAH_STEPS.length;
  const activeWuduStep = WUDU_BUDDY_STEPS[stepIdx] || WUDU_BUDDY_STEPS[0];
  const activeSalahStep = LIVE_SALAH_STEPS[stepIdx] || LIVE_SALAH_STEPS[0];
  const targetReps = buddyMode === 'wudu' ? activeWuduStep.times : activeSalahStep.repeatTarget;
  const repsDone = tapCount >= targetReps;
  const progressPct = Math.round(((stepIdx + 1) / totalSteps) * 100);

  const fireShower = (intensity: CelebrationIntensity) => {
    setShowerState((prev) => ({
      visible: true,
      burstId: prev.burstId + 1,
      intensity,
    }));
  };

  const handleSwitchMode = (nextMode: 'wudu' | 'salah') => {
    void triggerSelectionHaptic();
    audioManager.stopAll();
    setBuddyMode(nextMode);
    setStepIdx(0);
    setTapCount(0);
    setCompleted(false);
  };

  const handleListenStepAudio = () => {
    if (isAudioMuted) {
      onToast?.('Sound is muted. Tap Sound to unmute.');
      return;
    }
    void triggerLightHaptic();
    if (buddyMode === 'wudu') {
      void playKidsSalahStepHumanAudio({
        stepNumber: activeWuduStep.audioStepProxy,
        arabicText: activeWuduStep.arabic || 'بِسْمِ اللَّهِ',
        slowMode,
        onStatus: onToast,
      });
    } else {
      void playKidsSalahStepHumanAudio({
        stepNumber: activeSalahStep.postureStep,
        arabicText: activeSalahStep.arabic,
        slowMode,
        onStatus: onToast,
      });
    }
  };

  const handleTapCounter = () => {
    const next = Math.min(targetReps, tapCount + 1);
    setTapCount(next);
    if (next >= targetReps) {
      void triggerSuccessHaptic();
      if (!isAudioMuted) playGentleCelebrationChime('star');
    } else {
      void triggerLightHaptic();
    }
  };

  const handleNextStep = () => {
    audioManager.stopAll();
    if (stepIdx < totalSteps - 1) {
      void triggerSelectionHaptic();
      setStepIdx((i) => i + 1);
      setTapCount(0);
    } else {
      void triggerAdventureMilestoneHaptic();
      if (!isAudioMuted) playGentleCelebrationChime('lesson_complete');
      setCompleted(true);
      fireShower('grand');
      onCompleteSession(buddyMode, 15);
    }
  };

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          key="live-wudu-salah-buddy-modal"
          role="dialog"
          aria-modal="true"
          aria-label="Pocket Ustad — Live Wudu and Pray With Me Buddy"
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: prefersReducedMotion ? 0.12 : 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[96] w-screen h-dvh max-h-dvh bg-[var(--bg-app)] text-[var(--text-primary)] flex flex-col overflow-hidden"
        >
          {/* Flagship Emerald Mosque-Arch Pocket Ustad Header */}
          <header className="shrink-0 relative overflow-hidden bg-gradient-to-b from-[#072B1B] via-[#0D3F26] to-[#0A321F] text-white rounded-b-[24px] px-4 pt-safe pb-3.5 border-b border-[#DFB958]/40 shadow-[0_8px_22px_rgba(7,32,20,0.22)]">
            <FlagshipHeaderBackdrop />
            <div className="relative z-10 max-w-2xl mx-auto pt-2 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => {
                    audioManager.stopAll();
                    onClose();
                  }}
                  aria-label="Close Live Buddy"
                  className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 border border-[#DFB958]/40 text-[#FDE68A] flex items-center justify-center active:scale-95 transition shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="text-center min-w-0">
                  <p className="text-xs font-extrabold text-[#FDE68A]">
                    Pocket Ustad · {child.name}
                  </p>
                  <h1 className="text-base font-extrabold text-white leading-tight truncate">
                    {buddyMode === 'wudu' ? 'Wudu Buddy (8 Easy Steps)' : 'Pray With Me (2 Rak’ahs)'}
                  </h1>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    void triggerSelectionHaptic();
                    setSlowMode((v) => !v);
                  }}
                  aria-pressed={slowMode}
                  className="min-h-[40px] px-3 rounded-full bg-black/30 border border-[#DFB958]/50 text-xs font-extrabold text-[#FDE68A] tabular-nums shrink-0"
                >
                  {slowMode ? '0.75×' : '1×'}
                </button>
              </div>

              {/* Clean Segmented Switch: Wudu Buddy | Pray With Me */}
              <div className="grid grid-cols-2 gap-1.5 p-1 rounded-full bg-black/25 border border-white/12">
                <button
                  type="button"
                  onClick={() => handleSwitchMode('wudu')}
                  className={`min-h-[40px] rounded-full text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition ${
                    buddyMode === 'wudu'
                      ? 'bg-gradient-to-b from-[#FCE18A] to-[#EAB308] text-[#0F291E] shadow-xs'
                      : 'text-emerald-100 hover:text-white'
                  }`}
                >
                  <Droplets className="w-3.5 h-3.5 shrink-0" />
                  <span>Wudu Buddy</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleSwitchMode('salah')}
                  className={`min-h-[40px] rounded-full text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition ${
                    buddyMode === 'salah'
                      ? 'bg-gradient-to-b from-[#FCE18A] to-[#EAB308] text-[#0F291E] shadow-xs'
                      : 'text-emerald-100 hover:text-white'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5 shrink-0" />
                  <span>Pray With Me</span>
                </button>
              </div>

              {!completed && (
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-[11px] font-bold text-emerald-100/90 tabular-nums">
                    <span>
                      {buddyMode === 'salah' ? activeSalahStep.rakahLabel : 'Step-by-Step Wudu'}
                    </span>
                    <span>
                      Step {stepIdx + 1} of {totalSteps} · {progressPct}%
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-white/15 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#22C55E] to-[#F5B935] transition-all duration-300"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>
                </div>
              )}
            </div>
          </header>

          {/* Main Interactive Step Canvas */}
          <main className="flex-1 overflow-y-auto px-4 py-4 pb-[calc(2rem+env(safe-area-inset-bottom))]">
            <div className="max-w-2xl mx-auto space-y-4">
              {!completed ? (
                <>
                  {buddyMode === 'salah' ? (
                    <div className="relative">
                      <SalahPostureGuide
                        step={activeSalahStep.postureStep}
                        title={activeSalahStep.title}
                        childName={child.name}
                        childAvatar={child.avatar}
                      />
                      <button
                        type="button"
                        onClick={handleListenStepAudio}
                        className="absolute bottom-3 right-3 min-h-[44px] px-4 rounded-full bg-[#16A34A] text-white text-xs font-extrabold shadow-md inline-flex items-center gap-1.5 active:scale-95 transition"
                      >
                        <Volume2 className="w-4 h-4" />
                        <span>Listen</span>
                      </button>
                    </div>
                  ) : (
                    /* Wudu Visual Companion Banner */
                    <div className="rounded-3xl bg-gradient-to-br from-[#0F4B2E] via-[#14532D] to-[#0A2F1D] text-white border border-[#DFB958]/55 p-5 flex items-center justify-between gap-4 shadow-md">
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div className="w-16 h-16 rounded-2xl bg-sky-400/20 border border-sky-200/40 flex flex-col items-center justify-center shrink-0">
                          <Droplets className="w-7 h-7 text-sky-200" />
                          <span className="text-[11px] font-black text-[#FDE68A] tabular-nums mt-0.5">
                            #{activeWuduStep.step}
                          </span>
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-extrabold text-[#FDE68A]">
                            Wudu Step {activeWuduStep.step} of {WUDU_BUDDY_STEPS.length}
                          </p>
                          <h2 className="text-lg font-extrabold text-white leading-tight mt-0.5">
                            {activeWuduStep.title}
                          </h2>
                          <p className="text-xs text-emerald-100/90 mt-1 leading-snug">
                            {activeWuduStep.kidCue}
                          </p>
                        </div>
                      </div>
                      {activeWuduStep.arabic && (
                        <button
                          type="button"
                          onClick={handleListenStepAudio}
                          aria-label="Listen to Wudu Dua"
                          className="min-h-[48px] px-3.5 rounded-full bg-gradient-to-b from-[#FCE18A] to-[#EAB308] text-[#0F291E] text-xs font-extrabold inline-flex items-center gap-1.5 shrink-0 active:scale-95 transition"
                        >
                          <Volume2 className="w-4 h-4" />
                          <span>Listen</span>
                        </button>
                      )}
                    </div>
                  )}

                  {/* Recitation / Kid-Friendly Instruction Card */}
                  <div className="rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-4 sm:p-5 space-y-3 shadow-xs">
                    {buddyMode === 'salah' ? (
                      <>
                        <div className="text-center space-y-1.5">
                          <p className="text-xs font-extrabold text-[#14532D] dark:text-[#FDE68A]">
                            {activeSalahStep.title}
                          </p>
                          <p
                            dir="rtl"
                            className="font-arabic text-3xl font-bold text-[#0F291E] dark:text-[#FEF3C7] leading-loose"
                          >
                            {activeSalahStep.arabic}
                          </p>
                          <p className="text-sm font-extrabold text-[#14532D] dark:text-emerald-200">
                            {activeSalahStep.translit}
                          </p>
                          <p className="text-xs font-semibold text-[var(--text-secondary)]">
                            {activeSalahStep.meaning}
                          </p>
                        </div>

                        <div className="rounded-2xl bg-emerald-50/85 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-700/45 p-3 text-xs font-bold text-[#14532D] dark:text-emerald-100">
                          {activeSalahStep.kidTip}
                        </div>
                      </>
                    ) : (
                      <>
                        {activeWuduStep.arabic && (
                          <div className="rounded-2xl bg-[#F5F9F2] dark:bg-emerald-950/45 border border-emerald-200/80 dark:border-emerald-700/40 p-4 text-center space-y-1.5">
                            <p
                              dir="rtl"
                              className="font-arabic text-2xl sm:text-3xl font-bold text-[#0F291E] dark:text-[#FEF3C7] leading-loose"
                            >
                              {activeWuduStep.arabic}
                            </p>
                            {activeWuduStep.translit && (
                              <p className="text-xs font-extrabold text-[#14532D] dark:text-emerald-200">
                                {activeWuduStep.translit}
                              </p>
                            )}
                          </div>
                        )}
                        <p className="text-xs font-bold text-[var(--text-secondary)] text-center">
                          {activeWuduStep.meaning}
                        </p>
                      </>
                    )}

                    {/* Interactive 3x Tap Counter for Ruku / Sujud / 3x Wudu Washes */}
                    {targetReps > 1 && (
                      <div className="rounded-2xl bg-amber-50/85 dark:bg-amber-950/35 border border-amber-300/70 dark:border-amber-600/40 p-3.5 flex items-center justify-between gap-3">
                        <div className="min-w-0">
                          <p className="text-xs font-extrabold text-amber-950 dark:text-[#FDE68A]">
                            {buddyMode === 'wudu'
                              ? 'Tap Each Time You Wash (3×)'
                              : 'Tap Each Time You Say It (3×)'}
                          </p>
                          <p className="text-xs text-amber-900/85 dark:text-amber-100/85 tabular-nums">
                            {repsDone
                              ? 'MashaAllah! All 3 done!'
                              : `${tapCount} of ${targetReps} done — tap after each one!`}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={handleTapCounter}
                          className={`min-h-[48px] min-w-[84px] px-4 rounded-2xl font-extrabold text-sm tabular-nums inline-flex items-center justify-center gap-1.5 shadow-xs active:scale-90 transition ${
                            repsDone
                              ? 'bg-[#22C55E] text-emerald-950'
                              : 'bg-[#14532D] text-[#FDE68A]'
                          }`}
                        >
                          {repsDone ? (
                            <>
                              <Check className="w-4 h-4 stroke-[3]" />
                              <span>3/3</span>
                            </>
                          ) : (
                            <span>Tap {tapCount}/{targetReps}</span>
                          )}
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Bottom Big Kid-Friendly Pace Controls */}
                  <div className="grid grid-cols-3 gap-2.5 pt-1">
                    <button
                      type="button"
                      disabled={stepIdx === 0}
                      onClick={() => {
                        void triggerLightHaptic();
                        setStepIdx((i) => Math.max(0, i - 1));
                        setTapCount(0);
                      }}
                      className="min-h-[52px] rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs font-extrabold text-[var(--text-primary)] inline-flex items-center justify-center gap-1 disabled:opacity-40 active:scale-95 transition"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Back</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleNextStep}
                      className="col-span-2 min-h-[52px] px-4 rounded-2xl bg-gradient-to-r from-[#14532D] to-[#16A34A] text-white text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-md active:scale-[0.98] transition"
                    >
                      <CheckCircle2 className="w-5 h-5 text-[#FDE68A] shrink-0" />
                      <span>
                        {stepIdx < totalSteps - 1
                          ? 'I Did This! Next Step'
                          : buddyMode === 'wudu'
                          ? 'Wudu Complete! +15 ★'
                          : 'Finished 2 Rak’ahs! +15 ★'}
                      </span>
                      <ArrowRight className="w-4 h-4 shrink-0" />
                    </button>
                  </div>
                </>
              ) : (
                /* Celebration & Tonight's Hero Story Unlock */
                <div className="rounded-3xl bg-gradient-to-br from-[#072B1B] via-[#114A2B] to-[#0A311E] text-white border border-[#DFB958]/60 p-6 text-center space-y-5 shadow-lg">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-b from-[#FDE073] to-[#E5A31E] text-[#112A1E] mx-auto flex items-center justify-center shadow-md ring-4 ring-[#FDE073]/25">
                    <Star className="w-9 h-9 fill-current" />
                  </div>

                  <div className="space-y-1.5">
                    <p className="text-xs font-extrabold text-[#FDE68A]">
                      {buddyMode === 'wudu'
                        ? 'Sparkling Clean Wudu Mastered!'
                        : 'MashaAllah! 2-Rak’ah Guided Salah Complete!'}
                    </p>
                    <h2 className="text-2xl font-extrabold">Shabash, {child.name}!</h2>
                    <p className="text-sm text-emerald-100/90">
                      You earned +15 Barakah Stars &amp; unlocked Tonight&apos;s Islamic Hero Story!
                    </p>
                  </div>

                  <div className="space-y-2.5">
                    {buddyMode === 'wudu' && (
                      <button
                        type="button"
                        onClick={() => handleSwitchMode('salah')}
                        className="w-full min-h-[50px] rounded-2xl bg-gradient-to-b from-[#FCE18A] to-[#EAB308] text-[#112A1E] font-extrabold text-sm inline-flex items-center justify-center gap-2 shadow-md active:scale-95 transition"
                      >
                        <Sparkles className="w-4 h-4" />
                        <span>Now Pray 2 Rak’ahs With Me!</span>
                      </button>
                    )}

                    {onOpenStories && (
                      <button
                        type="button"
                        onClick={() => {
                          audioManager.stopAll();
                          onClose();
                          onOpenStories();
                        }}
                        className="w-full min-h-[50px] rounded-2xl bg-[#16A34A] text-white font-extrabold text-sm inline-flex items-center justify-center gap-2 shadow-md active:scale-95 transition"
                      >
                        <BookOpen className="w-4 h-4 text-[#FDE68A]" />
                        <span>Read Tonight&apos;s Unlocked Hero Story</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => {
                        audioManager.stopAll();
                        onClose();
                      }}
                      className="w-full min-h-[46px] rounded-2xl bg-white/10 border border-[#DFB958]/40 text-[#FDE68A] font-bold text-xs active:scale-95 transition"
                    >
                      Back to Salah for Kids
                    </button>
                  </div>
                </div>
              )}
            </div>
          </main>

          <QuestStarsShowerCelebration
            visible={showerState.visible}
            burstId={showerState.burstId}
            intensity={showerState.intensity}
            overlayOnly
            autoDismissMs={3400}
            onDismiss={() => setShowerState((prev) => ({ ...prev, visible: false }))}
          />
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};
