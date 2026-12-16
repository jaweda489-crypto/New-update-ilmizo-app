/**
 * Real Human & Qari Arabic Audio Service (Zero Robotic Browser TTS)
 *
 * Plays authentic human Arabic recordings across Salah Khushu Mode,
 * Heart Rescue Duas, and Kids Salah steps using a 3-tier authentic audio pipeline:
 *  1. Quran.com official Real Qari Word-by-Word MP3s (cached in IndexedDB)
 *  2. Verified Sheikh Mishary Alafasy Ayah MP3s & Hisn al-Muslim Human Arabic MP3s (Cache Storage)
 *  3. Studio Neural Classical Arabic Ustad WAV clips (/api/ai/qaida-syllable, cached in IndexedDB)
 *
 * Strictly sets allowTtsFallback: false so robotic window.speechSynthesis is NEVER invoked.
 */

import { audioManager } from './audioManager';
import { getGlobalAyahNumber } from './audioDownloadManager';
import { HUMAN_DUA_QAIDA_CACHE_NAME } from './humanDuaAndQaidaAudio';
import {
  fetchOrGetCachedQaidaSyllable,
  fetchOrGetCachedStoryAudio,
  resolveWbwAudioUrlOrCached,
  type StudioVoiceStyle,
} from './studioAudioAndTajweedService';
import { verifyAudioBlobIntegrity } from './storyAudioPrefetchService';
import type { LanguageCode } from '../types/ilmizo';
import type { HeartRescueMood, SalahKhushuSection, SalahKhushuWord } from './adultProblemSolversEngine';

export type RealHumanAudioSourceKind =
  | 'qari_wbw_mp3'
  | 'qari_ayah_mp3'
  | 'hisn_human_mp3'
  | 'studio_ustad_wav'
  | 'unavailable_offline';

export interface RealHumanAudioPlaybackResult {
  ok: boolean;
  sourceKind: RealHumanAudioSourceKind;
  reciterLabel: string;
  fromOfflineCache?: boolean;
  error?: string;
}

const hisnChapterMp3 = (chapterNum: number): string =>
  `https://www.hisnmuslim.com/audio/ar/ar_7esn_AlMoslem_by_Doors_${String(chapterNum).padStart(3, '0')}.mp3`;

const alafasyAyahMp3 = (surahNumber: number, ayahNumber: number): string =>
  `https://cdn.islamic.network/quran/audio/128/ar.alafasy/${getGlobalAyahNumber(
    surahNumber,
    ayahNumber
  )}.mp3`;

/** Authentic human full-recitation recordings for all 6 Salah Khushu sections. */
export const SALAH_KHUSHU_HUMAN_AUDIO_MAP: Record<
  string,
  {
    kind: 'qari_range' | 'hisn_mp3';
    reciterLabel: string;
    mp3Url?: string;
    surahNumber?: number;
    startAyah?: number;
    endAyah?: number;
  }
> = {
  fatiha: {
    kind: 'qari_range',
    reciterLabel: 'Sheikh Mishary Rashid Alafasy',
    surahNumber: 1,
    startAyah: 2,
    endAyah: 6,
  },
  sana: {
    kind: 'hisn_mp3',
    reciterLabel: 'Hisn al-Muslim Human Reciter (Ch. 16)',
    mp3Url: hisnChapterMp3(16),
  },
  ruku: {
    kind: 'hisn_mp3',
    reciterLabel: 'Hisn al-Muslim Human Reciter (Ch. 17)',
    mp3Url: hisnChapterMp3(17),
  },
  sujud: {
    kind: 'hisn_mp3',
    reciterLabel: 'Hisn al-Muslim Human Reciter (Ch. 19)',
    mp3Url: hisnChapterMp3(19),
  },
  tashahhud: {
    kind: 'hisn_mp3',
    reciterLabel: 'Hisn al-Muslim Human Reciter (Ch. 22)',
    mp3Url: hisnChapterMp3(22),
  },
  durood: {
    kind: 'hisn_mp3',
    reciterLabel: 'Hisn al-Muslim Human Reciter (Ch. 23)',
    mp3Url: hisnChapterMp3(23),
  },
};

/** Authentic human MP3 recordings for all 6 Heart Rescue Masnoon / Quranic Duas. */
export const HEART_RESCUE_DUA_HUMAN_AUDIO_MAP: Record<
  HeartRescueMood['id'],
  {
    reciterLabel: string;
    mp3Url: string;
    sourceKind: 'qari_ayah_mp3' | 'hisn_human_mp3';
  }
> = {
  anxious: {
    reciterLabel: 'Hisn al-Muslim Human Audio',
    mp3Url: hisnChapterMp3(35),
    sourceKind: 'hisn_human_mp3',
  },
  rizq: {
    reciterLabel: 'Hisn al-Muslim Human Audio',
    mp3Url: hisnChapterMp3(39),
    sourceKind: 'hisn_human_mp3',
  },
  sad: {
    reciterLabel: 'Sheikh Mishary Rashid Alafasy (21:87)',
    mp3Url: alafasyAyahMp3(21, 87),
    sourceKind: 'qari_ayah_mp3',
  },
  angry: {
    reciterLabel: 'Hisn al-Muslim Human Audio',
    mp3Url: hisnChapterMp3(42),
    sourceKind: 'hisn_human_mp3',
  },
  guidance: {
    reciterLabel: 'Sheikh Mishary Rashid Alafasy (18:10)',
    mp3Url: alafasyAyahMp3(18, 10),
    sourceKind: 'qari_ayah_mp3',
  },
  grateful: {
    reciterLabel: 'Hisn al-Muslim Human Audio',
    mp3Url: hisnChapterMp3(25),
    sourceKind: 'hisn_human_mp3',
  },
};

/** Authentic human Qari / Hisn al-Muslim MP3s for all 6 Kids Salah Steps. */
export const KIDS_SALAH_STEP_HUMAN_AUDIO_MAP: Record<
  number,
  {
    reciterLabel: string;
    mp3Url: string;
    sourceKind: 'qari_ayah_mp3' | 'hisn_human_mp3';
  }
> = {
  1: {
    reciterLabel: 'Sheikh Mishary Alafasy (Bismillah)',
    mp3Url: alafasyAyahMp3(1, 1),
    sourceKind: 'qari_ayah_mp3',
  },
  2: {
    reciterLabel: 'Hisn al-Muslim Human Reciter (Takbir & Sana)',
    mp3Url: hisnChapterMp3(16),
    sourceKind: 'hisn_human_mp3',
  },
  3: {
    reciterLabel: 'Sheikh Mishary Alafasy (Al-Fatiha)',
    mp3Url: alafasyAyahMp3(1, 2),
    sourceKind: 'qari_ayah_mp3',
  },
  4: {
    reciterLabel: 'Hisn al-Muslim Human Reciter (Ruku)',
    mp3Url: hisnChapterMp3(17),
    sourceKind: 'hisn_human_mp3',
  },
  5: {
    reciterLabel: 'Hisn al-Muslim Human Reciter (Sujud)',
    mp3Url: hisnChapterMp3(19),
    sourceKind: 'hisn_human_mp3',
  },
  6: {
    reciterLabel: 'Hisn al-Muslim Human Reciter (Tashahhud)',
    mp3Url: hisnChapterMp3(22),
    sourceKind: 'hisn_human_mp3',
  },
};

async function resolveCachedMp3Url(remoteUrl: string): Promise<{
  playableUrl?: string;
  fromCache: boolean;
}> {
  if (typeof caches !== 'undefined') {
    try {
      const cache = await caches.open(HUMAN_DUA_QAIDA_CACHE_NAME);
      const cachedResp = await cache.match(remoteUrl);
      if (cachedResp) {
        const blob = await cachedResp.blob();
        const integrity = await verifyAudioBlobIntegrity(blob);
        if (integrity.valid && typeof URL !== 'undefined' && URL.createObjectURL) {
          return { playableUrl: URL.createObjectURL(blob), fromCache: true };
        }
        if (!integrity.valid) {
          await cache.delete(remoteUrl);
        }
      }
    } catch {
      // Fall through to online stream check
    }
  }

  const isOffline = typeof navigator !== 'undefined' && navigator.onLine === false;
  if (isOffline) {
    return { playableUrl: undefined, fromCache: false };
  }

  return { playableUrl: remoteUrl, fromCache: false };
}

/**
 * Plays a single Arabic word in Salah Khushu Mode using:
 *  1) Official Quran.com Real Qari Word-by-Word MP3 (when word.wbwWordPath is mapped)
 *  2) Studio Neural Classical Arabic Ustad WAV (/api/ai/qaida-syllable, cached in IndexedDB)
 * Never calls robotic browser speechSynthesis.
 */
export async function playSalahKhushuWordRealAudio(params: {
  sectionId: string;
  wordIndex: number;
  word: SalahKhushuWord;
  slowMode: boolean;
  onStatus?: (msg: string) => void;
}): Promise<RealHumanAudioPlaybackResult> {
  const rate = params.slowMode ? 0.75 : 1;
  const trackId = `salah-khushu-word-${params.sectionId}-${params.wordIndex}`;
  audioManager.setPlaybackRate(rate);

  // Tier 1: Official Quran.com Real Qari Word-by-Word MP3
  if (params.word.wbwWordPath) {
    const resolved = await resolveWbwAudioUrlOrCached(params.word.wbwWordPath);
    if (resolved.url) {
      audioManager.playAudioUrl({
        id: trackId,
        url: resolved.url,
        allowTtsFallback: false,
        rate,
        offlineUnavailableMessage:
          'Connect once to stream or cache Real Qari word audio.',
        onError: (err) => params.onStatus?.(err),
      });
      return {
        ok: true,
        sourceKind: 'qari_wbw_mp3',
        reciterLabel: params.slowMode ? 'Real Qari Word Audio (0.75x Slow)' : 'Real Qari Word Audio',
        fromOfflineCache: resolved.isOfflineCached,
      };
    }
  }

  // Tier 2: Studio Neural Classical Arabic Ustad Voice (cached in IndexedDB & server disk)
  const studio = await fetchOrGetCachedQaidaSyllable({
    arabicText: params.word.arabic,
    label: params.word.translit,
  });

  if (studio.ok && studio.blobUrl) {
    audioManager.playAudioUrl({
      id: trackId,
      url: studio.blobUrl,
      allowTtsFallback: false,
      rate,
      onError: (err) => params.onStatus?.(err),
    });
    return {
      ok: true,
      sourceKind: 'studio_ustad_wav',
      reciterLabel: params.slowMode
        ? 'Studio Arabic Ustad (0.75x Slow)'
        : 'Studio Arabic Ustad',
      fromOfflineCache: studio.fromCache,
    };
  }

  // Tier 3 (graceful authentic human fallback): Play section's authentic Hisn al-Muslim MP3 if online/cached
  const sectionAudio = SALAH_KHUSHU_HUMAN_AUDIO_MAP[params.sectionId];
  if (sectionAudio?.kind === 'hisn_mp3' && sectionAudio.mp3Url) {
    const cachedSection = await resolveCachedMp3Url(sectionAudio.mp3Url);
    if (cachedSection.playableUrl) {
      audioManager.playAudioUrl({
        id: trackId,
        url: cachedSection.playableUrl,
        allowTtsFallback: false,
        rate,
        onError: (err) => params.onStatus?.(err),
      });
      return {
        ok: true,
        sourceKind: 'hisn_human_mp3',
        reciterLabel: sectionAudio.reciterLabel,
        fromOfflineCache: cachedSection.fromCache,
      };
    }
  }

  const msg =
    studio.error ||
    'Connect to the internet once to load Real Human Arabic audio for this word.';
  params.onStatus?.(msg);
  return {
    ok: false,
    sourceKind: 'unavailable_offline',
    reciterLabel: 'Offline',
    error: msg,
  };
}

/**
 * Plays the full Salah Khushu Surah/Dua recitation using real Qari / Hisn al-Muslim human MP3.
 */
export async function playSalahKhushuSectionRealAudio(params: {
  section: SalahKhushuSection;
  slowMode: boolean;
  reciterName?: string;
  onStatus?: (msg: string) => void;
}): Promise<RealHumanAudioPlaybackResult> {
  const rate = params.slowMode ? 0.78 : 1;
  const entry = SALAH_KHUSHU_HUMAN_AUDIO_MAP[params.section.id];
  audioManager.setPlaybackRate(rate);

  if (entry?.kind === 'qari_range' && entry.surahNumber && entry.startAyah && entry.endAyah) {
    const chosenReciter = params.reciterName || entry.reciterLabel;
    void audioManager.playAyahRange({
      surahNumber: entry.surahNumber,
      startAyah: entry.startAyah,
      endAyah: entry.endAyah,
      repeatOption: 1,
      reciterName: chosenReciter,
      rate,
      isOnline: typeof navigator === 'undefined' ? true : navigator.onLine,
      onError: (err) => params.onStatus?.(err),
    });
    params.onStatus?.(
      `Playing ${params.section.shortLabel} (${chosenReciter} · ${params.slowMode ? 'Slow' : 'Normal'})`
    );
    return {
      ok: true,
      sourceKind: 'qari_ayah_mp3',
      reciterLabel: chosenReciter,
    };
  }

  if (entry?.kind === 'hisn_mp3' && entry.mp3Url) {
    const resolved = await resolveCachedMp3Url(entry.mp3Url);
    if (!resolved.playableUrl) {
      const offlineMsg =
        'Connect once to stream or save authentic human Salah audio for offline use.';
      params.onStatus?.(offlineMsg);
      return {
        ok: false,
        sourceKind: 'unavailable_offline',
        reciterLabel: entry.reciterLabel,
        error: offlineMsg,
      };
    }

    audioManager.playAudioUrl({
      id: `salah-khushu-full-${params.section.id}`,
      url: resolved.playableUrl,
      allowTtsFallback: false,
      rate,
      offlineUnavailableMessage:
        'Connect once to stream authentic human Salah audio.',
      onError: (err) => params.onStatus?.(err),
    });
    params.onStatus?.(
      `Playing ${params.section.shortLabel} (${entry.reciterLabel}${params.slowMode ? ' · 0.78x Slow' : ''})`
    );
    return {
      ok: true,
      sourceKind: 'hisn_human_mp3',
      reciterLabel: entry.reciterLabel,
      fromOfflineCache: resolved.fromCache,
    };
  }

  return {
    ok: false,
    sourceKind: 'unavailable_offline',
    reciterLabel: 'Unavailable',
    error: 'No verified human recording mapped for this Salah section.',
  };
}

/**
 * Plays a Heart Rescue Masnoon/Quranic Dua with authentic human Qari / Hisn al-Muslim MP3.
 */
export async function playHeartRescueHumanDuaAudio(params: {
  mood: HeartRescueMood;
  rate?: number;
  onStatus?: (msg: string) => void;
}): Promise<RealHumanAudioPlaybackResult> {
  const entry = HEART_RESCUE_DUA_HUMAN_AUDIO_MAP[params.mood.id];
  const rate = params.rate ?? 0.92;
  const resolved = await resolveCachedMp3Url(entry.mp3Url);

  if (!resolved.playableUrl) {
    const offlineMsg =
      'Offline — connect once to stream or download authentic human Dua audio.';
    params.onStatus?.(offlineMsg);
    return {
      ok: false,
      sourceKind: 'unavailable_offline',
      reciterLabel: entry.reciterLabel,
      error: offlineMsg,
    };
  }

  audioManager.setPlaybackRate(rate);
  audioManager.playAudioUrl({
    id: `heart-rescue-human-dua-${params.mood.id}`,
    url: resolved.playableUrl,
    allowTtsFallback: false,
    rate,
    offlineUnavailableMessage: offlineMsgPlaceholder(),
    onError: (err) => params.onStatus?.(err),
  });
  params.onStatus?.(`Playing ${params.mood.dua.title} (${entry.reciterLabel})`);

  return {
    ok: true,
    sourceKind: entry.sourceKind,
    reciterLabel: entry.reciterLabel,
    fromOfflineCache: resolved.fromCache,
  };
}

function offlineMsgPlaceholder(): string {
  return 'Connect once to play authentic human Qari / Hisn al-Muslim audio.';
}

/**
 * Plays a Kids Salah Step with authentic human Qari / Hisn al-Muslim MP3 (with 0.75x Slow Kids Mode).
 */
export async function playKidsSalahStepHumanAudio(params: {
  stepNumber: number;
  arabicText: string;
  slowMode: boolean;
  onStatus?: (msg: string) => void;
}): Promise<RealHumanAudioPlaybackResult> {
  const rate = params.slowMode ? 0.75 : 1;
  const entry = KIDS_SALAH_STEP_HUMAN_AUDIO_MAP[params.stepNumber];
  audioManager.setPlaybackRate(rate);

  if (entry) {
    const resolved = await resolveCachedMp3Url(entry.mp3Url);
    if (resolved.playableUrl) {
      audioManager.playAudioUrl({
        id: `kids-salah-human-step-${params.stepNumber}-${params.slowMode ? 'slow' : 'normal'}`,
        url: resolved.playableUrl,
        allowTtsFallback: false,
        rate,
        offlineUnavailableMessage: offlineMsgPlaceholder(),
        onError: (err) => params.onStatus?.(err),
      });
      return {
        ok: true,
        sourceKind: entry.sourceKind,
        reciterLabel: entry.reciterLabel,
        fromOfflineCache: resolved.fromCache,
      };
    }
  }

  // Fallback to Studio Neural Ustad voice (never robotic browser TTS)
  const studio = await fetchOrGetCachedQaidaSyllable({
    arabicText: params.arabicText,
    label: `Kids Salah Step ${params.stepNumber}`,
  });

  if (studio.ok && studio.blobUrl) {
    audioManager.playAudioUrl({
      id: `kids-salah-studio-step-${params.stepNumber}`,
      url: studio.blobUrl,
      allowTtsFallback: false,
      rate,
      onError: (err) => params.onStatus?.(err),
    });
    return {
      ok: true,
      sourceKind: 'studio_ustad_wav',
      reciterLabel: 'Studio Arabic Ustad',
      fromOfflineCache: studio.fromCache,
    };
  }

  const msg = 'Connect once to play real Qari audio for this Salah step.';
  params.onStatus?.(msg);
  return {
    ok: false,
    sourceKind: 'unavailable_offline',
    reciterLabel: 'Offline',
    error: msg,
  };
}

/**
 * Plays any short Arabic word/phrase in Kids mode using Studio Neural Classical Arabic Ustad
 * (cached in IndexedDB) with allowTtsFallback: false — never robotic browser TTS.
 */
export async function playStudioArabicPhraseWithoutRobotTts(params: {
  trackId: string;
  arabicText: string;
  rate?: number;
  label?: string;
  onStatus?: (msg: string) => void;
}): Promise<RealHumanAudioPlaybackResult> {
  const rate = params.rate ?? 0.9;
  const studio = await fetchOrGetCachedQaidaSyllable({
    arabicText: params.arabicText,
    label: params.label,
  });

  if (studio.ok && studio.blobUrl) {
    audioManager.setPlaybackRate(rate);
    audioManager.playAudioUrl({
      id: params.trackId,
      url: studio.blobUrl,
      allowTtsFallback: false,
      rate,
      onError: (err) => params.onStatus?.(err),
    });
    return {
      ok: true,
      sourceKind: 'studio_ustad_wav',
      reciterLabel: 'Studio Arabic Ustad',
      fromOfflineCache: studio.fromCache,
    };
  }

  const msg =
    studio.error || 'Connect once to load Studio Arabic audio for this phrase.';
  params.onStatus?.(msg);
  return {
    ok: false,
    sourceKind: 'unavailable_offline',
    reciterLabel: 'Offline',
    error: msg,
  };
}

/**
 * Plays warm Studio Storyteller / Islamic Teacher human narration (cached in IndexedDB & server disk)
 * for Kids Ask About Islam answers, Personalized Hero Stories, and helper cheers.
 * Strictly sets allowTtsFallback: false so robotic window.speechSynthesis is NEVER used.
 */
export async function playKidsStudioHumanNarration(params: {
  trackId: string;
  storyId: string;
  pageIndex: number;
  text: string;
  language?: LanguageCode;
  voiceStyle?: StudioVoiceStyle;
  rate?: number;
  onStatus?: (msg: string) => void;
}): Promise<RealHumanAudioPlaybackResult> {
  const voiceStyle: StudioVoiceStyle = params.voiceStyle || 'storyteller';
  const rate = params.rate ?? 1;
  const res = await fetchOrGetCachedStoryAudio({
    storyId: params.storyId,
    pageIndex: params.pageIndex,
    text: params.text,
    language: params.language || 'en',
    voiceStyle,
  });

  if (res.ok && res.blobUrl) {
    audioManager.setPlaybackRate(rate);
    audioManager.playAudioUrl({
      id: params.trackId,
      url: res.blobUrl,
      allowTtsFallback: false,
      rate,
      onError: (err) => params.onStatus?.(err),
    });
    return {
      ok: true,
      sourceKind: 'studio_ustad_wav',
      reciterLabel:
        voiceStyle === 'teacher' ? 'Warm Studio Islamic Teacher' : 'Warm Studio Storyteller',
      fromOfflineCache: res.fromCache,
    };
  }

  const msg =
    res.error || 'Connect once to load warm Studio narration audio (cached offline after first play).';
  params.onStatus?.(msg);
  return {
    ok: false,
    sourceKind: 'unavailable_offline',
    reciterLabel: 'Offline',
    error: msg,
  };
}
