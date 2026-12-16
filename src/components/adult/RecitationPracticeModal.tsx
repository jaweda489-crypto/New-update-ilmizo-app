import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { audioManager } from '../../services/audioManager';
import { UserProfile } from '../../types/ilmizo';
import { RecitationPracticeStudio } from './RecitationPracticeStudio';

interface RecitationPracticeModalProps {
  open: boolean;
  onClose: () => void;
  user: UserProfile;
  initialSurahNumber?: number;
}

/**
 * Full-Screen Distraction-Free Recitation Practice Modal
 * Wraps RecitationPracticeStudio in an AnimatePresence portal overlay and notifies
 * AdultModeView to hide main app navigation while open.
 */
export const RecitationPracticeModal: React.FC<RecitationPracticeModalProps> = ({
  open,
  onClose,
  user,
  initialSurahNumber = 1,
}) => {
  const prefersReducedMotion = useReducedMotion();

  // Hide main app navigation, lock body scroll, and support Escape while open
  useEffect(() => {
    if (typeof window === 'undefined') return;
    window.dispatchEvent(
      new CustomEvent('ilmizo:recitation-studio-visibility', { detail: { open } })
    );

    if (!open) return;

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
      window.dispatchEvent(
        new CustomEvent('ilmizo:recitation-studio-visibility', { detail: { open: false } })
      );
    };
  }, [open, onClose]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          key="recitation-practice-modal"
          role="dialog"
          aria-modal="true"
          aria-label="Blind Recitation Practice Studio"
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.985 }}
          animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.985 }}
          transition={{ duration: prefersReducedMotion ? 0.12 : 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[90] w-screen h-dvh max-h-dvh bg-[var(--bg-app)] text-[var(--text-primary)] overflow-hidden"
        >
          <RecitationPracticeStudio
            onClose={onClose}
            user={user}
            initialSurahNumber={initialSurahNumber}
          />
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};
