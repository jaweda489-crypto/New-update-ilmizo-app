import React, { useEffect, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Sparkles, Star, Trophy } from 'lucide-react';

export type CelebrationIntensity = 'step' | 'grand';

export type CelebrationParticleShape =
  | 'star'
  | 'rub_star'
  | 'crescent'
  | 'ribbon'
  | 'confetti'
  | 'diamond';

export interface CelebrationParticle {
  id: string;
  layer: 'shower' | 'cannon_left' | 'cannon_right';
  shape: CelebrationParticleShape;
  color: string;
  size: number;
  startXPercent: number;
  driftX: number;
  swayX: number;
  peakYOffset: number;
  endYVh: number;
  rotateStart: number;
  rotateEnd: number;
  delay: number;
  duration: number;
}

export interface QuestStarsShowerCelebrationProps {
  visible: boolean;
  burstId: number;
  intensity?: CelebrationIntensity;
  overlayOnly?: boolean;
  title?: string;
  subtitle?: string;
  starsEarned?: number;
  autoDismissMs?: number;
  onDismiss?: () => void;
}

const CELEBRATION_PALETTE = [
  '#F59E0B', // Warm Gold
  '#FDE047', // Bright Sun Gold
  '#22C55E', // Mint Leaf Green
  '#34D399', // Soft Emerald Mint
  '#14532D', // Deep Emerald
  '#38BDF8', // Playful Sky
  '#FB7185', // Cheerful Coral
  '#FEF08A', // Pale Starlight
];

const STAR_PALETTE = ['#F59E0B', '#FDE047', '#FBBF24', '#FEF08A', '#34D399'];

function seededUnit(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

/**
 * Deterministically builds a playful multi-layer mix of falling golden stars,
 * Islamic 8-point geometric stars, crescents, and twin confetti cannons.
 */
export function generateCelebrationParticles(
  burstId: number,
  intensity: CelebrationIntensity = 'step'
): CelebrationParticle[] {
  const showerCount = intensity === 'grand' ? 28 : 16;
  const cannonPerSide = intensity === 'grand' ? 14 : 8;
  const particles: CelebrationParticle[] = [];

  // Layer 1: Top-down Stars & Crescent Shower across the full viewport canopy
  for (let i = 0; i < showerCount; i++) {
    const baseSeed = burstId * 97 + i * 13 + 7;
    const u1 = seededUnit(baseSeed);
    const u2 = seededUnit(baseSeed + 1);
    const u3 = seededUnit(baseSeed + 2);
    const u4 = seededUnit(baseSeed + 3);

    const shapePool: CelebrationParticleShape[] =
      i % 5 === 0
        ? ['rub_star']
        : i % 7 === 0
        ? ['crescent']
        : i % 3 === 0
        ? ['confetti']
        : ['star'];
    const shape = shapePool[0];
    const isStarLike = shape === 'star' || shape === 'rub_star' || shape === 'crescent';

    const spreadSlot = ((i + 0.5) / showerCount) * 92 + 4;
    const jitter = (u1 - 0.5) * 6;
    const startXPercent = Math.max(3, Math.min(97, spreadSlot + jitter));

    particles.push({
      id: `shower-${burstId}-${i}`,
      layer: 'shower',
      shape,
      color: isStarLike
        ? STAR_PALETTE[i % STAR_PALETTE.length]
        : CELEBRATION_PALETTE[i % CELEBRATION_PALETTE.length],
      size: isStarLike ? 16 + Math.round(u2 * 14) : 10 + Math.round(u2 * 8),
      startXPercent,
      driftX: Math.round((u3 - 0.5) * 70),
      swayX: Math.round(18 + u4 * 26) * (i % 2 === 0 ? 1 : -1),
      peakYOffset: 0,
      endYVh: 108 + Math.round(u2 * 12),
      rotateStart: Math.round((u1 - 0.5) * 60),
      rotateEnd: Math.round((u3 > 0.5 ? 1 : -1) * (240 + u4 * 280)),
      delay: Number((u1 * (intensity === 'grand' ? 0.65 : 0.42)).toFixed(2)),
      duration: Number((1.95 + u2 * 1.15).toFixed(2)),
    });
  }

  // Layer 2 & 3: Twin celebratory confetti cannons bursting from bottom-left & bottom-right
  const cannonShapes: CelebrationParticleShape[] = [
    'ribbon',
    'confetti',
    'star',
    'diamond',
    'crescent',
  ];

  (['cannon_left', 'cannon_right'] as const).forEach((side, sideIdx) => {
    const dir = side === 'cannon_left' ? 1 : -1;
    for (let i = 0; i < cannonPerSide; i++) {
      const baseSeed = burstId * 131 + sideIdx * 53 + i * 19 + 3;
      const u1 = seededUnit(baseSeed);
      const u2 = seededUnit(baseSeed + 1);
      const u3 = seededUnit(baseSeed + 2);
      const u4 = seededUnit(baseSeed + 3);

      const shape = cannonShapes[(i + sideIdx) % cannonShapes.length];
      particles.push({
        id: `${side}-${burstId}-${i}`,
        layer: side,
        shape,
        color: CELEBRATION_PALETTE[(i + sideIdx * 3) % CELEBRATION_PALETTE.length],
        size: shape === 'star' || shape === 'crescent' ? 15 + Math.round(u1 * 10) : 10 + Math.round(u1 * 7),
        startXPercent: side === 'cannon_left' ? 8 + u2 * 12 : 80 + u2 * 12,
        driftX: Math.round(dir * (90 + u1 * 190)),
        swayX: Math.round(dir * (14 + u3 * 22)),
        peakYOffset: -Math.round(240 + u2 * 220),
        endYVh: 36,
        rotateStart: Math.round((u4 - 0.5) * 90),
        rotateEnd: Math.round(dir * (300 + u3 * 360)),
        delay: Number((0.03 + u4 * 0.24).toFixed(2)),
        duration: Number((1.65 + u2 * 0.85).toFixed(2)),
      });
    }
  });

  return particles;
}

const ParticleGlyph: React.FC<{ shape: CelebrationParticleShape; color: string; size: number }> = ({
  shape,
  color,
  size,
}) => {
  if (shape === 'star') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M12 2.2l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17l-5.9 3.2 1.2-6.5L2.5 9.1l6.6-.9L12 2.2z"
          fill={color}
          stroke="#FFFFFF"
          strokeWidth="0.9"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (shape === 'rub_star') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
        <rect
          x="5"
          y="5"
          width="14"
          height="14"
          rx="1.5"
          fill={color}
          opacity="0.95"
        />
        <rect
          x="5"
          y="5"
          width="14"
          height="14"
          rx="1.5"
          transform="rotate(45 12 12)"
          fill={color}
          stroke="#FFFFFF"
          strokeWidth="0.8"
        />
        <circle cx="12" cy="12" r="2.4" fill="#FFFFFF" opacity="0.9" />
      </svg>
    );
  }

  if (shape === 'crescent') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M16.8 14.9A7.2 7.2 0 0 1 9.1 7.2c0-1.4.4-2.7 1.1-3.8A8.2 8.2 0 1 0 20.6 13.8c-1.1.7-2.4 1.1-3.8 1.1z"
          fill={color}
        />
      </svg>
    );
  }

  if (shape === 'ribbon') {
    return (
      <span
        aria-hidden="true"
        className="block rounded-full shadow-2xs"
        style={{
          width: Math.max(6, Math.round(size * 0.45)),
          height: Math.max(14, Math.round(size * 1.45)),
          backgroundColor: color,
        }}
      />
    );
  }

  if (shape === 'diamond') {
    return (
      <span
        aria-hidden="true"
        className="block rounded-[2px]"
        style={{
          width: Math.max(8, Math.round(size * 0.72)),
          height: Math.max(8, Math.round(size * 0.72)),
          backgroundColor: color,
          transform: 'rotate(45deg)',
        }}
      />
    );
  }

  // Classic playful confetti rectangle
  return (
    <span
      aria-hidden="true"
      className="block rounded-[3px]"
      style={{
        width: Math.max(8, Math.round(size * 0.85)),
        height: Math.max(5, Math.round(size * 0.55)),
        backgroundColor: color,
      }}
    />
  );
};

export const QuestStarsShowerCelebration: React.FC<QuestStarsShowerCelebrationProps> = ({
  visible,
  burstId,
  intensity = 'step',
  overlayOnly = false,
  title = 'MashaAllah!',
  subtitle,
  starsEarned,
  autoDismissMs,
  onDismiss,
}) => {
  const prefersReducedMotion = useReducedMotion();

  const particles = useMemo(
    () => (prefersReducedMotion ? [] : generateCelebrationParticles(burstId, intensity)),
    [burstId, intensity, prefersReducedMotion]
  );

  // Auto-dismiss cleanly so the child's flow is never blocked
  useEffect(() => {
    if (!visible || !onDismiss) return;
    const ms = autoDismissMs ?? (intensity === 'grand' ? 3800 : 2800);
    if (ms <= 0) return;
    const timer = window.setTimeout(() => {
      onDismiss();
    }, ms);
    return () => window.clearTimeout(timer);
  }, [visible, burstId, autoDismissMs, intensity, onDismiss]);

  // Escape key dismiss when interactive banner is open
  useEffect(() => {
    if (!visible || overlayOnly || !onDismiss) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onDismiss();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [visible, overlayOnly, onDismiss]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {visible && (
        <motion.div
          key={`quest-stars-shower-${burstId}`}
          role="status"
          aria-live="polite"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className={`fixed inset-0 z-[120] overflow-hidden ${
            overlayOnly ? 'pointer-events-none' : 'pointer-events-auto flex items-center justify-center p-5'
          }`}
        >
          {/* Soft translucent scrim only when showing the interactive celebration card */}
          {!overlayOnly && (
            <motion.div
              aria-hidden="true"
              onClick={onDismiss}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-[#072617]/45 backdrop-blur-[2px]"
            />
          )}

          {/* Layer 1–3: Confetti & Golden Stars Shower (compositor-only transforms) */}
          {!prefersReducedMotion && (
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
              {particles.map((p) => {
                if (p.layer === 'shower') {
                  return (
                    <motion.div
                      key={p.id}
                      initial={{
                        opacity: 0,
                        x: 0,
                        y: '-8vh',
                        scale: 0.45,
                        rotate: p.rotateStart,
                      }}
                      animate={{
                        opacity: [0, 1, 1, 0.9, 0],
                        x: [0, p.swayX, -p.swayX * 0.65, p.driftX],
                        y: ['-8vh', '30vh', '72vh', `${p.endYVh}vh`],
                        scale: [0.45, 1.15, 1, 0.85],
                        rotate: [p.rotateStart, p.rotateEnd],
                      }}
                      transition={{
                        duration: p.duration,
                        delay: p.delay,
                        ease: [0.22, 0.61, 0.36, 1],
                      }}
                      className="absolute top-0 will-change-transform"
                      style={{ left: `${p.startXPercent}%` }}
                    >
                      <ParticleGlyph shape={p.shape} color={p.color} size={p.size} />
                    </motion.div>
                  );
                }

                // Twin Bottom-Corner Confetti & Star Cannons
                return (
                  <motion.div
                    key={p.id}
                    initial={{
                      opacity: 0,
                      x: 0,
                      y: 0,
                      scale: 0.35,
                      rotate: p.rotateStart,
                    }}
                    animate={{
                      opacity: [0, 1, 1, 0],
                      x: [0, p.driftX * 0.62, p.driftX + p.swayX],
                      y: [0, p.peakYOffset, p.peakYOffset * 0.45 + 160],
                      scale: [0.35, 1.2, 1, 0.72],
                      rotate: [p.rotateStart, p.rotateEnd],
                    }}
                    transition={{
                      duration: p.duration,
                      delay: p.delay,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="absolute bottom-4 will-change-transform"
                    style={{ left: `${p.startXPercent}%` }}
                  >
                    <ParticleGlyph shape={p.shape} color={p.color} size={p.size} />
                  </motion.div>
                );
              })}
            </div>
          )}

          {/* Rewarding Emerald-Gold Storybook Quest Celebration Card */}
          {!overlayOnly && (
            <motion.div
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.78, y: 24 }}
              animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.9, y: 12 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0.16 }
                  : { type: 'spring', stiffness: 360, damping: 22 }
              }
              className="relative z-10 w-full max-w-[330px] rounded-[28px] bg-gradient-to-b from-[#0E3F24] via-[#14532D] to-[#0B331E] border-2 border-[#DFB958] px-6 py-6 text-center text-white shadow-[0_24px_60px_rgba(6,36,20,0.55)]"
            >
              {/* Playful 3-Star Bouncing Crown */}
              <div className="relative mx-auto mb-3 flex h-16 w-40 items-center justify-center">
                {!prefersReducedMotion && (
                  <motion.div
                    aria-hidden="true"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
                    className="absolute h-20 w-20 rounded-full border-2 border-dashed border-[#FDE047]/40"
                  />
                )}

                <motion.div
                  initial={prefersReducedMotion ? { opacity: 1 } : { scale: 0, rotate: -25 }}
                  animate={{ scale: 1, rotate: -14 }}
                  transition={{ delay: 0.08, type: 'spring', stiffness: 420, damping: 16 }}
                  className="mr-1.5 text-[#FDE047] drop-shadow-sm"
                >
                  <Star className="h-7 w-7 fill-current" />
                </motion.div>

                <motion.div
                  initial={prefersReducedMotion ? { opacity: 1 } : { scale: 0, y: 12 }}
                  animate={{ scale: 1, y: -4 }}
                  transition={{ delay: 0.14, type: 'spring', stiffness: 380, damping: 14 }}
                  className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-b from-[#FDE073] via-[#F5B935] to-[#E5A31E] text-[#112A1E] shadow-lg ring-4 ring-[#FDE073]/30"
                >
                  {intensity === 'grand' ? (
                    <Trophy className="h-7 w-7" />
                  ) : (
                    <Star className="h-8 w-8 fill-current" />
                  )}
                </motion.div>

                <motion.div
                  initial={prefersReducedMotion ? { opacity: 1 } : { scale: 0, rotate: 25 }}
                  animate={{ scale: 1, rotate: 14 }}
                  transition={{ delay: 0.2, type: 'spring', stiffness: 420, damping: 16 }}
                  className="ml-1.5 text-[#FDE047] drop-shadow-sm"
                >
                  <Star className="h-7 w-7 fill-current" />
                </motion.div>
              </div>

              <h2 className="text-xl font-extrabold tracking-tight text-[#FEF08A]">{title}</h2>

              {subtitle && (
                <p className="mt-1.5 text-sm font-bold text-emerald-50/95 leading-snug">
                  {subtitle}
                </p>
              )}

              {typeof starsEarned === 'number' && starsEarned > 0 && (
                <motion.div
                  initial={prefersReducedMotion ? { opacity: 1 } : { scale: 0.7, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.22, type: 'spring', stiffness: 400, damping: 18 }}
                  className="mt-3.5 inline-flex items-center gap-1.5 rounded-full bg-white/12 border border-[#FDE073]/55 px-4 py-1.5 text-sm font-extrabold text-[#FDE68A] tabular-nums"
                >
                  <Sparkles className="h-4 w-4 text-[#FDE047]" />
                  <span>+{starsEarned} Stars Earned!</span>
                </motion.div>
              )}

              {onDismiss && (
                <button
                  type="button"
                  onClick={onDismiss}
                  className="mt-5 w-full min-h-[48px] rounded-2xl bg-gradient-to-b from-[#FDE073] via-[#F5B935] to-[#E5A31E] text-[#112A1E] font-extrabold text-sm shadow-md active:scale-[0.97] transition whitespace-nowrap"
                >
                  Yay! Keep Going
                </button>
              )}
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};
