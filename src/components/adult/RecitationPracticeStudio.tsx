import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  BookmarkCheck,
  CheckCircle2,
  ChevronDown,
  Eye,
  EyeOff,
  Headphones,
  Loader2,
  Mic,
  MicOff,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Square,
  Volume2,
  X,
} from 'lucide-react';
import { ALL_114_SURAHS, getSurahPayload } from '../../data/quranData';
import {
  evaluateRecitationTranscript,
  normalizeArabicForRecitation,
  RecitationToken,
  tokenizeArabicAyahWords,
} from '../../engines/recitationBlindEngine';
import {
  AiRecitationCoachResult,
  loadWeakAyahRecords,
  pickSupportedRecorderMimeType,
  recordWeakAyahCleanPass,
  recordWeakAyahMistake,
  removeWeakAyahRecord,
  verifyRecitationAudioWithAiCoach,
  WeakAyahRecord,
} from '../../services/aiVoiceRecitationCoach';
import { audioManager, useAudioManager } from '../../services/audioManager';
import {
  triggerLightHaptic,
  triggerSelectionHaptic,
  triggerSuccessHaptic,
  triggerWarningHaptic,
} from '../../services/hapticsService';
import { formatAyahTextForScript, useQuranScriptStyle } from '../../services/quranScriptEngine';
import { FlagshipHeaderBackdrop } from './FlagshipScreenHeader';
import {
  markNamazSurahPracticed,
  NAMAZ_TOP_10_SURAHS,
} from '../../services/adultProblemSolversEngine';
import { SurahPayload, UserProfile } from '../../types/ilmizo';

export interface RecitationPracticeStudioProps {
  onClose: () => void;
  user: UserProfile;
  initialSurahNumber?: number;
}

type CoachMode = 'ai_voice' | 'live_mic';

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  isFinal: boolean;
  length: number;
  [index: number]: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike {
  resultIndex: number;
  results: {
    length: number;
    [index: number]: SpeechRecognitionResultLike;
  };
}

interface SpeechRecognitionLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onresult: ((ev: SpeechRecognitionEventLike) => void) | null;
  onerror: ((ev: { error?: string }) => void) | null;
  onend: (() => void) | null;
}

const QUICK_PRACTICE_SURAHS = [1, 112, 113, 114, 108, 103, 109, 67];
const FREQUENCY_BAR_COUNT = 12;
const IDLE_BARS = Array.from({ length: FREQUENCY_BAR_COUNT }, () => 12);
const MAX_AI_RECORD_SECONDS = 25;

function formatTimerSeconds(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

/**
 * Real-time microphone signal processing indicator.
 * Renders 12 live frequency bars + live input volume level driven by Web Audio API AnalyserNode.
 */
const LiveMicSignalIndicator: React.FC<{
  isListening: boolean;
  bars: number[];
  volumePct: number;
  signalSource: 'live_analyser' | 'speech_activity' | 'idle';
  label?: string;
  timerText?: string;
}> = ({ isListening, bars, volumePct, signalSource, label = 'Mic Active', timerText }) => {
  if (!isListening) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={`Microphone active, input level ${volumePct} percent`}
      className="rounded-2xl bg-[#072B1B] dark:bg-[#051F14] border border-[#DFB958]/45 px-3.5 py-2.5 flex items-center justify-between gap-3 text-white"
    >
      <div className="flex items-center gap-2.5 min-w-0">
        <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#FDE68A] whitespace-nowrap">
          <span className="w-2 h-2 rounded-full bg-rose-400 animate-pulse" aria-hidden="true" />
          <span>{label}</span>
          {timerText && <span className="text-white/90 tabular-nums">{timerText}</span>}
        </span>
        <div aria-hidden="true" className="flex items-end gap-1 h-7">
          {bars.map((heightPct, idx) => (
            <span
              key={idx}
              style={{
                height: `${Math.max(14, Math.min(100, Math.round(heightPct)))}%`,
              }}
              className={`w-1.5 rounded-full transition-[height] duration-75 ${
                heightPct > 68
                  ? 'bg-[#F5B935]'
                  : heightPct > 35
                  ? 'bg-[#4ADE80]'
                  : 'bg-emerald-300/70'
              }`}
            />
          ))}
        </div>
      </div>

      <div className="text-right shrink-0 tabular-nums">
        <p className="text-xs font-extrabold text-white">{volumePct}%</p>
        <p className="text-[11px] font-semibold text-emerald-200/80">
          {signalSource === 'live_analyser' ? 'Live Signal' : 'Voice Input'}
        </p>
      </div>
    </div>
  );
};

/**
 * RecitationPracticeStudio
 * 100% Free distraction-free recitation studio featuring:
 *  - Real AI Voice Recitation Coach (MediaRecorder + Gemini 4 Hydrogen Arabic/Tajweed verification)
 *  - Hide/Reveal Surah text toggle (defaults to Hidden Blind Mode)
 *  - Strict Mistake-Lock cursor that reveals ONLY verified Arabic words and stops on errors
 *  - Smart Weak-Ayah Auto-Tracker ("Needs Practice" queue with 1-tap drill jump)
 *  - Real-time Web Audio API 12-bar frequency & volume indicator
 *  - Instant Live Mic + Assisted Tap / Simulate validation modes
 */
export const RecitationPracticeStudio: React.FC<RecitationPracticeStudioProps> = ({
  onClose,
  user,
  initialSurahNumber = 1,
}) => {
  const [surahNumber, setSurahNumber] = useState<number>(initialSurahNumber);
  const [surahPayload, setSurahPayload] = useState<SurahPayload | null>(null);
  const [loadingSurah, setLoadingSurah] = useState(false);
  const [showSurahPicker, setShowSurahPicker] = useState(false);
  const [surahQuery, setSurahQuery] = useState('');

  // Mode toggle: 100% Free Real AI Voice Coach (default) vs Instant Browser SpeechRecognition Mic
  const [coachMode, setCoachMode] = useState<CoachMode>('ai_voice');

  // Explicit Hide/Reveal toggle for the current Surah text (defaults to Hidden / Blind Mode)
  const [isSurahHidden, setIsSurahHidden] = useState<boolean>(true);

  // Strict Pattern-Matching Recitation Progress (cursor advances only on valid match)
  const [cursor, setCursor] = useState(0);
  const [mistakeCount, setMistakeCount] = useState(0);
  const [mistakeBanner, setMistakeBanner] = useState<{
    message: string;
    heard?: string;
    nonce: number;
  } | null>(null);
  const [peekingIndex, setPeekingIndex] = useState<number | null>(null);

  // Real AI Voice Coach Recording & Analysis State (100% Free, Zero Paywall)
  const [isAiRecording, setIsAiRecording] = useState(false);
  const [aiRecordSeconds, setAiRecordSeconds] = useState(0);
  const [isAiAnalyzing, setIsAiAnalyzing] = useState(false);
  const [aiCoachError, setAiCoachError] = useState<string | null>(null);
  const [aiFeedback, setAiFeedback] = useState<{
    result: AiRecitationCoachResult;
    ayahNumber: number;
    nonce: number;
  } | null>(null);
  const [masteredToast, setMasteredToast] = useState<string | null>(null);
  const [autoStopOnSilence, setAutoStopOnSilence] = useState<boolean>(true);
  const [lastRecordedClip, setLastRecordedClip] = useState<{
    url: string;
    ayahNumber: number;
  } | null>(null);
  const [isComparingSideBySide, setIsComparingSideBySide] = useState<boolean>(false);

  // Smart Weak-Ayah Auto-Tracker State
  const [weakAyahs, setWeakAyahs] = useState<WeakAyahRecord[]>(() => loadWeakAyahRecords());

  // Live Browser SpeechRecognition Microphone & Signal Processing State
  const [isListening, setIsListening] = useState(false);
  const [micSupported, setMicSupported] = useState(true);
  const [lastHeardText, setLastHeardText] = useState('');
  const [frequencyBars, setFrequencyBars] = useState<number[]>(IDLE_BARS);
  const [volumePct, setVolumePct] = useState(0);
  const [signalSource, setSignalSource] = useState<'live_analyser' | 'speech_activity' | 'idle'>('idle');

  // Assisted / Simulated Validation Panel State
  const [practicePanelOpen, setPracticePanelOpen] = useState(false);
  const [simulatedInput, setSimulatedInput] = useState('');

  const [scriptStyle] = useQuranScriptStyle();
  const audioState = useAudioManager();

  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const isListeningRef = useRef(false);
  const cursorRef = useRef(0);
  const tokensRef = useRef<RecitationToken[]>([]);
  const processedFinalIndexRef = useRef(0);
  const peekTimeoutRef = useRef<number | null>(null);
  const activeWordRef = useRef<HTMLSpanElement | null>(null);
  const pendingJumpAyahRef = useRef<number | null>(null);
  const masteredToastTimerRef = useRef<number | null>(null);

  // MediaRecorder refs for Real AI Voice Coach
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const recordedChunksRef = useRef<Blob[]>([]);
  const recordTimerRef = useRef<number | null>(null);
  const isAiRecordingRef = useRef(false);
  const cancelAiRecordingRef = useRef(false);
  const autoStopOnSilenceRef = useRef(true);
  const hasDetectedSpeechRef = useRef(false);
  const lastSpeechTimestampRef = useRef(0);
  const lastRecordedClipUrlRef = useRef<string | null>(null);

  // Web Audio API refs for real-time frequency & volume analysis
  const audioCtxRef = useRef<AudioContext | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const rafIdRef = useRef<number | null>(null);
  const fallbackIntervalRef = useRef<number | null>(null);

  useEffect(() => {
    autoStopOnSilenceRef.current = autoStopOnSilence;
  }, [autoStopOnSilence]);

  useEffect(() => {
    return () => {
      if (lastRecordedClipUrlRef.current) {
        try {
          URL.revokeObjectURL(lastRecordedClipUrlRef.current);
        } catch {
          // ignore revoke failure
        }
        lastRecordedClipUrlRef.current = null;
      }
    };
  }, []);

  const surahMeta = useMemo(
    () => ALL_114_SURAHS.find((s) => s.number === surahNumber) || ALL_114_SURAHS[0],
    [surahNumber]
  );

  // Detect Web Speech API availability
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const ctor =
      (window as unknown as { SpeechRecognition?: unknown; webkitSpeechRecognition?: unknown })
        .SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: unknown }).webkitSpeechRecognition;
    setMicSupported(Boolean(ctor));
  }, []);

  const stopAudioSignalMeter = useCallback(() => {
    if (rafIdRef.current !== null) {
      window.cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }
    if (fallbackIntervalRef.current !== null) {
      window.clearInterval(fallbackIntervalRef.current);
      fallbackIntervalRef.current = null;
    }
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    analyserRef.current = null;
    setFrequencyBars(IDLE_BARS);
    setVolumePct(0);
    setSignalSource('idle');
  }, []);

  const attachAnalyserToStream = useCallback(
    (stream: MediaStream) => {
      if (typeof window === 'undefined') return;
      try {
        const AudioCtor =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AudioCtor) return;

        const ctx = new AudioCtor();
        const source = ctx.createMediaStreamSource(stream);
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 64;
        analyser.smoothingTimeConstant = 0.78;
        source.connect(analyser);

        mediaStreamRef.current = stream;
        audioCtxRef.current = ctx;
        analyserRef.current = analyser;
        hasDetectedSpeechRef.current = false;
        lastSpeechTimestampRef.current = Date.now();
        setSignalSource('live_analyser');

        const dataArray = new Uint8Array(analyser.frequencyBinCount);

        const sampleFrame = () => {
          if ((!isListeningRef.current && !isAiRecordingRef.current) || !analyserRef.current) {
            return;
          }
          analyserRef.current.getByteFrequencyData(dataArray);
          const step = Math.max(1, Math.floor(dataArray.length / FREQUENCY_BAR_COUNT));
          const nextBars: number[] = [];
          let sum = 0;
          for (let i = 0; i < FREQUENCY_BAR_COUNT; i++) {
            const val = dataArray[Math.min(dataArray.length - 1, i * step)] || 0;
            const pct = Math.round((val / 255) * 100);
            nextBars.push(Math.max(14, pct));
            sum += pct;
          }
          const avgPct = Math.round(sum / FREQUENCY_BAR_COUNT);
          setFrequencyBars(nextBars);
          setVolumePct(avgPct);

          // Auto-Stop after 2 seconds of quiet once recitation speech has been detected
          if (isAiRecordingRef.current && autoStopOnSilenceRef.current) {
            const nowTs = Date.now();
            if (avgPct >= 15) {
              hasDetectedSpeechRef.current = true;
              lastSpeechTimestampRef.current = nowTs;
            } else if (avgPct >= 12) {
              lastSpeechTimestampRef.current = nowTs;
            } else if (
              hasDetectedSpeechRef.current &&
              nowTs - lastSpeechTimestampRef.current >= 2000 &&
              mediaRecorderRef.current?.state === 'recording'
            ) {
              hasDetectedSpeechRef.current = false;
              try {
                mediaRecorderRef.current.stop();
              } catch {
                // ignore auto-stop failure
              }
              return;
            }
          }

          rafIdRef.current = window.requestAnimationFrame(sampleFrame);
        };

        rafIdRef.current = window.requestAnimationFrame(sampleFrame);
      } catch {
        // Fallback pulse if AudioContext blocked
      }
    },
    []
  );

  const startAudioSignalMeter = useCallback(async () => {
    stopAudioSignalMeter();
    if (typeof window === 'undefined') return;

    const startFallbackPulse = () => {
      setSignalSource('speech_activity');
      let tick = 0;
      fallbackIntervalRef.current = window.setInterval(() => {
        if (!isListeningRef.current && !isAiRecordingRef.current) return;
        tick += 1;
        const nextBars = Array.from({ length: FREQUENCY_BAR_COUNT }, (_, idx) => {
          const wave = Math.sin(tick * 0.45 + idx * 0.65) * 0.5 + 0.5;
          return Math.round(18 + wave * 52);
        });
        const avg = Math.round(nextBars.reduce((acc, v) => acc + v, 0) / nextBars.length);
        setFrequencyBars(nextBars);
        setVolumePct(avg);
      }, 110);
    };

    try {
      const AudioCtor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtor || !navigator.mediaDevices?.getUserMedia) {
        startFallbackPulse();
        return;
      }

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (!isListeningRef.current) {
        stream.getTracks().forEach((t) => t.stop());
        return;
      }

      attachAnalyserToStream(stream);
    } catch {
      if (isListeningRef.current) {
        startFallbackPulse();
      }
    }
  }, [attachAnalyserToStream, stopAudioSignalMeter]);

  const clearAiRecordTimer = useCallback(() => {
    if (recordTimerRef.current !== null) {
      window.clearInterval(recordTimerRef.current);
      recordTimerRef.current = null;
    }
  }, []);

  const cancelAiVoiceRecording = useCallback(() => {
    cancelAiRecordingRef.current = true;
    isAiRecordingRef.current = false;
    setIsAiRecording(false);
    setAiRecordSeconds(0);
    clearAiRecordTimer();
    const rec = mediaRecorderRef.current;
    mediaRecorderRef.current = null;
    if (rec && rec.state !== 'inactive') {
      try {
        rec.stop();
      } catch {
        // ignore stop error
      }
    }
    stopAudioSignalMeter();
  }, [clearAiRecordTimer, stopAudioSignalMeter]);

  const stopMic = useCallback(() => {
    isListeningRef.current = false;
    setIsListening(false);
    cancelAiVoiceRecording();
    if (recognitionRef.current) {
      try {
        recognitionRef.current.onend = null;
        recognitionRef.current.onresult = null;
        recognitionRef.current.onerror = null;
        recognitionRef.current.stop();
      } catch {
        // ignore stop errors
      }
      recognitionRef.current = null;
    }
  }, [cancelAiVoiceRecording]);

  // Load selected Surah payload (offline-first)
  useEffect(() => {
    let cancelled = false;
    setLoadingSurah(true);
    stopMic();
    setCursor(0);
    cursorRef.current = 0;
    setMistakeCount(0);
    setMistakeBanner(null);
    setAiCoachError(null);
    setAiFeedback(null);
    setIsComparingSideBySide(false);
    if (lastRecordedClipUrlRef.current) {
      try {
        URL.revokeObjectURL(lastRecordedClipUrlRef.current);
      } catch {
        // ignore revoke failure
      }
      lastRecordedClipUrlRef.current = null;
    }
    setLastRecordedClip(null);
    setLastHeardText('');
    setPeekingIndex(null);
    setSimulatedInput('');

    getSurahPayload(surahNumber, user.language, user.reciterName || 'Mishary Rashid Alafasy')
      .then((payload) => {
        if (!cancelled) setSurahPayload(payload);
      })
      .finally(() => {
        if (!cancelled) setLoadingSurah(false);
      });

    return () => {
      cancelled = true;
    };
  }, [surahNumber, user.language, user.reciterName, stopMic]);

  // Cleanup all audio/mic resources on unmount
  useEffect(() => {
    return () => {
      stopMic();
      audioManager.stopAll();
      if (peekTimeoutRef.current) window.clearTimeout(peekTimeoutRef.current);
      if (masteredToastTimerRef.current) window.clearTimeout(masteredToastTimerRef.current);
    };
  }, [stopMic]);

  // Tokenize Surah Ayahs into sequential Arabic segments
  const { ayahRows, allTokens } = useMemo(() => {
    if (!surahPayload) {
      return {
        ayahRows: [] as Array<{ ayahNumber: number; tokens: RecitationToken[] }>,
        allTokens: [] as RecitationToken[],
      };
    }
    const flat: RecitationToken[] = [];
    const rows: Array<{ ayahNumber: number; tokens: RecitationToken[] }> = [];
    let globalIdx = 0;

    for (const ayah of surahPayload.ayahs) {
      const formatted = formatAyahTextForScript(ayah.arabicUthmani, scriptStyle);
      const rawWords = tokenizeArabicAyahWords(formatted);
      const rowTokens: RecitationToken[] = rawWords.map((w, idx) => {
        const tok: RecitationToken = {
          globalIndex: globalIdx++,
          ayahNumber: ayah.numberInSurah,
          wordIndexInAyah: idx,
          displayText: w,
          normalized: normalizeArabicForRecitation(w),
        };
        flat.push(tok);
        return tok;
      });
      rows.push({ ayahNumber: ayah.numberInSurah, tokens: rowTokens });
    }
    return { ayahRows: rows, allTokens: flat };
  }, [surahPayload, scriptStyle]);

  useEffect(() => {
    tokensRef.current = allTokens;
    // If user clicked a Weak Ayah chip from another Surah, jump cursor to that Ayah once loaded
    if (pendingJumpAyahRef.current !== null && allTokens.length > 0) {
      const targetAyah = pendingJumpAyahRef.current;
      pendingJumpAyahRef.current = null;
      const firstToken = allTokens.find((t) => t.ayahNumber === targetAyah);
      if (firstToken) {
        cursorRef.current = firstToken.globalIndex;
        setCursor(firstToken.globalIndex);
      }
    }
  }, [allTokens]);

  useEffect(() => {
    cursorRef.current = cursor;
    if (cursor > 0 && activeWordRef.current) {
      activeWordRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [cursor]);

  const totalWords = allTokens.length;
  const isCompleted = totalWords > 0 && cursor >= totalWords;
  const currentTargetToken = !isCompleted ? allTokens[cursor] : null;

  // Upcoming words in the current Ayah (capped at 16 for fast, crisp AI verification)
  const currentAyahRemainingTokens = useMemo(() => {
    if (!currentTargetToken) return [] as RecitationToken[];
    return allTokens
      .filter((t) => t.ayahNumber === currentTargetToken.ayahNumber && t.globalIndex >= cursor)
      .slice(0, 16);
  }, [allTokens, currentTargetToken, cursor]);

  const accuracyPct = useMemo(() => {
    const attempts = cursor + mistakeCount;
    if (attempts === 0) return 100;
    return Math.max(0, Math.round((cursor / attempts) * 100));
  }, [cursor, mistakeCount]);

  // Deterministic 3-choice Tap-Word options for No-Mic / Simulated check
  const tapCheckChoices = useMemo(() => {
    if (!currentTargetToken || allTokens.length === 0) return [] as RecitationToken[];
    const distractors: RecitationToken[] = [];
    const seen = new Set<string>([currentTargetToken.normalized]);

    for (let offset = 1; offset < allTokens.length && distractors.length < 2; offset++) {
      const candidate = allTokens[(cursor + offset * 3 + 1) % allTokens.length];
      if (candidate && !seen.has(candidate.normalized)) {
        seen.add(candidate.normalized);
        distractors.push(candidate);
      }
    }

    return [currentTargetToken, ...distractors].sort((a, b) => {
      const ka = (a.globalIndex * 31 + cursor * 17) % 97;
      const kb = (b.globalIndex * 31 + cursor * 17) % 97;
      return ka - kb;
    });
  }, [currentTargetToken, allTokens, cursor]);

  const showMasteredToastMessage = useCallback((msg: string) => {
    setMasteredToast(msg);
    if (masteredToastTimerRef.current) window.clearTimeout(masteredToastTimerRef.current);
    masteredToastTimerRef.current = window.setTimeout(() => {
      setMasteredToast(null);
    }, 3600);
  }, []);

  // Jump straight to a Weak Ayah from the "Needs Practice" strip
  const handleJumpToWeakAyah = useCallback(
    (record: WeakAyahRecord) => {
      void triggerSelectionHaptic();
      stopMic();
      audioManager.stopAll();
      setMistakeBanner(null);
      setAiCoachError(null);
      setAiFeedback(null);
      setIsSurahHidden(true);

      if (record.surahNumber === surahNumber) {
        const firstTok = tokensRef.current.find((t) => t.ayahNumber === record.ayahNumber);
        if (firstTok) {
          cursorRef.current = firstTok.globalIndex;
          setCursor(firstTok.globalIndex);
        }
      } else {
        pendingJumpAyahRef.current = record.ayahNumber;
        setSurahNumber(record.surahNumber);
      }
    },
    [stopMic, surahNumber]
  );

  // Core pattern-matching validation shared by live browser mic & simulated recitation checks
  const validateRecitedSegment = useCallback(
    (transcript: string, isFinal: boolean) => {
      const tokens = tokensRef.current;
      const cur = cursorRef.current;
      if (cur >= tokens.length) return;

      const currentAyahNum = tokens[cur]?.ayahNumber || 1;
      setLastHeardText(transcript);
      const result = evaluateRecitationTranscript(tokens, cur, transcript);

      if (result.matchedCount > 0) {
        const nextTokenAyah = tokens[result.nextCursor]?.ayahNumber;
        const completedAyah = result.nextCursor >= tokens.length || nextTokenAyah !== currentAyahNum;

        if (result.nextCursor >= tokens.length) {
          void triggerSuccessHaptic();
          stopMic();
        } else {
          void triggerLightHaptic();
        }
        cursorRef.current = result.nextCursor;
        setCursor(result.nextCursor);
        setMistakeBanner(null);
        setPeekingIndex(null);

        if (completedAyah) {
          const cleanRes = recordWeakAyahCleanPass({
            surahNumber,
            ayahNumber: currentAyahNum,
          });
          setWeakAyahs(cleanRes.records);
          if (cleanRes.graduated) {
            showMasteredToastMessage(`Ayah ${surahNumber}:${currentAyahNum} mastered & cleared!`);
          }
        }
      } else if (isFinal && result.isMistake) {
        void triggerWarningHaptic();
        setMistakeCount((m) => m + 1);
        const msg = 'Galat lafz — aage nahi badhega. Sahi lafz dobara padhein ya Hear Ayah sunein.';
        setMistakeBanner({
          message: msg,
          heard: transcript.trim(),
          nonce: Date.now(),
        });
        setWeakAyahs(
          recordWeakAyahMistake({
            surahNumber,
            surahName: surahMeta.nameTranslit,
            ayahNumber: currentAyahNum,
            issue: 'Word mismatch in blind recall',
          })
        );
      }
    },
    [showMasteredToastMessage, stopMic, surahMeta.nameTranslit, surahNumber]
  );

  // Real AI Voice Coach: Record via MediaRecorder + Live Waveform, then verify via /api/ai/recitation-coach
  const startAiVoiceRecording = useCallback(async () => {
    if (typeof window === 'undefined' || isCompleted || isAiAnalyzing) return;
    if (!currentTargetToken || currentAyahRemainingTokens.length === 0) return;

    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
      setAiCoachError(
        'Audio recording is not supported in this browser. You can use Live Mic or Simulate below.'
      );
      setPracticePanelOpen(true);
      return;
    }

    audioManager.stopAll();
    stopMic();
    setAiCoachError(null);
    setMistakeBanner(null);

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mimeType = pickSupportedRecorderMimeType();
      const recorder = new MediaRecorder(
        stream,
        MediaRecorder.isTypeSupported?.(mimeType) ? { mimeType } : undefined
      );

      recordedChunksRef.current = [];
      cancelAiRecordingRef.current = false;
      isAiRecordingRef.current = true;
      mediaRecorderRef.current = recorder;

      // Capture exact expected words & cursor snapshot for this Ayah attempt
      const snapshotCursor = cursorRef.current;
      const snapshotAyah = currentTargetToken.ayahNumber;
      const snapshotTokens = currentAyahRemainingTokens;
      const expectedWords = snapshotTokens.map((t) => t.displayText);

      recorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) {
          recordedChunksRef.current.push(ev.data);
        }
      };

      recorder.onstop = () => {
        const wasCancelled = cancelAiRecordingRef.current;
        const chunks = recordedChunksRef.current;
        recordedChunksRef.current = [];
        mediaRecorderRef.current = null;
        isAiRecordingRef.current = false;
        setIsAiRecording(false);
        setAiRecordSeconds(0);
        clearAiRecordTimer();
        stopAudioSignalMeter();

        if (wasCancelled) return;

        const blob = new Blob(chunks, { type: recorder.mimeType || mimeType || 'audio/webm' });
        if (blob.size > 0 && typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function') {
          if (lastRecordedClipUrlRef.current) {
            try {
              URL.revokeObjectURL(lastRecordedClipUrlRef.current);
            } catch {
              // ignore revoke failure
            }
          }
          const clipUrl = URL.createObjectURL(blob);
          lastRecordedClipUrlRef.current = clipUrl;
          setLastRecordedClip({ url: clipUrl, ayahNumber: snapshotAyah });
        }
        setIsAiAnalyzing(true);

        void verifyRecitationAudioWithAiCoach({
          audioBlob: blob,
          expectedWords,
          surahNumber,
          surahName: surahMeta.nameTranslit,
          ayahNumber: snapshotAyah,
          uiLanguage: user.language,
        })
          .then((res) => {
            if (!res.ok || !res.result) {
              void triggerWarningHaptic();
              setAiCoachError(
                res.error || 'Real AI Voice Coach could not verify this clip. Please try again.'
              );
              return;
            }

            const coachResult = res.result;
            setAiCoachError(null);
            setLastHeardText(coachResult.heardArabic);
            setAiFeedback({
              result: coachResult,
              ayahNumber: snapshotAyah,
              nonce: Date.now(),
            });

            const matched = Math.min(expectedWords.length, coachResult.matchedPrefixCount);
            const nextCursor = Math.min(tokensRef.current.length, snapshotCursor + matched);

            if (matched > 0) {
              cursorRef.current = nextCursor;
              setCursor(nextCursor);
              setPeekingIndex(null);
            }

            const lockedVerdict =
              coachResult.lockedWordIndex >= 0
                ? coachResult.wordVerdicts[coachResult.lockedWordIndex]
                : undefined;
            const hasExplicitMistake =
              matched === 0 ||
              Boolean(coachResult.lockedWordIssue.trim()) ||
              lockedVerdict?.status === 'mistake' ||
              lockedVerdict?.status === 'harakat_issue' ||
              lockedVerdict?.status === 'makhraj_issue';

            if (hasExplicitMistake && matched < expectedWords.length) {
              void triggerWarningHaptic();
              setMistakeCount((m) => m + 1);
              const lockMsg =
                coachResult.lockedWordIssue.trim() ||
                'Galat lafz ya Harakat — cursor ruk gaya hai. Sahi lafz dobara padhein ya Hear Ayah sunein.';
              setMistakeBanner({
                message: lockMsg,
                heard: coachResult.heardArabic,
                nonce: Date.now(),
              });
              setWeakAyahs(
                recordWeakAyahMistake({
                  surahNumber,
                  surahName: surahMeta.nameTranslit,
                  ayahNumber: snapshotAyah,
                  issue: coachResult.lockedWordIssue.trim() || coachResult.tajweedTip || 'Needs practice',
                })
              );
            } else {
              setMistakeBanner(null);
              const finishedAyah =
                nextCursor >= tokensRef.current.length ||
                tokensRef.current[nextCursor]?.ayahNumber !== snapshotAyah;
              if (finishedAyah && coachResult.overallScore >= 75) {
                void triggerSuccessHaptic();
                const cleanRes = recordWeakAyahCleanPass({
                  surahNumber,
                  ayahNumber: snapshotAyah,
                });
                setWeakAyahs(cleanRes.records);
                if (cleanRes.graduated) {
                  showMasteredToastMessage(
                    `MashaAllah! Ayah ${surahNumber}:${snapshotAyah} mastered & cleared!`
                  );
                }
              } else {
                void triggerLightHaptic();
              }
            }

            if (NAMAZ_TOP_10_SURAHS.some((s) => s.surahNumber === surahNumber)) {
              markNamazSurahPracticed(surahNumber, coachResult.overallScore);
              if (typeof window !== 'undefined') {
                window.dispatchEvent(new Event('ilmizo:namaz-mastery-updated'));
              }
            }
          })
          .finally(() => {
            setIsAiAnalyzing(false);
          });
      };

      setIsAiRecording(true);
      setAiRecordSeconds(0);
      attachAnalyserToStream(stream);
      recorder.start(250);
      void triggerSelectionHaptic();

      clearAiRecordTimer();
      let elapsed = 0;
      recordTimerRef.current = window.setInterval(() => {
        elapsed += 1;
        setAiRecordSeconds(elapsed);
        if (elapsed >= MAX_AI_RECORD_SECONDS && mediaRecorderRef.current?.state === 'recording') {
          try {
            mediaRecorderRef.current.stop();
          } catch {
            // ignore auto-stop error
          }
        }
      }, 1000);
    } catch {
      isAiRecordingRef.current = false;
      setIsAiRecording(false);
      stopAudioSignalMeter();
      setAiCoachError(
        'Microphone permission denied or unavailable. Allow mic access or use Simulate below.'
      );
      setPracticePanelOpen(true);
    }
  }, [
    attachAnalyserToStream,
    clearAiRecordTimer,
    currentAyahRemainingTokens,
    currentTargetToken,
    isAiAnalyzing,
    isCompleted,
    showMasteredToastMessage,
    stopAudioSignalMeter,
    stopMic,
    surahMeta.nameTranslit,
    surahNumber,
    user.language,
  ]);

  const stopAndVerifyAiRecording = useCallback(() => {
    const rec = mediaRecorderRef.current;
    if (rec && rec.state === 'recording') {
      void triggerLightHaptic();
      cancelAiRecordingRef.current = false;
      try {
        rec.stop();
      } catch {
        cancelAiVoiceRecording();
      }
    }
  }, [cancelAiVoiceRecording]);

  // Browser SpeechRecognition Instant Live Mic Mode
  const startMic = useCallback(() => {
    if (typeof window === 'undefined' || isCompleted) return;
    const SpeechCtor =
      (
        window as unknown as {
          SpeechRecognition?: new () => SpeechRecognitionLike;
          webkitSpeechRecognition?: new () => SpeechRecognitionLike;
        }
      ).SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: new () => SpeechRecognitionLike })
        .webkitSpeechRecognition;

    if (!SpeechCtor) {
      setMicSupported(false);
      setCoachMode('ai_voice');
      setAiCoachError(
        'Instant Browser Mic is unavailable here — switched to Real AI Voice Coach (Free) which works everywhere!'
      );
      return;
    }

    audioManager.stopAll();
    stopMic();
    setMistakeBanner(null);
    setAiCoachError(null);

    try {
      const rec = new SpeechCtor();
      rec.lang = 'ar-SA';
      rec.continuous = true;
      rec.interimResults = true;
      processedFinalIndexRef.current = 0;

      rec.onresult = (event: SpeechRecognitionEventLike) => {
        let interim = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const res = event.results[i];
          const text = res[0]?.transcript || '';
          if (res.isFinal) {
            if (i >= processedFinalIndexRef.current) {
              processedFinalIndexRef.current = i + 1;
              validateRecitedSegment(text, true);
            }
          } else {
            interim += ` ${text}`;
          }
        }
        if (interim.trim()) {
          validateRecitedSegment(interim.trim(), false);
        }
      };

      rec.onerror = (ev) => {
        if (ev.error === 'not-allowed' || ev.error === 'service-not-allowed') {
          setMistakeBanner({
            message: 'Microphone permission denied. Allow mic access or use Simulate / Tap-Word Check below.',
            nonce: Date.now(),
          });
          setPracticePanelOpen(true);
          stopMic();
        }
      };

      rec.onend = () => {
        if (isListeningRef.current && cursorRef.current < tokensRef.current.length) {
          try {
            processedFinalIndexRef.current = 0;
            rec.start();
          } catch {
            stopMic();
          }
        } else {
          setIsListening(false);
          stopAudioSignalMeter();
        }
      };

      recognitionRef.current = rec;
      isListeningRef.current = true;
      setIsListening(true);
      rec.start();
      void startAudioSignalMeter();
      void triggerSelectionHaptic();
    } catch {
      setMicSupported(false);
      setCoachMode('ai_voice');
      stopMic();
    }
  }, [isCompleted, startAudioSignalMeter, stopAudioSignalMeter, stopMic, validateRecitedSegment]);

  const handleTapChoice = (picked: RecitationToken) => {
    validateRecitedSegment(picked.displayText, true);
  };

  const handleSimulatedSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!simulatedInput.trim()) return;
    validateRecitedSegment(simulatedInput, true);
    setSimulatedInput('');
  };

  const handleSimulateCorrectWord = () => {
    if (!currentTargetToken) return;
    validateRecitedSegment(currentTargetToken.displayText, true);
  };

  const handleSimulateMismatch = () => {
    if (!currentTargetToken) return;
    const mismatchToken = allTokens.find((t) => t.normalized !== currentTargetToken.normalized);
    validateRecitedSegment(mismatchToken?.displayText || 'خطأ', true);
  };

  const handlePlayAyahQari = (ayahNum: number) => {
    void triggerLightHaptic();
    stopMic();
    void audioManager.playAyahRange({
      surahNumber,
      startAyah: ayahNum,
      endAyah: ayahNum,
      repeatOption: 1,
      reciterName: user.reciterName || 'Mishary Rashid Alafasy',
      isOnline: navigator.onLine,
    });
  };

  const handleListenHint = () => {
    if (!currentTargetToken) return;
    handlePlayAyahQari(currentTargetToken.ayahNumber);
  };

  const handlePeekNextWord = () => {
    if (!currentTargetToken) return;
    void triggerLightHaptic();
    setPeekingIndex(cursor);
    if (peekTimeoutRef.current) window.clearTimeout(peekTimeoutRef.current);
    peekTimeoutRef.current = window.setTimeout(() => {
      setPeekingIndex(null);
    }, 2200);
  };

  const handleResetBlind = () => {
    void triggerSelectionHaptic();
    stopMic();
    audioManager.stopAll();
    setIsSurahHidden(true);
    setCursor(0);
    cursorRef.current = 0;
    setMistakeCount(0);
    setMistakeBanner(null);
    setAiCoachError(null);
    setAiFeedback(null);
    setLastHeardText('');
    setPeekingIndex(null);
    setSimulatedInput('');
  };

  const filteredSurahs = useMemo(() => {
    const q = surahQuery.trim().toLowerCase();
    if (!q) return ALL_114_SURAHS;
    return ALL_114_SURAHS.filter(
      (s) =>
        s.nameTranslit.toLowerCase().includes(q) ||
        s.nameEnglish.toLowerCase().includes(q) ||
        s.nameArabic.includes(surahQuery.trim()) ||
        String(s.number) === q
    );
  }, [surahQuery]);

  const anyMicActive = isListening || isAiRecording;

  return (
    <div className="w-full h-full flex flex-col bg-[var(--bg-app)] text-[var(--text-primary)] overflow-hidden">
      {/* Flagship Distraction-Free Emerald Mosque-Arch Header */}
      <header className="shrink-0 relative overflow-hidden bg-gradient-to-b from-[#072B1B] via-[#0D3F26] to-[#0A321F] text-white rounded-b-[24px] px-4 pt-safe pb-3.5 border-b border-[#DFB958]/30 shadow-[0_8px_22px_rgba(7,32,20,0.22)]">
        <FlagshipHeaderBackdrop />
        <div className="relative z-10">
        <div className="flex items-center justify-between gap-2 pt-2 max-w-3xl mx-auto">
          <button
            type="button"
            onClick={() => {
              stopMic();
              audioManager.stopAll();
              onClose();
            }}
            aria-label="Close Recitation Practice"
            className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 border border-[#DFB958]/45 text-[#FDE68A] flex items-center justify-center active:scale-95 transition shrink-0"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() => setShowSurahPicker((v) => !v)}
            className="min-h-[44px] px-4 py-1.5 rounded-full bg-black/25 border border-[#DFB958]/45 flex items-center gap-2 active:scale-95 transition min-w-0"
          >
            <span className="text-sm font-bold text-white truncate">
              {surahMeta.number}. {surahMeta.nameTranslit}
            </span>
            <ChevronDown className="w-4 h-4 text-[#FDE68A] shrink-0" />
          </button>

          <button
            type="button"
            onClick={handleResetBlind}
            aria-label="Hide Surah and Restart"
            title="Hide All & Restart"
            className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 border border-[#DFB958]/45 text-[#FDE68A] flex items-center justify-center active:scale-95 transition shrink-0"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>

        {/* Clean Unboxed AI Voice Coach Metadata Row */}
        <div className="max-w-3xl mx-auto mt-2 flex items-center justify-between gap-2 flex-wrap">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FDE68A]">
            <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
            <span>100% Free · Real AI Voice Coach</span>
          </span>
          <span className="text-xs font-medium text-emerald-100/85 tabular-nums whitespace-nowrap">
            {cursor}/{totalWords} words · {accuracyPct}%
          </span>
        </div>

        {/* Hide / Reveal Surah Toggle + Live Progress Strip */}
        <div className="max-w-3xl mx-auto mt-2.5 space-y-2">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="inline-flex items-center gap-1 p-1 rounded-full bg-[#051E13]/80 border border-[#DFB958]/30">
              <button
                type="button"
                onClick={() => {
                  void triggerSelectionHaptic();
                  setIsSurahHidden(true);
                }}
                aria-pressed={isSurahHidden}
                className={`min-h-[34px] px-3 rounded-full text-xs font-extrabold inline-flex items-center gap-1.5 transition whitespace-nowrap ${
                  isSurahHidden
                    ? 'bg-gradient-to-b from-[#FDE073] via-[#F5B935] to-[#E5A31E] text-[#112A1E]'
                    : 'text-emerald-100/85 hover:text-white'
                }`}
              >
                <EyeOff className="w-3.5 h-3.5" />
                <span>Hide Surah</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  void triggerSelectionHaptic();
                  setIsSurahHidden(false);
                }}
                aria-pressed={!isSurahHidden}
                className={`min-h-[34px] px-3 rounded-full text-xs font-extrabold inline-flex items-center gap-1.5 transition whitespace-nowrap ${
                  !isSurahHidden
                    ? 'bg-gradient-to-b from-[#FDE073] via-[#F5B935] to-[#E5A31E] text-[#112A1E]'
                    : 'text-emerald-100/85 hover:text-white'
                }`}
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Reveal Text</span>
              </button>
            </div>

            {/* Voice Verification Engine Switcher */}
            <div className="inline-flex items-center gap-1 p-1 rounded-full bg-[#051E13]/80 border border-white/15">
              <button
                type="button"
                onClick={() => {
                  void triggerSelectionHaptic();
                  stopMic();
                  setCoachMode('ai_voice');
                }}
                aria-pressed={coachMode === 'ai_voice'}
                className={`min-h-[34px] px-2.5 rounded-full text-xs font-extrabold transition whitespace-nowrap ${
                  coachMode === 'ai_voice'
                    ? 'bg-[#22C55E] text-[#052E16]'
                    : 'text-emerald-100/80 hover:text-white'
                }`}
              >
                AI Coach
              </button>
              <button
                type="button"
                onClick={() => {
                  void triggerSelectionHaptic();
                  stopMic();
                  setCoachMode('live_mic');
                }}
                aria-pressed={coachMode === 'live_mic'}
                className={`min-h-[34px] px-2.5 rounded-full text-xs font-extrabold transition whitespace-nowrap ${
                  coachMode === 'live_mic'
                    ? 'bg-[#22C55E] text-[#052E16]'
                    : 'text-emerald-100/80 hover:text-white'
                }`}
              >
                Live Mic
              </button>
            </div>
          </div>

          <div className="h-1.5 rounded-full bg-black/30 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#22C55E] via-[#86EFAC] to-[#F5B935] transition-all duration-300"
              style={{ width: `${totalWords > 0 ? Math.round((cursor / totalWords) * 100) : 0}%` }}
            />
          </div>
        </div>
        </div>
      </header>

      {/* Optional Quick Surah Picker Drawer */}
      {showSurahPicker && (
        <div className="shrink-0 bg-[var(--bg-surface)] border-b border-[#EAE0CA] dark:border-[var(--border-subtle)] px-4 py-3 max-h-[45vh] overflow-y-auto space-y-2.5 shadow-sm">
          <div className="max-w-3xl mx-auto space-y-2.5">
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              {QUICK_PRACTICE_SURAHS.map((num) => {
                const meta = ALL_114_SURAHS.find((s) => s.number === num)!;
                return (
                  <button
                    key={num}
                    type="button"
                    onClick={() => {
                      setSurahNumber(num);
                      setShowSurahPicker(false);
                    }}
                    className={`min-h-[36px] px-3 rounded-full text-xs font-extrabold whitespace-nowrap transition ${
                      surahNumber === num
                        ? 'bg-[#14532D] text-white'
                        : 'bg-[var(--bg-elevated)] text-[var(--text-primary)] border border-[var(--border-subtle)]'
                    }`}
                  >
                    {meta.nameTranslit}
                  </button>
                );
              })}
            </div>
            <input
              type="text"
              value={surahQuery}
              onChange={(e) => setSurahQuery(e.target.value)}
              placeholder="Search any of 114 Surahs..."
              className="w-full min-h-[42px] rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] px-3.5 text-xs font-medium text-[var(--text-primary)]"
            />
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 max-h-40 overflow-y-auto">
              {filteredSurahs.slice(0, 30).map((s) => (
                <button
                  key={s.number}
                  type="button"
                  onClick={() => {
                    setSurahNumber(s.number);
                    setShowSurahPicker(false);
                    setSurahQuery('');
                  }}
                  className={`min-h-[40px] px-2.5 py-1.5 rounded-xl text-left text-xs font-bold border transition flex items-center justify-between gap-1 ${
                    surahNumber === s.number
                      ? 'bg-[#EDF5E4] dark:bg-emerald-900/50 border-[#14532D] text-[#14532D] dark:text-[#FDE68A]'
                      : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-primary)]'
                  }`}
                >
                  <span className="truncate">
                    {s.number}. {s.nameTranslit}
                  </span>
                  <span className="font-arabic text-sm shrink-0">{s.nameArabic}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Main Distraction-Free Recitation Canvas */}
      <main className="flex-1 overflow-y-auto px-4 py-4">
        <div className="max-w-3xl mx-auto space-y-3.5">
          {/* Instruction & Strict-Lock Summary */}
          <div className="rounded-2xl bg-[#EDF5E4]/85 dark:bg-emerald-950/60 border border-[#C9DEC0] dark:border-emerald-800/50 px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs">
            <p className="font-semibold text-[#14532D] dark:text-emerald-200 leading-snug">
              {coachMode === 'ai_voice'
                ? isSurahHidden
                  ? 'Tap Record & Verify (AI) aur bina dekhe Ayah padhein. Real AI aapki Arabic + Harakat check karke sirf sahi lafz reveal karega.'
                  : 'Surah visible hai. Blind recall test ke liye Hide Surah dabayein.'
                : isSurahHidden
                ? 'Pura Surah hidden hai. Live Mic on karke padhein — sahi padhne par hi lafz dikhenge; galat par cursor ruk jayega.'
                : 'Surah text revealed for review. Switch back to Hide Surah to test blind recall.'}
            </p>
            <span className="font-arabic text-base font-bold text-[#14532D] dark:text-[#FDE68A] shrink-0">
              {surahMeta.nameArabic}
            </span>
          </div>

          {/* Weak-Ayah Mastered Toast */}
          {masteredToast && (
            <div
              role="status"
              className="rounded-2xl bg-emerald-600 text-white px-3.5 py-2.5 flex items-center gap-2 text-xs font-extrabold shadow-sm"
            >
              <BookmarkCheck className="w-4 h-4 shrink-0" />
              <span>{masteredToast}</span>
            </div>
          )}

          {/* Smart Weak-Ayah "Needs Practice" Queue */}
          {weakAyahs.length > 0 && (
            <div className="rounded-2xl bg-[var(--bg-surface)] border border-[#DFB958]/60 px-3.5 py-2.5 space-y-2 shadow-xs">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-extrabold text-[#92400E] dark:text-[#FDE68A]">
                  Needs Practice ({weakAyahs.length}) · Auto-tracked weak Ayahs
                </p>
                <span className="text-xs font-semibold text-[var(--text-muted)]">
                  2 clean passes to clear
                </span>
              </div>
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
                {weakAyahs.slice(0, 8).map((rec) => {
                  const isCurrentTarget =
                    rec.surahNumber === surahNumber &&
                    currentTargetToken?.ayahNumber === rec.ayahNumber;
                  return (
                    <div
                      key={rec.key}
                      className={`inline-flex items-center rounded-full border shrink-0 transition ${
                        isCurrentTarget
                          ? 'bg-[#14532D] border-[#14532D] text-white'
                          : 'bg-[#FAF6EC] dark:bg-emerald-950/60 border-[#DFB958]/60 text-[var(--text-primary)]'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => handleJumpToWeakAyah(rec)}
                        className="min-h-[36px] pl-3 pr-2 text-xs font-extrabold whitespace-nowrap"
                      >
                        {rec.surahName} {rec.surahNumber}:{rec.ayahNumber} · {rec.mistakeCount}x
                      </button>
                      <button
                        type="button"
                        aria-label={`Remove ${rec.surahName} Ayah ${rec.ayahNumber} from practice list`}
                        onClick={() => {
                          void triggerLightHaptic();
                          setWeakAyahs(removeWeakAyahRecord(rec.key));
                        }}
                        className="min-h-[36px] pr-2.5 pl-1 opacity-75 hover:opacity-100 flex items-center"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Honest AI Voice Coach Error Alert (Never masks failures with fake matches) */}
          {aiCoachError && (
            <div
              role="alert"
              className="rounded-2xl bg-amber-50 dark:bg-amber-950/45 border border-amber-300 dark:border-amber-700/60 px-3.5 py-2.5 flex items-start gap-2.5 text-xs text-amber-950 dark:text-amber-100"
            >
              <AlertCircle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
              <p className="font-bold leading-snug flex-1">{aiCoachError}</p>
            </div>
          )}

          {/* Real AI Voice Coach Structured Feedback & Accuracy Summary Card */}
          {aiFeedback && (() => {
            const evaluatedVerdicts = aiFeedback.result.wordVerdicts.filter(
              (v) => v.status !== 'unreached'
            );
            const correctWordsCount = evaluatedVerdicts.filter((v) => v.status === 'correct').length;
            const fixWordsCount = evaluatedVerdicts.length - correctWordsCount;
            const scorePct = Math.max(0, Math.min(100, aiFeedback.result.overallScore));

            return (
              <div
                key={aiFeedback.nonce}
                aria-label="AI Recitation Accuracy Summary"
                className="rounded-[22px] bg-[var(--bg-surface)] border border-[#14532D]/30 dark:border-emerald-700/50 p-4 space-y-3 shadow-sm"
              >
                {/* Crisp Accuracy % Summary Header */}
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-extrabold tabular-nums ${
                          scorePct >= 80
                            ? 'bg-[#E6F4EA] dark:bg-emerald-900/70 text-[#14532D] dark:text-emerald-200'
                            : scorePct >= 50
                            ? 'bg-amber-100 dark:bg-amber-900/60 text-amber-900 dark:text-amber-200'
                            : 'bg-rose-100 dark:bg-rose-900/60 text-rose-900 dark:text-rose-200'
                        }`}
                      >
                        Accuracy {scorePct}%
                      </span>
                      <span className="text-xs font-extrabold text-[var(--text-primary)]">
                        Ayah {aiFeedback.ayahNumber} · {correctWordsCount} accurate
                        {fixWordsCount > 0 ? ` · ${fixWordsCount} to polish` : ''}
                      </span>
                    </div>

                    {/* Visual Accuracy Bar */}
                    <div className="h-2 w-full rounded-full bg-[var(--bg-subtle)] overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          scorePct >= 80
                            ? 'bg-gradient-to-r from-[#16A34A] to-[#22C55E]'
                            : scorePct >= 50
                            ? 'bg-gradient-to-r from-amber-500 to-amber-400'
                            : 'bg-gradient-to-r from-rose-500 to-amber-500'
                        }`}
                        style={{ width: `${Math.max(8, scorePct)}%` }}
                      />
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setAiFeedback(null)}
                    className="text-xs font-bold text-[var(--text-muted)] underline min-h-[36px] px-1.5 shrink-0"
                  >
                    Dismiss
                  </button>
                </div>

                {aiFeedback.result.encouragement && (
                  <p className="text-xs font-bold text-[#14532D] dark:text-[#FDE68A] leading-snug">
                    {aiFeedback.result.encouragement}
                  </p>
                )}

                <div className="rounded-xl bg-[var(--bg-elevated)] px-3 py-2 space-y-1 text-xs">
                  <p className="font-semibold text-[var(--text-secondary)]">
                    AI Heard:{' '}
                    <span dir="rtl" className="font-arabic text-base font-bold text-[var(--text-primary)]">
                      {aiFeedback.result.heardArabic}
                    </span>
                  </p>
                  {aiFeedback.result.tajweedTip && (
                    <p className="font-semibold text-[var(--text-primary)] leading-snug">
                      Tajweed & Makhraj Tip:{' '}
                      <span className="font-medium text-[var(--text-secondary)]">
                        {aiFeedback.result.tajweedTip}
                      </span>
                    </p>
                  )}
                </div>

                {/* Interactive Word Chips: Tap any flagged mistake word to hear Qari pronunciation */}
                {evaluatedVerdicts.length > 0 && (
                  <div className="space-y-1.5">
                    {fixWordsCount > 0 && (
                      <p className="text-[11px] font-extrabold text-[var(--text-secondary)] flex items-center gap-1.5">
                        <Volume2 className="w-3.5 h-3.5 text-[#14532D] dark:text-[#FDE68A]" />
                        <span>Tap any highlighted word to hear Qari pronunciation</span>
                      </p>
                    )}
                    <div dir="rtl" className="flex flex-wrap gap-1.5 pt-0.5">
                      {evaluatedVerdicts.map((v) => {
                        const isFixable = v.status !== 'correct';
                        if (isFixable) {
                          return (
                            <button
                              key={`${aiFeedback.nonce}-${v.index}`}
                              type="button"
                              onClick={() => handlePlayAyahQari(aiFeedback.ayahNumber)}
                              title={`Tap to hear Qari pronunciation (${v.note || v.status})`}
                              aria-label={`Hear Qari pronunciation for ${v.expectedWord}`}
                              className={`min-h-[40px] inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-xs font-bold border active:scale-95 transition ${
                                v.status === 'harakat_issue' || v.status === 'makhraj_issue'
                                  ? 'bg-amber-50 dark:bg-amber-950/50 border-amber-400 dark:border-amber-600/70 text-amber-950 dark:text-amber-200 shadow-2xs'
                                  : 'bg-rose-50 dark:bg-rose-950/50 border-rose-400 dark:border-rose-600/70 text-rose-900 dark:text-rose-200 shadow-2xs'
                              }`}
                            >
                              <span className="font-arabic text-base">{v.expectedWord}</span>
                              <span dir="ltr" className="text-[11px] font-extrabold">
                                {v.status === 'harakat_issue'
                                  ? 'Harakat'
                                  : v.status === 'makhraj_issue'
                                  ? 'Makhraj'
                                  : 'Fix'}
                              </span>
                              <Volume2 className="w-3.5 h-3.5 shrink-0 opacity-85" />
                            </button>
                          );
                        }
                        return (
                          <span
                            key={`${aiFeedback.nonce}-${v.index}`}
                            title={v.note || v.status}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl text-xs font-bold border bg-[#E6F4EA] dark:bg-emerald-950/60 border-[#9CD0A8] dark:border-emerald-700/60 text-[#0B3B21] dark:text-emerald-200"
                          >
                            <span className="font-arabic text-base">{v.expectedWord}</span>
                            <span dir="ltr" className="text-[11px] font-extrabold">
                              ✓
                            </span>
                          </span>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Compare: My Voice vs Qari Side-by-Side Row */}
                <div
                  aria-label="Compare My Voice vs Qari Playback"
                  className="flex flex-wrap items-center gap-2 pt-1"
                >
                  {lastRecordedClip && (
                    <>
                      <button
                        type="button"
                        onClick={() => {
                          void triggerLightHaptic();
                          setIsComparingSideBySide(false);
                          audioManager.playAudioUrl({
                            id: `ai-coach-my-voice-${aiFeedback.nonce}`,
                            url: lastRecordedClip.url,
                            allowTtsFallback: false,
                            rate: 1,
                          });
                        }}
                        className="min-h-[40px] px-3.5 rounded-full bg-[var(--bg-elevated)] border border-[#DFB958]/70 text-[var(--text-primary)] text-xs font-extrabold inline-flex items-center gap-1.5 active:scale-95 transition"
                      >
                        <Play className="w-3.5 h-3.5 text-[#14532D] dark:text-[#FDE68A]" />
                        <span>My Voice</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          void triggerSelectionHaptic();
                          setIsComparingSideBySide(true);
                          audioManager.playAudioUrl({
                            id: `ai-coach-compare-${aiFeedback.nonce}`,
                            url: lastRecordedClip.url,
                            allowTtsFallback: false,
                            rate: 1,
                            onEnded: () => {
                              setIsComparingSideBySide(false);
                              handlePlayAyahQari(aiFeedback.ayahNumber);
                            },
                            onError: () => {
                              setIsComparingSideBySide(false);
                            },
                          });
                        }}
                        className="min-h-[40px] px-3.5 rounded-full bg-gradient-to-b from-[#FDE073] via-[#F5B935] to-[#E5A31E] text-[#112A1E] text-xs font-extrabold inline-flex items-center gap-1.5 shadow-xs active:scale-95 transition"
                      >
                        <Headphones className="w-3.5 h-3.5" />
                        <span>
                          {isComparingSideBySide ? 'Playing Me → Qari...' : 'Compare: Me → Qari'}
                        </span>
                      </button>
                    </>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      setIsComparingSideBySide(false);
                      handlePlayAyahQari(aiFeedback.ayahNumber);
                    }}
                    className="min-h-[40px] px-3.5 rounded-full bg-[#14532D] hover:bg-emerald-800 text-white text-xs font-extrabold inline-flex items-center gap-1.5 active:scale-95 transition"
                  >
                    <Volume2 className="w-3.5 h-3.5 text-[#FDE68A]" />
                    <span>Qari (Ayah {aiFeedback.ayahNumber})</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setIsComparingSideBySide(false);
                      setAiFeedback(null);
                      void startAiVoiceRecording();
                    }}
                    className="min-h-[40px] px-3.5 rounded-full bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-[var(--text-primary)] text-xs font-extrabold inline-flex items-center gap-1.5 active:scale-95 transition"
                  >
                    <Mic className="w-3.5 h-3.5 text-[#14532D] dark:text-[#FDE68A]" />
                    <span>Practice Again</span>
                  </button>
                </div>
              </div>
            );
          })()}

          {/* Mistake Stop Alert (Cursor Locked!) */}
          {mistakeBanner && (
            <div
              key={mistakeBanner.nonce}
              role="alert"
              className="rounded-2xl bg-rose-50 dark:bg-rose-950/50 border border-rose-300 dark:border-rose-700/60 px-3.5 py-3 flex items-start gap-2.5 text-xs text-rose-900 dark:text-rose-200"
            >
              <AlertCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
              <div className="min-w-0 flex-1 space-y-1.5">
                <p className="font-extrabold leading-snug">{mistakeBanner.message}</p>
                {mistakeBanner.heard && (
                  <p className="opacity-90">
                    Heard:{' '}
                    <span className="font-arabic text-sm font-bold">{mistakeBanner.heard}</span>
                  </p>
                )}
                {currentTargetToken && (
                  <button
                    type="button"
                    onClick={handleListenHint}
                    className="min-h-[36px] px-3 rounded-full bg-rose-600 text-white text-xs font-extrabold inline-flex items-center gap-1.5 active:scale-95 transition"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>Hear Correct Qari (Ayah {currentTargetToken.ayahNumber})</span>
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Completion Celebration Card */}
          {isCompleted && (
            <div className="rounded-[24px] bg-gradient-to-br from-[#072B1B] via-[#0F4529] to-[#082B1B] text-white border border-[#DFB958]/60 p-5 text-center space-y-3 shadow-lg">
              <div className="w-12 h-12 rounded-full bg-[#F5B935] text-[#112A1E] mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <div>
                <h2 className="text-lg font-extrabold">
                  MashaAllah! Surah {surahMeta.nameTranslit} Complete
                </h2>
                <p className="text-xs text-emerald-100/90 mt-1 tabular-nums">
                  All {totalWords} segments recited accurately · {accuracyPct}% precision.
                </p>
              </div>
              <div className="flex items-center justify-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={handleResetBlind}
                  className="min-h-[44px] px-4 rounded-full bg-gradient-to-b from-[#FDE073] to-[#E5A31E] text-[#112A1E] text-xs font-extrabold"
                >
                  Recite Again (Hide All)
                </button>
                <button
                  type="button"
                  onClick={() => setShowSurahPicker(true)}
                  className="min-h-[44px] px-4 rounded-full bg-white/15 border border-white/25 text-white text-xs font-extrabold"
                >
                  Next Surah
                </button>
              </div>
            </div>
          )}

          {/* Hidden / Revealing Arabic Mushaf Word Grid */}
          {loadingSurah ? (
            <div className="rounded-[22px] bg-[var(--bg-surface)] border border-[#EAE0CA] dark:border-[var(--border-subtle)] p-6 text-center text-xs font-bold text-[var(--text-secondary)]">
              Preparing Surah {surahMeta.nameTranslit}...
            </div>
          ) : (
            <div className="space-y-3">
              {ayahRows.map((row) => {
                const isActiveAyah = currentTargetToken?.ayahNumber === row.ayahNumber;
                const isAyahRevealed = row.tokens.every((t) => t.globalIndex < cursor);

                return (
                  <div
                    key={row.ayahNumber}
                    className={`rounded-[22px] p-4 border transition ${
                      isAyahRevealed
                        ? 'bg-[#F5FBF2] dark:bg-emerald-950/45 border-[#9CD0A8] dark:border-emerald-700/60'
                        : isActiveAyah
                        ? 'bg-[var(--bg-surface)] border-[#DFB958] shadow-[0_4px_16px_rgba(212,175,55,0.14)]'
                        : 'bg-[var(--bg-surface)] border-[#EAE0CA] dark:border-[var(--border-subtle)] opacity-85'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#14532D] dark:text-[#FDE68A] tabular-nums">
                        <span>Ayah {row.ayahNumber}</span>
                        <span aria-hidden="true">·</span>
                        <span>
                          {isAyahRevealed
                            ? 'Verified ✓'
                            : isActiveAyah
                            ? 'Recite Now'
                            : isSurahHidden
                            ? 'Hidden'
                            : 'Visible'}
                        </span>
                      </span>
                      {isActiveAyah && (
                        <button
                          type="button"
                          onClick={handleListenHint}
                          className="min-h-[36px] px-3 rounded-full bg-[#EDF5E4] dark:bg-emerald-900/50 text-[#14532D] dark:text-[#FDE68A] text-xs font-extrabold inline-flex items-center gap-1 active:scale-95 transition"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                          <span>Hear Ayah</span>
                        </button>
                      )}
                    </div>

                    <div dir="rtl" className="flex flex-wrap gap-2 leading-loose">
                      {row.tokens.map((tok) => {
                        const revealedByRecitation = tok.globalIndex < cursor;
                        const isCurrent = tok.globalIndex === cursor;
                        const isPeeking = peekingIndex === tok.globalIndex;
                        const showWordText = !isSurahHidden || revealedByRecitation || isPeeking;

                        return (
                          <span
                            key={tok.globalIndex}
                            ref={isCurrent ? activeWordRef : undefined}
                            className={`inline-flex items-center justify-center px-2.5 py-1 rounded-xl font-arabic text-[24px] sm:text-[28px] transition-all duration-300 select-none ${
                              revealedByRecitation
                                ? 'bg-[#E6F4EA] dark:bg-emerald-900/60 text-[#0B3B21] dark:text-[#FEF3C7] font-bold'
                                : isPeeking
                                ? 'bg-amber-100 dark:bg-amber-500/25 text-[#92400E] dark:text-[#FDE68A] border border-amber-400'
                                : !isSurahHidden
                                ? isCurrent
                                  ? 'bg-[#FEF9E7] dark:bg-amber-500/20 text-[var(--text-primary)] border-2 border-[#DFB958]'
                                  : 'bg-[var(--bg-elevated)] text-[var(--text-primary)]'
                                : isCurrent
                                ? mistakeBanner
                                  ? 'bg-rose-100/90 dark:bg-rose-950/60 border-2 border-rose-500 text-transparent min-w-[66px]'
                                  : 'bg-[#FEF9E7] dark:bg-amber-500/15 border-2 border-dashed border-[#DFB958] text-transparent min-w-[66px]'
                                : 'bg-[#EFE8D6]/85 dark:bg-white/10 text-transparent min-w-[54px]'
                            }`}
                          >
                            {showWordText ? tok.displayText : '••••'}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Assisted / Simulated Pattern-Matching Validation Panel */}
          {practicePanelOpen && !isCompleted && currentTargetToken && (
            <div className="rounded-[22px] bg-[var(--bg-surface)] border border-[#DFB958]/70 p-4 space-y-3 shadow-sm">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-extrabold text-[#14532D] dark:text-[#FDE68A] inline-flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Tap or Simulate Next Segment (Ayah {currentTargetToken.ayahNumber})</span>
                </p>
                <button
                  type="button"
                  onClick={() => setPracticePanelOpen(false)}
                  className="text-xs font-bold text-[var(--text-muted)] underline min-h-[32px] px-1"
                >
                  Hide
                </button>
              </div>

              {/* 3-Choice Arabic Tap Check */}
              <div dir="rtl" className="grid grid-cols-3 gap-2">
                {tapCheckChoices.map((choice) => (
                  <button
                    key={`${cursor}-${choice.globalIndex}`}
                    type="button"
                    onClick={() => handleTapChoice(choice)}
                    className="min-h-[52px] px-2 py-2 rounded-2xl bg-[#FAF6EC] dark:bg-emerald-950/60 border border-[#DFB958]/60 hover:border-[#14532D] font-arabic text-xl font-bold text-[var(--text-primary)] active:scale-95 transition"
                  >
                    {choice.displayText}
                  </button>
                ))}
              </div>

              {/* Direct Pattern-Match / Simulated Validation Controls */}
              <form onSubmit={handleSimulatedSubmit} className="flex items-center gap-2 pt-1">
                <input
                  type="text"
                  dir="rtl"
                  value={simulatedInput}
                  onChange={(e) => setSimulatedInput(e.target.value)}
                  placeholder="Type expected Arabic word to validate..."
                  className="flex-1 min-h-[42px] rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] px-3.5 text-sm font-arabic text-[var(--text-primary)]"
                />
                <button
                  type="submit"
                  className="min-h-[42px] px-4 rounded-full bg-[#14532D] text-white text-xs font-extrabold whitespace-nowrap active:scale-95 transition"
                >
                  Verify
                </button>
              </form>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={handleSimulateCorrectWord}
                  className="min-h-[40px] px-3 rounded-xl bg-[#EDF5E4] dark:bg-emerald-900/50 border border-[#B8D7B2] dark:border-emerald-700/50 text-[#14532D] dark:text-[#FDE68A] text-xs font-extrabold active:scale-95 transition"
                >
                  Simulate Correct Word
                </button>
                <button
                  type="button"
                  onClick={handleSimulateMismatch}
                  className="min-h-[40px] px-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-300 dark:border-rose-700/50 text-rose-800 dark:text-rose-200 text-xs font-extrabold active:scale-95 transition"
                >
                  Test Mistake Lock
                </button>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Bottom Sticky Recitation Control Dock with Real-Time Signal Indicator */}
      <footer className="shrink-0 bg-[var(--bg-surface)] border-t border-[#EAE0CA] dark:border-[var(--border-subtle)] px-4 pt-3 pb-[calc(0.9rem+env(safe-area-inset-bottom))] shadow-[0_-6px_20px_rgba(10,38,23,0.08)]">
        <div className="max-w-3xl mx-auto space-y-2.5">
          {/* Real-Time Frequency Bars & Volume Indicator */}
          <LiveMicSignalIndicator
            isListening={anyMicActive}
            bars={frequencyBars}
            volumePct={volumePct}
            signalSource={signalSource}
            label={
              isAiRecording
                ? autoStopOnSilence
                  ? 'Listening · Auto-stops after 2s quiet'
                  : 'Recording Ayah'
                : 'Mic Active'
            }
            timerText={isAiRecording ? formatTimerSeconds(aiRecordSeconds) : undefined}
          />

          {/* Compact Auto-Silence Stop Toggle for Hands-Free AI Recitation */}
          {coachMode === 'ai_voice' && !isCompleted && (
            <div className="flex items-center justify-between gap-2 px-1">
              <span className="text-[11px] font-bold text-[var(--text-secondary)]">
                Auto-Stop on 2s Silence (Hands-Free Check)
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={autoStopOnSilence}
                onClick={() => {
                  void triggerSelectionHaptic();
                  setAutoStopOnSilence((prev) => !prev);
                }}
                className={`min-h-[32px] px-2.5 rounded-full text-[11px] font-extrabold border transition ${
                  autoStopOnSilence
                    ? 'bg-[#EAF5E4] dark:bg-emerald-900/60 border-[#22C55E]/60 text-[#14532D] dark:text-[#FDE68A]'
                    : 'bg-[var(--bg-elevated)] border-[var(--border-subtle)] text-[var(--text-muted)]'
                }`}
              >
                {autoStopOnSilence ? 'Auto-Stop ON' : 'Manual Stop'}
              </button>
            </div>
          )}

          {isAiAnalyzing && (
            <div
              role="status"
              className="rounded-2xl bg-[#EDF5E4] dark:bg-emerald-950/70 border border-[#B8D7B2] dark:border-emerald-700/50 px-3.5 py-2.5 flex items-center justify-center gap-2 text-xs font-extrabold text-[#14532D] dark:text-[#FDE68A]"
            >
              <Loader2 className="w-4 h-4 animate-spin shrink-0" />
              <span>AI Coach listening & checking Arabic Tajweed...</span>
            </div>
          )}

          {lastHeardText && isListening && (
            <p className="text-center text-xs text-[var(--text-secondary)] truncate">
              Listening:{' '}
              <span className="font-arabic text-sm font-bold text-[#14532D] dark:text-[#FDE68A]">
                {lastHeardText}
              </span>
            </p>
          )}

          <div className="flex items-center justify-between gap-2">
            {/* Lifeline 1: 2-Second Peek */}
            <button
              type="button"
              disabled={isCompleted || !isSurahHidden || isAiAnalyzing}
              onClick={handlePeekNextWord}
              className="min-h-[46px] px-3.5 rounded-full bg-[var(--bg-elevated)] border border-[#EAE0CA] dark:border-[var(--border-subtle)] text-xs font-extrabold text-[var(--text-primary)] inline-flex items-center gap-1.5 disabled:opacity-40 active:scale-95 transition whitespace-nowrap"
            >
              <Eye className="w-4 h-4 text-[#14532D] dark:text-[#FDE68A]" />
              <span>Peek</span>
            </button>

            {/* Primary CTA: 100% Free Real AI Voice Coach OR Instant Live Mic */}
            {coachMode === 'ai_voice' ? (
              <button
                type="button"
                disabled={isCompleted || isAiAnalyzing}
                onClick={() =>
                  isAiRecording ? stopAndVerifyAiRecording() : void startAiVoiceRecording()
                }
                className={`min-h-[52px] px-4 rounded-full font-extrabold text-sm inline-flex items-center justify-center gap-2 flex-1 max-w-[240px] shadow-md active:scale-95 transition disabled:opacity-45 whitespace-nowrap ${
                  isAiRecording
                    ? 'bg-rose-600 text-white ring-4 ring-rose-500/25'
                    : 'bg-gradient-to-b from-[#14532D] to-[#09321F] text-white border border-[#DFB958]/70'
                }`}
              >
                {isAiAnalyzing ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-[#FDE68A]" />
                    <span>Checking AI...</span>
                  </>
                ) : isAiRecording ? (
                  <>
                    <Square className="w-4 h-4 fill-current" />
                    <span>Stop & Verify</span>
                  </>
                ) : (
                  <>
                    <Mic className="w-4 h-4 text-[#FDE68A]" />
                    <span>Recite & Check AI</span>
                  </>
                )}
              </button>
            ) : (
              <button
                type="button"
                disabled={isCompleted}
                onClick={() => (isListening ? stopMic() : startMic())}
                className={`min-h-[52px] px-4 rounded-full font-extrabold text-sm inline-flex items-center justify-center gap-2 flex-1 max-w-[240px] shadow-md active:scale-95 transition disabled:opacity-45 whitespace-nowrap ${
                  isListening
                    ? 'bg-rose-600 text-white ring-4 ring-rose-500/25'
                    : 'bg-gradient-to-b from-[#14532D] to-[#09321F] text-white border border-[#DFB958]/60'
                }`}
              >
                {isListening ? (
                  <>
                    <MicOff className="w-4 h-4" />
                    <span>Stop Mic</span>
                  </>
                ) : (
                  <>
                    <Mic className="w-4 h-4 text-[#FDE68A]" />
                    <span>{micSupported ? 'Start Live Mic' : 'Use AI Coach'}</span>
                  </>
                )}
              </button>
            )}

            {/* Lifeline 2: Assisted Tap / Simulated Validation */}
            <button
              type="button"
              disabled={isCompleted}
              onClick={() => {
                void triggerLightHaptic();
                setPracticePanelOpen((v) => !v);
              }}
              className={`min-h-[46px] px-3.5 rounded-full border text-xs font-extrabold inline-flex items-center gap-1.5 disabled:opacity-40 active:scale-95 transition whitespace-nowrap ${
                practicePanelOpen
                  ? 'bg-[#F5B935] border-[#E5A31E] text-[#112A1E]'
                  : 'bg-[var(--bg-elevated)] border-[#EAE0CA] dark:border-[var(--border-subtle)] text-[var(--text-primary)]'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              <span>Simulate</span>
            </button>
          </div>

          {audioState.status === 'playing' && (
            <p className="text-center text-xs font-bold text-[#14532D] dark:text-[#FDE68A]">
              Playing Qari pronunciation hint...
            </p>
          )}
        </div>
      </footer>
    </div>
  );
};
