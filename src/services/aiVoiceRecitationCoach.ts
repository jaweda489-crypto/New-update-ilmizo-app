import type { LanguageCode } from '../types/ilmizo';
import { blobToBase64, resolveApiEndpoint } from './studioAudioAndTajweedService';

export type RecitationWordVerdictStatus =
  | 'correct'
  | 'harakat_issue'
  | 'makhraj_issue'
  | 'mistake'
  | 'unreached';

export interface RecitationWordVerdict {
  index: number;
  expectedWord: string;
  status: RecitationWordVerdictStatus;
  note: string;
}

export interface AiRecitationCoachResult {
  heardArabic: string;
  matchedPrefixCount: number;
  lockedWordIndex: number;
  lockedWordIssue: string;
  overallScore: number;
  tajweedTip: string;
  encouragement: string;
  wordVerdicts: RecitationWordVerdict[];
}

export interface WeakAyahRecord {
  key: string;
  surahNumber: number;
  surahName: string;
  ayahNumber: number;
  mistakeCount: number;
  streakClean: number;
  lastIssue: string;
  updatedAtIso: string;
}

export const WEAK_AYAH_STORAGE_KEY = 'ilmizo_weak_ayahs_v1';
const MAX_WEAK_AYAH_RECORDS = 40;
const CLEAN_PASSES_TO_MASTER = 2;
const MAX_AUDIO_BLOB_BYTES = 7 * 1024 * 1024;

export function buildWeakAyahKey(surahNumber: number, ayahNumber: number): string {
  return `${surahNumber}:${ayahNumber}`;
}

function getStorageSafe(): Storage | null {
  try {
    if (typeof globalThis !== 'undefined' && 'localStorage' in globalThis && globalThis.localStorage) {
      return globalThis.localStorage;
    }
  } catch {
    // ignore storage access errors
  }
  return null;
}

function sortWeakAyahs(records: WeakAyahRecord[]): WeakAyahRecord[] {
  return [...records].sort((a, b) => {
    if (b.mistakeCount !== a.mistakeCount) return b.mistakeCount - a.mistakeCount;
    return b.updatedAtIso.localeCompare(a.updatedAtIso);
  });
}

function saveWeakAyahRecords(records: WeakAyahRecord[]): WeakAyahRecord[] {
  const sorted = sortWeakAyahs(records).slice(0, MAX_WEAK_AYAH_RECORDS);
  const storage = getStorageSafe();
  if (storage) {
    try {
      storage.setItem(WEAK_AYAH_STORAGE_KEY, JSON.stringify(sorted));
    } catch {
      // ignore quota errors
    }
  }
  return sorted;
}

export function loadWeakAyahRecords(): WeakAyahRecord[] {
  const storage = getStorageSafe();
  if (!storage) return [];
  try {
    const raw = storage.getItem(WEAK_AYAH_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    const valid: WeakAyahRecord[] = [];
    for (const item of parsed) {
      if (!item || typeof item !== 'object') continue;
      const r = item as Partial<WeakAyahRecord>;
      if (
        typeof r.surahNumber === 'number' &&
        typeof r.ayahNumber === 'number' &&
        typeof r.surahName === 'string'
      ) {
        valid.push({
          key: typeof r.key === 'string' ? r.key : buildWeakAyahKey(r.surahNumber, r.ayahNumber),
          surahNumber: r.surahNumber,
          surahName: r.surahName,
          ayahNumber: r.ayahNumber,
          mistakeCount: Math.max(1, Math.round(Number(r.mistakeCount) || 1)),
          streakClean: Math.max(0, Math.round(Number(r.streakClean) || 0)),
          lastIssue: typeof r.lastIssue === 'string' ? r.lastIssue : '',
          updatedAtIso:
            typeof r.updatedAtIso === 'string' ? r.updatedAtIso : new Date().toISOString(),
        });
      }
    }
    return sortWeakAyahs(valid);
  } catch {
    return [];
  }
}

export function recordWeakAyahMistake(params: {
  surahNumber: number;
  surahName: string;
  ayahNumber: number;
  issue?: string;
}): WeakAyahRecord[] {
  const key = buildWeakAyahKey(params.surahNumber, params.ayahNumber);
  const existing = loadWeakAyahRecords();
  const nowIso = new Date().toISOString();
  const idx = existing.findIndex((r) => r.key === key);

  if (idx >= 0) {
    const prev = existing[idx];
    existing[idx] = {
      ...prev,
      surahName: params.surahName || prev.surahName,
      mistakeCount: prev.mistakeCount + 1,
      streakClean: 0,
      lastIssue: params.issue?.trim() || prev.lastIssue,
      updatedAtIso: nowIso,
    };
  } else {
    existing.push({
      key,
      surahNumber: params.surahNumber,
      surahName: params.surahName,
      ayahNumber: params.ayahNumber,
      mistakeCount: 1,
      streakClean: 0,
      lastIssue: params.issue?.trim() || 'Needs revision',
      updatedAtIso: nowIso,
    });
  }

  return saveWeakAyahRecords(existing);
}

export function recordWeakAyahCleanPass(params: {
  surahNumber: number;
  ayahNumber: number;
}): { records: WeakAyahRecord[]; graduated: boolean } {
  const key = buildWeakAyahKey(params.surahNumber, params.ayahNumber);
  const existing = loadWeakAyahRecords();
  const idx = existing.findIndex((r) => r.key === key);
  if (idx < 0) {
    return { records: existing, graduated: false };
  }

  const nextStreak = existing[idx].streakClean + 1;
  if (nextStreak >= CLEAN_PASSES_TO_MASTER) {
    const filtered = existing.filter((r) => r.key !== key);
    return { records: saveWeakAyahRecords(filtered), graduated: true };
  }

  existing[idx] = {
    ...existing[idx],
    streakClean: nextStreak,
    updatedAtIso: new Date().toISOString(),
  };
  return { records: saveWeakAyahRecords(existing), graduated: false };
}

export function removeWeakAyahRecord(key: string): WeakAyahRecord[] {
  const existing = loadWeakAyahRecords().filter((r) => r.key !== key);
  return saveWeakAyahRecords(existing);
}

export function pickSupportedRecorderMimeType(): string {
  if (typeof MediaRecorder === 'undefined' || typeof MediaRecorder.isTypeSupported !== 'function') {
    return 'audio/webm';
  }
  const candidates = [
    'audio/webm;codecs=opus',
    'audio/webm',
    'audio/mp4',
    'audio/ogg;codecs=opus',
    'audio/ogg',
  ];
  for (const mime of candidates) {
    try {
      if (MediaRecorder.isTypeSupported(mime)) return mime;
    } catch {
      // continue checking
    }
  }
  return 'audio/webm';
}

/**
 * 100% Free Real AI Voice Recitation Coach client call.
 * Sends recorded audio + expected Arabic word list to server-side Gemini 4 Hydrogen verifier.
 * Never fakes a passing score on network or server errors.
 */
export async function verifyRecitationAudioWithAiCoach(params: {
  audioBlob: Blob;
  expectedWords: string[];
  surahNumber: number;
  surahName: string;
  ayahNumber: number;
  uiLanguage: LanguageCode;
}): Promise<{ ok: boolean; result?: AiRecitationCoachResult; error?: string }> {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    return {
      ok: false,
      error:
        'You appear to be offline. Real AI Voice Coach needs an internet connection — you can still use Hear Ayah, Peek, or Simulate offline.',
    };
  }

  if (!params.audioBlob || params.audioBlob.size < 320) {
    return {
      ok: false,
      error: 'Recording was too short. Please recite clearly for at least 1 second, then tap Stop & Verify.',
    };
  }

  if (params.audioBlob.size > MAX_AUDIO_BLOB_BYTES) {
    return {
      ok: false,
      error: 'Recording is too long. Please recite one Ayah at a time and tap Stop & Verify.',
    };
  }

  if (!Array.isArray(params.expectedWords) || params.expectedWords.length === 0) {
    return {
      ok: false,
      error: 'No upcoming Arabic words left to verify.',
    };
  }

  try {
    const audioBase64 = await blobToBase64(params.audioBlob);
    const res = await fetch(resolveApiEndpoint('/api/ai/recitation-coach'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        audioBase64,
        mimeType: params.audioBlob.type || 'audio/webm',
        expectedWords: params.expectedWords.slice(0, 32),
        surahNumber: params.surahNumber,
        surahName: params.surahName,
        ayahNumber: params.ayahNumber,
        uiLanguage: params.uiLanguage,
      }),
    });

    const data = (await res.json().catch(() => ({}))) as {
      ok?: boolean;
      result?: AiRecitationCoachResult;
      error?: string;
    };

    if (!res.ok || !data.ok || !data.result) {
      return {
        ok: false,
        error:
          data.error ||
          'Real AI Voice Coach could not reach the server right now. Please try again in a moment.',
      };
    }

    const r = data.result;
    const clampedPrefix = Math.max(
      0,
      Math.min(params.expectedWords.length, Math.round(Number(r.matchedPrefixCount) || 0))
    );

    return {
      ok: true,
      result: {
        heardArabic: String(r.heardArabic || '[unclear]'),
        matchedPrefixCount: clampedPrefix,
        lockedWordIndex:
          clampedPrefix >= params.expectedWords.length
            ? -1
            : Math.max(
                0,
                Math.min(
                  params.expectedWords.length - 1,
                  typeof r.lockedWordIndex === 'number' ? Math.round(r.lockedWordIndex) : clampedPrefix
                )
              ),
        lockedWordIssue: String(r.lockedWordIssue || ''),
        overallScore: Math.max(0, Math.min(100, Math.round(Number(r.overallScore) || 0))),
        tajweedTip: String(r.tajweedTip || ''),
        encouragement: String(r.encouragement || ''),
        wordVerdicts: Array.isArray(r.wordVerdicts)
          ? r.wordVerdicts.map((v, idx) => ({
              index: typeof v.index === 'number' ? v.index : idx,
              expectedWord: String(v.expectedWord || params.expectedWords[idx] || ''),
              status:
                v.status === 'correct' ||
                v.status === 'harakat_issue' ||
                v.status === 'makhraj_issue' ||
                v.status === 'mistake' ||
                v.status === 'unreached'
                  ? v.status
                  : 'unreached',
              note: String(v.note || ''),
            }))
          : [],
      },
    };
  } catch {
    return {
      ok: false,
      error: 'Could not connect to AI Voice Coach. Check your internet connection and try again.',
    };
  }
}
