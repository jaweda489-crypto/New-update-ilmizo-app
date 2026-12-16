import type { WordObjectKind } from '../../../data/arabicWordAdventureData';

let sharedCtx: AudioContext | null = null;

function getAudioCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  if (!sharedCtx) {
    sharedCtx = new Ctor();
  }
  if (sharedCtx.state === 'suspended') {
    void sharedCtx.resume().catch(() => {});
  }
  return sharedCtx;
}

/**
 * Plays a gentle, kid-friendly tactile micro-sound when tapping a 3D object
 * (water droplet plop, celesta sparkle, wooden marimba tap, cheerful chirp).
 * 100% Web Audio synthesized (zero external URLs, safe offline, never throws).
 */
export function playTactileObjectSound(kind: WordObjectKind, isMuted = false): void {
  if (isMuted) return;
  try {
    const ctx = getAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;

    const playTone = (
      startFreq: number,
      endFreq: number,
      startOffset: number,
      duration: number,
      type: OscillatorType = 'sine',
      peakGain = 0.08
    ) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(startFreq, now + startOffset);
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + startOffset + duration);

      gain.gain.setValueAtTime(0.0001, now + startOffset);
      gain.gain.linearRampToValueAtTime(peakGain, now + startOffset + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + startOffset + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + startOffset);
      osc.stop(now + startOffset + duration + 0.02);
    };

    if (kind === 'water' || kind === 'rain' || kind === 'sea' || kind === 'river' || kind === 'wudu') {
      // Soft water droplet plop
      playTone(320, 740, 0, 0.14, 'sine', 0.09);
      playTone(540, 960, 0.07, 0.11, 'sine', 0.05);
      return;
    }

    if (kind === 'star' || kind === 'moon' || kind === 'sun' || kind === 'lantern' || kind === 'light' || kind === 'crescent') {
      // Bright celesta twinkle
      playTone(784, 784, 0, 0.18, 'triangle', 0.07);
      playTone(1046.5, 1046.5, 0.07, 0.22, 'sine', 0.07);
      return;
    }

    if (kind === 'cat' || kind === 'bird' || kind === 'bee' || kind === 'butterfly' || kind === 'lion' || kind === 'elephant' || kind === 'camel' || kind === 'fish') {
      // Playful friendly pop-chirp
      playTone(460, 680, 0, 0.11, 'triangle', 0.08);
      playTone(680, 880, 0.08, 0.12, 'sine', 0.06);
      return;
    }

    if (kind === 'door' || kind === 'house' || kind === 'masjid' || kind === 'kaaba' || kind === 'book' || kind === 'quran') {
      // Warm wooden marimba note
      playTone(392, 370, 0, 0.12, 'triangle', 0.09);
      playTone(523.25, 510, 0.09, 0.15, 'sine', 0.07);
      return;
    }

    // Default crisp soft bubble pop
    playTone(520, 720, 0, 0.12, 'sine', 0.075);
  } catch {
    // Non-critical micro-sound; fail silently if audio context blocked
  }
}

/**
 * Plays a short happy "sticker unlocked" ascending fanfare chime.
 */
export function playStickerUnlockFanfare(isMuted = false): void {
  if (isMuted) return;
  try {
    const ctx = getAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      const t = now + i * 0.075;
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(0.09, t + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.3);
    });
  } catch {
    // Ignore safely
  }
}
