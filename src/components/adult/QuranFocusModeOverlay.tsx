import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Loader2,
  Minimize2,
  Pause,
  Play,
} from 'lucide-react';
import { AyahItem, SurahPayload } from '../../types/ilmizo';
import { AudioManagerState } from '../../services/audioManager';
import {
  formatAyahTextForScript,
  getArabicScriptFontClass,
  QuranScriptStyle,
} from '../../services/quranScriptEngine';
import { triggerLightHaptic, triggerSelectionHaptic } from '../../services/hapticsService';

interface QuranFocusModeOverlayProps {
  open: boolean;
  onExit: () => void;
  surahPayload: SurahPayload;
  activeAyahIdx: number;
  scriptStyle: QuranScriptStyle;
  arabicFontScale: number;
  darkMode: boolean;
  translationText: string;
  audioState: AudioManagerState;
  onChangeFontScale: (scale: number) => void;
  onPrevAyah: () => void;
  onNextAyah: () => void;
  onTogglePlayAyah: (ayah: AyahItem) => void;
}

const FOCUS_ARABIC_SIZES: Record<number, string> = {
  1: 'text-[28px] sm:text-[34px] leading-[2.25]',
  2: 'text-[34px] sm:text-[40px] leading-[2.3]',
  3: 'text-[40px] sm:text-[46px] leading-[2.35]',
  4: 'text-[46px] sm:text-[54px] leading-[2.4]',
};

/**
 * Full-screen distraction-free Quran Focus Mode.
 * Hides all app chrome and expands Arabic calligraphy into a serene parchment / night-emerald canvas.
 */
export const QuranFocusModeOverlay: React.FC<QuranFocusModeOverlayProps> = ({
  open,
  onExit,
  surahPayload,
  activeAyahIdx,
  scriptStyle,
  arabicFontScale,
  darkMode,
  translationText,
  audioState,
  onChangeFontScale,
  onPrevAyah,
  onNextAyah,
  onTogglePlayAyah,
}) => {
  const [controlsVisible, setControlsVisible] = useState(true);
  const [showSubtleTranslation, setShowSubtleTranslation] = useState(false);

  const currentAyah = surahPayload.ayahs[activeAyahIdx] || surahPayload.ayahs[0];
  const isPlaying = audioState.status === 'playing';
  const isLoading = audioState.status === 'loading';

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onExit();
      } else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
        onPrevAyah();
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
        onNextAyah();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onExit, onPrevAyah, onNextAyah]);

  if (!open || !currentAyah) return null;

  const sizeClass = FOCUS_ARABIC_SIZES[arabicFontScale] || FOCUS_ARABIC_SIZES[2];
  const canGoPrev = activeAyahIdx > 0;
  const canGoNext = activeAyahIdx < surahPayload.ayahs.length - 1;

  const overlay = (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Focus Mode — ${surahPayload.meta.nameTranslit} Ayah ${currentAyah.numberInSurah}`}
      className={`fixed inset-0 z-[85] w-screen h-dvh max-h-dvh flex flex-col justify-between overflow-hidden transition-colors duration-300 ${
        darkMode
          ? 'bg-[#051B11] text-[#FBF8F0]'
          : 'bg-[#FAF6EC] text-[#0E2A1C]'
      }`}
    >
      {/* Subtle Top Exit & Typography Bar (Tap canvas to fade out completely for pure recitation) */}
      <div
        className={`relative z-20 flex items-center justify-between gap-2 px-4 pt-safe pt-3 pb-2 transition-opacity duration-200 ${
          controlsVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="min-w-0">
          <p
            className={`text-xs font-extrabold tracking-tight truncate ${
              darkMode ? 'text-[#FDE68A]' : 'text-[#14532D]'
            }`}
          >
            {surahPayload.meta.nameTranslit} · {surahPayload.meta.number}:{currentAyah.numberInSurah}
          </p>
          <p
            className={`text-[11px] font-medium tabular-nums ${
              darkMode ? 'text-emerald-200/70' : 'text-[#52655A]'
            }`}
          >
            Ayah {currentAyah.numberInSurah} of {surahPayload.meta.ayahCount}
            {currentAyah.mushafPage ? ` · Page ${currentAyah.mushafPage}` : ''}
          </p>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              void triggerLightHaptic();
              onChangeFontScale(Math.max(1, arabicFontScale - 1));
            }}
            disabled={arabicFontScale <= 1}
            aria-label="Decrease Arabic text size"
            className={`min-w-[40px] min-h-[40px] rounded-full text-xs font-semibold border transition disabled:opacity-35 ${
              darkMode
                ? 'bg-emerald-950/70 border-[#DFB958]/30 text-[#FDE68A]'
                : 'bg-[#FFFDF8] border-[#DFC996] text-[#14532D]'
            }`}
          >
            A-
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              void triggerLightHaptic();
              onChangeFontScale(Math.min(4, arabicFontScale + 1));
            }}
            disabled={arabicFontScale >= 4}
            aria-label="Increase Arabic text size"
            className={`min-w-[40px] min-h-[40px] rounded-full text-xs font-semibold border transition disabled:opacity-35 ${
              darkMode
                ? 'bg-emerald-950/70 border-[#DFB958]/30 text-[#FDE68A]'
                : 'bg-[#FFFDF8] border-[#DFC996] text-[#14532D]'
            }`}
          >
            A+
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              void triggerSelectionHaptic();
              setShowSubtleTranslation((prev) => !prev);
            }}
            aria-pressed={showSubtleTranslation}
            aria-label={showSubtleTranslation ? 'Hide translation' : 'Show translation'}
            className={`min-w-[40px] min-h-[40px] rounded-full border flex items-center justify-center transition ${
              showSubtleTranslation
                ? 'bg-[#14532D] border-[#DFB958] text-[#FDE68A]'
                : darkMode
                ? 'bg-emerald-950/70 border-[#DFB958]/30 text-[#FDE68A]'
                : 'bg-[#FFFDF8] border-[#DFC996] text-[#14532D]'
            }`}
          >
            {showSubtleTranslation ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              void triggerSelectionHaptic();
              onExit();
            }}
            aria-label="Exit Focus Mode"
            className={`min-h-[40px] px-3.5 rounded-full text-xs font-extrabold inline-flex items-center gap-1.5 border transition active:scale-95 ${
              darkMode
                ? 'bg-[#14532D] border-[#DFB958]/60 text-[#FEF3C7]'
                : 'bg-[#14532D] border-[#14532D] text-white shadow-xs'
            }`}
          >
            <Minimize2 className="w-3.5 h-3.5" />
            <span>Exit</span>
          </button>
        </div>
      </div>

      {/* Main Immersive Arabic Recitation Sanctuary (Tap canvas to toggle quiet chrome) */}
      <main
        onClick={() => setControlsVisible((prev) => !prev)}
        className="flex-1 min-h-0 overflow-y-auto px-6 sm:px-10 py-6 flex flex-col items-center justify-center cursor-pointer select-text"
      >
        <div className="w-full max-w-3xl mx-auto space-y-6 text-center">
          {/* Bismillah only on first Ayah of Surahs other than Surah 1 (already Ayah 1) and Surah 9 */}
          {activeAyahIdx === 0 &&
            surahPayload.meta.number !== 1 &&
            surahPayload.meta.number !== 9 && (
              <p
                dir="rtl"
                lang="ar"
                className={`font-arabic text-2xl sm:text-3xl font-bold ${
                  darkMode ? 'text-[#FDE68A]/90' : 'text-[#14532D]'
                }`}
              >
                بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ
              </p>
            )}

          <p
            dir="rtl"
            lang="ar"
            className={`${getArabicScriptFontClass(scriptStyle)} ${sizeClass} font-normal text-center tracking-normal`}
          >
            {formatAyahTextForScript(currentAyah.arabicUthmani, scriptStyle)}{' '}
            <span
              className={`inline-block font-arabic text-[0.7em] align-middle mx-1 ${
                darkMode ? 'text-[#DFB958]' : 'text-[#B47B12]'
              }`}
            >
              ﴿{currentAyah.numberInSurah}﴾
            </span>
          </p>

          {showSubtleTranslation && translationText && (
            <p
              className={`text-sm sm:text-base leading-relaxed max-w-2xl mx-auto pt-2 border-t ${
                darkMode
                  ? 'text-emerald-100/80 border-white/10'
                  : 'text-[#3E5247] border-[#E5DAC2]'
              }`}
            >
              {translationText}
            </p>
          )}
        </div>
      </main>

      {/* Minimal Floating Bottom Thumb-Zone Navigation */}
      <div
        className={`relative z-20 px-5 pb-safe pb-5 pt-2 transition-opacity duration-200 ${
          controlsVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="max-w-md mx-auto flex items-center justify-between gap-3">
          <button
            type="button"
            disabled={!canGoPrev}
            onClick={(e) => {
              e.stopPropagation();
              void triggerLightHaptic();
              onPrevAyah();
            }}
            aria-label="Previous Ayah"
            className={`min-h-[46px] px-4 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 border transition active:scale-95 disabled:opacity-35 ${
              darkMode
                ? 'bg-emerald-950/70 border-[#DFB958]/30 text-emerald-50'
                : 'bg-[#FFFDF8] border-[#DFC996] text-[#14532D] shadow-xs'
            }`}
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Prev</span>
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              void triggerSelectionHaptic();
              onTogglePlayAyah(currentAyah);
            }}
            aria-label={isPlaying ? 'Pause Recitation' : 'Play Recitation'}
            className="min-w-[54px] min-h-[54px] w-14 h-14 rounded-full bg-gradient-to-b from-[#176136] to-[#0D3F26] border-2 border-[#DFB958]/70 text-[#FEF3C7] shadow-[0_8px_22px_rgba(7,32,20,0.32)] flex items-center justify-center active:scale-95 transition"
          >
            {isLoading ? (
              <Loader2 className="w-5 h-5 animate-spin text-[#FDE68A]" />
            ) : isPlaying ? (
              <Pause className="w-5 h-5 fill-current" />
            ) : (
              <Play className="w-5 h-5 fill-current ml-0.5" />
            )}
          </button>

          <button
            type="button"
            disabled={!canGoNext}
            onClick={(e) => {
              e.stopPropagation();
              void triggerLightHaptic();
              onNextAyah();
            }}
            aria-label="Next Ayah"
            className={`min-h-[46px] px-4 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 border transition active:scale-95 disabled:opacity-35 ${
              darkMode
                ? 'bg-emerald-950/70 border-[#DFB958]/30 text-emerald-50'
                : 'bg-[#FFFDF8] border-[#DFC996] text-[#14532D] shadow-xs'
            }`}
          >
            <span>Next</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );

  if (typeof document !== 'undefined') {
    return createPortal(overlay, document.body);
  }
  return overlay;
};
