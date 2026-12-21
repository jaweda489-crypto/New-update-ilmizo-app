import 'dotenv/config';
import crypto from 'node:crypto';
import http from 'node:http';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';

const PORT = Number(process.env.PORT || 3000);
const TTS_STORY_MODEL = 'gemini-3.8-flash-tts';
const TTS_QAIDA_MODEL = 'gemini-3.8-flash-lite-tts';
const TAJWEED_MODEL = 'gemini-4-hydrogen';
const ALLOWED_AUDIO_MIME_TYPES = new Set([
  'audio/webm',
  'audio/mp4',
  'audio/ogg',
  'audio/wav',
  'audio/mpeg',
  'audio/mp3',
  'audio/aac',
  'audio/x-m4a',
]);
const ALLOWED_UI_LANGUAGES = new Set(['en', 'hi', 'ur', 'hinglish', 'ar']);
const MAX_RECITATION_AUDIO_BASE64_CHARS = 10 * 1024 * 1024;
const SERVER_AUDIO_CACHE_DIR = path.resolve(process.cwd(), '.ilmizo-server-cache', 'audio');

interface ServerCachedAudioEntry {
  version: string;
  contentId: string;
  mimeType: string;
  voiceName?: string;
  base64Audio: string;
  bytes: number;
  sha256: string;
  createdAtIso: string;
}

function hashCacheKey(raw: string): string {
  return crypto.createHash('sha256').update(raw).digest('hex');
}

function readServerAudioCache(cacheKey: string): ServerCachedAudioEntry | null {
  try {
    const filePath = path.join(SERVER_AUDIO_CACHE_DIR, `${cacheKey}.json`);
    if (!fs.existsSync(filePath)) return null;
    const raw = fs.readFileSync(filePath, 'utf8');
    const parsed = JSON.parse(raw) as ServerCachedAudioEntry;
    if (!parsed?.base64Audio || typeof parsed.base64Audio !== 'string' || parsed.base64Audio.length < 64) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function writeServerAudioCache(cacheKey: string, entry: Omit<ServerCachedAudioEntry, 'version' | 'sha256' | 'createdAtIso'>): void {
  try {
    if (!entry.base64Audio || entry.base64Audio.length < 64) return;
    fs.mkdirSync(SERVER_AUDIO_CACHE_DIR, { recursive: true });
    const fullEntry: ServerCachedAudioEntry = {
      version: 'v1',
      contentId: entry.contentId,
      mimeType: entry.mimeType,
      voiceName: entry.voiceName,
      base64Audio: entry.base64Audio,
      bytes: entry.bytes,
      sha256: crypto.createHash('sha256').update(entry.base64Audio).digest('hex'),
      createdAtIso: new Date().toISOString(),
    };
    const finalPath = path.join(SERVER_AUDIO_CACHE_DIR, `${cacheKey}.json`);
    const tmpPath = `${finalPath}.${process.pid}.${Date.now()}.tmp`;
    fs.writeFileSync(tmpPath, JSON.stringify(fullEntry), 'utf8');
    fs.renameSync(tmpPath, finalPath);
  } catch {
    // Non-fatal server cache write failure
  }
}

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function getGeminiTtsClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    apiVersion: 'v1beta',
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function languageDisplayLabel(lang: string): string {
  switch (lang) {
    case 'hi':
      return 'Hindi (Devanagari, warm natural pronunciation)';
    case 'ur':
      return 'Urdu (polite, warm storytelling tone)';
    case 'hinglish':
      return 'Hinglish (conversational Hindi-English, warm and natural for Indian families)';
    case 'ar':
      return 'Modern Standard Arabic (clear, gentle storytelling for children)';
    default:
      return 'English (warm, clear storytelling for children)';
  }
}

function uiLanguageInstructionName(lang: string): string {
  switch (lang) {
    case 'hi':
      return 'Hindi (Devanagari script, gentle encouraging tone)';
    case 'ur':
      return 'Urdu (gentle encouraging tone)';
    case 'hinglish':
      return 'Hinglish (friendly everyday Roman Hindi + English)';
    case 'ar':
      return 'Arabic (clear and encouraging)';
    default:
      return 'English (clear and encouraging)';
  }
}

async function startServer() {
  const app = express();
  const httpServer = http.createServer(app);
  app.use(express.json({ limit: '14mb' }));
  app.use((err: Error & { status?: number; type?: string }, req: express.Request, res: express.Response, next: express.NextFunction) => {
    if (req.path.startsWith('/api/') && err) {
      if (err.type === 'entity.too.large' || err.status === 413) {
        res.status(413).json({ ok: false, error: 'Request payload is too large (limit 14MB).' });
        return;
      }
      if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
        res.status(400).json({ ok: false, error: 'Invalid JSON request body.' });
        return;
      }
    }
    next(err);
  });

  app.get('/api/health', (_req, res) => {
    res.json({
      ok: true,
      geminiConfigured: Boolean(process.env.GEMINI_API_KEY?.trim()),
      timestampIso: new Date().toISOString(),
    });
  });

  // 1. Studio Human Storyteller Audio (Shared Server Cache + Gemini 3.8 Flash TTS -> WAV audio)
  app.post('/api/ai/story-audio', async (req, res) => {
    const body = req.body as {
      storyId?: string;
      pageIndex?: number;
      text?: string;
      language?: string;
      voiceStyle?: 'storyteller' | 'teacher';
    };

    const storyId = typeof body?.storyId === 'string' ? body.storyId.trim() : 'story';
    const pageIndex = typeof body?.pageIndex === 'number' && Number.isFinite(body.pageIndex) ? body.pageIndex : 0;
    const text = typeof body?.text === 'string' ? body.text.trim() : '';
    const language = typeof body?.language === 'string' ? body.language : 'en';
    const voiceStyle = body?.voiceStyle === 'teacher' ? 'teacher' : 'storyteller';

    if (!text) {
      res.status(400).json({ ok: false, error: 'Story page text is required.' });
      return;
    }

    const voiceName = voiceStyle === 'teacher' ? 'Zephyr' : 'Kore';
    const cacheKey = `story_${hashCacheKey(`${storyId}|${pageIndex}|${language}|${voiceStyle}|${text.slice(0, 2200)}`)}`;
    const cached = readServerAudioCache(cacheKey);
    if (cached) {
      res.json({
        ok: true,
        mimeType: cached.mimeType,
        base64Audio: cached.base64Audio,
        voiceName: cached.voiceName || voiceName,
        fromServerCache: true,
        contentVersion: cached.version,
        checksumSha256: cached.sha256,
      });
      return;
    }

    const ai = getGeminiTtsClient();
    if (!ai) {
      res.status(503).json({
        ok: false,
        error: 'Studio Storyteller service requires GEMINI_API_KEY on the server.',
      });
      return;
    }

    const styleDirective =
      voiceStyle === 'teacher'
        ? `Warm, calm, affectionate Islamic teacher reading a short children's story aloud in ${languageDisplayLabel(language)}. Pronounce Islamic terms like Allah, Bismillah, SubhanAllah, and Prophet names respectfully and clearly at a soothing child-friendly pace.`
        : `Warm, loving grandmother/storyteller (Dadi/Nani style) reading an Islamic bedtime story to children in ${languageDisplayLabel(language)}. Expressive, gentle, engaging, and clear.`;

    try {
      const response = await ai.models.generateContent({
        model: TTS_STORY_MODEL,
        contents: [
          {
            role: 'user',
            parts: [
              {
                text: text.slice(0, 2200),
                speechMetadata: {
                  style: styleDirective,
                },
              } as Record<string, unknown>,
            ],
          },
        ],
        config: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName },
            },
          },
        },
      });

      const inlineData = response.candidates?.[0]?.content?.parts?.[0]?.inlineData;
      const base64Audio = inlineData?.data;
      const mimeType = inlineData?.mimeType || 'audio/wav';

      if (!base64Audio) {
        res.status(502).json({
          ok: false,
          error: 'Studio storyteller returned no audio data. Please try again.',
        });
        return;
      }

      const byteLen = Buffer.from(base64Audio, 'base64').byteLength;
      writeServerAudioCache(cacheKey, {
        contentId: `${storyId}:p${pageIndex}:${language}:${voiceStyle}`,
        mimeType,
        voiceName,
        base64Audio,
        bytes: byteLen,
      });

      res.json({
        ok: true,
        mimeType,
        base64Audio,
        voiceName,
        fromServerCache: false,
        contentVersion: 'v1',
      });
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Unable to generate studio storyteller audio.';
      res.status(502).json({ ok: false, error: message });
    }
  });

  // 2. Noorani Qaida Syllable & Harakat Studio Audio (Shared Server Cache + Gemini 3.8 Flash Lite TTS)
  app.post('/api/ai/qaida-syllable', async (req, res) => {
    const body = req.body as {
      arabicText?: string;
      label?: string;
    };

    const arabicText = typeof body?.arabicText === 'string' ? body.arabicText.trim() : '';
    const label = typeof body?.label === 'string' ? body.label.trim() : '';

    if (!arabicText) {
      res.status(400).json({ ok: false, error: 'arabicText is required.' });
      return;
    }

    const cacheKey = `qaida_v2_${hashCacheKey(`${arabicText}|${label}`)}`;
    const cached = readServerAudioCache(cacheKey);
    if (cached) {
      res.json({
        ok: true,
        mimeType: cached.mimeType,
        base64Audio: cached.base64Audio,
        fromServerCache: true,
        contentVersion: cached.version,
        checksumSha256: cached.sha256,
      });
      return;
    }

    const ai = getGeminiTtsClient();
    if (!ai) {
      res.status(503).json({
        ok: false,
        error: 'Qaida syllable studio audio requires GEMINI_API_KEY on the server.',
      });
      return;
    }

    try {
      const response = await ai.models.generateContent({
        model: TTS_QAIDA_MODEL,
        contents: [
          {
            role: 'user',
            parts: [
              {
                text: arabicText,
                speechMetadata: {
                  style:
                    'Patient, warm, articulate Classical Arabic teacher pronouncing this Arabic word or Noorani Qaida syllable clearly once with exact harakat (fatha, kasra, damma, sukun, shaddah, tanween) for a child learning Arabic.',
                },
              } as Record<string, unknown>,
            ],
          },
        ],
        config: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: 'Charon' },
            },
          },
        },
      });

      const inlineData = response.candidates?.[0]?.content?.parts?.[0]?.inlineData;
      const base64Audio = inlineData?.data;
      const mimeType = inlineData?.mimeType || 'audio/wav';

      if (!base64Audio) {
        res.status(502).json({
          ok: false,
          error: 'Qaida audio generator returned empty audio.',
        });
        return;
      }

      const byteLen = Buffer.from(base64Audio, 'base64').byteLength;
      writeServerAudioCache(cacheKey, {
        contentId: `qaida_syl:${arabicText}`,
        mimeType,
        voiceName: 'Charon',
        base64Audio,
        bytes: byteLen,
      });

      res.json({
        ok: true,
        mimeType,
        base64Audio,
        fromServerCache: false,
        contentVersion: 'v1',
      });
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Unable to generate Qaida syllable audio.';
      res.status(502).json({ ok: false, error: message });
    }
  });

  // 3. Tarteel-Style AI Tajweed & Harakat Recitation Coach (Gemini 4 Hydrogen Audio Understanding)
  app.post('/api/ai/tajweed-check', async (req, res) => {
    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        ok: false,
        error: 'AI Tajweed Coach requires GEMINI_API_KEY on the server.',
      });
      return;
    }

    const body = req.body as {
      audioBase64?: string;
      mimeType?: string;
      targetArabic?: string;
      targetTransliteration?: string;
      uiLanguage?: string;
      mode?: 'kids' | 'adult';
    };

    const audioBase64 = typeof body?.audioBase64 === 'string' ? body.audioBase64.trim() : '';
    const mimeType = typeof body?.mimeType === 'string' ? body.mimeType.trim() : 'audio/webm';
    const targetArabic = typeof body?.targetArabic === 'string' ? body.targetArabic.trim() : '';
    const targetTransliteration =
      typeof body?.targetTransliteration === 'string' ? body.targetTransliteration.trim() : '';
    const uiLanguage = typeof body?.uiLanguage === 'string' ? body.uiLanguage : 'en';
    const mode = body?.mode === 'kids' ? 'kids' : 'adult';

    if (!audioBase64 || !targetArabic) {
      res.status(400).json({
        ok: false,
        error: 'Recorded audio and target Arabic verse are required.',
      });
      return;
    }

    const coachingInstruction =
      mode === 'kids'
        ? `You are an encouraging, gentle Quran Tajweed teacher helping a child practice reciting Arabic Ayahs.`
        : `You are an attentive, accurate Quran Tajweed coach reviewing an adult's recitation.`;

    const prompt = `${coachingInstruction}
Listen carefully to the attached audio recording and compare it against the target Arabic Ayah below.

Target Arabic: ${targetArabic}
Transliteration: ${targetTransliteration || 'N/A'}

Evaluate:
1. Word-by-word presence and order.
2. Short & long vowel accuracy (Harakat: Zabar/Fatha, Zer/Kasra, Pesh/Damma, Tanween, Shaddah, Madd).
3. Letter articulation (Makhraj), e.g., heavy vs light letters or throat letters.

Write "feedbackSummary", "makhrajTip", "accuracyLabel", and each word's "note" in ${uiLanguageInstructionName(uiLanguage)}.
Be honest: if the audio is silent, noise-only, or clearly a different phrase, score it low and state clearly what was heard.`;

    try {
      const response = await ai.models.generateContent({
        model: TAJWEED_MODEL,
        contents: {
          parts: [
            {
              inlineData: {
                mimeType: mimeType.split(';')[0] || 'audio/webm',
                data: audioBase64,
              },
            },
            { text: prompt },
          ],
        },
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              overallScore: {
                type: Type.INTEGER,
                description: 'Recitation accuracy score from 0 to 100.',
              },
              accuracyLabel: {
                type: Type.STRING,
                description: 'Short label like "MashaAllah Clear", "Watch Harakat", or "Try Again Slowly".',
              },
              transcriptArabic: {
                type: Type.STRING,
                description: 'What was heard in Arabic script, or "[unclear/silent]" if no Arabic speech.',
              },
              feedbackSummary: {
                type: Type.STRING,
                description: 'Concise 1-2 sentence encouraging feedback in the requested UI language.',
              },
              makhrajTip: {
                type: Type.STRING,
                description: 'One concrete actionable Harakat or Makhraj tip in the requested UI language.',
              },
              wordFeedback: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    word: { type: Type.STRING },
                    status: {
                      type: Type.STRING,
                      enum: ['correct', 'harakat_issue', 'makhraj_issue', 'missed'],
                    },
                    note: { type: Type.STRING },
                  },
                  required: ['word', 'status', 'note'],
                },
              },
            },
            required: [
              'overallScore',
              'accuracyLabel',
              'transcriptArabic',
              'feedbackSummary',
              'makhrajTip',
              'wordFeedback',
            ],
          },
        },
      });

      const rawText = response.text;
      if (!rawText) {
        res.status(502).json({ ok: false, error: 'AI Tajweed Coach returned an empty response.' });
        return;
      }

      const parsed = JSON.parse(rawText);
      res.json({ ok: true, result: parsed });
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Unable to analyze recitation audio right now.';
      res.status(502).json({ ok: false, error: message });
    }
  });

  // 4. 100% Free Real AI Voice Recitation Coach (Mistake-Lock Blind Surah Verification + Tajweed/Makhraj Feedback)
  app.post('/api/ai/recitation-coach', async (req, res) => {
    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        ok: false,
        error: 'AI Voice Recitation Coach requires GEMINI_API_KEY on the server.',
      });
      return;
    }

    const body = req.body as {
      audioBase64?: unknown;
      mimeType?: unknown;
      expectedWords?: unknown;
      surahNumber?: unknown;
      surahName?: unknown;
      ayahNumber?: unknown;
      uiLanguage?: unknown;
    };

    const audioBase64 = typeof body?.audioBase64 === 'string' ? body.audioBase64.trim() : '';
    const rawMime = typeof body?.mimeType === 'string' ? body.mimeType.trim() : 'audio/webm';
    const baseMimeType = rawMime.split(';')[0].trim().toLowerCase();
    const rawLang = typeof body?.uiLanguage === 'string' ? body.uiLanguage.trim().toLowerCase() : 'en';
    const uiLanguage = ALLOWED_UI_LANGUAGES.has(rawLang) ? rawLang : 'en';

    const surahNumber =
      typeof body?.surahNumber === 'number' &&
      Number.isInteger(body.surahNumber) &&
      body.surahNumber >= 1 &&
      body.surahNumber <= 114
        ? body.surahNumber
        : 1;
    const ayahNumber =
      typeof body?.ayahNumber === 'number' &&
      Number.isInteger(body.ayahNumber) &&
      body.ayahNumber >= 1 &&
      body.ayahNumber <= 286
        ? body.ayahNumber
        : 1;
    const surahName =
      typeof body?.surahName === 'string' && body.surahName.trim().length > 0
        ? body.surahName.trim().slice(0, 80)
        : `Surah ${surahNumber}`;

    if (
      !audioBase64 ||
      audioBase64.length < 128 ||
      audioBase64.length > MAX_RECITATION_AUDIO_BASE64_CHARS ||
      !/^[A-Za-z0-9+/=]+$/.test(audioBase64)
    ) {
      res.status(400).json({
        ok: false,
        error: 'Valid recorded audio is required (between 1 second and 7 MB).',
      });
      return;
    }

    if (!ALLOWED_AUDIO_MIME_TYPES.has(baseMimeType)) {
      res.status(400).json({
        ok: false,
        error: 'Unsupported audio format for recitation verification.',
      });
      return;
    }

    if (!Array.isArray(body?.expectedWords) || body.expectedWords.length === 0 || body.expectedWords.length > 32) {
      res.status(400).json({
        ok: false,
        error: 'Expected Arabic word list (1 to 32 words) is required.',
      });
      return;
    }

    const expectedWords: string[] = [];
    for (const item of body.expectedWords) {
      if (typeof item !== 'string') {
        res.status(400).json({ ok: false, error: 'Each expected word must be a string.' });
        return;
      }
      const trimmed = item.trim();
      if (!trimmed || trimmed.length > 80) {
        res.status(400).json({ ok: false, error: 'Expected Arabic words must be non-empty and concise.' });
        return;
      }
      expectedWords.push(trimmed);
    }

    const numberedExpected = expectedWords.map((w, idx) => `${idx}: ${w}`).join('\n');
    const prompt = `You are a strict yet warm Quran Hifz & Tajweed Coach verifying a student's BLIND RECITATION of ${surahName} (Surah ${surahNumber}, Ayah ${ayahNumber}).
Listen carefully to the attached audio recording and verify the student's spoken Arabic word-by-word strictly in order starting from index 0.

Expected Arabic words starting at the current cursor:
${numberedExpected}

STRICT MISTAKE-LOCK RULES:
1. "heardArabic": Transcribe verbatim what Arabic was actually spoken in the audio. If silent, noise-only, or non-Arabic, return "[silent/unclear]".
2. "matchedPrefixCount": Count ONLY the consecutive expected words from index 0 that the student actually recited accurately IN ORDER before any mistake, skipped word, or stopping.
   - If the audio is silent, unclear, or starts with the wrong word, "matchedPrefixCount" MUST be 0.
   - If the student recited words 0 and 1 accurately, then mispronounced or skipped word 2, "matchedPrefixCount" MUST be 2 (never skip past a mistake!).
   - If the student recited only the first 2 words clearly and paused/stopped without making an error, "matchedPrefixCount" is 2 and remaining words have status "unreached".
3. "lockedWordIndex": Return -1 ONLY when all ${expectedWords.length} expected words were recited accurately. Otherwise return the exact 0-based index (typically equal to matchedPrefixCount) where the cursor should stop next.
4. "lockedWordIssue": If a mistake, skip, or Harakat/Makhraj error happened at lockedWordIndex, give a crisp 1-sentence explanation in ${uiLanguageInstructionName(uiLanguage)}. If the user simply paused cleanly after matching words or finished all words, return an empty string "".
5. "wordVerdicts": Return one entry per index 0..${expectedWords.length - 1} with status in ["correct", "harakat_issue", "makhraj_issue", "mistake", "unreached"] and a short helpful note in ${uiLanguageInstructionName(uiLanguage)}.
6. "overallScore": Integer 0..100 reflecting accuracy of the attempted recitation (0 if silent/wrong).
7. "tajweedTip": One concrete, actionable Harakat/Makhraj/Tajweed coaching tip based on the actual audio in ${uiLanguageInstructionName(uiLanguage)}.
8. "encouragement": One brief warm encouraging line in ${uiLanguageInstructionName(uiLanguage)}.`;

    try {
      const response = await ai.models.generateContent({
        model: TAJWEED_MODEL,
        contents: {
          parts: [
            {
              inlineData: {
                mimeType: baseMimeType,
                data: audioBase64,
              },
            },
            { text: prompt },
          ],
        },
        config: {
          thinkingConfig: {
            thinkingLevel: ThinkingLevel.LOW,
          },
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              heardArabic: {
                type: Type.STRING,
                description: 'Verbatim Arabic spoken in the recording, or "[silent/unclear]".',
              },
              matchedPrefixCount: {
                type: Type.INTEGER,
                description: 'Strict consecutive count of expectedWords recited accurately from index 0.',
              },
              lockedWordIndex: {
                type: Type.INTEGER,
                description: '-1 if all expected words matched, otherwise 0-based index where cursor stops.',
              },
              lockedWordIssue: {
                type: Type.STRING,
                description: 'Concise 1-sentence reason for lock/mistake in the user UI language, or empty string.',
              },
              overallScore: {
                type: Type.INTEGER,
                description: 'Recitation accuracy score from 0 to 100.',
              },
              tajweedTip: {
                type: Type.STRING,
                description: 'One concrete actionable Tajweed/Makhraj/Harakat tip in the user UI language.',
              },
              encouragement: {
                type: Type.STRING,
                description: 'Brief warm coaching message in the user UI language.',
              },
              wordVerdicts: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    index: { type: Type.INTEGER },
                    expectedWord: { type: Type.STRING },
                    status: {
                      type: Type.STRING,
                      enum: ['correct', 'harakat_issue', 'makhraj_issue', 'mistake', 'unreached'],
                    },
                    note: { type: Type.STRING },
                  },
                  required: ['index', 'expectedWord', 'status', 'note'],
                },
              },
            },
            required: [
              'heardArabic',
              'matchedPrefixCount',
              'lockedWordIndex',
              'lockedWordIssue',
              'overallScore',
              'tajweedTip',
              'encouragement',
              'wordVerdicts',
            ],
          },
        },
      });

      const rawText = response.text;
      if (!rawText) {
        res.status(502).json({
          ok: false,
          error: 'AI Voice Recitation Coach returned an empty response. Please try again.',
        });
        return;
      }

      const parsed = JSON.parse(rawText) as {
        heardArabic?: unknown;
        matchedPrefixCount?: unknown;
        lockedWordIndex?: unknown;
        lockedWordIssue?: unknown;
        overallScore?: unknown;
        tajweedTip?: unknown;
        encouragement?: unknown;
        wordVerdicts?: unknown;
      };

      const matchedPrefixCount = Math.max(
        0,
        Math.min(expectedWords.length, Math.round(Number(parsed.matchedPrefixCount) || 0))
      );
      const lockedWordIndex =
        matchedPrefixCount >= expectedWords.length
          ? -1
          : Math.max(
              0,
              Math.min(
                expectedWords.length - 1,
                typeof parsed.lockedWordIndex === 'number' && Number.isFinite(parsed.lockedWordIndex)
                  ? Math.round(parsed.lockedWordIndex)
                  : matchedPrefixCount
              )
            );
      const overallScore = Math.max(0, Math.min(100, Math.round(Number(parsed.overallScore) || 0)));
      const allowedStatuses = new Set(['correct', 'harakat_issue', 'makhraj_issue', 'mistake', 'unreached']);

      const normalizedVerdicts = expectedWords.map((expectedWord, idx) => {
        const rawVerdict = Array.isArray(parsed.wordVerdicts)
          ? (parsed.wordVerdicts.find(
              (v) => v && typeof v === 'object' && Number((v as { index?: unknown }).index) === idx
            ) as { status?: unknown; note?: unknown } | undefined)
          : undefined;
        const statusStr = typeof rawVerdict?.status === 'string' ? rawVerdict.status : '';
        const status = allowedStatuses.has(statusStr)
          ? statusStr
          : idx < matchedPrefixCount
          ? 'correct'
          : 'unreached';
        return {
          index: idx,
          expectedWord,
          status,
          note: typeof rawVerdict?.note === 'string' ? rawVerdict.note.slice(0, 220) : '',
        };
      });

      res.json({
        ok: true,
        result: {
          heardArabic: typeof parsed.heardArabic === 'string' ? parsed.heardArabic.slice(0, 400) : '[unclear]',
          matchedPrefixCount,
          lockedWordIndex,
          lockedWordIssue:
            typeof parsed.lockedWordIssue === 'string' ? parsed.lockedWordIssue.slice(0, 320) : '',
          overallScore,
          tajweedTip: typeof parsed.tajweedTip === 'string' ? parsed.tajweedTip.slice(0, 320) : '',
          encouragement:
            typeof parsed.encouragement === 'string' ? parsed.encouragement.slice(0, 220) : '',
          wordVerdicts: normalizedVerdicts,
        },
      });
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Unable to verify recitation audio right now.';
      const statusCode = /429|quota|rate limit/i.test(message) ? 429 : 502;
      res.status(statusCode).json({ ok: false, error: message });
    }
  });

  // 4b. Kids Single-Word Arabic Pronunciation Coach (Gemini 4 Hydrogen, ThinkingLevel.LOW)
  app.post('/api/ai/kids-word-pronunciation', async (req, res) => {
    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        ok: false,
        error: 'AI Pronunciation Coach requires GEMINI_API_KEY on the server.',
      });
      return;
    }

    const body = req.body as {
      audioBase64?: unknown;
      mimeType?: unknown;
      targetArabic?: unknown;
      targetPlain?: unknown;
      transliteration?: unknown;
      meaning?: unknown;
      uiLanguage?: unknown;
      childAge?: unknown;
    };

    const audioBase64 = typeof body?.audioBase64 === 'string' ? body.audioBase64.trim() : '';
    const rawMime = typeof body?.mimeType === 'string' ? body.mimeType.trim() : 'audio/webm';
    const baseMimeType = rawMime.split(';')[0].trim().toLowerCase();
    const targetArabic = typeof body?.targetArabic === 'string' ? body.targetArabic.trim().slice(0, 80) : '';
    const targetPlain = typeof body?.targetPlain === 'string' ? body.targetPlain.trim().slice(0, 80) : '';
    const transliteration =
      typeof body?.transliteration === 'string' ? body.transliteration.trim().slice(0, 80) : '';
    const meaning = typeof body?.meaning === 'string' ? body.meaning.trim().slice(0, 80) : '';
    const rawLang = typeof body?.uiLanguage === 'string' ? body.uiLanguage.trim().toLowerCase() : 'en';
    const uiLanguage = ALLOWED_UI_LANGUAGES.has(rawLang) ? rawLang : 'en';
    const childAge =
      typeof body?.childAge === 'number' && Number.isFinite(body.childAge)
        ? Math.max(3, Math.min(14, Math.round(body.childAge)))
        : 6;

    if (
      !audioBase64 ||
      audioBase64.length < 128 ||
      audioBase64.length > 4 * 1024 * 1024 ||
      !/^[A-Za-z0-9+/=]+$/.test(audioBase64)
    ) {
      res.status(400).json({
        ok: false,
        error: 'Valid short voice recording is required.',
      });
      return;
    }

    if (!ALLOWED_AUDIO_MIME_TYPES.has(baseMimeType)) {
      res.status(400).json({
        ok: false,
        error: 'Unsupported audio format for pronunciation coaching.',
      });
      return;
    }

    if (!targetArabic) {
      res.status(400).json({
        ok: false,
        error: 'Target Arabic word is required.',
      });
      return;
    }

    const prompt = `You are Mizo, a warm, joyful Islamic Arabic teacher helping a ${childAge}-year-old child pronounce a single beginner Arabic vocabulary word.
Listen carefully to the child's short audio clip and compare it with the target Arabic word below:

Target Arabic (with harakat): ${targetArabic}
Target Arabic (plain): ${targetPlain || targetArabic}
Transliteration: ${transliteration || 'N/A'}
Meaning: ${meaning || 'N/A'}

EVALUATION GUIDELINES (CHILD-FRIENDLY & HONEST):
1. Accept both full tanween pronunciation (e.g. Kitābun) AND natural pausal pronunciation without final tanween (e.g. Kitāb) as "great"!
2. Be encouraging for a young child's voice, while remaining honest:
   - "great" (score 80-100): The child clearly spoke the target Arabic word (even with a cute young-child accent or pausal ending).
   - "almost" (score 50-79): The child attempted the right word, and it's recognizable, but one vowel length or letter sound can be clearer.
   - "try_again" (score 0-49): Audio is silent, background noise only, English-only, or a completely different word.
3. "heardArabic": Write the Arabic word actually heard, or "" if silent/unclear.
4. "kidPraise": One very short joyful headline (max 9 words) in ${uiLanguageInstructionName(uiLanguage)}.
5. "gentleTip": One short, bite-sized kid-friendly tip (max 18 words) in ${uiLanguageInstructionName(uiLanguage)} focusing on at most ONE sound/vowel (e.g., stretching a long vowel or saying a clear starting letter). If "great", praise what sounded lovely!`;

    try {
      const response = await ai.models.generateContent({
        model: TAJWEED_MODEL,
        contents: {
          parts: [
            {
              inlineData: {
                mimeType: baseMimeType,
                data: audioBase64,
              },
            },
            { text: prompt },
          ],
        },
        config: {
          thinkingConfig: {
            thinkingLevel: ThinkingLevel.LOW,
          },
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              matchTier: {
                type: Type.STRING,
                enum: ['great', 'almost', 'try_again'],
                description: 'Child-friendly pronunciation outcome tier.',
              },
              score: {
                type: Type.INTEGER,
                description: 'Pronunciation clarity score from 0 to 100.',
              },
              heardArabic: {
                type: Type.STRING,
                description: 'Arabic word heard in the clip, or empty string if silent/unclear.',
              },
              kidPraise: {
                type: Type.STRING,
                description: 'Short warm headline for the child in the requested UI language.',
              },
              gentleTip: {
                type: Type.STRING,
                description: 'One concise, encouraging pronunciation tip in the requested UI language.',
              },
            },
            required: ['matchTier', 'score', 'heardArabic', 'kidPraise', 'gentleTip'],
          },
        },
      });

      const rawText = response.text;
      if (!rawText) {
        res.status(502).json({
          ok: false,
          error: 'Pronunciation coach returned an empty response. Please try again.',
        });
        return;
      }

      const parsed = JSON.parse(rawText) as {
        matchTier?: unknown;
        score?: unknown;
        heardArabic?: unknown;
        kidPraise?: unknown;
        gentleTip?: unknown;
      };

      const score = Math.max(0, Math.min(100, Math.round(Number(parsed.score) || 0)));
      const rawTier = typeof parsed.matchTier === 'string' ? parsed.matchTier : '';
      const matchTier: 'great' | 'almost' | 'try_again' =
        rawTier === 'great' || rawTier === 'almost' || rawTier === 'try_again'
          ? rawTier
          : score >= 80
          ? 'great'
          : score >= 50
          ? 'almost'
          : 'try_again';

      res.json({
        ok: true,
        result: {
          matchTier,
          score,
          heardArabic:
            typeof parsed.heardArabic === 'string' ? parsed.heardArabic.trim().slice(0, 80) : '',
          kidPraise:
            typeof parsed.kidPraise === 'string' && parsed.kidPraise.trim()
              ? parsed.kidPraise.trim().slice(0, 140)
              : matchTier === 'great'
              ? 'Mashallah! Clear Arabic!'
              : matchTier === 'almost'
              ? 'Almost there, great try!'
              : 'Let’s listen and try together!',
          gentleTip:
            typeof parsed.gentleTip === 'string' ? parsed.gentleTip.trim().slice(0, 220) : '',
        },
      });
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Unable to check pronunciation right now.';
      const statusCode = /429|quota|rate limit/i.test(message) ? 429 : 502;
      res.status(statusCode).json({ ok: false, error: message });
    }
  });

  // 4. Islamic Books Multi-Language Translation Endpoint (All 11 App Languages + Shared Disk Cache)
  const BOOK_TRANSLATION_CACHE_DIR = path.resolve(
    process.cwd(),
    '.ilmizo-server-cache',
    'book-translations'
  );
  const BOOK_TARGET_LANGUAGES: Record<string, string> = {
    en: 'English',
    hi: 'Hindi (Devanagari script — clear, respectful Islamic literary style)',
    hinglish: 'Hinglish (natural conversational Roman Urdu / Hindi script familiar to Indian & Pakistani readers)',
    ar: 'Modern Standard Arabic (eloquent, clear classical Islamic prose)',
    ur: 'Urdu (Nastaliq-friendly literary Urdu script — respectful, warm, authentic Islamic style)',
    tr: 'Turkish (clear, respectful Islamic literary Turkish)',
    id: 'Indonesian (Bahasa Indonesia — respectful, clear Islamic reading style)',
    bn: 'Bengali / Bangla (clear, warm Islamic literary Bangla)',
    fa: 'Persian / Farsi (eloquent, clear Islamic prose)',
    fr: 'French (clear, respectful Islamic literary French)',
    es: 'Spanish (clear, respectful Islamic literary Spanish)',
  };

  app.post('/api/ai/translate-book-content', async (req, res) => {
    const body = req.body as {
      mode?: 'book_overview' | 'chapter';
      bookId?: string;
      chapterId?: string;
      targetLanguage?: string;
      title?: string;
      summary?: string;
      sourceLabel?: string;
      chapterTitles?: string[];
      bookTitle?: string;
      chapterTitle?: string;
      quoteRef?: string;
      paragraphs?: string[];
      keyTakeaway?: string;
    };

    const mode = body?.mode === 'book_overview' ? 'book_overview' : body?.mode === 'chapter' ? 'chapter' : null;
    const targetLanguage = typeof body?.targetLanguage === 'string' ? body.targetLanguage.trim() : '';
    const langInstruction = BOOK_TARGET_LANGUAGES[targetLanguage];

    if (!mode || !langInstruction) {
      res.status(400).json({ ok: false, error: 'Valid translation mode and supported targetLanguage are required.' });
      return;
    }

    const bookId = typeof body?.bookId === 'string' ? body.bookId.trim().slice(0, 80) : 'book';
    const chapterId = typeof body?.chapterId === 'string' ? body.chapterId.trim().slice(0, 40) : 'overview';

    const cacheSignature = JSON.stringify({
      mode,
      bookId,
      chapterId,
      targetLanguage,
      title: body.title,
      summary: body.summary,
      sourceLabel: body.sourceLabel,
      chapterTitles: body.chapterTitles,
      bookTitle: body.bookTitle,
      chapterTitle: body.chapterTitle,
      quoteRef: body.quoteRef,
      paragraphs: body.paragraphs,
      keyTakeaway: body.keyTakeaway,
    });
    const cacheKey = `${mode}_${hashCacheKey(cacheSignature)}`;
    const cacheFilePath = path.join(BOOK_TRANSLATION_CACHE_DIR, `${cacheKey}.json`);

    try {
      if (fs.existsSync(cacheFilePath)) {
        const cachedRaw = fs.readFileSync(cacheFilePath, 'utf8');
        const cachedParsed = JSON.parse(cachedRaw) as Record<string, unknown>;
        res.json({ ok: true, fromServerCache: true, ...cachedParsed });
        return;
      }
    } catch {
      // Cache read miss; continue to translate
    }

    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        ok: false,
        error: 'Book translation service requires GEMINI_API_KEY on the server.',
      });
      return;
    }

    const TRANSLATION_MODELS = ['gemini-3.1-flash-lite', TAJWEED_MODEL] as const;

    const generateTranslationJson = async (
      promptText: string,
      systemInstruction: string,
      responseSchema: Record<string, unknown>
    ): Promise<string> => {
      let lastErr: unknown = null;
      for (const modelName of TRANSLATION_MODELS) {
        for (let attempt = 0; attempt < 2; attempt++) {
          try {
            const config: Record<string, unknown> = {
              systemInstruction,
              responseMimeType: 'application/json',
              responseSchema,
            };
            if (modelName === TAJWEED_MODEL) {
              config.thinkingConfig = { thinkingLevel: ThinkingLevel.LOW };
            }
            const response = await ai.models.generateContent({
              model: modelName,
              contents: [{ role: 'user', parts: [{ text: promptText }] }],
              config,
            });
            const text = (response.text ?? '').trim();
            if (text) return text;
          } catch (err) {
            lastErr = err;
            const msg = err instanceof Error ? err.message : String(err);
            const isTransient = /503|429|UNAVAILABLE|RESOURCE_EXHAUSTED|high demand|overloaded/i.test(msg);
            if (!isTransient) break;
            if (attempt === 0) {
              await new Promise((r) => setTimeout(r, 350));
            }
          }
        }
      }
      throw lastErr instanceof Error ? lastErr : new Error('Translation model temporarily unavailable.');
    };

    try {
      if (mode === 'book_overview') {
        const title = typeof body.title === 'string' ? body.title.trim() : '';
        const summary = typeof body.summary === 'string' ? body.summary.trim() : '';
        const sourceLabel = typeof body.sourceLabel === 'string' ? body.sourceLabel.trim() : '';
        const chapterTitles = Array.isArray(body.chapterTitles)
          ? body.chapterTitles.filter((x): x is string => typeof x === 'string').slice(0, 30)
          : [];

        if (!title || !summary) {
          res.status(400).json({ ok: false, error: 'Book title and summary are required.' });
          return;
        }

        const rawJson = await generateTranslationJson(
          `Translate this Islamic book metadata and chapter titles accurately into ${langInstruction}. Preserve Islamic honorifics (ﷺ, RA), author respect, and exact chapter count (${chapterTitles.length}). Return strict JSON only.\n\n${JSON.stringify({ title, summary, sourceLabel, chapterTitles })}`,
          'You are a scholarly Islamic translator for Ilmizo. Translate faithfully, warmly, and idiomatically into the requested language without altering Islamic facts or honorifics.',
          {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              summary: { type: Type.STRING },
              sourceLabel: { type: Type.STRING },
              chapterTitles: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
            },
            required: ['title', 'summary', 'sourceLabel', 'chapterTitles'],
          }
        );

        const parsed = JSON.parse(rawJson || '{}') as {
          title?: string;
          summary?: string;
          sourceLabel?: string;
          chapterTitles?: string[];
        };

        const overview = {
          title: typeof parsed.title === 'string' && parsed.title.trim() ? parsed.title.trim() : title,
          summary: typeof parsed.summary === 'string' && parsed.summary.trim() ? parsed.summary.trim() : summary,
          sourceLabel:
            typeof parsed.sourceLabel === 'string' && parsed.sourceLabel.trim()
              ? parsed.sourceLabel.trim()
              : sourceLabel,
          chapterTitles:
            Array.isArray(parsed.chapterTitles) && parsed.chapterTitles.length === chapterTitles.length
              ? parsed.chapterTitles
              : chapterTitles,
        };

        try {
          fs.mkdirSync(BOOK_TRANSLATION_CACHE_DIR, { recursive: true });
          const tmp = `${cacheFilePath}.${process.pid}.${Date.now()}.tmp`;
          fs.writeFileSync(tmp, JSON.stringify({ overview }), 'utf8');
          fs.renameSync(tmp, cacheFilePath);
        } catch {
          // non-fatal disk cache failure
        }

        res.json({ ok: true, fromServerCache: false, overview });
        return;
      }

      // Chapter translation mode
      const bookTitle = typeof body.bookTitle === 'string' ? body.bookTitle.trim() : '';
      const chapterTitle = typeof body.chapterTitle === 'string' ? body.chapterTitle.trim() : '';
      const quoteRef = typeof body.quoteRef === 'string' ? body.quoteRef.trim() : '';
      const paragraphs = Array.isArray(body.paragraphs)
        ? body.paragraphs.filter((x): x is string => typeof x === 'string').slice(0, 12)
        : [];
      const keyTakeaway = typeof body.keyTakeaway === 'string' ? body.keyTakeaway.trim() : '';

      if (!chapterTitle || paragraphs.length === 0) {
        res.status(400).json({ ok: false, error: 'Chapter title and paragraphs are required.' });
        return;
      }

      const rawJson = await generateTranslationJson(
        `Translate this Islamic book chapter faithfully and naturally into ${langInstruction}. Keep the exact same number of paragraphs (${paragraphs.length}), preserve Quran/Hadith source citations and respectful Islamic honorifics (ﷺ, RA), and return strict JSON only.\n\n${JSON.stringify({ bookTitle, title: chapterTitle, quoteRef, paragraphs, keyTakeaway })}`,
        'You are a scholarly Islamic book translator for Ilmizo. Translate every paragraph accurately with clear, engaging literary prose appropriate to the target language.',
        {
          type: Type.OBJECT,
          properties: {
            bookTitle: { type: Type.STRING },
            title: { type: Type.STRING },
            quoteRef: { type: Type.STRING },
            paragraphs: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            keyTakeaway: { type: Type.STRING },
          },
          required: ['bookTitle', 'title', 'quoteRef', 'paragraphs', 'keyTakeaway'],
        }
      );

      const parsed = JSON.parse(rawJson || '{}') as {
        bookTitle?: string;
        title?: string;
        quoteRef?: string;
        paragraphs?: string[];
        keyTakeaway?: string;
      };

      const chapter = {
        bookTitle:
          typeof parsed.bookTitle === 'string' && parsed.bookTitle.trim()
            ? parsed.bookTitle.trim()
            : bookTitle,
        title:
          typeof parsed.title === 'string' && parsed.title.trim()
            ? parsed.title.trim()
            : chapterTitle,
        quoteRef:
          typeof parsed.quoteRef === 'string' && parsed.quoteRef.trim()
            ? parsed.quoteRef.trim()
            : quoteRef,
        paragraphs:
          Array.isArray(parsed.paragraphs) && parsed.paragraphs.length > 0
            ? parsed.paragraphs
            : paragraphs,
        keyTakeaway:
          typeof parsed.keyTakeaway === 'string' && parsed.keyTakeaway.trim()
            ? parsed.keyTakeaway.trim()
            : keyTakeaway,
      };

      try {
        fs.mkdirSync(BOOK_TRANSLATION_CACHE_DIR, { recursive: true });
        const tmp = `${cacheFilePath}.${process.pid}.${Date.now()}.tmp`;
        fs.writeFileSync(tmp, JSON.stringify({ chapter }), 'utf8');
        fs.renameSync(tmp, cacheFilePath);
      } catch {
        // non-fatal disk cache failure
      }

      res.json({ ok: true, fromServerCache: false, chapter });
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Unable to translate book content right now.';
      const statusCode = /429|quota|rate limit/i.test(message) ? 429 : 502;
      res.status(statusCode).json({ ok: false, error: message });
    }
  });

  app.all('/api/*', (_req, res) => {
    res.status(404).json({ ok: false, error: 'API endpoint not found.' });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        allowedHosts: true,
        ws: {
          server: httpServer,
        },
        hmr: process.env.DISABLE_HMR !== 'true',
      },
      appType: 'custom',
    });
    app.use(vite.middlewares);

    app.get('*', async (req, res, next) => {
      if (
        req.originalUrl.startsWith('/api/') ||
        req.originalUrl.startsWith('/assets/') ||
        /\.[a-z0-9]{2,6}(\?.*)?$/i.test(req.originalUrl)
      ) {
        next();
        return;
      }
      try {
        const indexPath = path.resolve(process.cwd(), 'index.html');
        const template = fs.readFileSync(indexPath, 'utf-8');
        const html = await vite.transformIndexHtml(req.originalUrl, template);
        res.status(200).set({ 'Content-Type': 'text/html' }).end(html);
      } catch (err) {
        vite.ssrFixStacktrace(err as Error);
        next(err);
      }
    });
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (req, res, next) => {
      if (req.originalUrl.startsWith('/api/')) {
        next();
        return;
      }
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`Ilmizo server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start Ilmizo server:', err);
  process.exit(1);
});
