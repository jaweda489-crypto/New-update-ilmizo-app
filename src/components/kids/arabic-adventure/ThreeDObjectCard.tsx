import React, { useRef, useState } from 'react';
import { RotateCw, Sparkles, Volume2 } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import {
  getWorldConfig,
  type ArabicAdventureWord,
} from '../../../data/arabicWordAdventureData';
import { triggerLightHaptic } from '../../../services/hapticsService';
import { getArabic3DObjectImageUrl } from './arabicAdventureMedia';
import { playTactileObjectSound } from './tactileObjectSound';
import { WordObjectArtwork } from './WordObjectViewer';

export interface ThreeDObjectCardProps {
  /** The Arabic vocabulary word to showcase on the 3D pedestal */
  word: ArabicAdventureWord;
  /** Localized meaning label (defaults to English meaning) */
  localizedMeaning?: string;
  /** Whether sound effects should be muted */
  isAudioMuted?: boolean;
  /** Whether Arabic audio is currently playing (animates subtle halo) */
  isPlayingAudio?: boolean;
  /** Optional custom helper prompt below the pedestal */
  promptLabel?: string;
  /** Optional compact sizing for secondary cards */
  variant?: 'hero' | 'compact';
  /** Fired whenever the child taps the 3D object or pedestal */
  onTapObject?: () => void;
  /** Optional click handler for a dedicated Listen icon button on the card */
  onListenClick?: () => void;
}

/**
 * 3DObjectCard — Tactile, museum-grade vocabulary card placing each Arabic word's
 * 3D-style illustration onto a sculpted marble-and-gold studio pedestal with
 * squash-and-stretch tap bounce, synced contact shadow, 3D tilt, and 360° spin.
 */
export const ThreeDObjectCard: React.FC<ThreeDObjectCardProps> = ({
  word,
  localizedMeaning,
  isAudioMuted = false,
  isPlayingAudio = false,
  promptLabel,
  variant = 'hero',
  onTapObject,
  onListenClick,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const world = getWorldConfig(word.worldId);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const hasReal3D = Boolean(getArabic3DObjectImageUrl(word.objectKind));
  const meaningText = localizedMeaning || word.meanings.en;

  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [bounceCount, setBounceCount] = useState(0);
  const [spinDeg, setSpinDeg] = useState(0);
  const [burstActive, setBurstActive] = useState(false);

  const isCompact = variant === 'compact';

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Math.max(-11, Math.min(11, -ny * 20)),
      ry: Math.max(-13, Math.min(13, nx * 24)),
    });
  };

  const handlePointerLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  const handleTapStage = () => {
    void triggerLightHaptic();
    playTactileObjectSound(word.objectKind, isAudioMuted);
    setBounceCount((c) => c + 1);
    setBurstActive(true);
    window.setTimeout(() => setBurstActive(false), 640);
    onTapObject?.();
  };

  const handleSpin = (e: React.MouseEvent) => {
    e.stopPropagation();
    void triggerLightHaptic();
    playTactileObjectSound(word.objectKind, isAudioMuted);
    setSpinDeg((d) => d + 360);
    setBounceCount((c) => c + 1);
  };

  const handleListen = (e: React.MouseEvent) => {
    e.stopPropagation();
    void triggerLightHaptic();
    if (onListenClick) {
      onListenClick();
    } else {
      onTapObject?.();
    }
  };

  return (
    <div
      ref={cardRef}
      data-no-swipe="true"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`relative rounded-[28px] overflow-hidden border border-[#E6DBC3] dark:border-emerald-700/55 bg-gradient-to-b from-[#FAF8F2] via-[#F7F1E2] to-[#EFE5CC] dark:from-[#0C261B] dark:via-[#0E2E21] dark:to-[#081D14] shadow-[0_16px_38px_rgba(14,52,32,0.12)] dark:shadow-[0_16px_38px_rgba(0,0,0,0.35)] transition-colors ${
        isCompact ? 'p-3' : 'p-4'
      }`}
    >
      {/* Subtle Studio Architectural Arch Niche & Soft Radial Overhead Spotlight */}
      <svg
        viewBox="0 0 400 320"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="absolute inset-0 w-full h-full pointer-events-none select-none opacity-85 dark:opacity-55"
      >
        <defs>
          <radialGradient id={`spotlight_${word.id}`} cx="50%" cy="22%" r="68%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
            <stop offset="52%" stopColor="#FBF4E1" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#E9DCBC" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`archStroke_${word.id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#DFB958" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#DFB958" stopOpacity="0.06" />
          </linearGradient>
        </defs>
        <rect width="400" height="320" fill={`url(#spotlight_${word.id})`} />
        {/* Delicate Islamic pointed-arch alcove framing the 3D object */}
        <path
          d="M52 310 L52 138 Q52 54 200 26 Q348 54 348 138 L348 310"
          fill="none"
          stroke={`url(#archStroke_${word.id})`}
          strokeWidth="1.75"
        />
        <path
          d="M70 310 L70 144 Q70 72 200 46 Q330 72 330 144 L330 310"
          fill="none"
          stroke={`url(#archStroke_${word.id})`}
          strokeWidth="1"
          strokeDasharray="4 6"
        />
      </svg>

      {/* Quiet Top Bar: Unboxed World Metadata + Functional Spin/Audio Affordances */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <p className="text-xs font-semibold text-[#3C5B49] dark:text-emerald-200/85 truncate">
          <span>{world.title}</span>
          <span aria-hidden="true" className="mx-1.5 opacity-45">
            ·
          </span>
          <span className="text-[#14532D] dark:text-amber-300">
            {hasReal3D ? '3D Toy' : world.environmentName}
          </span>
        </p>

        <div className="flex items-center gap-1.5 shrink-0">
          {onListenClick && (
            <button
              type="button"
              onClick={handleListen}
              aria-label={`Listen to ${meaningText} in Arabic`}
              className="min-h-[44px] min-w-[44px] rounded-xl bg-white/90 dark:bg-emerald-950/85 text-[#14532D] dark:text-amber-200 border border-[#E5DAC0] dark:border-emerald-700/60 flex items-center justify-center shadow-2xs active:scale-95 transition"
            >
              <Volume2 className="w-4 h-4" />
            </button>
          )}
          <button
            type="button"
            onClick={handleSpin}
            aria-label={`Spin ${meaningText} 360 degrees`}
            className="min-h-[44px] px-3 rounded-xl bg-white/90 dark:bg-emerald-950/85 text-[#14532D] dark:text-emerald-100 border border-[#E5DAC0] dark:border-emerald-700/60 text-xs font-semibold inline-flex items-center gap-1.5 shadow-2xs active:scale-95 transition whitespace-nowrap shrink-0"
          >
            <RotateCw className="w-3.5 h-3.5" />
            <span>Spin</span>
          </button>
        </div>
      </div>

      {/* Interactive Tap-to-Animate 3D Stage & Stylized Pedestal */}
      <button
        type="button"
        onClick={handleTapStage}
        aria-label={`Tap ${meaningText} to bounce and hear Arabic`}
        className={`relative z-10 w-full flex flex-col items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] rounded-2xl ${
          isCompact ? 'pt-2 pb-1' : 'pt-3 pb-2'
        }`}
      >
        <div
          style={{ perspective: '950px' }}
          className="relative flex flex-col items-center justify-end"
        >
          {/* Floating / Bouncing 3D Object */}
          <motion.div
            key={bounceCount}
            animate={
              prefersReducedMotion
                ? { scale: 1 }
                : bounceCount > 0
                ? {
                    y: [0, -18, 2, -6, 0],
                    scaleX: [1, 0.94, 1.07, 0.98, 1],
                    scaleY: [1, 1.09, 0.92, 1.03, 1],
                    rotateZ: [0, -3.5, 2.5, -1, 0],
                    rotateX: tilt.rx,
                    rotateY: tilt.ry + spinDeg,
                  }
                : {
                    y: [0, -5, 0],
                    rotateX: tilt.rx,
                    rotateY: tilt.ry + spinDeg,
                    scaleX: 1,
                    scaleY: 1,
                    rotateZ: 0,
                  }
            }
            transition={
              bounceCount > 0
                ? {
                    duration: 0.56,
                    ease: [0.16, 1, 0.3, 1],
                    rotateY: { duration: 0.72, ease: 'easeOut' },
                    rotateX: { duration: 0.22, ease: 'easeOut' },
                  }
                : {
                    y: { duration: 3.4, repeat: Infinity, ease: 'easeInOut' },
                    rotateY: { duration: 0.72, ease: 'easeOut' },
                    rotateX: { duration: 0.22, ease: 'easeOut' },
                  }
            }
            className={`relative z-20 will-change-transform rounded-[26px] ${
              hasReal3D
                ? 'bg-[#FAF8F2] p-2 shadow-[0_14px_26px_rgba(18,54,34,0.16)] border border-[#ECE2CC]'
                : ''
            } ${isPlayingAudio ? 'ring-4 ring-amber-300/60 dark:ring-amber-400/45' : ''}`}
          >
            <WordObjectArtwork
              kind={word.objectKind}
              alt={meaningText}
              size={isCompact ? 'md' : 'lg'}
            />
          </motion.div>

          {/* Sparkle Burst Particles on Tap */}
          {burstActive && !prefersReducedMotion && (
            <>
              <motion.span
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0.4, x: 0, y: 10 }}
                animate={{ opacity: [0, 1, 0], scale: [0.5, 1.2, 0.8], x: 18, y: -16 }}
                transition={{ duration: 0.52, ease: 'easeOut' }}
                className="absolute top-1 right-1 z-30 text-amber-500 pointer-events-none"
              >
                <Sparkles className="w-6 h-6 fill-amber-300" />
              </motion.span>
              <motion.span
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0.4, x: 0, y: 12 }}
                animate={{ opacity: [0, 1, 0], scale: [0.5, 1.05, 0.7], x: -16, y: -10 }}
                transition={{ duration: 0.48, delay: 0.05, ease: 'easeOut' }}
                className="absolute top-4 left-1 z-30 text-emerald-500 pointer-events-none"
              >
                <Sparkles className="w-5 h-5 fill-emerald-300" />
              </motion.span>
            </>
          )}

          {/* Stylized Multi-Layer Marble & Gold 3D Pedestal */}
          <div
            aria-hidden="true"
            className={`relative z-10 flex flex-col items-center pointer-events-none ${
              isCompact ? '-mt-2 w-44' : '-mt-3 w-64 sm:w-72'
            }`}
          >
            {/* Dynamic Contact Shadow directly on top of the Pedestal (shrinks as object hops!) */}
            <motion.div
              key={`shadow_${bounceCount}`}
              animate={
                prefersReducedMotion
                  ? { scaleX: 1, opacity: 0.35 }
                  : bounceCount > 0
                  ? {
                      scaleX: [1, 0.68, 1.08, 0.9, 1],
                      opacity: [0.36, 0.16, 0.42, 0.28, 0.36],
                    }
                  : {
                      scaleX: [1, 0.88, 1],
                      opacity: [0.36, 0.24, 0.36],
                    }
              }
              transition={
                bounceCount > 0
                  ? { duration: 0.56, ease: [0.16, 1, 0.3, 1] }
                  : { duration: 3.4, repeat: Infinity, ease: 'easeInOut' }
              }
              className={`relative z-20 -mb-3.5 rounded-full bg-[#0F3824]/35 dark:bg-black/65 blur-[4px] ${
                isCompact ? 'w-20 h-3' : 'w-28 h-3.5'
              }`}
            />

            {/* Pedestal Tap Ripple Ring */}
            {burstActive && !prefersReducedMotion && (
              <motion.div
                initial={{ scale: 0.45, opacity: 0.75 }}
                animate={{ scale: 1.35, opacity: 0 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className="absolute top-2 z-20 w-28 h-6 rounded-full border-2 border-[#DFB958] pointer-events-none"
              />
            )}

            {/* Sculpted Cylindrical Pedestal Plinth SVG */}
            <svg
              viewBox="0 0 280 76"
              className="w-full h-auto drop-shadow-[0_12px_18px_rgba(14,50,30,0.18)] dark:drop-shadow-[0_12px_20px_rgba(0,0,0,0.5)]"
            >
              <defs>
                {/* Pedestal Side Wall Gradient */}
                <linearGradient id={`pedSide_${word.id}`} x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#14532D" />
                  <stop offset="28%" stopColor="#1E6F40" />
                  <stop offset="55%" stopColor="#185C34" />
                  <stop offset="85%" stopColor="#104224" />
                  <stop offset="100%" stopColor="#0C311B" />
                </linearGradient>
                {/* Pedestal Top Marble Dish Gradient */}
                <radialGradient id={`pedTop_${word.id}`} cx="50%" cy="38%" r="60%">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="58%" stopColor="#F7EFE0" />
                  <stop offset="100%" stopColor="#E6D7B6" />
                </radialGradient>
                {/* Gold Trim Ring Gradient */}
                <linearGradient id={`pedGold_${word.id}`} x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#C99B35" />
                  <stop offset="35%" stopColor="#FDE68A" />
                  <stop offset="65%" stopColor="#DFB958" />
                  <stop offset="100%" stopColor="#B88725" />
                </linearGradient>
              </defs>

              {/* Soft Ground Ambient Shadow */}
              <ellipse cx="140" cy="64" rx="118" ry="10" fill="#0B2E1B" opacity="0.16" />

              {/* Lower Tier Gold Base Rim */}
              <path
                d="M36 46 L36 55 C36 64 82 70 140 70 C198 70 244 64 244 55 L244 46 Z"
                fill={`url(#pedGold_${word.id})`}
              />

              {/* Emerald Cylinder Side Body */}
              <path
                d="M42 26 L42 50 C42 58 86 64 140 64 C194 64 238 58 238 50 L238 26 Z"
                fill={`url(#pedSide_${word.id})`}
              />

              {/* Subtle Vertical Architectural Fluting Highlights on Cylinder */}
              <line x1="88" y1="38" x2="88" y2="59" stroke="#FDE68A" strokeOpacity="0.18" strokeWidth="1.5" />
              <line x1="140" y1="41" x2="140" y2="62" stroke="#FDE68A" strokeOpacity="0.24" strokeWidth="1.5" />
              <line x1="192" y1="38" x2="192" y2="59" stroke="#FDE68A" strokeOpacity="0.18" strokeWidth="1.5" />

              {/* Upper Gilded Bevel Collar */}
              <ellipse
                cx="140"
                cy="27"
                rx="98"
                ry="18"
                fill={`url(#pedGold_${word.id})`}
              />

              {/* Warm Marble Top Surface */}
              <ellipse
                cx="140"
                cy="25"
                rx="92"
                ry="15.5"
                fill={`url(#pedTop_${word.id})`}
              />

              {/* Subtle Inner Gold Inlay Ring */}
              <ellipse
                cx="140"
                cy="25"
                rx="78"
                ry="12"
                fill="none"
                stroke="#DFB958"
                strokeOpacity="0.5"
                strokeWidth="1"
              />
            </svg>
          </div>
        </div>

        <p className="mt-2 text-xs font-semibold text-[#3C5B49] dark:text-emerald-200/85">
          {promptLabel || `Tap the ${meaningText.toLowerCase()} to bounce & hear Arabic`}
        </p>
      </button>
    </div>
  );
};

/** Alias export matching "3DObjectCard" naming cleanly in TypeScript */
export const Object3DCard = ThreeDObjectCard;

export interface MiniPedestalObjectProps {
  word: ArabicAdventureWord;
  /** Visual size preset tuned for mobile grids and compact review rows */
  size?: 'xs' | 'sm' | 'md';
  /** Highlight state for game feedback */
  state?: 'idle' | 'selected' | 'correct' | 'wrong';
  /** Incremented or toggled to trigger an animated hop bounce */
  bounceNonce?: number;
  /** Optional subtle audio halo ring when speaking */
  isSpeaking?: boolean;
  /** Show tiny gold sparkle burst on correct state */
  showSparkles?: boolean;
  className?: string;
}

/**
 * Compact sculpted marble-and-gold 3D pedestal primitive for Mini-Games,
 * My Arabic Words review rows, Step 2/3 toy cards, and Letter Tracing showcase cards.
 */
export const MiniPedestalObject: React.FC<MiniPedestalObjectProps> = ({
  word,
  size = 'sm',
  state = 'idle',
  bounceNonce = 0,
  isSpeaking = false,
  showSparkles = false,
  className = '',
}) => {
  const prefersReducedMotion = useReducedMotion();
  const hasReal3D = Boolean(getArabic3DObjectImageUrl(word.objectKind));
  const uid = `mp_${word.id}_${size}`;

  const objectSize: 'sm' | 'md' = size === 'md' ? 'md' : 'sm';
  const plinthWidth =
    size === 'xs' ? 'w-16' : size === 'sm' ? 'w-20 sm:w-24' : 'w-32 sm:w-36';
  const framePad = size === 'xs' ? 'p-1 rounded-xl' : size === 'sm' ? 'p-1.5 rounded-2xl' : 'p-2 rounded-[22px]';

  const objectAnimate = prefersReducedMotion
    ? { scale: 1 }
    : state === 'wrong'
    ? {
        x: [0, -7, 7, -5, 4, 0],
        rotateZ: [0, -3, 3, -2, 0],
      }
    : state === 'correct'
    ? {
        y: [0, -14, 2, -5, 0],
        scaleX: [1, 0.94, 1.07, 0.99, 1],
        scaleY: [1, 1.1, 0.93, 1.02, 1],
      }
    : bounceNonce > 0
    ? {
        y: [0, -11, 2, -4, 0],
        scaleX: [1, 0.95, 1.05, 1],
        scaleY: [1, 1.07, 0.95, 1],
      }
    : {
        y: 0,
        x: 0,
        scaleX: 1,
        scaleY: 1,
        rotateZ: 0,
      };

  return (
    <div
      className={`relative inline-flex flex-col items-center justify-end select-none ${className}`}
    >
      {/* Sparkle Burst on Correct Match */}
      {(showSparkles || state === 'correct') && !prefersReducedMotion && (
        <>
          <motion.span
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.4, x: 0, y: 8 }}
            animate={{ opacity: [0, 1, 0], scale: [0.5, 1.15, 0.7], x: 14, y: -12 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="absolute -top-1 right-0 z-30 text-amber-500 pointer-events-none"
          >
            <Sparkles className="w-4 h-4 fill-amber-300" />
          </motion.span>
          <motion.span
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.4, x: 0, y: 10 }}
            animate={{ opacity: [0, 1, 0], scale: [0.5, 1, 0.7], x: -12, y: -8 }}
            transition={{ duration: 0.5, delay: 0.05, ease: 'easeOut' }}
            className="absolute top-1 left-0 z-30 text-emerald-500 pointer-events-none"
          >
            <Sparkles className="w-3.5 h-3.5 fill-emerald-300" />
          </motion.span>
        </>
      )}

      {/* 3D Toy Figure */}
      <motion.div
        key={`${state}_${bounceNonce}`}
        animate={objectAnimate}
        transition={{ duration: state === 'wrong' ? 0.38 : 0.48, ease: [0.16, 1, 0.3, 1] }}
        className={`relative z-20 will-change-transform ${
          hasReal3D
            ? `bg-[#FAF8F2] ${framePad} border ${
                state === 'correct'
                  ? 'border-emerald-400 shadow-[0_10px_20px_rgba(16,120,68,0.22)]'
                  : state === 'selected'
                  ? 'border-amber-400 shadow-[0_8px_18px_rgba(217,155,38,0.24)]'
                  : 'border-[#EAE0C8] shadow-[0_8px_16px_rgba(18,54,34,0.14)]'
              }`
            : ''
        } ${isSpeaking ? 'ring-2 ring-amber-400/80' : ''}`}
      >
        <WordObjectArtwork
          kind={word.objectKind}
          alt={word.meanings.en}
          size={objectSize}
        />
      </motion.div>

      {/* Contact Shadow + Sculpted Mini Marble-and-Gold Plinth */}
      <div
        aria-hidden="true"
        className={`relative z-10 flex flex-col items-center pointer-events-none -mt-1.5 ${plinthWidth}`}
      >
        <motion.div
          key={`mps_${state}_${bounceNonce}`}
          animate={
            prefersReducedMotion
              ? { scaleX: 1, opacity: 0.32 }
              : state === 'correct' || bounceNonce > 0
              ? { scaleX: [1, 0.7, 1.06, 1], opacity: [0.34, 0.16, 0.38, 0.32] }
              : { scaleX: 1, opacity: 0.32 }
          }
          transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-20 -mb-2 w-3/5 h-2 rounded-full bg-[#0F3824]/35 dark:bg-black/65 blur-[2.5px]"
        />

        <svg
          viewBox="0 0 180 48"
          className="w-full h-auto drop-shadow-[0_6px_10px_rgba(14,50,30,0.16)] dark:drop-shadow-[0_6px_12px_rgba(0,0,0,0.45)]"
        >
          <defs>
            <linearGradient id={`${uid}_side`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor={state === 'correct' ? '#15803D' : '#14532D'} />
              <stop offset="45%" stopColor={state === 'correct' ? '#22C55E' : '#1E6F40'} />
              <stop offset="100%" stopColor="#0C311B" />
            </linearGradient>
            <radialGradient id={`${uid}_top`} cx="50%" cy="38%" r="60%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="65%" stopColor="#F7EFE0" />
              <stop offset="100%" stopColor="#E6D7B6" />
            </radialGradient>
            <linearGradient id={`${uid}_gold`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#C99B35" />
              <stop offset="42%" stopColor="#FDE68A" />
              <stop offset="100%" stopColor="#B88725" />
            </linearGradient>
          </defs>
          <ellipse cx="90" cy="41" rx="76" ry="6" fill="#0B2E1B" opacity="0.16" />
          <path
            d="M22 28 L22 35 C22 41 52 45 90 45 C128 45 158 41 158 35 L158 28 Z"
            fill={`url(#${uid}_gold)`}
          />
          <path
            d="M27 16 L27 31 C27 37 55 41 90 41 C125 41 153 37 153 31 L153 16 Z"
            fill={`url(#${uid}_side)`}
          />
          <ellipse cx="90" cy="17" rx="64" ry="12" fill={`url(#${uid}_gold)`} />
          <ellipse cx="90" cy="15.5" rx="60" ry="10.2" fill={`url(#${uid}_top)`} />
        </svg>
      </div>
    </div>
  );
};

