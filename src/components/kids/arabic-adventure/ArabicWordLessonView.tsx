import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Heart,
  Mic,
  MicOff,
  PenTool,
  RotateCcw,
  Sparkles,
  Star,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { motion, useReducedMotion, type PanInfo } from 'motion/react';
import {
  ARABIC_ADVENTURE_WORDS,
  getLocalizedWordMeaning,
  getWorldConfig,
  type ArabicAdventureWord,
} from '../../../data/arabicWordAdventureData';
import type { LanguageCode } from '../../../types/ilmizo';
import {
  loadArabicAdventureState,
  recordWordPlayCompleted,
  recordWordRecallResult,
  recordWordViewed,
  toggleFavoriteWord,
} from '../../../services/arabicWordAdventureStore';
import { playStudioArabicPhraseWithoutRobotTts } from '../../../services/realHumanArabicAudioService';
import { fetchOrGetCachedQaidaSyllable } from '../../../services/studioAudioAndTajweedService';
import { playGentleCelebrationChime } from '../../../services/celebrationEffects';
import { triggerLightHaptic, triggerSuccessHaptic } from '../../../services/hapticsService';
import {
  evaluateKidsArabicWordAudio,
  getBrowserSpeechRecognitionCtor,
  scoreSingleArabicWordTranscript,
  type BrowserSpeechRecognitionInstance,
  type KidsPronunciationEvaluation,
} from '../../../services/kidsArabicPronunciationService';
import { CharacterAvatar } from '../../pwa/PWAComponents';
import {
  playStickerUnlockFanfare,
  playTactileObjectSound,
} from './tactileObjectSound';
import { MiniPedestalObject, ThreeDObjectCard } from './ThreeDObjectCard';

type MicroStep = 1 | 2 | 3;

const MICRO_STEPS: { step: MicroStep; label: string }[] = [
  { step: 1, label: 'Tap & Hear' },
  { step: 2, label: 'Say It' },
  { step: 3, label: 'Play & Win' },
];

interface ArabicWordLessonViewProps {
  childId: string;
  childAge: number;
  language: LanguageCode;
  isAudioMuted: boolean;
  wordsQueue: ArabicAdventureWord[];
  initialIndex?: number;
  sessionTitle: string;
  onExit: () => void;
  onOpenLetterTracing: (letterIdx: number, word: ArabicAdventureWord) => void;
  onWordMasteredReward: (params: {
    word: ArabicAdventureWord;
    starsEarned: number;
    newlyMastered: boolean;
    dailyGoalJustCompleted: boolean;
  }) => void;
  onSessionComplete: (completedCount: number) => void;
}

function pickDistractors(
  target: ArabicAdventureWord,
  count: number
): ArabicAdventureWord[] {
  const sameWorld = ARABIC_ADVENTURE_WORDS.filter(
    (w) => w.worldId === target.worldId && w.id !== target.id
  );
  const otherWords = ARABIC_ADVENTURE_WORDS.filter(
    (w) => w.worldId !== target.worldId && w.id !== target.id
  );
  const pool = [...sameWorld, ...otherWords];
  const seed = target.id.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const picks: ArabicAdventureWord[] = [];
  for (let i = 0; i < pool.length && picks.length < count; i++) {
    const idx = (seed + i * 7) % pool.length;
    const candidate = pool[idx];
    if (!picks.some((p) => p.id === candidate.id)) {
      picks.push(candidate);
    }
  }
  return picks;
}

function pickSupportedRecorderMime(): string {
  if (typeof MediaRecorder === 'undefined' || typeof MediaRecorder.isTypeSupported !== 'function') {
    return '';
  }
  const preferred = [
    'audio/webm;codecs=opus',
    'audio/webm',
    'audio/mp4',
    'audio/ogg;codecs=opus',
  ];
  return preferred.find((m) => MediaRecorder.isTypeSupported(m)) || '';
}

/**
 * Modern Voice-First 3-Step Micro-Lesson:
 * 1. Tap & Hear (3DObjectCard pedestal bounce + tactile sound + Classical Arabic WAV audio)
 * 2. Say It (Hybrid instant on-device Arabic speech + gentle Gemini AI pronunciation coaching)
 * 3. Play & Win (Drag 3D pedestal card into golden Arabic basket OR 1-tap match -> 3D Sticker Unlocked!)
 */
export const ArabicWordLessonView: React.FC<ArabicWordLessonViewProps> = ({
  childId,
  childAge,
  language,
  isAudioMuted,
  wordsQueue,
  initialIndex = 0,
  sessionTitle,
  onExit,
  onOpenLetterTracing,
  onWordMasteredReward,
  onSessionComplete,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [wordIndex, setWordIndex] = useState(
    Math.max(0, Math.min(initialIndex, Math.max(0, wordsQueue.length - 1)))
  );
  const [step, setStep] = useState<MicroStep>(1);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [audioNotice, setAudioNotice] = useState<string | null>(null);
  const [showPhraseDrawer, setShowPhraseDrawer] = useState(false);

  // Step 2 (Say It! Hybrid Instant Speech + Gentle AI Coach) state
  const [isListeningMic, setIsListeningMic] = useState(false);
  const [isAnalyzingVoice, setIsAnalyzingVoice] = useState(false);
  const [micBars, setMicBars] = useState<number[]>([0.2, 0.35, 0.25, 0.4, 0.3, 0.2]);
  const [liveTranscript, setLiveTranscript] = useState<string>('');
  const [pronunciationResult, setPronunciationResult] =
    useState<KidsPronunciationEvaluation | null>(null);
  const [micNote, setMicNote] = useState<string | null>(null);
  const [sayItBounceNonce, setSayItBounceNonce] = useState(0);

  const micStreamRef = useRef<MediaStream | null>(null);
  const micAudioCtxRef = useRef<AudioContext | null>(null);
  const micRafRef = useRef<number | null>(null);
  const micTimerRef = useRef<number | null>(null);
  const speechRecRef = useRef<BrowserSpeechRecognitionInstance | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const recordedChunksRef = useRef<Blob[]>([]);
  const voicedFramesRef = useRef<number>(0);
  const bestLocalEvalRef = useRef<KidsPronunciationEvaluation | null>(null);
  const captureResolvedRef = useRef<boolean>(false);
  const mountedRef = useRef<boolean>(true);

  // Step 3 (Drag / Tap Play & Sticker Unlock) state
  const basketRef = useRef<HTMLDivElement | null>(null);
  const [draggingOverBasket, setDraggingOverBasket] = useState(false);
  const [playWrongId, setPlayWrongId] = useState<string | null>(null);
  const [playHint, setPlayHint] = useState<string | null>(null);
  const [stickerUnlocked, setStickerUnlocked] = useState(false);
  const [starsJustAwarded, setStarsJustAwarded] = useState(0);
  const [completedInSession, setCompletedInSession] = useState(0);

  // Favorite & settings state
  const [isFavorite, setIsFavorite] = useState(false);
  const [showTransliteration, setShowTransliteration] = useState(true);
  const [preferSlowAudio, setPreferSlowAudio] = useState(false);

  const currentWord = wordsQueue[wordIndex] || wordsQueue[0];
  const world = currentWord ? getWorldConfig(currentWord.worldId) : null;
  const localizedMeaning = currentWord
    ? getLocalizedWordMeaning(currentWord, language)
    : '';

  const saidItSuccess = pronunciationResult?.matchTier === 'great';

  const cleanupMicResources = useCallback(() => {
    if (micRafRef.current !== null) {
      window.cancelAnimationFrame(micRafRef.current);
      micRafRef.current = null;
    }
    if (micTimerRef.current !== null) {
      window.clearTimeout(micTimerRef.current);
      micTimerRef.current = null;
    }
    if (speechRecRef.current) {
      try {
        speechRecRef.current.onresult = null;
        speechRecRef.current.onerror = null;
        speechRecRef.current.onend = null;
        speechRecRef.current.abort?.();
        speechRecRef.current.stop();
      } catch {
        // Ignore teardown error
      }
      speechRecRef.current = null;
    }
    if (mediaRecorderRef.current) {
      try {
        mediaRecorderRef.current.ondataavailable = null;
        mediaRecorderRef.current.onstop = null;
        if (mediaRecorderRef.current.state !== 'inactive') {
          mediaRecorderRef.current.stop();
        }
      } catch {
        // Ignore teardown error
      }
      mediaRecorderRef.current = null;
    }
    if (micStreamRef.current) {
      micStreamRef.current.getTracks().forEach((t) => t.stop());
      micStreamRef.current = null;
    }
    if (micAudioCtxRef.current) {
      void micAudioCtxRef.current.close().catch(() => {});
      micAudioCtxRef.current = null;
    }
    recordedChunksRef.current = [];
    setIsListeningMic(false);
    setMicBars([0.2, 0.35, 0.25, 0.4, 0.3, 0.2]);
  }, []);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      cleanupMicResources();
    };
  }, [cleanupMicResources]);

  // Reset per-word state & silently pre-cache word audio (no autoplay)
  useEffect(() => {
    if (!currentWord) return;
    captureResolvedRef.current = true;
    cleanupMicResources();
    const updated = recordWordViewed(
      childId,
      currentWord.id,
      currentWord.worldId,
      childAge
    );
    setIsFavorite(Boolean(updated.wordsById[currentWord.id]?.favorite));
    setShowTransliteration(updated.settings.showTransliteration);
    setPreferSlowAudio(updated.settings.preferSlowAudio);
    setStep(1);
    setAudioNotice(null);
    setShowPhraseDrawer(false);
    setIsAnalyzingVoice(false);
    setLiveTranscript('');
    setPronunciationResult(null);
    setMicNote(null);
    setDraggingOverBasket(false);
    setPlayWrongId(null);
    setPlayHint(null);
    setStickerUnlocked(false);
    setStarsJustAwarded(0);

    // Silent pre-cache so tapping Listen/Slow on iOS Safari plays immediately
    void fetchOrGetCachedQaidaSyllable({
      arabicText: currentWord.arabic,
      label: currentWord.meanings.en,
    });
  }, [childId, childAge, currentWord, cleanupMicResources]);

  const playArabicAudio = useCallback(
    async (
      arabicText: string,
      trackSuffix: string,
      speed: 'normal' | 'slow' = preferSlowAudio ? 'slow' : 'normal'
    ) => {
      if (!currentWord) return;
      if (isAudioMuted) {
        setAudioNotice('Sound is muted in Kids Mode. Unmute to hear Arabic audio.');
        return;
      }
      setAudioNotice(null);
      setIsAudioPlaying(true);

      const rate = speed === 'slow' ? 0.72 : 1.0;
      const res = await playStudioArabicPhraseWithoutRobotTts({
        trackId: `arabic-adv-${currentWord.id}-${trackSuffix}-${speed}`,
        arabicText,
        rate,
        label: currentWord.meanings.en,
        onStatus: (msg) => setAudioNotice(msg),
      });

      window.setTimeout(() => setIsAudioPlaying(false), speed === 'slow' ? 1400 : 1000);

      if (!res.ok) {
        setAudioNotice(
          res.error ||
            'Audio needs a quick online connection once to cache offline for this word.'
        );
      }
    },
    [currentWord, isAudioMuted, preferSlowAudio]
  );

  const applyPronunciationResult = useCallback(
    (evaluation: KidsPronunciationEvaluation) => {
      setPronunciationResult(evaluation);
      setIsAnalyzingVoice(false);
      if (evaluation.matchTier === 'great') {
        void triggerSuccessHaptic();
        if (!isAudioMuted) playGentleCelebrationChime('star');
        setSayItBounceNonce((n) => n + 1);
        setMicNote(null);
      } else if (evaluation.matchTier === 'almost') {
        void triggerLightHaptic();
        setSayItBounceNonce((n) => n + 1);
        setMicNote(null);
      } else {
        void triggerLightHaptic();
        setMicNote(null);
      }
    },
    [isAudioMuted]
  );

  const finalizeMicCaptureWithCoach = useCallback(async () => {
    if (captureResolvedRef.current || !currentWord) return;
    captureResolvedRef.current = true;

    const wordSnapshot = currentWord;
    const voicedFrames = voicedFramesRef.current;
    const bestLocal = bestLocalEvalRef.current;
    const recorder = mediaRecorderRef.current;

    // Stop speech rec & waveform immediately
    if (micRafRef.current !== null) {
      window.cancelAnimationFrame(micRafRef.current);
      micRafRef.current = null;
    }
    if (micTimerRef.current !== null) {
      window.clearTimeout(micTimerRef.current);
      micTimerRef.current = null;
    }
    if (speechRecRef.current) {
      try {
        speechRecRef.current.onresult = null;
        speechRecRef.current.onerror = null;
        speechRecRef.current.onend = null;
        speechRecRef.current.stop();
      } catch {
        // Ignore
      }
      speechRecRef.current = null;
    }

    // Collect audio blob from MediaRecorder if active
    const collectedBlob: Blob | null = await new Promise((resolve) => {
      if (!recorder || recorder.state === 'inactive') {
        const chunks = recordedChunksRef.current;
        if (chunks.length > 0) {
          resolve(new Blob(chunks, { type: recorder?.mimeType || 'audio/webm' }));
        } else {
          resolve(null);
        }
        return;
      }
      const mime = recorder.mimeType || 'audio/webm';
      recorder.onstop = () => {
        const chunks = recordedChunksRef.current;
        resolve(chunks.length > 0 ? new Blob(chunks, { type: mime }) : null);
      };
      try {
        recorder.stop();
      } catch {
        resolve(null);
      }
    });

    // Release hardware mic stream cleanly right away
    cleanupMicResources();
    if (!mountedRef.current) return;

    // Fast path: if on-device Arabic speech already confirmed a great match
    if (bestLocal && bestLocal.matchTier === 'great') {
      applyPronunciationResult(bestLocal);
      return;
    }

    // Check if the child spoke clearly enough to ask the gentle AI Pronunciation Coach
    if (voicedFrames < 3 && !bestLocal?.heardArabic) {
      setMicNote('Mizo didn’t hear your voice yet — speak a little closer to the mic, or tap "I Said It Out Loud!".');
      return;
    }

    if (collectedBlob && collectedBlob.size >= 400) {
      setIsAnalyzingVoice(true);
      setMicNote('Mizo is listening closely to your Arabic...');

      const coachRes = await evaluateKidsArabicWordAudio({
        audioBlob: collectedBlob,
        targetArabic: wordSnapshot.arabic,
        targetPlain: wordSnapshot.arabicPlain,
        transliteration: wordSnapshot.transliteration,
        meaning: wordSnapshot.meanings.en,
        uiLanguage: language,
        childAge,
      });

      if (!mountedRef.current) return;

      if (coachRes.ok) {
        applyPronunciationResult(coachRes.result);
        return;
      }

      // Honest fallback when offline/server unreachable (never fakes an AI verdict)
      setIsAnalyzingVoice(false);
      if (bestLocal) {
        applyPronunciationResult(bestLocal);
      } else {
        setMicNote(coachRes.error);
      }
      return;
    }

    // If MediaRecorder wasn't available, fall back to on-device transcript if any
    if (bestLocal) {
      applyPronunciationResult(bestLocal);
    } else {
      setMicNote('Speak clearly near the mic, or tap "I Said It Out Loud!" below.');
    }
  }, [applyPronunciationResult, childAge, cleanupMicResources, currentWord, language]);

  // Step 2: Hybrid Voice Practice (Live Wave + Instant ar-SA Speech + Gentle AI Coach)
  const handleStartMicPractice = async () => {
    if (!currentWord) return;
    if (isListeningMic) {
      void finalizeMicCaptureWithCoach();
      return;
    }

    void triggerLightHaptic();
    setMicNote(null);
    setLiveTranscript('');
    setPronunciationResult(null);
    setIsAnalyzingVoice(false);
    voicedFramesRef.current = 0;
    bestLocalEvalRef.current = null;
    recordedChunksRef.current = [];
    captureResolvedRef.current = false;

    if (
      typeof navigator === 'undefined' ||
      !navigator.mediaDevices ||
      typeof navigator.mediaDevices.getUserMedia !== 'function'
    ) {
      setMicNote('Microphone is not supported on this browser — say it out loud and tap below!');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      micStreamRef.current = stream;
      setIsListeningMic(true);
      setMicNote(`Listening... Say “${currentWord.transliteration}” clearly!`);

      // 1. Start MediaRecorder for gentle AI coaching fallback/deep check
      if (typeof MediaRecorder !== 'undefined') {
        try {
          const preferredMime = pickSupportedRecorderMime();
          const recorder = preferredMime
            ? new MediaRecorder(stream, { mimeType: preferredMime })
            : new MediaRecorder(stream);
          recorder.ondataavailable = (ev) => {
            if (ev.data && ev.data.size > 0) {
              recordedChunksRef.current.push(ev.data);
            }
          };
          recorder.start(250);
          mediaRecorderRef.current = recorder;
        } catch {
          // Proceed even if MediaRecorder isn't supported on this WebView
        }
      }

      // 2. Start parallel on-device Arabic speech recognition (instant 0ms celebration path)
      const SpeechCtor = getBrowserSpeechRecognitionCtor();
      if (SpeechCtor) {
        try {
          const recognition = new SpeechCtor();
          recognition.lang = 'ar-SA';
          recognition.continuous = false;
          recognition.interimResults = true;
          recognition.maxAlternatives = 3;

          recognition.onresult = (event) => {
            if (captureResolvedRef.current) return;
            let combined = '';
            let bestEval: KidsPronunciationEvaluation | null = bestLocalEvalRef.current;

            for (let i = 0; i < event.results.length; i++) {
              const res = event.results[i];
              const transcript = res?.[0]?.transcript?.trim() || '';
              if (!transcript) continue;
              combined = transcript;
              const scored = scoreSingleArabicWordTranscript({
                targetArabic: currentWord.arabic,
                targetPlain: currentWord.arabicPlain,
                spokenTranscript: transcript,
                transliteration: currentWord.transliteration,
              });
              if (!bestEval || scored.score > bestEval.score) {
                bestEval = scored;
              }
            }

            if (combined) {
              setLiveTranscript(combined);
            }
            if (bestEval) {
              bestLocalEvalRef.current = bestEval;
              // Instant zero-latency win when on-device Arabic speech clearly matches!
              if (bestEval.matchTier === 'great') {
                captureResolvedRef.current = true;
                cleanupMicResources();
                applyPronunciationResult(bestEval);
              }
            }
          };

          recognition.onerror = () => {
            // Silently let MediaRecorder + AI Coach handle the evaluation
          };

          recognition.start();
          speechRecRef.current = recognition;
        } catch {
          // On-device recognition unavailable; MediaRecorder + AI Coach will handle cleanly
        }
      }

      // 3. Start Web Audio live 6-bar waveform visualizer
      const Ctor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (Ctor) {
        const audioCtx = new Ctor();
        micAudioCtxRef.current = audioCtx;
        const source = audioCtx.createMediaStreamSource(stream);
        const analyser = audioCtx.createAnalyser();
        analyser.fftSize = 256;
        source.connect(analyser);
        const data = new Uint8Array(analyser.frequencyBinCount);

        const sample = () => {
          if (!micStreamRef.current || captureResolvedRef.current) return;
          analyser.getByteTimeDomainData(data);
          let sumSq = 0;
          for (let i = 0; i < data.length; i++) {
            const v = (data[i] - 128) / 128;
            sumSq += v * v;
          }
          const rms = Math.sqrt(sumSq / data.length);
          const level = Math.min(1, rms * 5.2);

          setMicBars([
            Math.max(0.18, level * 0.65),
            Math.max(0.24, level * 0.95),
            Math.max(0.2, level * 1.15),
            Math.max(0.24, level * 1.0),
            Math.max(0.2, level * 0.85),
            Math.max(0.18, level * 0.6),
          ]);

          if (rms > 0.028) {
            voicedFramesRef.current += 1;
          }

          micRafRef.current = window.requestAnimationFrame(sample);
        };

        micRafRef.current = window.requestAnimationFrame(sample);
      }

      // Auto-complete short speaking window after 4.2s
      micTimerRef.current = window.setTimeout(() => {
        void finalizeMicCaptureWithCoach();
      }, 4200);
    } catch {
      cleanupMicResources();
      setMicNote('Mic access wasn’t enabled — no problem! Say the word out loud and tap below.');
    }
  };

  const handleSelfCheckSayIt = () => {
    captureResolvedRef.current = true;
    cleanupMicResources();
    applyPronunciationResult({
      source: 'self_check',
      matchTier: 'great',
      score: 100,
      heardArabic: currentWord?.arabic || '',
      kidPraise: 'Mashallah! Beautiful Voice!',
      gentleTip: `You practiced saying ${currentWord?.transliteration} out loud!`,
    });
  };

  // Step 3 options (3 big 3D pedestal cards to drag OR tap)
  const playOptions = useMemo(() => {
    if (!currentWord) return [];
    const distractors = pickDistractors(currentWord, 2);
    const list = [currentWord, ...distractors];
    const shift = wordIndex % 3;
    return [...list.slice(shift), ...list.slice(0, shift)];
  }, [currentWord, wordIndex]);

  if (!currentWord || !world) {
    return null;
  }

  const handleToggleFavorite = () => {
    void triggerLightHaptic();
    const next = toggleFavoriteWord(childId, currentWord.id, childAge);
    setIsFavorite(Boolean(next.wordsById[currentWord.id]?.favorite));
  };

  const handleSubmitMatch = (picked: ArabicAdventureWord) => {
    if (stickerUnlocked) return;
    const isCorrect = picked.id === currentWord.id;

    if (isCorrect) {
      recordWordPlayCompleted(childId, currentWord.id, childAge);
      const outcome = recordWordRecallResult({
        childId,
        wordId: currentWord.id,
        passed: true,
        childAge,
      });

      void triggerSuccessHaptic();
      playStickerUnlockFanfare(isAudioMuted);
      setStickerUnlocked(true);
      setPlayWrongId(null);
      setStarsJustAwarded(outcome.awardableStars);
      setCompletedInSession((c) => c + 1);
      setPlayHint(
        outcome.awardableStars > 0
          ? `3D Sticker Unlocked! +${outcome.awardableStars} Stars earned!`
          : `Awesome! Scheduled for review in ${outcome.intervalDays} day${outcome.intervalDays === 1 ? '' : 's'}.`
      );
      onWordMasteredReward({
        word: currentWord,
        starsEarned: outcome.awardableStars,
        newlyMastered: outcome.newlyMastered,
        dailyGoalJustCompleted: outcome.dailyGoalJustCompleted,
      });
    } else {
      void triggerLightHaptic();
      recordWordRecallResult({
        childId,
        wordId: currentWord.id,
        passed: false,
        childAge,
      });
      setPlayWrongId(picked.id);
      setPlayHint('Nice try! Listen again and match the right 3D object.');
      void playArabicAudio(currentWord.arabic, 'word', 'slow');
    }
  };

  const isPointInBasket = (point: { x: number; y: number }): boolean => {
    if (!basketRef.current) return false;
    const rect = basketRef.current.getBoundingClientRect();
    const pad = 22;
    return (
      point.x >= rect.left - pad &&
      point.x <= rect.right + pad &&
      point.y >= rect.top - pad &&
      point.y <= rect.bottom + pad
    );
  };

  const handleCardDrag = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    setDraggingOverBasket(isPointInBasket(info.point));
  };

  const handleCardDragEnd = (
    option: ArabicAdventureWord,
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    setDraggingOverBasket(false);
    if (isPointInBasket(info.point)) {
      handleSubmitMatch(option);
    }
  };

  const handleNextWord = () => {
    void triggerLightHaptic();
    if (wordIndex + 1 < wordsQueue.length) {
      setWordIndex((idx) => idx + 1);
    } else {
      onSessionComplete(completedInSession);
    }
  };

  const savedRecord = loadArabicAdventureState(childId, childAge).wordsById[
    currentWord.id
  ];

  return (
    <div className="min-h-full pb-24 px-4 pt-3 max-w-2xl mx-auto space-y-4">
      {/* Compact Top Lesson Bar */}
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => {
            captureResolvedRef.current = true;
            cleanupMicResources();
            onExit();
          }}
          aria-label="Back to Adventure Path"
          className="min-h-[44px] px-3.5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-primary)] text-xs font-semibold inline-flex items-center gap-1.5 active:scale-95 transition whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Path</span>
        </button>

        <div className="text-center min-w-0">
          <p className="text-xs font-bold text-[#14532D] dark:text-amber-300 truncate">
            {sessionTitle}
          </p>
          <p className="text-xs font-medium text-[var(--text-secondary)] tabular-nums">
            Word {wordIndex + 1} of {wordsQueue.length}
          </p>
        </div>

        <button
          type="button"
          onClick={handleToggleFavorite}
          aria-label={isFavorite ? 'Remove from favorites' : 'Save to favorites'}
          className={`min-h-[44px] min-w-[44px] rounded-2xl border flex items-center justify-center transition active:scale-95 shrink-0 ${
            isFavorite
              ? 'bg-rose-50 dark:bg-rose-950/50 border-rose-300 dark:border-rose-700 text-rose-600 dark:text-rose-300'
              : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-secondary)]'
          }`}
        >
          <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
        </button>
      </div>

      {/* Clean Progress Bar */}
      <div className="h-2 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#14532D] via-[#22C55E] to-[#F59E0B] transition-all duration-300"
          style={{
            width: `${Math.round(
              ((wordIndex + (stickerUnlocked ? 1 : step / 3.4)) /
                Math.max(1, wordsQueue.length)) *
                100
            )}%`,
          }}
        />
      </div>

      {/* 3-Step Voice-First Segmented Stepper */}
      <div
        role="tablist"
        aria-label="3-Step Arabic Lesson"
        className="grid grid-cols-3 gap-1.5 bg-[var(--bg-surface)] p-1.5 rounded-2xl border border-[var(--border-subtle)]"
      >
        {MICRO_STEPS.map((item) => {
          const isCurrent = step === item.step;
          const isDone =
            step > item.step ||
            (item.step === 2 && saidItSuccess) ||
            (item.step === 3 && stickerUnlocked);
          return (
            <button
              key={item.step}
              type="button"
              role="tab"
              aria-selected={isCurrent}
              onClick={() => {
                captureResolvedRef.current = true;
                cleanupMicResources();
                void triggerLightHaptic();
                setStep(item.step);
              }}
              className={`min-h-[44px] rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition whitespace-nowrap ${
                isCurrent
                  ? 'bg-[#14532D] text-amber-200 shadow-xs'
                  : isDone
                  ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-200'
                  : 'text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)]'
              }`}
            >
              <span className="tabular-nums">{isDone && !isCurrent ? '✓' : item.step}.</span>
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* ==================== STEP 1: TAP & HEAR ==================== */}
      {step === 1 && (
        <div className="space-y-4">
          <ThreeDObjectCard
            word={currentWord}
            localizedMeaning={localizedMeaning}
            isAudioMuted={isAudioMuted}
            isPlayingAudio={isAudioPlaying}
            promptLabel={`Tap the ${localizedMeaning.toLowerCase()} to bounce & hear Arabic`}
            onTapObject={() => void playArabicAudio(currentWord.arabic, 'word')}
          />

          {/* Crisp Arabic Word + Audio Controls */}
          <div className="rounded-[26px] bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-5 text-center space-y-3.5 shadow-xs">
            <p
              dir="rtl"
              lang="ar"
              className="font-arabic text-5xl sm:text-6xl font-bold text-[#14532D] dark:text-amber-200 leading-[1.45] py-1"
            >
              {currentWord.arabic}
            </p>

            <div className="space-y-0.5">
              <p className="text-xl font-bold text-[var(--text-primary)]">
                {localizedMeaning}
              </p>
              {showTransliteration && (
                <p className="text-sm font-semibold text-amber-700 dark:text-amber-300">
                  {currentWord.transliteration}
                </p>
              )}
            </div>

            {/* Subtle Playing Wave */}
            <div className="h-5 flex items-center justify-center gap-1.5" aria-hidden="true">
              {[0.45, 0.95, 0.75, 1, 0.65, 0.45].map((h, idx) => (
                <motion.span
                  key={idx}
                  animate={
                    isAudioPlaying && !prefersReducedMotion
                      ? { scaleY: [0.3, h, 0.35] }
                      : { scaleY: 0.3 }
                  }
                  transition={{
                    duration: 0.48,
                    repeat: isAudioPlaying ? Infinity : 0,
                    delay: idx * 0.07,
                  }}
                  className="w-1.5 h-5 rounded-full bg-gradient-to-t from-[#14532D] to-[#22C55E] origin-center"
                />
              ))}
            </div>

            {/* Primary Audio Buttons */}
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => void playArabicAudio(currentWord.arabic, 'word', 'normal')}
                className="min-h-[50px] rounded-2xl bg-[#14532D] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-sm active:scale-95 transition whitespace-nowrap"
              >
                {isAudioMuted ? (
                  <VolumeX className="w-4 h-4 text-amber-300" />
                ) : (
                  <Volume2 className="w-4 h-4 text-amber-300" />
                )}
                <span>Listen</span>
              </button>

              <button
                type="button"
                onClick={() => void playArabicAudio(currentWord.arabic, 'word', 'slow')}
                className="min-h-[50px] rounded-2xl bg-amber-100 dark:bg-amber-900/40 text-amber-950 dark:text-amber-200 border border-amber-300 dark:border-amber-700/60 font-bold text-sm flex items-center justify-center gap-2 active:scale-95 transition whitespace-nowrap"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Slow</span>
              </button>
            </div>

            {audioNotice && (
              <p className="text-xs font-medium text-amber-800 dark:text-amber-200 bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800/60 rounded-xl px-3 py-2">
                {audioNotice}
              </p>
            )}

            {/* Calm Expandable Phrase & Letter Tracing */}
            <div className="pt-1 border-t border-[var(--border-subtle)]">
              <button
                type="button"
                onClick={() => setShowPhraseDrawer((v) => !v)}
                className="w-full min-h-[42px] flex items-center justify-between text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] px-1"
              >
                <span>Example phrase & letter tracing</span>
                {showPhraseDrawer ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </button>

              {showPhraseDrawer && (
                <div className="mt-2.5 text-left space-y-3 pb-1">
                  <div className="rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-3.5 space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-emerald-800 dark:text-emerald-200">
                        Simple Arabic Phrase
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          void playArabicAudio(currentWord.exampleArabic, 'example', 'slow')
                        }
                        className="min-h-[36px] px-3 rounded-xl bg-[var(--bg-surface)] text-[#14532D] dark:text-amber-200 border border-[var(--border-subtle)] text-xs font-semibold inline-flex items-center gap-1.5"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        <span>Hear</span>
                      </button>
                    </div>
                    <p
                      dir="rtl"
                      lang="ar"
                      className="font-arabic text-2xl font-bold text-[#14532D] dark:text-emerald-100 leading-[1.6] text-right"
                    >
                      {currentWord.exampleArabic}
                    </p>
                    <p className="text-xs font-medium text-[var(--text-primary)]">
                      “{currentWord.exampleMeaning}”
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenLetterTracing(currentWord.startingLetterIdx, currentWord)}
                    className="w-full min-h-[44px] rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--text-primary)] text-xs font-bold flex items-center justify-center gap-2 active:scale-[0.98] transition"
                  >
                    <PenTool className="w-4 h-4 text-[#14532D] dark:text-amber-300" />
                    <span>Trace Starting Arabic Letter</span>
                  </button>
                </div>
              )}
            </div>

            {savedRecord?.mastered && (
              <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-300 inline-flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Sticker already in your Album</span>
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              void triggerLightHaptic();
              setStep(2);
              void playArabicAudio(currentWord.arabic, 'word');
            }}
            className="w-full min-h-[54px] rounded-2xl bg-gradient-to-r from-[#14532D] to-[#1D6B3C] text-white font-bold text-sm shadow-md flex items-center justify-center gap-2 active:scale-[0.98] transition"
          >
            <span>Next: Say It Out Loud</span>
            <ArrowRight className="w-4 h-4 text-amber-300" />
          </button>
        </div>
      )}

      {/* ==================== STEP 2: SAY IT! (HYBRID SPEECH + GENTLE AI COACHING) ==================== */}
      {step === 2 && (
        <div className="space-y-4">
          <div className="rounded-[28px] bg-[var(--bg-surface)] border border-[#E6DBC3] dark:border-emerald-700/55 p-5 sm:p-6 text-center space-y-5 shadow-[0_12px_30px_rgba(14,52,32,0.08)]">
            {/* Mascot + Mini Pedestal 3D Toy Pair */}
            <div className="flex items-end justify-center gap-5">
              <div className="flex flex-col items-center gap-1">
                <div className="w-16 h-16 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 flex items-center justify-center overflow-hidden shadow-xs">
                  <CharacterAvatar character="Mizo" size="md" />
                </div>
                <span className="text-xs font-semibold text-[#3C5B49] dark:text-emerald-200/80">
                  Mizo Coach
                </span>
              </div>

              <button
                type="button"
                onClick={() => {
                  playTactileObjectSound(currentWord.objectKind, isAudioMuted);
                  setSayItBounceNonce((n) => n + 1);
                  void playArabicAudio(currentWord.arabic, 'word', 'normal');
                }}
                aria-label={`Tap ${localizedMeaning} to hear Arabic again`}
                className="focus:outline-none active:scale-95 transition"
              >
                <MiniPedestalObject
                  word={currentWord}
                  size="sm"
                  state={saidItSuccess ? 'correct' : 'idle'}
                  bounceNonce={sayItBounceNonce}
                  isSpeaking={isAudioPlaying}
                  showSparkles={saidItSuccess}
                />
              </button>
            </div>

            <div className="space-y-1">
              <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                Mizo listens & helps your Arabic shine
              </p>
              <p
                dir="rtl"
                lang="ar"
                className="font-arabic text-5xl font-bold text-[#14532D] dark:text-amber-200 leading-[1.45]"
              >
                {currentWord.arabic}
              </p>
              {showTransliteration && (
                <p className="text-base font-bold text-amber-700 dark:text-amber-300">
                  Say “{currentWord.transliteration}”
                </p>
              )}
            </div>

            {/* Live Sound Wave Visualizer */}
            <div className="h-12 flex items-center justify-center gap-2" aria-hidden="true">
              {micBars.map((bar, idx) => (
                <motion.span
                  key={idx}
                  animate={
                    isAnalyzingVoice && !prefersReducedMotion
                      ? { scaleY: [0.3, 0.78, 0.3] }
                      : { scaleY: isListeningMic ? Math.max(0.25, bar) : 0.22 }
                  }
                  transition={
                    isAnalyzingVoice
                      ? { duration: 0.7, repeat: Infinity, delay: idx * 0.08 }
                      : { duration: 0.1 }
                  }
                  className={`w-2 h-10 rounded-full origin-center ${
                    saidItSuccess
                      ? 'bg-gradient-to-t from-amber-500 to-amber-300'
                      : isAnalyzingVoice
                      ? 'bg-gradient-to-t from-amber-500 to-emerald-400'
                      : isListeningMic
                      ? 'bg-gradient-to-t from-[#14532D] to-[#22C55E]'
                      : 'bg-[var(--border-subtle)]'
                  }`}
                />
              ))}
            </div>

            {/* Live Heard Arabic Preview while speaking */}
            {isListeningMic && liveTranscript && (
              <p
                dir="rtl"
                lang="ar"
                className="font-arabic text-xl font-bold text-[#14532D] dark:text-amber-200"
              >
                {liveTranscript}
              </p>
            )}

            {/* Calm Analyzing Voice State */}
            {isAnalyzingVoice && (
              <div className="rounded-2xl bg-[#FAF8F2] dark:bg-emerald-950/60 border border-[#E6DBC3] dark:border-emerald-700/60 px-4 py-3 text-xs font-semibold text-[#14532D] dark:text-amber-200">
                Mizo is listening closely to your Arabic...
              </div>
            )}

            {/* 3-Tier Dual-Coded Pronunciation Feedback Card */}
            {!isAnalyzingVoice && pronunciationResult && (
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className={`rounded-2xl border-2 p-4 space-y-2 text-center ${
                  pronunciationResult.matchTier === 'great'
                    ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-400 dark:border-emerald-600'
                    : pronunciationResult.matchTier === 'almost'
                    ? 'bg-amber-50 dark:bg-amber-950/50 border-amber-400 dark:border-amber-600'
                    : 'bg-[#FAF8F2] dark:bg-[#112A1F] border-[#E6DBC3] dark:border-emerald-700/60'
                }`}
              >
                <div className="flex items-center justify-center gap-2 font-bold text-sm">
                  {pronunciationResult.matchTier === 'great' ? (
                    <>
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-300 shrink-0" />
                      <span className="text-[#14532D] dark:text-amber-200">
                        {pronunciationResult.kidPraise}
                      </span>
                    </>
                  ) : pronunciationResult.matchTier === 'almost' ? (
                    <>
                      <Sparkles className="w-5 h-5 text-amber-500 shrink-0" />
                      <span className="text-amber-900 dark:text-amber-200">
                        {pronunciationResult.kidPraise}
                      </span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-5 h-5 text-[#14532D] dark:text-amber-300 shrink-0" />
                      <span className="text-[var(--text-primary)]">
                        {pronunciationResult.kidPraise}
                      </span>
                    </>
                  )}
                </div>

                {pronunciationResult.heardArabic &&
                  pronunciationResult.source !== 'self_check' && (
                    <p className="text-xs font-semibold text-[var(--text-secondary)]">
                      Heard:{' '}
                      <span
                        dir="rtl"
                        lang="ar"
                        className="font-arabic text-base font-bold text-[#14532D] dark:text-amber-200 mx-1"
                      >
                        {pronunciationResult.heardArabic}
                      </span>
                    </p>
                  )}

                {pronunciationResult.gentleTip && (
                  <p className="text-xs font-medium text-[var(--text-primary)] leading-relaxed">
                    {pronunciationResult.gentleTip}
                  </p>
                )}

                {pronunciationResult.matchTier !== 'great' && (
                  <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => void playArabicAudio(currentWord.arabic, 'word', 'slow')}
                      className="min-h-[42px] px-3.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs font-semibold text-[var(--text-primary)] inline-flex items-center gap-1.5"
                    >
                      <Volume2 className="w-4 h-4 text-[#14532D] dark:text-amber-300" />
                      <span>Hear Slow</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleStartMicPractice()}
                      className="min-h-[42px] px-3.5 rounded-xl bg-[#14532D] text-white text-xs font-bold inline-flex items-center gap-1.5"
                    >
                      <Mic className="w-4 h-4 text-amber-300" />
                      <span>Try Once More</span>
                    </button>
                  </div>
                )}
              </motion.div>
            )}

            {/* Big Round Tactile Mic Button */}
            {!saidItSuccess && !isAnalyzingVoice && (
              <div className="space-y-3">
                <button
                  type="button"
                  onClick={() => void handleStartMicPractice()}
                  className={`mx-auto w-24 h-24 rounded-full flex flex-col items-center justify-center gap-1 font-bold text-xs shadow-lg transition active:scale-95 ${
                    isListeningMic
                      ? 'bg-rose-600 text-white ring-8 ring-rose-500/25'
                      : 'bg-gradient-to-b from-[#1A6B3C] to-[#14532D] text-white ring-8 ring-emerald-500/15'
                  }`}
                >
                  {isListeningMic ? (
                    <>
                      <MicOff className="w-7 h-7" />
                      <span>Stop & Check</span>
                    </>
                  ) : (
                    <>
                      <Mic className="w-7 h-7 text-amber-300" />
                      <span>Tap Mic</span>
                    </>
                  )}
                </button>

                <div className="flex flex-wrap items-center justify-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => void playArabicAudio(currentWord.arabic, 'word', 'slow')}
                    className="min-h-[44px] px-3.5 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-xs font-semibold text-[var(--text-primary)] inline-flex items-center gap-1.5"
                  >
                    <Volume2 className="w-4 h-4 text-[#14532D] dark:text-amber-300" />
                    <span>Hear Again</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleSelfCheckSayIt}
                    className="min-h-[44px] px-3.5 rounded-xl bg-amber-100 dark:bg-amber-900/40 border border-amber-300 dark:border-amber-700/60 text-xs font-bold text-amber-950 dark:text-amber-200"
                  >
                    I Said It Out Loud!
                  </button>
                </div>
              </div>
            )}

            {micNote && !isAnalyzingVoice && (
              <p className="text-xs font-medium text-[var(--text-secondary)]">
                {micNote}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              captureResolvedRef.current = true;
              cleanupMicResources();
              void triggerLightHaptic();
              setStep(3);
              void playArabicAudio(currentWord.arabic, 'word');
            }}
            className="w-full min-h-[54px] rounded-2xl bg-gradient-to-r from-[#14532D] to-[#1D6B3C] text-white font-bold text-sm shadow-md flex items-center justify-center gap-2 active:scale-[0.98] transition"
          >
            <span>Next: Play & Unlock Sticker</span>
            <ArrowRight className="w-4 h-4 text-amber-300" />
          </button>
        </div>
      )}

      {/* ==================== STEP 3: DRAG OR TAP TO MATCH & UNLOCK 3D STICKER ==================== */}
      {step === 3 && (
        <div className="space-y-4">
          {!stickerUnlocked ? (
            <div className="rounded-[28px] bg-[var(--bg-surface)] border border-[#E6DBC3] dark:border-emerald-700/55 p-5 space-y-5 shadow-[0_12px_30px_rgba(14,52,32,0.08)] text-center">
              <div className="space-y-1">
                <h2 className="text-base font-bold text-[var(--text-primary)]">
                  Drag or Tap the matching 3D object!
                </h2>
                <p className="text-xs text-[var(--text-secondary)]">
                  Drop the right object into the golden Arabic basket below — or just tap it.
                </p>
              </div>

              {/* Golden Target Basket Drop Zone */}
              <div
                ref={basketRef}
                className={`rounded-[24px] p-5 transition border-2 border-dashed space-y-2.5 ${
                  draggingOverBasket
                    ? 'bg-emerald-900 border-amber-300 scale-[1.02] shadow-lg'
                    : 'bg-gradient-to-b from-[#0C3522] to-[#14532D] border-[#DFB958]/70'
                }`}
              >
                <p
                  dir="rtl"
                  lang="ar"
                  className="font-arabic text-5xl font-bold text-amber-200 leading-[1.45]"
                >
                  {currentWord.arabic}
                </p>
                <button
                  type="button"
                  onClick={() => void playArabicAudio(currentWord.arabic, 'word')}
                  className="min-h-[44px] px-4 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-semibold inline-flex items-center gap-1.5 transition"
                >
                  <Volume2 className="w-4 h-4 text-amber-300" />
                  <span>Hear Word</span>
                </button>
              </div>

              {/* 3 Draggable + Tappable 3D Mini-Pedestal Cards */}
              <div className="grid grid-cols-3 gap-2.5 pt-1" data-no-swipe="true">
                {playOptions.map((option) => {
                  const isWrong = playWrongId === option.id;
                  return (
                    <motion.div
                      key={option.id}
                      drag={!prefersReducedMotion}
                      dragSnapToOrigin
                      dragElastic={0.18}
                      whileDrag={{ scale: 1.08, zIndex: 30 }}
                      onDrag={handleCardDrag}
                      onDragEnd={(e, info) => handleCardDragEnd(option, e, info)}
                      className="touch-none"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          playTactileObjectSound(option.objectKind, isAudioMuted);
                          handleSubmitMatch(option);
                        }}
                        aria-label={option.meanings.en}
                        className={`w-full min-h-[122px] rounded-2xl px-1.5 py-2.5 border-2 transition flex flex-col items-center justify-end gap-1.5 active:scale-95 ${
                          isWrong
                            ? 'border-amber-400 bg-amber-50/70 dark:bg-amber-950/40'
                            : 'border-[#E6DBC3] dark:border-emerald-700/60 bg-gradient-to-b from-[#FAF8F2] to-[#F3EAD6] dark:from-[#0E2B1E] dark:to-[#0A2016] hover:border-emerald-500 shadow-xs'
                        }`}
                      >
                        <MiniPedestalObject
                          word={option}
                          size="xs"
                          state={isWrong ? 'wrong' : 'idle'}
                        />
                        <span className="text-xs font-bold text-[var(--text-primary)] truncate w-full text-center">
                          {getLocalizedWordMeaning(option, language)}
                        </span>
                      </button>
                    </motion.div>
                  );
                })}
              </div>

              {playHint && (
                <p className="text-xs font-semibold text-amber-800 dark:text-amber-200 bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-700/60 rounded-xl px-3 py-2">
                  {playHint}
                </p>
              )}
            </div>
          ) : (
            /* 3D STICKER UNLOCKED CELEBRATION CARD ON SCULPTED PEDESTAL */
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35 }}
              className="rounded-[28px] bg-gradient-to-b from-[#FFFDF7] via-[#FEF7E0] to-[#F9EBC3] dark:from-[#0E2F20] dark:via-[#123A27] dark:to-[#0C261A] border-2 border-[#E5C158] p-6 text-center space-y-4 shadow-[0_14px_36px_rgba(180,130,20,0.20)]"
            >
              <div className="flex items-center justify-center gap-2 text-[#14532D] dark:text-amber-200 font-bold text-base">
                <Star className="w-5 h-5 fill-amber-400 text-amber-500" />
                <span>3D Sticker Unlocked!</span>
                <Star className="w-5 h-5 fill-amber-400 text-amber-500" />
              </div>

              <div className="py-1 flex justify-center">
                <MiniPedestalObject
                  word={currentWord}
                  size="md"
                  state="correct"
                  showSparkles
                />
              </div>

              <div className="space-y-1">
                <p
                  dir="rtl"
                  lang="ar"
                  className="font-arabic text-4xl font-bold text-[#14532D] dark:text-amber-200"
                >
                  {currentWord.arabic}
                </p>
                <p className="text-base font-bold text-[var(--text-primary)]">
                  {localizedMeaning}
                </p>
                {starsJustAwarded > 0 && (
                  <p className="text-xs font-bold text-emerald-700 dark:text-emerald-300 tabular-nums">
                    +{starsJustAwarded} Stars added · Saved to My Arabic Sticker Book
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={handleNextWord}
                className="w-full min-h-[54px] rounded-2xl bg-gradient-to-r from-[#14532D] to-[#1D6B3C] text-white font-bold text-sm shadow-md flex items-center justify-center gap-2 active:scale-[0.98] transition"
              >
                <span>
                  {wordIndex + 1 < wordsQueue.length
                    ? `Next Word (${wordIndex + 2}/${wordsQueue.length})`
                    : 'Finish Adventure'}
                </span>
                <ArrowRight className="w-4 h-4 text-amber-300" />
              </button>
            </motion.div>
          )}
        </div>
      )}
    </div>
  );
};
