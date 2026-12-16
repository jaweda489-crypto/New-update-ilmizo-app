/**
 * Pure Arabic Blind Recitation Verification Engine
 *
 * Powers Tarteel-style word-by-word hidden-Surah recitation:
 * - Strips Arabic diacritics/tashkeel & normalizes orthographic variants
 * - Advances cursor ONLY when the user recites the expected upcoming Arabic word(s)
 * - Blocks advancement and flags a gentle mistake when an incorrect word is spoken
 */

export interface RecitationToken {
  globalIndex: number;
  ayahNumber: number;
  wordIndexInAyah: number;
  displayText: string;
  normalized: string;
}

export interface RecitationEvaluationResult {
  matchedCount: number;
  nextCursor: number;
  isMistake: boolean;
  heardNormalized: string;
}

/**
 * Strips tashkeel, tatweel, Quranic pause marks, and normalizes Alif/Ya/Ta-Marbuta
 * so real Arabic speech recognition transcripts compare reliably against Uthmani/IndoPak script.
 */
export function normalizeArabicForRecitation(raw: string): string {
  return raw
    .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640\u0610-\u061A]/g, '')
    .replace(/[إأآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ي')
    .replace(/[^\u0621-\u063A\u0641-\u064A\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function tokenizeArabicAyahWords(arabicText: string): string[] {
  return arabicText
    .trim()
    .split(/\s+/)
    .map((w) => w.trim())
    .filter((w) => w.length > 0 && normalizeArabicForRecitation(w).length > 0);
}

/**
 * Computes Levenshtein edit distance between two short normalized Arabic words.
 */
function editDistance(a: string, b: string): number {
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

/**
 * Strict yet realistic Arabic word matcher:
 * - Exact normalized match always passes
 * - Words of length >= 4 allow edit distance 1 (handles subtle ASR Alif/Lam or guttural variance)
 * - Short words (<= 3 chars) require exact normalized match to prevent false positives
 */
export function isArabicRecitationWordMatch(spokenNorm: string, expectedNorm: string): boolean {
  if (!spokenNorm || !expectedNorm) return false;
  if (spokenNorm === expectedNorm) return true;
  if (expectedNorm.length >= 4 && spokenNorm.length >= 3) {
    return editDistance(spokenNorm, expectedNorm) <= 1;
  }
  return false;
}

/**
 * Evaluates a spoken Arabic transcript chunk starting from `currentCursor` in the hidden Surah.
 * - Matches sequentially from `tokens[currentCursor]`.
 * - Advances `nextCursor` ONLY for consecutive correct words.
 * - If spoken tokens exist and NONE match `tokens[currentCursor]`, returns `isMistake: true`
 *   and keeps `nextCursor === currentCursor` (strictly refusing to advance on wrong recitation!).
 */
export function evaluateRecitationTranscript(
  tokens: RecitationToken[],
  currentCursor: number,
  spokenArabicTranscript: string
): RecitationEvaluationResult {
  const heardNormalized = normalizeArabicForRecitation(spokenArabicTranscript);
  if (!heardNormalized || currentCursor >= tokens.length) {
    return {
      matchedCount: 0,
      nextCursor: currentCursor,
      isMistake: false,
      heardNormalized,
    };
  }

  const spokenWords = heardNormalized.split(' ').filter(Boolean);
  if (spokenWords.length === 0) {
    return {
      matchedCount: 0,
      nextCursor: currentCursor,
      isMistake: false,
      heardNormalized,
    };
  }

  let cursor = currentCursor;
  let matchedCount = 0;

  // Scan incoming transcript words: once a word matches tokens[cursor], advance sequentially.
  // Also supports merged 2-word ASR output (e.g., "بسمالله" vs "بسم الله").
  for (let i = 0; i < spokenWords.length && cursor < tokens.length; i++) {
    const sw = spokenWords[i];
    const target = tokens[cursor].normalized;

    if (isArabicRecitationWordMatch(sw, target)) {
      cursor += 1;
      matchedCount += 1;
      continue;
    }

    // Handle ASR merging two adjacent short words into one token
    if (cursor + 1 < tokens.length) {
      const mergedTarget = `${target}${tokens[cursor + 1].normalized}`;
      if (isArabicRecitationWordMatch(sw, mergedTarget)) {
        cursor += 2;
        matchedCount += 2;
        continue;
      }
    }

    // Handle ASR splitting one target word across two adjacent spoken words
    if (i + 1 < spokenWords.length) {
      const mergedSpoken = `${sw}${spokenWords[i + 1]}`;
      if (isArabicRecitationWordMatch(mergedSpoken, target)) {
        cursor += 1;
        matchedCount += 1;
        i += 1;
        continue;
      }
    }
  }

  return {
    matchedCount,
    nextCursor: cursor,
    isMistake: matchedCount === 0,
    heardNormalized,
  };
}
