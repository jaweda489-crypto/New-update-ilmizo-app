import React from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Award, Sparkles, Star } from 'lucide-react';

interface CelebrationBurstProps {
  visible: boolean;
  title?: string;
  subtitle?: string;
}

const CONFETTI_OFFSETS = [
  { x: -72, y: -56, rotate: -25, color: 'text-amber-300', delay: 0.02 },
  { x: 68, y: -62, rotate: 28, color: 'text-emerald-300', delay: 0.04 },
  { x: -92, y: 8, rotate: -40, color: 'text-amber-400', delay: 0.06 },
  { x: 88, y: 12, rotate: 35, color: 'text-emerald-200', delay: 0.05 },
  { x: -46, y: -88, rotate: -14, color: 'text-yellow-300', delay: 0.03 },
  { x: 52, y: -90, rotate: 18, color: 'text-amber-200', delay: 0.07 },
];

const SHOWER_CONFETTI = [
  { left: 8, drift: 22, color: '#FDE047', delay: 0.02, duration: 1.55, star: true },
  { left: 18, drift: -18, color: '#22C55E', delay: 0.08, duration: 1.65, star: false },
  { left: 28, drift: 26, color: '#F59E0B', delay: 0.04, duration: 1.5, star: true },
  { left: 39, drift: -24, color: '#38BDF8', delay: 0.12, duration: 1.7, star: false },
  { left: 50, drift: 16, color: '#FEF08A', delay: 0.03, duration: 1.6, star: true },
  { left: 61, drift: -20, color: '#FB7185', delay: 0.1, duration: 1.65, star: false },
  { left: 72, drift: 24, color: '#FDE047', delay: 0.05, duration: 1.55, star: true },
  { left: 82, drift: -18, color: '#34D399', delay: 0.14, duration: 1.7, star: false },
  { left: 91, drift: -12, color: '#F59E0B', delay: 0.06, duration: 1.6, star: true },
];

export const CelebrationBurst: React.FC<CelebrationBurstProps> = ({
  visible,
  title = 'MashaAllah!',
  subtitle,
}) => {
  const prefersReduced = useReducedMotion();

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, scale: prefersReduced ? 1 : 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: prefersReduced ? 1 : 0.92 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center p-4 overflow-hidden"
        >
          {!prefersReduced && (
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
              {SHOWER_CONFETTI.map((p, idx) => (
                <motion.span
                  key={idx}
                  initial={{ opacity: 0, x: 0, y: '-6vh', rotate: 0, scale: 0.6 }}
                  animate={{
                    opacity: [0, 1, 1, 0],
                    x: [0, p.drift, -p.drift * 0.5],
                    y: ['-6vh', '45vh', '98vh'],
                    rotate: [0, idx % 2 === 0 ? 260 : -260],
                    scale: [0.6, 1.1, 0.8],
                  }}
                  transition={{ duration: p.duration, delay: p.delay, ease: 'easeOut' }}
                  className="absolute top-0 will-change-transform"
                  style={{ left: `${p.left}%`, color: p.color }}
                >
                  {p.star ? (
                    <Star className="w-5 h-5 fill-current" />
                  ) : (
                    <span
                      className="block w-2.5 h-3.5 rounded-[3px]"
                      style={{ backgroundColor: p.color }}
                    />
                  )}
                </motion.span>
              ))}
            </div>
          )}

          <div className="relative rounded-3xl bg-[#0F3826]/95 border-2 border-[#D4AF37] px-6 py-4 text-center text-white shadow-2xl backdrop-blur-xs max-w-xs w-full">
            {!prefersReduced &&
              CONFETTI_OFFSETS.map((item, idx) => (
                <motion.span
                  key={idx}
                  initial={{ opacity: 0, x: 0, y: 0, scale: 0.4, rotate: 0 }}
                  animate={{
                    opacity: [0, 1, 0],
                    x: item.x,
                    y: item.y,
                    scale: [0.5, 1.15, 0.7],
                    rotate: item.rotate,
                  }}
                  transition={{ duration: 0.9, delay: item.delay, ease: 'easeOut' }}
                  className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 ${item.color}`}
                >
                  {idx % 2 === 0 ? (
                    <Star className="w-5 h-5 fill-current" />
                  ) : (
                    <Sparkles className="w-4 h-4" />
                  )}
                </motion.span>
              ))}

            <div className="w-12 h-12 rounded-2xl bg-amber-400 text-emerald-950 flex items-center justify-center mx-auto mb-2 shadow-sm">
              <Award className="w-6 h-6" />
            </div>
            <p className="text-base font-extrabold text-amber-300">{title}</p>
            {subtitle && (
              <p className="text-xs font-semibold text-emerald-50/90 mt-1 leading-snug">
                {subtitle}
              </p>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
