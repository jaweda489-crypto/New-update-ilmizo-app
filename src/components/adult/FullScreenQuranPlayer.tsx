import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Bookmark,
  BookOpen,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Loader2,
  Pause,
  Play,
  Repeat,
  SkipBack,
  SkipForward,
  Square,
  Volume2,
} from 'lucide-react';
import {
  ALL_114_SURAHS,
  getSurahPayload,
  resolveReciterConfig,
  VERIFIED_RECITER_EDITIONS,
} from '../../data/quranData';
import {
  audioManager,
  AudioManagerState,
  RepeatCountOption,
  useAudioPlaybackClock,
} from '../../services/audioManager';
import { formatAyahTextForScript, useQuranScriptStyle } from '../../services/quranScriptEngine';
import { QuranBookmark, SurahPayload, UserProfile } from '../../types/ilmizo';
import { triggerLightHaptic, triggerSelectionHaptic } from '../../services/hapticsService';

interface FullScreenQuranPlayerProps {
  open: boolean;
  onClose: () => void;
  user: UserProfile;
  audioState: AudioManagerState;
  bookmarks: QuranBookmark[];
  onToggleBookmark: (payload: {
    surahNumber: number;
    surahName: string;
    ayahNumber: number;
    arabicSnippet: string;
  }) => void;
  onOpenSurahInReader: (surahNumber: number, ayahNumber: number) => void;
  onSelectReciter: (reciterName: string) => void;
  onSelectPlaybackRate: (rate: number) => void;
  onToast: (msg: string) => void;
}

const SPEED_OPTIONS = [0.75, 1, 1.25, 1.5] as const;
const REPEAT_OPTIONS: RepeatCountOption[] = [1, 2, 5, 'infinite'];

function formatClockTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds <= 0) return '0:00';
  const total = Math.floor(seconds);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

export const FullScreenQuranPlayer: React.FC<FullScreenQuranPlayerProps> = ({
  open,
  onClose,
  user,
  audioState,
  bookmarks,
  onToggleBookmark,
  onOpenSurahInReader,
  onSelectReciter,
  onSelectPlaybackRate,
  onToast,
}) => {
  const clock = useAudioPlaybackClock();
  const [scriptStyle] = useQuranScriptStyle();
  const [surahPayload, setSurahPayload] = useState<SurahPayload | null>(null);
  const [loadingVerses, setLoadingVerses] = useState(false);
  const [reciterDrawerOpen, setReciterDrawerOpen] = useState(false);

  const activeSurahNumber =
    audioState.quranSequence.surahNumber || user.lastRead.surahNumber || 1;
  const surahMeta = useMemo(
    () => ALL_114_SURAHS.find((s) => s.number === activeSurahNumber) || ALL_114_SURAHS[0],
    [activeSurahNumber]
  );

  const currentAyahNum =
    audioState.quranSequence.surahNumber === surahMeta.number &&
    audioState.quranSequence.currentAyah
      ? audioState.quranSequence.currentAyah
      : user.lastRead.surahNumber === surahMeta.number
      ? Math.max(1, Math.min(surahMeta.ayahCount, user.lastRead.ayahNumber || 1))
      : 1;

  const isPlaying = audioState.status === 'playing';
  const isLoading = audioState.status === 'loading';
  const isPaused = audioState.status === 'paused';
  const isCurrentSurahLoadedInEngine =
    audioState.quranSequence.surahNumber === surahMeta.number &&
    (isPlaying || isPaused || isLoading);

  const activeReciter = resolveReciterConfig(
    audioState.quranSequence.reciterName || user.reciterName
  );
  const currentRate = audioState.playbackRate || user.playbackRate || 1;
  const currentRepeat = audioState.quranSequence.repeatOption || 1;

  // Close on Escape key without stopping audio playback + lock background scroll while open
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  // Load real Surah text (offline-first bundled / cached / live) so the active Ayah stays live-synced
  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    setLoadingVerses(true);
    getSurahPayload(surahMeta.number, user.language, activeReciter.label)
      .then((payload) => {
        if (!cancelled) {
          setSurahPayload(payload);
          setLoadingVerses(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setSurahPayload(null);
          setLoadingVerses(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [open, surahMeta.number, user.language, activeReciter.label]);

  const currentAyahObj = useMemo(() => {
    if (!surahPayload || surahPayload.ayahs.length === 0) return null;
    return (
      surahPayload.ayahs.find((a) => a.numberInSurah === currentAyahNum) ||
      surahPayload.ayahs[0]
    );
  }, [surahPayload, currentAyahNum]);

  const currentAyahTranslation = useMemo(() => {
    if (!currentAyahObj) return '';
    const lang = user.language;
    return (
      currentAyahObj.translations[lang] ||
      currentAyahObj.translations.en ||
      ''
    );
  }, [currentAyahObj, user.language]);

  const isCurrentAyahBookmarked = useMemo(
    () =>
      bookmarks.some(
        (b) => b.surahNumber === surahMeta.number && b.ayahNumber === currentAyahNum
      ),
    [bookmarks, surahMeta.number, currentAyahNum]
  );

  if (!open) return null;

  const surahProgressPercent = Math.min(
    100,
    Math.max(0, Math.round((currentAyahNum / Math.max(1, surahMeta.ayahCount)) * 100))
  );

  const handleTogglePlayPause = () => {
    void triggerSelectionHaptic();
    if (isPlaying && isCurrentSurahLoadedInEngine) {
      audioManager.pause();
      return;
    }
    if (isPaused && isCurrentSurahLoadedInEngine) {
      audioManager.resume();
      return;
    }
    void audioManager.playFullSurah({
      surahNumber: surahMeta.number,
      startFromAyah: currentAyahNum,
      reciterName: activeReciter.label,
      rate: currentRate,
      repeatOption: currentRepeat,
      onError: (msg) => onToast(msg),
    });
  };

  const handleSwitchSurah = (nextSurahNumber: number) => {
    void triggerSelectionHaptic();
    void audioManager.playFullSurah({
      surahNumber: nextSurahNumber,
      startFromAyah: 1,
      reciterName: activeReciter.label,
      rate: currentRate,
      repeatOption: currentRepeat,
      onError: (msg) => onToast(msg),
    });
  };

  const handlePrevAyah = () => {
    void triggerLightHaptic();
    if (isCurrentSurahLoadedInEngine && currentAyahNum > 1) {
      void audioManager.previousAyah();
      return;
    }
    if (currentAyahNum > 1) {
      void audioManager.playFullSurah({
        surahNumber: surahMeta.number,
        startFromAyah: currentAyahNum - 1,
        reciterName: activeReciter.label,
        rate: currentRate,
        repeatOption: currentRepeat,
        onError: (msg) => onToast(msg),
      });
    } else {
      const prevSurah = surahMeta.number > 1 ? surahMeta.number - 1 : 114;
      handleSwitchSurah(prevSurah);
    }
  };

  const handleNextAyah = () => {
    void triggerLightHaptic();
    if (isCurrentSurahLoadedInEngine && currentAyahNum < surahMeta.ayahCount) {
      void audioManager.nextAyah();
      return;
    }
    if (currentAyahNum < surahMeta.ayahCount) {
      void audioManager.playFullSurah({
        surahNumber: surahMeta.number,
        startFromAyah: currentAyahNum + 1,
        reciterName: activeReciter.label,
        rate: currentRate,
        repeatOption: currentRepeat,
        onError: (msg) => onToast(msg),
      });
    } else {
      const nextSurah = surahMeta.number < 114 ? surahMeta.number + 1 : 1;
      handleSwitchSurah(nextSurah);
    }
  };

  const handleCycleSpeed = () => {
    void triggerSelectionHaptic();
    const idx = SPEED_OPTIONS.findIndex((r) => Math.abs(r - currentRate) < 0.05);
    const nextRate = SPEED_OPTIONS[(idx + 1) % SPEED_OPTIONS.length];
    audioManager.setPlaybackRate(nextRate);
    onSelectPlaybackRate(nextRate);
  };

  const handleCycleRepeat = () => {
    void triggerSelectionHaptic();
    const idx = REPEAT_OPTIONS.indexOf(currentRepeat);
    const nextRepeat = REPEAT_OPTIONS[(idx + 1) % REPEAT_OPTIONS.length];
    audioManager.setRepeatOption(nextRepeat);
  };

  const handleChooseReciter = (reciterLabel: string) => {
    void triggerSelectionHaptic();
    setReciterDrawerOpen(false);
    audioManager.setReciter(reciterLabel);
    onSelectReciter(reciterLabel);
    if (isPlaying || isPaused) {
      void audioManager.playFullSurah({
        surahNumber: surahMeta.number,
        startFromAyah: currentAyahNum,
        reciterName: reciterLabel,
        rate: currentRate,
        repeatOption: currentRepeat,
        onError: (msg) => onToast(msg),
      });
    }
  };

  const handleOpenReader = () => {
    void triggerSelectionHaptic();
    onClose();
    onOpenSurahInReader(surahMeta.number, currentAyahNum);
  };

  const repeatLabel = currentRepeat === 'infinite' ? 'Loop' : `${currentRepeat}×`;
  const sourceText =
    audioState.quranSequence.playbackSource === 'offline_downloaded'
      ? 'Saved offline · Gapless'
      : isPlaying || isLoading
      ? 'Continuous Qari audio'
      : 'Ready to recite';

  const modalNode = (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Full Screen Quran Audio Player — ${surahMeta.nameTranslit}`}
      className="fixed inset-0 z-[80] w-screen h-dvh max-h-dvh flex flex-col bg-[#062115] text-white overflow-hidden"
    >
      {/* Atmospheric Mosque Dawn Backdrop with High-Contrast Emerald Scrim */}
      <img
        src="/assets/illustrations/adult_mosque_banner.webp"
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover object-top opacity-22 pointer-events-none select-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#062216]/82 via-[#0A311F]/90 to-[#04170E] pointer-events-none"
      />

      {/* Inner Centered Mobile + Desktop Responsive Shell */}
      <div className="relative z-10 flex-1 min-h-0 flex flex-col justify-between w-full max-w-xl mx-auto px-4 pt-safe pb-safe overflow-y-auto">
        {/* 1. TOP BAR: Minimize | Surah Metadata | Open Reader */}
        <header className="flex items-center justify-between gap-3 pt-3 pb-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              void triggerLightHaptic();
              onClose();
            }}
            aria-label="Minimize full screen audio player"
            className="min-w-[44px] min-h-[44px] w-11 h-11 rounded-full bg-white/10 hover:bg-white/18 border border-[#DFB958]/35 text-white flex items-center justify-center active:scale-95 transition shrink-0"
          >
            <ChevronDown className="w-5 h-5" />
          </button>

          <div className="text-center min-w-0 flex-1">
            <p className="text-xs font-bold text-[#FDE68A] tracking-wide truncate">
              Surah {surahMeta.number} · {surahMeta.revelationType}
            </p>
            <p className="text-xs font-medium text-emerald-100/75 tabular-nums truncate">
              Ayah {currentAyahNum} of {surahMeta.ayahCount}
            </p>
          </div>

          <button
            type="button"
            onClick={handleOpenReader}
            aria-label="Open Surah in Quran Reader"
            title="Open in Reader"
            className="min-h-[44px] px-3 rounded-full bg-white/10 hover:bg-white/18 border border-[#DFB958]/40 text-[#FEF3C7] text-xs font-bold inline-flex items-center gap-1.5 active:scale-95 transition whitespace-nowrap shrink-0"
          >
            <BookOpen className="w-4 h-4 shrink-0" />
            <span>Reader</span>
          </button>
        </header>

        {/* 2. HERO SURAH MEDALLION + LIVE SYNCHRONIZED AYAH */}
        <div className="flex-1 flex flex-col justify-center gap-4 py-2 min-h-0">
          {/* Golden Arch Surah Identity */}
          <div className="text-center space-y-1.5">
            <div className="relative mx-auto w-28 h-28 sm:w-32 sm:h-32 rounded-[28px] overflow-hidden border border-[#DFB958]/55 shadow-[0_14px_34px_rgba(0,0,0,0.42)] bg-[#0A321F]">
              <img
                src="/assets/illustrations/adult_mosque_banner.webp"
                alt=""
                aria-hidden="true"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover opacity-55"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#062115]/95 via-[#09321F]/45 to-transparent flex flex-col items-center justify-center px-2">
                <span
                  className="font-arabic text-3xl sm:text-4xl font-bold text-[#FDE68A] drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)] leading-none"
                  dir="rtl"
                >
                  {surahMeta.nameArabic}
                </span>
              </div>
            </div>

            <h2 className="text-2xl font-extrabold tracking-tight text-white leading-tight pt-1">
              {surahMeta.nameTranslit}
            </h2>
            <p className="text-xs font-medium text-emerald-100/80">
              {surahMeta.nameEnglish} · {sourceText}
            </p>

            {/* Interactive Qari Selector Trigger */}
            <div className="pt-1 flex justify-center">
              <button
                type="button"
                onClick={() => {
                  void triggerLightHaptic();
                  setReciterDrawerOpen((prev) => !prev);
                }}
                aria-expanded={reciterDrawerOpen}
                className="min-h-[38px] px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/16 border border-[#DFB958]/35 text-xs font-semibold text-[#FEF3C7] inline-flex items-center gap-2 transition"
              >
                <Volume2 className="w-3.5 h-3.5 text-[#FDE68A] shrink-0" />
                <span className="truncate max-w-[210px]">{activeReciter.label}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-[#FDE68A] transition-transform ${
                    reciterDrawerOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </div>

            {/* Inline Qari Picker List */}
            {reciterDrawerOpen && (
              <div className="mt-2 mx-auto max-w-sm rounded-2xl bg-[#0B3521] border border-[#DFB958]/40 p-1.5 text-left shadow-xl space-y-1">
                {VERIFIED_RECITER_EDITIONS.map((reciter) => {
                  const selected = reciter.editionId === activeReciter.editionId;
                  return (
                    <button
                      key={reciter.editionId}
                      type="button"
                      onClick={() => handleChooseReciter(reciter.label)}
                      className={`w-full min-h-[42px] px-3 py-2 rounded-xl text-xs font-bold flex items-center justify-between gap-2 transition ${
                        selected
                          ? 'bg-[#F5B935] text-[#092417]'
                          : 'text-emerald-50 hover:bg-white/10'
                      }`}
                    >
                      <span className="truncate">{reciter.label}</span>
                      {selected && <Check className="w-4 h-4 shrink-0" />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Live Synchronized Current Ayah Card */}
          <section
            aria-label="Currently reciting verse"
            className="rounded-[24px] bg-white/[0.07] border border-[#DFB958]/25 px-4 py-4 backdrop-blur-sm space-y-3"
          >
            <div className="flex items-center justify-between gap-2 text-xs text-emerald-100/75">
              <span className="font-semibold tabular-nums">
                {surahMeta.nameTranslit} · {surahMeta.number}:{currentAyahNum}
              </span>

              {currentAyahObj && (
                <button
                  type="button"
                  onClick={() => {
                    void triggerSelectionHaptic();
                    onToggleBookmark({
                      surahNumber: surahMeta.number,
                      surahName: surahMeta.nameTranslit,
                      ayahNumber: currentAyahNum,
                      arabicSnippet: currentAyahObj.arabicUthmani.slice(0, 64),
                    });
                  }}
                  aria-label={
                    isCurrentAyahBookmarked ? 'Remove Ayah bookmark' : 'Bookmark this Ayah'
                  }
                  className={`min-w-[36px] min-h-[36px] rounded-full flex items-center justify-center transition ${
                    isCurrentAyahBookmarked
                      ? 'bg-[#F5B935] text-[#0A2619]'
                      : 'bg-white/10 text-[#FDE68A] hover:bg-white/20'
                  }`}
                >
                  <Bookmark
                    className={`w-4 h-4 ${isCurrentAyahBookmarked ? 'fill-current' : ''}`}
                  />
                </button>
              )}
            </div>

            {loadingVerses ? (
              <div className="py-6 flex items-center justify-center gap-2 text-xs text-emerald-100/75">
                <Loader2 className="w-4 h-4 animate-spin text-[#FDE68A]" />
                <span>Loading Surah verses…</span>
              </div>
            ) : currentAyahObj ? (
              <div className="max-h-40 overflow-y-auto space-y-2.5 pr-1">
                <p
                  className="font-arabic text-[24px] sm:text-[26px] leading-[2.05] text-right text-white"
                  dir="rtl"
                >
                  {formatAyahTextForScript(currentAyahObj.arabicUthmani, scriptStyle)}
                </p>
                {currentAyahTranslation && (
                  <p className="text-xs sm:text-sm text-emerald-100/85 leading-relaxed">
                    {currentAyahTranslation}
                  </p>
                )}
              </div>
            ) : (
              <p className="text-xs text-emerald-100/75 text-center py-3">
                Tap Play to recite {surahMeta.nameTranslit}.
              </p>
            )}
          </section>
        </div>

        {/* 3. BOTTOM THUMB ZONE: Scrub Timeline + Primary Transport + Utility Strip */}
        <footer className="space-y-4 pt-2 pb-5 shrink-0">
          {/* Audio Scrub Bar */}
          <div className="space-y-1.5">
            <input
              type="range"
              min={0}
              max={clock.durationSec > 0 ? clock.durationSec : 1}
              step={0.1}
              value={clock.durationSec > 0 ? Math.min(clock.currentTimeSec, clock.durationSec) : 0}
              onChange={(e) => audioManager.seekTo(Number(e.target.value))}
              aria-label="Seek within current Ayah"
              className="w-full h-1.5 rounded-full accent-[#F5B935] bg-white/20 cursor-pointer"
            />
            <div className="flex items-center justify-between text-xs font-medium text-emerald-100/75 tabular-nums">
              <span>{formatClockTime(clock.currentTimeSec)}</span>
              <span>Surah · {surahProgressPercent}%</span>
              <span>{formatClockTime(clock.durationSec)}</span>
            </div>
          </div>

          {/* Primary 5-Control Transport Row */}
          <div className="flex items-center justify-between gap-2 px-1">
            <button
              type="button"
              onClick={() =>
                handleSwitchSurah(surahMeta.number > 1 ? surahMeta.number - 1 : 114)
              }
              aria-label="Previous Surah"
              title="Previous Surah"
              className="min-w-[44px] min-h-[44px] w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center active:scale-95 transition"
            >
              <SkipBack className="w-4 h-4 fill-current" />
            </button>

            <button
              type="button"
              onClick={handlePrevAyah}
              aria-label="Previous Ayah"
              title="Previous Ayah"
              className="min-w-[44px] min-h-[44px] w-11 h-11 rounded-full bg-white/12 hover:bg-white/22 text-white flex items-center justify-center active:scale-95 transition"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={handleTogglePlayPause}
              aria-label={isPlaying ? 'Pause Recitation' : 'Play Recitation'}
              className="w-16 h-16 rounded-full bg-gradient-to-b from-[#FDE073] via-[#F5B935] to-[#DF9C18] text-[#082215] border-2 border-[#FEF3C7]/80 shadow-[0_10px_28px_rgba(245,185,53,0.38)] flex items-center justify-center active:scale-95 transition"
            >
              {isLoading ? (
                <Loader2 className="w-6 h-6 animate-spin" />
              ) : isPlaying ? (
                <Pause className="w-7 h-7 fill-current" />
              ) : (
                <Play className="w-7 h-7 fill-current ml-0.5" />
              )}
            </button>

            <button
              type="button"
              onClick={handleNextAyah}
              aria-label="Next Ayah"
              title="Next Ayah"
              className="min-w-[44px] min-h-[44px] w-11 h-11 rounded-full bg-white/12 hover:bg-white/22 text-white flex items-center justify-center active:scale-95 transition"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() =>
                handleSwitchSurah(surahMeta.number < 114 ? surahMeta.number + 1 : 1)
              }
              aria-label="Next Surah"
              title="Next Surah"
              className="min-w-[44px] min-h-[44px] w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center active:scale-95 transition"
            >
              <SkipForward className="w-4 h-4 fill-current" />
            </button>
          </div>

          {/* Utility Controls: Speed | Repeat | Stop */}
          <div className="grid grid-cols-3 gap-2 pt-1">
            <button
              type="button"
              onClick={handleCycleSpeed}
              aria-label={`Playback speed ${currentRate}x`}
              className="min-h-[44px] rounded-2xl bg-white/10 hover:bg-white/16 border border-white/10 text-xs font-bold text-emerald-50 flex items-center justify-center gap-1.5 active:scale-95 transition tabular-nums"
            >
              <span>Speed {currentRate}×</span>
            </button>

            <button
              type="button"
              onClick={handleCycleRepeat}
              aria-label={`Repeat mode ${repeatLabel}`}
              className={`min-h-[44px] rounded-2xl border text-xs font-bold flex items-center justify-center gap-1.5 active:scale-95 transition ${
                currentRepeat !== 1
                  ? 'bg-[#F5B935]/20 border-[#DFB958]/65 text-[#FDE68A]'
                  : 'bg-white/10 hover:bg-white/16 border-white/10 text-emerald-50'
              }`}
            >
              <Repeat className="w-3.5 h-3.5" />
              <span>{repeatLabel}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                void triggerLightHaptic();
                audioManager.stopAll();
              }}
              aria-label="Stop Recitation"
              className="min-h-[44px] rounded-2xl bg-white/10 hover:bg-white/16 border border-white/10 text-xs font-bold text-emerald-50 flex items-center justify-center gap-1.5 active:scale-95 transition"
            >
              <Square className="w-3.5 h-3.5 fill-current" />
              <span>Stop</span>
            </button>
          </div>
        </footer>
      </div>
    </div>
  );

  if (typeof document !== 'undefined') {
    return createPortal(modalNode, document.body);
  }
  return modalNode;
};
