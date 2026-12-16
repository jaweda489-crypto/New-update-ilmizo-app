import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { FlagshipHeaderBackdrop } from '../adult/FlagshipScreenHeader';
import {
  BookOpen,
  CheckCircle2,
  Mic,
  Play,
  Send,
  Square,
  Star,
  Volume2,
  X,
} from 'lucide-react';
import { ChildProfile } from '../../types/ilmizo';
import { audioManager, useAudioManager } from '../../services/audioManager';
import { playGentleCelebrationChime } from '../../services/celebrationEffects';
import {
  triggerAdventureMilestoneHaptic,
  triggerLightHaptic,
  triggerSelectionHaptic,
} from '../../services/hapticsService';
import {
  getActiveMadrasahAssignmentForChild,
  MadrasahHifzAssignment,
  submitMadrasahVoiceCheckin,
} from '../../services/tarbiyahPlusEngine';
import { QuestStarsShowerCelebration } from './QuestStarsShowerCelebration';

export interface MadrasahHifzCheckinModalProps {
  open: boolean;
  onClose: () => void;
  child: ChildProfile;
  reciterName?: string;
  onSubmitted?: (assignment: MadrasahHifzAssignment) => void;
}

export const MadrasahHifzCheckinModal: React.FC<MadrasahHifzCheckinModalProps> = ({
  open,
  onClose,
  child,
  reciterName = 'Mishary Rashid Alafasy',
  onSubmitted,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const audioState = useAudioManager();

  const [assignment, setAssignment] = useState<MadrasahHifzAssignment>(() =>
    getActiveMadrasahAssignmentForChild(child.id)
  );
  const [isRecording, setIsRecording] = useState(false);
  const [recordSeconds, setRecordSeconds] = useState(0);
  const [recordedAudioUrl, setRecordedAudioUrl] = useState<string | null>(null);
  const [recordedDataUrl, setRecordedDataUrl] = useState<string | undefined>(undefined);
  const [micNote, setMicNote] = useState<string | null>(null);
  const [selfRating, setSelfRating] = useState<'proud' | 'practicing'>('proud');
  const [justSubmitted, setJustSubmitted] = useState(false);
  const [showerBurst, setShowerBurst] = useState({ visible: false, id: 0 });

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<number | null>(null);
  const previewAudioRef = useRef<HTMLAudioElement | null>(null);

  const stopRecordingTracks = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      try {
        mediaRecorderRef.current.stop();
      } catch {
        // ignore
      }
    }
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((t) => t.stop());
      mediaStreamRef.current = null;
    }
    setIsRecording(false);
  };

  useEffect(() => {
    if (!open) return;
    const latest = getActiveMadrasahAssignmentForChild(child.id);
    setAssignment(latest);
    setRecordedAudioUrl(latest.submission?.audioDataUrl || null);
    setRecordedDataUrl(latest.submission?.audioDataUrl);
    setRecordSeconds(latest.submission?.durationSec || 0);
    setMicNote(null);
    setJustSubmitted(false);
  }, [open, child.id]);

  useEffect(() => {
    if (!open || typeof document === 'undefined') return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        stopRecordingTracks();
        audioManager.stopAll();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
      stopRecordingTracks();
      audioManager.stopAll();
    };
  }, [open, onClose]);

  if (typeof document === 'undefined') return null;

  const handleListenQari = () => {
    void triggerLightHaptic();
    void audioManager.playAyahRange({
      surahNumber: assignment.surahNumber,
      startAyah: assignment.startAyah,
      endAyah: assignment.endAyah,
      repeatOption: 1,
      reciterName,
      isOnline: typeof navigator !== 'undefined' ? navigator.onLine : true,
    });
  };

  const handleToggleRecording = async () => {
    if (isRecording) {
      stopRecordingTracks();
      return;
    }

    audioManager.stopAll();
    setMicNote(null);

    if (
      typeof navigator === 'undefined' ||
      !navigator.mediaDevices?.getUserMedia ||
      typeof MediaRecorder === 'undefined'
    ) {
      setMicNote(
        'Microphone recording isn’t available on this browser. You can still recite aloud to Mom & Dad and tap Submit!'
      );
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaStreamRef.current = stream;
      chunksRef.current = [];
      const recorder = new MediaRecorder(stream);
      mediaRecorderRef.current = recorder;

      recorder.ondataavailable = (ev) => {
        if (ev.data.size > 0) chunksRef.current.push(ev.data);
      };

      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: recorder.mimeType || 'audio/webm' });
        const objectUrl = URL.createObjectURL(blob);
        setRecordedAudioUrl(objectUrl);

        // Keep data URL small enough for localStorage persistence (< 400KB)
        if (blob.size < 400_000) {
          const reader = new FileReader();
          reader.onloadend = () => {
            if (typeof reader.result === 'string') {
              setRecordedDataUrl(reader.result);
            }
          };
          reader.readAsDataURL(blob);
        }
        stream.getTracks().forEach((t) => t.stop());
        mediaStreamRef.current = null;
      };

      setRecordSeconds(0);
      setIsRecording(true);
      recorder.start();
      void triggerSelectionHaptic();

      timerRef.current = window.setInterval(() => {
        setRecordSeconds((s) => {
          if (s >= 45) {
            stopRecordingTracks();
            return 45;
          }
          return s + 1;
        });
      }, 1000);
    } catch {
      setMicNote(
        'Microphone access was skipped. Recite aloud to Mom & Dad, then tap Submit Check-In!'
      );
    }
  };

  const handlePlayMyRecording = () => {
    if (!recordedAudioUrl) return;
    audioManager.stopAll();
    if (!previewAudioRef.current) {
      previewAudioRef.current = new Audio(recordedAudioUrl);
    } else {
      previewAudioRef.current.src = recordedAudioUrl;
    }
    void previewAudioRef.current.play().catch(() => {});
  };

  const handleSubmitCheckin = () => {
    stopRecordingTracks();
    audioManager.stopAll();
    const updated = submitMadrasahVoiceCheckin({
      assignment,
      durationSec: Math.max(5, recordSeconds),
      audioDataUrl: recordedDataUrl,
      selfRating,
    });
    setAssignment(updated);
    setJustSubmitted(true);
    playGentleCelebrationChime('lesson_complete');
    void triggerAdventureMilestoneHaptic();
    setShowerBurst((prev) => ({ visible: true, id: prev.id + 1 }));
    onSubmitted?.(updated);
  };

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          key="madrasah-hifz-checkin-modal"
          role="dialog"
          aria-modal="true"
          aria-label="Madrasah Hifz Homework Voice Check-In"
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
          transition={{ duration: prefersReducedMotion ? 0.12 : 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[96] w-screen h-dvh max-h-dvh bg-[var(--bg-app)] text-[var(--text-primary)] flex flex-col overflow-hidden"
        >
          <header className="shrink-0 relative overflow-hidden bg-gradient-to-b from-[#072B1B] via-[#0D3F26] to-[#0A321F] text-white rounded-b-[24px] px-4 pt-safe pb-3.5 border-b border-[#DFB958]/40 shadow-[0_8px_22px_rgba(7,32,20,0.22)]">
            <FlagshipHeaderBackdrop />
            <div className="relative z-10 max-w-2xl mx-auto pt-2 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => {
                  stopRecordingTracks();
                  audioManager.stopAll();
                  onClose();
                }}
                aria-label="Close Madrasah Hifz Homework"
                className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 border border-[#DFB958]/40 text-[#FDE68A] flex items-center justify-center active:scale-95 transition shrink-0"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="text-center min-w-0">
                <p className="text-xs font-bold text-[#FDE68A]">
                  Weekly Madrasah Hifz Mission · {assignment.dueLabel}
                </p>
                <h1 className="text-base font-extrabold text-white truncate">
                  {assignment.surahName} (Ayah {assignment.startAyah}–{assignment.endAyah})
                </h1>
              </div>

              <div className="min-h-[40px] px-3 rounded-full bg-[#F5B935]/20 border border-[#FDE68A]/45 text-xs font-extrabold text-[#FDE68A] inline-flex items-center gap-1 tabular-nums shrink-0">
                <Star className="w-3.5 h-3.5 fill-current" />
                <span>+{assignment.bonusStars}</span>
              </div>
            </div>
          </header>

          <main className="flex-1 overflow-y-auto px-4 py-5 pb-[calc(2.5rem+env(safe-area-inset-bottom))]">
            <div className="max-w-2xl mx-auto space-y-4">
              {/* Parent Assignment Note Card */}
              <div className="rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-5 space-y-3 shadow-xs">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-2xl bg-emerald-100 dark:bg-emerald-900/50 text-[#14532D] dark:text-emerald-200 flex items-center justify-center shrink-0">
                      <BookOpen className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-amber-700 dark:text-amber-300">
                        Assigned by Mom & Dad
                      </p>
                      <h2 className="text-base font-extrabold text-[var(--text-primary)]">
                        {assignment.surahName} · Ayah {assignment.startAyah}–{assignment.endAyah}
                      </h2>
                    </div>
                  </div>
                  <span className="text-xs font-extrabold text-[#14532D] dark:text-emerald-300 capitalize">
                    {assignment.status}
                  </span>
                </div>

                <p className="text-xs font-semibold text-[var(--text-secondary)] leading-relaxed">
                  “{assignment.parentNote}”
                </p>

                <button
                  type="button"
                  onClick={handleListenQari}
                  className="w-full min-h-[48px] rounded-2xl bg-[#14532D] text-white font-extrabold text-xs inline-flex items-center justify-center gap-2 active:scale-[0.98] transition"
                >
                  <Volume2 className="w-4 h-4 text-[#FDE047]" />
                  <span>
                    {audioState.status === 'playing'
                      ? 'Playing Qari Reference…'
                      : `Step 1: Listen to Qari (${assignment.surahName})`}
                  </span>
                </button>
              </div>

              {/* Step 2: Voice Recording Check-In */}
              <div className="rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-5 space-y-4 shadow-xs">
                <div>
                  <p className="text-xs font-bold text-amber-700 dark:text-amber-300">
                    Step 2 · Voice Check-In for Mom & Dad
                  </p>
                  <h3 className="text-base font-extrabold text-[var(--text-primary)]">
                    Record Your Sweet Recitation, {child.name}
                  </h3>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => void handleToggleRecording()}
                    className={`flex-1 min-h-[52px] rounded-2xl font-extrabold text-sm inline-flex items-center justify-center gap-2 active:scale-[0.98] transition ${
                      isRecording
                        ? 'bg-rose-600 text-white shadow-md'
                        : 'bg-gradient-to-r from-[#16A34A] to-[#14532D] text-white shadow-sm'
                    }`}
                  >
                    {isRecording ? <Square className="w-4 h-4 fill-current" /> : <Mic className="w-4 h-4" />}
                    <span className="tabular-nums">
                      {isRecording
                        ? `Stop Recording (${recordSeconds}s)`
                        : recordedAudioUrl
                        ? 'Re-Record My Voice'
                        : 'Tap to Record Recitation'}
                    </span>
                  </button>

                  {recordedAudioUrl && !isRecording && (
                    <button
                      type="button"
                      onClick={handlePlayMyRecording}
                      className="min-h-[52px] px-4 rounded-2xl bg-amber-100 dark:bg-amber-900/40 border border-amber-300 dark:border-amber-600/50 text-amber-900 dark:text-amber-200 font-extrabold text-xs inline-flex items-center justify-center gap-1.5 active:scale-95 transition"
                    >
                      <Play className="w-4 h-4 fill-current" />
                      <span>Play ({recordSeconds}s)</span>
                    </button>
                  )}
                </div>

                {micNote && (
                  <p className="text-xs font-semibold text-amber-800 dark:text-amber-200 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-700/40 rounded-xl p-3">
                    {micNote}
                  </p>
                )}

                {/* Self-Confidence Selector */}
                <div className="space-y-2">
                  <p className="text-xs font-extrabold text-[var(--text-secondary)]">
                    How did your recitation feel?
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setSelfRating('proud')}
                      className={`min-h-[46px] rounded-2xl border-2 text-xs font-extrabold transition ${
                        selfRating === 'proud'
                          ? 'bg-emerald-50 dark:bg-emerald-950/50 border-[#22C55E] text-[#14532D] dark:text-emerald-200'
                          : 'bg-[var(--bg-elevated)] border-[var(--border-subtle)] text-[var(--text-secondary)]'
                      }`}
                    >
                      I feel proud! ★
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelfRating('practicing')}
                      className={`min-h-[46px] rounded-2xl border-2 text-xs font-extrabold transition ${
                        selfRating === 'practicing'
                          ? 'bg-amber-50 dark:bg-amber-950/40 border-[#F59E0B] text-amber-900 dark:text-amber-200'
                          : 'bg-[var(--bg-elevated)] border-[var(--border-subtle)] text-[var(--text-secondary)]'
                      }`}
                    >
                      Still practicing!
                    </button>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleSubmitCheckin}
                  className="w-full min-h-[52px] rounded-2xl bg-gradient-to-b from-[#FDE073] via-[#F5B935] to-[#E5A31E] text-[#112A1E] font-extrabold text-sm shadow-md inline-flex items-center justify-center gap-2 active:scale-[0.98] transition"
                >
                  {justSubmitted ? (
                    <>
                      <CheckCircle2 className="w-5 h-5" />
                      <span>Sent to Mom & Dad! Waiting for +{assignment.bonusStars} ★</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Check-In to Mom & Dad (+{assignment.bonusStars} ★)</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </main>

          <QuestStarsShowerCelebration
            visible={showerBurst.visible}
            burstId={showerBurst.id}
            intensity="grand"
            overlayOnly
            autoDismissMs={3400}
            onDismiss={() => setShowerBurst((prev) => ({ ...prev, visible: false }))}
          />
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};
