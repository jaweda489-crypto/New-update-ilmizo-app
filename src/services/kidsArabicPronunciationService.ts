import { normalizeArabicTextForMatch } from '../engines/kidsLearningEngines';
import type { LanguageCode } from '../types/ilmizo';

export type KidsPronunciationMatchTier = 'great' | 'almost' | 'try_again';
export type KidsPronunciationSource = 'on_device' | 'ai_coach' | 'self_check';

export interface KidsPronunciationEvaluation {
  source: KidsPronunciationSource;
  matchTier: KidsPronunciationMatchTier;
  score: number;
  heardArabic: string;
  kidPraise: string;
  gentleTip: string;
}

export interface BrowserSpeechRecognitionEvent {
  results: ArrayLike<{
    isFinal?: boolean;
    0?: { transcript?: string; confidence?: number };
  }>;
}

export interface BrowserSpeechRecognitionInstance {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((event: BrowserSpeechRecognitionEvent) => void) | null;
  onerror: ((event: { error?: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort?: () => void;
}

export function getBrowserSpeechRecognitionCtor():
  | (new () => BrowserSpeechRecognitionInstance)
  | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as {
    SpeechRecognition?: new () => BrowserSpeechRecognitionInstance;
    webkitSpeechRecognition?: new () => BrowserSpeechRecognitionInstance;
  };
  return w.SpeechRecognition || w.webkitSpeechRecognition || null;
}

function levenshteinDistance(a: string, b: string): number {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;

  const prev = new Array<number>(b.length + 1);
  const curr = new Array<number>(b.length + 1);
  for (let j = 0; j <= b.length; j++) prev[j] = j;

  for (let i = 1; i <= a.length; i++) {
    curr[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
    }
    for (let j = 0; j <= b.length; j++) prev[j] = curr[j];
  }
  return prev[b.length];
}

function stripOptionalArabicPrefix(word: string): string {
  // Children or speech recognizers often add "ال" (Al-) before a noun (e.g. الكتاب vs كتاب)
  if (word.startsWith('ال') && word.length >= 4) {
    return word.slice(2);
  }
  return word;
}

/**
 * Deterministic instant scorer for on-device Arabic speech transcripts (`ar-SA`).
 * Handles harakat stripping, optional "ال" prefix, tanween/pausal endings, and child-friendly edit tolerance.
 */
export function scoreSingleArabicWordTranscript(params: {
  targetArabic: string;
  targetPlain?: string;
  spokenTranscript: string;
  transliteration?: string;
}): KidsPronunciationEvaluation {
  const targetNorm = stripOptionalArabicPrefix(
    normalizeArabicTextForMatch(params.targetPlain || params.targetArabic).replace(/\s+/g, '')
  );
  const rawSpoken = (params.spokenTranscript || '').trim();
  const spokenNormFull = normalizeArabicTextForMatch(rawSpoken);

  if (!targetNorm || !spokenNormFull) {
    return {
      source: 'on_device',
      matchTier: 'try_again',
      score: 0,
      heardArabic: rawSpoken,
      kidPraise: 'Let’s listen and try together!',
      gentleTip: params.transliteration
        ? `Tap Hear Again and say “${params.transliteration}” clearly.`
        : 'Tap Hear Again and speak clearly near the mic.',
    };
  }

  const tokens = spokenNormFull
    .split(/\s+/)
    .map((t) => stripOptionalArabicPrefix(t))
    .filter(Boolean);

  // Also test joined transcript in case recognizer inserted a space
  const candidates = Array.from(new Set([...tokens, stripOptionalArabicPrefix(spokenNormFull.replace(/\s+/g, ''))]));

  let bestScore = 0;
  for (const cand of candidates) {
    if (!cand) continue;
    if (cand === targetNorm || cand.includes(targetNorm) || (targetNorm.length >= 3 && targetNorm.includes(cand) && cand.length >= targetNorm.length - 1)) {
      bestScore = 100;
      break;
    }
    const dist = levenshteinDistance(targetNorm, cand);
    const maxLen = Math.max(targetNorm.length, cand.length, 1);
    const sim = Math.max(0, Math.round(((maxLen - dist) / maxLen) * 100));
    if (sim > bestScore) bestScore = sim;
  }

  if (bestScore >= 72) {
    return {
      source: 'on_device',
      matchTier: 'great',
      score: Math.max(85, bestScore),
      heardArabic: rawSpoken,
      kidPraise: 'Mashallah! Clear Arabic!',
      gentleTip: params.transliteration
        ? `Lovely pronunciation of ${params.transliteration}!`
        : 'Lovely pronunciation!',
    };
  }

  if (bestScore >= 48) {
    return {
      source: 'on_device',
      matchTier: 'almost',
      score: bestScore,
      heardArabic: rawSpoken,
      kidPraise: 'Almost there, great try!',
      gentleTip: params.transliteration
        ? `So close! Listen once and say “${params.transliteration}” slowly.`
        : 'So close! Listen once and say each syllable slowly.',
    };
  }

  return {
    source: 'on_device',
    matchTier: 'try_again',
    score: bestScore,
    heardArabic: rawSpoken,
    kidPraise: 'Let’s listen and try again!',
    gentleTip: params.transliteration
      ? `Tap Hear Again and try saying “${params.transliteration}”.`
      : 'Tap Hear Again and try saying the Arabic word clearly.',
  };
}

function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      const commaIdx = result.indexOf(',');
      if (commaIdx === -1) {
        reject(new Error('Could not read recorded voice clip.'));
        return;
      }
      resolve(result.slice(commaIdx + 1));
    };
    reader.onerror = () => reject(new Error('Could not encode recorded voice clip.'));
    reader.readAsDataURL(blob);
  });
}

function mapLanguageToCoachCode(language: LanguageCode): string {
  if (language === 'hi' || language === 'ur' || language === 'hinglish' || language === 'ar') {
    return language;
  }
  return 'en';
}

export async function evaluateKidsArabicWordAudio(params: {
  audioBlob: Blob;
  targetArabic: string;
  targetPlain: string;
  transliteration: string;
  meaning: string;
  uiLanguage: LanguageCode;
  childAge: number;
}): Promise<{ ok: true; result: KidsPronunciationEvaluation } | { ok: false; error: string }> {
  try {
    if (!params.audioBlob || params.audioBlob.size < 400) {
      return { ok: false, error: 'Recording was too short. Try speaking a bit closer to the mic.' };
    }
    const audioBase64 = await blobToBase64(params.audioBlob);
    const mimeType = (params.audioBlob.type || 'audio/webm').split(';')[0] || 'audio/webm';

    const response = await fetch('/api/ai/kids-word-pronunciation', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        audioBase64,
        mimeType,
        targetArabic: params.targetArabic,
        targetPlain: params.targetPlain,
        transliteration: params.transliteration,
        meaning: params.meaning,
        uiLanguage: mapLanguageToCoachCode(params.uiLanguage),
        childAge: params.childAge,
      }),
    });

    const data = (await response.json().catch(() => null)) as {
      ok?: boolean;
      error?: string;
      result?: {
        matchTier: KidsPronunciationMatchTier;
        score: number;
        heardArabic: string;
        kidPraise: string;
        gentleTip: string;
      };
    } | null;

    if (!response.ok || !data?.ok || !data.result) {
      return {
        ok: false,
        error:
          data?.error ||
          'AI Pronunciation Coach needs an internet connection — say it aloud and continue!',
      };
    }

    return {
      ok: true,
      result: {
        source: 'ai_coach',
        matchTier: data.result.matchTier,
        score: data.result.score,
        heardArabic: data.result.heardArabic,
        kidPraise: data.result.kidPraise,
        gentleTip: data.result.gentleTip,
      },
    };
  } catch {
    return {
      ok: false,
      error: 'Could not reach Pronunciation Coach right now — tap "I Said It Out Loud!" anytime.',
    };
  }
}
