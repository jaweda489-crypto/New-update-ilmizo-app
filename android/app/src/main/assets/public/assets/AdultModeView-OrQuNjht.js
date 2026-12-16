const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/AdultExtraScreens-DQf08Kc0.js","assets/rolldown-runtime-DQp2zzRu.js","assets/vendor-react-CypS38ZO.js","assets/vendor-icons-DYPQno8Q.js","assets/vendor-motion-DHL9Z7D6.js","assets/data-islamic-content-Ri1lmftv.js","assets/vendor-capacitor-BtYYifC8.js","assets/index-XQOItMCL.js","assets/index-CBAIX9IC.css","assets/storyArtworkAndAudio-RuYqS-us.js","assets/realHumanArabicAudioService-Br0PZSTj.js","assets/studioAudioAndTajweedService-DTJ0cwpW.js","assets/asmaUlHusna3DDeck-Cxfv_QI3.js","assets/IslamicBooksLibraryScreen-K_Vpj2Rv.js"])))=>i.map(i=>d[i]);
import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { n as require_react_dom } from "./vendor-react-CypS38ZO.js";
import { $t as BellOff, A as Share2, At as Copy, B as Play, Bt as ChevronRight, C as SlidersHorizontal, Ct as EyeOff, D as Shield, Dt as Download, F as RotateCcw, Gt as Calendar, Ht as ChevronDown, I as Repeat, It as CirclePause, J as MicOff, Jt as BookmarkCheck, K as Minimize2, Kt as CalendarDays, L as RefreshCw, Lt as CircleCheck, M as Send, Mt as Clock, N as Search, Nt as Circle, O as ShieldCheck, Q as Lock, Qt as BellRing, Rt as CircleAlert, S as Smartphone, St as Eye, T as SkipBack, U as Pause, Ut as Check, Vt as ChevronLeft, W as Moon, Wt as Car, X as Maximize2, Yt as BookOpen, Z as MapPin, Zt as Bell, _ as Sunrise, _t as Gift, a as VolumeX, an as ArrowDown, b as Square, bt as FileText, dt as HeartHandshake, en as BatteryCharging, et as LoaderCircle, ft as Headphones, gt as GitBranch, ht as GraduationCap, in as ArrowLeft, it as Layers, j as Settings, jt as Compass, l as User, m as Trash2, nn as ArrowUp, o as Volume2, on as require_react, pt as HardDrive, q as Mic, qt as Bookmark, rn as ArrowRight, t as X, tn as Award, tt as ListMusic, ut as Heart, v as Sun, w as SkipForward, wt as ExternalLink, x as Sparkles, y as Star, yt as Flame, z as Plus, zt as ChevronUp } from "./vendor-icons-DYPQno8Q.js";
import { a as require_jsx_runtime, i as AnimatePresence, r as useReducedMotion, t as motion } from "./vendor-motion-DHL9Z7D6.js";
import { $ as createEmptySalahDayRecord, B as saveCachedPrayerTimings, G as ALL_30_JUZ_BOUNDARIES, K as PRAYER_CALCULATION_METHODS, Q as computeSalahHistoricalSummary, at as resolveAyahIndexByNumber, b as getSurahOfflineAvailability, g as ALL_114_SURAHS, j as getCachedPrayerTimings, l as VERIFIED_DUAS, n as ISLAMIC_LESSONS, nt as getLocalDateKeyWithOffset, o as SALAH_STEPS, rt as parseHifzAyahRange, s as SEERAH_TIMELINE, t as ASMA_UL_HUSNA, u as WUDU_STEPS, ut as SUPPORTED_LANGUAGES, v as VERIFIED_RECITER_EDITIONS, w as resolveReciterConfig, x as getSurahPayload } from "./data-islamic-content-Ri1lmftv.js";
import { o as Capacitor, r as __vitePreload, s as registerPlugin } from "./vendor-capacitor-BtYYifC8.js";
import { At as audioDownloadManager, B as recordAiTajweedUsagePatch, Ct as ScreenBackButton, D as canAccessWordByWordHifzStudio, Dt as useAudioManager, Et as audioManager, Ft as searchOfflineQuran, N as canUseAiTajweedCheck, O as canAddCustomHifzPlan, Ot as useAudioPlaybackClock, R as isAdultPlusActive, St as MobileStatusBar, Tt as VerifiedSourceFooter, _t as triggerSuccessHaptic, at as formatRevisionReference, bt as CharacterAvatar, ct as localizePrayerName, d as ThemeModeSegmentedControl, f as useSeniorMinimalMode, gt as triggerSelectionHaptic, i as InfoDisclosure, it as computeNextPrayerState, lt as SelectSheetField, mt as triggerLightHaptic, n as SleepTimerTriggerButton, nt as Islamic3DIcon, o as ScreenSkeleton, ot as getLocalDateKey, rt as computeDailyFocusProgress, st as getDeepUiCopy, t as SleepTimerSheet, tt as AdultBottomNav, u as SkeletonList, ut as BottomSheet, v as useIlmizo, y as useTranslation, yt as triggerWarningHaptic } from "./index-XQOItMCL.js";
import { D as FlagshipScreenHeader, E as FlagshipHeaderBackdrop, T as playGentleCelebrationChime, a as playSalahKhushuWordRealAudio, b as loadAllParentRewards, d as playHumanDuaAudio, i as playSalahKhushuSectionRealAudio, p as resolveDuaHumanAudio, t as playHeartRescueHumanDuaAudio, w as FamilyPlusPaywallModal } from "./realHumanArabicAudioService-Br0PZSTj.js";
import { A as loadFamilyBarakahState, B as formatAyahTextForScript, C as PARENT_BLESSING_UPDATED_EVENT, D as getTodaysFamilyChallenge, E as getLocalDateKeyForBarakah, F as useQuranAudioSync, H as getArabicScriptFontClass, N as sendParentBlessingToChild, O as isAdultFamilyBarakahDone, P as toggleAdultFamilyBarakah, S as PARENT_BLESSING_PRESETS, T as getLatestParentBlessingForChild, U as useQuranScriptStyle, V as getActiveWordIndexAtProgress, _ as WordByWordHifzRevealPanel, b as useSwipeNavigation, f as InteractiveTajweedAyahView, g as SalahCompleteGuideAndExcusedPanel, h as QuranJournalScreen, k as isChildFamilyBarakahDone, m as QuranAdvancedAudioPlayerBar, n as getDailyAsmaNumber, o as AsmaCollectorCard, p as NativeApkAndAzanNotificationStudio, r as getEnrichedAsmaCard, u as pickSupportedAudioMimeType, v as ADULT_ROUTE_ORDER, w as computeFamilyBarakahStreak, x as FAMILY_BARAKAH_UPDATED_EVENT, z as syncNativePrayerWidget } from "./asmaUlHusna3DDeck-Cxfv_QI3.js";
import { _ as resolveApiEndpoint, n as blobToBase64, t as analyzeRecitationWithAiTajweed } from "./studioAudioAndTajweedService-DTJ0cwpW.js";
// src/engines/recitationBlindEngine.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_react_dom = require_react_dom();
var import_jsx_runtime = require_jsx_runtime();
/**
* Strips tashkeel, tatweel, Quranic pause marks, and normalizes Alif/Ya/Ta-Marbuta
* so real Arabic speech recognition transcripts compare reliably against Uthmani/IndoPak script.
*/
function normalizeArabicForRecitation(raw) {
	return raw.replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640\u0610-\u061A]/g, "").replace(/[إأآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").replace(/ؤ/g, "و").replace(/ئ/g, "ي").replace(/[^\u0621-\u063A\u0641-\u064A\s]/g, " ").replace(/\s+/g, " ").trim();
}
function tokenizeArabicAyahWords(arabicText) {
	return arabicText.trim().split(/\s+/).map((w) => w.trim()).filter((w) => w.length > 0 && normalizeArabicForRecitation(w).length > 0);
}
/**
* Computes Levenshtein edit distance between two short normalized Arabic words.
*/
function editDistance(a, b) {
	if (a === b) return 0;
	if (!a.length) return b.length;
	if (!b.length) return a.length;
	const prev = new Array(b.length + 1);
	const curr = new Array(b.length + 1);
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
function isArabicRecitationWordMatch(spokenNorm, expectedNorm) {
	if (!spokenNorm || !expectedNorm) return false;
	if (spokenNorm === expectedNorm) return true;
	if (expectedNorm.length >= 4 && spokenNorm.length >= 3) return editDistance(spokenNorm, expectedNorm) <= 1;
	return false;
}
/**
* Evaluates a spoken Arabic transcript chunk starting from `currentCursor` in the hidden Surah.
* - Matches sequentially from `tokens[currentCursor]`.
* - Advances `nextCursor` ONLY for consecutive correct words.
* - If spoken tokens exist and NONE match `tokens[currentCursor]`, returns `isMistake: true`
*   and keeps `nextCursor === currentCursor` (strictly refusing to advance on wrong recitation!).
*/
function evaluateRecitationTranscript(tokens, currentCursor, spokenArabicTranscript) {
	const heardNormalized = normalizeArabicForRecitation(spokenArabicTranscript);
	if (!heardNormalized || currentCursor >= tokens.length) return {
		matchedCount: 0,
		nextCursor: currentCursor,
		isMistake: false,
		heardNormalized
	};
	const spokenWords = heardNormalized.split(" ").filter(Boolean);
	if (spokenWords.length === 0) return {
		matchedCount: 0,
		nextCursor: currentCursor,
		isMistake: false,
		heardNormalized
	};
	let cursor = currentCursor;
	let matchedCount = 0;
	for (let i = 0; i < spokenWords.length && cursor < tokens.length; i++) {
		const sw = spokenWords[i];
		const target = tokens[cursor].normalized;
		if (isArabicRecitationWordMatch(sw, target)) {
			cursor += 1;
			matchedCount += 1;
			continue;
		}
		if (cursor + 1 < tokens.length) {
			if (isArabicRecitationWordMatch(sw, `${target}${tokens[cursor + 1].normalized}`)) {
				cursor += 2;
				matchedCount += 2;
				continue;
			}
		}
		if (i + 1 < spokenWords.length) {
			if (isArabicRecitationWordMatch(`${sw}${spokenWords[i + 1]}`, target)) {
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
		heardNormalized
	};
}
// src/services/aiVoiceRecitationCoach.ts
var WEAK_AYAH_STORAGE_KEY = "ilmizo_weak_ayahs_v1";
var MAX_WEAK_AYAH_RECORDS = 40;
var CLEAN_PASSES_TO_MASTER = 2;
var MAX_AUDIO_BLOB_BYTES = 7340032;
function buildWeakAyahKey(surahNumber, ayahNumber) {
	return `${surahNumber}:${ayahNumber}`;
}
function getStorageSafe() {
	try {
		if (typeof globalThis !== "undefined" && "localStorage" in globalThis && globalThis.localStorage) return globalThis.localStorage;
	} catch {}
	return null;
}
function sortWeakAyahs(records) {
	return [...records].sort((a, b) => {
		if (b.mistakeCount !== a.mistakeCount) return b.mistakeCount - a.mistakeCount;
		return b.updatedAtIso.localeCompare(a.updatedAtIso);
	});
}
function saveWeakAyahRecords(records) {
	const sorted = sortWeakAyahs(records).slice(0, MAX_WEAK_AYAH_RECORDS);
	const storage = getStorageSafe();
	if (storage) try {
		storage.setItem(WEAK_AYAH_STORAGE_KEY, JSON.stringify(sorted));
	} catch {}
	return sorted;
}
function loadWeakAyahRecords() {
	const storage = getStorageSafe();
	if (!storage) return [];
	try {
		const raw = storage.getItem(WEAK_AYAH_STORAGE_KEY);
		if (!raw) return [];
		const parsed = JSON.parse(raw);
		if (!Array.isArray(parsed)) return [];
		const valid = [];
		for (const item of parsed) {
			if (!item || typeof item !== "object") continue;
			const r = item;
			if (typeof r.surahNumber === "number" && typeof r.ayahNumber === "number" && typeof r.surahName === "string") valid.push({
				key: typeof r.key === "string" ? r.key : buildWeakAyahKey(r.surahNumber, r.ayahNumber),
				surahNumber: r.surahNumber,
				surahName: r.surahName,
				ayahNumber: r.ayahNumber,
				mistakeCount: Math.max(1, Math.round(Number(r.mistakeCount) || 1)),
				streakClean: Math.max(0, Math.round(Number(r.streakClean) || 0)),
				lastIssue: typeof r.lastIssue === "string" ? r.lastIssue : "",
				updatedAtIso: typeof r.updatedAtIso === "string" ? r.updatedAtIso : (/* @__PURE__ */ new Date()).toISOString()
			});
		}
		return sortWeakAyahs(valid);
	} catch {
		return [];
	}
}
function recordWeakAyahMistake(params) {
	const key = buildWeakAyahKey(params.surahNumber, params.ayahNumber);
	const existing = loadWeakAyahRecords();
	const nowIso = (/* @__PURE__ */ new Date()).toISOString();
	const idx = existing.findIndex((r) => r.key === key);
	if (idx >= 0) {
		const prev = existing[idx];
		existing[idx] = {
			...prev,
			surahName: params.surahName || prev.surahName,
			mistakeCount: prev.mistakeCount + 1,
			streakClean: 0,
			lastIssue: params.issue?.trim() || prev.lastIssue,
			updatedAtIso: nowIso
		};
	} else existing.push({
		key,
		surahNumber: params.surahNumber,
		surahName: params.surahName,
		ayahNumber: params.ayahNumber,
		mistakeCount: 1,
		streakClean: 0,
		lastIssue: params.issue?.trim() || "Needs revision",
		updatedAtIso: nowIso
	});
	return saveWeakAyahRecords(existing);
}
function recordWeakAyahCleanPass(params) {
	const key = buildWeakAyahKey(params.surahNumber, params.ayahNumber);
	const existing = loadWeakAyahRecords();
	const idx = existing.findIndex((r) => r.key === key);
	if (idx < 0) return {
		records: existing,
		graduated: false
	};
	const nextStreak = existing[idx].streakClean + 1;
	if (nextStreak >= CLEAN_PASSES_TO_MASTER) return {
		records: saveWeakAyahRecords(existing.filter((r) => r.key !== key)),
		graduated: true
	};
	existing[idx] = {
		...existing[idx],
		streakClean: nextStreak,
		updatedAtIso: (/* @__PURE__ */ new Date()).toISOString()
	};
	return {
		records: saveWeakAyahRecords(existing),
		graduated: false
	};
}
function removeWeakAyahRecord(key) {
	return saveWeakAyahRecords(loadWeakAyahRecords().filter((r) => r.key !== key));
}
function pickSupportedRecorderMimeType() {
	if (typeof MediaRecorder === "undefined" || typeof MediaRecorder.isTypeSupported !== "function") return "audio/webm";
	for (const mime of [
		"audio/webm;codecs=opus",
		"audio/webm",
		"audio/mp4",
		"audio/ogg;codecs=opus",
		"audio/ogg"
	]) try {
		if (MediaRecorder.isTypeSupported(mime)) return mime;
	} catch {}
	return "audio/webm";
}
/**
* 100% Free Real AI Voice Recitation Coach client call.
* Sends recorded audio + expected Arabic word list to server-side Gemini 4 Hydrogen verifier.
* Never fakes a passing score on network or server errors.
*/
async function verifyRecitationAudioWithAiCoach(params) {
	if (typeof navigator !== "undefined" && navigator.onLine === false) return {
		ok: false,
		error: "You appear to be offline. Real AI Voice Coach needs an internet connection — you can still use Hear Ayah, Peek, or Simulate offline."
	};
	if (!params.audioBlob || params.audioBlob.size < 320) return {
		ok: false,
		error: "Recording was too short. Please recite clearly for at least 1 second, then tap Stop & Verify."
	};
	if (params.audioBlob.size > MAX_AUDIO_BLOB_BYTES) return {
		ok: false,
		error: "Recording is too long. Please recite one Ayah at a time and tap Stop & Verify."
	};
	if (!Array.isArray(params.expectedWords) || params.expectedWords.length === 0) return {
		ok: false,
		error: "No upcoming Arabic words left to verify."
	};
	try {
		const audioBase64 = await blobToBase64(params.audioBlob);
		const res = await fetch(resolveApiEndpoint("/api/ai/recitation-coach"), {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				audioBase64,
				mimeType: params.audioBlob.type || "audio/webm",
				expectedWords: params.expectedWords.slice(0, 32),
				surahNumber: params.surahNumber,
				surahName: params.surahName,
				ayahNumber: params.ayahNumber,
				uiLanguage: params.uiLanguage
			})
		});
		const data = await res.json().catch(() => ({}));
		if (!res.ok || !data.ok || !data.result) return {
			ok: false,
			error: data.error || "Real AI Voice Coach could not reach the server right now. Please try again in a moment."
		};
		const r = data.result;
		const clampedPrefix = Math.max(0, Math.min(params.expectedWords.length, Math.round(Number(r.matchedPrefixCount) || 0)));
		return {
			ok: true,
			result: {
				heardArabic: String(r.heardArabic || "[unclear]"),
				matchedPrefixCount: clampedPrefix,
				lockedWordIndex: clampedPrefix >= params.expectedWords.length ? -1 : Math.max(0, Math.min(params.expectedWords.length - 1, typeof r.lockedWordIndex === "number" ? Math.round(r.lockedWordIndex) : clampedPrefix)),
				lockedWordIssue: String(r.lockedWordIssue || ""),
				overallScore: Math.max(0, Math.min(100, Math.round(Number(r.overallScore) || 0))),
				tajweedTip: String(r.tajweedTip || ""),
				encouragement: String(r.encouragement || ""),
				wordVerdicts: Array.isArray(r.wordVerdicts) ? r.wordVerdicts.map((v, idx) => ({
					index: typeof v.index === "number" ? v.index : idx,
					expectedWord: String(v.expectedWord || params.expectedWords[idx] || ""),
					status: v.status === "correct" || v.status === "harakat_issue" || v.status === "makhraj_issue" || v.status === "mistake" || v.status === "unreached" ? v.status : "unreached",
					note: String(v.note || "")
				})) : []
			}
		};
	} catch {
		return {
			ok: false,
			error: "Could not connect to AI Voice Coach. Check your internet connection and try again."
		};
	}
}
// src/services/adultProblemSolversEngine.ts
var SALAH_KHUSHU_SECTIONS = [
	{
		id: "fatiha",
		shortLabel: "Al-Fatiha",
		title: "Surah Al-Fatiha (The Opening)",
		whereUsed: "Recited in every Rak’ah while standing",
		khushuTip: "Pause briefly after each Ayah — Allah responds directly to every verse of Al-Fatiha (Sahih Muslim 395).",
		source: "Quran 1:1-7 · Sahih Muslim 395",
		arabicFull: "ٱلْحَمْدُ لِلَّهِ رَبِّ ٱلْعَـٰلَمِينَ ۝ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ ۝ مَـٰلِكِ يَوْمِ ٱلدِّينِ ۝ إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ ۝ ٱهْدِنَا ٱلصِّرَٰطَ ٱلْمُسْتَقِيمَ",
		words: [
			{
				arabic: "ٱلْحَمْدُ",
				translit: "Al-hamdu",
				en: "All praise & gratitude",
				hi: "तमाम तारीफ़ और शुक्र",
				ur: "تمام تعریفیں اور شکر",
				wbwWordPath: "wbw/001_002_001.mp3"
			},
			{
				arabic: "لِلَّهِ",
				translit: "Lillahi",
				en: "belongs to Allah alone",
				hi: "अल्लाह ही के लिए है",
				ur: "اللہ ہی کے لیے ہے",
				wbwWordPath: "wbw/001_002_002.mp3"
			},
			{
				arabic: "رَبِّ",
				translit: "Rabbi",
				en: "Lord & Sustainer",
				hi: "पालने वाले (रब)",
				ur: "پروردگار (رب)",
				wbwWordPath: "wbw/001_002_003.mp3"
			},
			{
				arabic: "ٱلْعَـٰلَمِينَ",
				translit: "Al-‘Alamin",
				en: "of all worlds",
				hi: "सारे जहानों के",
				ur: "تمام جہانوں کے",
				wbwWordPath: "wbw/001_002_004.mp3"
			},
			{
				arabic: "ٱلرَّحْمَـٰنِ",
				translit: "Ar-Rahman",
				en: "The Most Merciful (to all)",
				hi: "बेहद मेहरबान",
				ur: "بے حد مہربان",
				wbwWordPath: "wbw/001_003_001.mp3"
			},
			{
				arabic: "ٱلرَّحِيمِ",
				translit: "Ar-Rahim",
				en: "The Especially Merciful",
				hi: "नहायत रहम वाले",
				ur: "نہایت رحم فرمانے والے",
				wbwWordPath: "wbw/001_003_002.mp3"
			},
			{
				arabic: "مَـٰلِكِ",
				translit: "Maliki",
				en: "Master / Sovereign",
				hi: "मालिक",
				ur: "مالک",
				wbwWordPath: "wbw/001_004_001.mp3"
			},
			{
				arabic: "يَوْمِ",
				translit: "Yawmi",
				en: "of the Day",
				hi: "उस दिन के",
				ur: "اس دن کے",
				wbwWordPath: "wbw/001_004_002.mp3"
			},
			{
				arabic: "ٱلدِّينِ",
				translit: "Ad-Din",
				en: "of Recompense",
				hi: "बदले (जज़ा) के",
				ur: "جزا کے",
				wbwWordPath: "wbw/001_004_003.mp3"
			},
			{
				arabic: "إِيَّاكَ",
				translit: "Iyyaka",
				en: "You alone",
				hi: "हम सिर्फ़ तेरी ही",
				ur: "ہم صرف تیری ہی",
				wbwWordPath: "wbw/001_005_001.mp3"
			},
			{
				arabic: "نَعْبُدُ",
				translit: "Na’budu",
				en: "we worship",
				hi: "इबादत करते हैं",
				ur: "عبادت کرتے ہیں",
				wbwWordPath: "wbw/001_005_002.mp3"
			},
			{
				arabic: "وَإِيَّاكَ",
				translit: "Wa iyyaka",
				en: "and You alone",
				hi: "और तुझ ही से",
				ur: "اور تجھ ہی سے",
				wbwWordPath: "wbw/001_005_003.mp3"
			},
			{
				arabic: "نَسْتَعِينُ",
				translit: "Nasta’in",
				en: "we ask for help",
				hi: "मदद माँगते हैं",
				ur: "مدد مانگتے ہیں",
				wbwWordPath: "wbw/001_005_004.mp3"
			},
			{
				arabic: "ٱهْدِنَا",
				translit: "Ihdina",
				en: "Guide us",
				hi: "हमें हिदायत दे",
				ur: "ہمیں ہدایت دے",
				wbwWordPath: "wbw/001_006_001.mp3"
			},
			{
				arabic: "ٱلصِّرَٰطَ",
				translit: "As-Sirata",
				en: "to the path",
				hi: "उस रास्ते की",
				ur: "اس راستے کی",
				wbwWordPath: "wbw/001_006_002.mp3"
			},
			{
				arabic: "ٱلْمُسْتَقِيمَ",
				translit: "Al-Mustaqim",
				en: "that is straight",
				hi: "जो सीधा है",
				ur: "جو سیدھا ہے",
				wbwWordPath: "wbw/001_006_003.mp3"
			}
		]
	},
	{
		id: "sana",
		shortLabel: "Sana",
		title: "Opening Supplication (Thana)",
		whereUsed: "Quietly after Takbiratul Ihram in 1st Rak’ah",
		khushuTip: "Feel yourself stepping out of work & worries into the royal court of Allah.",
		source: "Sunan Abi Dawud 775 · Jami` at-Tirmidhi 243",
		arabicFull: "سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ وَتَبَارَكَ اسْمُكَ وَتَعَالَىٰ جَدُّكَ وَلَا إِلَٰهَ غَيْرُكَ",
		words: [
			{
				arabic: "سُبْحَانَكَ",
				translit: "Subhanaka",
				en: "Glory & perfection be to You",
				hi: "तू पाक है",
				ur: "تو پاک ہے",
				wbwWordPath: "wbw/002_032_002.mp3"
			},
			{
				arabic: "اللَّهُمَّ",
				translit: "Allahumma",
				en: "O Allah",
				hi: "ऐ अल्लाह",
				ur: "اے اللہ",
				wbwWordPath: "wbw/003_026_002.mp3"
			},
			{
				arabic: "وَبِحَمْدِكَ",
				translit: "Wa bi-hamdika",
				en: "and with Your praise",
				hi: "और तेरी तारीफ़ के साथ",
				ur: "اور تیری حمد کے ساتھ"
			},
			{
				arabic: "وَتَبَارَكَ",
				translit: "Wa tabaraka",
				en: "and blessed is",
				hi: "और बरकत वाला है",
				ur: "اور برکت والا ہے"
			},
			{
				arabic: "اسْمُكَ",
				translit: "Ismuka",
				en: "Your Name",
				hi: "तेरा नाम",
				ur: "تیرا نام"
			},
			{
				arabic: "وَتَعَالَىٰ",
				translit: "Wa ta’ala",
				en: "and exalted is",
				hi: "और बहुत बुलंद है",
				ur: "اور بہت بلند ہے"
			},
			{
				arabic: "جَدُّكَ",
				translit: "Jadduka",
				en: "Your Majesty",
				hi: "तेरी शान",
				ur: "تیری شان"
			},
			{
				arabic: "وَلَا إِلَٰهَ",
				translit: "Wa la ilaha",
				en: "and there is no deity worthy of worship",
				hi: "और कोई माबूद नहीं",
				ur: "اور کوئی معبود نہیں"
			},
			{
				arabic: "غَيْرُكَ",
				translit: "Ghayruka",
				en: "besides You",
				hi: "तेरे सिवा",
				ur: "تیرے سوا"
			}
		]
	},
	{
		id: "ruku",
		shortLabel: "Ruku",
		title: "Ruku & Rising (Qawmah)",
		whereUsed: "While bowing and standing upright again",
		khushuTip: "As your back bows, let go of ego — remind your heart that only Allah is Al-Adhim (The Supreme).",
		source: "Sahih Muslim 772 · Sahih al-Bukhari 796",
		arabicFull: "سُبْحَانَ رَبِّيَ الْعَظِيمِ ۝ سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ ۝ رَبَّنَا وَلَكَ الْحَمْدُ",
		words: [
			{
				arabic: "سُبْحَانَ",
				translit: "Subhana",
				en: "Glory & perfection be to",
				hi: "पाक है",
				ur: "پاک ہے",
				wbwWordPath: "wbw/017_001_001.mp3"
			},
			{
				arabic: "رَبِّيَ",
				translit: "Rabbiya",
				en: "my Lord",
				hi: "मेरा रब",
				ur: "میرا رب"
			},
			{
				arabic: "الْعَظِيمِ",
				translit: "Al-‘Adhim",
				en: "The Most Great",
				hi: "सबसे अज़ीम (महान)",
				ur: "سب سے عظیم",
				wbwWordPath: "wbw/056_074_004.mp3"
			},
			{
				arabic: "سَمِعَ اللَّهُ",
				translit: "Sami’Allahu",
				en: "Allah hears & accepts",
				hi: "अल्लाह ने सुन लिया",
				ur: "اللہ نے سن لیا"
			},
			{
				arabic: "لِمَنْ حَمِدَهُ",
				translit: "Liman hamidah",
				en: "whoever praises Him",
				hi: "उसको जिसने उसकी तारीफ़ की",
				ur: "اس کو جس نے اس کی تعریف کی"
			},
			{
				arabic: "رَبَّنَا",
				translit: "Rabbana",
				en: "Our Lord",
				hi: "ऐ हमारे रब",
				ur: "اے ہمارے رب",
				wbwWordPath: "wbw/002_201_005.mp3"
			},
			{
				arabic: "وَلَكَ الْحَمْدُ",
				translit: "Wa lakal-hamd",
				en: "to You belongs all praise",
				hi: "तेरे ही लिए तमाम तारीफ़ है",
				ur: "تیرے ہی لیے تمام تعریف ہے"
			}
		]
	},
	{
		id: "sujud",
		shortLabel: "Sujud",
		title: "Sujud & Sitting Between (Jalsa)",
		whereUsed: "Prostration on the ground & sitting calmly between",
		khushuTip: "You are closest to Allah right here — whisper your deepest personal worry in Sujud (Sahih Muslim 482).",
		source: "Sahih Muslim 482 · Sunan Abi Dawud 850",
		arabicFull: "سُبْحَانَ رَبِّيَ الْأَعْلَىٰ ۝ رَبِّ اغْفِرْ لِي وَارْحَمْنِي وَاهْدِنِي وَارْزُقْنِي",
		words: [
			{
				arabic: "سُبْحَانَ",
				translit: "Subhana",
				en: "Glory & perfection be to",
				hi: "पाक है",
				ur: "پاک ہے",
				wbwWordPath: "wbw/017_001_001.mp3"
			},
			{
				arabic: "رَبِّيَ",
				translit: "Rabbiya",
				en: "my Lord",
				hi: "मेरा रब",
				ur: "میرا رب"
			},
			{
				arabic: "الْأَعْلَىٰ",
				translit: "Al-A’la",
				en: "The Most High",
				hi: "सबसे बुलंद (आला)",
				ur: "سب سے بلند",
				wbwWordPath: "wbw/087_001_004.mp3"
			},
			{
				arabic: "رَبِّ اغْفِرْ لِي",
				translit: "Rabbigh-fir li",
				en: "My Lord, forgive me",
				hi: "ऐ मेरे रब मुझे माफ़ कर दे",
				ur: "اے میرے رب مجھے معاف فرما"
			},
			{
				arabic: "وَارْحَمْنِي",
				translit: "War-hamni",
				en: "have mercy on me",
				hi: "मुझ पर रहम फ़रमा",
				ur: "مجھ پر رحم فرما"
			},
			{
				arabic: "وَاهْدِنِي",
				translit: "Wah-dini",
				en: "guide me",
				hi: "मुझे हिदायत दे",
				ur: "مجھے ہدایت دے"
			},
			{
				arabic: "وَارْزُقْنِي",
				translit: "War-zuqni",
				en: "and provide for me",
				hi: "और मुझे रिज़्क़ दे",
				ur: "اور مجھے رزق عطا فرما"
			}
		]
	},
	{
		id: "tashahhud",
		shortLabel: "Tashahhud",
		title: "At-Tahiyyat (Tashahhud)",
		whereUsed: "Sitting in the 2nd & final Rak’ah",
		khushuTip: "Remember that every Muslim’s salam in Tashahhud reaches every righteous servant of Allah across the earth.",
		source: "Sahih al-Bukhari 831 · Sahih Muslim 402",
		arabicFull: "التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ السَّلَامُ عَلَيْنَا وَعَلَىٰ عِبَادِ اللَّهِ الصَّالِحِينَ",
		words: [
			{
				arabic: "التَّحِيَّاتُ",
				translit: "At-Tahiyyatu",
				en: "All verbal greetings & honors",
				hi: "तमाम ज़बानी इबादतें",
				ur: "تمام قولی عبادتیں"
			},
			{
				arabic: "لِلَّهِ",
				translit: "Lillahi",
				en: "belong to Allah",
				hi: "अल्लाह के लिए हैं",
				ur: "اللہ کے لیے ہیں",
				wbwWordPath: "wbw/001_002_002.mp3"
			},
			{
				arabic: "وَالصَّلَوَاتُ",
				translit: "Was-salawatu",
				en: "and all physical prayers",
				hi: "और तमाम बदनी इबादतें",
				ur: "اور تمام بدنی عبادتیں"
			},
			{
				arabic: "وَالطَّيِّبَاتُ",
				translit: "Wat-tayyibat",
				en: "and all pure/charitable deeds",
				hi: "और तमाम माली पाकीज़ा नेकियाँ",
				ur: "اور تمام مالی پاکیزہ عبادتیں"
			},
			{
				arabic: "السَّلَامُ عَلَيْكَ",
				translit: "As-salamu ‘alayka",
				en: "Peace be upon you",
				hi: "आप पर सलाम हो",
				ur: "آپ پر سلام ہو"
			},
			{
				arabic: "أَيُّهَا النَّبِيُّ",
				translit: "Ayyuhan-Nabiyyu",
				en: "O Prophet ﷺ",
				hi: "ऐ नबी ﷺ",
				ur: "اے نبی ﷺ"
			},
			{
				arabic: "وَرَحْمَةُ اللَّهِ",
				translit: "Wa rahmatullahi",
				en: "and the mercy of Allah",
				hi: "और अल्लाह की रहमत",
				ur: "اور اللہ کی رحمت"
			},
			{
				arabic: "وَبَرَكَاتُهُ",
				translit: "Wa barakatuh",
				en: "and His blessings",
				hi: "और उसकी बरकतें",
				ur: "اور اس کی برکتیں"
			},
			{
				arabic: "عِبَادِ اللَّهِ الصَّالِحِينَ",
				translit: "‘Ibadillahis-salihin",
				en: "the righteous servants of Allah",
				hi: "अल्लाह के नेक बंदों पर",
				ur: "اللہ کے نیک بندوں پر"
			}
		]
	},
	{
		id: "durood",
		shortLabel: "Durood",
		title: "Salawat (Durood Ibrahim)",
		whereUsed: "Final sitting before Salam",
		khushuTip: "Send Salawat with real love for Prophet Muhammad ﷺ — Allah sends ten blessings back to you for each one.",
		source: "Sahih al-Bukhari 3370 · Sahih Muslim 406",
		arabicFull: "اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَىٰ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ",
		words: [
			{
				arabic: "اللَّهُمَّ",
				translit: "Allahumma",
				en: "O Allah",
				hi: "ऐ अल्लाह",
				ur: "اے اللہ",
				wbwWordPath: "wbw/003_026_002.mp3"
			},
			{
				arabic: "صَلِّ عَلَىٰ",
				translit: "Salli ‘ala",
				en: "send peace & honor upon",
				hi: "रहमत नाज़िल फ़रमा",
				ur: "رحمت نازل فرما"
			},
			{
				arabic: "مُحَمَّدٍ",
				translit: "Muhammadin",
				en: "Muhammad ﷺ",
				hi: "मुहम्मद ﷺ पर",
				ur: "محمد ﷺ پر",
				wbwWordPath: "wbw/048_029_001.mp3"
			},
			{
				arabic: "وَعَلَىٰ آلِ",
				translit: "Wa ‘ala aali",
				en: "and upon the family of",
				hi: "और उनकी आल पर",
				ur: "اور ان کی آل پر"
			},
			{
				arabic: "كَمَا صَلَّيْتَ",
				translit: "Kama sallayta",
				en: "just as You honored",
				hi: "जैसे तूने रहमत भेजी",
				ur: "جیسے تو نے رحمت بھیجی"
			},
			{
				arabic: "إِبْرَاهِيمَ",
				translit: "Ibrahima",
				en: "Prophet Ibrahim (AS)",
				hi: "इब्राहीम (अ.स.) पर",
				ur: "ابراہیم (ع) پر",
				wbwWordPath: "wbw/002_124_003.mp3"
			},
			{
				arabic: "إِنَّكَ",
				translit: "Innaka",
				en: "Indeed You are",
				hi: "बेशक तू ही है",
				ur: "بے شک تو ہی ہے",
				wbwWordPath: "wbw/003_008_013.mp3"
			},
			{
				arabic: "حَمِيدٌ",
				translit: "Hamidun",
				en: "Most Praiseworthy",
				hi: "तारीफ़ के लायक़",
				ur: "تعریف کے لائق",
				wbwWordPath: "wbw/011_073_012.mp3"
			},
			{
				arabic: "مَجِيدٌ",
				translit: "Majid",
				en: "Most Glorious",
				hi: "बड़ी बुज़ुर्गी वाला",
				ur: "بڑی بزرگی والا",
				wbwWordPath: "wbw/011_073_013.mp3"
			}
		]
	}
];
var HEART_RESCUE_MOODS = [
	{
		id: "anxious",
		label: "Anxious / Stressed",
		shortPrompt: "Racing thoughts & heavy chest",
		accentBg: "from-[#0E3F24] to-[#14532D]",
		ayah: {
			surahNumber: 13,
			ayahNumber: 28,
			refLabel: "Surah Ar-Ra’d 13:28",
			arabic: "أَلَا بِذِكْرِ ٱللَّهِ تَطْمَئِنُّ ٱلْقُلُوبُ",
			translit: "Ala bi-dhikrillahi tatma’innul-qulub",
			en: "Unquestionably, by the remembrance of Allah do hearts find true tranquility.",
			hi: "सुन लो! अल्लाह की याद ही से दिलों को असली सुकून मिलता है।",
			ur: "خبردار! اللہ کے ذکر ہی سے دلوں کو حقیقی اطمینان ملتا ہے۔"
		},
		dua: {
			title: "Prophetic Dua for Relief from Anxiety",
			arabic: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ",
			translit: "Allahumma inni a’udhu bika minal-hammi wal-hazan",
			en: "O Allah, I seek refuge in You from worry and grief.",
			hi: "ऐ अल्लाह! मैं फ़िक्र और ग़म से तेरी पनाह माँगता हूँ।",
			ur: "اے اللہ! میں فکر اور غم سے تیری پناہ مانگتا ہوں۔",
			source: "Sahih al-Bukhari 6369"
		},
		dhikr: {
			arabic: "حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ",
			translit: "Hasbunallahu wa ni’mal-wakil",
			meaning: "Allah is sufficient for us, and He is the best Disposer of affairs.",
			targetCount: 11,
			breathCue: "Breathe in slowly · Exhale your worries to Allah"
		}
	},
	{
		id: "rizq",
		label: "Financial Worry",
		shortPrompt: "Debt, bills, or career stress",
		accentBg: "from-[#14532D] to-[#1E6B3E]",
		ayah: {
			surahNumber: 65,
			ayahNumber: 3,
			refLabel: "Surah At-Talaq 65:3",
			arabic: "وَمَن يَتَوَكَّلْ عَلَى ٱللَّهِ فَهُوَ حَسْبُهُۥ",
			translit: "Wa man yatawakkal ‘alallahi fahuwa hasbuh",
			en: "And whoever relies upon Allah — then He is sufficient for them.",
			hi: "और जो कोई अल्लाह पर भरोसा करे, तो अल्लाह उसके लिए काफ़ी है।",
			ur: "اور جو کوئی اللہ پر توکل کرے تو وہ اس کے لیے کافی ہے۔"
		},
		dua: {
			title: "Dua for Halal Rizq & Relief from Debt",
			arabic: "اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ وَأَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ",
			translit: "Allahummak-fini bi-halalika ‘an haramika wa aghnini bi-fadlika ‘amman siwak",
			en: "O Allah, suffice me with Your lawful provision over the unlawful, and enrich me by Your grace.",
			hi: "ऐ अल्लाह! मुझे अपने हलाल से काफ़ी कर दे और अपने फ़ज़्ल से ग़नी बना दे।",
			ur: "اے اللہ! مجھے اپنے حلال سے کافی کر دے اور اپنے فضل سے دوسروں سے بے نیاز فرما۔",
			source: "Jami` at-Tirmidhi 3563"
		},
		dhikr: {
			arabic: "أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ",
			translit: "Astaghfirullaha al-‘Adhim",
			meaning: "I seek forgiveness from Allah, the Most Great (opens doors of Rizq — Quran 71:10-12).",
			targetCount: 33,
			breathCue: "Istighfar unlocks ease & barakah in Rizq"
		}
	},
	{
		id: "sad",
		label: "Sad or Lonely",
		shortPrompt: "Heartbreak, loss, or quiet heaviness",
		accentBg: "from-[#0F3826] to-[#1A593B]",
		ayah: {
			surahNumber: 94,
			ayahNumber: 6,
			refLabel: "Surah Ash-Sharh 94:6",
			arabic: "إِنَّ مَعَ ٱلْعُسْرِ يُسْرًا",
			translit: "Inna ma’al-‘usri yusra",
			en: "Indeed, with hardship comes ease.",
			hi: "बेशक हर मुश्किल के साथ आसानी है।",
			ur: "بے شک ہر مشکل کے ساتھ آسانی ہے۔"
		},
		dua: {
			title: "Dua of Prophet Yunus (AS) in Distress",
			arabic: "لَا إِلَٰهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ",
			translit: "La ilaha illa Anta subhanaka inni kuntu minaz-zalimin",
			en: "There is no deity except You; exalted are You. Indeed, I have been of the wrongdoers.",
			hi: "तेरे सिवा कोई माबूद नहीं, तू पाक है, बेशक मैं ही क़सूरवार था।",
			ur: "تیرے سوا کوئی معبود نہیں، تو پاک ہے، بے شک میں ہی قصوروار تھا۔",
			source: "Quran 21:87 · Jami` at-Tirmidhi 3505"
		},
		dhikr: {
			arabic: "يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ",
			translit: "Ya Hayyu Ya Qayyum bi-rahmatika astaghith",
			meaning: "O Ever-Living, O Sustainer, in Your mercy I seek relief.",
			targetCount: 11,
			breathCue: "You are never alone — Allah hears every tear"
		}
	},
	{
		id: "angry",
		label: "Angry / Frustrated",
		shortPrompt: "Cooling down before reacting",
		accentBg: "from-[#11422A] to-[#1B603C]",
		ayah: {
			surahNumber: 3,
			ayahNumber: 134,
			refLabel: "Surah Aal-Imran 3:134",
			arabic: "وَٱلْكَـٰظِمِينَ ٱلْغَيْظَ وَٱلْعَافِينَ عَنِ ٱلنَّاسِ ۗ وَٱللَّهُ يُحِبُّ ٱلْمُحْسِنِينَ",
			translit: "Wal-kaziminal-ghayza wal-‘afina ‘anin-nas wallahu yuhibbul-muhsinin",
			en: "Those who restrain anger and pardon people — and Allah loves the doers of good.",
			hi: "जो ग़ुस्सा पी जाते हैं और लोगों को माफ़ करते हैं, अल्लाह नेक लोगों से मोहब्बत करता है।",
			ur: "جو غصہ پی جاتے ہیں اور لوگوں کو معاف کرتے ہیں، اللہ احسان کرنے والوں سے محبت کرتا ہے۔"
		},
		dua: {
			title: "Prophetic Shield Against Anger",
			arabic: "أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ",
			translit: "A’udhu billahi minash-shaytanir-rajim",
			en: "I seek refuge in Allah from Shaytan, the accursed.",
			hi: "मैं शैतान मरदूद से अल्लाह की पनाह माँगता हूँ।",
			ur: "میں شیطان مردود سے اللہ کی پناہ مانگتا ہوں۔",
			source: "Sahih al-Bukhari 6115"
		},
		dhikr: {
			arabic: "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",
			translit: "La hawla wa la quwwata illa billah",
			meaning: "There is no power nor strength except through Allah.",
			targetCount: 11,
			breathCue: "Sit down, take 3 deep breaths & cool your heart"
		}
	},
	{
		id: "guidance",
		label: "Need Guidance",
		shortPrompt: "Big decision or feeling lost",
		accentBg: "from-[#0D3B23] to-[#165734]",
		ayah: {
			surahNumber: 2,
			ayahNumber: 186,
			refLabel: "Surah Al-Baqarah 2:186",
			arabic: "فَإِنِّى قَرِيبٌ ۖ أُجِيبُ دَعْوَةَ ٱلدَّاعِ إِذَا دَعَانِ",
			translit: "Fa-inni qarib, ujibu da’watad-da’i idha da’an",
			en: "Indeed I am near. I respond to the call of the supplicant when they call upon Me.",
			hi: "बेशक मैं बहुत क़रीब हूँ, पुकारने वाले की दुआ क़बूल करता हूँ जब वह मुझे पुकारे।",
			ur: "بے شک میں قریب ہوں، پکارنے والے کی دعا قبول کرتا ہوں جب وہ مجھے پکارے۔"
		},
		dua: {
			title: "Quranic Dua for Clarity & Straight Path",
			arabic: "رَبَّنَا آتِنَا مِنْ لَدُنْكَ رَحْمَةً وَهَيِّئْ لَنَا مِنْ أَمْرِنَا رَشَدًا",
			translit: "Rabbana atina min ladunka rahmatan wa hayyi’ lana min amrina rashada",
			en: "Our Lord, grant us mercy from Yourself and prepare for us right guidance in our affair.",
			hi: "ऐ हमारे रब! हमें अपनी ख़ास रहमत दे और हमारे काम में दुरुस्त राह निकाल दे।",
			ur: "اے ہمارے رب! ہمیں اپنے پاس سے رحمت عطا فرما اور ہمارے کام میں درست راہ بنا دے۔",
			source: "Surah Al-Kahf 18:10"
		},
		dhikr: {
			arabic: "يَا هَادِي اهْدِنِي الصِّرَاطَ الْمُسْتَقِيمَ",
			translit: "Ya Hadi ihdinis-siratal-mustaqim",
			meaning: "O Guide, guide me to what is best and straight.",
			targetCount: 11,
			breathCue: "Trust Allah’s timing — clarity comes with Istikhara & Dua"
		}
	},
	{
		id: "grateful",
		label: "Grateful & Peaceful",
		shortPrompt: "Thanking Allah for today’s blessings",
		accentBg: "from-[#14532D] to-[#16A34A]",
		ayah: {
			surahNumber: 14,
			ayahNumber: 7,
			refLabel: "Surah Ibrahim 14:7",
			arabic: "لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ",
			translit: "La’in shakartum la-azidannakum",
			en: "If you are grateful, I will surely increase you in blessings.",
			hi: "अगर तुम शुक्र अदा करोगे, तो मैं तुम्हें और ज़्यादा दूँगा।",
			ur: "اگر تم شکر کرو گے تو میں تمہیں ضرور اور زیادہ دوں گا۔"
		},
		dua: {
			title: "Dua for Gratitude & Worship",
			arabic: "اللَّهُمَّ أَعِنِّي عَلَىٰ ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ",
			translit: "Allahumma a’inni ‘ala dhikrika wa shukrika wa husni ‘ibadatik",
			en: "O Allah, help me to remember You, thank You, and worship You in the best manner.",
			hi: "ऐ अल्लाह! अपने ज़िक्र, शुक्र और बेहतरीन इबादत में मेरी मदद फ़रमा।",
			ur: "اے اللہ! اپنے ذکر، شکر اور بہترین عبادت پر میری مدد فرما۔",
			source: "Sunan Abi Dawud 1522"
		},
		dhikr: {
			arabic: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ",
			translit: "Alhamdulillahi Rabbil-‘Alamin",
			meaning: "All praise and gratitude belong to Allah, Lord of all worlds.",
			targetCount: 33,
			breathCue: "Count 3 quiet blessings from today while tapping"
		}
	}
];
var MICRO_WIRD_PRESETS = [
	{
		id: "3min",
		minutes: 3,
		label: "3 Min · Quick Peace",
		tagline: "Zero-excuse workday pause",
		surahNumber: 112,
		surahName: "Surah Al-Ikhlas",
		startAyah: 1,
		endAyah: 4,
		practicalTakeaway: "Reciting Surah Al-Ikhlas 3 times equals the reward of the entire Quran — anchor your busy day in Tawhid."
	},
	{
		id: "5min",
		minutes: 5,
		label: "5 Min · Commute Shield",
		tagline: "Protection & heart reset",
		surahNumber: 2,
		surahName: "Ayat al-Kursi (Al-Baqarah)",
		startAyah: 255,
		endAyah: 257,
		practicalTakeaway: "Ayat al-Kursi brings divine protection through work, travel, and sleep — Allah never tires of guarding you."
	},
	{
		id: "10min",
		minutes: 10,
		label: "10 Min · Nightly Barakah",
		tagline: "Deep reflection before sleep",
		surahNumber: 67,
		surahName: "Surah Al-Mulk (Opening)",
		startAyah: 1,
		endAyah: 10,
		practicalTakeaway: "Surah Al-Mulk reminds us that life’s ups and downs are a purposeful test — recite nightly for protection & peace."
	}
];
var NAMAZ_TOP_10_SURAHS = [
	{
		surahNumber: 1,
		nameTranslit: "Al-Fatiha",
		nameArabic: "الفاتحة",
		ayahCount: 7,
		roleTip: "Essential in every Rak’ah"
	},
	{
		surahNumber: 105,
		nameTranslit: "Al-Fil",
		nameArabic: "الفيل",
		ayahCount: 5,
		roleTip: "Short Salah Surah"
	},
	{
		surahNumber: 106,
		nameTranslit: "Quraysh",
		nameArabic: "قريش",
		ayahCount: 4,
		roleTip: "Gratitude & safety"
	},
	{
		surahNumber: 107,
		nameTranslit: "Al-Ma’un",
		nameArabic: "الماعون",
		ayahCount: 7,
		roleTip: "Mindful Salah & charity"
	},
	{
		surahNumber: 108,
		nameTranslit: "Al-Kawthar",
		nameArabic: "الكوثر",
		ayahCount: 3,
		roleTip: "Shortest Surah"
	},
	{
		surahNumber: 109,
		nameTranslit: "Al-Kafirun",
		nameArabic: "الكافرون",
		ayahCount: 6,
		roleTip: "Sunnah of Fajr & Maghrib"
	},
	{
		surahNumber: 110,
		nameTranslit: "An-Nasr",
		nameArabic: "النصر",
		ayahCount: 3,
		roleTip: "Victory & Istighfar"
	},
	{
		surahNumber: 111,
		nameTranslit: "Al-Masad",
		nameArabic: "المسد",
		ayahCount: 5,
		roleTip: "Short Makkan Surah"
	},
	{
		surahNumber: 112,
		nameTranslit: "Al-Ikhlas",
		nameArabic: "الإخلاص",
		ayahCount: 4,
		roleTip: "1/3rd of Quran in reward"
	},
	{
		surahNumber: 113,
		nameTranslit: "Al-Falaq",
		nameArabic: "الفلق",
		ayahCount: 5,
		roleTip: "Morning & night shield"
	},
	{
		surahNumber: 114,
		nameTranslit: "An-Nas",
		nameArabic: "الناس",
		ayahCount: 6,
		roleTip: "Protection of the heart"
	}
];
var KHUSHU_MASTERED_KEY = "ilmizo_salah_khushu_mastered_v1";
var MICRO_WIRD_KEY = "ilmizo_micro_wird_log_v1";
var NAMAZ_SURAH_MASTERY_KEY = "ilmizo_namaz_surah_mastery_v1";
function getTodayIsoDateKey(now = /* @__PURE__ */ new Date()) {
	return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}
function loadSalahKhushuMasteredIds() {
	if (typeof localStorage === "undefined") return [];
	try {
		const raw = localStorage.getItem(KHUSHU_MASTERED_KEY);
		const parsed = raw ? JSON.parse(raw) : [];
		return Array.isArray(parsed) ? parsed.filter((x) => typeof x === "string") : [];
	} catch {
		return [];
	}
}
function toggleSalahKhushuMastered(sectionId) {
	const current = loadSalahKhushuMasteredIds();
	const next = current.includes(sectionId) ? current.filter((id) => id !== sectionId) : [...current, sectionId];
	if (typeof localStorage !== "undefined") try {
		localStorage.setItem(KHUSHU_MASTERED_KEY, JSON.stringify(next));
	} catch {}
	return next;
}
function loadMicroWirdLog() {
	const fallback = {
		completedDates: [],
		lastPresetId: "5min",
		totalSessions: 0
	};
	if (typeof localStorage === "undefined") return fallback;
	try {
		const raw = localStorage.getItem(MICRO_WIRD_KEY);
		if (!raw) return fallback;
		const parsed = JSON.parse(raw);
		return {
			completedDates: Array.isArray(parsed.completedDates) ? parsed.completedDates : [],
			lastPresetId: parsed.lastPresetId === "3min" || parsed.lastPresetId === "5min" || parsed.lastPresetId === "10min" ? parsed.lastPresetId : "5min",
			totalSessions: typeof parsed.totalSessions === "number" ? parsed.totalSessions : 0
		};
	} catch {
		return fallback;
	}
}
function recordMicroWirdCompletion(presetId, now = /* @__PURE__ */ new Date()) {
	const state = loadMicroWirdLog();
	const todayKey = getTodayIsoDateKey(now);
	const next = {
		completedDates: state.completedDates.includes(todayKey) ? state.completedDates : [todayKey, ...state.completedDates].slice(0, 60),
		lastPresetId: presetId,
		totalSessions: state.totalSessions + 1
	};
	if (typeof localStorage !== "undefined") try {
		localStorage.setItem(MICRO_WIRD_KEY, JSON.stringify(next));
	} catch {}
	return next;
}
function loadNamazSurahMastery() {
	if (typeof localStorage === "undefined") return {};
	try {
		const raw = localStorage.getItem(NAMAZ_SURAH_MASTERY_KEY);
		if (!raw) return {};
		const parsed = JSON.parse(raw);
		return parsed && typeof parsed === "object" ? parsed : {};
	} catch {
		return {};
	}
}
function computeNextRevisionIntervalDays(scorePct) {
	if (scorePct >= 95) return 7;
	if (scorePct >= 85) return 3;
	return 1;
}
function markNamazSurahPracticed(surahNumber, scorePct, now = /* @__PURE__ */ new Date()) {
	const all = loadNamazSurahMastery();
	const clampedScore = Math.max(0, Math.min(100, Math.round(scorePct)));
	const existing = all[surahNumber];
	const intervalDays = computeNextRevisionIntervalDays(clampedScore);
	const nextDate = new Date(now.getTime() + intervalDays * 24 * 60 * 60 * 1e3);
	const updated = {
		surahNumber,
		bestScorePct: Math.max(existing?.bestScorePct ?? 0, clampedScore),
		practiceCount: (existing?.practiceCount ?? 0) + 1,
		lastPracticedIso: now.toISOString(),
		nextRevisionIso: nextDate.toISOString(),
		intervalDays
	};
	const nextMap = {
		...all,
		[surahNumber]: updated
	};
	if (typeof localStorage !== "undefined") try {
		localStorage.setItem(NAMAZ_SURAH_MASTERY_KEY, JSON.stringify(nextMap));
	} catch {}
	return nextMap;
}
function getDueNamazRevisionSurahs(masteryMap, now = /* @__PURE__ */ new Date()) {
	const nowMs = now.getTime();
	return NAMAZ_TOP_10_SURAHS.filter((item) => {
		const rec = masteryMap[item.surahNumber];
		if (!rec) return false;
		return new Date(rec.nextRevisionIso).getTime() <= nowMs || rec.bestScorePct < 85;
	});
}
// src/components/adult/RecitationPracticeStudio.tsx
var QUICK_PRACTICE_SURAHS = [
	1,
	112,
	113,
	114,
	108,
	103,
	109,
	67
];
var FREQUENCY_BAR_COUNT = 12;
var IDLE_BARS = Array.from({ length: FREQUENCY_BAR_COUNT }, () => 12);
var MAX_AI_RECORD_SECONDS = 25;
function formatTimerSeconds(seconds) {
	const mins = Math.floor(seconds / 60);
	const secs = seconds % 60;
	return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}
/**
* Real-time microphone signal processing indicator.
* Renders 12 live frequency bars + live input volume level driven by Web Audio API AnalyserNode.
*/
var LiveMicSignalIndicator = ({ isListening, bars, volumePct, signalSource, label = "Mic Active", timerText }) => {
	if (!isListening) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		role: "status",
		"aria-live": "polite",
		"aria-label": `Microphone active, input level ${volumePct} percent`,
		className: "rounded-2xl bg-[#072B1B] dark:bg-[#051F14] border border-[#DFB958]/45 px-3.5 py-2.5 flex items-center justify-between gap-3 text-white",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-2.5 min-w-0",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "inline-flex items-center gap-1.5 text-xs font-extrabold text-[#FDE68A] whitespace-nowrap",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "w-2 h-2 rounded-full bg-rose-400 animate-pulse",
						"aria-hidden": "true"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label }),
					timerText && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-white/90 tabular-nums",
						children: timerText
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"aria-hidden": "true",
				className: "flex items-end gap-1 h-7",
				children: bars.map((heightPct, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					style: { height: `${Math.max(14, Math.min(100, Math.round(heightPct)))}%` },
					className: `w-1.5 rounded-full transition-[height] duration-75 ${heightPct > 68 ? "bg-[#F5B935]" : heightPct > 35 ? "bg-[#4ADE80]" : "bg-emerald-300/70"}`
				}, idx))
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "text-right shrink-0 tabular-nums",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-xs font-extrabold text-white",
				children: [volumePct, "%"]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-[11px] font-semibold text-emerald-200/80",
				children: signalSource === "live_analyser" ? "Live Signal" : "Voice Input"
			})]
		})]
	});
};
/**
* RecitationPracticeStudio
* 100% Free distraction-free recitation studio featuring:
*  - Real AI Voice Recitation Coach (MediaRecorder + Gemini 4 Hydrogen Arabic/Tajweed verification)
*  - Hide/Reveal Surah text toggle (defaults to Hidden Blind Mode)
*  - Strict Mistake-Lock cursor that reveals ONLY verified Arabic words and stops on errors
*  - Smart Weak-Ayah Auto-Tracker ("Needs Practice" queue with 1-tap drill jump)
*  - Real-time Web Audio API 12-bar frequency & volume indicator
*  - Instant Live Mic + Assisted Tap / Simulate validation modes
*/
var RecitationPracticeStudio = ({ onClose, user, initialSurahNumber = 1 }) => {
	const [surahNumber, setSurahNumber] = (0, import_react.useState)(initialSurahNumber);
	const [surahPayload, setSurahPayload] = (0, import_react.useState)(null);
	const [loadingSurah, setLoadingSurah] = (0, import_react.useState)(false);
	const [showSurahPicker, setShowSurahPicker] = (0, import_react.useState)(false);
	const [surahQuery, setSurahQuery] = (0, import_react.useState)("");
	const [coachMode, setCoachMode] = (0, import_react.useState)("ai_voice");
	const [isSurahHidden, setIsSurahHidden] = (0, import_react.useState)(true);
	const [cursor, setCursor] = (0, import_react.useState)(0);
	const [mistakeCount, setMistakeCount] = (0, import_react.useState)(0);
	const [mistakeBanner, setMistakeBanner] = (0, import_react.useState)(null);
	const [peekingIndex, setPeekingIndex] = (0, import_react.useState)(null);
	const [isAiRecording, setIsAiRecording] = (0, import_react.useState)(false);
	const [aiRecordSeconds, setAiRecordSeconds] = (0, import_react.useState)(0);
	const [isAiAnalyzing, setIsAiAnalyzing] = (0, import_react.useState)(false);
	const [aiCoachError, setAiCoachError] = (0, import_react.useState)(null);
	const [aiFeedback, setAiFeedback] = (0, import_react.useState)(null);
	const [masteredToast, setMasteredToast] = (0, import_react.useState)(null);
	const [autoStopOnSilence, setAutoStopOnSilence] = (0, import_react.useState)(true);
	const [lastRecordedClip, setLastRecordedClip] = (0, import_react.useState)(null);
	const [isComparingSideBySide, setIsComparingSideBySide] = (0, import_react.useState)(false);
	const [weakAyahs, setWeakAyahs] = (0, import_react.useState)(() => loadWeakAyahRecords());
	const [isListening, setIsListening] = (0, import_react.useState)(false);
	const [micSupported, setMicSupported] = (0, import_react.useState)(true);
	const [lastHeardText, setLastHeardText] = (0, import_react.useState)("");
	const [frequencyBars, setFrequencyBars] = (0, import_react.useState)(IDLE_BARS);
	const [volumePct, setVolumePct] = (0, import_react.useState)(0);
	const [signalSource, setSignalSource] = (0, import_react.useState)("idle");
	const [practicePanelOpen, setPracticePanelOpen] = (0, import_react.useState)(false);
	const [simulatedInput, setSimulatedInput] = (0, import_react.useState)("");
	const [scriptStyle] = useQuranScriptStyle();
	const audioState = useAudioManager();
	const recognitionRef = (0, import_react.useRef)(null);
	const isListeningRef = (0, import_react.useRef)(false);
	const cursorRef = (0, import_react.useRef)(0);
	const tokensRef = (0, import_react.useRef)([]);
	const processedFinalIndexRef = (0, import_react.useRef)(0);
	const peekTimeoutRef = (0, import_react.useRef)(null);
	const activeWordRef = (0, import_react.useRef)(null);
	const pendingJumpAyahRef = (0, import_react.useRef)(null);
	const masteredToastTimerRef = (0, import_react.useRef)(null);
	const mediaRecorderRef = (0, import_react.useRef)(null);
	const recordedChunksRef = (0, import_react.useRef)([]);
	const recordTimerRef = (0, import_react.useRef)(null);
	const isAiRecordingRef = (0, import_react.useRef)(false);
	const cancelAiRecordingRef = (0, import_react.useRef)(false);
	const autoStopOnSilenceRef = (0, import_react.useRef)(true);
	const hasDetectedSpeechRef = (0, import_react.useRef)(false);
	const lastSpeechTimestampRef = (0, import_react.useRef)(0);
	const lastRecordedClipUrlRef = (0, import_react.useRef)(null);
	const audioCtxRef = (0, import_react.useRef)(null);
	const mediaStreamRef = (0, import_react.useRef)(null);
	const analyserRef = (0, import_react.useRef)(null);
	const rafIdRef = (0, import_react.useRef)(null);
	const fallbackIntervalRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		autoStopOnSilenceRef.current = autoStopOnSilence;
	}, [autoStopOnSilence]);
	(0, import_react.useEffect)(() => {
		return () => {
			if (lastRecordedClipUrlRef.current) {
				try {
					URL.revokeObjectURL(lastRecordedClipUrlRef.current);
				} catch {}
				lastRecordedClipUrlRef.current = null;
			}
		};
	}, []);
	const surahMeta = (0, import_react.useMemo)(() => ALL_114_SURAHS.find((s) => s.number === surahNumber) || ALL_114_SURAHS[0], [surahNumber]);
	(0, import_react.useEffect)(() => {
		if (typeof window === "undefined") return;
		const ctor = window.SpeechRecognition || window.webkitSpeechRecognition;
		setMicSupported(Boolean(ctor));
	}, []);
	const stopAudioSignalMeter = (0, import_react.useCallback)(() => {
		if (rafIdRef.current !== null) {
			window.cancelAnimationFrame(rafIdRef.current);
			rafIdRef.current = null;
		}
		if (fallbackIntervalRef.current !== null) {
			window.clearInterval(fallbackIntervalRef.current);
			fallbackIntervalRef.current = null;
		}
		if (mediaStreamRef.current) {
			mediaStreamRef.current.getTracks().forEach((track) => track.stop());
			mediaStreamRef.current = null;
		}
		if (audioCtxRef.current) {
			audioCtxRef.current.close().catch(() => {});
			audioCtxRef.current = null;
		}
		analyserRef.current = null;
		setFrequencyBars(IDLE_BARS);
		setVolumePct(0);
		setSignalSource("idle");
	}, []);
	const attachAnalyserToStream = (0, import_react.useCallback)((stream) => {
		if (typeof window === "undefined") return;
		try {
			const AudioCtor = window.AudioContext || window.webkitAudioContext;
			if (!AudioCtor) return;
			const ctx = new AudioCtor();
			const source = ctx.createMediaStreamSource(stream);
			const analyser = ctx.createAnalyser();
			analyser.fftSize = 64;
			analyser.smoothingTimeConstant = .78;
			source.connect(analyser);
			mediaStreamRef.current = stream;
			audioCtxRef.current = ctx;
			analyserRef.current = analyser;
			hasDetectedSpeechRef.current = false;
			lastSpeechTimestampRef.current = Date.now();
			setSignalSource("live_analyser");
			const dataArray = new Uint8Array(analyser.frequencyBinCount);
			const sampleFrame = () => {
				if (!isListeningRef.current && !isAiRecordingRef.current || !analyserRef.current) return;
				analyserRef.current.getByteFrequencyData(dataArray);
				const step = Math.max(1, Math.floor(dataArray.length / FREQUENCY_BAR_COUNT));
				const nextBars = [];
				let sum = 0;
				for (let i = 0; i < FREQUENCY_BAR_COUNT; i++) {
					const val = dataArray[Math.min(dataArray.length - 1, i * step)] || 0;
					const pct = Math.round(val / 255 * 100);
					nextBars.push(Math.max(14, pct));
					sum += pct;
				}
				const avgPct = Math.round(sum / FREQUENCY_BAR_COUNT);
				setFrequencyBars(nextBars);
				setVolumePct(avgPct);
				if (isAiRecordingRef.current && autoStopOnSilenceRef.current) {
					const nowTs = Date.now();
					if (avgPct >= 15) {
						hasDetectedSpeechRef.current = true;
						lastSpeechTimestampRef.current = nowTs;
					} else if (avgPct >= 12) lastSpeechTimestampRef.current = nowTs;
					else if (hasDetectedSpeechRef.current && nowTs - lastSpeechTimestampRef.current >= 2e3 && mediaRecorderRef.current?.state === "recording") {
						hasDetectedSpeechRef.current = false;
						try {
							mediaRecorderRef.current.stop();
						} catch {}
						return;
					}
				}
				rafIdRef.current = window.requestAnimationFrame(sampleFrame);
			};
			rafIdRef.current = window.requestAnimationFrame(sampleFrame);
		} catch {}
	}, []);
	const startAudioSignalMeter = (0, import_react.useCallback)(async () => {
		stopAudioSignalMeter();
		if (typeof window === "undefined") return;
		const startFallbackPulse = () => {
			setSignalSource("speech_activity");
			let tick = 0;
			fallbackIntervalRef.current = window.setInterval(() => {
				if (!isListeningRef.current && !isAiRecordingRef.current) return;
				tick += 1;
				const nextBars = Array.from({ length: FREQUENCY_BAR_COUNT }, (_, idx) => {
					const wave = Math.sin(tick * .45 + idx * .65) * .5 + .5;
					return Math.round(18 + wave * 52);
				});
				const avg = Math.round(nextBars.reduce((acc, v) => acc + v, 0) / nextBars.length);
				setFrequencyBars(nextBars);
				setVolumePct(avg);
			}, 110);
		};
		try {
			if (!(window.AudioContext || window.webkitAudioContext) || !navigator.mediaDevices?.getUserMedia) {
				startFallbackPulse();
				return;
			}
			const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
			if (!isListeningRef.current) {
				stream.getTracks().forEach((t) => t.stop());
				return;
			}
			attachAnalyserToStream(stream);
		} catch {
			if (isListeningRef.current) startFallbackPulse();
		}
	}, [attachAnalyserToStream, stopAudioSignalMeter]);
	const clearAiRecordTimer = (0, import_react.useCallback)(() => {
		if (recordTimerRef.current !== null) {
			window.clearInterval(recordTimerRef.current);
			recordTimerRef.current = null;
		}
	}, []);
	const cancelAiVoiceRecording = (0, import_react.useCallback)(() => {
		cancelAiRecordingRef.current = true;
		isAiRecordingRef.current = false;
		setIsAiRecording(false);
		setAiRecordSeconds(0);
		clearAiRecordTimer();
		const rec = mediaRecorderRef.current;
		mediaRecorderRef.current = null;
		if (rec && rec.state !== "inactive") try {
			rec.stop();
		} catch {}
		stopAudioSignalMeter();
	}, [clearAiRecordTimer, stopAudioSignalMeter]);
	const stopMic = (0, import_react.useCallback)(() => {
		isListeningRef.current = false;
		setIsListening(false);
		cancelAiVoiceRecording();
		if (recognitionRef.current) {
			try {
				recognitionRef.current.onend = null;
				recognitionRef.current.onresult = null;
				recognitionRef.current.onerror = null;
				recognitionRef.current.stop();
			} catch {}
			recognitionRef.current = null;
		}
	}, [cancelAiVoiceRecording]);
	(0, import_react.useEffect)(() => {
		let cancelled = false;
		setLoadingSurah(true);
		stopMic();
		setCursor(0);
		cursorRef.current = 0;
		setMistakeCount(0);
		setMistakeBanner(null);
		setAiCoachError(null);
		setAiFeedback(null);
		setIsComparingSideBySide(false);
		if (lastRecordedClipUrlRef.current) {
			try {
				URL.revokeObjectURL(lastRecordedClipUrlRef.current);
			} catch {}
			lastRecordedClipUrlRef.current = null;
		}
		setLastRecordedClip(null);
		setLastHeardText("");
		setPeekingIndex(null);
		setSimulatedInput("");
		getSurahPayload(surahNumber, user.language, user.reciterName || "Mishary Rashid Alafasy").then((payload) => {
			if (!cancelled) setSurahPayload(payload);
		}).finally(() => {
			if (!cancelled) setLoadingSurah(false);
		});
		return () => {
			cancelled = true;
		};
	}, [
		surahNumber,
		user.language,
		user.reciterName,
		stopMic
	]);
	(0, import_react.useEffect)(() => {
		return () => {
			stopMic();
			audioManager.stopAll();
			if (peekTimeoutRef.current) window.clearTimeout(peekTimeoutRef.current);
			if (masteredToastTimerRef.current) window.clearTimeout(masteredToastTimerRef.current);
		};
	}, [stopMic]);
	const { ayahRows, allTokens } = (0, import_react.useMemo)(() => {
		if (!surahPayload) return {
			ayahRows: [],
			allTokens: []
		};
		const flat = [];
		const rows = [];
		let globalIdx = 0;
		for (const ayah of surahPayload.ayahs) {
			const rowTokens = tokenizeArabicAyahWords(formatAyahTextForScript(ayah.arabicUthmani, scriptStyle)).map((w, idx) => {
				const tok = {
					globalIndex: globalIdx++,
					ayahNumber: ayah.numberInSurah,
					wordIndexInAyah: idx,
					displayText: w,
					normalized: normalizeArabicForRecitation(w)
				};
				flat.push(tok);
				return tok;
			});
			rows.push({
				ayahNumber: ayah.numberInSurah,
				tokens: rowTokens
			});
		}
		return {
			ayahRows: rows,
			allTokens: flat
		};
	}, [surahPayload, scriptStyle]);
	(0, import_react.useEffect)(() => {
		tokensRef.current = allTokens;
		if (pendingJumpAyahRef.current !== null && allTokens.length > 0) {
			const targetAyah = pendingJumpAyahRef.current;
			pendingJumpAyahRef.current = null;
			const firstToken = allTokens.find((t) => t.ayahNumber === targetAyah);
			if (firstToken) {
				cursorRef.current = firstToken.globalIndex;
				setCursor(firstToken.globalIndex);
			}
		}
	}, [allTokens]);
	(0, import_react.useEffect)(() => {
		cursorRef.current = cursor;
		if (cursor > 0 && activeWordRef.current) activeWordRef.current.scrollIntoView({
			behavior: "smooth",
			block: "center"
		});
	}, [cursor]);
	const totalWords = allTokens.length;
	const isCompleted = totalWords > 0 && cursor >= totalWords;
	const currentTargetToken = !isCompleted ? allTokens[cursor] : null;
	const currentAyahRemainingTokens = (0, import_react.useMemo)(() => {
		if (!currentTargetToken) return [];
		return allTokens.filter((t) => t.ayahNumber === currentTargetToken.ayahNumber && t.globalIndex >= cursor).slice(0, 16);
	}, [
		allTokens,
		currentTargetToken,
		cursor
	]);
	const accuracyPct = (0, import_react.useMemo)(() => {
		const attempts = cursor + mistakeCount;
		if (attempts === 0) return 100;
		return Math.max(0, Math.round(cursor / attempts * 100));
	}, [cursor, mistakeCount]);
	const tapCheckChoices = (0, import_react.useMemo)(() => {
		if (!currentTargetToken || allTokens.length === 0) return [];
		const distractors = [];
		const seen = /* @__PURE__ */ new Set([currentTargetToken.normalized]);
		for (let offset = 1; offset < allTokens.length && distractors.length < 2; offset++) {
			const candidate = allTokens[(cursor + offset * 3 + 1) % allTokens.length];
			if (candidate && !seen.has(candidate.normalized)) {
				seen.add(candidate.normalized);
				distractors.push(candidate);
			}
		}
		return [currentTargetToken, ...distractors].sort((a, b) => {
			return (a.globalIndex * 31 + cursor * 17) % 97 - (b.globalIndex * 31 + cursor * 17) % 97;
		});
	}, [
		currentTargetToken,
		allTokens,
		cursor
	]);
	const showMasteredToastMessage = (0, import_react.useCallback)((msg) => {
		setMasteredToast(msg);
		if (masteredToastTimerRef.current) window.clearTimeout(masteredToastTimerRef.current);
		masteredToastTimerRef.current = window.setTimeout(() => {
			setMasteredToast(null);
		}, 3600);
	}, []);
	const handleJumpToWeakAyah = (0, import_react.useCallback)((record) => {
		triggerSelectionHaptic();
		stopMic();
		audioManager.stopAll();
		setMistakeBanner(null);
		setAiCoachError(null);
		setAiFeedback(null);
		setIsSurahHidden(true);
		if (record.surahNumber === surahNumber) {
			const firstTok = tokensRef.current.find((t) => t.ayahNumber === record.ayahNumber);
			if (firstTok) {
				cursorRef.current = firstTok.globalIndex;
				setCursor(firstTok.globalIndex);
			}
		} else {
			pendingJumpAyahRef.current = record.ayahNumber;
			setSurahNumber(record.surahNumber);
		}
	}, [stopMic, surahNumber]);
	const validateRecitedSegment = (0, import_react.useCallback)((transcript, isFinal) => {
		const tokens = tokensRef.current;
		const cur = cursorRef.current;
		if (cur >= tokens.length) return;
		const currentAyahNum = tokens[cur]?.ayahNumber || 1;
		setLastHeardText(transcript);
		const result = evaluateRecitationTranscript(tokens, cur, transcript);
		if (result.matchedCount > 0) {
			const nextTokenAyah = tokens[result.nextCursor]?.ayahNumber;
			const completedAyah = result.nextCursor >= tokens.length || nextTokenAyah !== currentAyahNum;
			if (result.nextCursor >= tokens.length) {
				triggerSuccessHaptic();
				stopMic();
			} else triggerLightHaptic();
			cursorRef.current = result.nextCursor;
			setCursor(result.nextCursor);
			setMistakeBanner(null);
			setPeekingIndex(null);
			if (completedAyah) {
				const cleanRes = recordWeakAyahCleanPass({
					surahNumber,
					ayahNumber: currentAyahNum
				});
				setWeakAyahs(cleanRes.records);
				if (cleanRes.graduated) showMasteredToastMessage(`Ayah ${surahNumber}:${currentAyahNum} mastered & cleared!`);
			}
		} else if (isFinal && result.isMistake) {
			triggerWarningHaptic();
			setMistakeCount((m) => m + 1);
			setMistakeBanner({
				message: "Galat lafz — aage nahi badhega. Sahi lafz dobara padhein ya Hear Ayah sunein.",
				heard: transcript.trim(),
				nonce: Date.now()
			});
			setWeakAyahs(recordWeakAyahMistake({
				surahNumber,
				surahName: surahMeta.nameTranslit,
				ayahNumber: currentAyahNum,
				issue: "Word mismatch in blind recall"
			}));
		}
	}, [
		showMasteredToastMessage,
		stopMic,
		surahMeta.nameTranslit,
		surahNumber
	]);
	const startAiVoiceRecording = (0, import_react.useCallback)(async () => {
		if (typeof window === "undefined" || isCompleted || isAiAnalyzing) return;
		if (!currentTargetToken || currentAyahRemainingTokens.length === 0) return;
		if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
			setAiCoachError("Audio recording is not supported in this browser. You can use Live Mic or Simulate below.");
			setPracticePanelOpen(true);
			return;
		}
		audioManager.stopAll();
		stopMic();
		setAiCoachError(null);
		setMistakeBanner(null);
		try {
			const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
			const mimeType = pickSupportedRecorderMimeType();
			const recorder = new MediaRecorder(stream, MediaRecorder.isTypeSupported?.(mimeType) ? { mimeType } : void 0);
			recordedChunksRef.current = [];
			cancelAiRecordingRef.current = false;
			isAiRecordingRef.current = true;
			mediaRecorderRef.current = recorder;
			const snapshotCursor = cursorRef.current;
			const snapshotAyah = currentTargetToken.ayahNumber;
			const expectedWords = currentAyahRemainingTokens.map((t) => t.displayText);
			recorder.ondataavailable = (ev) => {
				if (ev.data && ev.data.size > 0) recordedChunksRef.current.push(ev.data);
			};
			recorder.onstop = () => {
				const wasCancelled = cancelAiRecordingRef.current;
				const chunks = recordedChunksRef.current;
				recordedChunksRef.current = [];
				mediaRecorderRef.current = null;
				isAiRecordingRef.current = false;
				setIsAiRecording(false);
				setAiRecordSeconds(0);
				clearAiRecordTimer();
				stopAudioSignalMeter();
				if (wasCancelled) return;
				const blob = new Blob(chunks, { type: recorder.mimeType || mimeType || "audio/webm" });
				if (blob.size > 0 && typeof URL !== "undefined" && typeof URL.createObjectURL === "function") {
					if (lastRecordedClipUrlRef.current) try {
						URL.revokeObjectURL(lastRecordedClipUrlRef.current);
					} catch {}
					const clipUrl = URL.createObjectURL(blob);
					lastRecordedClipUrlRef.current = clipUrl;
					setLastRecordedClip({
						url: clipUrl,
						ayahNumber: snapshotAyah
					});
				}
				setIsAiAnalyzing(true);
				verifyRecitationAudioWithAiCoach({
					audioBlob: blob,
					expectedWords,
					surahNumber,
					surahName: surahMeta.nameTranslit,
					ayahNumber: snapshotAyah,
					uiLanguage: user.language
				}).then((res) => {
					if (!res.ok || !res.result) {
						triggerWarningHaptic();
						setAiCoachError(res.error || "Real AI Voice Coach could not verify this clip. Please try again.");
						return;
					}
					const coachResult = res.result;
					setAiCoachError(null);
					setLastHeardText(coachResult.heardArabic);
					setAiFeedback({
						result: coachResult,
						ayahNumber: snapshotAyah,
						nonce: Date.now()
					});
					const matched = Math.min(expectedWords.length, coachResult.matchedPrefixCount);
					const nextCursor = Math.min(tokensRef.current.length, snapshotCursor + matched);
					if (matched > 0) {
						cursorRef.current = nextCursor;
						setCursor(nextCursor);
						setPeekingIndex(null);
					}
					const lockedVerdict = coachResult.lockedWordIndex >= 0 ? coachResult.wordVerdicts[coachResult.lockedWordIndex] : void 0;
					if ((matched === 0 || Boolean(coachResult.lockedWordIssue.trim()) || lockedVerdict?.status === "mistake" || lockedVerdict?.status === "harakat_issue" || lockedVerdict?.status === "makhraj_issue") && matched < expectedWords.length) {
						triggerWarningHaptic();
						setMistakeCount((m) => m + 1);
						const lockMsg = coachResult.lockedWordIssue.trim() || "Galat lafz ya Harakat — cursor ruk gaya hai. Sahi lafz dobara padhein ya Hear Ayah sunein.";
						setMistakeBanner({
							message: lockMsg,
							heard: coachResult.heardArabic,
							nonce: Date.now()
						});
						setWeakAyahs(recordWeakAyahMistake({
							surahNumber,
							surahName: surahMeta.nameTranslit,
							ayahNumber: snapshotAyah,
							issue: coachResult.lockedWordIssue.trim() || coachResult.tajweedTip || "Needs practice"
						}));
					} else {
						setMistakeBanner(null);
						if ((nextCursor >= tokensRef.current.length || tokensRef.current[nextCursor]?.ayahNumber !== snapshotAyah) && coachResult.overallScore >= 75) {
							triggerSuccessHaptic();
							const cleanRes = recordWeakAyahCleanPass({
								surahNumber,
								ayahNumber: snapshotAyah
							});
							setWeakAyahs(cleanRes.records);
							if (cleanRes.graduated) showMasteredToastMessage(`MashaAllah! Ayah ${surahNumber}:${snapshotAyah} mastered & cleared!`);
						} else triggerLightHaptic();
					}
					if (NAMAZ_TOP_10_SURAHS.some((s) => s.surahNumber === surahNumber)) {
						markNamazSurahPracticed(surahNumber, coachResult.overallScore);
						if (typeof window !== "undefined") window.dispatchEvent(new Event("ilmizo:namaz-mastery-updated"));
					}
				}).finally(() => {
					setIsAiAnalyzing(false);
				});
			};
			setIsAiRecording(true);
			setAiRecordSeconds(0);
			attachAnalyserToStream(stream);
			recorder.start(250);
			triggerSelectionHaptic();
			clearAiRecordTimer();
			let elapsed = 0;
			recordTimerRef.current = window.setInterval(() => {
				elapsed += 1;
				setAiRecordSeconds(elapsed);
				if (elapsed >= MAX_AI_RECORD_SECONDS && mediaRecorderRef.current?.state === "recording") try {
					mediaRecorderRef.current.stop();
				} catch {}
			}, 1e3);
		} catch {
			isAiRecordingRef.current = false;
			setIsAiRecording(false);
			stopAudioSignalMeter();
			setAiCoachError("Microphone permission denied or unavailable. Allow mic access or use Simulate below.");
			setPracticePanelOpen(true);
		}
	}, [
		attachAnalyserToStream,
		clearAiRecordTimer,
		currentAyahRemainingTokens,
		currentTargetToken,
		isAiAnalyzing,
		isCompleted,
		showMasteredToastMessage,
		stopAudioSignalMeter,
		stopMic,
		surahMeta.nameTranslit,
		surahNumber,
		user.language
	]);
	const stopAndVerifyAiRecording = (0, import_react.useCallback)(() => {
		const rec = mediaRecorderRef.current;
		if (rec && rec.state === "recording") {
			triggerLightHaptic();
			cancelAiRecordingRef.current = false;
			try {
				rec.stop();
			} catch {
				cancelAiVoiceRecording();
			}
		}
	}, [cancelAiVoiceRecording]);
	const startMic = (0, import_react.useCallback)(() => {
		if (typeof window === "undefined" || isCompleted) return;
		const SpeechCtor = window.SpeechRecognition || window.webkitSpeechRecognition;
		if (!SpeechCtor) {
			setMicSupported(false);
			setCoachMode("ai_voice");
			setAiCoachError("Instant Browser Mic is unavailable here — switched to Real AI Voice Coach (Free) which works everywhere!");
			return;
		}
		audioManager.stopAll();
		stopMic();
		setMistakeBanner(null);
		setAiCoachError(null);
		try {
			const rec = new SpeechCtor();
			rec.lang = "ar-SA";
			rec.continuous = true;
			rec.interimResults = true;
			processedFinalIndexRef.current = 0;
			rec.onresult = (event) => {
				let interim = "";
				for (let i = event.resultIndex; i < event.results.length; i++) {
					const res = event.results[i];
					const text = res[0]?.transcript || "";
					if (res.isFinal) {
						if (i >= processedFinalIndexRef.current) {
							processedFinalIndexRef.current = i + 1;
							validateRecitedSegment(text, true);
						}
					} else interim += ` ${text}`;
				}
				if (interim.trim()) validateRecitedSegment(interim.trim(), false);
			};
			rec.onerror = (ev) => {
				if (ev.error === "not-allowed" || ev.error === "service-not-allowed") {
					setMistakeBanner({
						message: "Microphone permission denied. Allow mic access or use Simulate / Tap-Word Check below.",
						nonce: Date.now()
					});
					setPracticePanelOpen(true);
					stopMic();
				}
			};
			rec.onend = () => {
				if (isListeningRef.current && cursorRef.current < tokensRef.current.length) try {
					processedFinalIndexRef.current = 0;
					rec.start();
				} catch {
					stopMic();
				}
				else {
					setIsListening(false);
					stopAudioSignalMeter();
				}
			};
			recognitionRef.current = rec;
			isListeningRef.current = true;
			setIsListening(true);
			rec.start();
			startAudioSignalMeter();
			triggerSelectionHaptic();
		} catch {
			setMicSupported(false);
			setCoachMode("ai_voice");
			stopMic();
		}
	}, [
		isCompleted,
		startAudioSignalMeter,
		stopAudioSignalMeter,
		stopMic,
		validateRecitedSegment
	]);
	const handleTapChoice = (picked) => {
		validateRecitedSegment(picked.displayText, true);
	};
	const handleSimulatedSubmit = (e) => {
		e.preventDefault();
		if (!simulatedInput.trim()) return;
		validateRecitedSegment(simulatedInput, true);
		setSimulatedInput("");
	};
	const handleSimulateCorrectWord = () => {
		if (!currentTargetToken) return;
		validateRecitedSegment(currentTargetToken.displayText, true);
	};
	const handleSimulateMismatch = () => {
		if (!currentTargetToken) return;
		const mismatchToken = allTokens.find((t) => t.normalized !== currentTargetToken.normalized);
		validateRecitedSegment(mismatchToken?.displayText || "خطأ", true);
	};
	const handlePlayAyahQari = (ayahNum) => {
		triggerLightHaptic();
		stopMic();
		audioManager.playAyahRange({
			surahNumber,
			startAyah: ayahNum,
			endAyah: ayahNum,
			repeatOption: 1,
			reciterName: user.reciterName || "Mishary Rashid Alafasy",
			isOnline: navigator.onLine
		});
	};
	const handleListenHint = () => {
		if (!currentTargetToken) return;
		handlePlayAyahQari(currentTargetToken.ayahNumber);
	};
	const handlePeekNextWord = () => {
		if (!currentTargetToken) return;
		triggerLightHaptic();
		setPeekingIndex(cursor);
		if (peekTimeoutRef.current) window.clearTimeout(peekTimeoutRef.current);
		peekTimeoutRef.current = window.setTimeout(() => {
			setPeekingIndex(null);
		}, 2200);
	};
	const handleResetBlind = () => {
		triggerSelectionHaptic();
		stopMic();
		audioManager.stopAll();
		setIsSurahHidden(true);
		setCursor(0);
		cursorRef.current = 0;
		setMistakeCount(0);
		setMistakeBanner(null);
		setAiCoachError(null);
		setAiFeedback(null);
		setLastHeardText("");
		setPeekingIndex(null);
		setSimulatedInput("");
	};
	const filteredSurahs = (0, import_react.useMemo)(() => {
		const q = surahQuery.trim().toLowerCase();
		if (!q) return ALL_114_SURAHS;
		return ALL_114_SURAHS.filter((s) => s.nameTranslit.toLowerCase().includes(q) || s.nameEnglish.toLowerCase().includes(q) || s.nameArabic.includes(surahQuery.trim()) || String(s.number) === q);
	}, [surahQuery]);
	const anyMicActive = isListening || isAiRecording;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "w-full h-full flex flex-col bg-[var(--bg-app)] text-[var(--text-primary)] overflow-hidden",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "shrink-0 relative overflow-hidden bg-gradient-to-b from-[#072B1B] via-[#0D3F26] to-[#0A321F] text-white rounded-b-[24px] px-4 pt-safe pb-3.5 border-b border-[#DFB958]/30 shadow-[0_8px_22px_rgba(7,32,20,0.22)]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlagshipHeaderBackdrop, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative z-10",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2 pt-2 max-w-3xl mx-auto",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										stopMic();
										audioManager.stopAll();
										onClose();
									},
									"aria-label": "Close Recitation Practice",
									className: "w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 border border-[#DFB958]/45 text-[#FDE68A] flex items-center justify-center active:scale-95 transition shrink-0",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setShowSurahPicker((v) => !v),
									className: "min-h-[44px] px-4 py-1.5 rounded-full bg-black/25 border border-[#DFB958]/45 flex items-center gap-2 active:scale-95 transition min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-sm font-bold text-white truncate",
										children: [
											surahMeta.number,
											". ",
											surahMeta.nameTranslit
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "w-4 h-4 text-[#FDE68A] shrink-0" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: handleResetBlind,
									"aria-label": "Hide Surah and Restart",
									title: "Hide All & Restart",
									className: "w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 border border-[#DFB958]/45 text-[#FDE68A] flex items-center justify-center active:scale-95 transition shrink-0",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "w-4 h-4" })
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "max-w-3xl mx-auto mt-2 flex items-center justify-between gap-2 flex-wrap",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-1.5 text-xs font-semibold text-[#FDE68A]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "100% Free · Real AI Voice Coach" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-xs font-medium text-emerald-100/85 tabular-nums whitespace-nowrap",
								children: [
									cursor,
									"/",
									totalWords,
									" words · ",
									accuracyPct,
									"%"
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "max-w-3xl mx-auto mt-2.5 space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2 flex-wrap",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "inline-flex items-center gap-1 p-1 rounded-full bg-[#051E13]/80 border border-[#DFB958]/30",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											triggerSelectionHaptic();
											setIsSurahHidden(true);
										},
										"aria-pressed": isSurahHidden,
										className: `min-h-[34px] px-3 rounded-full text-xs font-extrabold inline-flex items-center gap-1.5 transition whitespace-nowrap ${isSurahHidden ? "bg-gradient-to-b from-[#FDE073] via-[#F5B935] to-[#E5A31E] text-[#112A1E]" : "text-emerald-100/85 hover:text-white"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Hide Surah" })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											triggerSelectionHaptic();
											setIsSurahHidden(false);
										},
										"aria-pressed": !isSurahHidden,
										className: `min-h-[34px] px-3 rounded-full text-xs font-extrabold inline-flex items-center gap-1.5 transition whitespace-nowrap ${!isSurahHidden ? "bg-gradient-to-b from-[#FDE073] via-[#F5B935] to-[#E5A31E] text-[#112A1E]" : "text-emerald-100/85 hover:text-white"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Reveal Text" })]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "inline-flex items-center gap-1 p-1 rounded-full bg-[#051E13]/80 border border-white/15",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => {
											triggerSelectionHaptic();
											stopMic();
											setCoachMode("ai_voice");
										},
										"aria-pressed": coachMode === "ai_voice",
										className: `min-h-[34px] px-2.5 rounded-full text-xs font-extrabold transition whitespace-nowrap ${coachMode === "ai_voice" ? "bg-[#22C55E] text-[#052E16]" : "text-emerald-100/80 hover:text-white"}`,
										children: "AI Coach"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => {
											triggerSelectionHaptic();
											stopMic();
											setCoachMode("live_mic");
										},
										"aria-pressed": coachMode === "live_mic",
										className: `min-h-[34px] px-2.5 rounded-full text-xs font-extrabold transition whitespace-nowrap ${coachMode === "live_mic" ? "bg-[#22C55E] text-[#052E16]" : "text-emerald-100/80 hover:text-white"}`,
										children: "Live Mic"
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-1.5 rounded-full bg-black/30 overflow-hidden",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-full rounded-full bg-gradient-to-r from-[#22C55E] via-[#86EFAC] to-[#F5B935] transition-all duration-300",
									style: { width: `${totalWords > 0 ? Math.round(cursor / totalWords * 100) : 0}%` }
								})
							})]
						})
					]
				})]
			}),
			showSurahPicker && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "shrink-0 bg-[var(--bg-surface)] border-b border-[#EAE0CA] dark:border-[var(--border-subtle)] px-4 py-3 max-h-[45vh] overflow-y-auto space-y-2.5 shadow-sm",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-3xl mx-auto space-y-2.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-center gap-1.5 overflow-x-auto no-scrollbar",
							children: QUICK_PRACTICE_SURAHS.map((num) => {
								const meta = ALL_114_SURAHS.find((s) => s.number === num);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										setSurahNumber(num);
										setShowSurahPicker(false);
									},
									className: `min-h-[36px] px-3 rounded-full text-xs font-extrabold whitespace-nowrap transition ${surahNumber === num ? "bg-[#14532D] text-white" : "bg-[var(--bg-elevated)] text-[var(--text-primary)] border border-[var(--border-subtle)]"}`,
									children: meta.nameTranslit
								}, num);
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							value: surahQuery,
							onChange: (e) => setSurahQuery(e.target.value),
							placeholder: "Search any of 114 Surahs...",
							className: "w-full min-h-[42px] rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] px-3.5 text-xs font-medium text-[var(--text-primary)]"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-2 sm:grid-cols-3 gap-1.5 max-h-40 overflow-y-auto",
							children: filteredSurahs.slice(0, 30).map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									setSurahNumber(s.number);
									setShowSurahPicker(false);
									setSurahQuery("");
								},
								className: `min-h-[40px] px-2.5 py-1.5 rounded-xl text-left text-xs font-bold border transition flex items-center justify-between gap-1 ${surahNumber === s.number ? "bg-[#EDF5E4] dark:bg-emerald-900/50 border-[#14532D] text-[#14532D] dark:text-[#FDE68A]" : "bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-primary)]"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "truncate",
									children: [
										s.number,
										". ",
										s.nameTranslit
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-arabic text-sm shrink-0",
									children: s.nameArabic
								})]
							}, s.number))
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				className: "flex-1 overflow-y-auto px-4 py-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-3xl mx-auto space-y-3.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl bg-[#EDF5E4]/85 dark:bg-emerald-950/60 border border-[#C9DEC0] dark:border-emerald-800/50 px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-semibold text-[#14532D] dark:text-emerald-200 leading-snug",
								children: coachMode === "ai_voice" ? isSurahHidden ? "Tap Record & Verify (AI) aur bina dekhe Ayah padhein. Real AI aapki Arabic + Harakat check karke sirf sahi lafz reveal karega." : "Surah visible hai. Blind recall test ke liye Hide Surah dabayein." : isSurahHidden ? "Pura Surah hidden hai. Live Mic on karke padhein — sahi padhne par hi lafz dikhenge; galat par cursor ruk jayega." : "Surah text revealed for review. Switch back to Hide Surah to test blind recall."
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-arabic text-base font-bold text-[#14532D] dark:text-[#FDE68A] shrink-0",
								children: surahMeta.nameArabic
							})]
						}),
						masteredToast && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							role: "status",
							className: "rounded-2xl bg-emerald-600 text-white px-3.5 py-2.5 flex items-center gap-2 text-xs font-extrabold shadow-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookmarkCheck, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: masteredToast })]
						}),
						weakAyahs.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl bg-[var(--bg-surface)] border border-[#DFB958]/60 px-3.5 py-2.5 space-y-2 shadow-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs font-extrabold text-[#92400E] dark:text-[#FDE68A]",
									children: [
										"Needs Practice (",
										weakAyahs.length,
										") · Auto-tracked weak Ayahs"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-semibold text-[var(--text-muted)]",
									children: "2 clean passes to clear"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5",
								children: weakAyahs.slice(0, 8).map((rec) => {
									const isCurrentTarget = rec.surahNumber === surahNumber && currentTargetToken?.ayahNumber === rec.ayahNumber;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: `inline-flex items-center rounded-full border shrink-0 transition ${isCurrentTarget ? "bg-[#14532D] border-[#14532D] text-white" : "bg-[#FAF6EC] dark:bg-emerald-950/60 border-[#DFB958]/60 text-[var(--text-primary)]"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => handleJumpToWeakAyah(rec),
											className: "min-h-[36px] pl-3 pr-2 text-xs font-extrabold whitespace-nowrap",
											children: [
												rec.surahName,
												" ",
												rec.surahNumber,
												":",
												rec.ayahNumber,
												" · ",
												rec.mistakeCount,
												"x"
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											"aria-label": `Remove ${rec.surahName} Ayah ${rec.ayahNumber} from practice list`,
											onClick: () => {
												triggerLightHaptic();
												setWeakAyahs(removeWeakAyahRecord(rec.key));
											},
											className: "min-h-[36px] pr-2.5 pl-1 opacity-75 hover:opacity-100 flex items-center",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-3.5 h-3.5" })
										})]
									}, rec.key);
								})
							})]
						}),
						aiCoachError && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							role: "alert",
							className: "rounded-2xl bg-amber-50 dark:bg-amber-950/45 border border-amber-300 dark:border-amber-700/60 px-3.5 py-2.5 flex items-start gap-2.5 text-xs text-amber-950 dark:text-amber-100",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-bold leading-snug flex-1",
								children: aiCoachError
							})]
						}),
						aiFeedback && (() => {
							const evaluatedVerdicts = aiFeedback.result.wordVerdicts.filter((v) => v.status !== "unreached");
							const correctWordsCount = evaluatedVerdicts.filter((v) => v.status === "correct").length;
							const fixWordsCount = evaluatedVerdicts.length - correctWordsCount;
							const scorePct = Math.max(0, Math.min(100, aiFeedback.result.overallScore));
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								"aria-label": "AI Recitation Accuracy Summary",
								className: "rounded-[22px] bg-[var(--bg-surface)] border border-[#14532D]/30 dark:border-emerald-700/50 p-4 space-y-3 shadow-sm",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-start justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0 flex-1 space-y-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2 flex-wrap",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: `px-2.5 py-1 rounded-full text-xs font-extrabold tabular-nums ${scorePct >= 80 ? "bg-[#E6F4EA] dark:bg-emerald-900/70 text-[#14532D] dark:text-emerald-200" : scorePct >= 50 ? "bg-amber-100 dark:bg-amber-900/60 text-amber-900 dark:text-amber-200" : "bg-rose-100 dark:bg-rose-900/60 text-rose-900 dark:text-rose-200"}`,
													children: [
														"Accuracy ",
														scorePct,
														"%"
													]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-xs font-extrabold text-[var(--text-primary)]",
													children: [
														"Ayah ",
														aiFeedback.ayahNumber,
														" · ",
														correctWordsCount,
														" accurate",
														fixWordsCount > 0 ? ` · ${fixWordsCount} to polish` : ""
													]
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "h-2 w-full rounded-full bg-[var(--bg-subtle)] overflow-hidden",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: `h-full rounded-full transition-all duration-500 ${scorePct >= 80 ? "bg-gradient-to-r from-[#16A34A] to-[#22C55E]" : scorePct >= 50 ? "bg-gradient-to-r from-amber-500 to-amber-400" : "bg-gradient-to-r from-rose-500 to-amber-500"}`,
													style: { width: `${Math.max(8, scorePct)}%` }
												})
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setAiFeedback(null),
											className: "text-xs font-bold text-[var(--text-muted)] underline min-h-[36px] px-1.5 shrink-0",
											children: "Dismiss"
										})]
									}),
									aiFeedback.result.encouragement && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-bold text-[#14532D] dark:text-[#FDE68A] leading-snug",
										children: aiFeedback.result.encouragement
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl bg-[var(--bg-elevated)] px-3 py-2 space-y-1 text-xs",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "font-semibold text-[var(--text-secondary)]",
											children: [
												"AI Heard:",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													dir: "rtl",
													className: "font-arabic text-base font-bold text-[var(--text-primary)]",
													children: aiFeedback.result.heardArabic
												})
											]
										}), aiFeedback.result.tajweedTip && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "font-semibold text-[var(--text-primary)] leading-snug",
											children: [
												"Tajweed & Makhraj Tip:",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-medium text-[var(--text-secondary)]",
													children: aiFeedback.result.tajweedTip
												})
											]
										})]
									}),
									evaluatedVerdicts.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1.5",
										children: [fixWordsCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[11px] font-extrabold text-[var(--text-secondary)] flex items-center gap-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-3.5 h-3.5 text-[#14532D] dark:text-[#FDE68A]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Tap any highlighted word to hear Qari pronunciation" })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											dir: "rtl",
											className: "flex flex-wrap gap-1.5 pt-0.5",
											children: evaluatedVerdicts.map((v) => {
												if (v.status !== "correct") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => handlePlayAyahQari(aiFeedback.ayahNumber),
													title: `Tap to hear Qari pronunciation (${v.note || v.status})`,
													"aria-label": `Hear Qari pronunciation for ${v.expectedWord}`,
													className: `min-h-[40px] inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-xs font-bold border active:scale-95 transition ${v.status === "harakat_issue" || v.status === "makhraj_issue" ? "bg-amber-50 dark:bg-amber-950/50 border-amber-400 dark:border-amber-600/70 text-amber-950 dark:text-amber-200 shadow-2xs" : "bg-rose-50 dark:bg-rose-950/50 border-rose-400 dark:border-rose-600/70 text-rose-900 dark:text-rose-200 shadow-2xs"}`,
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "font-arabic text-base",
															children: v.expectedWord
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															dir: "ltr",
															className: "text-[11px] font-extrabold",
															children: v.status === "harakat_issue" ? "Harakat" : v.status === "makhraj_issue" ? "Makhraj" : "Fix"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-3.5 h-3.5 shrink-0 opacity-85" })
													]
												}, `${aiFeedback.nonce}-${v.index}`);
												return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													title: v.note || v.status,
													className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-xl text-xs font-bold border bg-[#E6F4EA] dark:bg-emerald-950/60 border-[#9CD0A8] dark:border-emerald-700/60 text-[#0B3B21] dark:text-emerald-200",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-arabic text-base",
														children: v.expectedWord
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														dir: "ltr",
														className: "text-[11px] font-extrabold",
														children: "✓"
													})]
												}, `${aiFeedback.nonce}-${v.index}`);
											})
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										"aria-label": "Compare My Voice vs Qari Playback",
										className: "flex flex-wrap items-center gap-2 pt-1",
										children: [
											lastRecordedClip && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => {
													triggerLightHaptic();
													setIsComparingSideBySide(false);
													audioManager.playAudioUrl({
														id: `ai-coach-my-voice-${aiFeedback.nonce}`,
														url: lastRecordedClip.url,
														allowTtsFallback: false,
														rate: 1
													});
												},
												className: "min-h-[40px] px-3.5 rounded-full bg-[var(--bg-elevated)] border border-[#DFB958]/70 text-[var(--text-primary)] text-xs font-extrabold inline-flex items-center gap-1.5 active:scale-95 transition",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-3.5 h-3.5 text-[#14532D] dark:text-[#FDE68A]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "My Voice" })]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => {
													triggerSelectionHaptic();
													setIsComparingSideBySide(true);
													audioManager.playAudioUrl({
														id: `ai-coach-compare-${aiFeedback.nonce}`,
														url: lastRecordedClip.url,
														allowTtsFallback: false,
														rate: 1,
														onEnded: () => {
															setIsComparingSideBySide(false);
															handlePlayAyahQari(aiFeedback.ayahNumber);
														},
														onError: () => {
															setIsComparingSideBySide(false);
														}
													});
												},
												className: "min-h-[40px] px-3.5 rounded-full bg-gradient-to-b from-[#FDE073] via-[#F5B935] to-[#E5A31E] text-[#112A1E] text-xs font-extrabold inline-flex items-center gap-1.5 shadow-xs active:scale-95 transition",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Headphones, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isComparingSideBySide ? "Playing Me → Qari..." : "Compare: Me → Qari" })]
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => {
													setIsComparingSideBySide(false);
													handlePlayAyahQari(aiFeedback.ayahNumber);
												},
												className: "min-h-[40px] px-3.5 rounded-full bg-[#14532D] hover:bg-emerald-800 text-white text-xs font-extrabold inline-flex items-center gap-1.5 active:scale-95 transition",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-3.5 h-3.5 text-[#FDE68A]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
													"Qari (Ayah ",
													aiFeedback.ayahNumber,
													")"
												] })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => {
													setIsComparingSideBySide(false);
													setAiFeedback(null);
													startAiVoiceRecording();
												},
												className: "min-h-[40px] px-3.5 rounded-full bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-[var(--text-primary)] text-xs font-extrabold inline-flex items-center gap-1.5 active:scale-95 transition",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "w-3.5 h-3.5 text-[#14532D] dark:text-[#FDE68A]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Practice Again" })]
											})
										]
									})
								]
							}, aiFeedback.nonce);
						})(),
						mistakeBanner && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							role: "alert",
							className: "rounded-2xl bg-rose-50 dark:bg-rose-950/50 border border-rose-300 dark:border-rose-700/60 px-3.5 py-3 flex items-start gap-2.5 text-xs text-rose-900 dark:text-rose-200",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1 space-y-1.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-extrabold leading-snug",
										children: mistakeBanner.message
									}),
									mistakeBanner.heard && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "opacity-90",
										children: [
											"Heard:",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-arabic text-sm font-bold",
												children: mistakeBanner.heard
											})
										]
									}),
									currentTargetToken && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: handleListenHint,
										className: "min-h-[36px] px-3 rounded-full bg-rose-600 text-white text-xs font-extrabold inline-flex items-center gap-1.5 active:scale-95 transition",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
											"Hear Correct Qari (Ayah ",
											currentTargetToken.ayahNumber,
											")"
										] })]
									})
								]
							})]
						}, mistakeBanner.nonce),
						isCompleted && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-[24px] bg-gradient-to-br from-[#072B1B] via-[#0F4529] to-[#082B1B] text-white border border-[#DFB958]/60 p-5 text-center space-y-3 shadow-lg",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-12 h-12 rounded-full bg-[#F5B935] text-[#112A1E] mx-auto flex items-center justify-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-7 h-7" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
									className: "text-lg font-extrabold",
									children: [
										"MashaAllah! Surah ",
										surahMeta.nameTranslit,
										" Complete"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-emerald-100/90 mt-1 tabular-nums",
									children: [
										"All ",
										totalWords,
										" segments recited accurately · ",
										accuracyPct,
										"% precision."
									]
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-center gap-2 pt-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: handleResetBlind,
										className: "min-h-[44px] px-4 rounded-full bg-gradient-to-b from-[#FDE073] to-[#E5A31E] text-[#112A1E] text-xs font-extrabold",
										children: "Recite Again (Hide All)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setShowSurahPicker(true),
										className: "min-h-[44px] px-4 rounded-full bg-white/15 border border-white/25 text-white text-xs font-extrabold",
										children: "Next Surah"
									})]
								})
							]
						}),
						loadingSurah ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-[22px] bg-[var(--bg-surface)] border border-[#EAE0CA] dark:border-[var(--border-subtle)] p-6 text-center text-xs font-bold text-[var(--text-secondary)]",
							children: [
								"Preparing Surah ",
								surahMeta.nameTranslit,
								"..."
							]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-3",
							children: ayahRows.map((row) => {
								const isActiveAyah = currentTargetToken?.ayahNumber === row.ayahNumber;
								const isAyahRevealed = row.tokens.every((t) => t.globalIndex < cursor);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: `rounded-[22px] p-4 border transition ${isAyahRevealed ? "bg-[#F5FBF2] dark:bg-emerald-950/45 border-[#9CD0A8] dark:border-emerald-700/60" : isActiveAyah ? "bg-[var(--bg-surface)] border-[#DFB958] shadow-[0_4px_16px_rgba(212,175,55,0.14)]" : "bg-[var(--bg-surface)] border-[#EAE0CA] dark:border-[var(--border-subtle)] opacity-85"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2 mb-2.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-1.5 text-xs font-extrabold text-[#14532D] dark:text-[#FDE68A] tabular-nums",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Ayah ", row.ayahNumber] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													"aria-hidden": "true",
													children: "·"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isAyahRevealed ? "Verified ✓" : isActiveAyah ? "Recite Now" : isSurahHidden ? "Hidden" : "Visible" })
											]
										}), isActiveAyah && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: handleListenHint,
											className: "min-h-[36px] px-3 rounded-full bg-[#EDF5E4] dark:bg-emerald-900/50 text-[#14532D] dark:text-[#FDE68A] text-xs font-extrabold inline-flex items-center gap-1 active:scale-95 transition",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Hear Ayah" })]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										dir: "rtl",
										className: "flex flex-wrap gap-2 leading-loose",
										children: row.tokens.map((tok) => {
											const revealedByRecitation = tok.globalIndex < cursor;
											const isCurrent = tok.globalIndex === cursor;
											const isPeeking = peekingIndex === tok.globalIndex;
											return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												ref: isCurrent ? activeWordRef : void 0,
												className: `inline-flex items-center justify-center px-2.5 py-1 rounded-xl font-arabic text-[24px] sm:text-[28px] transition-all duration-300 select-none ${revealedByRecitation ? "bg-[#E6F4EA] dark:bg-emerald-900/60 text-[#0B3B21] dark:text-[#FEF3C7] font-bold" : isPeeking ? "bg-amber-100 dark:bg-amber-500/25 text-[#92400E] dark:text-[#FDE68A] border border-amber-400" : !isSurahHidden ? isCurrent ? "bg-[#FEF9E7] dark:bg-amber-500/20 text-[var(--text-primary)] border-2 border-[#DFB958]" : "bg-[var(--bg-elevated)] text-[var(--text-primary)]" : isCurrent ? mistakeBanner ? "bg-rose-100/90 dark:bg-rose-950/60 border-2 border-rose-500 text-transparent min-w-[66px]" : "bg-[#FEF9E7] dark:bg-amber-500/15 border-2 border-dashed border-[#DFB958] text-transparent min-w-[66px]" : "bg-[#EFE8D6]/85 dark:bg-white/10 text-transparent min-w-[54px]"}`,
												children: !isSurahHidden || revealedByRecitation || isPeeking ? tok.displayText : "••••"
											}, tok.globalIndex);
										})
									})]
								}, row.ayahNumber);
							})
						}),
						practicePanelOpen && !isCompleted && currentTargetToken && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-[22px] bg-[var(--bg-surface)] border border-[#DFB958]/70 p-4 space-y-3 shadow-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs font-extrabold text-[#14532D] dark:text-[#FDE68A] inline-flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
											"Tap or Simulate Next Segment (Ayah ",
											currentTargetToken.ayahNumber,
											")"
										] })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setPracticePanelOpen(false),
										className: "text-xs font-bold text-[var(--text-muted)] underline min-h-[32px] px-1",
										children: "Hide"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									dir: "rtl",
									className: "grid grid-cols-3 gap-2",
									children: tapCheckChoices.map((choice) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => handleTapChoice(choice),
										className: "min-h-[52px] px-2 py-2 rounded-2xl bg-[#FAF6EC] dark:bg-emerald-950/60 border border-[#DFB958]/60 hover:border-[#14532D] font-arabic text-xl font-bold text-[var(--text-primary)] active:scale-95 transition",
										children: choice.displayText
									}, `${cursor}-${choice.globalIndex}`))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
									onSubmit: handleSimulatedSubmit,
									className: "flex items-center gap-2 pt-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										dir: "rtl",
										value: simulatedInput,
										onChange: (e) => setSimulatedInput(e.target.value),
										placeholder: "Type expected Arabic word to validate...",
										className: "flex-1 min-h-[42px] rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] px-3.5 text-sm font-arabic text-[var(--text-primary)]"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "submit",
										className: "min-h-[42px] px-4 rounded-full bg-[#14532D] text-white text-xs font-extrabold whitespace-nowrap active:scale-95 transition",
										children: "Verify"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-2 gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: handleSimulateCorrectWord,
										className: "min-h-[40px] px-3 rounded-xl bg-[#EDF5E4] dark:bg-emerald-900/50 border border-[#B8D7B2] dark:border-emerald-700/50 text-[#14532D] dark:text-[#FDE68A] text-xs font-extrabold active:scale-95 transition",
										children: "Simulate Correct Word"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: handleSimulateMismatch,
										className: "min-h-[40px] px-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-300 dark:border-rose-700/50 text-rose-800 dark:text-rose-200 text-xs font-extrabold active:scale-95 transition",
										children: "Test Mistake Lock"
									})]
								})
							]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
				className: "shrink-0 bg-[var(--bg-surface)] border-t border-[#EAE0CA] dark:border-[var(--border-subtle)] px-4 pt-3 pb-[calc(0.9rem+env(safe-area-inset-bottom))] shadow-[0_-6px_20px_rgba(10,38,23,0.08)]",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-3xl mx-auto space-y-2.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LiveMicSignalIndicator, {
							isListening: anyMicActive,
							bars: frequencyBars,
							volumePct,
							signalSource,
							label: isAiRecording ? autoStopOnSilence ? "Listening · Auto-stops after 2s quiet" : "Recording Ayah" : "Mic Active",
							timerText: isAiRecording ? formatTimerSeconds(aiRecordSeconds) : void 0
						}),
						coachMode === "ai_voice" && !isCompleted && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2 px-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[11px] font-bold text-[var(--text-secondary)]",
								children: "Auto-Stop on 2s Silence (Hands-Free Check)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								role: "switch",
								"aria-checked": autoStopOnSilence,
								onClick: () => {
									triggerSelectionHaptic();
									setAutoStopOnSilence((prev) => !prev);
								},
								className: `min-h-[32px] px-2.5 rounded-full text-[11px] font-extrabold border transition ${autoStopOnSilence ? "bg-[#EAF5E4] dark:bg-emerald-900/60 border-[#22C55E]/60 text-[#14532D] dark:text-[#FDE68A]" : "bg-[var(--bg-elevated)] border-[var(--border-subtle)] text-[var(--text-muted)]"}`,
								children: autoStopOnSilence ? "Auto-Stop ON" : "Manual Stop"
							})]
						}),
						isAiAnalyzing && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							role: "status",
							className: "rounded-2xl bg-[#EDF5E4] dark:bg-emerald-950/70 border border-[#B8D7B2] dark:border-emerald-700/50 px-3.5 py-2.5 flex items-center justify-center gap-2 text-xs font-extrabold text-[#14532D] dark:text-[#FDE68A]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "AI Coach listening & checking Arabic Tajweed..." })]
						}),
						lastHeardText && isListening && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-center text-xs text-[var(--text-secondary)] truncate",
							children: [
								"Listening:",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-arabic text-sm font-bold text-[#14532D] dark:text-[#FDE68A]",
									children: lastHeardText
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									disabled: isCompleted || !isSurahHidden || isAiAnalyzing,
									onClick: handlePeekNextWord,
									className: "min-h-[46px] px-3.5 rounded-full bg-[var(--bg-elevated)] border border-[#EAE0CA] dark:border-[var(--border-subtle)] text-xs font-extrabold text-[var(--text-primary)] inline-flex items-center gap-1.5 disabled:opacity-40 active:scale-95 transition whitespace-nowrap",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-4 h-4 text-[#14532D] dark:text-[#FDE68A]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Peek" })]
								}),
								coachMode === "ai_voice" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: isCompleted || isAiAnalyzing,
									onClick: () => isAiRecording ? stopAndVerifyAiRecording() : void startAiVoiceRecording(),
									className: `min-h-[52px] px-4 rounded-full font-extrabold text-sm inline-flex items-center justify-center gap-2 flex-1 max-w-[240px] shadow-md active:scale-95 transition disabled:opacity-45 whitespace-nowrap ${isAiRecording ? "bg-rose-600 text-white ring-4 ring-rose-500/25" : "bg-gradient-to-b from-[#14532D] to-[#09321F] text-white border border-[#DFB958]/70"}`,
									children: isAiAnalyzing ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin text-[#FDE68A]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Checking AI..." })] }) : isAiRecording ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Square, { className: "w-4 h-4 fill-current" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Stop & Verify" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "w-4 h-4 text-[#FDE68A]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Recite & Check AI" })] })
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: isCompleted,
									onClick: () => isListening ? stopMic() : startMic(),
									className: `min-h-[52px] px-4 rounded-full font-extrabold text-sm inline-flex items-center justify-center gap-2 flex-1 max-w-[240px] shadow-md active:scale-95 transition disabled:opacity-45 whitespace-nowrap ${isListening ? "bg-rose-600 text-white ring-4 ring-rose-500/25" : "bg-gradient-to-b from-[#14532D] to-[#09321F] text-white border border-[#DFB958]/60"}`,
									children: isListening ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MicOff, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Stop Mic" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "w-4 h-4 text-[#FDE68A]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: micSupported ? "Start Live Mic" : "Use AI Coach" })] })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									disabled: isCompleted,
									onClick: () => {
										triggerLightHaptic();
										setPracticePanelOpen((v) => !v);
									},
									className: `min-h-[46px] px-3.5 rounded-full border text-xs font-extrabold inline-flex items-center gap-1.5 disabled:opacity-40 active:scale-95 transition whitespace-nowrap ${practicePanelOpen ? "bg-[#F5B935] border-[#E5A31E] text-[#112A1E]" : "bg-[var(--bg-elevated)] border-[#EAE0CA] dark:border-[var(--border-subtle)] text-[var(--text-primary)]"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Simulate" })]
								})
							]
						}),
						audioState.status === "playing" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-center text-xs font-bold text-[#14532D] dark:text-[#FDE68A]",
							children: "Playing Qari pronunciation hint..."
						})
					]
				})
			})
		]
	});
};
// src/components/adult/RecitationPracticeModal.tsx
/**
* Full-Screen Distraction-Free Recitation Practice Modal
* Wraps RecitationPracticeStudio in an AnimatePresence portal overlay and notifies
* AdultModeView to hide main app navigation while open.
*/
var RecitationPracticeModal = ({ open, onClose, user, initialSurahNumber = 1 }) => {
	const prefersReducedMotion = useReducedMotion();
	(0, import_react.useEffect)(() => {
		if (typeof window === "undefined") return;
		window.dispatchEvent(new CustomEvent("ilmizo:recitation-studio-visibility", { detail: { open } }));
		if (!open) return;
		const prevOverflow = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		const onKey = (e) => {
			if (e.key === "Escape") {
				audioManager.stopAll();
				onClose();
			}
		};
		window.addEventListener("keydown", onKey);
		return () => {
			document.body.style.overflow = prevOverflow;
			window.removeEventListener("keydown", onKey);
			window.dispatchEvent(new CustomEvent("ilmizo:recitation-studio-visibility", { detail: { open: false } }));
		};
	}, [open, onClose]);
	if (typeof document === "undefined") return null;
	return (0, import_react_dom.createPortal)(/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: open && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		role: "dialog",
		"aria-modal": "true",
		"aria-label": "Blind Recitation Practice Studio",
		initial: prefersReducedMotion ? { opacity: 0 } : {
			opacity: 0,
			y: 20,
			scale: .985
		},
		animate: prefersReducedMotion ? { opacity: 1 } : {
			opacity: 1,
			y: 0,
			scale: 1
		},
		exit: prefersReducedMotion ? { opacity: 0 } : {
			opacity: 0,
			y: 16,
			scale: .985
		},
		transition: {
			duration: prefersReducedMotion ? .12 : .22,
			ease: [
				.16,
				1,
				.3,
				1
			]
		},
		className: "fixed inset-0 z-[90] w-screen h-dvh max-h-dvh bg-[var(--bg-app)] text-[var(--text-primary)] overflow-hidden",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RecitationPracticeStudio, {
			onClose,
			user,
			initialSurahNumber
		})
	}, "recitation-practice-modal") }), document.body);
};
// src/components/adult/WorshipHubTabs.tsx
var WORSHIP_TABS = [
	{
		id: "salah",
		label: "Salah",
		icon: Clock
	},
	{
		id: "qibla",
		label: "Qibla",
		icon: Compass
	},
	{
		id: "tasbih",
		label: "Tasbih",
		icon: Sparkles
	},
	{
		id: "calendar",
		label: "Calendar",
		icon: CalendarDays
	}
];
/**
* Shared 4-tab Worship Hub Switcher mounted across Salah, Qibla, Tasbih, and Calendar
* so all daily worship utilities stay 1 tap apart.
*/
var WorshipHubTabs = ({ activeRoute, onSelectRoute, variant = "dark" }) => {
	const { language } = useTranslation();
	const ui = getDeepUiCopy(language);
	const isDark = variant === "dark";
	const getLocalizedLabel = (id, fallback) => {
		switch (id) {
			case "salah": return ui.worshipSalah;
			case "qibla": return ui.worshipQibla;
			case "tasbih": return ui.worshipTasbih;
			case "calendar": return ui.worshipCalendar;
			default: return fallback;
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		role: "tablist",
		"aria-label": "Worship Hub Navigation",
		className: `grid grid-cols-4 gap-1 p-1 rounded-full ${isDark ? "bg-[#051E13]/80 border border-[#DFB958]/25 shadow-inner" : "bg-[var(--bg-elevated)] border border-[var(--border-subtle)]"}`,
		children: WORSHIP_TABS.map((item) => {
			const Icon = item.icon;
			const active = item.id === activeRoute;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				role: "tab",
				"aria-selected": active,
				onClick: () => {
					if (!active) {
						triggerSelectionHaptic();
						onSelectRoute(item.id);
					}
				},
				className: `min-h-[40px] px-1 min-[390px]:px-2 py-1.5 rounded-full text-[11.5px] min-[390px]:text-xs font-extrabold inline-flex items-center justify-center gap-1 min-[390px]:gap-1.5 transition active:scale-95 whitespace-nowrap ${active ? isDark ? "bg-gradient-to-b from-[#FDE073] via-[#F5B935] to-[#E5A31E] text-[#112A1E] shadow-[0_3px_10px_rgba(245,185,53,0.35)]" : "bg-[#14532D] text-[#FEF3C7] shadow-xs" : isDark ? "text-emerald-100/90 hover:text-white hover:bg-white/10" : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: getLocalizedLabel(item.id, item.label) })]
			}, item.id);
		})
	});
};
// src/components/adult/OemBatteryGuardSheet.tsx
var OEM_BATTERY_GUIDES = [
	{
		id: "xiaomi",
		brandLabel: "Xiaomi / Redmi / Poco",
		osName: "MIUI & HyperOS",
		severityNote: "Xiaomi aggressively stops background Adhan alarms after 2–3 days unless Autostart & No Restrictions are set.",
		steps: [
			{
				id: "mi_autostart",
				title: "Enable Background Autostart",
				path: "Settings → Apps → Manage Apps → Ilmizo → Autostart → Turn ON"
			},
			{
				id: "mi_battery",
				title: "Set Battery Saver to \"No Restrictions\"",
				path: "App Info → Battery Saver → Select \"No restrictions\" (not MIUI Battery Saver)"
			},
			{
				id: "mi_alarms",
				title: "Allow Exact Alarms & Lock-Screen Alerts",
				path: "App Info → Notifications → Enable Sound, Floating & Lock Screen Notifications"
			},
			{
				id: "mi_lock",
				title: "Lock Ilmizo in Recent Apps",
				path: "Open Recent Apps → Long-press Ilmizo card → Tap the Padlock icon"
			}
		]
	},
	{
		id: "samsung",
		brandLabel: "Samsung Galaxy",
		osName: "OneUI",
		severityNote: "Samsung Sleeping Apps puts unused apps to deep sleep and delays Fajr Adhan.",
		steps: [
			{
				id: "sam_battery",
				title: "Set Battery to Unrestricted",
				path: "Settings → Apps → Ilmizo → Battery → Select \"Unrestricted\""
			},
			{
				id: "sam_never_sleep",
				title: "Add Ilmizo to \"Never auto sleeping apps\"",
				path: "Settings → Battery → Background usage limits → Never auto sleeping apps → Add Ilmizo"
			},
			{
				id: "sam_exact",
				title: "Allow Alarms & Reminders",
				path: "Settings → Apps → Ilmizo → Alarms & reminders → Turn ON"
			}
		]
	},
	{
		id: "vivo",
		brandLabel: "Vivo / iQOO",
		osName: "Funtouch OS / OriginOS",
		severityNote: "Vivo stops scheduled Fajr alarms overnight unless High Background Power is allowed.",
		steps: [
			{
				id: "vivo_bg",
				title: "Allow High Background Power Consumption",
				path: "Settings → Battery → Background power consumption management → Ilmizo → Don’t restrict"
			},
			{
				id: "vivo_autostart",
				title: "Enable Autostart Permission",
				path: "iManager → App Manager → Autostart Manager → Enable Ilmizo"
			},
			{
				id: "vivo_lock",
				title: "Lock Ilmizo in Multitasking",
				path: "Recent Apps → Tap dropdown on Ilmizo → Tap \"Lock\""
			}
		]
	},
	{
		id: "oppo_realme",
		brandLabel: "Oppo / Realme",
		osName: "ColorOS / Realme UI",
		severityNote: "ColorOS freezes background wake-ups at night unless Auto-Launch is enabled.",
		steps: [
			{
				id: "oppo_auto",
				title: "Allow Auto-Launch & Background Activity",
				path: "Settings → Apps → App Management → Ilmizo → Battery Usage → Enable \"Allow background activity\" & \"Allow auto-launch\""
			},
			{
				id: "oppo_sleep",
				title: "Disable Sleep Standby Optimization",
				path: "Settings → Battery → More settings → Sleep standby optimization → Keep Ilmizo excluded"
			},
			{
				id: "oppo_lock",
				title: "Lock in Recent Tasks",
				path: "Recent Apps → Tap 3-dots on Ilmizo → Lock"
			}
		]
	},
	{
		id: "oneplus",
		brandLabel: "OnePlus",
		osName: "OxygenOS",
		severityNote: "OxygenOS deep optimization can delay Fajr & Maghrib notifications by 10–30 minutes.",
		steps: [{
			id: "op_battery",
			title: "Allow Background Activity & Auto-Launch",
			path: "Settings → Apps → Ilmizo → Battery usage → Allow foreground + background + auto-launch"
		}, {
			id: "op_alarm",
			title: "Allow Exact Alarms",
			path: "Settings → Apps → Special app access → Alarms & reminders → Ilmizo ON"
		}]
	},
	{
		id: "stock",
		brandLabel: "Pixel / Stock Android",
		osName: "Android 12–15",
		severityNote: "Ensure Android Exact Alarms and Unrestricted Battery are enabled for on-the-minute Adhan.",
		steps: [{
			id: "stock_battery",
			title: "Set App Battery Usage to Unrestricted",
			path: "Settings → Apps → Ilmizo → App battery usage → Unrestricted"
		}, {
			id: "stock_alarms",
			title: "Enable Alarms & Reminders",
			path: "Settings → Apps → Ilmizo → Alarms & reminders → Allow setting alarms and reminders"
		}]
	}
];
var STORAGE_KEY$1 = "ilmizo_oem_battery_guard_v1";
function loadGuardState() {
	if (typeof localStorage === "undefined") return {
		oemId: "xiaomi",
		checkedStepIds: []
	};
	try {
		const raw = localStorage.getItem(STORAGE_KEY$1);
		if (!raw) return {
			oemId: "xiaomi",
			checkedStepIds: []
		};
		const parsed = JSON.parse(raw);
		return {
			oemId: OEM_BATTERY_GUIDES.some((g) => g.id === parsed.oemId) ? parsed.oemId : "xiaomi",
			checkedStepIds: Array.isArray(parsed.checkedStepIds) ? parsed.checkedStepIds : []
		};
	} catch {
		return {
			oemId: "xiaomi",
			checkedStepIds: []
		};
	}
}
function playGentleAdhanTestChime() {
	if (typeof window === "undefined") return false;
	try {
		const AudioCtx = window.AudioContext || window.webkitAudioContext;
		if (!AudioCtx) return false;
		const ctx = new AudioCtx();
		[
			440,
			554.37,
			659.25,
			880
		].forEach((freq, i) => {
			const osc = ctx.createOscillator();
			const gain = ctx.createGain();
			osc.type = "sine";
			osc.frequency.value = freq;
			const start = ctx.currentTime + i * .16;
			gain.gain.setValueAtTime(.001, start);
			gain.gain.exponentialRampToValueAtTime(.14, start + .04);
			gain.gain.exponentialRampToValueAtTime(.001, start + .55);
			osc.connect(gain);
			gain.connect(ctx.destination);
			osc.start(start);
			osc.stop(start + .58);
		});
		return true;
	} catch {
		return false;
	}
}
var OemBatteryGuardSheet = ({ open, onClose, onToast }) => {
	const [state, setState] = (0, import_react.useState)(() => loadGuardState());
	const activeGuide = (0, import_react.useMemo)(() => OEM_BATTERY_GUIDES.find((g) => g.id === state.oemId) || OEM_BATTERY_GUIDES[0], [state.oemId]);
	const persist = (next) => {
		setState(next);
		try {
			localStorage.setItem(STORAGE_KEY$1, JSON.stringify(next));
		} catch {}
	};
	const completedInGuide = activeGuide.steps.filter((s) => state.checkedStepIds.includes(s.id)).length;
	const isProtected = completedInGuide === activeGuide.steps.length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BottomSheet, {
		open,
		onClose,
		title: "Adhan Battery-Guard Wizard",
		subtitle: "Stop Xiaomi, Samsung, Vivo & Oppo from silencing Fajr & daily Adhan alarms.",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: `rounded-2xl p-3.5 border flex items-start gap-3 ${isProtected ? "bg-emerald-50 dark:bg-emerald-950/60 border-emerald-400/60" : "bg-amber-50 dark:bg-amber-500/10 border-amber-300/70"}`,
					children: [isProtected ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-5 h-5 text-emerald-700 dark:text-emerald-300 shrink-0 mt-0.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BatteryCharging, { className: "w-5 h-5 text-amber-700 dark:text-amber-300 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-extrabold text-[var(--text-primary)]",
							children: isProtected ? `${activeGuide.brandLabel} Adhan Protection Active (${completedInGuide}/${activeGuide.steps.length})` : `Step-by-Step Fix for ${activeGuide.brandLabel} (${completedInGuide}/${activeGuide.steps.length})`
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-[var(--text-secondary)] mt-0.5 leading-relaxed",
							children: activeGuide.severityNote
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs font-extrabold text-[var(--text-secondary)] flex items-center gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smartphone, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Select Your Phone Brand" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-2 gap-2",
						children: OEM_BATTERY_GUIDES.map((guide) => {
							const selected = guide.id === state.oemId;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									triggerSelectionHaptic();
									persist({
										...state,
										oemId: guide.id
									});
								},
								className: `min-h-[48px] px-3 py-2 rounded-2xl border text-left transition ${selected ? "bg-[#14532D] text-white border-[#D4AF37]" : "bg-[var(--bg-elevated)] text-[var(--text-primary)] border-[var(--border-subtle)]"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-extrabold truncate",
									children: guide.brandLabel
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: `text-[11px] truncate ${selected ? "text-emerald-200" : "text-[var(--text-muted)]"}`,
									children: guide.osName
								})]
							}, guide.id);
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-2",
					children: activeGuide.steps.map((step, idx) => {
						const done = state.checkedStepIds.includes(step.id);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								const nextIds = done ? state.checkedStepIds.filter((id) => id !== step.id) : [...state.checkedStepIds, step.id];
								if (!done) triggerSuccessHaptic();
								else triggerLightHaptic();
								persist({
									...state,
									checkedStepIds: nextIds
								});
							},
							className: `w-full rounded-2xl border p-3.5 text-left flex items-start gap-3 transition active:scale-[0.99] ${done ? "bg-emerald-50 dark:bg-emerald-950/60 border-emerald-400/70" : "bg-[var(--bg-surface)] border-[var(--border-subtle)]"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: `w-6 h-6 rounded-lg border-2 flex items-center justify-center shrink-0 mt-0.5 ${done ? "bg-[#14532D] border-[#14532D] text-white" : "border-slate-300 dark:border-emerald-700"}`,
								children: done ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] font-black text-[var(--text-muted)]",
									children: idx + 1
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-extrabold text-[var(--text-primary)]",
									children: step.title
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-[var(--text-secondary)] mt-0.5 leading-relaxed",
									children: step.path
								})]
							})]
						}, step.id);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-2 gap-2.5 pt-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => {
							triggerLightHaptic();
							const played = playGentleAdhanTestChime();
							onToast?.(played ? "Test Adhan chime played! Your device audio is ready." : "Ensure phone volume is unmuted to hear Adhan alerts.");
						},
						className: "min-h-[46px] rounded-2xl bg-amber-400 hover:bg-amber-300 text-emerald-950 text-xs font-extrabold inline-flex items-center justify-center gap-1.5 active:scale-95 transition",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Test Adhan Sound" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => {
							triggerSuccessHaptic();
							onClose();
						},
						className: "min-h-[46px] rounded-2xl bg-[#14532D] text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 active:scale-95 transition",
						children: [isProtected ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 text-amber-300" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BellRing, { className: "w-4 h-4 text-amber-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isProtected ? "All Protected ✓" : "Save Progress" })]
					})]
				})
			]
		})
	});
};
// src/services/bookTranslationService.ts
var BOOK_TRANSLATION_CACHE_KEY = "ilmizo_book_translations_v1";
var BOOK_READER_UI_LABELS = {
	en: {
		libraryTitle: "Islamic Books",
		librarySubtitle: "Authentic classics in all 11 languages",
		readingLanguage: "Language",
		chooseLanguageTitle: "Choose Reading Language",
		chooseLanguageHint: "Every book and chapter adapts to your selected language and saves offline.",
		searchPlaceholder: "Search books, authors, or topics...",
		allTab: "All",
		savedTab: "Saved",
		continueReading: "Continue Reading",
		recommendedStart: "Recommended Start",
		openBook: "Open Book",
		readChapter: "Read Chapter",
		chaptersHeading: "Chapters",
		keyReflection: "Key Reflection",
		personalNote: "Private Reflection Note",
		notePlaceholder: "Write a personal takeaway or reminder from this book...",
		shareQuote: "Share Quote",
		markComplete: "Mark Complete",
		completed: "Completed",
		previous: "Previous",
		next: "Next",
		completeAndNext: "Complete & Next",
		saveBook: "Save",
		savedBook: "Saved",
		translatingLabel: "Preparing book in your language...",
		translationRetry: "Retry Translation",
		translationFallbackNotice: "Showing English edition right now. Tap retry when connected to translate & save offline.",
		backToBooks: "Books",
		backToBook: "Chapters"
	},
	hi: {
		libraryTitle: "इस्लामी किताबें",
		librarySubtitle: "सभी 11 भाषाओं में प्रामाणिक किताबें",
		readingLanguage: "भाषा",
		chooseLanguageTitle: "पढ़ने की भाषा चुनें",
		chooseLanguageHint: "हर किताब और अध्याय आपकी चुनी हुई भाषा में खुलता है और ऑफ़लाइन सेव रहता है।",
		searchPlaceholder: "किताब, लेखक या विषय खोजें...",
		allTab: "सभी",
		savedTab: "सेव्ड",
		continueReading: "पढ़ना जारी रखें",
		recommendedStart: "शुरुआत के लिए खास",
		openBook: "किताब खोलें",
		readChapter: "अध्याय पढ़ें",
		chaptersHeading: "अध्याय",
		keyReflection: "मुख्य सीख",
		personalNote: "अपना निजी नोट",
		notePlaceholder: "इस किताब से मिली कोई खास बात या याददाश्त लिखें...",
		shareQuote: "कोट्स शेयर करें",
		markComplete: "पूरा हुआ",
		completed: "पूरा हो गया",
		previous: "पिछला",
		next: "अगला",
		completeAndNext: "पूरा करें और आगे बढ़ें",
		saveBook: "सेव करें",
		savedBook: "सेव्ड",
		translatingLabel: "किताब आपकी भाषा में तैयार हो रही है...",
		translationRetry: "दोबारा कोशिश करें",
		translationFallbackNotice: "अभी अंग्रेज़ी संस्करण दिख रहा है। अनुवाद के लिए दोबारा कोशिश करें।",
		backToBooks: "किताबें",
		backToBook: "अध्याय"
	},
	hinglish: {
		libraryTitle: "Islamic Books",
		librarySubtitle: "Authentic kitabein sabhi 11 languages mein",
		readingLanguage: "Language",
		chooseLanguageTitle: "Padhne Ki Language Chunein",
		chooseLanguageHint: "Har kitab aur chapter aapki pasand ki language mein milega aur offline save ho jayega.",
		searchPlaceholder: "Kitab, author ya topic search karein...",
		allTab: "Sabhi",
		savedTab: "Saved",
		continueReading: "Padhna Jaari Rakhein",
		recommendedStart: "Shuru Karne Ke Liye",
		openBook: "Kitab Kholein",
		readChapter: "Chapter Padhein",
		chaptersHeading: "Chapters",
		keyReflection: "Aham Sabaq",
		personalNote: "Apna Personal Note",
		notePlaceholder: "Is kitab se mila koi khaas sabaq ya yaad-dihani likhein...",
		shareQuote: "Quote Share Karein",
		markComplete: "Complete Karein",
		completed: "Completed",
		previous: "Pichla",
		next: "Agla",
		completeAndNext: "Complete & Agla",
		saveBook: "Save",
		savedBook: "Saved",
		translatingLabel: "Kitab aapki language mein taiyaar ho rahi hai...",
		translationRetry: "Dobara Koshish Karein",
		translationFallbackNotice: "Abhi English text dikh raha hai. Internet milne par Retry tap karke offline save kar lein.",
		backToBooks: "Kitabein",
		backToBook: "Chapters"
	},
	ur: {
		libraryTitle: "اسلامی کتب خانہ",
		librarySubtitle: "تمام 11 زبانوں میں مستند اسلامی کتابیں",
		readingLanguage: "زبان",
		chooseLanguageTitle: "مطالعہ کی زبان منتخب کریں",
		chooseLanguageHint: "ہر کتاب اور باب آپ کی منتخب زبان میں کھلے گا اور آف لائن محفوظ رہے گا۔",
		searchPlaceholder: "کتاب، مصنف یا موضوع تلاش کریں...",
		allTab: "تمام",
		savedTab: "محفوظ شدہ",
		continueReading: "مطالعہ جاری رکھیں",
		recommendedStart: "آغاز کے لیے بہترین",
		openBook: "کتاب کھولیں",
		readChapter: "باب پڑھیں",
		chaptersHeading: "ابواب",
		keyReflection: "اہم سبق",
		personalNote: "ذاتی نوٹ",
		notePlaceholder: "اس کتاب سے حاصل ہونے والا اہم سبق یہاں لکھیں...",
		shareQuote: "اقتباس شیئر کریں",
		markComplete: "مکمل کریں",
		completed: "مکمل شدہ",
		previous: "پچھلا",
		next: "اگلا",
		completeAndNext: "مکمل اور اگلا",
		saveBook: "محفوظ کریں",
		savedBook: "محفوظ شدہ",
		translatingLabel: "کتاب آپ کی زبان میں تیار ہو رہی ہے...",
		translationRetry: "دوبارہ کوشش کریں",
		translationFallbackNotice: "اس وقت انگریزی متن دکھایا جا رہا ہے۔ ترجمہ محفوظ کرنے کے لیے دوبارہ کوشش کریں۔",
		backToBooks: "کتب",
		backToBook: "ابواب"
	},
	ar: {
		libraryTitle: "المكتبة الإسلامية",
		librarySubtitle: "كتب إسلامية موثوقة بجميع اللغات الـ11",
		readingLanguage: "اللغة",
		chooseLanguageTitle: "اختر لغة القراءة",
		chooseLanguageHint: "كل كتاب وفصل يتوفر بلغتك المختارة ويُحفظ للقراءة دون إنترنت.",
		searchPlaceholder: "ابحث عن كتاب أو مؤلف أو موضوع...",
		allTab: "الكل",
		savedTab: "المحفوظات",
		continueReading: "متابعة القراءة",
		recommendedStart: "بداية مقترحة",
		openBook: "افتح الكتاب",
		readChapter: "اقرأ الفصل",
		chaptersHeading: "الفصول",
		keyReflection: "فائدة وتدبر",
		personalNote: "ملاحظتك الخاصة",
		notePlaceholder: "اكتب فائدة أو خاطرة من هذا الكتاب...",
		shareQuote: "مشاركة الاقتباس",
		markComplete: "إتمام الفصل",
		completed: "مكتمل",
		previous: "السابق",
		next: "التالي",
		completeAndNext: "إتمام والتالي",
		saveBook: "حفظ",
		savedBook: "محفوظ",
		translatingLabel: "جاري تجهيز الكتاب بلغتك...",
		translationRetry: "إعادة المحاولة",
		translationFallbackNotice: "يُعرض النص الأصلي حالياً. اضغط إعادة المحاولة للترجمة والحفظ دون إنترنت.",
		backToBooks: "الكتب",
		backToBook: "الفصول"
	},
	tr: {
		libraryTitle: "İslami Kitaplar",
		librarySubtitle: "Tüm 11 dilde seçkin İslami eserler",
		readingLanguage: "Dil",
		chooseLanguageTitle: "Okuma Dilini Seçin",
		chooseLanguageHint: "Her kitap ve bölüm seçtiğiniz dilde hazırlanır ve çevrimdışı kaydedilir.",
		searchPlaceholder: "Kitap, yazar veya konu arayın...",
		allTab: "Tümü",
		savedTab: "Kayıtlı",
		continueReading: "Okumaya Devam Et",
		recommendedStart: "Önerilen Başlangıç",
		openBook: "Kitabı Aç",
		readChapter: "Bölümü Oku",
		chaptersHeading: "Bölümler",
		keyReflection: "Temel Ders",
		personalNote: "Kişisel Not",
		notePlaceholder: "Bu kitaptan aldığınız önemli bir notu yazın...",
		shareQuote: "Alıntıyı Paylaş",
		markComplete: "Tamamlandı",
		completed: "Tamamlandı",
		previous: "Önceki",
		next: "Sonraki",
		completeAndNext: "Tamamla ve İlerle",
		saveBook: "Kaydet",
		savedBook: "Kayıtlı",
		translatingLabel: "Kitap dilinizde hazırlanıyor...",
		translationRetry: "Tekrar Dene",
		translationFallbackNotice: "Şu anda İngilizce sürüm gösteriliyor. Çevirmek için tekrar deneyin.",
		backToBooks: "Kitaplar",
		backToBook: "Bölümler"
	},
	id: {
		libraryTitle: "Buku Islami",
		librarySubtitle: "Karya klasik autentik dalam 11 bahasa",
		readingLanguage: "Bahasa",
		chooseLanguageTitle: "Pilih Bahasa Bacaan",
		chooseLanguageHint: "Setiap buku dan bab menyesuaikan bahasa pilihan Anda dan tersimpan offline.",
		searchPlaceholder: "Cari buku, penulis, atau topik...",
		allTab: "Semua",
		savedTab: "Tersimpan",
		continueReading: "Lanjutkan Membaca",
		recommendedStart: "Pilihan Awal",
		openBook: "Buka Buku",
		readChapter: "Baca Bab",
		chaptersHeading: "Daftar Bab",
		keyReflection: "Hikmah Utama",
		personalNote: "Catatan Pribadi",
		notePlaceholder: "Tulis hikmah atau pengingat pribadi dari buku ini...",
		shareQuote: "Bagikan Kutipan",
		markComplete: "Selesai",
		completed: "Selesai",
		previous: "Sebelumnya",
		next: "Berikutnya",
		completeAndNext: "Selesai & Lanjut",
		saveBook: "Simpan",
		savedBook: "Tersimpan",
		translatingLabel: "Menyiapkan buku dalam bahasa Anda...",
		translationRetry: "Coba Lagi",
		translationFallbackNotice: "Menampilkan edisi bahasa Inggris saat ini. Ketuk Coba Lagi untuk menerjemahkan.",
		backToBooks: "Buku",
		backToBook: "Bab"
	},
	bn: {
		libraryTitle: "ইসলামিক বই",
		librarySubtitle: "সব ১১টি ভাষায় নির্ভরযোগ্য ইসলামিক বই",
		readingLanguage: "ভাষা",
		chooseLanguageTitle: "পড়ার ভাষা নির্বাচন করুন",
		chooseLanguageHint: "প্রতিটি বই ও অধ্যায় আপনার নির্বাচিত ভাষায় পড়া যাবে এবং অফলাইনে সংরক্ষিত থাকবে।",
		searchPlaceholder: "বই, লেখক বা বিষয় খুঁজুন...",
		allTab: "সব",
		savedTab: "সংরক্ষিত",
		continueReading: "পড়া চালিয়ে যান",
		recommendedStart: "শুরুর জন্য সেরা",
		openBook: "বই খুলুন",
		readChapter: "অধ্যায় পড়ুন",
		chaptersHeading: "অধ্যায়সমূহ",
		keyReflection: "মূল শিক্ষা",
		personalNote: "ব্যক্তিগত নোট",
		notePlaceholder: "এই বই থেকে শেখা কোনো গুরুত্বপূর্ণ কথা লিখুন...",
		shareQuote: "উক্তি শেয়ার করুন",
		markComplete: "সম্পন্ন করুন",
		completed: "সম্পন্ন",
		previous: "পূর্ববর্তী",
		next: "পরবর্তী",
		completeAndNext: "সম্পন্ন ও পরবর্তী",
		saveBook: "সংরক্ষণ",
		savedBook: "সংরক্ষিত",
		translatingLabel: "আপনার ভাষায় বই প্রস্তুত হচ্ছে...",
		translationRetry: "আবার চেষ্টা করুন",
		translationFallbackNotice: "বর্তমানে ইংরেজি সংস্করণ দেখানো হচ্ছে। অনুবাদের জন্য আবার চেষ্টা করুন।",
		backToBooks: "বই",
		backToBook: "অধ্যায়"
	},
	fa: {
		libraryTitle: "کتابخانه اسلامی",
		librarySubtitle: "کتاب‌های اصیل اسلامی به تمام ۱۱ زبان",
		readingLanguage: "زبان",
		chooseLanguageTitle: "انتخاب زبان مطالعه",
		chooseLanguageHint: "همه کتاب‌ها و فصل‌ها به زبان انتخابی شما آماده شده و آفلاین ذخیره می‌شوند.",
		searchPlaceholder: "جستجوی کتاب، نویسنده یا موضوع...",
		allTab: "همه",
		savedTab: "ذخیره‌شده",
		continueReading: "ادامه مطالعه",
		recommendedStart: "پیشنهاد شروع",
		openBook: "باز کردن کتاب",
		readChapter: "خواندن فصل",
		chaptersHeading: "فصل‌ها",
		keyReflection: "نکته کلیدی",
		personalNote: "یادداشت شخصی",
		notePlaceholder: "نکته یا یادآوری مهمی از این کتاب بنویسید...",
		shareQuote: "اشتراک نقل‌قول",
		markComplete: "تکمیل شد",
		completed: "تکمیل‌شده",
		previous: "قبلی",
		next: "بعدی",
		completeAndNext: "تکمیل و بعدی",
		saveBook: "ذخیره",
		savedBook: "ذخیره‌شده",
		translatingLabel: "در حال آماده‌سازی کتاب به زبان شما...",
		translationRetry: "تلاش مجدد",
		translationFallbackNotice: "نسخه انگلیسی نمایش داده می‌شود. برای ترجمه دوباره تلاش کنید.",
		backToBooks: "کتاب‌ها",
		backToBook: "فصل‌ها"
	},
	fr: {
		libraryTitle: "Livres Islamiques",
		librarySubtitle: "Classiques authentiques en 11 langues",
		readingLanguage: "Langue",
		chooseLanguageTitle: "Choisir la langue de lecture",
		chooseLanguageHint: "Chaque livre et chapitre s’adapte à votre langue et reste enregistré hors ligne.",
		searchPlaceholder: "Rechercher un livre, auteur ou thème...",
		allTab: "Tous",
		savedTab: "Favoris",
		continueReading: "Reprendre la lecture",
		recommendedStart: "Lecture conseillée",
		openBook: "Ouvrir le livre",
		readChapter: "Lire le chapitre",
		chaptersHeading: "Chapitres",
		keyReflection: "Leçon clé",
		personalNote: "Note personnelle",
		notePlaceholder: "Écrivez une réflexion personnelle tirée de ce livre...",
		shareQuote: "Partager la citation",
		markComplete: "Terminer",
		completed: "Terminé",
		previous: "Précédent",
		next: "Suivant",
		completeAndNext: "Terminer & Suivant",
		saveBook: "Enregistrer",
		savedBook: "Enregistré",
		translatingLabel: "Préparation du livre dans votre langue...",
		translationRetry: "Réessayer",
		translationFallbackNotice: "Affichage en anglais pour le moment. Réessayez pour traduire et enregistrer.",
		backToBooks: "Livres",
		backToBook: "Chapitres"
	},
	es: {
		libraryTitle: "Libros Islámicos",
		librarySubtitle: "Clásicos auténticos en los 11 idiomas",
		readingLanguage: "Idioma",
		chooseLanguageTitle: "Elegir idioma de lectura",
		chooseLanguageHint: "Cada libro y capítulo se adapta a tu idioma elegido y se guarda sin conexión.",
		searchPlaceholder: "Buscar libros, autores o temas...",
		allTab: "Todos",
		savedTab: "Guardados",
		continueReading: "Seguir leyendo",
		recommendedStart: "Lectura recomendada",
		openBook: "Abrir libro",
		readChapter: "Leer capítulo",
		chaptersHeading: "Capítulos",
		keyReflection: "Reflexión clave",
		personalNote: "Nota personal",
		notePlaceholder: "Escribe una enseñanza o recordatorio personal de este libro...",
		shareQuote: "Compartir cita",
		markComplete: "Completar",
		completed: "Completado",
		previous: "Anterior",
		next: "Siguiente",
		completeAndNext: "Completar y siguiente",
		saveBook: "Guardar",
		savedBook: "Guardado",
		translatingLabel: "Preparando el libro en tu idioma...",
		translationRetry: "Reintentar",
		translationFallbackNotice: "Mostrando la edición en inglés por ahora. Pulsa Reintentar para traducir.",
		backToBooks: "Libros",
		backToBook: "Capítulos"
	}
};
function getBookLanguageOption(code) {
	return SUPPORTED_LANGUAGES.find((l) => l.code === code) || SUPPORTED_LANGUAGES[0];
}
function getBookUiLabels(code) {
	return BOOK_READER_UI_LABELS[code] || BOOK_READER_UI_LABELS.en;
}
/**
* Built-in offline overviews for the 3 featured biographies & history classics
* in Hinglish, Urdu, Hindi, and Arabic so switching is instant even offline.
*/
var BUILT_IN_BOOK_OVERVIEWS = {
	"sword-of-allah-khalid": {
		hinglish: {
			title: "Sword of Allah: Khalid Bin Al-Waleed (RA)",
			summary: "A.I. Akram ki mashhoor tareekhi kitab jo Islam ke azeem sipah-salar Hazrat Khalid bin Waleed (RA) ki zindagi, 100+ jangon mein na-qabil-e-shikast hikmat-e-amali aur be-misal aajizi par mabni hai.",
			sourceLabel: "A.I. Akram · Tareekhi Sawaneh-e-Hayat",
			chapterTitles: [
				"Makkah ke Shuruati Din aur Qubool-e-Islam",
				"Jang-e-Mutah aur \"Sayfullah\" (Allah ki Talwar) ka Laqab",
				"Fatah-e-Makkah, Hunayn aur Fitna-e-Irtidad ka Khatma",
				"Iraq ki Tez-Raftaar Muhim aur Jang-e-Zaat-us-Salasil",
				"Be-Aab Registan ka Safar aur Azeem Jang-e-Yarmouk",
				"Aajizi ki Intiha: Sipah-Salari se Alaihdagi aur Aakhri Paigham"
			]
		},
		ur: {
			title: "سیف اللہ: حضرت خالد بن ولید رضی اللہ عنہ",
			summary: "اے آئی اکرم کی شہرہ آفاق سوانح حیات جو اسلام کے عظیم ترین سپہ سالار حضرت خالد بن ولید رضی اللہ عنہ کی عسکری ذہانت، سو سے زائد معرکوں اور بے مثال عاجزی کو بیان کرتی ہے۔",
			sourceLabel: "اے آئی اکرم · تاریخی سوانح حیات",
			chapterTitles: [
				"مکہ کے ابتدائی ایام اور قبولِ اسلام کا موڑ",
				"غزوہ مؤتہ اور سیف اللہ (اللہ کی تلوار) کا لقب",
				"فتح مکہ، حنین اور فتنہ ارتداد کا خاتمہ",
				"عراق کی برق رفتار مہم اور جنگِ ذات السلاسل",
				"بے آب صحرا کا عبور اور عظیم معرکہ یرموک",
				"عاجزی کی معراج: سپہ سالاری سے معزولی اور آخری وصیت"
			]
		},
		hi: {
			title: "अल्लाह की तलवार: हज़रत ख़ालिद बिन वलीद (रज़ि.)",
			summary: "ए.आई. अकरम की प्रसिद्ध जीवनी जो इस्लाम के अजेय सेनापति हज़रत ख़ालिद बिन वलीद (रज़ि.) की युद्ध-कला, 100 से अधिक युद्धों की रणनीतियों और अद्वितीय विनम्रता को दर्शाती है।",
			sourceLabel: "ए.आई. अकरम · ऐतिहासिक जीवनी",
			chapterTitles: [
				"मक्का के शुरुआती वर्ष और इस्लाम स्वीकार करने का मोड़",
				"मूता का युद्ध और \"सैफ़ुल्लाह\" (अल्लाह की तलवार) की उपाधि",
				"मक्का की विजय, हुनैन और रिद्दा युद्ध",
				"इराक़ का तेज़ अभियान और ज़ात-उस-सलासिल का युद्ध",
				"जलहीन मरुस्थल की यात्रा और यर्मूक का महायुद्ध",
				"विनम्रता की पराकाष्ठा: पद त्याग और अंतिम विरासत"
			]
		},
		ar: {
			title: "سيف الله المسلول: خالد بن الوليد رضي الله عنه",
			summary: "دراسة تاريخية وسيرة شاملة لأعظم قادة التاريخ الإسلامي، الصحابي الجليل خالد بن الوليد رضي الله عنه، وعبقريته العسكرية وتواضعه الفريد.",
			sourceLabel: "أ. إ. أكرم · سيرة تاريخية وعسكرية",
			chapterTitles: [
				"النشأة في مكة ونقطة التحول إلى الإسلام",
				"غزوة مؤتة ولقب سيف الله المسلول",
				"فتح مكة وحنين وحروب الردة",
				"حملة العراق الخاطفة ومعركة ذات السلاسل",
				"عبور الصحراء المقفرة ومعركة اليرموك الخالدة",
				"قمة التواضع: العزل عن القيادة والوصية الأخيرة"
			]
		}
	},
	"tareekh-se-sabaq-israr": {
		hinglish: {
			title: "Tareekh Se Sabaq",
			summary: "Dr. Israr Ahmed ki fikr-angez kitab jo do Muslim qaumon ke maazi, haal aur mustaqbil par Quran ki roshni mein gahri soch aur tafakkur pesh karti hai.",
			sourceLabel: "Dr. Israr Ahmed · Maazi, Haal aur Mustaqbil par Tafakkur",
			chapterTitles: [
				"Quran mein Tareekh ki Ahmiyat aur Qaumon ke Urooj-o-Zawal ka Qanoon",
				"Do Muslim Qaumein: Maazi ki Azmat aur Faisla-Kun Mor",
				"Zawal ki Asal Wajuhat: Quran se Doori aur Aapsi Inteshar",
				"Haal ka Bohran: Zehn ki Ghulami aur Shanakht ki Kashmakash",
				"Tajdeed-o-Ihya ka Rasta: Quranic Shaoor aur Tazkiyah ki Wapsi",
				"Mustaqbil ki Umeed: Aaj ke Naujawan aur Gharane ki Zimmedari"
			]
		},
		ur: {
			title: "تاریخ سے سبق",
			summary: "ڈاکٹر اسرار احمد کی فکر انگیز تصنیف جو دو مسلم قوموں کے ماضی، حال اور مستقبل پر قرآن کی روشنی میں گہری سوچ اور تفکر پیش کرتی ہے۔",
			sourceLabel: "ڈاکٹر اسرار احمد · ماضی، حال اور مستقبل پر تفکر",
			chapterTitles: [
				"قرآن میں تاریخ کی اہمیت اور قوموں کے عروج و زوال کا قانون",
				"دو مسلم قومیں: ماضی کی عظمت اور فیصلہ کن موڑ",
				"زوال کے اصل اسباب: قرآن سے دوری اور باہمی انتشار",
				"دورِ حاضر کا بحران: فکری غلامی اور شناخت کی کشمکش",
				"احیائے امت کا لائحہ عمل: قرآنی شعور اور تزکیہ نفس",
				"مستقبل کی امید: آج کے نوجوان اور خاندان کی ذمہ داری"
			]
		},
		hi: {
			title: "तारीख़ से सबक़ (इतिहास से सीख)",
			summary: "डॉ. इसरार अहमद की विचारोत्तेजक पुस्तक जो दो मुस्लिम क़ौमों के अतीत, वर्तमान और भविष्य पर क़ुरआन की रोशनी में गहरा चिंतन प्रस्तुत करती है।",
			sourceLabel: "डॉ. इसरार अहमद · अतीत, वर्तमान और भविष्य पर चिंतन",
			chapterTitles: [
				"क़ुरआन में इतिहास का महत्व और राष्ट्रों के उत्थान-पतन का नियम",
				"दो मुस्लिम क़ौमें: अतीत का गौरव और निर्णायक मोड़",
				"पतन की असली जड़ें: क़ुरआन से दूरी और आपसी विभाजन",
				"वर्तमान का संकट: बौद्धिक चुनौती और पहचान का प्रश्न",
				"पुनर्जागरण का मार्ग: क़ुरआनी चेतना और आत्म-शुद्धि",
				"भविष्य की आशा: आज के युवाओं और परिवारों की ज़िम्मेदारी"
			]
		},
		ar: {
			title: "دروس من التاريخ الإسلامي",
			summary: "قراءة فكرية عميقة للدكتور إسرار أحمد حول ماضي وحاضر ومستقبل الأمة الإسلامية في ضوء سنن القرآن الكريم في نهوض الأمم وسقوطها.",
			sourceLabel: "د. إسرار أحمد · تأملات في التاريخ والنهضة",
			chapterTitles: [
				"سنن الله في الأمم ومكانة التاريخ في القرآن",
				"قراءة في ماضي الأمة ومفاتيح العزة والتمكين",
				"جذور التراجع: هجر القرآن والانقسام الداخلي",
				"أزمة الحاضر وصراع الهوية الفكرية",
				"خارطة النهضة: العودة إلى الوعي القرآني والتزكية",
				"نظرة إلى المستقبل: الأمل والمسؤولية العملية"
			]
		}
	},
	"seerat-e-umar-sallabi": {
		hinglish: {
			title: "Seerat-e-Umar Ibn Al-Khattab (RA)",
			summary: "Dr. Ali Muhammad As-Sallabi ki mustanad kitab jo Islam ke doosre Khalifah Hazrat Umar Farooq (RA) ki zindagi, insaf-pasandi, riyasati nizam aur virasat ko tafseel se bayan karti hai.",
			sourceLabel: "Dr. Ali Muhammad As-Sallabi · Doosre Khalifah ki Sawaneh",
			chapterTitles: [
				"Sakht Mukhalifat se Al-Faruq Banne ka Safar",
				"Madinah mein Nabi ﷺ ke Rafeeq aur Azeem Mashir",
				"Ameer-ul-Momineen ki Khilafat aur Khauf-e-Khuda",
				"Raat ke Gasht, Bayt-ul-Maal aur Adl-e-Farooqi ke Idare",
				"Fatah-e-Bayt-ul-Maqdis aur Ahd-Nama-e-Umar (RA)",
				"Aam-ur-Ramadah (Qaht ka Saal), Shahadat aur La-Zawal Virasat"
			]
		},
		ur: {
			title: "سیرتِ عمر بن خطاب رضی اللہ عنہ",
			summary: "ڈاکٹر علی محمد الصلابی کی مستند کتاب جو اسلام کے دوسرے خلیفہ راشد امیر المومنین حضرت عمر فاروق رضی اللہ عنہ کی حیات، عدل و انصاف اور عظیم ریاستی نظام کو بیان کرتی ہے۔",
			sourceLabel: "ڈاکٹر علی محمد الصلابی · خلیفہ ثانی کی سوانح حیات",
			chapterTitles: [
				"شدید مخالفت سے الفاروق بننے کا ایمان افروز سفر",
				"مدینہ منورہ میں رفاقتِ نبوی ﷺ اور بصیرت افروز مشورے",
				"منصبِ خلافت اور اللہ کے حضور جواب دہی کا خوف",
				"راتوں کے گشت، بیت المال اور عدلِ فاروقی کے ادارے",
				"فتحِ بیت المقدس اور تاریخی عہد نامہ عمری",
				"عام الرمادہ (قحط سالی)، شہادت اور لازوال وراثت"
			]
		},
		hi: {
			title: "सीरत-ए-उमर इब्न अल-ख़त्ताब (रज़ि.)",
			summary: "डॉ. अली मुहम्मद अस-सल्लाबी की प्रामाणिक जीवनी जो इस्लाम के दूसरे ख़लीफ़ा हज़रत उमर फ़ारूक़ (रज़ि.) के जीवन, न्याय-व्यवस्था और अमर विरासत का विस्तृत वर्णन करती है।",
			sourceLabel: "डॉ. अली मुहम्मद अस-सल्लाबी · दूसरे ख़लीफ़ा की जीवनी",
			chapterTitles: [
				"कट्टर विरोध से \"अल-फ़ारूक़\" बनने की यात्रा",
				"मदीना में नबी ﷺ के साथी और दूरदर्शी सलाहकार",
				"अमीरुल मोमिनीन की ख़िलाफ़त और जवाबदेही का भय",
				"रात्रि गश्त, बैतुल-माल और संस्थागत न्याय व्यवस्था",
				"यरूशलेम (बैतुल-मक़दिस) की विजय और उमर का शांति समझौता",
				"अकाल का वर्ष (रमादा), शहादत और अमर विरासत"
			]
		},
		ar: {
			title: "سيرة أمير المؤمنين عمر بن الخطاب رضي الله عنه",
			summary: "دراسة تاريخية شاملة للدكتور علي محمد الصلابي عن حياة الخليفة الراشد الثاني عمر بن الخطاب رضي الله عنه، وعدله ومؤسسات دولته وإرثه الخالد.",
			sourceLabel: "د. علي محمد الصلابي · سيرة الخليفة الراشد الثاني",
			chapterTitles: [
				"من الشدة في الجاهلية إلى إسلام الفاروق",
				"صحبة النبي ﷺ والمشورة في المدينة المنورة",
				"تولي الخلافة واستشعار عظم المسؤولية أمام الله",
				"العسس الليلي وبناء مؤسسات العدل وبيت المال",
				"فتح بيت المقدس والعهدة العمرية الخالدة",
				"عام الرمادة والاستشهاد والإرث الإنساني الخالد"
			]
		}
	}
};
function loadTranslationCache() {
	if (typeof localStorage === "undefined") return {
		overviews: {},
		chapters: {}
	};
	try {
		const raw = localStorage.getItem(BOOK_TRANSLATION_CACHE_KEY);
		if (!raw) return {
			overviews: {},
			chapters: {}
		};
		const parsed = JSON.parse(raw);
		return {
			overviews: parsed.overviews && typeof parsed.overviews === "object" ? parsed.overviews : {},
			chapters: parsed.chapters && typeof parsed.chapters === "object" ? parsed.chapters : {}
		};
	} catch {
		return {
			overviews: {},
			chapters: {}
		};
	}
}
function persistTranslationCache(store) {
	if (typeof localStorage === "undefined") return;
	try {
		localStorage.setItem(BOOK_TRANSLATION_CACHE_KEY, JSON.stringify(store));
	} catch {}
}
function getCachedBookOverview(bookId, language) {
	if (language === "en") return null;
	const cache = loadTranslationCache();
	const key = `${bookId}:${language}`;
	if (cache.overviews[key]) return cache.overviews[key];
	const builtIn = BUILT_IN_BOOK_OVERVIEWS[bookId]?.[language];
	if (builtIn) return {
		...builtIn,
		cachedAtIso: "2026-01-01T00:00:00.000Z",
		fromBuiltIn: true
	};
	return null;
}
var APP_SHELL_LOCALE_LABELS = {
	en: {
		settingsTitle: "More & Settings",
		settingsSubtitle: "Personalize · Offline · Family",
		accountGroup: "Account",
		editProfileTitle: "Edit Profile & Location",
		editProfileSub: "Name, city, prayer region & preferences",
		myProgressTitle: "My Learning Progress",
		myProgressSub: "Streaks, lessons completed & Hifz milestones",
		personalizePlanTitle: "Personalize 7-Day Plan",
		personalizePlanSub: "Update daily goals and reading focus",
		appearanceGroup: "Appearance",
		themeLabel: "Theme",
		languageTitle: "Language",
		languageSub: "Menus, books, stories & translations",
		languageSheetTitle: "Language & Translation",
		scriptFontTitle: "Arabic Script & Font Size",
		hapticsTitle: "Haptics & Motion",
		seniorModeTitle: "Senior / Simple Mode",
		familyGroup: "Family",
		offlineGroup: "Offline & Storage",
		notificationsGroup: "Notifications",
		privacyGroup: "Privacy & About",
		languageChangedToast: "Language changed to",
		greetingLine: "Assalamu Alaikum,",
		nextPrayerLabel: "Next Prayer",
		todaysPrayerTimes: "Today's Prayer Times",
		kidsBtn: "Kids",
		todaysQuranBadge: "Today's Qur'an",
		shortcutQibla: "Qibla",
		shortcutTasbih: "Tasbih",
		shortcutTop600: "Top 600",
		shortcutBooks: "Books"
	},
	hi: {
		settingsTitle: "अधिक और सेटिंग्स",
		settingsSubtitle: "व्यक्तिगत · ऑफ़लाइन · परिवार",
		accountGroup: "खाता",
		editProfileTitle: "प्रोफ़ाइल और स्थान बदलें",
		editProfileSub: "नाम, शहर, नमाज़ क्षेत्र और प्राथमिकताएं",
		myProgressTitle: "मेरी सीखने की प्रगति",
		myProgressSub: "स्ट्रीक, पूरे पाठ और हिफ़्ज़ लक्ष्य",
		personalizePlanTitle: "7-दिवसीय योजना बदलें",
		personalizePlanSub: "दैनिक लक्ष्य और पढ़ने का समय अपडेट करें",
		appearanceGroup: "रूप और भाषा",
		themeLabel: "थीम",
		languageTitle: "भाषा",
		languageSub: "मेनू, किताबें, कहानियां और अनुवाद",
		languageSheetTitle: "भाषा और अनुवाद चुनें",
		scriptFontTitle: "अरबी लिपि और फ़ॉन्ट आकार",
		hapticsTitle: "हैप्टिक्स और एनीमेशन",
		seniorModeTitle: "सरल / सीनियर मोड",
		familyGroup: "परिवार",
		offlineGroup: "ऑफ़लाइन और स्टोरेज",
		notificationsGroup: "सूचनाएं और अज़ान",
		privacyGroup: "गोपनीयता और जानकारी",
		languageChangedToast: "भाषा बदल दी गई:",
		greetingLine: "अस्सलामु अलैकुम,",
		nextPrayerLabel: "अगली नमाज़",
		todaysPrayerTimes: "आज के नमाज़ का समय",
		kidsBtn: "बच्चे",
		todaysQuranBadge: "आज का क़ुरआन",
		shortcutQibla: "क़िबला",
		shortcutTasbih: "तस्बीह",
		shortcutTop600: "टॉप 600",
		shortcutBooks: "किताबें"
	},
	hinglish: {
		settingsTitle: "More & Settings",
		settingsSubtitle: "Personalize · Offline · Family",
		accountGroup: "Account",
		editProfileTitle: "Profile & Shehar Badlein",
		editProfileSub: "Naam, city, namaz time aur settings",
		myProgressTitle: "Meri Learning Progress",
		myProgressSub: "Streaks, lessons aur Hifz milestones",
		personalizePlanTitle: "7-Din Ka Plan Update Karein",
		personalizePlanSub: "Rozana target aur reading focus badlein",
		appearanceGroup: "Theme aur Language",
		themeLabel: "Theme",
		languageTitle: "Language (Zuban)",
		languageSub: "Menus, kitabein, stories aur translations",
		languageSheetTitle: "Language Chunein",
		scriptFontTitle: "Arabic Script aur Font Size",
		hapticsTitle: "Haptics aur Motion",
		seniorModeTitle: "Simple / Senior Mode",
		familyGroup: "Family aur Bachche",
		offlineGroup: "Offline aur Storage",
		notificationsGroup: "Azan aur Notifications",
		privacyGroup: "Privacy aur Jaankari",
		languageChangedToast: "Language change ho gayi:",
		greetingLine: "Assalamu Alaikum,",
		nextPrayerLabel: "Agli Namaz",
		todaysPrayerTimes: "Aaj Ke Namaz Waqt",
		kidsBtn: "Kids",
		todaysQuranBadge: "Aaj Ka Qur'an",
		shortcutQibla: "Qibla",
		shortcutTasbih: "Tasbih",
		shortcutTop600: "Top 600",
		shortcutBooks: "Kitabein"
	},
	ur: {
		settingsTitle: "مزید اور ترتیبات",
		settingsSubtitle: "ذاتی ترتیبات · آف لائن · خاندان",
		accountGroup: "اکاؤنٹ",
		editProfileTitle: "پروفائل اور شہر تبدیل کریں",
		editProfileSub: "نام، شہر، اوقاتِ نماز اور ترجیحات",
		myProgressTitle: "میری تعلیمی پیش رفت",
		myProgressSub: "تسلسل، مکمل اسباق اور حفظ",
		personalizePlanTitle: "7 روزہ پلان تبدیل کریں",
		personalizePlanSub: "روزانہ اہداف اور مطالعہ اپ ڈیٹ کریں",
		appearanceGroup: "ظاہری شکل اور زبان",
		themeLabel: "تھیم",
		languageTitle: "زبان",
		languageSub: "مینو، کتابیں، کہانیاں اور تراجم",
		languageSheetTitle: "زبان اور ترجمہ منتخب کریں",
		scriptFontTitle: "عربی رسم الخط اور فونٹ سائز",
		hapticsTitle: "ہپٹکس اور حرکت",
		seniorModeTitle: "سادہ / سینئر موڈ",
		familyGroup: "خاندان",
		offlineGroup: "آف لائن اور اسٹوریج",
		notificationsGroup: "اطلاعات اور اذان",
		privacyGroup: "رازداری اور تعارف",
		languageChangedToast: "زبان تبدیل ہو گئی:",
		greetingLine: "السلام علیکم،",
		nextPrayerLabel: "اگلی نماز",
		todaysPrayerTimes: "آج کے اوقاتِ نماز",
		kidsBtn: "بچے",
		todaysQuranBadge: "آج کا قرآن",
		shortcutQibla: "قبلہ",
		shortcutTasbih: "تسبیح",
		shortcutTop600: "ٹاپ 600",
		shortcutBooks: "کتب"
	},
	ar: {
		settingsTitle: "المزيد والإعدادات",
		settingsSubtitle: "تخصيص · بدون إنترنت · العائلة",
		accountGroup: "الحساب",
		editProfileTitle: "تعديل الملف والموقع",
		editProfileSub: "الاسم، المدينة، ومواقيت الصلاة",
		myProgressTitle: "تقدمي في التعلم",
		myProgressSub: "السلاسل، الدروس المكتملة والحفظ",
		personalizePlanTitle: "تخصيص خطة 7 أيام",
		personalizePlanSub: "تحديث الأهداف اليومية والتركيز",
		appearanceGroup: "المظهر واللغة",
		themeLabel: "السمة",
		languageTitle: "اللغة",
		languageSub: "القوائم والكتب والقصص والترجمات",
		languageSheetTitle: "اختر اللغة والترجمة",
		scriptFontTitle: "الخط العربي وحجم النص",
		hapticsTitle: "الاهتزاز والحركة",
		seniorModeTitle: "الوضع البسيط / لكبار السن",
		familyGroup: "العائلة",
		offlineGroup: "التنزيلات والتخزين",
		notificationsGroup: "التنبيهات والأذان",
		privacyGroup: "الخصوصية وحول التطبيق",
		languageChangedToast: "تم تغيير اللغة إلى:",
		greetingLine: "السلام عليكم،",
		nextPrayerLabel: "الصلاة القادمة",
		todaysPrayerTimes: "مواقيت صلاة اليوم",
		kidsBtn: "الأطفال",
		todaysQuranBadge: "قرآن اليوم",
		shortcutQibla: "القبلة",
		shortcutTasbih: "التسبيح",
		shortcutTop600: "أهم 600",
		shortcutBooks: "الكتب"
	},
	tr: {
		settingsTitle: "Diğer ve Ayarlar",
		settingsSubtitle: "Kişiselleştir · Çevrimdışı · Aile",
		accountGroup: "Hesap",
		editProfileTitle: "Profil ve Konum",
		editProfileSub: "İsim, şehir ve namaz vakitleri",
		myProgressTitle: "Öğrenme İlerlemem",
		myProgressSub: "Seriler, tamamlanan dersler ve ezber",
		personalizePlanTitle: "7 Günlük Planı Güncelle",
		personalizePlanSub: "Günlük hedefleri ve okumayı düzenle",
		appearanceGroup: "Görünüm ve Dil",
		themeLabel: "Tema",
		languageTitle: "Dil",
		languageSub: "Menüler, kitaplar, hikayeler ve çeviriler",
		languageSheetTitle: "Dil Seçin",
		scriptFontTitle: "Arapça Yazı ve Boyut",
		hapticsTitle: "Titreşim ve Hareket",
		seniorModeTitle: "Sade / Büyük Yazı Modu",
		familyGroup: "Aile",
		offlineGroup: "Çevrimdışı ve Depolama",
		notificationsGroup: "Bildirimler ve Ezan",
		privacyGroup: "Gizlilik ve Hakkında",
		languageChangedToast: "Dil değiştirildi:",
		greetingLine: "Esselamu Aleykum,",
		nextPrayerLabel: "Sonraki Namaz",
		todaysPrayerTimes: "Bugünkü Namaz Vakitleri",
		kidsBtn: "Çocuklar",
		todaysQuranBadge: "Bugünün Kur’anı",
		shortcutQibla: "Kıble",
		shortcutTasbih: "Tesbih",
		shortcutTop600: "İlk 600",
		shortcutBooks: "Kitaplar"
	},
	id: {
		settingsTitle: "Lainnya & Pengaturan",
		settingsSubtitle: "Personalisasi · Offline · Keluarga",
		accountGroup: "Akun",
		editProfileTitle: "Edit Profil & Lokasi",
		editProfileSub: "Nama, kota, jadwal sholat & preferensi",
		myProgressTitle: "Progres Belajar Saya",
		myProgressSub: "Streak, pelajaran selesai & hafalan",
		personalizePlanTitle: "Atur Rencana 7 Hari",
		personalizePlanSub: "Perbarui target harian dan fokus bacaan",
		appearanceGroup: "Tampilan & Bahasa",
		themeLabel: "Tema",
		languageTitle: "Bahasa",
		languageSub: "Menu, buku, kisah & terjemahan",
		languageSheetTitle: "Pilih Bahasa",
		scriptFontTitle: "Mushaf & Ukuran Huruf",
		hapticsTitle: "Getar & Animasi",
		seniorModeTitle: "Mode Sederhana / Lansia",
		familyGroup: "Keluarga",
		offlineGroup: "Offline & Penyimpanan",
		notificationsGroup: "Notifikasi & Adzan",
		privacyGroup: "Privasi & Tentang",
		languageChangedToast: "Bahasa diubah ke:",
		greetingLine: "Assalamu Alaikum,",
		nextPrayerLabel: "Sholat Berikutnya",
		todaysPrayerTimes: "Jadwal Sholat Hari Ini",
		kidsBtn: "Anak",
		todaysQuranBadge: "Al-Qur’an Hari Ini",
		shortcutQibla: "Kiblat",
		shortcutTasbih: "Tasbih",
		shortcutTop600: "Top 600",
		shortcutBooks: "Buku"
	},
	bn: {
		settingsTitle: "আরও এবং সেটিংস",
		settingsSubtitle: "ব্যক্তিগত · অফলাইন · পরিবার",
		accountGroup: "অ্যাকাউন্ট",
		editProfileTitle: "প্রোফাইল ও অবস্থান পরিবর্তন",
		editProfileSub: "নাম, শহর ও নামাজের সময়সূচী",
		myProgressTitle: "আমার শেখার অগ্রগতি",
		myProgressSub: "স্ট্রিক, সম্পন্ন পাঠ ও হিফজ",
		personalizePlanTitle: "৭ দিনের পরিকল্পনা আপডেট",
		personalizePlanSub: "দৈনিক লক্ষ্য ও পড়ার সময় পরিবর্তন",
		appearanceGroup: "থিম ও ভাষা",
		themeLabel: "থিম",
		languageTitle: "ভাষা",
		languageSub: "মেনু, বই, গল্প এবং অনুবাদ",
		languageSheetTitle: "ভাষা নির্বাচন করুন",
		scriptFontTitle: "আরবি লিপি ও ফন্টের আকার",
		hapticsTitle: "হ্যাপটিকস ও অ্যানিমেশন",
		seniorModeTitle: "সহজ / সিনিয়র মোড",
		familyGroup: "পরিবার",
		offlineGroup: "অফলাইন ও স্টোরেজ",
		notificationsGroup: "নোটিফিকেশন ও আজান",
		privacyGroup: "গোপনীয়তা ও তথ্য",
		languageChangedToast: "ভাষা পরিবর্তন হয়েছে:",
		greetingLine: "আসসালামু আলাইকুম,",
		nextPrayerLabel: "পরবর্তী নামাজ",
		todaysPrayerTimes: "আজকের নামাজের সময়",
		kidsBtn: "শিশু",
		todaysQuranBadge: "আজকের কুরআন",
		shortcutQibla: "কিবলা",
		shortcutTasbih: "তাসবীহ",
		shortcutTop600: "টপ ৬০০",
		shortcutBooks: "বই"
	},
	fa: {
		settingsTitle: "بیشتر و تنظیمات",
		settingsSubtitle: "شخصی‌سازی · آفلاین · خانواده",
		accountGroup: "حساب کاربری",
		editProfileTitle: "ویرایش پروفایل و شهر",
		editProfileSub: "نام، شهر و اوقات شرعی",
		myProgressTitle: "پیشرفت یادگیری من",
		myProgressSub: "روند روزانه، درس‌ها و حفظ",
		personalizePlanTitle: "تنظیم برنامه ۷ روزه",
		personalizePlanSub: "به‌روزرسانی اهداف روزانه",
		appearanceGroup: "ظاهر و زبان",
		themeLabel: "پوسته",
		languageTitle: "زبان",
		languageSub: "منوها، کتاب‌ها، داستان‌ها و ترجمه‌ها",
		languageSheetTitle: "انتخاب زبان",
		scriptFontTitle: "خط عربی و اندازه متن",
		hapticsTitle: "لرزش و انیمیشن",
		seniorModeTitle: "حالت ساده / سالمندان",
		familyGroup: "خانواده",
		offlineGroup: "آفلاین و حافظه",
		notificationsGroup: "اعلان‌ها و اذان",
		privacyGroup: "حریم خصوصی و درباره ما",
		languageChangedToast: "زبان تغییر یافت به:",
		greetingLine: "السلام علیکم،",
		nextPrayerLabel: "نماز بعدی",
		todaysPrayerTimes: "اوقات شرعی امروز",
		kidsBtn: "کودکان",
		todaysQuranBadge: "قرآن امروز",
		shortcutQibla: "قبله",
		shortcutTasbih: "تسبیح",
		shortcutTop600: "۶۰۰ واژه",
		shortcutBooks: "کتاب‌ها"
	},
	fr: {
		settingsTitle: "Plus & Paramètres",
		settingsSubtitle: "Personnaliser · Hors ligne · Famille",
		accountGroup: "Compte",
		editProfileTitle: "Profil & Ville",
		editProfileSub: "Nom, ville et horaires de prière",
		myProgressTitle: "Ma progression",
		myProgressSub: "Séries, leçons terminées & Hifz",
		personalizePlanTitle: "Plan sur 7 jours",
		personalizePlanSub: "Modifier vos objectifs quotidiens",
		appearanceGroup: "Apparence & Langue",
		themeLabel: "Thème",
		languageTitle: "Langue",
		languageSub: "Menus, livres, histoires & traductions",
		languageSheetTitle: "Choisir la langue",
		scriptFontTitle: "Calligraphie & Taille",
		hapticsTitle: "Vibrations & Animations",
		seniorModeTitle: "Mode Simple / Senior",
		familyGroup: "Famille",
		offlineGroup: "Hors ligne & Stockage",
		notificationsGroup: "Notifications & Adhan",
		privacyGroup: "Confidentialité & À propos",
		languageChangedToast: "Langue changée en :",
		greetingLine: "Assalamu Alaikum,",
		nextPrayerLabel: "Prochaine Prière",
		todaysPrayerTimes: "Horaires du jour",
		kidsBtn: "Enfants",
		todaysQuranBadge: "Coran du jour",
		shortcutQibla: "Qibla",
		shortcutTasbih: "Tasbih",
		shortcutTop600: "Top 600",
		shortcutBooks: "Livres"
	},
	es: {
		settingsTitle: "Más y Ajustes",
		settingsSubtitle: "Personalizar · Sin conexión · Familia",
		accountGroup: "Cuenta",
		editProfileTitle: "Editar perfil y ciudad",
		editProfileSub: "Nombre, ciudad y horarios de oración",
		myProgressTitle: "Mi progreso",
		myProgressSub: "Rachas, lecciones y Hifz",
		personalizePlanTitle: "Plan de 7 días",
		personalizePlanSub: "Actualizar metas diarias de lectura",
		appearanceGroup: "Apariencia e Idioma",
		themeLabel: "Tema",
		languageTitle: "Idioma",
		languageSub: "Menús, libros, historias y traducciones",
		languageSheetTitle: "Elegir idioma",
		scriptFontTitle: "Escritura árabe y tamaño",
		hapticsTitle: "Háptica y movimiento",
		seniorModeTitle: "Modo Simple / Mayor",
		familyGroup: "Familia",
		offlineGroup: "Sin conexión y datos",
		notificationsGroup: "Notificaciones y Adhan",
		privacyGroup: "Privacidad y Acerca de",
		languageChangedToast: "Idioma cambiado a:",
		greetingLine: "Assalamu Alaikum,",
		nextPrayerLabel: "Próxima Oración",
		todaysPrayerTimes: "Horarios de hoy",
		kidsBtn: "Niños",
		todaysQuranBadge: "Corán de hoy",
		shortcutQibla: "Qibla",
		shortcutTasbih: "Tasbih",
		shortcutTop600: "Top 600",
		shortcutBooks: "Libros"
	}
};
function getAppShellLocaleLabels(code) {
	return APP_SHELL_LOCALE_LABELS[code] || APP_SHELL_LOCALE_LABELS.en;
}
/**
* Built-in instant offline Chapter 1 translations for the 3 featured books
* in Urdu, Hindi, Hinglish, and Arabic so users experience zero-wait multilingual reading.
*/
var BUILT_IN_BOOK_CHAPTERS = {
	"sword-of-allah-khalid:ch-1": {
		ur: {
			bookTitle: "سیف اللہ: حضرت خالد بن ولید رضی اللہ عنہ",
			title: "مکہ کے ابتدائی ایام اور قبولِ اسلام کا موڑ",
			quoteRef: "ولید بن ولید کا حضرت خالد کے نام خط · 8 ہجری (سیرت ابن ہشام)",
			paragraphs: [
				"مکہ کے معزز قبیلے بنو مخزوم میں پیدا ہونے والے خالد بن ولید بچپن ہی سے گھڑ سواری، شمشیر زنی اور صحرائی قیادت کے ماہر تھے۔ اسلام قبول کرنے سے پہلے ان کی عسکری بصیرت نے غزوہ احد کا رخ پلٹ دیا تھا، مگر ان کا سچا دل اندر ہی اندر یہ سوچ رہا تھا کہ حق کا یہ پیغام ہر رکاوٹ کے باوجود کیوں پھیلتا جا رہا ہے۔",
				"صلح حدیبیہ کے بعد جب ان کے بھائی ولید کا خط ملا جس میں نبی کریم ﷺ کا ان کے بارے میں دریافت کرنا درج تھا، تو خالد 8 ہجری میں مدینہ منورہ کی جانب روانہ ہو گئے۔ راستے میں ان کی ملاقات عمرو بن العاص اور عثمان بن طلحہ رضی اللہ عنہما سے ہوئی جو اسی مبارک مقصد کے لیے جا رہے تھے۔",
				"جب خالد نے رسول اللہ ﷺ کے دستِ مبارک پر بیعت کی اور اپنے ماضی کی مخالفت کے بارے میں پوچھا تو آپ ﷺ نے شفقت سے فرمایا: \"اسلام اپنے سے پہلے کے تمام گناہوں کو مٹا دیتا ہے۔\" اس دن کے بعد خالد کی ساری شجاعت صرف اللہ کی راہ کے لیے وقف ہو گئی۔"
			],
			keyTakeaway: "کبھی کسی کے بارے میں ناامید نہ ہوں — جب سچائی اخلاص کے ساتھ دل میں اترتی ہے تو سب سے سخت دل بھی اللہ کا سب سے بڑا محافظ بن جاتا ہے۔"
		},
		hi: {
			bookTitle: "अल्लाह की तलवार: हज़रत ख़ालिद बिन वलीद (रज़ि.)",
			title: "मक्का के शुरुआती वर्ष और इस्लाम स्वीकार करने का मोड़",
			quoteRef: "वलीद बिन वलीद का ख़ालिद के नाम पत्र · 8 हिजरी (सीरत इब्न हिशाम)",
			paragraphs: [
				"मक्का के प्रतिष्ठित बनू मख़ज़ूम क़बीले में जन्मे ख़ालिद बिन वलीद बचपन से ही घुड़सवारी, तलवारबाज़ी और नेतृत्व में निपुण थे। इस्लाम स्वीकार करने से पहले उनकी युद्ध-बुद्धि ने उहुद के मैदान में बड़ा असर डाला था, लेकिन उनका ईमानदार दिल भीतर ही भीतर सोच रहा था कि सत्य का यह संदेश हर बाधा के बावजूद क्यों बढ़ता जा रहा है।",
				"हुदैबिया की संधि के बाद जब उन्हें अपने भाई वलीद का पत्र मिला कि पैग़ंबर ﷺ ने उनके बारे में पूछा है, तो वे 8 हिजरी में मदीना की ओर निकल पड़े। रास्ते में उनकी भेंट अम्र बिन अल-आस और उस्मान बिन तल्हा (रज़ि.) से हुई जो उसी नेक इरादे से जा रहे थे।",
				"जब ख़ालिद ने अल्लाह के रसूल ﷺ के हाथ पर इस्लाम क़बूल किया और अपने पिछले विरोध के बारे में पूछा, तो नबी ﷺ ने स्नेह से फ़रमाया: \"इस्लाम अपने से पहले की हर बात को मिटा देता है।\" उस दिन के बाद ख़ालिद का पूरा साहस केवल अल्लाह के मार्ग के लिए समर्पित हो गया।"
			],
			keyTakeaway: "कभी किसी के बारे में निराश न हों — जब सत्य सच्चे दिल में उतरता है, तो सबसे कठोर हृदय भी अल्लाह का सबसे निष्ठावान सेवक बन जाता है।"
		},
		hinglish: {
			bookTitle: "Sword of Allah: Khalid Bin Al-Waleed (RA)",
			title: "Makkah ke Shuruati Din aur Qubool-e-Islam",
			quoteRef: "Walid bin Walid ka Khalid ke naam khat · 8 Hijri (Sirah Ibn Hisham)",
			paragraphs: [
				"Makkah ke mashhoor qabeele Banu Makhzum mein paida hone wale Khalid bin Waleed bachpan se hi ghud-sawari, talwar-baazi aur jangi qayadat ke maahir the. Islam qubool karne se pehle unki tez jangi soch ne Uhud ka rukh mod diya tha, lekin andar hi andar unka sachcha dil soch raha tha ki haq ka yeh paigham har rukawat ke bawajood kyun badhta ja raha hai.",
				"Sulh-e-Hudaybiyyah ke baad jab unke bhai Walid ka khat mila jisme Nabi ﷺ ka unke baare mein poochna likha tha, toh Khalid 8 Hijri mein Madinah ki taraf chal pade. Raaste mein unki mulaqat Amr ibn al-As aur Uthman ibn Talhah (RA) se hui jo isi maqsad se ja rahe the.",
				"Jab Khalid ne Rasoolullah ﷺ ke haath par Islam qubool kiya aur apni purani mukhalifat ke baare mein poocha, toh Nabi ﷺ ne narmi se farmaya: \"Islam apne se pehle ki har cheez mita deta hai.\" Us din ke baad Khalid ki poori bahaduri sirf Allah ki raah ke liye ho gayi."
			],
			keyTakeaway: "Kabhi kisi se na-umeed na hon — jab sachai khuloos ke saath dil mein utarti hai, toh sabse sakht dil bhi Allah ka sabse bada sipahi ban jata hai."
		},
		ar: {
			bookTitle: "سيف الله المسلول: خالد بن الوليد رضي الله عنه",
			title: "النشأة في مكة ونقطة التحول إلى الإسلام",
			quoteRef: "رسالة الوليد بن الوليد إلى خالد · السنة 8 هـ (سيرة ابن هشام)",
			paragraphs: [
				"وُلد خالد بن الوليد في بني مخزوم بمكة ونشأ متقناً للفروسية والقتال والقيادة. ورغم أنه قاد فرسان قريش يوم أحد قبل إسلامه، إلا أن قلبه الصادق ظل يتأمل سر انتشار رسالة الحق رغم كل العوائق.",
				"وبعد صلح الحديبية، وصلته رسالة مؤثرة من أخيه الوليد يخبره فيها بسؤال النبي ﷺ عنه، فانطلق نحو المدينة في السنة الثامنة للهجرة، والتقى في طريقه بعمرو بن العاص وعثمان بن طلحة رضي الله عنهما وهما يقصدان الهدف نفسه.",
				"وحين وضع يده في يد رسول الله ﷺ وسأله عما مضى من عداوته، طمأنه النبي ﷺ بقوله: «إن الإسلام يَجُبُّ ما كان قبله». ومنذ تلك اللحظة صارت شجاعة خالد كلها خالصةً في سبيل الله."
			],
			keyTakeaway: "لا تيأس من هداية أحد أبداً؛ فقد يصبح أشد الناس خصومةً أعظمَ خادم للحق حين يلامس الإخلاص قلبه."
		}
	},
	"tareekh-se-sabaq-israr:ch-1": {
		ur: {
			bookTitle: "تاریخ سے سبق",
			title: "قرآن میں تاریخ کی اہمیت اور قوموں کے عروج و زوال کا قانون",
			quoteRef: "سورۃ آل عمران 3:137 · قرآنی فلسفہ تاریخ",
			paragraphs: [
				"ڈاکٹر اسرار احمد اس کتاب کا آغاز ایک بنیادی قرآنی اصول سے کرتے ہیں: انسانی تاریخ محض اتفاقات کا مجموعہ نہیں۔ اللہ تعالیٰ قوموں کے عروج و زوال کو اٹل اخلاقی اور روحانی قوانین کے تحت چلاتا ہے جنہیں قرآن \"سنۃ اللہ\" کہتا ہے۔",
				"قرآن بار بار اہلِ ایمان کو دعوت دیتا ہے کہ زمین میں چلو پھرو، پچھلی اقوام کے حالات کا مطالعہ کرو اور گہرا تفکر کرو کہ وحی سے سرفراز قومیں کس طرح قیادت کے منصب پر فائز ہوئیں — اور جب غرور، ناانصافی اور غفلت پیدا ہوئی تو زوال کیسے آیا۔",
				"تاریخ کو صرف اسلاف پر فخر کرنے کے لیے پڑھنا حقیقت سے فرار ہے؛ تاریخ کو اپنی کمزوریوں کی تشخیص اور اصلاح کے لیے پڑھنا عبادت اور حکمت ہے۔"
			],
			keyTakeaway: "اسلامی تاریخ کو صرف ماضی کے فخر کے لیے نہیں بلکہ آج اپنے کردار اور معاشرے کی اصلاح کے آئینے کے طور پر پڑھیں۔"
		},
		hi: {
			bookTitle: "तारीख़ से सबक़ (इतिहास से सीख)",
			title: "क़ुरआन में इतिहास का महत्व और राष्ट्रों के उत्थान-पतन का नियम",
			quoteRef: "सूरह आल-इमरान 3:137 · क़ुरआनी इतिहास दर्शन",
			paragraphs: [
				"डॉ. इसरार अहमद इस पुस्तक की शुरुआत एक बुनियादी क़ुरआनी सिद्धांत से करते हैं: इतिहास कभी संयोगों की श्रृंखला नहीं होता। अल्लाह सभ्यताओं के उत्थान और पतन को निश्चित नैतिक और आध्यात्मिक नियमों (सुन्नतुल्लाह) के तहत चलाता है।",
				"क़ुरआन बार-बार ईमान वालों को आमंत्रित करता है कि धरती में घूमो, पिछली क़ौमों का अध्ययन करो और गहरा चिंतन (तफ़क्कुर) करो कि सच्चाई पर चलने वाले समुदाय कैसे ऊंचाई पर पहुंचे और घमंड व अन्याय आने पर क्यों कमजोर हुए।",
				"इतिहास को केवल पूर्वजों पर गर्व करने के लिए पढ़ना पलायन है; इतिहास को अपनी कमियां सुधारने के लिए पढ़ना सच्ची बुद्धिमत्ता है।"
			],
			keyTakeaway: "इस्लामी इतिहास को केवल पुरानी यादों के लिए नहीं, बल्कि आज अपने चरित्र और समाज को बेहतर बनाने के आईने की तरह पढ़ें।"
		},
		hinglish: {
			bookTitle: "Tareekh Se Sabaq",
			title: "Quran mein Tareekh ki Ahmiyat aur Qaumon ke Urooj-o-Zawal ka Qanoon",
			quoteRef: "Surah Ali Imran 3:137 · Quranic Philosophy of History",
			paragraphs: [
				"Tareekh Se Sabaq mein Dr. Israr Ahmed ek buniyadi Quranic usool se shuruat karte hain: tareekh kabhi ittefaqat ka khel nahi hoti. Allah qaumon ke urooj aur zawal ko pukhta akhlaqi aur roohani qanoon (Sunnatullah) ke tehat chalata hai.",
				"Quran baar-baar iman walon ko dawat deta hai ki zameen mein chalo-phiro, pichli qaumon ko padho aur gahra tafakkur karo ki kaise sachai aur insaf par chalne wali qaumein aage badhin — aur ghaflat aur na-insafi aane par kaise peeche reh gayin.",
				"Tareekh sirf apne buzurgon par fakhr karne ke liye padhna kaafi nahi; tareekh apni kamiyon ko samajhne aur aaj khud ko sudharne ke liye padhna asli hikmat hai."
			],
			keyTakeaway: "Islamic tareekh sirf maazi ki kahani samajh kar nahi, balki aaj apne kirdar aur qaum ki islah ke aaine ki tarah padhein."
		},
		ar: {
			bookTitle: "دروس من التاريخ الإسلامي",
			title: "سنن الله في الأمم ومكانة التاريخ في القرآن",
			quoteRef: "سورة آل عمران 3:137 · فلسفة التاريخ في القرآن",
			paragraphs: [
				"يفتتح الدكتور إسرار أحمد كتابه بقاعدة قرآنية راسخة: التاريخ ليس سلسلة مصادفات عشوائية، بل يخضع لسنن إلهية أخلاقية وروحية ثابتة تحكم صعود الحضارات وسقوطها.",
				"يدعو القرآن المؤمنين مراراً إلى السير في الأرض والتفكر العميق في أسباب نهضة الأمم السابقة، وكيف يبدأ التراجع حين يتسلل الغرور والظلم والغفلة إلى القلوب.",
				"قراءة التاريخ لمجرد التغني بالماضي هروب من الواقع، أما قراءته لتشخيص العلل وإصلاح الحاضر فهي حكمة وعبادة."
			],
			keyTakeaway: "اقرأ التاريخ الإسلامي كمرآةٍ لإصلاح نفسك ومجتمعك اليوم، لا لمجرد التفاخر بالماضي."
		}
	},
	"seerat-e-umar-sallabi:ch-1": {
		ur: {
			bookTitle: "سیرتِ عمر بن خطاب رضی اللہ عنہ",
			title: "شدید مخالفت سے الفاروق بننے کا ایمان افروز سفر",
			quoteRef: "جامع ترمذی 3681 (صحیح) · نبی کریم ﷺ کی دعا",
			paragraphs: [
				"رسول اللہ ﷺ نے ہاتھ اٹھا کر دعا فرمائی: \"اے اللہ! ان دونوں میں سے جو شخص تجھے زیادہ محبوب ہو اس کے ذریعے اسلام کو عزت عطا فرما: ابو جہل یا عمر بن خطاب۔\" اور اللہ کے نزدیک زیادہ محبوب حضرت عمر رضی اللہ عنہ تھے۔",
				"ڈاکٹر علی الصلابی وہ ایمان افروز منظر بیان کرتے ہیں جب عمر غصے میں نکلے، مگر اپنی بہن فاطمہ کے گھر سورۃ طٰہٰ کی ابتدائی آیات سن کر ٹھہر گئے: \"بے شک میں ہی اللہ ہوں، میرے سوا کوئی معبود نہیں، پس میری عبادت کرو اور میری یاد کے لیے نماز قائم کرو۔\" کلامِ الٰہی کی عظمت نے ان کا دل فوراً موم کر دیا۔",
				"کچھ ہی لمحوں بعد عمر سیدھے دارِ ارقم پہنچے اور کلمہ شہادت پڑھ لیا۔ حضرت عبداللہ بن مسعود رضی اللہ عنہ فرماتے ہیں: \"جس دن عمر ایمان لائے، اسی دن سے ہم عزت اور قوت والے ہو گئے۔\" اس دن مسلمانوں نے کعبہ میں کھل کر نماز ادا کی اور عمر کو \"الفاروق\" کا لقب ملا۔"
			],
			keyTakeaway: "اخلاص سے کی گئی دعا اور قرآن کی ایک آیت کی طاقت کو کبھی کم نہ سمجھیں — یہ انسان کا پورا دل بدل سکتی ہے۔"
		},
		hi: {
			bookTitle: "सीरत-ए-उमर इब्न अल-ख़त्ताब (रज़ि.)",
			title: "कट्टर विरोध से \"अल-फ़ारूक़\" बनने की यात्रा",
			quoteRef: "जामे तिरमिज़ी 3681 (सहीह) · नबी ﷺ की दुआ",
			paragraphs: [
				"अल्लाह के रसूल ﷺ ने हाथ उठाकर दुआ की: \"ऐ अल्लाह! इन दोनों में से जो तुझे अधिक प्रिय हो, उसके द्वारा इस्लाम को शक्ति दे: अबू जहल या उमर बिन ख़त्ताब।\" और अल्लाह को सबसे अधिक प्रिय हज़रत उमर (रज़ि.) थे।",
				"डॉ. अली अस-सल्लाबी उस अद्भुत दिन का वर्णन करते हैं जब उमर क्रोध में निकले थे, लेकिन अपनी बहन फ़ातिमा के घर सूरह ताहा की शुरुआती आयतें सुनकर ठहर गए। क़ुरआन के शब्दों की महिमा ने उसी पल उनका दिल पिघला दिया।",
				"कुछ ही पलों बाद उमर सीधे दारुल-अरक़म पहुंचे और शहादत पढ़कर इस्लाम स्वीकार किया। अब्दुल्लाह बिन मसऊद (रज़ि.) कहते हैं: \"जिस दिन उमर ने इस्लाम क़बूल किया, उसी दिन से हम सम्मान और शक्ति के साथ खड़े हुए।\" उसी दिन उन्हें \"अल-फ़ारूक़\" (सत्य और असत्य में अंतर करने वाला) की उपाधि मिली।"
			],
			keyTakeaway: "सच्ची दुआ और क़ुरआन की एक आयत की शक्ति को कभी कम न समझें — वह किसी भी इंसान का हृदय पूरी तरह बदल सकती है।"
		},
		hinglish: {
			bookTitle: "Seerat-e-Umar Ibn Al-Khattab (RA)",
			title: "Sakht Mukhalifat se Al-Faruq Banne ka Safar",
			quoteRef: "Jami at-Tirmidhi 3681 (Sahih) · Nabi ﷺ ki Dua",
			paragraphs: [
				"Rasoolullah ﷺ ne haath utha kar dua farmayi: \"Ae Allah! In dono mein se jo tujhe zyada pasand ho uske zariye Islam ko izzat aur quwwat de: Abu Jahl ya Umar ibn al-Khattab.\" Aur Allah ko zyada pasand Hazrat Umar (RA) the.",
				"Dr. Ali As-Sallabi us iman-afroz din ka zikr karte hain jab Umar gusse mein nikle the, lekin apni behan Fatimah ke ghar Surah Taha ki shuruati ayatein sun kar ruk gaye. Allah ke kalam ki azmat ne wahin unka dil pighla diya.",
				"Thodi hi der mein Umar seedhe Dar-ul-Arqam pahunche aur Shahadah padh kar Islam qubool kiya. Abdullah ibn Masud (RA) farmate hain: \"Jis din Umar ne Islam qubool kiya, usi din se hum izzat aur taqat wale ho gaye.\" Us din musalmanon ne Kaabah mein khul kar namaz padhi aur Umar ko Al-Faruq ka laqab mila."
			],
			keyTakeaway: "Sacchi Dua aur Quran ki ek ayat ki taqat ko kabhi kam mat samjho — yeh kisi bhi insaan ka dil poori tarah badal sakti hai."
		},
		ar: {
			bookTitle: "سيرة أمير المؤمنين عمر بن الخطاب رضي الله عنه",
			title: "من الشدة في الجاهلية إلى إسلام الفاروق",
			quoteRef: "جامع الترمذي 3681 (صحيح) · دعاء النبي ﷺ",
			paragraphs: [
				"رفع رسول الله ﷺ يديه ودعا قائلاً: «اللهم أعز الإسلام بأحب هذين الرجلين إليك: بأبي جهل أو بعمر بن الخطاب»، فكان أحبهما إلى الله عمر رضي الله عنه.",
				"يروي الدكتور علي الصلابي المشهد المهيب حين خرج عمر غاضباً، فسمع أوائل سورة طه تُتلى في بيت أخته فاطمة، فاهتز قلبه لجلال كلام الله ورقّ للإيمان من فوره.",
				"وما هي إلا لحظات حتى توجه إلى دار الأرقم وأعلن الشهادة، فقال عبد الله بن مسعود رضي الله عنه: «ما زلنا أعزة منذ أسلم عمر»، وصلّى المسلمون عند الكعبة جهرةً ولُقّب بالفاروق."
			],
			keyTakeaway: "لا تستهن أبداً بأثر الدعاء الصادق وآية واحدة من القرآن في تغيير القلوب وهدايتها."
		}
	}
};
function getCachedBookChapter(bookId, chapterId, language) {
	if (language === "en") return null;
	const cache = loadTranslationCache();
	const key = `${bookId}:${chapterId}:${language}`;
	if (cache.chapters[key]) return cache.chapters[key];
	const builtIn = BUILT_IN_BOOK_CHAPTERS[`${bookId}:${chapterId}`]?.[language];
	if (builtIn) return {
		...builtIn,
		cachedAtIso: "2026-01-01T00:00:00.000Z",
		fromBuiltIn: true
	};
	return null;
}
function saveCachedBookOverview(bookId, language, overview) {
	const cache = loadTranslationCache();
	cache.overviews[`${bookId}:${language}`] = overview;
	persistTranslationCache(cache);
}
function saveCachedBookChapter(bookId, chapterId, language, chapter) {
	const cache = loadTranslationCache();
	cache.chapters[`${bookId}:${chapterId}:${language}`] = chapter;
	persistTranslationCache(cache);
}
/**
* Translates a book overview into any of the 11 app languages via the server-side Gemini endpoint
* and persists the result locally for offline reading.
*/
async function translateBookOverview(book, targetLanguage) {
	if (targetLanguage === "en") return {
		ok: true,
		data: {
			title: book.title,
			summary: book.summary,
			sourceLabel: book.sourceLabel,
			chapterTitles: book.chapters.map((c) => c.title),
			cachedAtIso: (/* @__PURE__ */ new Date()).toISOString()
		}
	};
	const cached = getCachedBookOverview(book.id, targetLanguage);
	if (cached) return {
		ok: true,
		data: cached
	};
	try {
		const res = await fetch("/api/ai/translate-book-content", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				mode: "book_overview",
				bookId: book.id,
				targetLanguage,
				title: book.title,
				summary: book.summary,
				sourceLabel: book.sourceLabel,
				chapterTitles: book.chapters.map((c) => c.title)
			})
		});
		const payload = await res.json();
		if (!res.ok || !payload.ok || !payload.overview) return {
			ok: false,
			error: payload.error || "Could not translate book overview right now."
		};
		const entry = {
			title: payload.overview.title || book.title,
			summary: payload.overview.summary || book.summary,
			sourceLabel: payload.overview.sourceLabel || book.sourceLabel,
			chapterTitles: Array.isArray(payload.overview.chapterTitles) && payload.overview.chapterTitles.length === book.chapters.length ? payload.overview.chapterTitles : book.chapters.map((c) => c.title),
			cachedAtIso: (/* @__PURE__ */ new Date()).toISOString()
		};
		saveCachedBookOverview(book.id, targetLanguage, entry);
		return {
			ok: true,
			data: entry
		};
	} catch (err) {
		return {
			ok: false,
			error: err instanceof Error ? err.message : "Network error while translating book."
		};
	}
}
/**
* Translates an entire book chapter into any of the 11 app languages via the server-side Gemini endpoint
* (preserving the sacred Arabic epigraph untouched) and saves it to offline cache.
*/
async function translateBookChapter(book, chapter, targetLanguage) {
	if (targetLanguage === "en") return {
		ok: true,
		data: {
			bookTitle: book.title,
			title: chapter.title,
			quoteRef: chapter.quoteRef,
			paragraphs: chapter.paragraphs,
			keyTakeaway: chapter.keyTakeaway,
			cachedAtIso: (/* @__PURE__ */ new Date()).toISOString()
		}
	};
	const cached = getCachedBookChapter(book.id, chapter.id, targetLanguage);
	if (cached) return {
		ok: true,
		data: cached
	};
	try {
		const res = await fetch("/api/ai/translate-book-content", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				mode: "chapter",
				bookId: book.id,
				chapterId: chapter.id,
				targetLanguage,
				bookTitle: book.title,
				chapterTitle: chapter.title,
				quoteRef: chapter.quoteRef,
				paragraphs: chapter.paragraphs,
				keyTakeaway: chapter.keyTakeaway
			})
		});
		const payload = await res.json();
		if (!res.ok || !payload.ok || !payload.chapter) return {
			ok: false,
			error: payload.error || "Could not translate this chapter right now."
		};
		const entry = {
			bookTitle: payload.chapter.bookTitle || book.title,
			title: payload.chapter.title || chapter.title,
			quoteRef: payload.chapter.quoteRef || chapter.quoteRef,
			paragraphs: Array.isArray(payload.chapter.paragraphs) && payload.chapter.paragraphs.length > 0 ? payload.chapter.paragraphs : chapter.paragraphs,
			keyTakeaway: payload.chapter.keyTakeaway || chapter.keyTakeaway,
			cachedAtIso: (/* @__PURE__ */ new Date()).toISOString()
		};
		saveCachedBookChapter(book.id, chapter.id, targetLanguage, entry);
		return {
			ok: true,
			data: entry
		};
	} catch (err) {
		return {
			ok: false,
			error: err instanceof Error ? err.message : "Network error while translating chapter."
		};
	}
}
// src/components/feedback/AdultMicroInteractions.tsx
/**
* Calm tactile Salah completion button with subtle spring checkmark bloom & optional haptic.
*/
var SalahStatusButton = ({ active, label, activeClassName, inactiveClassName = "bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-emerald-700/30", onClick, ariaLabel }) => {
	const prefersReducedMotion = useReducedMotion();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.button, {
		type: "button",
		"aria-label": ariaLabel || label,
		"aria-pressed": active,
		whileTap: prefersReducedMotion ? void 0 : { scale: .94 },
		transition: { duration: .12 },
		onClick: () => {
			if (!active) triggerSuccessHaptic();
			else triggerSelectionHaptic();
			onClick();
		},
		className: `min-h-[40px] px-2.5 py-1.5 rounded-xl text-xs font-extrabold border transition flex items-center justify-center gap-1 ${active ? activeClassName : inactiveClassName}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, {
			mode: "wait",
			initial: false,
			children: active && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
				initial: prefersReducedMotion ? { opacity: 1 } : {
					scale: .4,
					opacity: 0
				},
				animate: {
					scale: 1,
					opacity: 1
				},
				exit: prefersReducedMotion ? { opacity: 0 } : {
					scale: .4,
					opacity: 0
				},
				transition: {
					type: "spring",
					stiffness: 460,
					damping: 24
				},
				className: "inline-flex items-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5 stroke-[3]" })
			}, "check")
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label })]
	});
};
/**
* Subtle tactile Tasbih counter ring with expanding emerald/gold ripple & smooth count tick.
*/
var TasbihTapRing = ({ count, target, onTap }) => {
	const prefersReducedMotion = useReducedMotion();
	const [rippleKey, setRippleKey] = (0, import_react.useState)(0);
	const handlePress = () => {
		setRippleKey((k) => k + 1);
		if (target > 0 && (count + 1) % target === 0) triggerSuccessHaptic();
		else triggerLightHaptic();
		onTap();
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative flex items-center justify-center",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: !prefersReducedMotion && rippleKey > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
			initial: {
				scale: .92,
				opacity: .45
			},
			animate: {
				scale: 1.24,
				opacity: 0
			},
			exit: { opacity: 0 },
			transition: {
				duration: .36,
				ease: "easeOut"
			},
			className: "pointer-events-none absolute w-48 h-48 rounded-full border-2 border-amber-400/70",
			"aria-hidden": "true"
		}, rippleKey) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.button, {
			type: "button",
			onClick: handlePress,
			whileTap: prefersReducedMotion ? void 0 : { scale: .96 },
			transition: {
				type: "spring",
				stiffness: 460,
				damping: 28
			},
			"aria-label": `Increment Tasbih counter, current count ${count}`,
			className: "relative w-48 h-48 rounded-full bg-gradient-to-b from-[#14532D] via-[#0F3826] to-[#0A261A] text-white border-[5px] border-amber-400/80 shadow-xl flex flex-col items-center justify-center select-none focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-300/60",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-[11px] font-bold uppercase tracking-widest text-emerald-200/85",
					children: "Tap to Count"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
					initial: prefersReducedMotion ? false : {
						scale: 1.12,
						opacity: .7
					},
					animate: {
						scale: 1,
						opacity: 1
					},
					transition: { duration: .14 },
					className: "text-5xl font-black tabular-nums text-amber-300 mt-1",
					children: count
				}, count),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "text-xs font-bold text-emerald-100/80 mt-1 tabular-nums",
					children: ["Goal ", target]
				})
			]
		})]
	});
};
/**
* Tactile Bookmark button with restrained pop feedback and accessible pressed state.
*/
var BookmarkPopButton = ({ saved, onToggle, label, className = "" }) => {
	const prefersReducedMotion = useReducedMotion();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.button, {
		type: "button",
		"aria-pressed": saved,
		"aria-label": label || (saved ? "Remove bookmark" : "Save bookmark"),
		whileTap: prefersReducedMotion ? void 0 : { scale: .88 },
		onClick: () => {
			triggerSelectionHaptic();
			onToggle();
		},
		className: `min-w-[40px] min-h-[40px] px-2.5 rounded-xl border transition inline-flex items-center justify-center gap-1.5 text-xs font-bold ${saved ? "bg-amber-100 dark:bg-amber-500/20 text-amber-900 dark:text-amber-300 border-amber-300 dark:border-amber-400/40" : "bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:text-[var(--text-primary)]"} ${className}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
			initial: prefersReducedMotion ? false : { scale: .75 },
			animate: { scale: 1 },
			transition: {
				type: "spring",
				stiffness: 500,
				damping: 22
			},
			className: "inline-flex",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bookmark, { className: `w-4 h-4 ${saved ? "fill-amber-500 text-amber-500" : ""}` })
		}, saved ? "saved" : "unsaved"), label && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label })]
	});
};
// src/components/adult/AdultFamilyAndAiCoachSection.tsx
var AdultFamilyAndAiCoachSection = ({ user, activeChild, childrenProfiles = [], onOpenAiVoiceCoach, onSelectMode, onToast }) => {
	const todayKey = (0, import_react.useMemo)(() => getLocalDateKeyForBarakah(), []);
	const todaysChallenge = (0, import_react.useMemo)(() => getTodaysFamilyChallenge(todayKey), [todayKey]);
	const ui = (0, import_react.useMemo)(() => getDeepUiCopy(user.language), [user.language]);
	const [weakAyahs, setWeakAyahs] = (0, import_react.useState)(() => loadWeakAyahRecords());
	const [barakahState, setBarakahState] = (0, import_react.useState)(() => loadFamilyBarakahState());
	const [pendingRewardClaimsCount, setPendingRewardClaimsCount] = (0, import_react.useState)(() => loadAllParentRewards().filter((r) => r.status === "requested").length);
	const [blessingSheetOpen, setBlessingSheetOpen] = (0, import_react.useState)(false);
	const [selectedSender, setSelectedSender] = (0, import_react.useState)("Mom & Dad");
	const [latestBlessing, setLatestBlessing] = (0, import_react.useState)(() => activeChild ? getLatestParentBlessingForChild(activeChild.id) : null);
	(0, import_react.useEffect)(() => {
		const refreshLiveData = () => {
			setWeakAyahs(loadWeakAyahRecords());
			setBarakahState(loadFamilyBarakahState());
			setPendingRewardClaimsCount(loadAllParentRewards().filter((r) => r.status === "requested").length);
			setLatestBlessing(activeChild ? getLatestParentBlessingForChild(activeChild.id) : null);
		};
		window.addEventListener(FAMILY_BARAKAH_UPDATED_EVENT, refreshLiveData);
		window.addEventListener(PARENT_BLESSING_UPDATED_EVENT, refreshLiveData);
		window.addEventListener("ilmizo:recitation-studio-visibility", refreshLiveData);
		window.addEventListener("storage", refreshLiveData);
		return () => {
			window.removeEventListener(FAMILY_BARAKAH_UPDATED_EVENT, refreshLiveData);
			window.removeEventListener(PARENT_BLESSING_UPDATED_EVENT, refreshLiveData);
			window.removeEventListener("ilmizo:recitation-studio-visibility", refreshLiveData);
			window.removeEventListener("storage", refreshLiveData);
		};
	}, [activeChild]);
	const resolveBlessingText = (obj) => {
		if (user.language === "ur") return obj.ur;
		if (user.language === "hi") return obj.hi;
		if (user.language === "hinglish") return obj.hinglish;
		return obj.en;
	};
	const handleSendBlessingPreset = (preset) => {
		if (!activeChild) return;
		const saved = sendParentBlessingToChild({
			childId: activeChild.id,
			senderName: selectedSender,
			presetId: preset.id,
			title: resolveBlessingText(preset.title),
			message: resolveBlessingText(preset.message),
			duaArabic: preset.duaArabic,
			duaMeaning: resolveBlessingText(preset.duaMeaning),
			bonusStars: preset.bonusStars
		});
		setLatestBlessing(saved);
		setBlessingSheetOpen(false);
		triggerSuccessHaptic();
		playGentleCelebrationChime("star");
		onToast?.(`Sent Shabash & Dua Card to ${activeChild.name} (+${preset.bonusStars} ★ waiting in Kids Mode)!`);
	};
	const topWeakAyah = weakAyahs[0];
	const adultDoneToday = isAdultFamilyBarakahDone(barakahState, todayKey);
	const childDoneToday = activeChild ? isChildFamilyBarakahDone(barakahState, activeChild.id, todayKey) : false;
	const familyStreak = computeFamilyBarakahStreak(barakahState.completedTogetherDates, todayKey);
	const totalParentAlerts = (0, import_react.useMemo)(() => {
		return (childrenProfiles.length > 0 ? childrenProfiles : activeChild ? [activeChild] : []).reduce((sum, child) => sum + child.goodDeeds.filter((d) => !d.parentConfirmed).length, 0);
	}, [childrenProfiles, activeChild]) + pendingRewardClaimsCount;
	const childQuestCompletedCount = (0, import_react.useMemo)(() => {
		if (!activeChild) return 0;
		return Object.values(activeChild.questStepsCompleted).filter(Boolean).length;
	}, [activeChild]);
	const handleToggleAdultChallenge = () => {
		const result = toggleAdultFamilyBarakah(todayKey);
		setBarakahState(result.state);
		if (result.newlyCompletedTogether) {
			triggerSuccessHaptic();
			playGentleCelebrationChime("lesson_complete");
			onToast?.("MashaAllah! Both you and your child completed today’s Family Barakah Sunnah!");
		} else if (result.adultDone) {
			triggerSelectionHaptic();
			playGentleCelebrationChime("star");
			onToast?.(activeChild ? `Your part is done! Invite ${activeChild.name} to finish together in Kids Mode.` : "Your part of today’s Family Barakah Sunnah is marked done!");
		} else triggerLightHaptic();
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		"aria-label": "AI Voice Coach and Family Barakah",
		className: "space-y-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-[22px] bg-gradient-to-br from-[#0F3826] via-[#14532D] to-[#114226] text-white border border-[#DFB958]/45 shadow-[0_6px_18px_rgba(12,48,30,0.18)] px-3.5 py-3 flex items-center justify-between gap-2.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2.5 min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-300/25 to-emerald-400/20 border border-amber-300/40 flex items-center justify-center shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, {
							className: "w-4 h-4 text-amber-200",
							"aria-hidden": "true"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] font-extrabold text-amber-200 truncate",
							children: user.language === "en" ? "100% Free · AI Voice Coach" : ui.aiCoachEyebrow
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-xs sm:text-sm font-extrabold text-white leading-tight truncate",
							children: topWeakAyah ? `${topWeakAyah.surahName} (${topWeakAyah.surahNumber}:${topWeakAyah.ayahNumber})` : ui.aiCoachHeading
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => {
						triggerSelectionHaptic();
						onOpenAiVoiceCoach(topWeakAyah?.surahNumber || user.lastRead.surahNumber || 1);
					},
					className: "min-h-[42px] px-3.5 rounded-full bg-gradient-to-b from-[#FCE18A] to-[#EAB308] hover:brightness-105 text-[#0F291E] text-xs font-extrabold inline-flex items-center justify-center gap-1.5 shadow-xs active:scale-95 transition whitespace-nowrap shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: user.language === "en" ? "Start" : ui.aiCoachPracticePrefix })]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-[24px] bg-[var(--bg-surface)] border border-[#E6DAC0] dark:border-emerald-800/70 shadow-[0_6px_16px_rgba(20,55,35,0.06)] dark:shadow-none p-3.5 space-y-2.5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2.5 min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-9 h-9 rounded-xl bg-emerald-100 dark:bg-emerald-900/50 text-[#14532D] dark:text-amber-300 flex items-center justify-center shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeartHandshake, {
									className: "w-4 h-4",
									"aria-hidden": "true"
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] font-extrabold text-[#14532D] dark:text-amber-300 truncate",
									children: user.language === "en" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: "Today's Family Barakah" }) : ui.familyBarakahEyebrow
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-[13px] sm:text-sm font-extrabold text-[var(--text-primary)] leading-tight truncate",
									children: todaysChallenge.title
								})]
							})]
						}), familyStreak > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "shrink-0 inline-flex items-center gap-1 text-xs font-extrabold text-amber-700 dark:text-amber-300 tabular-nums",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, {
								className: "w-3.5 h-3.5 text-amber-500 shrink-0",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [familyStreak, "d"] })]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: handleToggleAdultChallenge,
							"aria-pressed": adultDoneToday,
							className: `min-h-[46px] px-2.5 py-2 rounded-2xl border text-left flex items-center justify-between gap-1.5 transition active:scale-[0.98] ${adultDoneToday ? "bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500/60 text-[#14532D] dark:text-emerald-100" : "bg-[var(--bg-surface-2)] border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[#14532D]/40"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] font-extrabold leading-tight truncate",
									children: adultDoneToday ? ui.parentPartDone : ui.markMyPartDone
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-[var(--text-secondary)] truncate",
									children: adultDoneToday ? ui.parentPartDoneSub : ui.markMyPartDoneSub
								})]
							}), adultDoneToday ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Circle, { className: "w-4 h-4 text-[var(--text-muted)] shrink-0" })]
						}), activeChild && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-h-[46px] px-2.5 py-2 rounded-2xl bg-[var(--bg-surface-2)] border border-[var(--border-subtle)] flex items-center justify-between gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] font-extrabold text-[var(--text-primary)] truncate",
									children: [
										activeChild.name,
										": ",
										childQuestCompletedCount,
										"/5"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] text-[var(--text-secondary)] flex items-center gap-1 tabular-nums truncate",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "w-3 h-3 fill-amber-400 text-amber-500 shrink-0" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-bold text-amber-700 dark:text-amber-300",
											children: activeChild.stars
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											"aria-hidden": "true",
											children: "·"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "truncate",
											children: childDoneToday ? ui.familyGoalDone : ui.waitingOnChild
										})
									]
								})]
							}), childDoneToday ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5 text-amber-500 shrink-0" })]
						})]
					}),
					activeChild && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => {
							triggerSelectionHaptic();
							setBlessingSheetOpen(true);
						},
						className: "w-full min-h-[42px] px-3 py-2 rounded-2xl bg-gradient-to-r from-[#FFFDF5] via-[#FEF5D6] to-[#FBE7A8] dark:from-amber-500/18 dark:to-amber-600/12 border border-[#DFB958]/75 text-[#14281D] dark:text-[#FDE68A] text-xs font-extrabold flex items-center justify-between gap-2 active:scale-[0.98] transition",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1.5 min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "w-3.5 h-3.5 text-rose-500 fill-rose-500/20 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "truncate",
								children: user.language === "ur" ? `${activeChild.name} کو شاباش اور دعا بھیجیں` : user.language === "hi" ? `${activeChild.name} को शाबाश और दुआ भेजें` : user.language === "hinglish" ? `${activeChild.name} Ko Shabash & Dua Bhejein` : `Send Shabash & Dua to ${activeChild.name}`
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1 text-[11px] font-extrabold text-[#14532D] dark:text-amber-200 shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: latestBlessing && !latestBlessing.seenAtIso ? "Sent ✓" : "+5 ★" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "w-3 h-3 shrink-0" })]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								triggerSelectionHaptic();
								onSelectMode("kids");
							},
							className: "min-h-[42px] px-3 rounded-full bg-[#14532D] hover:brightness-110 text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 active:scale-[0.98] transition",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5 text-amber-300 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "truncate",
								children: activeChild ? `${activeChild.name}${ui.childKidsWorldSuffix}` : ui.openKidsWorldBtn
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								triggerSelectionHaptic();
								onSelectMode("parent");
							},
							className: `min-h-[42px] px-3 rounded-full border text-xs font-extrabold inline-flex items-center justify-center gap-1.5 active:scale-[0.98] transition tabular-nums ${totalParentAlerts > 0 ? "bg-amber-50 dark:bg-amber-950/40 border-amber-400/70 text-amber-950 dark:text-amber-200" : "bg-[var(--bg-surface-2)] hover:bg-emerald-50 dark:hover:bg-emerald-950/50 border-[var(--border-subtle)] text-[var(--text-primary)]"}`,
							children: [totalParentAlerts > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gift, { className: "w-3.5 h-3.5 text-amber-600 dark:text-amber-300 shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-3.5 h-3.5 text-[#14532D] dark:text-emerald-300 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "truncate",
								children: totalParentAlerts > 0 ? `${ui.parentHubLabel} (${totalParentAlerts})` : ui.parentHubLabel
							})]
						})]
					})
				]
			}),
			activeChild && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BottomSheet, {
				open: blessingSheetOpen,
				onClose: () => setBlessingSheetOpen(false),
				title: user.language === "ur" ? `${activeChild.name} کے لیے شاباش اور دعا` : user.language === "hi" ? `${activeChild.name} के लिए शाबाश और दुआ` : `Send Shabash & Dua to ${activeChild.name}`,
				subtitle: user.language === "ur" ? "یہ پیغام فوراً کڈز ورلڈ میں نظر آئے گا" : user.language === "hi" ? "यह दुआ कार्ड तुरंत किड्स वर्ल्ड में दिखेगा" : "Appears live as a loving celebration banner in Kids World (+5 Bonus Stars)",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center gap-2 flex-wrap",
						children: [
							"Mom & Dad",
							"Ammi / Mom",
							"Abbu / Dad"
						].map((sender) => {
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									triggerSelectionHaptic();
									setSelectedSender(sender);
								},
								className: `min-h-[40px] px-3.5 rounded-full text-xs font-extrabold border transition ${selectedSender === sender ? "bg-[#14532D] text-[#FDE68A] border-[#DFB958]" : "bg-[var(--bg-elevated)] text-[var(--text-primary)] border-[var(--border-subtle)]"}`,
								children: sender
							}, sender);
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-2.5",
						children: PARENT_BLESSING_PRESETS.map((preset) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => handleSendBlessingPreset(preset),
							className: "w-full rounded-2xl bg-[var(--bg-elevated)] hover:border-[#14532D]/50 border border-[var(--border-subtle)] p-3.5 text-left space-y-1.5 active:scale-[0.98] transition",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-extrabold text-[#14532D] dark:text-[#FDE68A]",
										children: resolveBlessingText(preset.title)
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-[11px] font-extrabold text-amber-700 dark:text-amber-300 tabular-nums shrink-0",
										children: [
											"+",
											preset.bonusStars,
											" ★"
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-[var(--text-secondary)] leading-snug",
									children: resolveBlessingText(preset.message)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									dir: "rtl",
									className: "font-arabic text-base font-bold text-[#0F3826] dark:text-emerald-200 text-right",
									children: preset.duaArabic
								})
							]
						}, preset.id))
					})]
				})
			})
		]
	});
};
// src/services/statusCardShareService.ts
function buildStatusCardShareText(payload) {
	const parts = [];
	parts.push(`✦ ${payload.title}`);
	if (payload.arabic) parts.push("", payload.arabic);
	if (payload.translit) parts.push(payload.translit);
	if (payload.body) parts.push("", payload.body);
	if (payload.stats && payload.stats.length > 0) parts.push("", payload.stats.map((s) => `${s.label}: ${s.value}`).join(" · "));
	if (payload.source) parts.push("", `— ${payload.source}`);
	parts.push("Shared via Ilmizo · Daily Quran, Salah & Kids Tarbiyah");
	return parts.join("\n");
}
function wrapLines(ctx, text, maxWidth, maxLines) {
	const words = text.trim().split(/\s+/).filter(Boolean);
	if (words.length === 0) return [];
	const lines = [];
	let current = words[0];
	for (let i = 1; i < words.length; i++) {
		const candidate = `${current} ${words[i]}`;
		if (ctx.measureText(candidate).width <= maxWidth) current = candidate;
		else {
			lines.push(current);
			current = words[i];
			if (lines.length >= maxLines - 1) {
				const remaining = [current, ...words.slice(i + 1)].join(" ");
				let clipped = remaining;
				while (clipped.length > 4 && ctx.measureText(`${clipped}…`).width > maxWidth) clipped = clipped.slice(0, -1).trimEnd();
				lines.push(clipped === remaining ? clipped : `${clipped}…`);
				return lines;
			}
		}
	}
	lines.push(current);
	return lines;
}
function drawRoundedRect(ctx, x, y, w, h, r) {
	const radius = Math.min(r, w / 2, h / 2);
	ctx.beginPath();
	ctx.moveTo(x + radius, y);
	ctx.arcTo(x + w, y, x + w, y + h, radius);
	ctx.arcTo(x + w, y + h, x, y + h, radius);
	ctx.arcTo(x, y + h, x, y, radius);
	ctx.arcTo(x, y, x + w, y, radius);
	ctx.closePath();
}
function drawEightPointStar(ctx, cx, cy, outerR, innerR) {
	ctx.beginPath();
	for (let i = 0; i < 16; i++) {
		const angle = Math.PI / 8 * i - Math.PI / 2;
		const r = i % 2 === 0 ? outerR : innerR;
		const x = cx + Math.cos(angle) * r;
		const y = cy + Math.sin(angle) * r;
		if (i === 0) ctx.moveTo(x, y);
		else ctx.lineTo(x, y);
	}
	ctx.closePath();
}
async function renderIslamicStatusCardPng(payload) {
	const fileName = `ilmizo-${(payload.fileNameSlug || payload.title || "ilmizo-card").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "").slice(0, 42) || "status-card"}.png`;
	if (typeof document === "undefined") return {
		dataUrl: "",
		blob: null,
		fileName
	};
	const width = 1080;
	const height = 1350;
	const canvas = document.createElement("canvas");
	canvas.width = width;
	canvas.height = height;
	const ctx = canvas.getContext("2d");
	if (!ctx) return {
		dataUrl: "",
		blob: null,
		fileName
	};
	const bgGrad = ctx.createLinearGradient(0, 0, width, height);
	bgGrad.addColorStop(0, "#051F12");
	bgGrad.addColorStop(.48, "#0F4327");
	bgGrad.addColorStop(1, "#072214");
	ctx.fillStyle = bgGrad;
	ctx.fillRect(0, 0, width, height);
	const glowGrad = ctx.createRadialGradient(width / 2, 260, 40, width / 2, 260, 560);
	glowGrad.addColorStop(0, "rgba(245, 185, 53, 0.22)");
	glowGrad.addColorStop(1, "rgba(245, 185, 53, 0)");
	ctx.fillStyle = glowGrad;
	ctx.fillRect(0, 0, width, height);
	ctx.save();
	ctx.strokeStyle = "rgba(223, 185, 88, 0.16)";
	ctx.lineWidth = 2;
	for (const [cx, cy] of [
		[110, 110],
		[970, 110],
		[110, 1240],
		[970, 1240]
	]) {
		drawEightPointStar(ctx, cx, cy, 46, 20);
		ctx.stroke();
	}
	ctx.restore();
	ctx.save();
	drawRoundedRect(ctx, 44, 44, 992, 1262, 44);
	ctx.strokeStyle = "rgba(223, 185, 88, 0.58)";
	ctx.lineWidth = 3;
	ctx.stroke();
	drawRoundedRect(ctx, 62, 62, 956, 1226, 34);
	ctx.strokeStyle = "rgba(223, 185, 88, 0.24)";
	ctx.lineWidth = 1.5;
	ctx.stroke();
	ctx.restore();
	let y = 148;
	ctx.textAlign = "center";
	ctx.textBaseline = "middle";
	const badgeText = payload.badge.toUpperCase();
	ctx.font = "700 26px system-ui, -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif";
	const badgeW = Math.min(880, ctx.measureText(badgeText).width + 68);
	drawRoundedRect(ctx, (width - badgeW) / 2, y - 30, badgeW, 60, 30);
	ctx.fillStyle = "rgba(245, 185, 53, 0.16)";
	ctx.fill();
	ctx.strokeStyle = "rgba(253, 230, 138, 0.58)";
	ctx.lineWidth = 2;
	ctx.stroke();
	ctx.fillStyle = "#FDE68A";
	ctx.fillText(badgeText, width / 2, y + 1);
	y += 96;
	ctx.font = "800 44px system-ui, -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif";
	ctx.fillStyle = "#FFFFFF";
	const titleLines = wrapLines(ctx, payload.title, 880, 2);
	for (const line of titleLines) {
		ctx.fillText(line, width / 2, y);
		y += 56;
	}
	y += 14;
	ctx.beginPath();
	ctx.moveTo(width / 2 - 110, y);
	ctx.lineTo(650, y);
	ctx.strokeStyle = "rgba(245, 185, 53, 0.65)";
	ctx.lineWidth = 3;
	ctx.stroke();
	y += 54;
	const panelX = 96;
	const panelW = 888;
	const panelTop = y;
	drawRoundedRect(ctx, panelX, panelTop, panelW, Math.max(460, 1140 - panelTop), 36);
	ctx.fillStyle = "rgba(255, 255, 255, 0.065)";
	ctx.fill();
	ctx.strokeStyle = "rgba(223, 185, 88, 0.32)";
	ctx.lineWidth = 2;
	ctx.stroke();
	let innerY = panelTop + 78;
	if (payload.arabic) {
		ctx.save();
		ctx.direction = "rtl";
		ctx.font = "700 54px \"Amiri\", \"Scheherazade New\", \"Traditional Arabic\", serif";
		ctx.fillStyle = "#FFFFFF";
		const arabicLines = wrapLines(ctx, payload.arabic, 796, 4);
		for (const line of arabicLines) {
			ctx.fillText(line, width / 2, innerY);
			innerY += 84;
		}
		ctx.restore();
		innerY += 12;
	}
	if (payload.translit) {
		ctx.font = "italic 600 28px system-ui, -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif";
		ctx.fillStyle = "#FDE68A";
		const translitLines = wrapLines(ctx, payload.translit, 792, 3);
		for (const line of translitLines) {
			ctx.fillText(line, width / 2, innerY);
			innerY += 40;
		}
		innerY += 18;
	}
	ctx.font = "600 32px system-ui, -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif";
	ctx.fillStyle = "#ECFDF5";
	const bodyLines = wrapLines(ctx, payload.body, 792, 5);
	for (const line of bodyLines) {
		ctx.fillText(line, width / 2, innerY);
		innerY += 46;
	}
	if (payload.stats && payload.stats.length > 0) {
		const count = Math.min(3, payload.stats.length);
		const gap = 20;
		const boxW = (800 - gap * (count - 1)) / count;
		const boxH = 114;
		const boxY = Math.min(944, innerY + 28);
		const startX = 140;
		for (let i = 0; i < count; i++) {
			const stat = payload.stats[i];
			const bx = startX + i * (boxW + gap);
			drawRoundedRect(ctx, bx, boxY, boxW, boxH, 22);
			ctx.fillStyle = "rgba(6, 35, 20, 0.72)";
			ctx.fill();
			ctx.strokeStyle = "rgba(245, 185, 53, 0.45)";
			ctx.lineWidth = 2;
			ctx.stroke();
			ctx.font = "900 40px system-ui, -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif";
			ctx.fillStyle = "#FDE68A";
			ctx.fillText(stat.value, bx + boxW / 2, boxY + 44);
			ctx.font = "700 22px system-ui, -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif";
			ctx.fillStyle = "#A7F3D0";
			ctx.fillText(stat.label, bx + boxW / 2, boxY + 84);
		}
	}
	if (payload.source) {
		ctx.font = "700 24px system-ui, -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif";
		ctx.fillStyle = "#BBF7D0";
		const sourceLines = wrapLines(ctx, payload.source, 800, 1);
		if (sourceLines[0]) ctx.fillText(sourceLines[0], width / 2, 1096);
	}
	ctx.font = "800 30px system-ui, -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif";
	ctx.fillStyle = "#FDE68A";
	ctx.fillText("✦  ILMIZO  ✦", width / 2, 1216);
	ctx.font = "600 23px system-ui, -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif";
	ctx.fillStyle = "rgba(209, 250, 229, 0.85)";
	ctx.fillText("Daily Quran, Salah Khushu & Kids Tarbiyah", width / 2, 1258);
	return {
		dataUrl: canvas.toDataURL("image/png"),
		blob: await new Promise((resolve) => {
			try {
				canvas.toBlob((b) => resolve(b), "image/png", 1);
			} catch {
				resolve(null);
			}
		}),
		fileName
	};
}
function downloadStatusCardPng(dataUrl, fileName) {
	if (typeof document === "undefined" || !dataUrl) return false;
	try {
		const link = document.createElement("a");
		link.href = dataUrl;
		link.download = fileName;
		document.body.appendChild(link);
		link.click();
		document.body.removeChild(link);
		return true;
	} catch {
		return false;
	}
}
async function shareStatusCardNativeOrDownload(payload, rendered) {
	const shareText = buildStatusCardShareText(payload);
	if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
		if (rendered.blob && typeof File !== "undefined") try {
			const file = new File([rendered.blob], rendered.fileName, { type: "image/png" });
			const nav = navigator;
			if (!nav.canShare || nav.canShare({ files: [file] })) {
				await navigator.share({
					files: [file],
					title: payload.title,
					text: shareText
				});
				return "shared_image";
			}
		} catch (err) {
			if (err?.name === "AbortError") return "shared_image";
		}
		try {
			await navigator.share({
				title: payload.title,
				text: shareText
			});
			return "shared_text";
		} catch (err) {
			if (err?.name === "AbortError") return "shared_text";
		}
	}
	if (downloadStatusCardPng(rendered.dataUrl, rendered.fileName)) return "downloaded";
	if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) await navigator.clipboard.writeText(shareText);
	return "copied";
}
// src/components/shared/StatusCardShareModal.tsx
var StatusCardShareModal = ({ payload, onClose, onToast }) => {
	const [rendered, setRendered] = (0, import_react.useState)(null);
	const [copied, setCopied] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (!payload) {
			setRendered(null);
			return;
		}
		let cancelled = false;
		setCopied(false);
		renderIslamicStatusCardPng(payload).then((res) => {
			if (!cancelled) setRendered(res);
		});
		return () => {
			cancelled = true;
		};
	}, [payload]);
	if (!payload || typeof document === "undefined") return null;
	const handleShare = async () => {
		if (!rendered) return;
		triggerSuccessHaptic();
		const outcome = await shareStatusCardNativeOrDownload(payload, rendered);
		if (outcome === "downloaded") onToast?.("Status card PNG saved! Ready to post on WhatsApp Status or Story.");
		else if (outcome === "copied") onToast?.("Status text copied! Paste on WhatsApp or Instagram.");
		else onToast?.("Status card ready to share!");
	};
	const handleDownload = () => {
		if (!rendered?.dataUrl) return;
		triggerLightHaptic();
		if (downloadStatusCardPng(rendered.dataUrl, rendered.fileName)) onToast?.("Saved high-res Status Card PNG to your device.");
	};
	const handleCopyText = async () => {
		triggerLightHaptic();
		try {
			await navigator.clipboard?.writeText(buildStatusCardShareText(payload));
			setCopied(true);
			onToast?.("Arabic & translation copied for WhatsApp / Instagram.");
			window.setTimeout(() => setCopied(false), 2e3);
		} catch {
			onToast?.("Could not access clipboard on this browser.");
		}
	};
	return (0, import_react_dom.createPortal)(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		role: "dialog",
		"aria-modal": "true",
		"aria-label": "Share Islamic Status Card",
		className: "fixed inset-0 z-[99] w-screen h-dvh max-h-dvh bg-black/75 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-sm rounded-[28px] bg-[var(--bg-surface)] border border-[#DFB958]/60 p-4 shadow-2xl space-y-3.5 my-auto",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "inline-flex items-center gap-1.5 text-xs font-extrabold text-[#14532D] dark:text-[#FDE68A]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4 text-amber-500 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "WhatsApp & Story Status Card" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						"aria-label": "Close Status Card Preview",
						className: "w-10 h-10 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-primary)]",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "rounded-2xl overflow-hidden border border-[#DFB958]/40 bg-[#062314] aspect-[4/5] w-full flex items-center justify-center",
					children: rendered?.dataUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: rendered.dataUrl,
						alt: `${payload.title} Islamic Status Card Preview`,
						className: "w-full h-full object-contain"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-bold text-[#FDE68A]",
						children: "Preparing Status Card…"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					disabled: !rendered,
					onClick: () => void handleShare(),
					className: "w-full min-h-[48px] px-4 rounded-2xl bg-gradient-to-b from-[#FDE073] via-[#F5B935] to-[#E5A31E] text-[#112A1E] text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition disabled:opacity-60",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Share to WhatsApp / Story" })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-2 gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						disabled: !rendered?.dataUrl,
						onClick: handleDownload,
						className: "min-h-[44px] px-3 rounded-2xl bg-[#14532D] text-[#FDE68A] text-xs font-extrabold inline-flex items-center justify-center gap-1.5 active:scale-95 transition disabled:opacity-60",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Save PNG" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => void handleCopyText(),
						className: "min-h-[44px] px-3 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--text-primary)] text-xs font-extrabold inline-flex items-center justify-center gap-1.5 active:scale-95 transition",
						children: [copied ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4 text-emerald-600" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: copied ? "Copied ✓" : "Copy Text" })]
					})]
				})
			]
		})
	}), document.body);
};
// src/components/adult/SalahKhushuExplorerCard.tsx
var SalahKhushuExplorerCard = ({ language, reciterName, initialSectionId = null, onMasteryChange, onToast }) => {
	const [selectedSectionId, setSelectedSectionId] = (0, import_react.useState)(initialSectionId);
	const [selectedWordIdx, setSelectedWordIdx] = (0, import_react.useState)(0);
	const [slowMode, setSlowMode] = (0, import_react.useState)(true);
	const [isLoadingAudio, setIsLoadingAudio] = (0, import_react.useState)(false);
	const [activeAudioBadge, setActiveAudioBadge] = (0, import_react.useState)("Real Qari & Studio Audio");
	const [masteredIds, setMasteredIds] = (0, import_react.useState)(() => loadSalahKhushuMasteredIds());
	const [sharePayload, setSharePayload] = (0, import_react.useState)(null);
	const activeSection = selectedSectionId ? SALAH_KHUSHU_SECTIONS.find((s) => s.id === selectedSectionId) || SALAH_KHUSHU_SECTIONS[0] : null;
	const activeWord = activeSection ? activeSection.words[selectedWordIdx] || activeSection.words[0] : null;
	const isMastered = activeSection ? masteredIds.includes(activeSection.id) : false;
	const handleOpenKhushuSection = (sectionId) => {
		triggerSelectionHaptic();
		setSelectedSectionId(sectionId);
		setSelectedWordIdx(0);
		setActiveAudioBadge("Real Qari & Studio Audio");
	};
	const handlePlayWordSegment = async (section, wordIdx) => {
		const word = section.words[wordIdx];
		if (!word) return;
		triggerLightHaptic();
		setSelectedWordIdx(wordIdx);
		setIsLoadingAudio(true);
		try {
			const res = await playSalahKhushuWordRealAudio({
				sectionId: section.id,
				wordIndex: wordIdx,
				word,
				slowMode,
				onStatus: onToast
			});
			if (res.ok) setActiveAudioBadge(res.reciterLabel);
		} finally {
			setIsLoadingAudio(false);
		}
	};
	const handlePlayFullRecitation = async (section) => {
		triggerLightHaptic();
		setIsLoadingAudio(true);
		try {
			const res = await playSalahKhushuSectionRealAudio({
				section,
				slowMode,
				reciterName,
				onStatus: onToast
			});
			if (res.ok) setActiveAudioBadge(res.reciterLabel);
		} finally {
			setIsLoadingAudio(false);
		}
	};
	const localizedPrimaryMeaning = activeWord ? language === "ur" ? activeWord.ur : language === "hi" ? activeWord.hi : activeWord.en : "";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		"aria-label": "Salah Khushu Mode — Word-by-Word Namaz Meaning",
		className: "rounded-[24px] bg-[var(--bg-surface)] border border-[#E5E5D8] dark:border-[var(--border-subtle)] p-4 shadow-[0_6px_22px_rgba(18,52,32,0.08)] dark:shadow-none space-y-3.5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start justify-between gap-2.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "inline-flex items-center gap-1.5 text-[11px] font-extrabold text-[#14532D] dark:text-[#FDE68A]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5 text-amber-500 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Salah Khushu Mode · Real Qari & Human Audio" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-base font-extrabold text-[var(--text-primary)] leading-tight mt-0.5",
							children: activeSection ? activeSection.title : "Understand Every Word of Your Salah"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-[var(--text-secondary)] mt-0.5 leading-snug",
							children: activeSection ? "Tap any Arabic word below to reveal its meaning and hear slow human recitation." : "Select a Salah Surah or Dua to launch interactive word-by-word Khushu Mode."
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "px-2.5 py-1 rounded-full bg-[#EAF5E4] dark:bg-emerald-900/60 border border-[#C3DFB2] dark:border-emerald-700/50 text-[#14532D] dark:text-[#FDE68A] text-[11px] font-extrabold tabular-nums shrink-0",
					children: [
						masteredIds.length,
						"/",
						SALAH_KHUSHU_SECTIONS.length,
						" Clear"
					]
				})]
			}),
			!activeSection ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-2 sm:grid-cols-3 gap-2.5",
				role: "list",
				"aria-label": "Select a Salah Surah or Dua",
				children: SALAH_KHUSHU_SECTIONS.map((sec) => {
					const done = masteredIds.includes(sec.id);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => handleOpenKhushuSection(sec.id),
						className: `min-h-[82px] rounded-2xl p-3 text-left border transition active:scale-[0.98] flex flex-col justify-between gap-1.5 ${done ? "bg-[#EAF5E4]/80 dark:bg-emerald-950/45 border-[#22C55E]/55" : "bg-[var(--bg-elevated)] border-[var(--border-subtle)] hover:border-[#14532D]/45 dark:hover:border-[#DFB958]/50"}`,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start justify-between gap-1.5 w-full",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-extrabold text-[#14532D] dark:text-[#FDE68A] leading-tight",
									children: sec.shortLabel
								}), done ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 text-[#16A34A] dark:text-emerald-400 shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4 text-[var(--text-muted)] shrink-0" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								dir: "rtl",
								className: "font-arabic text-base font-bold text-[var(--text-primary)] truncate w-full text-right",
								children: sec.words.slice(0, 2).map((w) => w.arabic).join(" ")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[11px] font-semibold text-[var(--text-secondary)]",
								children: [sec.words.length, " words · Tap for Khushu"]
							})
						]
					}, sec.id);
				})
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3.5",
				"aria-live": "polite",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-2 flex-wrap",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								triggerSelectionHaptic();
								setSelectedSectionId(null);
							},
							className: "min-h-[40px] px-3 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-xs font-extrabold text-[#14532D] dark:text-[#FDE68A] inline-flex items-center gap-1 active:scale-95 transition",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "All Salah Surahs" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#14532D]/10 dark:bg-emerald-900/50 text-[11px] font-bold text-[#14532D] dark:text-[#FDE68A]",
							children: [isLoadingAudio ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-3.5 h-3.5 animate-spin shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Headphones, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "truncate max-w-[190px]",
								children: activeAudioBadge
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						role: "tablist",
						"aria-label": "Switch Salah Recitation",
						className: "flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5",
						children: SALAH_KHUSHU_SECTIONS.map((sec) => {
							const selected = sec.id === activeSection.id;
							const done = masteredIds.includes(sec.id);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								role: "tab",
								"aria-selected": selected,
								onClick: () => handleOpenKhushuSection(sec.id),
								className: `min-h-[38px] px-3 rounded-full text-xs font-extrabold whitespace-nowrap border inline-flex items-center gap-1.5 transition active:scale-95 ${selected ? "bg-[#14532D] text-[#FDE68A] border-[#DFB958]/70 shadow-xs" : "bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)]"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: sec.shortLabel }), done && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3.5 h-3.5 text-emerald-400 shrink-0" })]
							}, sec.id);
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-3.5 space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2 flex-wrap",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-extrabold text-[var(--text-primary)]",
										children: activeSection.whereUsed
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[11px] text-[var(--text-secondary)]",
										children: [
											"Word ",
											selectedWordIdx + 1,
											" of ",
											activeSection.words.length,
											" · Tap any word for slow real audio"
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => {
											triggerSelectionHaptic();
											setSlowMode((v) => !v);
										},
										"aria-pressed": slowMode,
										className: `min-h-[40px] px-3 rounded-full border text-[11px] font-extrabold tabular-nums transition ${slowMode ? "bg-[#FEF3C7] dark:bg-amber-500/20 border-[#F59E0B]/60 text-[#92400E] dark:text-[#FDE68A]" : "bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-primary)]"}`,
										children: slowMode ? "0.75x Slow Audio" : "1x Normal"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => void handlePlayFullRecitation(activeSection),
										className: "min-h-[40px] px-3.5 rounded-full bg-[#14532D] text-white text-[11px] font-extrabold inline-flex items-center gap-1.5 active:scale-95 transition",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-3.5 h-3.5 text-[#FDE68A]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Full Qari" })]
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								dir: "rtl",
								className: "flex flex-wrap gap-2",
								children: activeSection.words.map((word, idx) => {
									const isPicked = idx === selectedWordIdx;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => void handlePlayWordSegment(activeSection, idx),
										"aria-pressed": isPicked,
										className: `min-h-[48px] px-3 py-1.5 rounded-2xl border text-right transition active:scale-95 ${isPicked ? "bg-[#14532D] text-[#FDE68A] border-[#F5B921] shadow-sm" : "bg-[var(--bg-surface)] text-[var(--text-primary)] border-[var(--border-subtle)] hover:border-emerald-500/40"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-arabic text-xl font-bold block leading-snug",
											children: word.arabic
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											dir: "ltr",
											className: `text-[11px] font-bold block ${isPicked ? "text-emerald-100" : "text-[var(--text-muted)]"}`,
											children: word.translit
										})]
									}, `${activeSection.id}-w-${idx}`);
								})
							}),
							activeWord && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl bg-[var(--bg-surface)] border border-[#DFB958]/55 p-3.5 space-y-2.5 shadow-2xs",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-arabic text-2xl font-bold text-[#14532D] dark:text-[#FDE68A] leading-tight",
											children: activeWord.arabic
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-extrabold text-[var(--text-secondary)]",
											children: activeWord.translit
										})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => void handlePlayWordSegment(activeSection, selectedWordIdx),
											"aria-label": `Play slow real audio for ${activeWord.translit}`,
											className: "min-h-[48px] px-3.5 rounded-full bg-[#EAF5E4] dark:bg-emerald-900/60 border border-[#C3DFB2] dark:border-emerald-700/50 text-[#14532D] dark:text-[#FDE68A] text-xs font-extrabold inline-flex items-center gap-1.5 active:scale-95 transition",
											children: [isLoadingAudio ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: slowMode ? "Play Slow" : "Play Word" })]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm font-extrabold text-[var(--text-primary)]",
										children: localizedPrimaryMeaning
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-1 sm:grid-cols-3 gap-1.5 pt-1 text-xs",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "rounded-xl bg-[var(--bg-subtle)] px-2.5 py-1.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[11px] font-bold text-[var(--text-muted)] block",
													children: "English"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-bold text-[var(--text-primary)]",
													children: activeWord.en
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "rounded-xl bg-[var(--bg-subtle)] px-2.5 py-1.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[11px] font-bold text-[var(--text-muted)] block",
													children: "Hindi"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-bold text-[var(--text-primary)]",
													children: activeWord.hi
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "rounded-xl bg-[var(--bg-subtle)] px-2.5 py-1.5",
												dir: "rtl",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													dir: "ltr",
													className: "text-[11px] font-bold text-[var(--text-muted)] block text-left",
													children: "Urdu"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-arabic text-base font-bold text-[var(--text-primary)]",
													children: activeWord.ur
												})]
											})
										]
									})
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl bg-[#EAF5E4]/85 dark:bg-emerald-950/45 border border-[#C3DFB2] dark:border-emerald-700/45 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-2 min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-4 h-4 text-[#14532D] dark:text-[#FDE68A] shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-extrabold text-[#14532D] dark:text-[#FDE68A]",
										children: "One-Line Spiritual Khushu Tip"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-[var(--text-primary)] leading-snug mt-0.5",
										children: activeSection.khushuTip
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-[var(--text-muted)] mt-0.5",
										children: activeSection.source
									})
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 shrink-0 flex-wrap",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									triggerSelectionHaptic();
									setSharePayload({
										badge: "SALAH KHUSHU · WORD MEANING",
										title: `${activeSection.shortLabel} — Meaning in Salah`,
										arabic: activeWord ? activeWord.arabic : activeSection.words.map((w) => w.arabic).join(" "),
										translit: activeWord ? `${activeWord.translit} — “${localizedPrimaryMeaning}”` : activeSection.whereUsed,
										body: activeSection.khushuTip,
										source: activeSection.source,
										fileNameSlug: `salah-khushu-${activeSection.id}`
									});
								},
								"aria-label": "Share Salah Khushu Tip as Status Card",
								className: "min-h-[48px] px-3.5 rounded-full bg-[#FEF3C7] dark:bg-amber-500/20 border border-[#F59E0B]/55 text-[#92400E] dark:text-[#FDE68A] text-xs font-extrabold inline-flex items-center justify-center gap-1.5 active:scale-95 transition",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Status Card" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									const next = toggleSalahKhushuMastered(activeSection.id);
									setMasteredIds(next);
									onMasteryChange?.(next);
									if (next.includes(activeSection.id)) {
										triggerSuccessHaptic();
										onToast?.(`MashaAllah! "${activeSection.shortLabel}" Khushu mastered.`);
									} else triggerLightHaptic();
								},
								className: `min-h-[48px] px-4 rounded-full text-xs font-extrabold inline-flex items-center justify-center gap-1.5 shrink-0 active:scale-95 transition ${isMastered ? "bg-[#22C55E] text-emerald-950 shadow-xs" : "bg-[#14532D] text-[#FDE68A] shadow-xs"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMastered ? "Understood ✓" : "Mark Understood" })]
							})]
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusCardShareModal, {
				payload: sharePayload,
				onClose: () => setSharePayload(null),
				onToast
			})
		]
	});
};
// src/components/adult/HomeUniqueValueSection.tsx
var MOOD_LOCALIZED_LABELS = {
	anxious: {
		en: "Anxious",
		hi: "तनाव",
		ur: "پریشان",
		hinglish: "Tension",
		ar: "قلق"
	},
	rizq: {
		en: "Rizq & Work",
		hi: "रिज़्क़",
		ur: "رزق",
		hinglish: "Rizq Fikr",
		ar: "الرزق"
	},
	sad: {
		en: "Heavy Heart",
		hi: "उदास दिल",
		ur: "اداس دل",
		hinglish: "Udaas",
		ar: "حزن"
	},
	angry: {
		en: "Anger",
		hi: "ग़ुस्सा",
		ur: "غصہ",
		hinglish: "Gussa",
		ar: "غضب"
	},
	guidance: {
		en: "Guidance",
		hi: "सही रास्ता",
		ur: "ہدایت",
		hinglish: "Faisla",
		ar: "هداية"
	},
	grateful: {
		en: "Grateful",
		hi: "शुक्र",
		ur: "شکر",
		hinglish: "Shukr",
		ar: "شكر"
	}
};
var MOOD_PRACTICAL_AMAL = {
	anxious: {
		en: "2-Min Amal: Make cool Wudu, place your right hand on your chest, recite the Ayah slowly, and hand your worry to Allah.",
		hi: "2-मिनट अमल: ताज़ा वुज़ू करें, दायाँ हाथ सीने पर रखें, आयत धीरे पढ़ें और अपनी फ़िक्र अल्लाह को सौंप दें।",
		ur: "2 منٹ کا عمل: تازہ وضو کریں، دایاں ہاتھ سینے پر رکھیں، آیت آہستہ پڑھیں اور اپنی فکر اللہ کے سپرد کریں۔",
		hinglish: "2-Min Amal: Taaza Wudu karein, right hand seene par rakh kar Ayah aaram se padhein aur fikr Allah ko saunp dein."
	},
	rizq: {
		en: "2-Min Amal: Give even a small coin in charity today and recite Astaghfirullah 33 times with complete trust.",
		hi: "2-मिनट अमल: आज थोड़ा सा भी सदक़ा निकालें और पूरे भरोसे से 33 बार अस्तग़फ़िरुल्लाह पढ़ें।",
		ur: "2 منٹ کا عمل: آج تھوڑا سا صدقہ نکالیں اور پورے توکل کے ساتھ 33 مرتبہ استغفراللہ پڑھیں۔",
		hinglish: "2-Min Amal: Aaj chhota sa bhi Sadaqah nikaalein aur poore bharose se 33 baar Astaghfirullah padhein."
	},
	sad: {
		en: "2-Min Amal: Pray 2 quiet Rak’ahs of Salah and make a long Sujud — tell Allah everything inside your heart.",
		hi: "2-मिनट अमल: 2 रकअत नफ़्ल सुकून से पढ़ें और लंबे सजदे में अल्लाह से अपने दिल का हर दर्द कह दें।",
		ur: "2 منٹ کا عمل: 2 رکعت نفل سکون سے پڑھیں اور لمبے سجدے میں اپنے دل کا سارا حال اللہ سے کہہ دیں۔",
		hinglish: "2-Min Amal: 2 rakaat Nafl sukoon se padhein aur lambe Sajde mein apni saari baat Allah se keh dein."
	},
	angry: {
		en: "2-Min Amal: Pause 10 seconds before replying, sit down, drink water, and recite A’udhu billah calmly.",
		hi: "2-मिनट अमल: जवाब देने से पहले 10 सेकंड रुकें, बैठ जाएँ, पानी पिएँ और अऊज़ु बिल्लाह कहें।",
		ur: "2 منٹ کا عمل: جواب دینے سے پہلے 10 سیکنڈ رکیں، بیٹھ جائیں، پانی پئیں اور اعوذ باللہ پڑھیں۔",
		hinglish: "2-Min Amal: Reply karne se pehle 10 second ruk jayein, baith jayein, paani piyein aur A’udhu billah kahein."
	},
	guidance: {
		en: "2-Min Amal: Write down your choices, pray 2 Rak’ahs of Istikhara tonight, and seek wise counsel.",
		hi: "2-मिनट अमल: अपने विकल्प लिखें, आज रात 2 रकअत इस्तिख़ारा पढ़ें और किसी समझदार से मशवरा करें।",
		ur: "2 منٹ کا عمل: اپنے راستے لکھیں، آج رات 2 رکعت استخارہ پڑھیں اور کسی نیک سمجھدار شخص سے مشورہ کریں۔",
		hinglish: "2-Min Amal: Apne options likhein, aaj raat 2 rakaat Istikhara padhein aur kisi nek samajhdar se mashwara lein."
	},
	grateful: {
		en: "2-Min Amal: Name 3 blessings from today and send a warm Salam or Dua message to your parents or family.",
		hi: "2-मिनट अमल: आज की 3 नेमतें याद करें और माँ-बाप या परिवार को प्यार भरा सलाम और दुआ भेजें।",
		ur: "2 منٹ کا عمل: آج کی 3 نعمتیں یاد کریں اور والدین یا گھر والوں کو محبت بھرا سلام اور دعا بھیجیں۔",
		hinglish: "2-Min Amal: Aaj ki 3 nematein yaad karein aur Ammi-Abbu ya family ko pyaar bhara Salam aur Dua bhejein."
	}
};
function getCompactCopy(language) {
	if (language === "ur") return {
		moodTitle: "اس وقت دل کیسا ہے؟",
		moodMeta: "60 سیکنڈ سکون",
		moodSheetSub: "فوری قرآن آیت، مسنون دعا اور 2 منٹ کا عملی قدم",
		amalLabel: "آج کا 2 منٹ کا عمل",
		playQari: "تلاوت سنیں",
		readSurah: "سورت پڑھیں",
		statusCard: "اسٹیٹس کارڈ",
		listenDua: "دعا سنیں",
		calmingDhikr: "پُرسکون ذکر",
		resetBtn: "دوبارہ",
		khushuLabel: "7 روزہ نماز خشوع",
		dayPrefix: "دن",
		startBtn: "2 منٹ",
		reviewBtn: "دہرائیں",
		khushuSheetTitle: "نماز خشوع · لفظ بہ لفظ مطلب",
		khushuSheetSub: "کسی بھی عربی لفظ پر ٹیپ کریں — آہستہ انسانی آواز اور مطلب سنیں"
	};
	if (language === "hi") return {
		moodTitle: "अभी दिल कैसा महसूस कर रहा है?",
		moodMeta: "60-सेकंड सुकून",
		moodSheetSub: "1 क़ुरआन आयत, 1 मसनून दुआ और 2-मिनट का अमली क़दम",
		amalLabel: "आज का 2-मिनट अमल",
		playQari: "क़ारी सुनें",
		readSurah: "सूरह पढ़ें",
		statusCard: "स्टेटस कार्ड",
		listenDua: "दुआ सुनें",
		calmingDhikr: "सुकून ज़िक्र",
		resetBtn: "रीसेट",
		khushuLabel: "7-दिन नमाज़ ख़ुशू",
		dayPrefix: "दिन",
		startBtn: "2 मिनट",
		reviewBtn: "दोहराएँ",
		khushuSheetTitle: "नमाज़ ख़ुशू · लफ़्ज़-ब-लफ़्ज़ मतलब",
		khushuSheetSub: "किसी भी अरबी लफ़्ज़ पर टैप करें — धीमी असली आवाज़ और मतलब सुनें"
	};
	if (language === "hinglish") return {
		moodTitle: "Abhi Kaisa Feel Ho Raha Hai?",
		moodMeta: "60-sec sukoon",
		moodSheetSub: "1 Quran Ayah, 1 Masnoon Dua aur aaj ka 2-min amal",
		amalLabel: "Aaj Ka 2-Min Amal",
		playQari: "Qari Sunein",
		readSurah: "Padhein",
		statusCard: "Status Card",
		listenDua: "Dua Sunein",
		calmingDhikr: "Sukoon Dhikr",
		resetBtn: "Reset",
		khushuLabel: "7-Day Salah Khushu",
		dayPrefix: "Day",
		startBtn: "2-Min",
		reviewBtn: "Review",
		khushuSheetTitle: "Namaz Khushu · Lafz-ba-Lafz Matlab",
		khushuSheetSub: "Kisi bhi Arabic lafz par tap karein — slow human audio ke saath"
	};
	if (language === "ar") return {
		moodTitle: "كيف يشعر قلبك الآن؟",
		moodMeta: "سكينة في ٦٠ ثانية",
		moodSheetSub: "آية مطمئنة ودعاء نبوي وخطوة عملية",
		amalLabel: "خطوة عملية اليوم",
		playQari: "استمع للقارئ",
		readSurah: "اقرأ السورة",
		statusCard: "مشاركة",
		listenDua: "استمع للدعاء",
		calmingDhikr: "ذكر للطمأنينة",
		resetBtn: "إعادة",
		khushuLabel: "رحلة خشوع الصلاة (٧ أيام)",
		dayPrefix: "يوم",
		startBtn: "دقيقتان",
		reviewBtn: "مراجعة",
		khushuSheetTitle: "خشوع الصلاة · كلمة بكلمة",
		khushuSheetSub: "اضغط على أي كلمة عربية للاستماع ومعرفة معناها"
	};
	return {
		moodTitle: "How Is Your Heart Right Now?",
		moodMeta: "60-sec calm",
		moodSheetSub: "1 Quran Ayah, 1 Prophetic Dua & today’s 2-min practical Amal",
		amalLabel: "Today’s 2-Min Practical Amal",
		playQari: "Play Qari",
		readSurah: "Read",
		statusCard: "Status Card",
		listenDua: "Listen Dua",
		calmingDhikr: "Calming Dhikr",
		resetBtn: "Reset",
		khushuLabel: "7-Day Salah Khushu",
		dayPrefix: "Day",
		startBtn: "2-Min",
		reviewBtn: "Review",
		khushuSheetTitle: "Salah Khushu · Word-by-Word Meaning",
		khushuSheetSub: "Tap any Arabic word to reveal its meaning and hear slow human recitation"
	};
}
var HomeUniqueValueSection = ({ language, reciterName = "Mishary Rashid Alafasy", onOpenSurahAyah, onToast }) => {
	const copy = (0, import_react.useMemo)(() => getCompactCopy(language), [language]);
	const [activeMoodId, setActiveMoodId] = (0, import_react.useState)(null);
	const [dhikrCount, setDhikrCount] = (0, import_react.useState)(0);
	const [sharePayload, setSharePayload] = (0, import_react.useState)(null);
	const [masteredIds, setMasteredIds] = (0, import_react.useState)(() => loadSalahKhushuMasteredIds());
	const [khushuSheetSectionId, setKhushuSheetSectionId] = (0, import_react.useState)(null);
	const [khushuSheetOpen, setKhushuSheetOpen] = (0, import_react.useState)(false);
	const activeMood = activeMoodId ? HEART_RESCUE_MOODS.find((m) => m.id === activeMoodId) || null : null;
	const resolveMoodLabel = (mood) => {
		const map = MOOD_LOCALIZED_LABELS[mood.id];
		if (language === "ur") return map.ur;
		if (language === "hi") return map.hi;
		if (language === "hinglish") return map.hinglish;
		if (language === "ar") return map.ar;
		return map.en;
	};
	const resolveMoodAmal = (mood) => {
		const map = MOOD_PRACTICAL_AMAL[mood.id];
		if (language === "ur") return map.ur;
		if (language === "hi") return map.hi;
		if (language === "hinglish") return map.hinglish;
		return map.en;
	};
	const resolveLangObj = (obj) => language === "ur" ? obj.ur : language === "hi" ? obj.hi : obj.en;
	const handleOpenMoodSheet = (mood) => {
		triggerSelectionHaptic();
		setActiveMoodId(mood.id);
		setDhikrCount(0);
	};
	const handlePlayComfortAyah = (mood) => {
		triggerLightHaptic();
		audioManager.playAyahRange({
			surahNumber: mood.ayah.surahNumber,
			startAyah: mood.ayah.ayahNumber,
			endAyah: mood.ayah.ayahNumber,
			repeatOption: 1,
			reciterName,
			isOnline: typeof navigator === "undefined" ? true : navigator.onLine
		});
		onToast?.(`Playing ${mood.ayah.refLabel} (${reciterName})`);
	};
	const handlePlayMoodDua = (mood) => {
		triggerLightHaptic();
		playHeartRescueHumanDuaAudio({
			mood,
			rate: .92,
			onStatus: onToast
		});
	};
	const handleTapDhikr = (mood) => {
		const next = Math.min(mood.dhikr.targetCount, dhikrCount + 1);
		setDhikrCount(next);
		if (next >= mood.dhikr.targetCount) {
			triggerSuccessHaptic();
			playGentleCelebrationChime("star");
			onToast?.("Alhamdulillah! May Allah fill your heart with sakina (peace).");
		} else triggerLightHaptic();
	};
	const nextKhushuIndex = (0, import_react.useMemo)(() => {
		const idx = SALAH_KHUSHU_SECTIONS.findIndex((s) => !masteredIds.includes(s.id));
		return idx >= 0 ? idx : 0;
	}, [masteredIds]);
	const nextKhushuSection = SALAH_KHUSHU_SECTIONS[nextKhushuIndex] || SALAH_KHUSHU_SECTIONS[0];
	const sampleWord = nextKhushuSection.words[0];
	const allSixMastered = masteredIds.length >= SALAH_KHUSHU_SECTIONS.length;
	const ringRadius = 20;
	const ringCircumference = 2 * Math.PI * ringRadius;
	const dhikrTarget = activeMood?.dhikr.targetCount || 11;
	const ringOffset = ringCircumference * (1 - Math.min(dhikrTarget, dhikrCount) / dhikrTarget);
	const isDhikrComplete = activeMood ? dhikrCount >= activeMood.dhikr.targetCount : false;
	const openKhushuForSection = (sectionId) => {
		triggerSelectionHaptic();
		setKhushuSheetSectionId(sectionId);
		setKhushuSheetOpen(true);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			"aria-label": "Spiritual First Aid and 7-Day Salah Khushu",
			className: "rounded-[24px] bg-gradient-to-br from-[#FFFFFF] via-[#FFFDF7] to-[#FAF1DC] dark:from-[#0E281D] dark:via-[#0C2219] dark:to-[#112F22] border-[1.5px] border-[#DFB958]/70 dark:border-amber-400/35 px-3.5 py-3 shadow-[0_6px_18px_rgba(20,55,35,0.07)] dark:shadow-none space-y-2.5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "text-[13px] font-extrabold text-[#0F291E] dark:text-white inline-flex items-center gap-1.5 leading-tight",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, {
								className: "w-3.5 h-3.5 text-rose-500 fill-rose-500/20 shrink-0",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: copy.moodTitle })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[11px] font-bold text-[#14532D]/80 dark:text-[#FDE68A]/85 whitespace-nowrap shrink-0",
							children: copy.moodMeta
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5",
						children: HEART_RESCUE_MOODS.map((mood) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => handleOpenMoodSheet(mood),
							className: "min-h-[42px] px-3 rounded-full bg-white/95 dark:bg-[#102B20] border border-[#E5DAC2] dark:border-amber-400/25 hover:border-[#14532D] text-xs font-extrabold text-[#112A1E] dark:text-emerald-50 whitespace-nowrap shrink-0 active:scale-95 transition shadow-2xs",
							children: resolveMoodLabel(mood)
						}, mood.id))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					"aria-hidden": "true",
					className: "h-px bg-[#E8DEC8]/80 dark:bg-amber-400/15"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => openKhushuForSection(nextKhushuSection.id),
						className: "min-w-0 flex-1 text-left flex items-center gap-2.5 active:opacity-80 transition",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-9 h-9 rounded-xl bg-[#0F4B2E] border border-[#DFB958]/60 text-[#FDE68A] flex items-center justify-center shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {
								className: "w-4 h-4",
								"aria-hidden": "true"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[11px] font-extrabold text-[#14532D] dark:text-[#FDE68A] truncate tabular-nums",
								children: [
									copy.khushuLabel,
									" · ",
									masteredIds.length,
									"/",
									SALAH_KHUSHU_SECTIONS.length
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs font-extrabold text-[#0F291E] dark:text-white truncate",
								children: [
									copy.dayPrefix,
									" ",
									nextKhushuIndex + 1,
									": ",
									nextKhushuSection.shortLabel,
									sampleWord ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-semibold text-[var(--text-secondary)]",
										children: [
											" ",
											"· “",
											resolveLangObj(sampleWord),
											"”"
										]
									}) : null
								]
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => openKhushuForSection(nextKhushuSection.id),
						className: "min-h-[42px] px-3.5 rounded-full bg-gradient-to-b from-[#176A39] to-[#0D3F23] text-[#FEF3C7] text-xs font-extrabold inline-flex items-center gap-1 shadow-xs active:scale-95 transition whitespace-nowrap shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: allSixMastered ? copy.reviewBtn : copy.startBtn }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "w-3.5 h-3.5 shrink-0" })]
					})]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BottomSheet, {
			open: Boolean(activeMood),
			onClose: () => setActiveMoodId(null),
			title: activeMood ? resolveMoodLabel(activeMood) : copy.moodTitle,
			subtitle: copy.moodSheetSub,
			children: activeMood && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5",
					children: HEART_RESCUE_MOODS.map((m) => {
						const picked = m.id === activeMood.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => handleOpenMoodSheet(m),
							className: `min-h-[38px] px-3 rounded-full text-xs font-extrabold whitespace-nowrap border shrink-0 transition ${picked ? "bg-[#14532D] text-[#FDE68A] border-[#DFB958]" : "bg-[var(--bg-elevated)] text-[var(--text-primary)] border-[var(--border-subtle)]"}`,
							children: resolveMoodLabel(m)
						}, m.id);
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-[22px] bg-gradient-to-b from-[#0E3F24] via-[#14532D] to-[#0B2E1B] text-white border border-[#DFB958]/55 p-3.5 space-y-3 shadow-md",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl bg-white/8 border border-white/12 p-3 space-y-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2 flex-wrap",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-[11px] font-extrabold text-[#FDE68A] inline-flex items-center gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: activeMood.ayah.refLabel })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5 flex-wrap",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => handlePlayComfortAyah(activeMood),
												className: "min-h-[38px] px-3 rounded-full bg-gradient-to-b from-[#FCE18A] to-[#EAB308] text-[#112A1E] text-[11px] font-extrabold inline-flex items-center gap-1 active:scale-95 transition",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: copy.playQari })]
											}),
											onOpenSurahAyah && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => {
													setActiveMoodId(null);
													onOpenSurahAyah(activeMood.ayah.surahNumber, activeMood.ayah.ayahNumber);
												},
												className: "min-h-[38px] px-3 rounded-full bg-white/12 text-white text-[11px] font-extrabold inline-flex items-center gap-1 active:scale-95 transition",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: copy.readSurah })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => {
													triggerSelectionHaptic();
													setSharePayload({
														badge: `HEART RESCUE · ${activeMood.label.toUpperCase()}`,
														title: `Quran Comfort for ${activeMood.label}`,
														arabic: activeMood.ayah.arabic,
														translit: activeMood.ayah.translit,
														body: resolveLangObj(activeMood.ayah),
														source: `${activeMood.ayah.refLabel} · ${activeMood.dua.source}`,
														fileNameSlug: `heart-rescue-${activeMood.id}`
													});
												},
												className: "min-h-[38px] px-3 rounded-full bg-white/15 border border-[#FDE68A]/45 text-[#FDE68A] text-[11px] font-extrabold inline-flex items-center gap-1 active:scale-95 transition",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: copy.statusCard })]
											})
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									dir: "rtl",
									className: "font-arabic text-2xl font-bold text-white leading-[1.9] text-right",
									children: activeMood.ayah.arabic
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-semibold text-emerald-100/90 italic",
									children: activeMood.ayah.translit
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-medium text-white/95 leading-relaxed",
									children: resolveLangObj(activeMood.ayah)
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl bg-white/8 border border-white/12 p-3 space-y-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2 flex-wrap",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[11px] font-extrabold text-[#FDE68A]",
										children: activeMood.dua.title
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => handlePlayMoodDua(activeMood),
										className: "min-h-[38px] px-3 rounded-full bg-white/14 hover:bg-white/20 text-[#FDE68A] text-[11px] font-extrabold inline-flex items-center gap-1 active:scale-95 transition",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: copy.listenDua })]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									dir: "rtl",
									className: "font-arabic text-xl font-bold text-white leading-[1.85] text-right",
									children: activeMood.dua.arabic
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-semibold text-emerald-100/90 italic",
									children: activeMood.dua.translit
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-white/95 leading-relaxed",
									children: resolveLangObj(activeMood.dua)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-emerald-200/80 font-bold",
									children: activeMood.dua.source
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl bg-amber-400/12 border border-[#DFB958]/45 p-3 space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] font-extrabold text-[#FDE68A]",
								children: copy.amalLabel
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-semibold text-white/95 leading-relaxed",
								children: resolveMoodAmal(activeMood)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl bg-black/25 border border-[#DFB958]/40 p-3 flex items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1 space-y-0.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[11px] font-extrabold text-[#FDE68A]",
										children: [
											copy.calmingDhikr,
											" · ",
											activeMood.dhikr.breathCue
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										dir: "rtl",
										className: "font-arabic text-xl font-bold text-white leading-snug text-right",
										children: activeMood.dhikr.arabic
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-bold text-emerald-100",
										children: activeMood.dhikr.translit
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col items-center gap-1 shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => handleTapDhikr(activeMood),
									"aria-label": `Tap calming dhikr counter, ${dhikrCount} of ${activeMood.dhikr.targetCount}`,
									className: "relative w-14 h-14 rounded-full bg-white/10 border border-[#FDE68A]/50 flex items-center justify-center active:scale-90 transition",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
										className: "w-14 h-14 -rotate-90",
										viewBox: "0 0 48 48",
										"aria-hidden": "true",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
											cx: "24",
											cy: "24",
											r: ringRadius,
											fill: "none",
											stroke: "rgba(255,255,255,0.2)",
											strokeWidth: "4"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
											cx: "24",
											cy: "24",
											r: ringRadius,
											fill: "none",
											stroke: isDhikrComplete ? "#4ADE80" : "#FDE047",
											strokeWidth: "4",
											strokeLinecap: "round",
											strokeDasharray: ringCircumference,
											strokeDashoffset: ringOffset,
											className: "transition-all duration-200"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "absolute text-xs font-black text-[#FDE68A] tabular-nums",
										children: isDhikrComplete ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-5 h-5 text-emerald-300" }) : `${dhikrCount}/${dhikrTarget}`
									})]
								}), dhikrCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										triggerLightHaptic();
										setDhikrCount(0);
									},
									className: "text-[11px] font-bold text-emerald-200/85 inline-flex items-center gap-1 min-h-[28px] px-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: copy.resetBtn })]
								})]
							})]
						})
					]
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BottomSheet, {
			open: khushuSheetOpen,
			onClose: () => setKhushuSheetOpen(false),
			title: copy.khushuSheetTitle,
			subtitle: copy.khushuSheetSub,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SalahKhushuExplorerCard, {
				language,
				reciterName,
				initialSectionId: khushuSheetSectionId,
				onMasteryChange: (nextIds) => setMasteredIds(nextIds),
				onToast
			}, khushuSheetSectionId || "all")
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusCardShareModal, {
			payload: sharePayload,
			onClose: () => setSharePayload(null),
			onToast
		})
	] });
};
/**
* Authentic 30 Juz starting pages in the standard 604-page Madani Mushaf.
*/
var JUZ_30_BOUNDARIES = [
	{
		juz: 1,
		nameArabic: "آلم",
		nameTranslit: "Alif Lam Mim",
		startPage: 1,
		endPage: 21,
		startSurah: 1,
		startAyah: 1
	},
	{
		juz: 2,
		nameArabic: "سَيَقُولُ",
		nameTranslit: "Sayaqul",
		startPage: 22,
		endPage: 41,
		startSurah: 2,
		startAyah: 142
	},
	{
		juz: 3,
		nameArabic: "تِلْكَ الرُّسُلُ",
		nameTranslit: "Tilkar Rusul",
		startPage: 42,
		endPage: 61,
		startSurah: 2,
		startAyah: 253
	},
	{
		juz: 4,
		nameArabic: "لَنْ تَنَالُوا",
		nameTranslit: "Lan Tanalu",
		startPage: 62,
		endPage: 81,
		startSurah: 3,
		startAyah: 93
	},
	{
		juz: 5,
		nameArabic: "وَالْمُحْصَنَاتُ",
		nameTranslit: "Wal Muhsanat",
		startPage: 82,
		endPage: 101,
		startSurah: 4,
		startAyah: 24
	},
	{
		juz: 6,
		nameArabic: "لَا يُحِبُّ اللَّهُ",
		nameTranslit: "La Yuhibbullah",
		startPage: 102,
		endPage: 121,
		startSurah: 4,
		startAyah: 148
	},
	{
		juz: 7,
		nameArabic: "وَإِذَا سَمِعُوا",
		nameTranslit: "Wa Idha Sami’u",
		startPage: 122,
		endPage: 141,
		startSurah: 5,
		startAyah: 82
	},
	{
		juz: 8,
		nameArabic: "وَلَوْ أَنَّنَا",
		nameTranslit: "Wa Law Annana",
		startPage: 142,
		endPage: 161,
		startSurah: 6,
		startAyah: 111
	},
	{
		juz: 9,
		nameArabic: "قَالَ الْمَلَأُ",
		nameTranslit: "Qalal Mala’u",
		startPage: 162,
		endPage: 181,
		startSurah: 7,
		startAyah: 88
	},
	{
		juz: 10,
		nameArabic: "وَاعْلَمُوا",
		nameTranslit: "Wa’lamu",
		startPage: 182,
		endPage: 201,
		startSurah: 8,
		startAyah: 41
	},
	{
		juz: 11,
		nameArabic: "يَعْتَذِرُونَ",
		nameTranslit: "Ya’tadhirun",
		startPage: 202,
		endPage: 221,
		startSurah: 9,
		startAyah: 93
	},
	{
		juz: 12,
		nameArabic: "وَمَا مِنْ دَابَّةٍ",
		nameTranslit: "Wa Ma Min Dabbah",
		startPage: 222,
		endPage: 241,
		startSurah: 11,
		startAyah: 6
	},
	{
		juz: 13,
		nameArabic: "وَمَا أُبَرِّئُ",
		nameTranslit: "Wa Ma Ubarri’u",
		startPage: 242,
		endPage: 261,
		startSurah: 12,
		startAyah: 53
	},
	{
		juz: 14,
		nameArabic: "رُبَمَا",
		nameTranslit: "Rubama",
		startPage: 262,
		endPage: 281,
		startSurah: 15,
		startAyah: 1
	},
	{
		juz: 15,
		nameArabic: "سُبْحَانَ الَّذِي",
		nameTranslit: "Subhanalladhi",
		startPage: 282,
		endPage: 301,
		startSurah: 17,
		startAyah: 1
	},
	{
		juz: 16,
		nameArabic: "قَالَ أَلَمْ",
		nameTranslit: "Qala Alam",
		startPage: 302,
		endPage: 321,
		startSurah: 18,
		startAyah: 75
	},
	{
		juz: 17,
		nameArabic: "اقْتَرَبَ لِلنَّاسِ",
		nameTranslit: "Iqtaraba lin-Nas",
		startPage: 322,
		endPage: 341,
		startSurah: 21,
		startAyah: 1
	},
	{
		juz: 18,
		nameArabic: "قَدْ أَفْلَحَ",
		nameTranslit: "Qad Aflaha",
		startPage: 342,
		endPage: 361,
		startSurah: 23,
		startAyah: 1
	},
	{
		juz: 19,
		nameArabic: "وَقَالَ الَّذِينَ",
		nameTranslit: "Wa Qalalladhina",
		startPage: 362,
		endPage: 381,
		startSurah: 25,
		startAyah: 21
	},
	{
		juz: 20,
		nameArabic: "أَمَّنْ خَلَقَ",
		nameTranslit: "Amman Khalaqa",
		startPage: 382,
		endPage: 401,
		startSurah: 27,
		startAyah: 56
	},
	{
		juz: 21,
		nameArabic: "اتْلُ مَا أُوحِيَ",
		nameTranslit: "Utlu Ma Uhiya",
		startPage: 402,
		endPage: 421,
		startSurah: 29,
		startAyah: 46
	},
	{
		juz: 22,
		nameArabic: "وَمَنْ يَقْنُتْ",
		nameTranslit: "Wa Man Yaqnut",
		startPage: 422,
		endPage: 441,
		startSurah: 33,
		startAyah: 31
	},
	{
		juz: 23,
		nameArabic: "وَمَا لِيَ",
		nameTranslit: "Wa Ma Liya",
		startPage: 442,
		endPage: 461,
		startSurah: 36,
		startAyah: 28
	},
	{
		juz: 24,
		nameArabic: "فَمَنْ أَظْلَمُ",
		nameTranslit: "Faman Azlamu",
		startPage: 462,
		endPage: 481,
		startSurah: 39,
		startAyah: 32
	},
	{
		juz: 25,
		nameArabic: "إِلَيْهِ يُرَدُّ",
		nameTranslit: "Ilayhi Yuraddu",
		startPage: 482,
		endPage: 501,
		startSurah: 41,
		startAyah: 47
	},
	{
		juz: 26,
		nameArabic: "حم",
		nameTranslit: "Ha Mim",
		startPage: 502,
		endPage: 521,
		startSurah: 46,
		startAyah: 1
	},
	{
		juz: 27,
		nameArabic: "قَالَ فَمَا خَطْبُكُمْ",
		nameTranslit: "Qala Fama Khatbukum",
		startPage: 522,
		endPage: 541,
		startSurah: 51,
		startAyah: 31
	},
	{
		juz: 28,
		nameArabic: "قَدْ سَمِعَ اللَّهُ",
		nameTranslit: "Qad Sami’allah",
		startPage: 542,
		endPage: 561,
		startSurah: 58,
		startAyah: 1
	},
	{
		juz: 29,
		nameArabic: "تَبَارَكَ الَّذِي",
		nameTranslit: "Tabarakalladhi",
		startPage: 562,
		endPage: 581,
		startSurah: 67,
		startAyah: 1
	},
	{
		juz: 30,
		nameArabic: "عَمَّ",
		nameTranslit: "Amma (Juz Amma)",
		startPage: 582,
		endPage: 604,
		startSurah: 78,
		startAyah: 1
	}
];
/**
* Exact starting Madani Mushaf page (1..604) for each of the 114 Surahs (index 0 = Surah 1).
* Verified against the King Fahd Complex 604-page Madani Mushaf.
*/
var SURAH_START_PAGES = [
	1,
	2,
	50,
	77,
	106,
	128,
	151,
	177,
	187,
	208,
	221,
	235,
	249,
	255,
	262,
	267,
	282,
	293,
	305,
	312,
	322,
	332,
	342,
	350,
	359,
	367,
	377,
	385,
	396,
	404,
	411,
	415,
	418,
	428,
	434,
	440,
	446,
	453,
	458,
	467,
	477,
	483,
	489,
	496,
	499,
	502,
	507,
	511,
	515,
	518,
	520,
	523,
	526,
	528,
	531,
	534,
	537,
	542,
	545,
	549,
	551,
	553,
	554,
	556,
	558,
	560,
	562,
	564,
	566,
	568,
	570,
	572,
	574,
	575,
	577,
	578,
	580,
	582,
	583,
	585,
	586,
	587,
	587,
	589,
	590,
	591,
	591,
	592,
	593,
	594,
	595,
	595,
	596,
	596,
	597,
	597,
	598,
	598,
	599,
	599,
	600,
	600,
	601,
	601,
	601,
	602,
	602,
	602,
	603,
	603,
	603,
	604,
	604,
	604
];
function getJuzForMushafPage(page) {
	const clamped = Math.max(1, Math.min(604, Math.floor(page)));
	for (let i = JUZ_30_BOUNDARIES.length - 1; i >= 0; i--) if (clamped >= JUZ_30_BOUNDARIES[i].startPage) return JUZ_30_BOUNDARIES[i].juz;
	return 1;
}
function buildCanonical604Pages() {
	const pages = [];
	for (let page = 1; page <= 604; page++) {
		const juz = getJuzForMushafPage(page);
		const surahsOnPage = [];
		for (let s = 1; s <= 114; s++) {
			const startP = SURAH_START_PAGES[s - 1];
			const nextStartP = s < 114 ? SURAH_START_PAGES[s] : 604;
			const endP = s === 114 ? 604 : Math.max(startP, nextStartP - (nextStartP > startP ? 1 : 0));
			if (page >= startP && page <= endP) surahsOnPage.push(s);
		}
		if (surahsOnPage.length === 0) {
			let fallbackSurah = 1;
			for (let s = 1; s <= 114; s++) if (SURAH_START_PAGES[s - 1] <= page) fallbackSurah = s;
			surahsOnPage.push(fallbackSurah);
		}
		const startSurah = surahsOnPage[0];
		const endSurah = surahsOnPage[surahsOnPage.length - 1];
		const startMeta = ALL_114_SURAHS[startSurah - 1];
		const endMeta = ALL_114_SURAHS[endSurah - 1];
		const surahStartP = SURAH_START_PAGES[startSurah - 1];
		const nextSurahStartP = startSurah < 114 ? SURAH_START_PAGES[startSurah] : 605;
		const surahSpanPages = Math.max(1, nextSurahStartP - surahStartP);
		let startAyah = 1;
		let endAyah = endMeta.ayahCount;
		if (startSurah === endSurah && surahSpanPages > 1) {
			const offset = page - surahStartP;
			startAyah = Math.max(1, Math.floor(offset * startMeta.ayahCount / surahSpanPages) + 1);
			endAyah = offset === surahSpanPages - 1 ? startMeta.ayahCount : Math.max(startAyah, Math.floor((offset + 1) * startMeta.ayahCount / surahSpanPages));
		}
		pages.push({
			page,
			juz,
			startSurah,
			startAyah,
			endSurah,
			endAyah,
			surahNumbers: surahsOnPage,
			primarySurahName: startMeta.nameTranslit,
			primarySurahArabic: startMeta.nameArabic
		});
	}
	return pages;
}
var MUSHAF_604_PAGES = buildCanonical604Pages();
function getMushafPageMeta(page) {
	return MUSHAF_604_PAGES[Math.max(0, Math.min(603, Math.floor(page) - 1))];
}
function getMushafPageForSurahAyah(surahNumber, ayahNumber) {
	const s = Math.max(1, Math.min(114, Math.floor(surahNumber)));
	const startP = SURAH_START_PAGES[s - 1];
	const nextStartP = s < 114 ? SURAH_START_PAGES[s] : 605;
	const span = Math.max(1, nextStartP - startP);
	const meta = ALL_114_SURAHS[s - 1];
	if (span <= 1 || !meta || meta.ayahCount <= 1) return startP;
	const ratio = Math.max(0, Math.min(.999, (Math.max(1, ayahNumber) - 1) / meta.ayahCount));
	return Math.min(604, startP + Math.floor(ratio * span));
}
// src/services/khatamPlannerService.ts
var STORAGE_KEY = "ilmizo_khatam_planner_v1";
var SYNC_EVENT = "ilmizo:khatam-planner-updated";
function toLocalIsoDate(d = /* @__PURE__ */ new Date()) {
	return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function createDefaultKhatamState(targetDays = 90) {
	return {
		active: true,
		targetDays: Math.max(7, Math.min(365, Math.round(targetDays))),
		startDateIso: toLocalIsoDate(),
		completedPages: [],
		completedDayDates: [],
		lastReadPage: 1
	};
}
function loadKhatamPlanState() {
	if (typeof localStorage === "undefined") return createDefaultKhatamState(90);
	try {
		const raw = localStorage.getItem(STORAGE_KEY);
		if (!raw) return createDefaultKhatamState(90);
		const parsed = JSON.parse(raw);
		const rawPages = Array.isArray(parsed.completedPages) ? parsed.completedPages.map((n) => Number(n)).filter((n) => Number.isFinite(n) && n >= 1 && n <= 604) : [];
		const pages = Array.from(new Set(rawPages)).sort((a, b) => a - b);
		return {
			active: typeof parsed.active === "boolean" ? parsed.active : true,
			targetDays: Math.max(7, Math.min(365, Number(parsed.targetDays) || 90)),
			startDateIso: typeof parsed.startDateIso === "string" ? parsed.startDateIso : toLocalIsoDate(),
			completedPages: pages,
			completedDayDates: Array.isArray(parsed.completedDayDates) ? parsed.completedDayDates : [],
			lastReadPage: Math.max(1, Math.min(604, Number(parsed.lastReadPage) || 1))
		};
	} catch {
		return createDefaultKhatamState(90);
	}
}
function saveKhatamPlanState(state) {
	if (typeof localStorage === "undefined") return;
	try {
		localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
		if (typeof window !== "undefined") window.dispatchEvent(new Event(SYNC_EVENT));
	} catch {}
}
function computeDateStreak(dates, todayIso) {
	if (dates.length === 0) return 0;
	const set = new Set(dates);
	let streak = 0;
	const cursor = /* @__PURE__ */ new Date(`${todayIso}T12:00:00`);
	if (!set.has(toLocalIsoDate(cursor))) cursor.setDate(cursor.getDate() - 1);
	while (set.has(toLocalIsoDate(cursor))) {
		streak += 1;
		cursor.setDate(cursor.getDate() - 1);
	}
	return streak;
}
/**
* Pure computation of today's Khatam target, guilt-free recalculated pace, and finish date.
*/
function computeKhatamTodayTarget(state, now = /* @__PURE__ */ new Date()) {
	const todayIso = toLocalIsoDate(now);
	const completedSet = new Set(state.completedPages);
	const completedCount = completedSet.size;
	const pagesRemainingTotal = Math.max(0, 604 - completedCount);
	const isComplete = pagesRemainingTotal === 0;
	let nextUnreadPage = 1;
	for (let p = 1; p <= 604; p++) if (!completedSet.has(p)) {
		nextUnreadPage = p;
		break;
	}
	const startMs = (/* @__PURE__ */ new Date(`${state.startDateIso}T12:00:00`)).getTime();
	const todayMs = (/* @__PURE__ */ new Date(`${todayIso}T12:00:00`)).getTime();
	const elapsedDays = Number.isFinite(startMs) ? Math.max(0, Math.floor((todayMs - startMs) / 864e5)) : 0;
	const daysRemaining = Math.max(1, state.targetDays - elapsedDays);
	const recalculatedPagesPerDay = isComplete ? 0 : Math.max(1, Math.ceil(pagesRemainingTotal / daysRemaining));
	const startPage = isComplete ? 604 : nextUnreadPage;
	const endPage = isComplete ? 604 : Math.min(604, startPage + recalculatedPagesPerDay - 1);
	const pagesTargetToday = isComplete ? 0 : endPage - startPage + 1;
	const estimatedMinutes = Math.max(2, Math.round(pagesTargetToday * 2.2));
	const projectedDaysNeeded = isComplete ? 0 : Math.ceil(pagesRemainingTotal / Math.max(1, recalculatedPagesPerDay));
	const projectedFinishDateLabel = new Date(now.getTime() + projectedDaysNeeded * 864e5).toLocaleDateString("en-US", {
		month: "short",
		day: "numeric",
		year: "numeric"
	});
	return {
		startPage,
		endPage,
		pagesTargetToday,
		pagesRemainingTotal,
		daysRemaining,
		recalculatedPagesPerDay,
		estimatedMinutes,
		startMeta: getMushafPageMeta(startPage),
		endMeta: getMushafPageMeta(endPage),
		progressPct: Number((completedCount / 604 * 100).toFixed(1)),
		isComplete,
		todayCompleted: state.completedDayDates.includes(todayIso),
		projectedFinishDateLabel,
		streakDays: computeDateStreak(state.completedDayDates, todayIso)
	};
}
function markKhatamPageRead(page) {
	const clamped = Math.max(1, Math.min(604, Math.floor(page)));
	const current = loadKhatamPlanState();
	const todayIso = toLocalIsoDate();
	const nextPages = current.completedPages.includes(clamped) ? current.completedPages : [...current.completedPages, clamped].sort((a, b) => a - b);
	const nextDates = current.completedDayDates.includes(todayIso) ? current.completedDayDates : [...current.completedDayDates, todayIso];
	const next = {
		...current,
		completedPages: nextPages,
		completedDayDates: nextDates,
		lastReadPage: clamped
	};
	saveKhatamPlanState(next);
	return next;
}
function markKhatamTodayComplete() {
	const current = loadKhatamPlanState();
	const target = computeKhatamTodayTarget(current);
	const todayIso = toLocalIsoDate();
	const pageSet = new Set(current.completedPages);
	for (let p = target.startPage; p <= target.endPage; p++) pageSet.add(p);
	const nextDates = current.completedDayDates.includes(todayIso) ? current.completedDayDates : [...current.completedDayDates, todayIso];
	const next = {
		...current,
		completedPages: Array.from(pageSet).sort((a, b) => a - b),
		completedDayDates: nextDates,
		lastReadPage: target.endPage
	};
	saveKhatamPlanState(next);
	return next;
}
function useKhatamPlanner() {
	const [state, setState] = (0, import_react.useState)(() => loadKhatamPlanState());
	(0, import_react.useEffect)(() => {
		const sync = () => setState(loadKhatamPlanState());
		window.addEventListener(SYNC_EVENT, sync);
		return () => window.removeEventListener(SYNC_EVENT, sync);
	}, []);
	return {
		state,
		target: computeKhatamTodayTarget(state),
		setGoalDays: (0, import_react.useCallback)((days, resetProgress = false) => {
			const clamped = Math.max(7, Math.min(365, Math.round(days)));
			const prev = loadKhatamPlanState();
			const next = resetProgress ? createDefaultKhatamState(clamped) : {
				...prev,
				active: true,
				targetDays: clamped,
				startDateIso: toLocalIsoDate()
			};
			saveKhatamPlanState(next);
			setState(next);
		}, []),
		completePage: (0, import_react.useCallback)((page) => {
			setState(markKhatamPageRead(page));
		}, []),
		completeTodayPortion: (0, import_react.useCallback)(() => {
			setState(markKhatamTodayComplete());
		}, []),
		resetPlan: (0, import_react.useCallback)((days) => {
			const next = createDefaultKhatamState(days ?? loadKhatamPlanState().targetDays);
			saveKhatamPlanState(next);
			setState(next);
		}, [])
	};
}
// src/services/dailyHabitsEngine.ts
function getTodayLocalKey(now = /* @__PURE__ */ new Date()) {
	return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}
var GUIDED_ADHKAR_ITEMS = [
	{
		id: "adhkar_kursi",
		period: "both",
		title: "Ayat al-Kursi",
		arabic: "ٱللَّهُ لَآ إِلَـٰهَ إِلَّا هُوَ ٱلْحَىُّ ٱلْقَيُّومُ ۚ لَا تَأْخُذُهُۥ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُۥ مَا فِى ٱلسَّمَـٰوَٰتِ وَمَا فِى ٱلْأَرْضِ ۗ مَن ذَا ٱلَّذِى يَشْفَعُ عِندَهُۥٓ إِلَّا بِإِذْنِهِۦ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَىْءٍ مِّنْ عِلْمِهِۦٓ إِلَّا بِمَا شَآءَ ۚ وَسِعَ كُرْسِيُّهُ ٱلسَّمَـٰوَٰتِ وَٱلْأَرْضَ ۖ وَلَا يَـُٔودُهُۥ حِفْظُهُمَا ۚ وَهُوَ ٱلْعَلِىُّ ٱلْعَظِيمُ",
		transliteration: "Allahu la ilaha illa Huwal-Hayyul-Qayyum. La ta’khudhuhu sinatun wa la nawm...",
		translations: {
			en: "Allah — there is no deity except Him, the Ever-Living, the Sustainer of all existence. Neither drowsiness overtakes Him nor sleep. To Him belongs whatever is in the heavens and whatever is on the earth.",
			hi: "अल्लाह के सिवा कोई माबूद नहीं, वह हमेशा ज़िंदा और सबका थामने वाला है। न उसे ऊँघ आती है और न नींद।",
			hinglish: "Allah ke siwa koi mabood nahi, woh hamesha zinda aur sabko thaamne wala hai. Na use oongh aati hai na neend.",
			ur: "اللہ کے سوا کوئی معبود نہیں، وہ ہمیشہ زندہ اور سب کو تھامنے والا ہے۔ نہ اسے اونگھ آتی ہے اور نہ نیند۔"
		},
		targetCount: 1,
		virtue: "Whoever recites it in the morning is protected until evening, and in the evening until morning.",
		source: "Al-Baqarah 2:255 · Al-Hakim (Sahih)",
		audioSurah: 2,
		audioAyah: 255,
		audioGlobalAyah: 262
	},
	{
		id: "adhkar_ikhlas",
		period: "both",
		title: "Surah Al-Ikhlas",
		arabic: "قُلْ هُوَ ٱللَّهُ أَحَدٌ ۝ ٱللَّهُ ٱلصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُن لَّهُۥ كُفُوًا أَحَدٌ",
		transliteration: "Qul Huwallahu Ahad. Allahus-Samad. Lam yalid wa lam yulad. Wa lam yakun lahu kufuwan ahad.",
		translations: {
			en: "Say, “He is Allah, the One. Allah, the Eternal Refuge. He neither begets nor is born, nor is there to Him any equivalent.”",
			hi: "कह दो: वह अल्लाह एक है। अल्लाह बेनियाज़ है। न उसने किसी को जना और न वह जना गया, और न कोई उसके बराबर है।",
			hinglish: "Kah do: Woh Allah ek hai. Allah beniyaaz hai. Na usne kisi ko jana na woh jana gaya, aur koi uske barabar nahi.",
			ur: "کہہ دیجیے: وہ اللہ ایک ہے۔ اللہ بے نیاز ہے۔ نہ اس نے کسی کو جنا اور نہ وہ جنا گیا، اور کوئی اس کا ہمسر نہیں۔"
		},
		targetCount: 3,
		virtue: "Reciting Al-Ikhlas, Al-Falaq, and An-Nas 3 times morning and evening suffices you against every harm.",
		source: "Sunan Abi Dawud 5082 · Jami` at-Tirmidhi 3575",
		audioSurah: 112,
		audioAyah: 1,
		audioGlobalAyah: 6222
	},
	{
		id: "adhkar_falaq",
		period: "both",
		title: "Surah Al-Falaq",
		arabic: "قُلْ أَعُوذُ بِرَبِّ ٱلْفَلَقِ ۝ مِن شَرِّ مَا خَلَقَ ۝ وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ ۝ وَمِن شَرِّ ٱلنَّفَّـٰثَـٰتِ فِى ٱلْعُقَدِ ۝ وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ",
		transliteration: "Qul a’udhu bi Rabbil-falaq. Min sharri ma khalaq. Wa min sharri ghasiqin idha waqab. Wa min sharrin-naffathati fil-’uqad. Wa min sharri hasidin idha hasad.",
		translations: {
			en: "Say, “I seek refuge in the Lord of daybreak, from the evil of that which He created, and from the evil of darkness when it settles, and from the evil of the blowers in knots, and from the evil of an envier when he envies.”",
			hi: "कह दो: मैं सुबह के रब की पनाह माँगता हूँ, हर उस चीज़ के शर से जो उसने पैदा की, और हसद करने वाले के शर से जब वह हसद करे।",
			hinglish: "Kah do: Main subah ke Rabb ki panaah maangta hoon har us cheez ke sharr se jo Usne paida ki, aur hasad karne wale ke sharr se.",
			ur: "کہہ دیجیے: میں صبح کے رب کی پناہ مانگتا ہوں، ہر اس چیز کے شر سے جو اس نے پیدا کی، اور حسد کرنے والے کے شر سے۔"
		},
		targetCount: 3,
		virtue: "Part of the Mu’awwidhat shield for morning and evening protection.",
		source: "Sunan Abi Dawud 5082 · Sahih",
		audioSurah: 113,
		audioAyah: 1,
		audioGlobalAyah: 6226
	},
	{
		id: "adhkar_nas",
		period: "both",
		title: "Surah An-Nas",
		arabic: "قُلْ أَعُوذُ بِرَبِّ ٱلنَّاسِ ۝ مَلِكِ ٱلنَّاسِ ۝ إِلَـٰهِ ٱلنَّاسِ ۝ مِن شَرِّ ٱلْوَسْوَاسِ ٱلْخَنَّاسِ ۝ ٱلَّذِى يُوَسْوِسُ فِى صُدُورِ ٱلنَّاسِ ۝ مِنَ ٱلْجِنَّةِ وَٱلنَّاسِ",
		transliteration: "Qul a’udhu bi Rabbin-nas. Malikin-nas. Ilahin-nas. Min sharril-waswasil-khannas. Alladhi yuwaswisu fi sudurin-nas. Minal-jinnati wan-nas.",
		translations: {
			en: "Say, “I seek refuge in the Lord of mankind, the Sovereign of mankind, the God of mankind, from the evil of the retreating whisperer who whispers into the breasts of mankind — from among the jinn and mankind.”",
			hi: "कह दो: मैं लोगों के रब, लोगों के बादशाह, लोगों के माबूद की पनाह माँगता हूँ वसवसा डालने वाले के शर से।",
			hinglish: "Kah do: Main logon ke Rabb, logon ke Badshah, logon ke Mabood ki panaah maangta hoon waswasa daalne wale ke sharr se.",
			ur: "کہہ دیجیے: میں لوگوں کے رب، لوگوں کے بادشاہ، لوگوں کے معبود کی پناہ مانگتا ہوں وسوسہ ڈالنے والے کے شر سے۔"
		},
		targetCount: 3,
		virtue: "Completes the three protective Surahs for serene heart and mind.",
		source: "Sunan Abi Dawud 5082 · Sahih",
		audioSurah: 114,
		audioAyah: 1,
		audioGlobalAyah: 6231
	},
	{
		id: "adhkar_bismillah_shield",
		period: "both",
		title: "Protection in Allah’s Name",
		arabic: "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ",
		transliteration: "Bismillahil-ladhi la yadurru ma’asmihi shay’un fil-ardi wa la fis-sama’i wa Huwas-Sami’ul-Alim",
		translations: {
			en: "In the Name of Allah, with Whose Name nothing on earth or in the heavens can cause harm, and He is the All-Hearing, the All-Knowing.",
			hi: "अल्लाह के नाम के साथ जिसके नाम की बरकत से ज़मीन और आसमान की कोई चीज़ नुक़सान नहीं पहुँचा सकती।",
			hinglish: "Allah ke naam ke saath jiske naam ki barkat se zameen aur aasman ki koi cheez nuksaan nahi pahuncha sakti.",
			ur: "اللہ کے نام کے ساتھ جس کے نام کی برکت سے زمین اور آسمان میں کوئی چیز نقصان نہیں پہنچا سکتی۔"
		},
		targetCount: 3,
		virtue: "No sudden affliction will strike whoever says this 3 times in the morning and evening.",
		source: "Sunan Abi Dawud 5088 · Jami` at-Tirmidhi 3388",
		linkedDuaId: "dua_morning_protection"
	},
	{
		id: "adhkar_morning_ridha",
		period: "morning",
		title: "Contentment with Allah",
		arabic: "رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ نَبِيًّا",
		transliteration: "Raditu billahi Rabban, wa bil-Islami dinan, wa bi Muhammadin sallallahu ‘alayhi wa sallama Nabiyya",
		translations: {
			en: "I am pleased with Allah as my Lord, with Islam as my religion, and with Muhammad ﷺ as my Prophet.",
			hi: "मैं अल्लाह के रब होने, इस्लाम के दीन होने और मुहम्मद ﷺ के नबी होने पर राज़ी हूँ।",
			hinglish: "Main Allah ke Rabb hone, Islam ke deen hone aur Muhammad ﷺ ke Nabi hone par raazi hoon.",
			ur: "میں اللہ کے رب ہونے، اسلام کے دین ہونے اور محمد ﷺ کے نبی ہونے پر راضی ہوں۔"
		},
		targetCount: 3,
		virtue: "Allah has promised to please on the Day of Resurrection whoever says this 3 times morning and evening.",
		source: "Sunan Abi Dawud 5072 · Ahmad (Hasan)",
		linkedDuaId: "dua_morning_gratitude"
	},
	{
		id: "adhkar_evening_sayyid",
		period: "evening",
		title: "Sayyid al-Istighfar (Master Supplication)",
		arabic: "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَٰهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَىٰ عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ",
		transliteration: "Allahumma Anta Rabbi la ilaha illa Anta, khalaqtani wa ana ‘abduka, wa ana ‘ala ‘ahdika wa wa’dika mastata’tu, a’udhu bika min sharri ma sana’tu, abu’u laka bini’matika ‘alayya wa abu’u bidhanbi faghfir li fa’innahu la yaghfirudh-dhunuba illa Anta.",
		translations: {
			en: "O Allah, You are my Lord, none has the right to be worshipped except You. You created me and I am Your servant... I acknowledge Your favor upon me and I acknowledge my sin, so forgive me, for none forgives sins except You.",
			hi: "ऐ अल्लाह! तू मेरा रब है, तेरे सिवा कोई माबूद नहीं। तूने मुझे पैदा किया और मैं तेरा बंदा हूँ... मुझे बख़्श दे क्योंकि तेरे सिवा गुनाह कोई नहीं बख़्श सकता।",
			hinglish: "Ai Allah! Tu mera Rabb hai, Tere siwa koi mabood nahi. Mujhe bakhsh de kyunki Tere siwa gunaah koi nahi bakhsh sakta.",
			ur: "اے اللہ! تو میرا رب ہے، تیرے سوا کوئی معبود نہیں۔ مجھے بخش دے کیونکہ تیرے سوا گناہ کوئی نہیں بخش سکتا۔"
		},
		targetCount: 1,
		virtue: "Whoever recites it with conviction in the evening and morning receives immense mercy and forgiveness.",
		source: "Sahih al-Bukhari 6306",
		linkedDuaId: "dua_morning_protection"
	}
];
function getAdhkarDeck(period) {
	return GUIDED_ADHKAR_ITEMS.filter((item) => item.period === "both" || item.period === period);
}
var ADHKAR_STORAGE_KEY = "ilmizo_guided_adhkar_progress_v1";
function loadDailyAdhkarProgress(now = /* @__PURE__ */ new Date()) {
	const todayKey = getTodayLocalKey(now);
	const empty = {
		dateKey: todayKey,
		morning: {},
		evening: {}
	};
	if (typeof localStorage === "undefined") return empty;
	try {
		const raw = localStorage.getItem(ADHKAR_STORAGE_KEY);
		if (!raw) return empty;
		const parsed = JSON.parse(raw);
		if (parsed.dateKey !== todayKey) return empty;
		return {
			dateKey: todayKey,
			morning: parsed.morning && typeof parsed.morning === "object" ? parsed.morning : {},
			evening: parsed.evening && typeof parsed.evening === "object" ? parsed.evening : {}
		};
	} catch {
		return empty;
	}
}
function saveDailyAdhkarProgress(progress) {
	if (typeof localStorage === "undefined") return;
	try {
		localStorage.setItem(ADHKAR_STORAGE_KEY, JSON.stringify(progress));
	} catch {}
}
function getAdhkarCompletionStats(period, progress) {
	const deck = getAdhkarDeck(period);
	const bucket = progress[period] || {};
	const completedCount = deck.filter((item) => (bucket[item.id] || 0) >= item.targetCount).length;
	return {
		completedCount,
		totalCount: deck.length,
		isComplete: deck.length > 0 && completedCount === deck.length
	};
}
function resolveSmartTimeContext(now, adhkarProgress, lastRead) {
	const day = now.getDay();
	const mins = now.getHours() * 60 + now.getMinutes();
	if (day === 5 && mins >= 300 && mins < 1140) return {
		id: "friday_kahf",
		kicker: "Jumu’ah Barakah",
		title: "Surah Al-Kahf & Friday Sunnahs",
		subtitle: "Illuminates a light between this Friday and the next — play or read in one tap.",
		primaryLabel: "Play Al-Kahf",
		secondaryLabel: "Friday Hub",
		primaryAction: {
			type: "play_surah",
			surahNumber: 18
		},
		secondaryAction: {
			type: "special_module",
			moduleId: "friday_hub"
		}
	};
	if (mins >= 270 && mins < 690) {
		const stats = getAdhkarCompletionStats("morning", adhkarProgress);
		return {
			id: "morning_adhkar",
			kicker: "Morning Sunnah",
			title: "Morning Adhkar Shield",
			subtitle: stats.isComplete ? "Alhamdulillah — all morning Adhkar completed for today." : "Start your day with Ayat al-Kursi, the 3 Quls, and prophetic protection.",
			progressLabel: `${stats.completedCount}/${stats.totalCount} done`,
			primaryLabel: stats.isComplete ? "Review Adhkar" : "Start Adhkar",
			secondaryLabel: "Surah Yasin",
			primaryAction: {
				type: "guided_adhkar",
				period: "morning"
			},
			secondaryAction: {
				type: "open_surah",
				surahNumber: 36,
				ayahNumber: 1
			}
		};
	}
	if (mins >= 690 && mins < 1020) return {
		id: "midday_dhikr",
		kicker: "Midday Pause",
		title: "Two-Minute Dhikr & Quran",
		subtitle: `Reset your heart between Dhuhr & Asr — continue ${lastRead.surahName} ${lastRead.surahNumber}:${lastRead.ayahNumber} or recite 33x Tasbih.`,
		primaryLabel: "Open Tasbih",
		secondaryLabel: "Resume Quran",
		primaryAction: {
			type: "route",
			route: "tasbih"
		},
		secondaryAction: {
			type: "open_surah",
			surahNumber: lastRead.surahNumber || 1,
			ayahNumber: lastRead.ayahNumber || 1
		}
	};
	if (mins >= 1020 && mins < 1230) {
		const stats = getAdhkarCompletionStats("evening", adhkarProgress);
		return {
			id: "evening_adhkar",
			kicker: "Evening Sunnah",
			title: "Evening Adhkar & Gratitude",
			subtitle: stats.isComplete ? "Alhamdulillah — evening Adhkar completed with peace." : "Close the afternoon with Sayyid al-Istighfar and protective evening Adhkar.",
			progressLabel: `${stats.completedCount}/${stats.totalCount} done`,
			primaryLabel: stats.isComplete ? "Review Adhkar" : "Start Adhkar",
			secondaryLabel: "Tasbih",
			primaryAction: {
				type: "guided_adhkar",
				period: "evening"
			},
			secondaryAction: {
				type: "route",
				route: "tasbih"
			}
		};
	}
	return {
		id: "night_mulk",
		kicker: "Before Sleep Sunnah",
		title: "Surah Al-Mulk (Surah 67)",
		subtitle: "The nightly protector — 30 Ayahs before sleep brings serenity and blessing.",
		primaryLabel: "Read Al-Mulk",
		secondaryLabel: "Sleep Duas",
		primaryAction: {
			type: "open_surah",
			surahNumber: 67,
			ayahNumber: 1
		},
		secondaryAction: {
			type: "duas_category",
			categoryId: "sleep"
		}
	};
}
var SEARCHABLE_TOOLS = [
	{
		id: "tool_morning_adhkar",
		title: "Guided Morning Adhkar",
		subtitle: "Daily Sunnah · 6 verified supplications with tap counter",
		keywords: [
			"morning",
			"adhkar",
			"azkar",
			"subah",
			"fajr",
			"protection",
			"dua"
		],
		action: {
			type: "guided_adhkar",
			period: "morning"
		}
	},
	{
		id: "tool_evening_adhkar",
		title: "Guided Evening Adhkar",
		subtitle: "Daily Sunnah · Evening protection & Sayyid al-Istighfar",
		keywords: [
			"evening",
			"adhkar",
			"azkar",
			"shaam",
			"maghrib",
			"asr",
			"istighfar"
		],
		action: {
			type: "guided_adhkar",
			period: "evening"
		}
	},
	{
		id: "tool_friday_hub",
		title: "Friday (Jummah) Hub",
		subtitle: "One-tap Surah Al-Kahf, First/Last 10 Ayahs & Salawat",
		keywords: [
			"friday",
			"jummah",
			"jumuah",
			"kahf",
			"salawat",
			"durood"
		],
		action: {
			type: "special_module",
			moduleId: "friday_hub"
		}
	},
	{
		id: "tool_tasbih",
		title: "Tasbih & Dhikr Counter",
		subtitle: "Tasbihat Fatima 33-33-34, Istighfar & Salawat presets",
		keywords: [
			"tasbih",
			"tasbeeh",
			"dhikr",
			"zikr",
			"subhanallah",
			"alhamdulillah",
			"counter"
		],
		action: {
			type: "route",
			route: "tasbih"
		}
	},
	{
		id: "tool_qibla",
		title: "Qibla Compass",
		subtitle: "Live Kaaba direction & distance finder",
		keywords: [
			"qibla",
			"compass",
			"kaaba",
			"direction",
			"makkah"
		],
		action: {
			type: "route",
			route: "qibla"
		}
	},
	{
		id: "tool_salah",
		title: "Salah Times & Tracker",
		subtitle: "Daily 5 prayers, Azan reminders & Wudu guide",
		keywords: [
			"salah",
			"namaz",
			"prayer",
			"fajr",
			"dhuhr",
			"asr",
			"maghrib",
			"isha",
			"wudu"
		],
		action: {
			type: "route",
			route: "salah"
		}
	},
	{
		id: "tool_hifz",
		title: "Hifz Mastery Studio",
		subtitle: "Memorization tracker, active recall blur & revision queue",
		keywords: [
			"hifz",
			"memorize",
			"memorization",
			"revision",
			"surah"
		],
		action: {
			type: "route",
			route: "hifz"
		}
	},
	{
		id: "tool_car_drive",
		title: "Car Drive Quran Mode",
		subtitle: "Hands-free oversized Surah player & sleep timer",
		keywords: [
			"car",
			"drive",
			"audio",
			"listen",
			"commute",
			"sleep timer"
		],
		action: {
			type: "special_module",
			moduleId: "car_drive"
		}
	},
	{
		id: "tool_calendar",
		title: "Islamic Hijri Calendar",
		subtitle: "Hijri dates, Ramadan & fasting sunnahs",
		keywords: [
			"calendar",
			"hijri",
			"ramadan",
			"eid",
			"fasting",
			"date"
		],
		action: {
			type: "route",
			route: "calendar"
		}
	},
	{
		id: "tool_books",
		title: "Islamic Books Library",
		subtitle: "Curated Islamic books & authentic study reads",
		keywords: [
			"books",
			"library",
			"read",
			"hadith",
			"seerah"
		],
		action: {
			type: "route",
			route: "books"
		}
	},
	{
		id: "tool_reminder_cards",
		title: "Islamic Reminder Cards",
		subtitle: "Create shareable Ayah & Dua wallpaper cards",
		keywords: [
			"cards",
			"reminder",
			"share",
			"quote",
			"wallpaper"
		],
		action: {
			type: "special_module",
			moduleId: "reminder_cards"
		}
	},
	{
		id: "tool_settings",
		title: "App Settings & Offline Manager",
		subtitle: "Language, reciter, script style & offline downloads",
		keywords: [
			"settings",
			"offline",
			"language",
			"theme",
			"dark",
			"reciter",
			"font"
		],
		action: {
			type: "route",
			route: "more"
		}
	}
];
var GLOBAL_QUICK_CHIPS = [
	{
		id: "chip_kursi",
		kind: "ayah_jump",
		title: "Ayat al-Kursi (2:255)",
		subtitle: "Surah Al-Baqarah · Ayah 255",
		action: {
			type: "open_surah",
			surahNumber: 2,
			ayahNumber: 255
		}
	},
	{
		id: "chip_kahf",
		kind: "surah",
		title: "Surah Al-Kahf",
		subtitle: "Surah 18 · 110 Ayahs",
		action: {
			type: "open_surah",
			surahNumber: 18,
			ayahNumber: 1
		}
	},
	{
		id: "chip_mulk",
		kind: "surah",
		title: "Surah Al-Mulk",
		subtitle: "Surah 67 · Before Sleep",
		action: {
			type: "open_surah",
			surahNumber: 67,
			ayahNumber: 1
		}
	},
	{
		id: "chip_morning",
		kind: "tool",
		title: "Morning Adhkar",
		subtitle: "Guided tap-to-count session",
		action: {
			type: "guided_adhkar",
			period: "morning"
		}
	},
	{
		id: "chip_tasbih",
		kind: "tool",
		title: "Tasbih Counter",
		subtitle: "33-33-34 & presets",
		action: {
			type: "route",
			route: "tasbih"
		}
	},
	{
		id: "chip_qibla",
		kind: "tool",
		title: "Qibla Compass",
		subtitle: "Kaaba direction",
		action: {
			type: "route",
			route: "qibla"
		}
	}
];
function runGlobalQuickSearch(rawQuery, language = "en") {
	const q = rawQuery.trim();
	const qLower = q.toLowerCase();
	if (!qLower) return {
		ayahJump: [],
		surahs: [],
		duas: [],
		tools: [],
		lessons: []
	};
	const ayahJump = [];
	const refMatch = q.match(/^(\d{1,3})\s*[:.\-\s]\s*(\d{1,3})$/);
	if (refMatch) {
		const sNum = Number(refMatch[1]);
		const aNum = Number(refMatch[2]);
		const meta = ALL_114_SURAHS.find((s) => s.number === sNum);
		if (meta && aNum >= 1 && aNum <= meta.ayahCount) ayahJump.push({
			id: `jump_${sNum}_${aNum}`,
			kind: "ayah_jump",
			title: `Jump to ${meta.nameTranslit} ${sNum}:${aNum}`,
			subtitle: `${meta.nameEnglish} · Ayah ${aNum} of ${meta.ayahCount}`,
			arabic: meta.nameArabic,
			action: {
				type: "open_surah",
				surahNumber: sNum,
				ayahNumber: aNum
			}
		});
	} else if (qLower.includes("kursi") || qLower.includes("2:255")) ayahJump.push({
		id: "jump_2_255",
		kind: "ayah_jump",
		title: "Ayat al-Kursi · Al-Baqarah 2:255",
		subtitle: "The Greatest Verse in the Quran",
		arabic: "آيَةُ الكُرْسِيّ",
		action: {
			type: "open_surah",
			surahNumber: 2,
			ayahNumber: 255
		}
	});
	return {
		ayahJump,
		surahs: ALL_114_SURAHS.filter((s) => {
			return String(s.number) === qLower || String(s.number).startsWith(qLower) || s.nameTranslit.toLowerCase().includes(qLower) || s.nameEnglish.toLowerCase().includes(qLower) || s.nameArabic.includes(q);
		}).slice(0, 6).map((s) => ({
			id: `surah_${s.number}`,
			kind: "surah",
			title: `${s.number}. ${s.nameTranslit}`,
			subtitle: `${s.nameEnglish} · ${s.ayahCount} Ayahs · ${s.revelationType}`,
			arabic: s.nameArabic,
			action: {
				type: "open_surah",
				surahNumber: s.number,
				ayahNumber: 1
			}
		})),
		duas: VERIFIED_DUAS.filter((d) => {
			const localTrans = d.translations[language] || d.translations.en;
			return d.title.toLowerCase().includes(qLower) || d.transliteration.toLowerCase().includes(qLower) || d.translations.en.toLowerCase().includes(qLower) || localTrans.toLowerCase().includes(qLower) || d.category.toLowerCase().includes(qLower);
		}).slice(0, 5).map((d) => ({
			id: `dua_${d.id}`,
			kind: "dua",
			title: d.title,
			subtitle: (d.translations[language] || d.translations.en).slice(0, 88),
			arabic: d.arabic.slice(0, 42),
			action: {
				type: "open_dua",
				duaId: d.id,
				queryTitle: d.title
			}
		})),
		tools: SEARCHABLE_TOOLS.filter((tool) => tool.title.toLowerCase().includes(qLower) || tool.subtitle.toLowerCase().includes(qLower) || tool.keywords.some((k) => k.includes(qLower) || qLower.includes(k))).slice(0, 5).map((tool) => ({
			id: tool.id,
			kind: "tool",
			title: tool.title,
			subtitle: tool.subtitle,
			action: tool.action
		})),
		lessons: ISLAMIC_LESSONS.filter((l) => l.title.toLowerCase().includes(qLower) || l.subtitle.toLowerCase().includes(qLower) || l.category.toLowerCase().includes(qLower)).slice(0, 4).map((l) => ({
			id: `lesson_${l.id}`,
			kind: "lesson",
			title: l.title,
			subtitle: `${l.category} · ${l.durationMin} min read`,
			action: {
				type: "route",
				route: "lessons"
			}
		}))
	};
}
var RECENT_SEARCHES_KEY = "ilmizo_global_recent_searches_v1";
function loadRecentSearches() {
	if (typeof localStorage === "undefined") return [];
	try {
		const raw = localStorage.getItem(RECENT_SEARCHES_KEY);
		if (!raw) return [];
		const parsed = JSON.parse(raw);
		return Array.isArray(parsed) ? parsed.slice(0, 6) : [];
	} catch {
		return [];
	}
}
function saveRecentSearch(item) {
	const next = [item, ...loadRecentSearches().filter((x) => x.id !== item.id)].slice(0, 6);
	if (typeof localStorage !== "undefined") try {
		localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(next));
	} catch {}
	return next;
}
function clearRecentSearches() {
	if (typeof localStorage === "undefined") return;
	try {
		localStorage.removeItem(RECENT_SEARCHES_KEY);
	} catch {}
}
var DAILY_QURAN_GOAL_KEY = "ilmizo_daily_quran_goal_v1";
function loadDailyQuranGoal() {
	if (typeof localStorage === "undefined") return 10;
	try {
		const raw = Number(localStorage.getItem(DAILY_QURAN_GOAL_KEY));
		if (raw === 10 || raw === 20 || raw === 50) return raw;
		return 10;
	} catch {
		return 10;
	}
}
function saveDailyQuranGoal(goal) {
	if (typeof localStorage === "undefined") return;
	try {
		localStorage.setItem(DAILY_QURAN_GOAL_KEY, String(goal));
	} catch {}
}
// src/components/adult/GlobalQuickSearchSheet.tsx
var GlobalQuickSearchSheet = ({ open, onClose, language, onSelectResult }) => {
	const [query, setQuery] = (0, import_react.useState)("");
	const [recentItems, setRecentItems] = (0, import_react.useState)(() => loadRecentSearches());
	const inputRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		if (open) {
			setRecentItems(loadRecentSearches());
			const timer = window.setTimeout(() => {
				inputRef.current?.focus();
			}, 120);
			return () => window.clearTimeout(timer);
		} else setQuery("");
	}, [open]);
	const results = (0, import_react.useMemo)(() => runGlobalQuickSearch(query, language), [query, language]);
	const hasQuery = query.trim().length > 0;
	const totalCount = results.ayahJump.length + results.surahs.length + results.duas.length + results.tools.length + results.lessons.length;
	const handlePick = (item) => {
		triggerSelectionHaptic();
		const updated = saveRecentSearch(item);
		setRecentItems(updated);
		onClose();
		onSelectResult(item);
	};
	const renderGroup = (label, items, IconComp) => {
		if (items.length === 0) return null;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-1.5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-extrabold text-[var(--text-secondary)] px-1",
				children: label
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] divide-y divide-[var(--divider)] overflow-hidden",
				children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => handlePick(item),
					className: "w-full min-h-[56px] px-3.5 py-2.5 text-left flex items-center justify-between gap-3 hover:bg-emerald-950/[0.03] dark:hover:bg-white/[0.04] active:scale-[0.99] transition",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3 min-w-0 flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-9 h-9 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-900/10 dark:border-amber-400/20 text-[#14532D] dark:text-amber-300 flex items-center justify-center shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconComp, { className: "w-4 h-4" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-extrabold text-[var(--text-primary)] truncate",
								children: item.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-[var(--text-secondary)] truncate mt-0.5",
								children: item.subtitle
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 shrink-0",
						children: [item.arabic && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							dir: "rtl",
							className: "font-arabic-uthmani text-base text-[#14532D] dark:text-amber-200 max-w-[96px] truncate",
							children: item.arabic
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4 text-[var(--text-muted)] shrink-0" })]
					})]
				}, item.id))
			})]
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BottomSheet, {
		open,
		onClose,
		title: "Quick Search",
		subtitle: "Jump to any Surah, Ayah (e.g. 2:255), Dua, or daily worship tool.",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-4 pb-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-4 h-4 text-[#14532D] dark:text-amber-300 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						ref: inputRef,
						type: "text",
						value: query,
						onChange: (e) => setQuery(e.target.value),
						placeholder: "Try Al-Kahf, 2:255, Morning Adhkar, Tasbih, Qibla…",
						"aria-label": "Search Surahs, Duas, Ayahs, and Tools",
						className: "w-full min-h-[48px] rounded-2xl ilmizo-input pl-10 pr-10 py-2.5 text-sm font-semibold"
					}),
					query && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => {
							triggerLightHaptic();
							setQuery("");
							inputRef.current?.focus();
						},
						"aria-label": "Clear search",
						className: "w-9 h-9 rounded-full text-[var(--text-muted)] hover:text-[var(--text-primary)] flex items-center justify-center absolute right-1.5 top-1/2 -translate-y-1/2",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
					})
				]
			}), !hasQuery ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-extrabold text-[var(--text-secondary)] px-1",
						children: "Popular Daily Jumps"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-2 gap-2",
						children: GLOBAL_QUICK_CHIPS.map((chip) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => handlePick(chip),
							className: "min-h-[54px] rounded-2xl bg-[var(--bg-elevated)] hover:bg-emerald-950/[0.04] dark:hover:bg-white/[0.06] border border-[var(--border-subtle)] px-3 py-2.5 text-left transition active:scale-[0.98]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-extrabold text-[var(--text-primary)] truncate",
								children: chip.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-[var(--text-secondary)] truncate mt-0.5",
								children: chip.subtitle
							})]
						}, chip.id))
					})]
				}), recentItems.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between px-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-extrabold text-[var(--text-secondary)]",
							children: "Recent"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								triggerLightHaptic();
								clearRecentSearches();
								setRecentItems([]);
							},
							className: "text-xs font-bold text-[#14532D] dark:text-amber-300 hover:underline",
							children: "Clear"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] divide-y divide-[var(--divider)] overflow-hidden",
						children: recentItems.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => handlePick(item),
							className: "w-full min-h-[48px] px-3.5 py-2 text-left flex items-center justify-between gap-2 hover:bg-emerald-950/[0.03] dark:hover:bg-white/[0.04] transition",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2.5 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-4 h-4 text-[var(--text-muted)] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-extrabold text-[var(--text-primary)] truncate",
										children: item.title
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-[var(--text-secondary)] truncate",
										children: item.subtitle
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4 text-[var(--text-muted)] shrink-0" })]
						}, `recent_${item.id}`))
					})]
				})]
			}) : totalCount === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 text-center space-y-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm font-extrabold text-[var(--text-primary)]",
					children: [
						"No matches for “",
						query.trim(),
						"”"
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-[var(--text-secondary)]",
					children: "Try a Surah name (Al-Mulk, Yasin), an Ayah reference (2:255), or a tool (Tasbih, Qibla, Morning Adhkar)."
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [
					renderGroup("Direct Ayah Jump", results.ayahJump, Sparkles),
					renderGroup("Surahs of the Quran", results.surahs, BookOpen),
					renderGroup("Worship Tools & Modes", results.tools, Compass),
					renderGroup("Verified Duas & Adhkar", results.duas, Heart),
					renderGroup("Islamic Lessons", results.lessons, GraduationCap)
				]
			})]
		})
	});
};
// src/components/adult/AdultHomeDashboard.tsx
var KHATAM_PRESETS = [
	{
		days: 30,
		label: "30 Days",
		desc: "1 Juz / day (~20 pages)"
	},
	{
		days: 60,
		label: "60 Days",
		desc: "½ Juz / day (~10 pages)"
	},
	{
		days: 90,
		label: "90 Days",
		desc: "Steady (~7 pages / day)"
	},
	{
		days: 180,
		label: "180 Days",
		desc: "Gentle (~4 pages / day)"
	}
];
function getFirstName(fullName) {
	const trimmed = (fullName || "").trim();
	if (!trimmed) return "Friend";
	return trimmed.split(/\s+/)[0];
}
function compactHijriLabel(label) {
	return label.replace(/Jumādá al-ākhirah|Jumada al-Akhirah|Jumada al-Thani/gi, "Jumada II").replace(/Jumādá al-ūlá|Jumada al-Ula|Jumada al-Awwal/gi, "Jumada I").replace(/Rabīʻ al-ākhir|Rabiʻ al-Thani|Rabi al-Thani/gi, "Rabi II").replace(/Rabīʻ al-awwal|Rabiʻ al-Awwal|Rabi al-Awwal/gi, "Rabi I").replace(/Dhū al-Ḥijjah|Dhu al-Hijjah/gi, "Dhul-Hijjah").replace(/Dhū al-Qaʻdah|Dhu al-Qadah/gi, "Dhul-Qadah").trim();
}
function resolveDisplayHijriDate(rawHijriLabel, now) {
	const cleaned = (rawHijriLabel || "").trim();
	if (cleaned && cleaned.length > 8) return compactHijriLabel(cleaned);
	try {
		return compactHijriLabel(new Intl.DateTimeFormat("en-u-ca-islamic-umalqura", {
			day: "numeric",
			month: "long",
			year: "numeric"
		}).format(now).replace(/\s*AH$/i, "") + " AH");
	} catch {
		return cleaned || "1448 AH";
	}
}
/**
* Golden Mihrab-Arch Mosque Emblem matching the Prayer Hero card reference
*/
var PrayerArchEmblem = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
	viewBox: "0 0 60 64",
	className: "w-11 h-12 sm:w-12 sm:h-13 shrink-0",
	"aria-hidden": "true",
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("defs", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
			id: "ilmizoMihrabFill",
			x1: "0",
			y1: "0",
			x2: "0",
			y2: "1",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
				offset: "0%",
				stopColor: "#165E38",
				stopOpacity: "0.95"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
				offset: "100%",
				stopColor: "#082417",
				stopOpacity: "0.98"
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
			id: "ilmizoMihrabGold",
			x1: "0",
			y1: "0",
			x2: "1",
			y2: "1",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
					offset: "0%",
					stopColor: "#FEF08A"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
					offset: "55%",
					stopColor: "#EAB308"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
					offset: "100%",
					stopColor: "#CA8A04"
				})
			]
		})] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M7 57 V28 C7 16 20 8 30 4 C40 8 53 16 53 28 V57 Z",
			fill: "url(#ilmizoMihrabFill)",
			stroke: "url(#ilmizoMihrabGold)",
			strokeWidth: "2.2"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M32 14.5 A5 5 0 1 1 26.8 19.6 A3.9 3.9 0 1 0 32 14.5 Z",
			fill: "#FEF08A"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "13",
			y: "31",
			width: "3.5",
			height: "23",
			rx: "1",
			fill: "#FDE68A",
			opacity: "0.92"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M12.5 31 L14.75 25 L17 31 Z",
			fill: "#F59E0B"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "43.5",
			y: "31",
			width: "3.5",
			height: "23",
			rx: "1",
			fill: "#FDE68A",
			opacity: "0.92"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M43 31 L45.25 25 L47.5 31 Z",
			fill: "#F59E0B"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M19 42 C19 31 41 31 41 42 Z",
			fill: "#22C55E",
			opacity: "0.4"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M19.5 42 C19.5 32 40.5 32 40.5 42",
			fill: "none",
			stroke: "#FDE68A",
			strokeWidth: "1.6"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "18",
			y: "42",
			width: "24",
			height: "12",
			rx: "1.5",
			fill: "#FEF3C7",
			opacity: "0.92"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M26 54 V46.5 C26 44 34 44 34 46.5 V54 Z",
			fill: "#0F3826"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M21 54 V48.5 C21 47 24 47 24 48.5 V54 Z",
			fill: "#0F3826",
			opacity: "0.7"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M36 54 V48.5 C36 47 39 47 39 48.5 V54 Z",
			fill: "#0F3826",
			opacity: "0.7"
		})
	]
});
/**
* Illuminated Open Golden Mushaf icon for Top 600 shortcut
*/
var Top600ShortcutIcon = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
	viewBox: "0 0 64 64",
	className: "w-10 h-10",
	"aria-hidden": "true",
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("defs", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
			id: "top600Cover",
			x1: "0",
			y1: "0",
			x2: "1",
			y2: "1",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
				offset: "0%",
				stopColor: "#166534"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
				offset: "100%",
				stopColor: "#0A291B"
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
			id: "top600Pages",
			x1: "0",
			y1: "0",
			x2: "0",
			y2: "1",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
				offset: "0%",
				stopColor: "#FFFBEB"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
				offset: "100%",
				stopColor: "#FDE68A"
			})]
		})] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "32",
			cy: "32",
			r: "24",
			fill: "#FEF3C7",
			opacity: "0.55"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M8 21 C15 17 25 17 32 22 C39 17 49 17 56 21 V48 C49 44 39 44 32 49 C25 44 15 44 8 48 Z",
			fill: "url(#top600Cover)",
			stroke: "#CA8A04",
			strokeWidth: "1.6",
			strokeLinejoin: "round"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M11 18 C17 15 26 15 32 20 C38 15 47 15 53 18 V44 C47 41 38 41 32 46 C26 41 17 41 11 44 Z",
			fill: "url(#top600Pages)",
			stroke: "#D97706",
			strokeWidth: "1.5",
			strokeLinejoin: "round"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
			x1: "32",
			y1: "20",
			x2: "32",
			y2: "46",
			stroke: "#B45309",
			strokeWidth: "1.5"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
			x1: "16",
			y1: "25",
			x2: "27",
			y2: "25",
			stroke: "#B45309",
			strokeWidth: "1.6",
			strokeLinecap: "round",
			opacity: "0.65"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
			x1: "16",
			y1: "30",
			x2: "27",
			y2: "30",
			stroke: "#B45309",
			strokeWidth: "1.6",
			strokeLinecap: "round",
			opacity: "0.55"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
			x1: "16",
			y1: "35",
			x2: "25",
			y2: "35",
			stroke: "#B45309",
			strokeWidth: "1.6",
			strokeLinecap: "round",
			opacity: "0.45"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
			x1: "37",
			y1: "25",
			x2: "48",
			y2: "25",
			stroke: "#B45309",
			strokeWidth: "1.6",
			strokeLinecap: "round",
			opacity: "0.65"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
			x1: "37",
			y1: "30",
			x2: "48",
			y2: "30",
			stroke: "#B45309",
			strokeWidth: "1.6",
			strokeLinecap: "round",
			opacity: "0.55"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
			x1: "37",
			y1: "35",
			x2: "46",
			y2: "35",
			stroke: "#B45309",
			strokeWidth: "1.6",
			strokeLinecap: "round",
			opacity: "0.45"
		})
	]
});
/**
* Stacked Emerald & Gold Islamic Books Library icon matching the 4x2 shortcut aesthetic
*/
var IslamicBooksShortcutIcon = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
	viewBox: "0 0 64 64",
	className: "w-10 h-10",
	"aria-hidden": "true",
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("defs", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
			id: "booksTopCover",
			x1: "0",
			y1: "0",
			x2: "1",
			y2: "1",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
				offset: "0%",
				stopColor: "#166534"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
				offset: "100%",
				stopColor: "#0A2E1B"
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
			id: "booksGoldSpine",
			x1: "0",
			y1: "0",
			x2: "1",
			y2: "1",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
					offset: "0%",
					stopColor: "#FEF08A"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
					offset: "55%",
					stopColor: "#F59E0B"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
					offset: "100%",
					stopColor: "#B45309"
				})
			]
		})] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "32",
			cy: "32",
			r: "24",
			fill: "#FEF3C7",
			opacity: "0.55"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "12",
			y: "38",
			width: "40",
			height: "11",
			rx: "3",
			fill: "url(#booksGoldSpine)",
			stroke: "#92400E",
			strokeWidth: "1.3"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "17",
			y: "40.5",
			width: "31",
			height: "6",
			rx: "1.5",
			fill: "#FFFBEB"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "15",
			y: "26",
			width: "37",
			height: "11",
			rx: "3",
			fill: "#15803D",
			stroke: "#0B3B21",
			strokeWidth: "1.3"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "20",
			y: "28.5",
			width: "28",
			height: "6",
			rx: "1.5",
			fill: "#FEF9E7"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "13",
			y: "14",
			width: "38",
			height: "11.5",
			rx: "3.2",
			fill: "url(#booksTopCover)",
			stroke: "#CA8A04",
			strokeWidth: "1.4"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
			x1: "20",
			y1: "15",
			x2: "20",
			y2: "24.5",
			stroke: "#FDE68A",
			strokeWidth: "1.6"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M35.5 17.5 A3 3 0 1 1 32.3 20.6 A2.3 2.3 0 1 0 35.5 17.5 Z",
			fill: "#FDE68A"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
			x1: "24",
			y1: "19.8",
			x2: "30",
			y2: "19.8",
			stroke: "#FDE68A",
			strokeWidth: "1.4",
			strokeLinecap: "round",
			opacity: "0.85"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
			x1: "39",
			y1: "19.8",
			x2: "46",
			y2: "19.8",
			stroke: "#FDE68A",
			strokeWidth: "1.4",
			strokeLinecap: "round",
			opacity: "0.85"
		})
	]
});
/**
* Compact Islamic Dome silhouette icon for section headers
*/
var MiniMosqueGlyph = ({ className = "w-5 h-5" }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
	viewBox: "0 0 32 32",
	className,
	fill: "currentColor",
	"aria-hidden": "true",
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M16 4 C16.6 5.4 17.5 6.4 17.5 7.4 C17.5 8.2 16.8 8.8 16 8.8 C15.2 8.8 14.5 8.2 14.5 7.4 C14.5 6.4 15.4 5.4 16 4 Z" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M9 17 C9 11.8 23 11.8 23 17 V26 H9 Z" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "4.5",
			y: "13",
			width: "2.8",
			height: "13",
			rx: "0.8"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M4.5 13 L5.9 9.5 L7.3 13 Z" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "24.7",
			y: "13",
			width: "2.8",
			height: "13",
			rx: "0.8"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M24.7 13 L26.1 9.5 L27.5 13 Z" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "3",
			y: "25.5",
			width: "26",
			height: "2.2",
			rx: "1"
		})
	]
});
/**
* Rich custom companion illustrations matching the Islamic Companions strip in the reference
*/
var CarDriveCompanionIcon = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
	viewBox: "0 0 56 56",
	className: "w-10 h-10",
	"aria-hidden": "true",
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M11 32 L15 21 C16 18.5 18.2 17 21 17 H35 C37.8 17 40 18.5 41 21 L45 32 Z",
			fill: "#14532D"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M17 28 L19.5 21.5 H36.5 L39 28 Z",
			fill: "#D1FAE5"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "9",
			y: "29",
			width: "38",
			height: "11",
			rx: "4",
			fill: "#0F3826"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "16.5",
			cy: "34.5",
			r: "2.2",
			fill: "#FDE68A"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "39.5",
			cy: "34.5",
			r: "2.2",
			fill: "#FDE68A"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "23",
			y: "33.5",
			width: "10",
			height: "2.2",
			rx: "1",
			fill: "#A7F3D0",
			opacity: "0.7"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "12",
			y: "39",
			width: "7",
			height: "5",
			rx: "2",
			fill: "#092418"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "37",
			y: "39",
			width: "7",
			height: "5",
			rx: "2",
			fill: "#092418"
		})
	]
});
var ReminderCardCompanionIcon = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
	viewBox: "0 0 56 56",
	className: "w-10 h-10",
	"aria-hidden": "true",
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "11",
			y: "13",
			width: "30",
			height: "34",
			rx: "5",
			fill: "#FEF3C7",
			stroke: "#D97706",
			strokeWidth: "1.6"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "11",
			y: "13",
			width: "30",
			height: "7",
			rx: "3.5",
			fill: "#D97706"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "18",
			cy: "26",
			r: "2",
			fill: "#15803D"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
			x1: "23",
			y1: "26",
			x2: "35",
			y2: "26",
			stroke: "#78350F",
			strokeWidth: "2",
			strokeLinecap: "round"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "18",
			cy: "33",
			r: "2",
			fill: "#15803D"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
			x1: "23",
			y1: "33",
			x2: "34",
			y2: "33",
			stroke: "#78350F",
			strokeWidth: "2",
			strokeLinecap: "round"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "18",
			cy: "40",
			r: "2",
			fill: "#15803D"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
			x1: "23",
			y1: "40",
			x2: "31",
			y2: "40",
			stroke: "#78350F",
			strokeWidth: "2",
			strokeLinecap: "round"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M35 37 L45 25 L48 28 L38 40 L33.5 41.5 Z",
			fill: "#F59E0B",
			stroke: "#92400E",
			strokeWidth: "1.2"
		})
	]
});
var ProphetsTreeCompanionIcon = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
	viewBox: "0 0 56 56",
	className: "w-10 h-10",
	"aria-hidden": "true",
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M25 36 H31 L33 49 H23 Z",
			fill: "#78350F"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M23 48 Q28 45 33 48",
			stroke: "#92400E",
			strokeWidth: "2",
			fill: "none"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "28",
			cy: "22",
			r: "11",
			fill: "#15803D"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "19",
			cy: "27",
			r: "8.5",
			fill: "#166534"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "37",
			cy: "27",
			r: "8.5",
			fill: "#166534"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "23",
			cy: "18",
			r: "7",
			fill: "#22C55E",
			opacity: "0.7"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "33",
			cy: "19",
			r: "6.5",
			fill: "#22C55E",
			opacity: "0.55"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "28",
			cy: "29",
			r: "8",
			fill: "#15803D"
		})
	]
});
var FridayMosqueCompanionIcon = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
	viewBox: "0 0 56 50",
	className: "w-10 h-9",
	"aria-hidden": "true",
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "8",
			y: "20",
			width: "3.5",
			height: "22",
			rx: "1",
			fill: "#EAB308"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M7.5 20 L9.75 14 L12 20 Z",
			fill: "#15803D"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "44.5",
			y: "20",
			width: "3.5",
			height: "22",
			rx: "1",
			fill: "#EAB308"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M44 20 L46.25 14 L48.5 20 Z",
			fill: "#15803D"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M16 30 C16 17 40 17 40 30 Z",
			fill: "#FDE68A",
			stroke: "#CA8A04",
			strokeWidth: "1.4"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M28 11 L28 17",
			stroke: "#CA8A04",
			strokeWidth: "1.6",
			strokeLinecap: "round"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "28",
			cy: "10",
			r: "1.8",
			fill: "#EAB308"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "13",
			y: "30",
			width: "30",
			height: "12",
			rx: "2",
			fill: "#FEF9E7",
			stroke: "#CA8A04",
			strokeWidth: "1.3"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M24 42 V34.5 C24 32 32 32 32 34.5 V42 Z",
			fill: "#14532D"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "6",
			y: "41.5",
			width: "44",
			height: "2.5",
			rx: "1.2",
			fill: "#15803D"
		})
	]
});
var AdultHomeDashboard = ({ user, hijriLabel, prayerTimings, activeSalahPrayers, activeHifzPlan, dailyVerseActivity, activeChild, childrenProfiles, onOpenAiVoiceCoach, onSelectMode, onSelectRoute, onOpenTop600, onContinueReading, onOpenSurahAyah, onOpenTodayInMushaf, onOpenSpecialModule, onOpenProfile, onOpenProgress, onOpenGuidedAdhkar, onOpenDuaCategory, onOpenDuaSearch, onPlaySurahDirectly, onToast, t }) => {
	const [globalSearchOpen, setGlobalSearchOpen] = (0, import_react.useState)(false);
	const [now, setNow] = (0, import_react.useState)(() => /* @__PURE__ */ new Date());
	(0, import_react.useEffect)(() => {
		const syncNow = () => setNow(/* @__PURE__ */ new Date());
		const timer = window.setInterval(syncNow, 15e3);
		const onVisibility = () => {
			if (document.visibilityState === "visible") syncNow();
		};
		window.addEventListener("focus", syncNow);
		document.addEventListener("visibilitychange", onVisibility);
		return () => {
			window.clearInterval(timer);
			window.removeEventListener("focus", syncNow);
			document.removeEventListener("visibilitychange", onVisibility);
		};
	}, []);
	const firstName = (0, import_react.useMemo)(() => getFirstName(user.name), [user.name]);
	const shell = (0, import_react.useMemo)(() => getAppShellLocaleLabels(user.language), [user.language]);
	const ui = (0, import_react.useMemo)(() => getDeepUiCopy(user.language), [user.language]);
	const displayHijri = (0, import_react.useMemo)(() => resolveDisplayHijriDate(hijriLabel, now), [hijriLabel, now]);
	const isFriday = now.getDay() === 5;
	const adhkarProgress = (0, import_react.useMemo)(() => loadDailyAdhkarProgress(now), [now]);
	const smartMoment = (0, import_react.useMemo)(() => resolveSmartTimeContext(now, adhkarProgress, user.lastRead), [
		now,
		adhkarProgress,
		user.lastRead
	]);
	(0, import_react.useEffect)(() => {
		const onKeyDown = (e) => {
			if (e.key === "/" && !globalSearchOpen && !(e.target instanceof HTMLInputElement) && !(e.target instanceof HTMLTextAreaElement)) {
				e.preventDefault();
				setGlobalSearchOpen(true);
			}
		};
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [globalSearchOpen]);
	const handleGlobalSearchSelect = (item) => {
		const act = item.action;
		if (act.type === "open_surah") {
			if (onOpenSurahAyah) onOpenSurahAyah(act.surahNumber, act.ayahNumber);
			else onContinueReading();
			return;
		}
		if (act.type === "guided_adhkar") {
			if (onOpenGuidedAdhkar) onOpenGuidedAdhkar(act.period);
			else onSelectRoute("duas");
			return;
		}
		if (act.type === "open_dua") {
			if (onOpenDuaSearch) onOpenDuaSearch(act.queryTitle);
			else onSelectRoute("duas");
			return;
		}
		if (act.type === "special_module") {
			onOpenSpecialModule(act.moduleId);
			return;
		}
		onSelectRoute(act.route);
	};
	const handleSmartPrimaryAction = () => {
		triggerSelectionHaptic();
		const act = smartMoment.primaryAction;
		if (act.type === "guided_adhkar") {
			if (onOpenGuidedAdhkar) onOpenGuidedAdhkar(act.period);
			else onSelectRoute("duas");
			return;
		}
		if (act.type === "play_surah") {
			if (onPlaySurahDirectly) onPlaySurahDirectly(act.surahNumber);
			else onOpenSurahAyah?.(act.surahNumber, 1);
			return;
		}
		if (act.type === "open_surah") {
			onOpenSurahAyah?.(act.surahNumber, act.ayahNumber);
			return;
		}
		onSelectRoute(act.route);
	};
	const handleSmartSecondaryAction = () => {
		triggerLightHaptic();
		const act = smartMoment.secondaryAction;
		if (act.type === "special_module") {
			onOpenSpecialModule(act.moduleId);
			return;
		}
		if (act.type === "open_surah") {
			onOpenSurahAyah?.(act.surahNumber, act.ayahNumber);
			return;
		}
		if (act.type === "duas_category") {
			if (onOpenDuaCategory) onOpenDuaCategory(act.categoryId);
			else onSelectRoute("duas");
			return;
		}
		onSelectRoute(act.route);
	};
	const computedPrayer = (0, import_react.useMemo)(() => computeNextPrayerState(prayerTimings, now, activeSalahPrayers), [
		prayerTimings,
		now,
		activeSalahPrayers
	]);
	const prayedTodayCount = [
		"Fajr",
		"Dhuhr",
		"Asr",
		"Maghrib",
		"Isha"
	].filter((p) => {
		const st = activeSalahPrayers[p];
		return st === "prayed_on_time" || st === "prayed";
	}).length;
	const { state: khatamState, target: khatamTarget, setGoalDays, completeTodayPortion, resetPlan } = useKhatamPlanner();
	const [goalSheetOpen, setGoalSheetOpen] = (0, import_react.useState)(false);
	const [customDays, setCustomDays] = (0, import_react.useState)(khatamState.targetDays);
	const dailyFocus = (0, import_react.useMemo)(() => computeDailyFocusProgress(dailyVerseActivity, activeHifzPlan?.dailyTargetAyahs ?? 5, getLocalDateKey(now)), [
		dailyVerseActivity,
		activeHifzPlan?.dailyTargetAyahs,
		now
	]);
	const totalMemorizedInSurah = activeHifzPlan?.memorizedAyahs ?? 0;
	const totalSurahAyahs = activeHifzPlan?.totalAyahs ?? 286;
	const handleMarkKhatamPortionDone = () => {
		triggerSuccessHaptic();
		completeTodayPortion();
		onToast?.(`MashaAllah! Logged Pages ${khatamTarget.startPage}–${khatamTarget.endPage} (${khatamTarget.pagesTargetToday}p) toward your Khatam.`);
	};
	const coreShortcuts = [
		{
			id: "quran",
			label: t("quran") || "Quran",
			icon: "quran_rehal",
			onClick: () => onSelectRoute("quran_list")
		},
		{
			id: "salah",
			label: t("salah") || "Salah",
			icon: "mosque_dome",
			onClick: () => onSelectRoute("salah")
		},
		{
			id: "qibla",
			label: "Qibla",
			icon: "kaaba",
			onClick: () => onSelectRoute("qibla")
		},
		{
			id: "duas",
			label: t("duas") || "Duas",
			icon: "dua_hands",
			onClick: () => onSelectRoute("duas")
		},
		{
			id: "hifz",
			label: t("hifz") || "Hifz",
			icon: "hifz_mushaf",
			onClick: () => onSelectRoute("hifz")
		},
		{
			id: "tasbih",
			label: "Tasbih",
			icon: "tasbih_beads",
			onClick: () => onSelectRoute("tasbih")
		},
		{
			id: "top600",
			label: "Top 600",
			customIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Top600ShortcutIcon, {}),
			onClick: onOpenTop600
		},
		{
			id: "books",
			label: "Books",
			customIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IslamicBooksShortcutIcon, {}),
			onClick: () => onSelectRoute("books")
		}
	];
	const companions = [
		{
			id: "friday_hub",
			title: "Friday Hub",
			badge: isFriday ? "Friday" : void 0,
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FridayMosqueCompanionIcon, {}),
			onClick: () => onOpenSpecialModule("friday_hub")
		},
		{
			id: "car_drive",
			title: "Car Drive Mode",
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CarDriveCompanionIcon, {}),
			onClick: () => onOpenSpecialModule("car_drive")
		},
		{
			id: "reminder_cards",
			title: "Reminder Cards",
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReminderCardCompanionIcon, {}),
			onClick: () => onOpenSpecialModule("reminder_cards")
		},
		{
			id: "names99",
			title: "99 Names",
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "w-10 h-10 rounded-full bg-gradient-to-br from-[#FEF08A] via-[#F59E0B] to-[#B45309] border-2 border-[#FEF9C3]/90 ring-1 ring-[#B45309]/50 text-[#5C2D05] text-base font-black flex items-center justify-center shadow-[0_3px_8px_rgba(180,83,9,0.35),inset_0_1px_2px_rgba(255,255,255,0.8)] tabular-nums",
				children: "99"
			}),
			onClick: () => onSelectRoute("names99")
		},
		{
			id: "seerah",
			title: "Seerah",
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Islamic3DIcon, {
				variant: "mosque_dome",
				size: "md"
			}),
			onClick: () => onSelectRoute("seerah")
		},
		{
			id: "prophets_tree",
			title: "Prophets Tree",
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProphetsTreeCompanionIcon, {}),
			onClick: () => onOpenSpecialModule("prophets_tree")
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "pb-[calc(1.75rem+env(safe-area-inset-bottom))] lg:pb-10 bg-[var(--bg-app)] text-[var(--text-primary)] min-h-full transition-colors",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative overflow-hidden bg-[#082B1D] text-white",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: "/assets/illustrations/adult_mosque_banner.webp",
						alt: "",
						"aria-hidden": "true",
						loading: "eager",
						decoding: "async",
						referrerPolicy: "no-referrer",
						className: "absolute inset-0 w-full h-full object-cover object-[54%_38%] scale-[1.03] brightness-105 contrast-[1.04] pointer-events-none select-none"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						"aria-hidden": "true",
						className: "absolute inset-0 pointer-events-none",
						style: { background: "linear-gradient(100deg, rgba(6,33,22,0.88) 0%, rgba(8,40,26,0.58) 44%, rgba(8,36,23,0.16) 76%, rgba(6,28,19,0.42) 100%), linear-gradient(180deg, rgba(5,25,17,0.55) 0%, rgba(5,25,17,0.08) 52%, rgba(7,31,20,0.45) 100%)" }
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
						viewBox: "0 0 36 36",
						"aria-hidden": "true",
						className: "w-7 h-7 absolute top-2.5 left-[46%] -translate-x-1/2 text-[#FEF3C7] opacity-90 drop-shadow-[0_0_10px_rgba(253,230,138,0.75)] pointer-events-none",
						fill: "currentColor",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M22.5 23.5 A10 10 0 1 1 14 7.5 A8.2 8.2 0 1 0 22.5 23.5 Z" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "relative z-10 px-4 pt-safe pb-12 max-w-5xl mx-auto",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
							className: "pt-2.5 space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "min-w-0",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
										className: "leading-tight",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "sr-only",
												children: [
													shell.greetingLine,
													" ",
													firstName
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												"aria-hidden": "true",
												className: "block text-[16px] sm:text-lg font-bold text-white/95 tracking-tight drop-shadow-[0_1px_3px_rgba(0,0,0,0.5)]",
												children: shell.greetingLine
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												"aria-hidden": "true",
												className: "inline-flex items-center gap-2 text-[25px] sm:text-[28px] font-extrabold text-[#FDE68A] tracking-tight leading-none mt-0.5 drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)]",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "truncate max-w-[165px]",
													children: firstName
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-8 h-[1.5px] rounded-full bg-gradient-to-r from-[#FDE68A]/90 to-transparent shrink-0" })]
											})
										]
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5 sm:gap-2 shrink-0 pt-0.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => {
												triggerLightHaptic();
												setGlobalSearchOpen(true);
											},
											"aria-label": "Global Quick Search",
											title: "Search Surahs, Duas, Ayahs & Tools",
											className: "min-w-[44px] min-h-[44px] w-11 h-11 rounded-full bg-[#082B1B]/75 border border-[#DFB958]/70 hover:bg-[#0B3B25] text-[#FDE68A] flex items-center justify-center shadow-[0_4px_12px_rgba(0,0,0,0.28)] active:scale-95 transition shrink-0",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-4 h-4" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => {
												triggerSelectionHaptic();
												onSelectMode("kids");
											},
											"aria-label": "Switch to Kids World",
											className: "min-h-[44px] pl-1.5 pr-2.5 rounded-full bg-gradient-to-b from-[#FEF9E7] via-[#FDE68A] to-[#F3CA67] border-[1.5px] border-[#DFB958] text-[#14281D] text-xs font-extrabold inline-flex items-center gap-1.5 shadow-[0_4px_14px_rgba(0,0,0,0.28)] hover:brightness-105 active:scale-95 transition whitespace-nowrap shrink-0",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
													src: "/assets/illustrations/avatar_ayaan_3d.webp",
													alt: "",
													"aria-hidden": "true",
													referrerPolicy: "no-referrer",
													className: "w-7 h-7 rounded-full object-cover border-2 border-white shadow-2xs shrink-0"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: shell.kidsBtn }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-3.5 h-3.5 text-[#14532D] stroke-[2.6] shrink-0" })
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => {
												triggerLightHaptic();
												onOpenProfile();
											},
											"aria-label": `Open ${firstName}'s Profile`,
											title: "Profile",
											className: "min-w-[46px] min-h-[46px] w-[46px] h-[46px] rounded-full flex items-center justify-center ring-2 ring-[#FDE68A] shadow-[0_4px_14px_rgba(0,0,0,0.35)] hover:scale-105 active:scale-95 transition shrink-0",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CharacterAvatar, {
												character: "Aqib",
												size: "sm",
												interactive: false
											})
										})
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									triggerLightHaptic();
									onSelectRoute("calendar");
								},
								"aria-label": `Open Islamic Calendar · ${displayHijri}`,
								className: "text-xs font-semibold text-white/95 inline-flex items-center gap-1.5 drop-shadow-[0_1px_3px_rgba(0,0,0,0.65)] max-w-full hover:text-[#FDE68A] active:scale-[0.98] transition text-left",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, {
									className: "w-3.5 h-3.5 text-[#FEF3C7] shrink-0",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "truncate",
									children: [
										displayHijri,
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											"aria-hidden": "true",
											className: "mx-1.5 text-[#FDE68A]/80",
											children: "·"
										}),
										user.city || "Jamshedpur"
									]
								})]
							})]
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "px-3.5 sm:px-4 space-y-3.5 max-w-5xl mx-auto",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						"aria-label": "Next Prayer and Daily Schedule",
						className: "-mt-9 relative z-20",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								triggerLightHaptic();
								onSelectRoute("salah");
							},
							className: "w-full rounded-[24px] bg-gradient-to-br from-[#0F4B2E] via-[#0B3923] to-[#072517] text-white border-[1.8px] border-[#DFB958] ring-[3px] ring-[#FAF3DF]/90 dark:ring-[#071610] px-2.5 py-3 sm:px-5 sm:py-3.5 shadow-[0_10px_26px_rgba(7,34,21,0.22)] text-left relative overflow-hidden active:scale-[0.99] transition group",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								"aria-hidden": "true",
								className: "absolute -top-10 left-1/3 w-44 h-24 rounded-full bg-emerald-400/10 blur-2xl pointer-events-none"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative z-10 flex items-center gap-1.5 min-[380px]:gap-2 sm:gap-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5 min-[380px]:gap-2 shrink-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-9 h-10 min-[380px]:w-11 min-[380px]:h-12 flex items-center justify-center shrink-0",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PrayerArchEmblem, {})
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[11px] font-semibold text-emerald-100/90 leading-tight whitespace-nowrap",
													children: shell.nextPrayerLabel
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
													className: "text-[19px] min-[380px]:text-[22px] sm:text-[27px] font-extrabold tracking-tight text-white leading-none mt-0.5 whitespace-nowrap",
													children: localizePrayerName(computedPrayer.nextPrayer, user.language)
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "mt-1.5 inline-flex items-center gap-1 px-1.5 min-[380px]:px-2 py-0.5 rounded-full bg-[#1C4829]/95 border border-[#DFB958]/45 text-[11px] font-extrabold text-[#FDE68A] tabular-nums whitespace-nowrap",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {
														className: "w-3 h-3 text-[#FDE68A] shrink-0",
														"aria-hidden": "true"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: computedPrayer.countdownLabel })]
												})
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										"aria-hidden": "true",
										className: "w-px self-stretch my-1 bg-gradient-to-b from-transparent via-[#DFB958]/50 to-transparent shrink-0"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex-1 min-w-0 flex flex-col justify-between",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: `flex items-center gap-1 mb-1.5 ${prayedTodayCount > 0 ? "justify-between" : "justify-center"}`,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[11px] sm:text-xs font-bold text-white/95 tracking-tight truncate",
													children: shell.todaysPrayerTimes
												}), prayedTodayCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-[11px] font-extrabold text-emerald-300 tabular-nums shrink-0",
													children: [prayedTodayCount, "/5"]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "flex items-center justify-between gap-0.5 min-[380px]:gap-1",
												children: computedPrayer.timeline.map((item) => {
													const status = activeSalahPrayers[item.name] || "pending";
													const isPrayed = status === "prayed_on_time" || status === "prayed";
													const isNext = item.state === "next";
													return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex flex-col items-center text-center min-w-0",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: `px-1 sm:px-1.5 py-0.5 rounded-full text-[11px] font-bold leading-none whitespace-nowrap transition inline-flex items-center gap-0.5 ${isNext ? "bg-[#1D6B41] text-[#FDE68A] ring-1 ring-[#FDE68A]/70 shadow-2xs" : isPrayed ? "bg-emerald-500/25 text-emerald-200" : "bg-white/10 text-emerald-50/90"}`,
															children: [isPrayed && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
																className: "w-2.5 h-2.5 text-[#4ADE80] stroke-[3] shrink-0",
																"aria-label": "Prayed"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: localizePrayerName(item.name, user.language) })]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: `text-[11px] sm:text-xs font-extrabold tabular-nums leading-tight mt-1 whitespace-nowrap ${isNext ? "text-[#FEF3C7]" : "text-white/95"}`,
															children: item.time.replace(/\s?(AM|PM)$/i, "")
														})]
													}, item.name);
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												"aria-hidden": "true",
												className: "mt-1.5 flex items-center justify-center gap-1.5 opacity-80",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-px flex-1 bg-gradient-to-r from-transparent to-[#DFB958]/70" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-1.5 h-1.5 rotate-45 bg-[#DFB958] rounded-[1px]" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-px flex-1 bg-gradient-to-l from-transparent to-[#DFB958]/70" })
												]
											})
										]
									})
								]
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						"aria-label": "Core Islamic Shortcuts",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-4 lg:grid-cols-8 gap-2 sm:gap-2.5",
							children: coreShortcuts.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									triggerSelectionHaptic();
									item.onClick();
								},
								className: "min-h-[82px] lg:min-h-[90px] rounded-[20px] bg-gradient-to-b from-[#FFFFFF] to-[#F9F3E4] dark:from-[#102B20] dark:to-[#0C2118] border border-[#E8DEC8] dark:border-amber-400/20 hover:border-[#14532D]/45 dark:hover:border-amber-400/45 px-1.5 py-2 shadow-[0_4px_12px_rgba(20,55,35,0.06),inset_0_1px_0_rgba(255,255,255,0.95)] dark:shadow-none flex flex-col items-center justify-center gap-1 text-center active:scale-95 transition group",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-11 h-11 rounded-2xl bg-[radial-gradient(circle_at_50%_40%,rgba(254,243,199,0.65),transparent_72%)] dark:bg-[radial-gradient(circle_at_50%_40%,rgba(251,191,36,0.14),transparent_72%)] flex items-center justify-center drop-shadow-[0_3px_5px_rgba(15,41,30,0.16)] group-hover:scale-105 transition",
									children: item.customIcon ? item.customIcon : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Islamic3DIcon, {
										variant: item.icon,
										size: "md"
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-extrabold text-[#112A1E] dark:text-emerald-50 leading-tight whitespace-nowrap",
									children: item.id === "qibla" ? shell.shortcutQibla : item.id === "tasbih" ? shell.shortcutTasbih : item.id === "top600" ? shell.shortcutTop600 : item.id === "books" ? shell.shortcutBooks : item.label
								})]
							}, item.id))
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						"aria-label": "Recommended Right Now",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-[22px] bg-[var(--bg-surface)] border border-[#E6DBC2] dark:border-amber-400/25 px-4 py-3.5 shadow-[0_4px_14px_rgba(20,55,35,0.05)] dark:shadow-none flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 space-y-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5 text-xs font-bold text-[#14532D] dark:text-amber-300",
										children: [
											smartMoment.id === "night_mulk" || smartMoment.id === "evening_adhkar" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, {
												className: "w-3.5 h-3.5 shrink-0",
												"aria-hidden": "true"
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, {
												className: "w-3.5 h-3.5 shrink-0",
												"aria-hidden": "true"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: smartMoment.kicker }),
											smartMoment.progressLabel && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												"aria-hidden": "true",
												children: "·"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "tabular-nums text-[var(--text-secondary)]",
												children: smartMoment.progressLabel
											})] })
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "text-[15px] font-extrabold text-[var(--text-primary)] leading-snug",
										children: smartMoment.title
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-[var(--text-secondary)] leading-relaxed",
										children: smartMoment.subtitle
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: handleSmartPrimaryAction,
									className: "flex-1 sm:flex-initial min-h-[44px] px-4 rounded-xl bg-[#14532D] hover:bg-emerald-800 text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 active:scale-95 transition whitespace-nowrap",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: smartMoment.primaryLabel }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "w-3.5 h-3.5 text-amber-300 shrink-0" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: handleSmartSecondaryAction,
									className: "min-h-[44px] px-3.5 rounded-xl bg-[var(--bg-elevated)] hover:bg-emerald-950/[0.05] dark:hover:bg-white/10 border border-[var(--border-subtle)] text-[var(--text-primary)] text-xs font-extrabold inline-flex items-center justify-center active:scale-95 transition whitespace-nowrap",
									children: smartMoment.secondaryLabel
								})]
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						"aria-label": "Today's Quran Reading and Khatam Plan",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-[24px] bg-gradient-to-br from-[#FFFFFF] via-[#FFFDF7] to-[#FAF1DC] dark:from-[#0E281D] dark:via-[#0C2219] dark:to-[#112F22] border-[1.5px] border-[#DFB958]/70 dark:border-amber-400/35 shadow-[0_6px_20px_rgba(20,55,35,0.08)] dark:shadow-none overflow-hidden",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-stretch",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative w-[108px] sm:w-[148px] shrink-0 overflow-hidden bg-[#0A2B1D] rounded-br-[22px]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: "/assets/illustrations/tile_kids_quran.webp",
										alt: "Holy Quran on wooden Rehal",
										loading: "eager",
										decoding: "async",
										referrerPolicy: "no-referrer",
										className: "absolute inset-0 w-full h-full object-cover object-center scale-110"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										"aria-hidden": "true",
										className: "absolute inset-y-0 right-0 w-6 pointer-events-none bg-gradient-to-r from-transparent to-[#FFFDF7] dark:to-[#0C2219]"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex-1 min-w-0 p-3 sm:p-4 flex flex-col justify-between gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-gradient-to-r from-[#0E4428] to-[#166534] text-[#FEF3C7] text-[11px] font-extrabold uppercase tracking-wide shadow-2xs whitespace-nowrap",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, {
													className: "w-3 h-3 text-[#FDE68A] shrink-0",
													"aria-hidden": "true"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: shell.todaysQuranBadge })]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-1 shrink-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => {
														triggerLightHaptic();
														onOpenProgress();
													},
													"aria-label": `View ${user.streakDays} day reading streak`,
													className: "min-h-[34px] px-1.5 rounded-full inline-flex items-center gap-0.5 text-[11px] font-extrabold text-amber-700 dark:text-amber-300 hover:bg-amber-500/10 tabular-nums whitespace-nowrap",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className: "w-3.5 h-3.5 text-amber-500 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [user.streakDays, "d"] })]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => {
														triggerLightHaptic();
														setCustomDays(khatamState.targetDays);
														setGoalSheetOpen(true);
													},
													"aria-label": "Configure Khatam Goal",
													title: `Khatam Goal: ${khatamState.targetDays} days`,
													className: "min-w-[34px] min-h-[34px] rounded-full inline-flex items-center justify-center text-[#0F291E] dark:text-emerald-200 hover:bg-black/5 dark:hover:bg-white/10 active:scale-95 transition",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4 stroke-[2.4]" })
												})]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
											className: "text-[16px] sm:text-lg font-extrabold text-[#0F291E] dark:text-white leading-tight truncate",
											children: [
												user.lastRead.surahName,
												" · ",
												ui.ayahWord,
												" ",
												user.lastRead.ayahNumber
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "mt-1 text-[11px] font-bold text-[var(--text-secondary)] flex items-center gap-1.5 tabular-nums flex-wrap",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "inline-flex items-center gap-1 text-[#0F291E] dark:text-emerald-100",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, {
														className: "w-3 h-3 text-[#14532D] dark:text-emerald-300 shrink-0",
														"aria-hidden": "true"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: khatamTarget.isComplete ? ui.khatamComplete : `${ui.pagesWord} ${khatamTarget.startPage}–${khatamTarget.endPage}` })]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													"aria-hidden": "true",
													className: "text-[var(--text-muted)]",
													children: "|"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
													khatamState.completedPages.length,
													"/",
													604,
													"p (",
													khatamTarget.progressPct,
													"%)"
												] })
											]
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "h-2 rounded-full bg-[#E9E0CA] dark:bg-emerald-950/90 overflow-hidden",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "h-full rounded-full bg-gradient-to-r from-[#14532D] via-[#22C55E] to-[#EAB308] transition-all duration-500",
													style: { width: `${Math.max(khatamState.completedPages.length > 0 ? 4 : 0, khatamTarget.progressPct)}%` }
												})
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between gap-2 text-[11px] font-semibold text-[var(--text-secondary)] tabular-nums",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
													ui.dailyLabel,
													": ",
													dailyFocus.dailyCompleted,
													"/",
													dailyFocus.dailyGoal,
													" ",
													ui.versesWord
												] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
													ui.hifzLabel,
													": ",
													totalMemorizedInSurah,
													"/",
													totalSurahAyahs,
													" ",
													ui.ayahsWord
												] })]
											})]
										})
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "px-3 pb-3 pt-1.5 sm:px-4 sm:pb-3.5 grid grid-cols-2 gap-2.5 bg-gradient-to-t from-[#F8EED6]/60 to-transparent dark:from-black/15",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										triggerSelectionHaptic();
										onContinueReading();
									},
									className: "min-h-[44px] px-3.5 rounded-full bg-gradient-to-b from-[#176A39] to-[#0D3F23] hover:brightness-110 text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 shadow-[0_4px_10px_rgba(13,63,35,0.28)] active:scale-95 transition whitespace-nowrap",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-3.5 h-3.5 fill-current text-[#FEF3C7] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: user.language === "en" ? "Continue Reading" : ui.continueReadingBtn })]
								}), khatamTarget.isComplete ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										triggerLightHaptic();
										setCustomDays(khatamState.targetDays);
										setGoalSheetOpen(true);
									},
									className: "min-h-[44px] px-3.5 rounded-full bg-gradient-to-b from-[#FFFDF5] to-[#FBE5A4] dark:from-amber-500/20 dark:to-amber-600/20 border border-[#DFB958] text-[#14281D] dark:text-amber-200 text-xs font-extrabold inline-flex items-center justify-center gap-1.5 active:scale-95 transition whitespace-nowrap",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: ui.newKhatamBtn })]
								}) : khatamTarget.todayCompleted ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										triggerSelectionHaptic();
										onOpenTodayInMushaf(khatamTarget.startMeta.startSurah, khatamTarget.startMeta.startAyah, khatamTarget.startPage);
									},
									className: "min-h-[44px] px-3.5 rounded-full bg-emerald-50 dark:bg-emerald-900/40 border border-emerald-500/50 text-[#14532D] dark:text-emerald-200 text-xs font-extrabold inline-flex items-center justify-center gap-1.5 active:scale-95 transition whitespace-nowrap",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: ui.openMushafBtn })]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: handleMarkKhatamPortionDone,
									className: "min-h-[44px] px-3.5 rounded-full bg-gradient-to-b from-[#FFFDF5] to-[#FBE5A4] dark:from-amber-500/20 dark:to-amber-600/20 hover:brightness-105 border border-[#DFB958] text-[#14281D] dark:text-amber-200 text-xs font-extrabold inline-flex items-center justify-center gap-1.5 shadow-[0_3px_8px_rgba(180,83,9,0.14)] active:scale-95 transition whitespace-nowrap",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 text-[#B45309] dark:text-amber-300 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										ui.markPagesDonePrefix,
										" ",
										khatamTarget.pagesTargetToday,
										ui.markPagesDoneSuffix
									] })]
								})]
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HomeUniqueValueSection, {
						language: user.language,
						reciterName: user.reciterName,
						onOpenSurahAyah,
						onToast
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdultFamilyAndAiCoachSection, {
						user,
						activeChild,
						childrenProfiles,
						onOpenAiVoiceCoach: (surahNum) => {
							if (onOpenAiVoiceCoach) onOpenAiVoiceCoach(surahNum);
							else onSelectRoute("lessons");
						},
						onSelectMode,
						onToast
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						"aria-label": "Islamic Companions",
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between px-0.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "text-[15px] font-extrabold text-[var(--text-primary)] tracking-tight inline-flex items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MiniMosqueGlyph, { className: "w-5 h-5 text-[#14532D] dark:text-amber-300 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: ui.companionsHeading })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									triggerLightHaptic();
									onSelectRoute("lessons");
								},
								className: "min-h-[44px] px-1 text-xs font-bold text-[#14532D] dark:text-amber-300 inline-flex items-center gap-1 hover:underline whitespace-nowrap",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: ui.exploreMoreBtn }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "w-3.5 h-3.5" })]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex items-stretch gap-2 overflow-x-auto pb-1.5 pr-6 lg:pr-0 snap-x snap-mandatory no-scrollbar lg:grid lg:grid-cols-6 lg:overflow-visible",
								children: companions.map((item) => {
									const localizedTitle = {
										friday_hub: ui.companionFridayHub,
										car_drive: ui.companionCarDrive,
										reminder_cards: ui.companionReminderCards,
										names99: ui.companionNames99,
										seerah: ui.companionSeerah,
										prophets_tree: ui.companionProphetsTree
									}[item.id] || item.title;
									const localizedBadge = item.badge ? ui.companionFridayBadge : void 0;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											triggerSelectionHaptic();
											item.onClick();
										},
										"aria-label": localizedTitle,
										className: `snap-start w-[94px] sm:w-[108px] lg:w-auto min-h-[108px] rounded-[18px] px-2 py-2.5 border text-center flex flex-col items-center justify-between gap-1.5 shrink-0 active:scale-95 transition relative overflow-hidden shadow-[0_4px_12px_rgba(20,55,35,0.06)] dark:shadow-none ${localizedBadge ? "bg-gradient-to-b from-[#FFFFFF] to-[#F3F8F3] dark:from-[#123023] dark:to-[#0C2218] border-[#15803D]/55 dark:border-emerald-400/50" : "bg-gradient-to-b from-[#FFFFFF] to-[#FAF4E6] dark:from-[#102B20] dark:to-[#0C2118] border-[#E8DEC8] dark:border-amber-400/20 hover:border-[#14532D]/45 dark:hover:border-amber-400/40"}`,
										children: [
											localizedBadge && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "absolute top-0 inset-x-0 py-0.5 bg-gradient-to-r from-[#14532D] via-[#166534] to-[#14532D] text-[#FEF3C7] text-[11px] font-extrabold leading-tight tracking-wide shadow-2xs",
												children: localizedBadge
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: `w-11 h-11 rounded-2xl bg-[radial-gradient(circle_at_50%_40%,rgba(254,243,199,0.55),transparent_72%)] dark:bg-[radial-gradient(circle_at_50%_40%,rgba(251,191,36,0.12),transparent_72%)] flex items-center justify-center shrink-0 drop-shadow-[0_3px_5px_rgba(15,41,30,0.16)] ${localizedBadge ? "mt-3.5" : "mt-1"}`,
												children: item.icon
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] font-extrabold text-[#112A1E] dark:text-emerald-50 leading-tight line-clamp-2",
												children: localizedTitle
											})
										]
									}, item.id);
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								"aria-hidden": "true",
								className: "pointer-events-none absolute inset-y-0 right-0 w-7 bg-gradient-to-l from-[var(--bg-app)] via-[var(--bg-app)]/70 to-transparent lg:hidden"
							})]
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BottomSheet, {
				open: goalSheetOpen,
				onClose: () => setGoalSheetOpen(false),
				title: ui.khatamPlannerTitle,
				subtitle: ui.khatamPlannerSub,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-2 gap-2.5",
							children: KHATAM_PRESETS.map((preset) => {
								const active = khatamState.targetDays === preset.days;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										triggerSelectionHaptic();
										setCustomDays(preset.days);
										setGoalDays(preset.days, false);
										onToast?.(`Khatam goal updated to ${preset.days} days`);
									},
									className: `min-h-[64px] p-3.5 rounded-2xl border text-left transition active:scale-95 ${active ? "bg-[#14532D] text-white border-[#D4AF37]" : "bg-[var(--bg-elevated)] text-[var(--text-primary)] border-[var(--border-subtle)]"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-sm font-extrabold",
										children: [
											preset.days,
											" ",
											ui.daysWord
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: `text-[11px] mt-0.5 ${active ? "text-emerald-100" : "text-[var(--text-secondary)]"}`,
										children: preset.desc
									})]
								}, preset.days);
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-3.5 space-y-2.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between text-xs font-extrabold",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[var(--text-primary)]",
										children: ui.customKhatamTimeline
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-[#14532D] dark:text-amber-300 tabular-nums",
										children: [
											customDays,
											" ",
											ui.daysWord,
											" (~",
											Math.max(1, Math.ceil(khatamTarget.pagesRemainingTotal / Math.max(1, customDays))),
											" ",
											ui.pagesPerDayWord,
											")"
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "range",
									min: 15,
									max: 365,
									step: 5,
									value: customDays,
									onChange: (e) => setCustomDays(Number(e.target.value)),
									className: "w-full accent-[#14532D]"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										triggerSuccessHaptic();
										setGoalDays(customDays, false);
										onToast?.(`Custom ${customDays}-day Khatam pace saved!`);
										setGoalSheetOpen(false);
									},
									className: "w-full min-h-[46px] rounded-xl bg-[#14532D] text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4 text-amber-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										ui.saveGoalPrefix,
										" ",
										customDays,
										ui.saveGoalSuffix
									] })]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/30 p-3 text-xs text-amber-950 dark:text-amber-200 leading-relaxed",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: ui.guiltFreeTitle }),
								" ",
								khatamTarget.pagesRemainingTotal,
								" ",
								ui.pagesWord,
								" / ",
								khatamTarget.daysRemaining,
								" ",
								ui.daysWord,
								" ·",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
									className: "tabular-nums",
									children: [
										khatamTarget.recalculatedPagesPerDay,
										" ",
										ui.pagesPerDayWord
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								triggerLightHaptic();
								resetPlan(khatamState.targetDays);
								onToast?.("Started a fresh 604-page Khatam from Page 1.");
								setGoalSheetOpen(false);
							},
							className: "w-full min-h-[44px] rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-xs font-bold text-[var(--text-secondary)] inline-flex items-center justify-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: ui.resetKhatamBtn })]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GlobalQuickSearchSheet, {
				open: globalSearchOpen,
				onClose: () => setGlobalSearchOpen(false),
				language: user.language,
				onSelectResult: handleGlobalSearchSelect
			})
		]
	});
};
// src/components/adult/BusyDayMicroWirdCard.tsx
var BusyDayMicroWirdCard = ({ reciterName = "Mishary Rashid Alafasy", onOpenSurah, onToast }) => {
	const [wirdLog, setWirdLog] = (0, import_react.useState)(() => loadMicroWirdLog());
	const [selectedId, setSelectedId] = (0, import_react.useState)(wirdLog.lastPresetId);
	const [sharePayload, setSharePayload] = (0, import_react.useState)(null);
	const activePreset = MICRO_WIRD_PRESETS.find((p) => p.id === selectedId) || MICRO_WIRD_PRESETS[1];
	const todayKey = getTodayIsoDateKey();
	const isDoneToday = wirdLog.completedDates.includes(todayKey);
	const handleListenNow = () => {
		triggerLightHaptic();
		audioManager.playAyahRange({
			surahNumber: activePreset.surahNumber,
			startAyah: activePreset.startAyah,
			endAyah: activePreset.endAyah,
			repeatOption: 1,
			reciterName,
			isOnline: typeof navigator === "undefined" ? true : navigator.onLine
		});
		onToast?.(`Playing ${activePreset.surahName} (${activePreset.startAyah}–${activePreset.endAyah})`);
	};
	const handleMarkWirdDone = () => {
		const next = recordMicroWirdCompletion(activePreset.id);
		setWirdLog(next);
		triggerSuccessHaptic();
		playGentleCelebrationChime("star");
		onToast?.(`MashaAllah! ${activePreset.minutes}-Min Micro-Wird completed today (${next.totalSessions} total).`);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		"aria-label": "Busy-Day Micro-Wird Quran Rescue",
		className: "rounded-[24px] bg-[var(--bg-surface)] border border-[#E5DAC2] dark:border-[var(--border-subtle)] p-4 shadow-[0_4px_18px_rgba(18,52,32,0.06)] dark:shadow-none space-y-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "inline-flex items-center gap-1.5 text-[11px] font-extrabold text-[#14532D] dark:text-[#FDE68A]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-3.5 h-3.5 text-amber-500 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Busy-Day Micro-Wird · Zero Guilt" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-sm sm:text-base font-extrabold text-[var(--text-primary)] leading-tight mt-0.5",
						children: "Only Have a Few Minutes Today?"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: `px-2.5 py-1 rounded-full text-[11px] font-extrabold shrink-0 ${isDoneToday ? "bg-[#22C55E] text-emerald-950" : "bg-[#EAF5E4] dark:bg-emerald-900/50 text-[#14532D] dark:text-[#FDE68A]"}`,
					children: isDoneToday ? "Done Today ✓" : `${wirdLog.totalSessions} Wirds`
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				role: "tablist",
				"aria-label": "Micro-Wird Duration",
				className: "grid grid-cols-3 gap-1.5 bg-[var(--bg-subtle)] p-1 rounded-2xl border border-[var(--border-subtle)]",
				children: MICRO_WIRD_PRESETS.map((preset) => {
					const active = preset.id === activePreset.id;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						role: "tab",
						"aria-selected": active,
						onClick: () => {
							triggerSelectionHaptic();
							setSelectedId(preset.id);
						},
						className: `min-h-[40px] px-2 py-1.5 rounded-xl text-xs font-extrabold transition active:scale-95 ${active ? "bg-[#14532D] text-[#FDE68A] shadow-xs" : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"}`,
						children: [preset.minutes, " Min"]
					}, preset.id);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-3.5 space-y-2.5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-extrabold text-[#14532D] dark:text-[#FDE68A]",
							children: activePreset.label
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm font-extrabold text-[var(--text-primary)] mt-0.5",
							children: [
								activePreset.surahName,
								" · Ayah ",
								activePreset.startAyah,
								"–",
								activePreset.endAyah
							]
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4 text-amber-500 shrink-0 mt-0.5" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-[var(--text-secondary)] leading-relaxed",
						children: activePreset.practicalTakeaway
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2 pt-0.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									triggerSelectionHaptic();
									onOpenSurah(activePreset.surahNumber, activePreset.startAyah);
								},
								className: "min-h-[42px] px-3.5 rounded-full bg-[#14532D] hover:bg-emerald-800 text-white text-xs font-extrabold inline-flex items-center gap-1.5 active:scale-95 transition",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-3.5 h-3.5 text-[#FDE68A]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Open & Read" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: handleListenNow,
								className: "min-h-[42px] px-3.5 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-primary)] text-xs font-extrabold inline-flex items-center gap-1.5 active:scale-95 transition",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-3.5 h-3.5 text-[#14532D] dark:text-[#FDE68A]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Listen Now" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: handleMarkWirdDone,
								className: `min-h-[42px] px-3.5 rounded-full text-xs font-extrabold inline-flex items-center gap-1.5 active:scale-95 transition ${isDoneToday ? "bg-[#EAF5E4] dark:bg-emerald-900/60 text-[#14532D] dark:text-[#FDE68A] border border-emerald-400/50" : "bg-gradient-to-r from-[#FDE047] to-[#F5B921] text-[#0F3D23]"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isDoneToday ? "Logged Today ✓" : "Mark Done" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									triggerSelectionHaptic();
									setSharePayload({
										badge: `DAILY MICRO-WIRD · ${activePreset.minutes} MIN QURAN`,
										title: `${activePreset.surahName} · Ayah ${activePreset.startAyah}–${activePreset.endAyah}`,
										body: activePreset.practicalTakeaway,
										source: `${activePreset.label} · Consistent Daily Quran`,
										stats: [
											{
												label: "Wird Time",
												value: `${activePreset.minutes}m`
											},
											{
												label: "Total Wirds",
												value: `${wirdLog.totalSessions}`
											},
											{
												label: "Status",
												value: isDoneToday ? "Done ✓" : "Today"
											}
										],
										fileNameSlug: `micro-wird-${activePreset.id}`
									});
								},
								"aria-label": "Share Micro-Wird Reflection as Status Card",
								className: "min-h-[42px] px-3.5 rounded-full bg-[#FEF3C7] dark:bg-amber-500/20 border border-[#F59E0B]/55 text-[#92400E] dark:text-[#FDE68A] text-xs font-extrabold inline-flex items-center gap-1.5 active:scale-95 transition",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Status Card" })]
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusCardShareModal, {
				payload: sharePayload,
				onClose: () => setSharePayload(null),
				onToast
			})
		]
	});
};
// src/components/adult/AdultQuranListScreen.tsx
var SORT_LABELS = {
	asc: "Sort by",
	desc: "114 → 1",
	shortest: "Shortest",
	longest: "Longest"
};
var MiniMosqueBadgeIcon = ({ className = "w-6 h-6" }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
	viewBox: "0 0 36 36",
	className,
	fill: "none",
	"aria-hidden": "true",
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M18 4 C18.8 5.4 19.6 6.4 19.6 7.4 C19.6 8.3 18.9 9 18 9 C17.1 9 16.4 8.3 16.4 7.4 C16.4 6.4 17.2 5.4 18 4 Z",
			fill: "currentColor"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M11 19 C11 12.8 25 12.8 25 19 V30 H11 Z",
			stroke: "currentColor",
			strokeWidth: "2",
			strokeLinejoin: "round"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M15.5 30 V24.5 C15.5 22.8 20.5 22.8 20.5 24.5 V30",
			stroke: "currentColor",
			strokeWidth: "1.8"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "5",
			y: "15",
			width: "3.5",
			height: "15",
			rx: "1",
			stroke: "currentColor",
			strokeWidth: "1.8"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M4.8 15 L6.75 10.5 L8.7 15",
			stroke: "currentColor",
			strokeWidth: "1.8",
			strokeLinejoin: "round"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "27.5",
			y: "15",
			width: "3.5",
			height: "15",
			rx: "1",
			stroke: "currentColor",
			strokeWidth: "1.8"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M27.3 15 L29.25 10.5 L31.2 15",
			stroke: "currentColor",
			strokeWidth: "1.8",
			strokeLinejoin: "round"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
			x1: "3",
			y1: "30",
			x2: "33",
			y2: "30",
			stroke: "currentColor",
			strokeWidth: "2",
			strokeLinecap: "round"
		})
	]
});
var AdultQuranListScreen = ({ user, quranTab, onChangeQuranTab, surahSearch, onChangeSurahSearch, offlineVerseMatches, bookmarks, downloadedSurahNumbers, cachedSurahNumbers, audioState, khatamCard, onOpenSurah, onToggleBookmark, onDownloadSurahOffline, onDeleteOfflineSurah, onToggleRecitationSurah, onSwitchRecitationSurah, onOpenFullPlayer, versesReadToday = 0, onToast, t }) => {
	const [sortMode, setSortMode] = (0, import_react.useState)("asc");
	const [revealFilter, setRevealFilter] = (0, import_react.useState)("all");
	const [showFilters, setShowFilters] = (0, import_react.useState)(false);
	const [idleMiniBarCollapsed, setIdleMiniBarCollapsed] = (0, import_react.useState)(false);
	const [dailyGoal, setDailyGoal] = (0, import_react.useState)(() => loadDailyQuranGoal());
	const goalPct = Math.min(100, Math.round(versesReadToday / Math.max(1, dailyGoal) * 100));
	const cycleSortMode = () => {
		triggerSelectionHaptic();
		setSortMode((prev) => prev === "asc" ? "desc" : prev === "desc" ? "shortest" : prev === "shortest" ? "longest" : "asc");
	};
	const filteredSurahs = (0, import_react.useMemo)(() => {
		const q = surahSearch.trim().toLowerCase();
		const sorted = [...ALL_114_SURAHS.filter((s) => {
			if (q) {
				if (!(s.nameTranslit.toLowerCase().includes(q) || s.nameEnglish.toLowerCase().includes(q) || s.nameArabic.includes(surahSearch.trim()) || String(s.number).includes(q))) return false;
			}
			if (revealFilter === "Meccan" || revealFilter === "Medinan") return s.revelationType === revealFilter;
			if (revealFilter === "offline") {
				const state = getSurahOfflineAvailability(s.number, downloadedSurahNumbers, cachedSurahNumbers);
				return state === "bundled_full" || state === "downloaded";
			}
			return true;
		})];
		if (sortMode === "desc") sorted.sort((a, b) => b.number - a.number);
		else if (sortMode === "shortest") sorted.sort((a, b) => a.ayahCount - b.ayahCount);
		else if (sortMode === "longest") sorted.sort((a, b) => b.ayahCount - a.ayahCount);
		return sorted;
	}, [
		surahSearch,
		revealFilter,
		sortMode,
		downloadedSurahNumbers,
		cachedSurahNumbers
	]);
	const activeAudioSurahNumber = audioState.quranSequence.surahNumber || user.lastRead.surahNumber || 1;
	const activeAudioSurah = ALL_114_SURAHS.find((s) => s.number === activeAudioSurahNumber) || ALL_114_SURAHS[0];
	const isAudioPlaying = audioState.status === "playing";
	const isAudioLoading = audioState.status === "loading";
	const isAudioPaused = audioState.status === "paused";
	const isAudioActive = isAudioPlaying || isAudioLoading || isAudioPaused;
	const showFullMiniBar = isAudioActive || !idleMiniBarCollapsed;
	const handlePrevSurahAudio = () => {
		triggerSelectionHaptic();
		onSwitchRecitationSurah(activeAudioSurah.number > 1 ? activeAudioSurah.number - 1 : 114);
	};
	const handleNextSurahAudio = () => {
		triggerSelectionHaptic();
		onSwitchRecitationSurah(activeAudioSurah.number < 114 ? activeAudioSurah.number + 1 : 1);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `${showFullMiniBar ? "pb-[calc(5.5rem+env(safe-area-inset-bottom))] lg:pb-20" : "pb-[calc(2.5rem+env(safe-area-inset-bottom))] lg:pb-12"} bg-[var(--bg-app)] text-[var(--text-primary)] min-h-full transition-colors`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative overflow-hidden bg-gradient-to-b from-[#072B1B] via-[#0D3F26] to-[#0A321F] text-white rounded-b-[28px] shadow-[0_8px_24px_rgba(7,32,20,0.22)] border-b border-[#DFB958]/25",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: "/assets/illustrations/adult_mosque_banner.webp",
					alt: "",
					"aria-hidden": "true",
					loading: "eager",
					decoding: "async",
					referrerPolicy: "no-referrer",
					className: "absolute inset-0 w-full h-full object-cover object-center opacity-22 pointer-events-none select-none"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					"aria-hidden": "true",
					className: "absolute inset-0 bg-gradient-to-b from-[#072719]/80 via-[#0B3923]/65 to-[#082A1A]/92 pointer-events-none"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
					viewBox: "0 0 360 120",
					"aria-hidden": "true",
					className: "absolute inset-x-0 top-0 w-full h-28 pointer-events-none opacity-35",
					preserveAspectRatio: "none",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M40 120 C85 88 125 46 180 12 C235 46 275 88 320 120",
						fill: "none",
						stroke: "#DFB958",
						strokeWidth: "1.2"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative z-10 px-4 pt-safe pb-4 max-w-5xl mx-auto space-y-3.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-2 pt-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScreenBackButton, { variant: "dark" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-center min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "text-[22px] font-extrabold tracking-tight text-white leading-tight",
									children: t("quran") || "Quran"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-medium text-emerald-100/85 tracking-wide mt-0.5",
									children: "Read · Learn · Reflect"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									triggerSelectionHaptic();
									onChangeQuranTab(quranTab === "Bookmarks" ? "Surah" : "Bookmarks");
								},
								"aria-label": "Open Bookmarked Verses",
								title: "Bookmarks",
								className: `min-w-[44px] min-h-[44px] w-11 h-11 rounded-full border flex items-center justify-center transition active:scale-95 ${quranTab === "Bookmarks" ? "bg-[#F5B935] border-[#FEF08A] text-[#112A1E]" : "bg-[#082B1B]/75 border-[#DFB958]/70 text-[#FDE68A] hover:bg-white/10"}`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bookmark, { className: "w-4 h-4" })
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-[1fr_0.85fr_1.4fr] gap-1 bg-[#051E13]/80 border border-[#DFB958]/25 p-1 rounded-full shadow-inner",
						children: [
							{
								id: "Surah",
								label: t("surah") || "Surah",
								icon: BookOpen
							},
							{
								id: "Juz",
								label: t("juz") || "Juz",
								icon: Layers
							},
							{
								id: "Bookmarks",
								label: `${t("bookmarks") || "Bookmarks"} (${bookmarks.length})`,
								icon: Bookmark
							}
						].map((tabItem) => {
							const Icon = tabItem.icon;
							const active = quranTab === tabItem.id;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									triggerSelectionHaptic();
									onChangeQuranTab(tabItem.id);
								},
								className: `min-h-[40px] px-2 py-1.5 rounded-full text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition whitespace-nowrap ${active ? "bg-gradient-to-b from-[#FDE073] via-[#F5B935] to-[#E5A31E] text-[#112A1E] shadow-[0_3px_10px_rgba(245,185,53,0.35)]" : "text-emerald-100/90 hover:text-white hover:bg-white/10"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "truncate",
									children: tabItem.label
								})]
							}, tabItem.id);
						})
					})]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "px-4 pt-3.5 space-y-3.5 max-w-5xl mx-auto",
			children: [
				quranTab === "Surah" && !surahSearch.trim() && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] px-3.5 py-3 shadow-2xs space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs font-extrabold text-[var(--text-primary)] tabular-nums",
								children: [
									"Daily Reading Goal · ",
									versesReadToday,
									"/",
									dailyGoal,
									" Ayahs"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-[var(--text-secondary)] truncate",
								children: versesReadToday >= dailyGoal ? "Alhamdulillah! Today’s goal completed." : `Resume ${user.lastRead.surahName} ${user.lastRead.surahNumber}:${user.lastRead.ayahNumber}`
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1.5 shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "inline-flex items-center p-0.5 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)]",
								children: [
									10,
									20,
									50
								].map((g) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										triggerSelectionHaptic();
										setDailyGoal(g);
										saveDailyQuranGoal(g);
										onToast(`Daily Quran goal set to ${g} Ayahs`);
									},
									className: `min-h-[30px] px-2 rounded-lg text-[11px] font-extrabold tabular-nums transition ${dailyGoal === g ? "bg-[#14532D] text-amber-300" : "text-[var(--text-secondary)]"}`,
									children: g
								}, g))
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									triggerLightHaptic();
									onOpenSurah(user.lastRead.surahNumber || 1, user.lastRead.ayahNumber || 1);
								},
								className: "min-h-[34px] px-3 rounded-xl bg-[#14532D] hover:bg-emerald-800 text-white text-xs font-extrabold active:scale-95 transition whitespace-nowrap",
								children: "Resume"
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-1.5 rounded-full bg-emerald-950/10 dark:bg-white/10 overflow-hidden",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-full rounded-full bg-gradient-to-r from-[#14532D] via-[#22C55E] to-[#D4AF37] transition-all duration-300",
							style: { width: `${Math.max(versesReadToday > 0 ? 6 : 0, goalPct)}%` }
						})
					})]
				}),
				quranTab === "Surah" && !surahSearch.trim() && khatamCard,
				quranTab === "Surah" && !surahSearch.trim() && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BusyDayMicroWirdCard, {
					reciterName: user.reciterName,
					onOpenSurah,
					onToast
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative flex-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: surahSearch,
								onChange: (e) => onChangeSurahSearch(e.target.value),
								placeholder: "Search Surah, Arabic or Translation...",
								className: "w-full min-h-[44px] rounded-full bg-[var(--bg-surface)] border border-[#E5DAC2] dark:border-[var(--border-subtle)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] pl-10 pr-9 py-2.5 text-xs font-medium shadow-[0_2px_8px_rgba(15,41,30,0.04)] focus:outline-none focus:ring-2 focus:ring-[#14532D]/35 dark:focus:ring-amber-400/40"
							}),
							surahSearch && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => onChangeSurahSearch(""),
								"aria-label": "Clear search",
								className: "w-7 h-7 rounded-full flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-primary)] absolute right-2 top-1/2 -translate-y-1/2",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-3.5 h-3.5" })
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => {
							triggerLightHaptic();
							setShowFilters((prev) => !prev);
						},
						"aria-label": "Filter Surahs",
						"aria-expanded": showFilters,
						className: `min-w-[44px] min-h-[44px] w-11 h-11 rounded-full border flex items-center justify-center shrink-0 transition active:scale-95 ${showFilters || revealFilter !== "all" ? "bg-[#14532D] border-[#14532D] text-[#FEF3C7]" : "bg-[var(--bg-surface)] border-[#E5DAC2] dark:border-[var(--border-subtle)] text-[var(--text-primary)] shadow-[0_2px_8px_rgba(15,41,30,0.04)]"}`,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersHorizontal, { className: "w-4 h-4" })
					})]
				}),
				showFilters && quranTab === "Surah" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5",
					children: [
						{
							id: "all",
							label: "All 114"
						},
						{
							id: "Meccan",
							label: "Makkan"
						},
						{
							id: "Medinan",
							label: "Madinan"
						},
						{
							id: "offline",
							label: "Offline Ready"
						}
					].map((chip) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => {
							triggerSelectionHaptic();
							setRevealFilter(chip.id);
						},
						className: `min-h-[36px] px-3 rounded-full text-xs font-bold whitespace-nowrap border transition ${revealFilter === chip.id ? "bg-[#14532D] text-[#FEF3C7] border-[#14532D]" : "bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-subtle)]"}`,
						children: chip.label
					}, chip.id))
				}),
				surahSearch.trim().length >= 2 && offlineVerseMatches.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-3 space-y-2 shadow-2xs",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs font-extrabold text-[#14532D] dark:text-amber-300 uppercase tracking-wider",
						children: [
							"Matching Verses in Offline Quran (",
							offlineVerseMatches.length,
							")"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "divide-y divide-[var(--divider)] max-h-56 overflow-y-auto",
						children: offlineVerseMatches.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => onOpenSurah(m.surahNumber, m.ayahNumberInSurah),
							className: "w-full py-2.5 text-left hover:bg-[var(--bg-elevated)] px-2 rounded-xl transition space-y-0.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between text-xs font-bold text-[var(--text-primary)]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										m.surahNumber,
										". ",
										m.surahNameTranslit,
										" · Ayah ",
										m.ayahNumberInSurah,
										" (Juz",
										" ",
										m.juzNumber,
										")"
									] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[11px] font-semibold text-amber-700 dark:text-amber-300",
										children: m.matchedField
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-arabic text-base text-[var(--text-primary)] text-right",
									dir: "rtl",
									children: m.arabicUthmani
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-[var(--text-secondary)] line-clamp-2",
									children: m.translationSnippet
								})
							]
						}, `${m.surahNumber}_${m.ayahNumberInSurah}`))
					})]
				}),
				quranTab === "Bookmarks" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-2.5",
					children: bookmarks.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "rounded-[22px] bg-[var(--bg-surface)] p-8 text-center border border-[var(--border-subtle)]",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-bold text-[var(--text-secondary)]",
							children: "No verses bookmarked yet. Tap the Bookmark icon while reading any Surah."
						})
					}) : bookmarks.map((bm) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "w-full text-left rounded-[20px] bg-[var(--bg-surface)] p-3.5 shadow-[0_3px_12px_rgba(20,55,35,0.05)] border border-[#EAE0CA] dark:border-[var(--border-subtle)] flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => onOpenSurah(bm.surahNumber, bm.ayahNumber),
							className: "flex-1 text-left min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm font-extrabold text-[var(--text-primary)]",
								children: [
									bm.surahName,
									" · Ayah ",
									bm.ayahNumber
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-arabic text-lg text-[#14532D] dark:text-amber-300 mt-0.5 truncate",
								children: bm.arabicSnippet
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookmarkPopButton, {
							saved: true,
							onToggle: () => onToggleBookmark({
								surahNumber: bm.surahNumber,
								surahName: bm.surahName,
								ayahNumber: bm.ayahNumber,
								arabicSnippet: bm.arabicSnippet
							})
						})]
					}, bm.id))
				}) : quranTab === "Juz" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-2 gap-2.5",
					children: ALL_30_JUZ_BOUNDARIES.map((juzInfo) => {
						const endSurahMeta = ALL_114_SURAHS.find((s) => s.number === juzInfo.endSurahNumber);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => onOpenSurah(juzInfo.startSurahNumber, juzInfo.startAyahNumber),
							className: "rounded-[20px] bg-[var(--bg-surface)] p-3.5 shadow-[0_3px_12px_rgba(20,55,35,0.05)] border border-[#EAE0CA] dark:border-[var(--border-subtle)] hover:border-[#14532D]/50 dark:hover:border-amber-400/50 text-left transition active:scale-[0.98]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "w-7 h-7 rounded-full bg-[#CEE5BC] dark:bg-emerald-900/60 text-[#14532D] dark:text-emerald-200 text-xs font-extrabold inline-flex items-center justify-center tabular-nums",
											children: juzInfo.juz
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-sm font-extrabold text-[var(--text-primary)]",
											children: ["Juz ", juzInfo.juz]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-arabic text-sm text-[#14532D] dark:text-amber-300 font-bold",
										children: juzInfo.nameArabic
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-[var(--text-secondary)] font-semibold mt-1.5 truncate",
									children: [
										juzInfo.startSurahName,
										" · Ayah ",
										juzInfo.startAyahNumber
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] text-[var(--text-muted)] truncate",
									children: [
										"Ends: ",
										endSurahMeta?.nameTranslit || `Surah ${juzInfo.endSurahNumber}`,
										" ",
										juzInfo.endAyahNumber
									]
								})
							]
						}, juzInfo.juz);
					})
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between px-0.5 pt-0.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "text-[17px] font-extrabold text-[var(--text-primary)] tracking-tight inline-flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MiniMosqueBadgeIcon, { className: "w-6 h-6 text-[#14532D] dark:text-amber-300 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: surahSearch.trim() || revealFilter !== "all" ? `${filteredSurahs.length} Matching Surahs` : "All 114 Surahs" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: cycleSortMode,
							className: "min-h-[38px] px-2.5 rounded-full text-xs font-bold text-[#14532D] dark:text-amber-300 hover:bg-black/5 dark:hover:bg-white/10 inline-flex items-center gap-1 transition whitespace-nowrap",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: SORT_LABELS[sortMode] }), sortMode === "desc" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUp, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDown, { className: "w-3.5 h-3.5" })]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-2.5",
						children: filteredSurahs.map((surah) => {
							const isLastRead = user.lastRead.surahNumber === surah.number;
							const isActiveAudio = audioState.quranSequence.surahNumber === surah.number;
							const highlightCard = isLastRead || isActiveAudio;
							const offlineState = getSurahOfflineAvailability(surah.number, downloadedSurahNumbers, cachedSurahNumbers);
							const isDownloadedIdb = downloadedSurahNumbers.includes(surah.number);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: `rounded-[20px] px-3.5 py-3 transition flex items-center justify-between gap-2.5 ${highlightCard ? "bg-gradient-to-r from-[#FFFDF2] via-[#FFFFFF] to-[#FEF7DF] dark:from-[#123123] dark:via-[#0F2A1E] dark:to-[#133223] border-[1.6px] border-[#DFB958] shadow-[0_4px_16px_rgba(212,175,55,0.18)] dark:shadow-none" : "bg-[var(--bg-surface)] border border-[#EAE0CA] dark:border-[var(--border-subtle)] shadow-[0_3px_12px_rgba(20,55,35,0.04)] dark:shadow-none hover:border-[#14532D]/40"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										triggerSelectionHaptic();
										onOpenSurah(surah.number, isLastRead ? user.lastRead.ayahNumber : 1);
									},
									className: "flex items-center gap-3 flex-1 text-left min-w-0",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `w-10 h-10 rounded-full text-sm font-extrabold tabular-nums flex items-center justify-center shrink-0 ${highlightCard ? "bg-[#C4DFAD] dark:bg-amber-400/20 text-[#14532D] dark:text-amber-200 ring-1 ring-[#14532D]/15" : "bg-[#D3E7C2] dark:bg-emerald-900/60 text-[#14532D] dark:text-emerald-200"}`,
											children: surah.number
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0 flex-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-1.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
													className: "text-[15px] font-extrabold text-[var(--text-primary)] leading-tight truncate",
													children: surah.nameTranslit
												}), (offlineState === "bundled_full" || offlineState === "downloaded") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													title: "Saved Offline",
													"aria-label": "Saved offline on device",
													className: "inline-flex items-center gap-0.5 text-[11px] font-semibold text-[#14532D]/75 dark:text-emerald-300/80 shrink-0",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HardDrive, { className: "w-3 h-3" })
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-[11px] sm:text-xs font-medium text-[var(--text-secondary)] mt-0.5 truncate tabular-nums",
												children: [
													surah.nameEnglish,
													" · ",
													surah.ayahCount,
													" Ayahs"
												]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1.5 shrink-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-arabic text-[20px] sm:text-[22px] text-[#0F291E] dark:text-amber-300 font-bold leading-none",
												dir: "rtl",
												children: surah.nameArabic
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4 text-[#14532D]/70 dark:text-emerald-200/70 shrink-0" })]
										})
									]
								}), showFilters && offlineState !== "bundled_full" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: async () => {
										if (isDownloadedIdb) {
											await onDeleteOfflineSurah(surah.number);
											onToast(`Removed offline download for ${surah.nameTranslit}`);
										} else {
											const res = await onDownloadSurahOffline(surah.number);
											onToast(res.ok ? `Saved ${surah.nameTranslit} on this device for offline reading` : res.error || "Unable to download Surah while offline");
										}
									},
									"aria-label": isDownloadedIdb ? `Remove offline download for ${surah.nameTranslit}` : `Download ${surah.nameTranslit} offline`,
									className: `min-w-[38px] min-h-[38px] rounded-xl border flex items-center justify-center shrink-0 transition ${isDownloadedIdb ? "bg-emerald-50 dark:bg-emerald-900/40 text-[#14532D] dark:text-emerald-300 border-emerald-300" : "bg-[var(--bg-elevated)] text-[var(--text-muted)] border-[var(--border-subtle)]"}`,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-4 h-4" })
								})]
							}, surah.number);
						})
					})]
				}),
				showFullMiniBar ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "sticky bottom-[calc(4.85rem+env(safe-area-inset-bottom))] lg:bottom-4 z-20 pt-1",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-[22px] bg-gradient-to-r from-[#09321F] via-[#0E4428] to-[#082A1A] text-white border border-[#DFB958]/45 px-3 py-2.5 shadow-[0_10px_26px_rgba(7,32,20,0.34)] flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								triggerSelectionHaptic();
								onOpenFullPlayer();
							},
							"aria-label": `Open full screen audio player for ${activeAudioSurah.nameTranslit}`,
							className: "flex items-center gap-2.5 min-w-0 flex-1 text-left group",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: "/assets/illustrations/adult_mosque_banner.webp",
								alt: "",
								"aria-hidden": "true",
								referrerPolicy: "no-referrer",
								className: "w-11 h-11 rounded-xl object-cover border border-[#DFB958]/65 shrink-0 shadow-xs"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] font-semibold text-emerald-100/80 leading-tight truncate flex items-center gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "truncate",
										children: isAudioLoading ? "Loading..." : isAudioPlaying ? `Playing · Ayah ${audioState.quranSequence.currentAyah || 1}` : isAudioPaused ? `Paused · Ayah ${audioState.quranSequence.currentAyah || 1}` : "Qari Audio"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "w-3.5 h-3.5 text-[#FDE68A] shrink-0" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-extrabold text-white leading-tight mt-0.5 truncate",
									children: activeAudioSurah.nameTranslit
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1 shrink-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: handlePrevSurahAudio,
									"aria-label": "Previous Surah Recitation",
									className: "min-w-[36px] min-h-[36px] w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center active:scale-95 transition",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SkipBack, { className: "w-4 h-4 fill-current" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										triggerSelectionHaptic();
										const startingFresh = !isAudioPlaying && !isAudioPaused;
										onToggleRecitationSurah(activeAudioSurah.number);
										if (startingFresh) onOpenFullPlayer();
									},
									"aria-label": isAudioPlaying ? "Pause Recitation" : "Play Recitation",
									className: "min-w-[44px] min-h-[44px] w-11 h-11 rounded-full bg-white/18 hover:bg-white/25 border border-[#FDE68A]/50 text-white flex items-center justify-center active:scale-95 transition shadow-xs",
									children: isAudioLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin text-[#FDE68A]" }) : isAudioPlaying ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { className: "w-4 h-4 fill-current" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-4 h-4 fill-current ml-0.5" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: handleNextSurahAudio,
									"aria-label": "Next Surah Recitation",
									className: "min-w-[36px] min-h-[36px] w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center active:scale-95 transition",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SkipForward, { className: "w-4 h-4 fill-current" })
								}),
								!isAudioActive && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										triggerLightHaptic();
										setIdleMiniBarCollapsed(true);
									},
									"aria-label": "Collapse idle audio bar",
									title: "Hide audio bar",
									className: "min-w-[34px] min-h-[34px] w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-emerald-100 flex items-center justify-center active:scale-95 transition ml-0.5",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-3.5 h-3.5" })
								})
							]
						})]
					})
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "sticky bottom-[calc(5rem+env(safe-area-inset-bottom))] lg:bottom-4 z-20 flex justify-end pointer-events-none",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => {
							triggerSelectionHaptic();
							setIdleMiniBarCollapsed(false);
							onOpenFullPlayer();
						},
						"aria-label": "Open Quran Audio Player",
						className: "pointer-events-auto min-h-[44px] px-4 rounded-full bg-gradient-to-r from-[#09321F] to-[#114B2C] text-[#FEF3C7] border border-[#DFB958]/60 shadow-[0_8px_22px_rgba(7,32,20,0.34)] text-xs font-extrabold inline-flex items-center gap-2 active:scale-95 transition",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Headphones, { className: "w-4 h-4 text-[#FDE68A]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Listen" })]
					})
				})
			]
		})]
	});
};
// src/components/adult/FullScreenQuranPlayer.tsx
var SPEED_OPTIONS = [
	.75,
	1,
	1.25,
	1.5
];
var REPEAT_OPTIONS = [
	1,
	2,
	5,
	"infinite"
];
function formatClockTime(seconds) {
	if (!Number.isFinite(seconds) || seconds <= 0) return "0:00";
	const total = Math.floor(seconds);
	const mins = Math.floor(total / 60);
	const secs = total % 60;
	return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
}
var FullScreenQuranPlayer = ({ open, onClose, user, audioState, bookmarks, onToggleBookmark, onOpenSurahInReader, onSelectReciter, onSelectPlaybackRate, onToast }) => {
	const clock = useAudioPlaybackClock();
	const [scriptStyle] = useQuranScriptStyle();
	const [surahPayload, setSurahPayload] = (0, import_react.useState)(null);
	const [loadingVerses, setLoadingVerses] = (0, import_react.useState)(false);
	const [reciterDrawerOpen, setReciterDrawerOpen] = (0, import_react.useState)(false);
	const activeSurahNumber = audioState.quranSequence.surahNumber || user.lastRead.surahNumber || 1;
	const surahMeta = (0, import_react.useMemo)(() => ALL_114_SURAHS.find((s) => s.number === activeSurahNumber) || ALL_114_SURAHS[0], [activeSurahNumber]);
	const currentAyahNum = audioState.quranSequence.surahNumber === surahMeta.number && audioState.quranSequence.currentAyah ? audioState.quranSequence.currentAyah : user.lastRead.surahNumber === surahMeta.number ? Math.max(1, Math.min(surahMeta.ayahCount, user.lastRead.ayahNumber || 1)) : 1;
	const isPlaying = audioState.status === "playing";
	const isLoading = audioState.status === "loading";
	const isPaused = audioState.status === "paused";
	const isCurrentSurahLoadedInEngine = audioState.quranSequence.surahNumber === surahMeta.number && (isPlaying || isPaused || isLoading);
	const activeReciter = resolveReciterConfig(audioState.quranSequence.reciterName || user.reciterName);
	const currentRate = audioState.playbackRate || user.playbackRate || 1;
	const currentRepeat = audioState.quranSequence.repeatOption || 1;
	(0, import_react.useEffect)(() => {
		if (!open) return;
		const prevOverflow = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		const onKeyDown = (e) => {
			if (e.key === "Escape") onClose();
		};
		window.addEventListener("keydown", onKeyDown);
		return () => {
			document.body.style.overflow = prevOverflow;
			window.removeEventListener("keydown", onKeyDown);
		};
	}, [open, onClose]);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		let cancelled = false;
		setLoadingVerses(true);
		getSurahPayload(surahMeta.number, user.language, activeReciter.label).then((payload) => {
			if (!cancelled) {
				setSurahPayload(payload);
				setLoadingVerses(false);
			}
		}).catch(() => {
			if (!cancelled) {
				setSurahPayload(null);
				setLoadingVerses(false);
			}
		});
		return () => {
			cancelled = true;
		};
	}, [
		open,
		surahMeta.number,
		user.language,
		activeReciter.label
	]);
	const currentAyahObj = (0, import_react.useMemo)(() => {
		if (!surahPayload || surahPayload.ayahs.length === 0) return null;
		return surahPayload.ayahs.find((a) => a.numberInSurah === currentAyahNum) || surahPayload.ayahs[0];
	}, [surahPayload, currentAyahNum]);
	const currentAyahTranslation = (0, import_react.useMemo)(() => {
		if (!currentAyahObj) return "";
		const lang = user.language;
		return currentAyahObj.translations[lang] || currentAyahObj.translations.en || "";
	}, [currentAyahObj, user.language]);
	const isCurrentAyahBookmarked = (0, import_react.useMemo)(() => bookmarks.some((b) => b.surahNumber === surahMeta.number && b.ayahNumber === currentAyahNum), [
		bookmarks,
		surahMeta.number,
		currentAyahNum
	]);
	if (!open) return null;
	const surahProgressPercent = Math.min(100, Math.max(0, Math.round(currentAyahNum / Math.max(1, surahMeta.ayahCount) * 100)));
	const handleTogglePlayPause = () => {
		triggerSelectionHaptic();
		if (isPlaying && isCurrentSurahLoadedInEngine) {
			audioManager.pause();
			return;
		}
		if (isPaused && isCurrentSurahLoadedInEngine) {
			audioManager.resume();
			return;
		}
		audioManager.playFullSurah({
			surahNumber: surahMeta.number,
			startFromAyah: currentAyahNum,
			reciterName: activeReciter.label,
			rate: currentRate,
			repeatOption: currentRepeat,
			onError: (msg) => onToast(msg)
		});
	};
	const handleSwitchSurah = (nextSurahNumber) => {
		triggerSelectionHaptic();
		audioManager.playFullSurah({
			surahNumber: nextSurahNumber,
			startFromAyah: 1,
			reciterName: activeReciter.label,
			rate: currentRate,
			repeatOption: currentRepeat,
			onError: (msg) => onToast(msg)
		});
	};
	const handlePrevAyah = () => {
		triggerLightHaptic();
		if (isCurrentSurahLoadedInEngine && currentAyahNum > 1) {
			audioManager.previousAyah();
			return;
		}
		if (currentAyahNum > 1) audioManager.playFullSurah({
			surahNumber: surahMeta.number,
			startFromAyah: currentAyahNum - 1,
			reciterName: activeReciter.label,
			rate: currentRate,
			repeatOption: currentRepeat,
			onError: (msg) => onToast(msg)
		});
		else {
			const prevSurah = surahMeta.number > 1 ? surahMeta.number - 1 : 114;
			handleSwitchSurah(prevSurah);
		}
	};
	const handleNextAyah = () => {
		triggerLightHaptic();
		if (isCurrentSurahLoadedInEngine && currentAyahNum < surahMeta.ayahCount) {
			audioManager.nextAyah();
			return;
		}
		if (currentAyahNum < surahMeta.ayahCount) audioManager.playFullSurah({
			surahNumber: surahMeta.number,
			startFromAyah: currentAyahNum + 1,
			reciterName: activeReciter.label,
			rate: currentRate,
			repeatOption: currentRepeat,
			onError: (msg) => onToast(msg)
		});
		else {
			const nextSurah = surahMeta.number < 114 ? surahMeta.number + 1 : 1;
			handleSwitchSurah(nextSurah);
		}
	};
	const handleCycleSpeed = () => {
		triggerSelectionHaptic();
		const nextRate = SPEED_OPTIONS[(SPEED_OPTIONS.findIndex((r) => Math.abs(r - currentRate) < .05) + 1) % SPEED_OPTIONS.length];
		audioManager.setPlaybackRate(nextRate);
		onSelectPlaybackRate(nextRate);
	};
	const handleCycleRepeat = () => {
		triggerSelectionHaptic();
		const nextRepeat = REPEAT_OPTIONS[(REPEAT_OPTIONS.indexOf(currentRepeat) + 1) % REPEAT_OPTIONS.length];
		audioManager.setRepeatOption(nextRepeat);
	};
	const handleChooseReciter = (reciterLabel) => {
		triggerSelectionHaptic();
		setReciterDrawerOpen(false);
		audioManager.setReciter(reciterLabel);
		onSelectReciter(reciterLabel);
		if (isPlaying || isPaused) audioManager.playFullSurah({
			surahNumber: surahMeta.number,
			startFromAyah: currentAyahNum,
			reciterName: reciterLabel,
			rate: currentRate,
			repeatOption: currentRepeat,
			onError: (msg) => onToast(msg)
		});
	};
	const handleOpenReader = () => {
		triggerSelectionHaptic();
		onClose();
		onOpenSurahInReader(surahMeta.number, currentAyahNum);
	};
	const repeatLabel = currentRepeat === "infinite" ? "Loop" : `${currentRepeat}×`;
	const sourceText = audioState.quranSequence.playbackSource === "offline_downloaded" ? "Saved offline · Gapless" : isPlaying || isLoading ? "Continuous Qari audio" : "Ready to recite";
	const modalNode = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		role: "dialog",
		"aria-modal": "true",
		"aria-label": `Full Screen Quran Audio Player — ${surahMeta.nameTranslit}`,
		className: "fixed inset-0 z-[80] w-screen h-dvh max-h-dvh flex flex-col bg-[#062115] text-white overflow-hidden",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: "/assets/illustrations/adult_mosque_banner.webp",
				alt: "",
				"aria-hidden": "true",
				referrerPolicy: "no-referrer",
				className: "absolute inset-0 w-full h-full object-cover object-top opacity-22 pointer-events-none select-none"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"aria-hidden": "true",
				className: "absolute inset-0 bg-gradient-to-b from-[#062216]/82 via-[#0A311F]/90 to-[#04170E] pointer-events-none"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative z-10 flex-1 min-h-0 flex flex-col justify-between w-full max-w-xl mx-auto px-4 pt-safe pb-safe overflow-y-auto",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
						className: "flex items-center justify-between gap-3 pt-3 pb-2 shrink-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									triggerLightHaptic();
									onClose();
								},
								"aria-label": "Minimize full screen audio player",
								className: "min-w-[44px] min-h-[44px] w-11 h-11 rounded-full bg-white/10 hover:bg-white/18 border border-[#DFB958]/35 text-white flex items-center justify-center active:scale-95 transition shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "w-5 h-5" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-center min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs font-bold text-[#FDE68A] tracking-wide truncate",
									children: [
										"Surah ",
										surahMeta.number,
										" · ",
										surahMeta.revelationType
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs font-medium text-emerald-100/75 tabular-nums truncate",
									children: [
										"Ayah ",
										currentAyahNum,
										" of ",
										surahMeta.ayahCount
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: handleOpenReader,
								"aria-label": "Open Surah in Quran Reader",
								title: "Open in Reader",
								className: "min-h-[44px] px-3 rounded-full bg-white/10 hover:bg-white/18 border border-[#DFB958]/40 text-[#FEF3C7] text-xs font-bold inline-flex items-center gap-1.5 active:scale-95 transition whitespace-nowrap shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Reader" })]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex-1 flex flex-col justify-center gap-4 py-2 min-h-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-center space-y-1.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative mx-auto w-28 h-28 sm:w-32 sm:h-32 rounded-[28px] overflow-hidden border border-[#DFB958]/55 shadow-[0_14px_34px_rgba(0,0,0,0.42)] bg-[#0A321F]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: "/assets/illustrations/adult_mosque_banner.webp",
										alt: "",
										"aria-hidden": "true",
										referrerPolicy: "no-referrer",
										className: "w-full h-full object-cover opacity-55"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "absolute inset-0 bg-gradient-to-t from-[#062115]/95 via-[#09321F]/45 to-transparent flex flex-col items-center justify-center px-2",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-arabic text-3xl sm:text-4xl font-bold text-[#FDE68A] drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)] leading-none",
											dir: "rtl",
											children: surahMeta.nameArabic
										})
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-2xl font-extrabold tracking-tight text-white leading-tight pt-1",
									children: surahMeta.nameTranslit
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs font-medium text-emerald-100/80",
									children: [
										surahMeta.nameEnglish,
										" · ",
										sourceText
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "pt-1 flex justify-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											triggerLightHaptic();
											setReciterDrawerOpen((prev) => !prev);
										},
										"aria-expanded": reciterDrawerOpen,
										className: "min-h-[38px] px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/16 border border-[#DFB958]/35 text-xs font-semibold text-[#FEF3C7] inline-flex items-center gap-2 transition",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-3.5 h-3.5 text-[#FDE68A] shrink-0" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "truncate max-w-[210px]",
												children: activeReciter.label
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: `w-3.5 h-3.5 text-[#FDE68A] transition-transform ${reciterDrawerOpen ? "rotate-180" : ""}` })
										]
									})
								}),
								reciterDrawerOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-2 mx-auto max-w-sm rounded-2xl bg-[#0B3521] border border-[#DFB958]/40 p-1.5 text-left shadow-xl space-y-1",
									children: VERIFIED_RECITER_EDITIONS.map((reciter) => {
										const selected = reciter.editionId === activeReciter.editionId;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => handleChooseReciter(reciter.label),
											className: `w-full min-h-[42px] px-3 py-2 rounded-xl text-xs font-bold flex items-center justify-between gap-2 transition ${selected ? "bg-[#F5B935] text-[#092417]" : "text-emerald-50 hover:bg-white/10"}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "truncate",
												children: reciter.label
											}), selected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4 shrink-0" })]
										}, reciter.editionId);
									})
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							"aria-label": "Currently reciting verse",
							className: "rounded-[24px] bg-white/[0.07] border border-[#DFB958]/25 px-4 py-4 backdrop-blur-sm space-y-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2 text-xs text-emerald-100/75",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-semibold tabular-nums",
									children: [
										surahMeta.nameTranslit,
										" · ",
										surahMeta.number,
										":",
										currentAyahNum
									]
								}), currentAyahObj && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										triggerSelectionHaptic();
										onToggleBookmark({
											surahNumber: surahMeta.number,
											surahName: surahMeta.nameTranslit,
											ayahNumber: currentAyahNum,
											arabicSnippet: currentAyahObj.arabicUthmani.slice(0, 64)
										});
									},
									"aria-label": isCurrentAyahBookmarked ? "Remove Ayah bookmark" : "Bookmark this Ayah",
									className: `min-w-[36px] min-h-[36px] rounded-full flex items-center justify-center transition ${isCurrentAyahBookmarked ? "bg-[#F5B935] text-[#0A2619]" : "bg-white/10 text-[#FDE68A] hover:bg-white/20"}`,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bookmark, { className: `w-4 h-4 ${isCurrentAyahBookmarked ? "fill-current" : ""}` })
								})]
							}), loadingVerses ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "py-6 flex items-center justify-center gap-2 text-xs text-emerald-100/75",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin text-[#FDE68A]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Loading Surah verses…" })]
							}) : currentAyahObj ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "max-h-40 overflow-y-auto space-y-2.5 pr-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-arabic text-[24px] sm:text-[26px] leading-[2.05] text-right text-white",
									dir: "rtl",
									children: formatAyahTextForScript(currentAyahObj.arabicUthmani, scriptStyle)
								}), currentAyahTranslation && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs sm:text-sm text-emerald-100/85 leading-relaxed",
									children: currentAyahTranslation
								})]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-emerald-100/75 text-center py-3",
								children: [
									"Tap Play to recite ",
									surahMeta.nameTranslit,
									"."
								]
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
						className: "space-y-4 pt-2 pb-5 shrink-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "range",
									min: 0,
									max: clock.durationSec > 0 ? clock.durationSec : 1,
									step: .1,
									value: clock.durationSec > 0 ? Math.min(clock.currentTimeSec, clock.durationSec) : 0,
									onChange: (e) => audioManager.seekTo(Number(e.target.value)),
									"aria-label": "Seek within current Ayah",
									className: "w-full h-1.5 rounded-full accent-[#F5B935] bg-white/20 cursor-pointer"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between text-xs font-medium text-emerald-100/75 tabular-nums",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatClockTime(clock.currentTimeSec) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
											"Surah · ",
											surahProgressPercent,
											"%"
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatClockTime(clock.durationSec) })
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2 px-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => handleSwitchSurah(surahMeta.number > 1 ? surahMeta.number - 1 : 114),
										"aria-label": "Previous Surah",
										title: "Previous Surah",
										className: "min-w-[44px] min-h-[44px] w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center active:scale-95 transition",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SkipBack, { className: "w-4 h-4 fill-current" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: handlePrevAyah,
										"aria-label": "Previous Ayah",
										title: "Previous Ayah",
										className: "min-w-[44px] min-h-[44px] w-11 h-11 rounded-full bg-white/12 hover:bg-white/22 text-white flex items-center justify-center active:scale-95 transition",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "w-5 h-5" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: handleTogglePlayPause,
										"aria-label": isPlaying ? "Pause Recitation" : "Play Recitation",
										className: "w-16 h-16 rounded-full bg-gradient-to-b from-[#FDE073] via-[#F5B935] to-[#DF9C18] text-[#082215] border-2 border-[#FEF3C7]/80 shadow-[0_10px_28px_rgba(245,185,53,0.38)] flex items-center justify-center active:scale-95 transition",
										children: isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-6 h-6 animate-spin" }) : isPlaying ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { className: "w-7 h-7 fill-current" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-7 h-7 fill-current ml-0.5" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: handleNextAyah,
										"aria-label": "Next Ayah",
										title: "Next Ayah",
										className: "min-w-[44px] min-h-[44px] w-11 h-11 rounded-full bg-white/12 hover:bg-white/22 text-white flex items-center justify-center active:scale-95 transition",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-5 h-5" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => handleSwitchSurah(surahMeta.number < 114 ? surahMeta.number + 1 : 1),
										"aria-label": "Next Surah",
										title: "Next Surah",
										className: "min-w-[44px] min-h-[44px] w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center active:scale-95 transition",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SkipForward, { className: "w-4 h-4 fill-current" })
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-3 gap-2 pt-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: handleCycleSpeed,
										"aria-label": `Playback speed ${currentRate}x`,
										className: "min-h-[44px] rounded-2xl bg-white/10 hover:bg-white/16 border border-white/10 text-xs font-bold text-emerald-50 flex items-center justify-center gap-1.5 active:scale-95 transition tabular-nums",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
											"Speed ",
											currentRate,
											"×"
										] })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: handleCycleRepeat,
										"aria-label": `Repeat mode ${repeatLabel}`,
										className: `min-h-[44px] rounded-2xl border text-xs font-bold flex items-center justify-center gap-1.5 active:scale-95 transition ${currentRepeat !== 1 ? "bg-[#F5B935]/20 border-[#DFB958]/65 text-[#FDE68A]" : "bg-white/10 hover:bg-white/16 border-white/10 text-emerald-50"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Repeat, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: repeatLabel })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											triggerLightHaptic();
											audioManager.stopAll();
										},
										"aria-label": "Stop Recitation",
										className: "min-h-[44px] rounded-2xl bg-white/10 hover:bg-white/16 border border-white/10 text-xs font-bold text-emerald-50 flex items-center justify-center gap-1.5 active:scale-95 transition",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Square, { className: "w-3.5 h-3.5 fill-current" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Stop" })]
									})
								]
							})
						]
					})
				]
			})
		]
	});
	if (typeof document !== "undefined") return (0, import_react_dom.createPortal)(modalNode, document.body);
	return modalNode;
};
// src/components/adult/QuranFocusModeOverlay.tsx
var FOCUS_ARABIC_SIZES = {
	1: "text-[28px] sm:text-[34px] leading-[2.25]",
	2: "text-[34px] sm:text-[40px] leading-[2.3]",
	3: "text-[40px] sm:text-[46px] leading-[2.35]",
	4: "text-[46px] sm:text-[54px] leading-[2.4]"
};
/**
* Full-screen distraction-free Quran Focus Mode.
* Hides all app chrome and expands Arabic calligraphy into a serene parchment / night-emerald canvas.
*/
var QuranFocusModeOverlay = ({ open, onExit, surahPayload, activeAyahIdx, scriptStyle, arabicFontScale, darkMode, translationText, audioState, onChangeFontScale, onPrevAyah, onNextAyah, onTogglePlayAyah }) => {
	const [controlsVisible, setControlsVisible] = (0, import_react.useState)(true);
	const [showSubtleTranslation, setShowSubtleTranslation] = (0, import_react.useState)(false);
	const currentAyah = surahPayload.ayahs[activeAyahIdx] || surahPayload.ayahs[0];
	const isPlaying = audioState.status === "playing";
	const isLoading = audioState.status === "loading";
	(0, import_react.useEffect)(() => {
		if (!open) return;
		const prevOverflow = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		const handleKeyDown = (e) => {
			if (e.key === "Escape") onExit();
			else if (e.key === "ArrowRight" || e.key === "ArrowUp") onPrevAyah();
			else if (e.key === "ArrowLeft" || e.key === "ArrowDown") onNextAyah();
		};
		window.addEventListener("keydown", handleKeyDown);
		return () => {
			document.body.style.overflow = prevOverflow;
			window.removeEventListener("keydown", handleKeyDown);
		};
	}, [
		open,
		onExit,
		onPrevAyah,
		onNextAyah
	]);
	if (!open || !currentAyah) return null;
	const sizeClass = FOCUS_ARABIC_SIZES[arabicFontScale] || FOCUS_ARABIC_SIZES[2];
	const canGoPrev = activeAyahIdx > 0;
	const canGoNext = activeAyahIdx < surahPayload.ayahs.length - 1;
	const overlay = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		role: "dialog",
		"aria-modal": "true",
		"aria-label": `Focus Mode — ${surahPayload.meta.nameTranslit} Ayah ${currentAyah.numberInSurah}`,
		className: `fixed inset-0 z-[85] w-screen h-dvh max-h-dvh flex flex-col justify-between overflow-hidden transition-colors duration-300 ${darkMode ? "bg-[#051B11] text-[#FBF8F0]" : "bg-[#FAF6EC] text-[#0E2A1C]"}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `relative z-20 flex items-center justify-between gap-2 px-4 pt-safe pt-3 pb-2 transition-opacity duration-200 ${controlsVisible ? "opacity-100" : "opacity-0 pointer-events-none"}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: `text-xs font-extrabold tracking-tight truncate ${darkMode ? "text-[#FDE68A]" : "text-[#14532D]"}`,
						children: [
							surahPayload.meta.nameTranslit,
							" · ",
							surahPayload.meta.number,
							":",
							currentAyah.numberInSurah
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: `text-[11px] font-medium tabular-nums ${darkMode ? "text-emerald-200/70" : "text-[#52655A]"}`,
						children: [
							"Ayah ",
							currentAyah.numberInSurah,
							" of ",
							surahPayload.meta.ayahCount,
							currentAyah.mushafPage ? ` · Page ${currentAyah.mushafPage}` : ""
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1.5 shrink-0",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: (e) => {
								e.stopPropagation();
								triggerLightHaptic();
								onChangeFontScale(Math.max(1, arabicFontScale - 1));
							},
							disabled: arabicFontScale <= 1,
							"aria-label": "Decrease Arabic text size",
							className: `min-w-[40px] min-h-[40px] rounded-full text-xs font-semibold border transition disabled:opacity-35 ${darkMode ? "bg-emerald-950/70 border-[#DFB958]/30 text-[#FDE68A]" : "bg-[#FFFDF8] border-[#DFC996] text-[#14532D]"}`,
							children: "A-"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: (e) => {
								e.stopPropagation();
								triggerLightHaptic();
								onChangeFontScale(Math.min(4, arabicFontScale + 1));
							},
							disabled: arabicFontScale >= 4,
							"aria-label": "Increase Arabic text size",
							className: `min-w-[40px] min-h-[40px] rounded-full text-xs font-semibold border transition disabled:opacity-35 ${darkMode ? "bg-emerald-950/70 border-[#DFB958]/30 text-[#FDE68A]" : "bg-[#FFFDF8] border-[#DFC996] text-[#14532D]"}`,
							children: "A+"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: (e) => {
								e.stopPropagation();
								triggerSelectionHaptic();
								setShowSubtleTranslation((prev) => !prev);
							},
							"aria-pressed": showSubtleTranslation,
							"aria-label": showSubtleTranslation ? "Hide translation" : "Show translation",
							className: `min-w-[40px] min-h-[40px] rounded-full border flex items-center justify-center transition ${showSubtleTranslation ? "bg-[#14532D] border-[#DFB958] text-[#FDE68A]" : darkMode ? "bg-emerald-950/70 border-[#DFB958]/30 text-[#FDE68A]" : "bg-[#FFFDF8] border-[#DFC996] text-[#14532D]"}`,
							children: showSubtleTranslation ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-4 h-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "w-4 h-4" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: (e) => {
								e.stopPropagation();
								triggerSelectionHaptic();
								onExit();
							},
							"aria-label": "Exit Focus Mode",
							className: `min-h-[40px] px-3.5 rounded-full text-xs font-extrabold inline-flex items-center gap-1.5 border transition active:scale-95 ${darkMode ? "bg-[#14532D] border-[#DFB958]/60 text-[#FEF3C7]" : "bg-[#14532D] border-[#14532D] text-white shadow-xs"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minimize2, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Exit" })]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				onClick: () => setControlsVisible((prev) => !prev),
				className: "flex-1 min-h-0 overflow-y-auto px-6 sm:px-10 py-6 flex flex-col items-center justify-center cursor-pointer select-text",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-3xl mx-auto space-y-6 text-center",
					children: [
						activeAyahIdx === 0 && surahPayload.meta.number !== 1 && surahPayload.meta.number !== 9 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							dir: "rtl",
							lang: "ar",
							className: `font-arabic text-2xl sm:text-3xl font-bold ${darkMode ? "text-[#FDE68A]/90" : "text-[#14532D]"}`,
							children: "بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							dir: "rtl",
							lang: "ar",
							className: `${getArabicScriptFontClass(scriptStyle)} ${sizeClass} font-normal text-center tracking-normal`,
							children: [
								formatAyahTextForScript(currentAyah.arabicUthmani, scriptStyle),
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: `inline-block font-arabic text-[0.7em] align-middle mx-1 ${darkMode ? "text-[#DFB958]" : "text-[#B47B12]"}`,
									children: [
										"﴿",
										currentAyah.numberInSurah,
										"﴾"
									]
								})
							]
						}),
						showSubtleTranslation && translationText && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: `text-sm sm:text-base leading-relaxed max-w-2xl mx-auto pt-2 border-t ${darkMode ? "text-emerald-100/80 border-white/10" : "text-[#3E5247] border-[#E5DAC2]"}`,
							children: translationText
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: `relative z-20 px-5 pb-safe pb-5 pt-2 transition-opacity duration-200 ${controlsVisible ? "opacity-100" : "opacity-0 pointer-events-none"}`,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-md mx-auto flex items-center justify-between gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: !canGoPrev,
							onClick: (e) => {
								e.stopPropagation();
								triggerLightHaptic();
								onPrevAyah();
							},
							"aria-label": "Previous Ayah",
							className: `min-h-[46px] px-4 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 border transition active:scale-95 disabled:opacity-35 ${darkMode ? "bg-emerald-950/70 border-[#DFB958]/30 text-emerald-50" : "bg-[#FFFDF8] border-[#DFC996] text-[#14532D] shadow-xs"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Prev" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: (e) => {
								e.stopPropagation();
								triggerSelectionHaptic();
								onTogglePlayAyah(currentAyah);
							},
							"aria-label": isPlaying ? "Pause Recitation" : "Play Recitation",
							className: "min-w-[54px] min-h-[54px] w-14 h-14 rounded-full bg-gradient-to-b from-[#176136] to-[#0D3F26] border-2 border-[#DFB958]/70 text-[#FEF3C7] shadow-[0_8px_22px_rgba(7,32,20,0.32)] flex items-center justify-center active:scale-95 transition",
							children: isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-5 h-5 animate-spin text-[#FDE68A]" }) : isPlaying ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { className: "w-5 h-5 fill-current" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-5 h-5 fill-current ml-0.5" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: !canGoNext,
							onClick: (e) => {
								e.stopPropagation();
								triggerLightHaptic();
								onNextAyah();
							},
							"aria-label": "Next Ayah",
							className: `min-h-[46px] px-4 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 border transition active:scale-95 disabled:opacity-35 ${darkMode ? "bg-emerald-950/70 border-[#DFB958]/30 text-emerald-50" : "bg-[#FFFDF8] border-[#DFC996] text-[#14532D] shadow-xs"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Next" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4" })]
						})
					]
				})
			})
		]
	});
	if (typeof document !== "undefined") return (0, import_react_dom.createPortal)(overlay, document.body);
	return overlay;
};
// src/components/adult/SalahHubOverview.tsx
var FIVE_PRAYERS = [
	"Fajr",
	"Dhuhr",
	"Asr",
	"Maghrib",
	"Isha"
];
/**
* Formats 24-hour ("04:45", "15:24") or 12-hour strings into crisp 12-hour AM/PM ("4:45 AM", "3:24 PM").
*/
function formatPrayerTime12h(rawTime) {
	if (!rawTime) return "--:--";
	const cleaned = rawTime.trim();
	if (/(AM|PM)$/i.test(cleaned)) return cleaned.replace(/^0(\d:)/, "$1").toUpperCase();
	const match = cleaned.match(/^(\d{1,2}):(\d{2})/);
	if (!match) return cleaned;
	const h24 = parseInt(match[1], 10);
	const mins = match[2];
	if (Number.isNaN(h24)) return cleaned;
	const suffix = h24 >= 12 ? "PM" : "AM";
	return `${h24 % 12 === 0 ? 12 : h24 % 12}:${mins} ${suffix}`;
}
/**
* Painterly daylight sunlit emerald-dome mosque illustration for the Next Prayer hero card.
*/
var SalahDaylightMosqueArtwork = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
	viewBox: "0 0 220 220",
	className: "w-full h-full object-cover select-none",
	role: "img",
	"aria-label": "Sunlit emerald dome mosque illustration",
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("defs", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
				id: "salahSkyGrad",
				x1: "0",
				y1: "0",
				x2: "0.4",
				y2: "1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "0%",
						stopColor: "#CBE4C6"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "48%",
						stopColor: "#F5F3D8"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "100%",
						stopColor: "#DFEAD0"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("radialGradient", {
				id: "salahMorningSun",
				cx: "55%",
				cy: "28%",
				r: "45%",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "0%",
						stopColor: "#FFFDF0",
						stopOpacity: "0.95"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "60%",
						stopColor: "#F8F1C9",
						stopOpacity: "0.4"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "100%",
						stopColor: "#F8F1C9",
						stopOpacity: "0"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
				id: "salahDomeMain",
				x1: "0.2",
				y1: "0",
				x2: "0.85",
				y2: "1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "0%",
						stopColor: "#3B8D52"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "52%",
						stopColor: "#1B6435"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "100%",
						stopColor: "#0E3E21"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
				id: "salahWallCream",
				x1: "0",
				y1: "0",
				x2: "0",
				y2: "1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
					offset: "0%",
					stopColor: "#FFFBF0"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
					offset: "100%",
					stopColor: "#E9DEC1"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
				id: "salahGroundGrad",
				x1: "0",
				y1: "0",
				x2: "0",
				y2: "1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
					offset: "0%",
					stopColor: "#4A8E4B"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
					offset: "100%",
					stopColor: "#164A27"
				})]
			})
		] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			width: "220",
			height: "220",
			fill: "url(#salahSkyGrad)"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "118",
			cy: "64",
			r: "78",
			fill: "url(#salahMorningSun)"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
			cx: "48",
			cy: "54",
			rx: "34",
			ry: "12",
			fill: "#FFFFFF",
			opacity: "0.48"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
			cx: "174",
			cy: "48",
			rx: "32",
			ry: "11",
			fill: "#FFFFFF",
			opacity: "0.42"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M0 164 Q54 142 114 156 T220 148 V220 H0 Z",
			fill: "#89B57D",
			opacity: "0.65"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "29",
			y: "76",
			width: "13",
			height: "96",
			rx: "2",
			fill: "url(#salahWallCream)",
			stroke: "#D4C49E",
			strokeWidth: "1"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "26",
			y: "96",
			width: "19",
			height: "5",
			rx: "2",
			fill: "#E3D4AE"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "27",
			y: "122",
			width: "17",
			height: "4",
			rx: "2",
			fill: "#E3D4AE"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M29 76 C29 66 33 60 35.5 55 C38 60 42 66 42 76 Z",
			fill: "url(#salahDomeMain)"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M35.5 55 V46",
			stroke: "#C89B3C",
			strokeWidth: "1.6",
			strokeLinecap: "round"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "35.5",
			cy: "46",
			r: "1.8",
			fill: "#E5B94C"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "178",
			y: "76",
			width: "13",
			height: "96",
			rx: "2",
			fill: "url(#salahWallCream)",
			stroke: "#D4C49E",
			strokeWidth: "1"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "175",
			y: "96",
			width: "19",
			height: "5",
			rx: "2",
			fill: "#E3D4AE"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "176",
			y: "122",
			width: "17",
			height: "4",
			rx: "2",
			fill: "#E3D4AE"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M178 76 C178 66 182 60 184.5 55 C187 60 191 66 191 76 Z",
			fill: "url(#salahDomeMain)"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M184.5 55 V46",
			stroke: "#C89B3C",
			strokeWidth: "1.6",
			strokeLinecap: "round"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "184.5",
			cy: "46",
			r: "1.8",
			fill: "#E5B94C"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M48 124 C48 106 58 98 68 95 C78 98 88 106 88 124 Z",
			fill: "url(#salahDomeMain)"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M132 124 C132 106 142 98 152 95 C162 98 172 106 172 124 Z",
			fill: "url(#salahDomeMain)"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M74 116 C74 82 91 66 110 58 C129 66 146 82 146 116 Z",
			fill: "url(#salahDomeMain)"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M98 114 C98 86 103 70 110 61",
			fill: "none",
			stroke: "#6CC282",
			strokeWidth: "2.4",
			opacity: "0.45"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M110 58 V41",
			stroke: "#C89B3C",
			strokeWidth: "2.2",
			strokeLinecap: "round"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M107.5 39 A4.5 4.5 0 1 0 113.5 39 A3.4 3.4 0 1 1 107.5 39 Z",
			fill: "#DFAA37"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "44",
			y: "122",
			width: "132",
			height: "62",
			rx: "3",
			fill: "url(#salahWallCream)",
			stroke: "#D7C7A2",
			strokeWidth: "1.2"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "82",
			y: "112",
			width: "56",
			height: "72",
			rx: "3",
			fill: "#FFFDF6",
			stroke: "#D7C7A2",
			strokeWidth: "1.3"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M95 184 V148 C95 135 103 128 110 124 C117 128 125 135 125 148 V184 Z",
			fill: "#1F5935"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M100 184 V152 C100 142 105 137 110 134 C115 137 120 142 120 152 V184 Z",
			fill: "#FBF3D9"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M105 184 V158 C105 151 107.5 148 110 146 C112.5 148 115 151 115 158 V184 Z",
			fill: "#316A44",
			opacity: "0.85"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M55 184 V152 C55 144 60 140 65 138 C70 140 75 144 75 152 V184 Z",
			fill: "#2A653F",
			opacity: "0.88"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M145 184 V152 C145 144 150 140 155 138 C160 140 165 144 165 152 V184 Z",
			fill: "#2A653F",
			opacity: "0.88"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "18",
			cy: "158",
			r: "24",
			fill: "#2C703B"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "38",
			cy: "170",
			r: "20",
			fill: "#1E582C"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "204",
			cy: "156",
			r: "24",
			fill: "#2C703B"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "184",
			cy: "170",
			r: "20",
			fill: "#1E582C"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M0 182 Q110 176 220 182 V220 H0 Z",
			fill: "url(#salahGroundGrad)"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M92 184 H128 L142 220 H78 Z",
			fill: "#EDE3C7",
			opacity: "0.92"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M97 192 H123 M93 200 H127 M88 209 H132",
			stroke: "#CFC29E",
			strokeWidth: "1.5"
		})
	]
});
/**
* Soft layered sage-emerald mosque illustration for the left side of the Salah Reminder banner.
*/
var SalahReminderMosqueArtwork = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
	viewBox: "0 0 132 96",
	className: "w-full h-full object-cover select-none",
	"aria-hidden": "true",
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
			id: "remDome",
			x1: "0.2",
			y1: "0",
			x2: "0.8",
			y2: "1",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
				offset: "0%",
				stopColor: "#3C8D52"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
				offset: "100%",
				stopColor: "#124524"
			})]
		}) }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M8 76 C8 61 17 53 26 49 C35 53 44 61 44 76 Z",
			fill: "#77B079",
			opacity: "0.45"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M82 76 C82 62 91 55 100 51 C109 55 118 62 118 76 Z",
			fill: "#77B079",
			opacity: "0.45"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "19",
			y: "34",
			width: "6",
			height: "58",
			rx: "1.5",
			fill: "#256E3D"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M19 34 L22 21 L25 34 Z",
			fill: "#17512B"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "103",
			y: "34",
			width: "6",
			height: "58",
			rx: "1.5",
			fill: "#256E3D"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M103 34 L106 21 L109 34 Z",
			fill: "#17512B"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M40 60 C40 37 51 26 64 21 C77 26 88 37 88 60 Z",
			fill: "url(#remDome)"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M64 21 V11",
			stroke: "#1E5F35",
			strokeWidth: "2",
			strokeLinecap: "round"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "64",
			cy: "11",
			r: "2",
			fill: "#2F7E48"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "26",
			y: "58",
			width: "76",
			height: "38",
			rx: "2",
			fill: "#2D7846"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M55 96 V75 C55 68 59 64 64 62 C69 64 73 68 73 75 V96 Z",
			fill: "#113F21"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M35 96 V79 C35 74 38 71 41 70 C44 71 47 74 47 79 V96 Z",
			fill: "#174C29"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M81 96 V79 C81 74 84 71 87 70 C90 71 93 74 93 79 V96 Z",
			fill: "#174C29"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "11",
			cy: "84",
			r: "14",
			fill: "#1E5C31"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "116",
			cy: "85",
			r: "13",
			fill: "#2A703F",
			opacity: "0.85"
		})
	]
});
/**
* Custom crisp Fajr dome-over-horizon icon matching the screenshot's Fajr tile.
*/
var FajrDomeIcon = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
	viewBox: "0 0 36 36",
	className: "w-7 h-7 text-[#14532D] dark:text-[#FDE68A]",
	"aria-hidden": "true",
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M18 6 V11",
			stroke: "currentColor",
			strokeWidth: "2",
			strokeLinecap: "round"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M9 22 C9 15 13 11.5 18 10 C23 11.5 27 15 27 22 Z",
			fill: "currentColor"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M6 23 H30",
			stroke: "currentColor",
			strokeWidth: "2.2",
			strokeLinecap: "round"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M10 27 H26",
			stroke: "currentColor",
			strokeWidth: "2",
			strokeLinecap: "round",
			opacity: "0.65"
		})
	]
});
/**
* Custom crisp emerald Tasbih prayer beads icon matching the screenshot's Tasbih Counter card.
*/
var TasbihBeadsIcon = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
	viewBox: "0 0 40 40",
	className: "w-6 h-6 text-[#14532D] dark:text-[#FDE68A]",
	"aria-hidden": "true",
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "20",
			cy: "8",
			r: "2.3",
			fill: "currentColor"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "26.5",
			cy: "10.2",
			r: "2.2",
			fill: "currentColor"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "30",
			cy: "16",
			r: "2.2",
			fill: "currentColor"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "29",
			cy: "22.5",
			r: "2.2",
			fill: "currentColor"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "24",
			cy: "26.8",
			r: "2.2",
			fill: "currentColor"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "17.5",
			cy: "27.5",
			r: "2.2",
			fill: "currentColor"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "12",
			cy: "24",
			r: "2.2",
			fill: "currentColor"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "10.2",
			cy: "17.8",
			r: "2.2",
			fill: "currentColor"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "13.5",
			cy: "11.5",
			r: "2.2",
			fill: "currentColor"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M17.5 29.5 L14.5 34.5 M18.5 29.5 L18.5 35.5",
			stroke: "currentColor",
			strokeWidth: "1.9",
			strokeLinecap: "round"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "12.5",
			cy: "32.5",
			r: "1.7",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "1.6"
		})
	]
});
var PrayerScheduleIcon = ({ prayer }) => {
	switch (prayer) {
		case "Fajr": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FajrDomeIcon, {});
		case "Dhuhr": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "w-7 h-7 text-[#EAB308] fill-[#FACC15]" });
		case "Asr": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "w-7 h-7 text-[#D97706]" });
		case "Maghrib": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sunrise, { className: "w-7 h-7 text-[#D97706]" });
		case "Isha": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "w-6 h-6 text-[#D97706] fill-[#FDE047]/45" });
	}
};
var SalahHubOverview = ({ prayerTimings, activeSalahPrayers, nextPrayer, countdownLabel, isRolloverToTomorrow, loggedTodayCount, remindersEnabledCount, isNextPrayerReminderOn, onTogglePrayer, onOpenSalahTracker, onOpenQibla, onOpenTasbih, onOpenReminders, onQuickNotifyNextPrayer }) => {
	const { language } = useTranslation();
	const shell = getAppShellLocaleLabels(language);
	const ui = getDeepUiCopy(language);
	const nextPrayerTime12 = formatPrayerTime12h(prayerTimings[nextPrayer]);
	const dailyRingRadius = 18;
	const dailyRingCircumference = 2 * Math.PI * dailyRingRadius;
	const dailyRingOffset = dailyRingCircumference * (1 - Math.min(5, Math.max(0, loggedTodayCount)) / 5);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3 sm:space-y-3.5 max-w-4xl mx-auto",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				"aria-label": "Next Prayer Summary",
				className: "rounded-[24px] bg-[var(--bg-surface)] border border-[#E5E5D8] dark:border-[var(--border-subtle)] p-3 min-[390px]:p-3.5 shadow-[0_6px_22px_rgba(18,52,32,0.08)] dark:shadow-none",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-1 min-[345px]:grid-cols-[minmax(118px,43%)_minmax(0,1fr)] gap-3 sm:gap-4 items-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-full max-w-[168px] mx-auto aspect-square rounded-[18px] overflow-hidden border border-[#D8E5CF] dark:border-emerald-900/60 bg-[#E6EFE0] shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SalahDaylightMosqueArtwork, {})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col justify-between gap-2 min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[13px] font-semibold text-[#2E4838] dark:text-emerald-200/85 leading-snug",
											children: [shell.nextPrayerLabel, isRolloverToTomorrow ? " · +1d" : ""]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
											className: "text-[26px] min-[390px]:text-[28px] font-extrabold tracking-tight text-[#112A1E] dark:text-white leading-none",
											children: localizePrayerName(nextPrayer, language)
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											triggerSelectionHaptic();
											onOpenSalahTracker();
										},
										"aria-label": `Daily Salah progress ${loggedTodayCount} of 5 prayers completed`,
										className: "relative w-12 h-12 rounded-full flex items-center justify-center shrink-0 active:scale-95 transition",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
											className: "w-12 h-12 -rotate-90",
											viewBox: "0 0 44 44",
											"aria-hidden": "true",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
												cx: "22",
												cy: "22",
												r: dailyRingRadius,
												fill: "none",
												stroke: "currentColor",
												className: "text-emerald-900/15 dark:text-emerald-200/20",
												strokeWidth: "4"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
												cx: "22",
												cy: "22",
												r: dailyRingRadius,
												fill: "none",
												stroke: loggedTodayCount >= 5 ? "#F59E0B" : "#16A34A",
												strokeWidth: "4",
												strokeLinecap: "round",
												strokeDasharray: dailyRingCircumference,
												strokeDashoffset: dailyRingOffset,
												className: "transition-all duration-500"
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "absolute text-[11px] font-extrabold text-[#112A1E] dark:text-[#FDE68A] tabular-nums",
											children: [loggedTodayCount, "/5"]
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-full rounded-[14px] bg-[#D6E9C9] dark:bg-emerald-900/60 border border-[#C3DFB2] dark:border-emerald-700/50 px-2.5 py-2 mt-1.5 text-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[20px] min-[390px]:text-[22px] sm:text-[24px] font-extrabold tracking-tight text-[#112A1E] dark:text-[#FDE68A] tabular-nums leading-none whitespace-nowrap",
										children: nextPrayerTime12
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs font-bold text-[#273F31] dark:text-emerald-100/90 flex items-center gap-1.5 tabular-nums pt-1 leading-snug",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-3.5 h-3.5 text-[#14532D] dark:text-[#FDE68A] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: countdownLabel })]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex justify-end pt-0.5",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									triggerSelectionHaptic();
									onQuickNotifyNextPrayer();
								},
								"aria-label": `Set notification for ${nextPrayer}`,
								className: `min-h-[44px] px-3.5 rounded-full border text-xs font-extrabold inline-flex items-center gap-1.5 active:scale-95 transition whitespace-nowrap ${isNextPrayerReminderOn ? "bg-[#E5F4DC] dark:bg-emerald-900/60 border-[#8CC184] dark:border-emerald-600 text-[#14532D] dark:text-[#FDE68A]" : "bg-[#F3F8EE] dark:bg-[var(--bg-elevated)] border-[#B8D7AC] dark:border-[var(--border-subtle)] text-[#14532D] dark:text-emerald-200"}`,
								children: [isNextPrayerReminderOn ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BellRing, { className: "w-3.5 h-3.5 shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isNextPrayerReminderOn ? "Notifying" : "Notify Me" })]
							})
						})]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				"aria-label": "Daily Prayer Schedule",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-5 gap-1 min-[390px]:gap-1.5 sm:gap-2.5",
					children: FIVE_PRAYERS.map((prayer) => {
						const isNext = prayer === nextPrayer;
						const status = activeSalahPrayers[prayer] || "pending";
						const isLogged = status === "prayed_on_time" || status === "prayed" || status === "qaza" || status === "excused";
						const time12 = formatPrayerTime12h(prayerTimings[prayer]);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								if (isLogged) triggerLightHaptic();
								else triggerSuccessHaptic();
								onTogglePrayer(prayer);
							},
							"aria-pressed": isLogged,
							"aria-label": `${prayer} at ${time12}${isLogged ? ", logged" : ", tap to mark prayed"}`,
							className: `relative min-h-[108px] min-[390px]:min-h-[114px] sm:min-h-[120px] rounded-[20px] min-[390px]:rounded-[22px] px-0.5 min-[420px]:px-1 py-2.5 flex flex-col items-center justify-between text-center border transition active:scale-[0.96] ${isNext ? "bg-gradient-to-b from-[#E1F3D4] via-[#E7F6DC] to-[#D6ECC5] dark:from-[#123B26] dark:via-[#103320] dark:to-[#0C2919] border-[#96CB88] dark:border-emerald-500/60 shadow-[0_4px_14px_rgba(34,139,78,0.14)]" : "bg-[var(--bg-surface)] border-[#E6E5D8] dark:border-[var(--border-subtle)] hover:border-[#BFD9B2] shadow-[0_3px_10px_rgba(18,52,32,0.04)] dark:shadow-none"}`,
							children: [
								isLogged && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"aria-hidden": "true",
									className: "absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-[#14532D] text-[#FDE68A] flex items-center justify-center shadow-xs",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-2.5 h-2.5 stroke-[3]" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-8 h-8 flex items-center justify-center mt-0.5 shrink-0",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PrayerScheduleIcon, { prayer })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-0.5 w-full",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] min-[390px]:text-[12px] sm:text-[13px] font-extrabold tracking-[-0.02em] text-[#112A1E] dark:text-white leading-tight",
										children: localizePrayerName(prayer, language)
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[10.5px] min-[390px]:text-[11px] sm:text-xs font-bold tracking-[-0.03em] text-[#284234] dark:text-emerald-100/90 tabular-nums leading-tight whitespace-nowrap",
										children: time12
									})]
								})
							]
						}, prayer);
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				"aria-label": "Salah Tracker",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => {
						triggerSelectionHaptic();
						onOpenSalahTracker();
					},
					className: "w-full min-h-[78px] rounded-[22px] bg-[var(--bg-surface)] border border-[#E5E5D8] dark:border-[var(--border-subtle)] hover:border-[#BFD9B2] px-3.5 min-[390px]:px-4 py-3.5 shadow-[0_4px_14px_rgba(18,52,32,0.06)] dark:shadow-none flex items-center justify-between gap-3 text-left active:scale-[0.99] transition",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3 min-w-0 flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-11 h-11 rounded-full bg-[#EAF4E2] dark:bg-emerald-900/50 border border-[#D4E6C8] dark:border-emerald-700/40 text-[#14532D] dark:text-[#FDE68A] flex items-center justify-center shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-5 h-5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[15px] font-extrabold text-[#112A1E] dark:text-white leading-snug",
								children: language === "en" ? "Salah Tracker" : ui.sidebarSalahGuides
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-medium text-[#3B5446] dark:text-emerald-100/80 mt-0.5 leading-snug tabular-nums",
								children: loggedTodayCount > 0 ? `${loggedTodayCount}/5 · ${ui.worshipSalah}` : shell.todaysPrayerTimes
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "min-h-[44px] px-4 rounded-full bg-gradient-to-b from-[#175B32] to-[#0D3D20] text-white text-xs font-extrabold inline-flex items-center gap-1.5 shrink-0 whitespace-nowrap shadow-[0_3px_10px_rgba(20,83,45,0.28)]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: ui.badgeOpen }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "w-3.5 h-3.5" })]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				"aria-label": "Qibla and Tasbih Quick Access",
				className: "grid grid-cols-1 min-[330px]:grid-cols-2 gap-2.5 sm:gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => {
						triggerSelectionHaptic();
						onOpenQibla();
					},
					className: "min-h-[78px] rounded-[22px] bg-[var(--bg-surface)] border border-[#E5E5D8] dark:border-[var(--border-subtle)] hover:border-[#BFD9B2] px-2.5 min-[390px]:px-3 py-3 shadow-[0_4px_14px_rgba(18,52,32,0.05)] dark:shadow-none flex items-center gap-2 min-[390px]:gap-2.5 text-left active:scale-[0.98] transition",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-9 h-9 min-[390px]:w-10 min-[390px]:h-10 rounded-full bg-[#E5F2DA] dark:bg-emerald-900/50 border border-[#CFE4BF] dark:border-emerald-700/40 text-[#14532D] dark:text-[#FDE68A] flex items-center justify-center shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Compass, { className: "w-5 h-5" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[12.5px] min-[390px]:text-[13.5px] sm:text-sm font-extrabold tracking-[-0.015em] text-[#112A1E] dark:text-white leading-tight",
							children: language === "en" ? "Qibla Direction" : ui.sidebarQiblaCompass
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-[11px] min-[390px]:text-[11.5px] font-medium text-[#3B5446] dark:text-emerald-100/80 mt-0.5 leading-snug inline-flex items-center gap-1 flex-wrap",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: ui.qiblaSubtitle }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "w-3 h-3 text-[#14532D] dark:text-[#FDE68A] shrink-0" })]
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => {
						triggerSelectionHaptic();
						onOpenTasbih();
					},
					className: "min-h-[78px] rounded-[22px] bg-[var(--bg-surface)] border border-[#E5E5D8] dark:border-[var(--border-subtle)] hover:border-[#BFD9B2] px-2.5 min-[390px]:px-3 py-3 shadow-[0_4px_14px_rgba(18,52,32,0.05)] dark:shadow-none flex items-center gap-2 min-[390px]:gap-2.5 text-left active:scale-[0.98] transition",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-9 h-9 min-[390px]:w-10 min-[390px]:h-10 rounded-full bg-[#EAF4E2] dark:bg-emerald-900/50 border border-[#D4E6C8] dark:border-emerald-700/40 flex items-center justify-center shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TasbihBeadsIcon, {})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[12.5px] min-[390px]:text-[13.5px] sm:text-sm font-extrabold tracking-[-0.015em] text-[#112A1E] dark:text-white leading-tight",
							children: language === "en" ? "Tasbih Counter" : ui.sidebarTasbihCounter
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-[11px] min-[390px]:text-[11.5px] font-medium text-[#3B5446] dark:text-emerald-100/80 mt-0.5 leading-snug inline-flex items-center gap-1 flex-wrap",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: ui.tasbihSubtitle }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "w-3 h-3 text-[#14532D] dark:text-[#FDE68A] shrink-0" })]
						})]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				"aria-label": "Salah Reminder",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-[22px] bg-gradient-to-r from-[#DCEFD0] via-[#D8ECCB] to-[#CCE5BD] dark:from-[#0E3120] dark:via-[#123D27] dark:to-[#0C2B1C] border border-[#B2D7A0] dark:border-emerald-700/50 shadow-[0_4px_14px_rgba(18,52,32,0.07)] px-2.5 min-[420px]:px-3 py-2.5 grid grid-cols-[68px_minmax(0,1fr)] min-[360px]:grid-cols-[68px_minmax(0,1fr)_auto] min-[390px]:grid-cols-[76px_minmax(0,1fr)_auto] min-[420px]:grid-cols-[92px_minmax(0,1fr)_auto] sm:grid-cols-[104px_minmax(0,1fr)_auto] items-center gap-2 min-[420px]:gap-2.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							"aria-hidden": "true",
							className: "w-full h-[64px] min-[390px]:h-[72px] rounded-[14px] overflow-hidden flex items-end justify-center pointer-events-none select-none shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SalahReminderMosqueArtwork, {})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[13.5px] min-[390px]:text-[14.5px] min-[420px]:text-[15px] font-extrabold text-[#112A1E] dark:text-white leading-snug",
								children: language === "en" ? "Salah Reminder" : ui.prayerRemindersTitle
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] min-[390px]:text-[11.5px] min-[420px]:text-xs font-medium text-[#2A4936] dark:text-emerald-100/85 mt-0.5 leading-snug tabular-nums",
								children: remindersEnabledCount > 0 ? `${remindersEnabledCount}/5 · ${ui.badgeOn}` : ui.prayerRemindersSub
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								triggerSelectionHaptic();
								onOpenReminders();
							},
							className: "col-span-2 min-[360px]:col-span-1 justify-self-end min-h-[44px] px-2.5 min-[420px]:px-3.5 rounded-full bg-[#F3FAEE] dark:bg-[#072416] border border-[#96C28A] dark:border-emerald-600/60 text-[#112A1E] dark:text-[#FDE68A] text-[11px] min-[420px]:text-xs font-extrabold inline-flex items-center gap-1.5 shadow-xs active:scale-95 transition shrink-0 whitespace-nowrap",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: language === "en" ? "Set Reminder" : ui.badgeSetup })]
						})
					]
				})
			})
		]
	});
};
// src/data/specialModulesData.ts
var PROPHETS_FAMILY_TREE = [
	{
		id: "adam",
		order: 1,
		name: "Prophet Adam (AS)",
		arabicName: "آدَم",
		title: "Safiyyullah · Father of Humanity",
		era: "Beginning of Mankind",
		branch: "Foundations",
		quranMentions: 25,
		keySurahs: "Al-Baqarah 2:30–38, Al-A’raf 7:11–25",
		miracleOrSign: "Taught the names of all things directly by Allah",
		coreLesson: "True nobility lies in immediate repentance (Tawbah) and humility."
	},
	{
		id: "idris",
		order: 2,
		name: "Prophet Idris (AS)",
		arabicName: "إِدْرِيس",
		title: "Siddiq · Truthful Prophet",
		era: "Early Generations",
		branch: "Foundations",
		parentId: "adam",
		quranMentions: 2,
		keySurahs: "Maryam 19:56–57, Al-Anbiya 21:85",
		miracleOrSign: "Raised by Allah to an exalted station",
		coreLesson: "Steadfast devotion, patience, and seeking beneficial knowledge."
	},
	{
		id: "nuh",
		order: 3,
		name: "Prophet Nuh (AS)",
		arabicName: "نُوح",
		title: "Naji-Allah · First Messenger (Ulul-Azm)",
		era: "950 Years of Da’wah",
		branch: "Foundations",
		parentId: "idris",
		quranMentions: 43,
		keySurahs: "Nuh 71:1–28, Hud 11:25–49",
		miracleOrSign: "Built the Ark under divine guidance and saved the believers",
		coreLesson: "Never despair in calling others to good with patience and sincerity."
	},
	{
		id: "hud",
		order: 4,
		name: "Prophet Hud (AS)",
		arabicName: "هُود",
		title: "Messenger to the People of ‘Ad",
		era: "Post-Flood Arabia (Al-Ahqaf)",
		branch: "Arabian & Ancient Nations",
		parentId: "nuh",
		quranMentions: 7,
		keySurahs: "Hud 11:50–60, Al-Ahqaf 46:21–26",
		miracleOrSign: "Saved along with the believers from the fierce wind",
		coreLesson: "Material strength and towering monuments mean nothing without Taqwa."
	},
	{
		id: "salih",
		order: 5,
		name: "Prophet Salih (AS)",
		arabicName: "صَالِح",
		title: "Messenger to Thamud",
		era: "Al-Hijr (Northern Arabia)",
		branch: "Arabian & Ancient Nations",
		parentId: "hud",
		quranMentions: 9,
		keySurahs: "Al-A’raf 7:73–79, Ash-Shams 91:11–15",
		miracleOrSign: "The miraculous She-Camel sent as a clear sign from Allah",
		coreLesson: "Honor the sacred limits and signs of Allah with gratitude."
	},
	{
		id: "ibrahim",
		order: 6,
		name: "Prophet Ibrahim (AS)",
		arabicName: "إِبْرَاهِيم",
		title: "Khalilullah · Friend of Allah (Ulul-Azm)",
		era: "Ur, Sham & Makkah",
		branch: "Foundations",
		parentId: "nuh",
		quranMentions: 69,
		keySurahs: "Al-Baqarah 2:124–132, Ibrahim 14:35–41",
		miracleOrSign: "Fire turned cool and peaceful for him; rebuilt the Holy Ka’bah",
		coreLesson: "Unwavering monotheism (Tawhid), hospitality, and complete trust in Allah."
	},
	{
		id: "lut",
		order: 7,
		name: "Prophet Lut (AS)",
		arabicName: "لُوط",
		title: "Nephew of Ibrahim (AS)",
		era: "Cities of the Plain",
		branch: "Arabian & Ancient Nations",
		parentId: "ibrahim",
		quranMentions: 27,
		keySurahs: "Hud 11:77–83, Al-Hijr 15:57–77",
		miracleOrSign: "Angels came as guests to rescue him and his believing family",
		coreLesson: "Stand firm for moral purity even when surrounded by pressure."
	},
	{
		id: "ismail",
		order: 8,
		name: "Prophet Ismail (AS)",
		arabicName: "إِسْمَاعِيل",
		title: "Dhabihullah · Ancestor of the Arabs",
		era: "Makkah · Eldest Son of Ibrahim (AS)",
		branch: "Branch of Ismail (AS)",
		parentId: "ibrahim",
		quranMentions: 12,
		keySurahs: "As-Saffat 37:102–107, Maryam 19:54–55",
		miracleOrSign: "The blessed Zamzam spring gushed beneath his feet; built the Ka’bah",
		coreLesson: "True to his promise, patient in hardship, and devoted to family Salah."
	},
	{
		id: "ishaq",
		order: 9,
		name: "Prophet Ishaq (AS)",
		arabicName: "إِسْحَاق",
		title: "Blessed Son of Ibrahim & Sarah",
		era: "Palestine / Canaan",
		branch: "Branch of Ishaq (AS)",
		parentId: "ibrahim",
		quranMentions: 17,
		keySurahs: "Hud 11:71, As-Saffat 37:112–113",
		miracleOrSign: "Glad tidings given by angels to elderly parents Ibrahim & Sarah",
		coreLesson: "Allah’s mercy transcends human limits—never stop making Du’a."
	},
	{
		id: "yaqub",
		order: 10,
		name: "Prophet Yaqub (AS)",
		arabicName: "يَعْقُوب",
		title: "Isra’il · Father of the Twelve Tribes",
		era: "Canaan & Egypt",
		branch: "Branch of Ishaq (AS)",
		parentId: "ishaq",
		quranMentions: 16,
		keySurahs: "Yusuf 12:4–100, Al-Baqarah 2:132–133",
		miracleOrSign: "Eyesight restored when Prophet Yusuf’s shirt was placed on his face",
		coreLesson: "Sabr Jamil (beautiful patience): complain of sorrow only to Allah."
	},
	{
		id: "yusuf",
		order: 11,
		name: "Prophet Yusuf (AS)",
		arabicName: "يُوسُف",
		title: "As-Siddiq · Best of Stories",
		era: "Canaan & Egypt",
		branch: "Branch of Ishaq (AS)",
		parentId: "yaqub",
		quranMentions: 27,
		keySurahs: "Surah Yusuf 12:1–111",
		miracleOrSign: "Divinely granted interpretation of dreams; saved Egypt from 7-year famine",
		coreLesson: "Chastity, forgiveness without resentment, and trusting Allah’s hidden plan."
	},
	{
		id: "ayyub",
		order: 12,
		name: "Prophet Ayyub (AS)",
		arabicName: "أَيُّوب",
		title: "Imam of Patience",
		era: "Levant (Descendant of Ishaq AS)",
		branch: "Branch of Ishaq (AS)",
		parentId: "ishaq",
		quranMentions: 4,
		keySurahs: "Al-Anbiya 21:83–84, Sad 38:41–44",
		miracleOrSign: "A cool spring gushed forth at his foot, restoring health and family",
		coreLesson: "Gratitude in ease and dignified Du’a in prolonged illness."
	},
	{
		id: "shuayb",
		order: 13,
		name: "Prophet Shu’ayb (AS)",
		arabicName: "شُعَيْب",
		title: "Khatib al-Anbiya · Eloquent Speaker",
		era: "Madyan (Midian)",
		branch: "Arabian & Ancient Nations",
		parentId: "ibrahim",
		quranMentions: 11,
		keySurahs: "Hud 11:84–95, Ash-Shu’ara 26:176–191",
		miracleOrSign: "Called a wealthy trading city to honest weights and economic justice",
		coreLesson: "Honesty in trade and fair weights are core acts of worship."
	},
	{
		id: "musa",
		order: 14,
		name: "Prophet Musa (AS)",
		arabicName: "مُوسَىٰ",
		title: "Kalimullah · One Who Spoke to Allah (Ulul-Azm)",
		era: "Egypt & Sinai",
		branch: "Branch of Ishaq (AS)",
		parentId: "yaqub",
		quranMentions: 136,
		keySurahs: "Taha 20:9–99, Al-Qasas 28:3–43",
		miracleOrSign: "Parted the Red Sea, the staff, shining hand, and received the Torah",
		coreLesson: "Courage before tyranny and reliance on Allah: \"Indeed, my Lord is with me.\""
	},
	{
		id: "harun",
		order: 15,
		name: "Prophet Harun (AS)",
		arabicName: "هَارُون",
		title: "Brother & Vizier of Musa (AS)",
		era: "Egypt & Sinai",
		branch: "Branch of Ishaq (AS)",
		parentId: "yaqub",
		quranMentions: 20,
		keySurahs: "Taha 20:29–36, Al-A’raf 7:142",
		miracleOrSign: "Appointed by Allah in answer to Musa’s Du’a to support his mission",
		coreLesson: "Brotherhood, gentle eloquence, and preserving unity in the community."
	},
	{
		id: "dhulkifl",
		order: 16,
		name: "Prophet Dhul-Kifl (AS)",
		arabicName: "ذُو الْكِفْل",
		title: "The Steadfast & Just",
		era: "Levant",
		branch: "Branch of Ishaq (AS)",
		parentId: "ayyub",
		quranMentions: 2,
		keySurahs: "Al-Anbiya 21:85–86, Sad 38:48",
		miracleOrSign: "Praised by Allah among the chosen, patient, and righteous",
		coreLesson: "Keep every covenant, control anger, and uphold daily worship."
	},
	{
		id: "dawud",
		order: 17,
		name: "Prophet Dawud (AS)",
		arabicName: "دَاوُود",
		title: "Prophet-King · Recipient of the Zabur",
		era: "Jerusalem",
		branch: "Branch of Ishaq (AS)",
		parentId: "yaqub",
		quranMentions: 16,
		keySurahs: "Sad 38:17–26, Saba 34:10–11",
		miracleOrSign: "Mountains and birds joined his Tasbih; iron softened in his hands",
		coreLesson: "Turn constantly to Allah in gratitude and earn through honest work."
	},
	{
		id: "sulayman",
		order: 18,
		name: "Prophet Sulayman (AS)",
		arabicName: "سُلَيْمَان",
		title: "Wise Prophet-King",
		era: "Jerusalem · Son of Dawud (AS)",
		branch: "Branch of Ishaq (AS)",
		parentId: "dawud",
		quranMentions: 17,
		keySurahs: "An-Naml 27:15–44, Saba 34:12–14",
		miracleOrSign: "Understood the speech of birds and ants; commanded the wind by Allah’s leave",
		coreLesson: "Power and knowledge are a test—respond with humility and Shukr."
	},
	{
		id: "ilyas",
		order: 19,
		name: "Prophet Ilyas (AS)",
		arabicName: "إِلْيَاس",
		title: "Caller to Pure Tawhid",
		era: "Baalbek / Northern Levant",
		branch: "Branch of Ishaq (AS)",
		parentId: "harun",
		quranMentions: 3,
		keySurahs: "As-Saffat 37:123–132, Al-An’am 6:85",
		miracleOrSign: "Fearlessly challenged idol worship of Ba’l with clear truth",
		coreLesson: "Speak truth clearly even when the majority turns away."
	},
	{
		id: "alyasa",
		order: 20,
		name: "Prophet Al-Yasa’ (AS)",
		arabicName: "الْيَسَع",
		title: "Successor to Ilyas (AS)",
		era: "Levant",
		branch: "Branch of Ishaq (AS)",
		parentId: "ilyas",
		quranMentions: 2,
		keySurahs: "Al-An’am 6:86, Sad 38:48",
		miracleOrSign: "Honored by Allah above the worlds for steadfast guidance",
		coreLesson: "Carry forward the legacy of righteous teachers with faithfulness."
	},
	{
		id: "yunus",
		order: 21,
		name: "Prophet Yunus (AS)",
		arabicName: "يُونُس",
		title: "Dhun-Nun · Companion of the Whale",
		era: "Nineveh (Iraq)",
		branch: "Branch of Ishaq (AS)",
		parentId: "yaqub",
		quranMentions: 4,
		keySurahs: "Al-Anbiya 21:87–88, As-Saffat 37:139–148",
		miracleOrSign: "Saved from three layers of darkness by his famous Du’a of Tasbih",
		coreLesson: "In your darkest moment, turn back to Allah—over 100,000 of his people believed."
	},
	{
		id: "zakariyya",
		order: 22,
		name: "Prophet Zakariyya (AS)",
		arabicName: "زَكَرِيَّا",
		title: "Guardian of Maryam (AS)",
		era: "Jerusalem (Line of Sulayman AS)",
		branch: "Branch of Ishaq (AS)",
		parentId: "sulayman",
		quranMentions: 7,
		keySurahs: "Maryam 19:2–11, Aal-Imran 3:37–41",
		miracleOrSign: "Granted Prophet Yahya in old age after whispering a heartfelt secret Du’a",
		coreLesson: "Call upon Allah softly and persistently—He never disappoints sincere Du’a."
	},
	{
		id: "yahya",
		order: 23,
		name: "Prophet Yahya (AS)",
		arabicName: "يَحْيَىٰ",
		title: "Compassionate & Pure from Childhood",
		era: "Jerusalem · Son of Zakariyya (AS)",
		branch: "Branch of Ishaq (AS)",
		parentId: "zakariyya",
		quranMentions: 5,
		keySurahs: "Maryam 19:12–15, Aal-Imran 3:39",
		miracleOrSign: "Given wisdom (Hukm), compassion, and purity while still a child",
		coreLesson: "Be dutiful to parents, gentle in heart, and earnest in holding onto the Book."
	},
	{
		id: "isa",
		order: 24,
		name: "Prophet Isa (AS)",
		arabicName: "عِيسَىٰ",
		title: "Al-Masih · Word from Allah (Ulul-Azm)",
		era: "Palestine · Son of Maryam (AS)",
		branch: "Branch of Ishaq (AS)",
		parentId: "dawud",
		quranMentions: 25,
		keySurahs: "Maryam 19:16–36, Aal-Imran 3:45–55",
		miracleOrSign: "Miraculous birth, spoke in the cradle, healed the blind, received the Injil",
		coreLesson: "Humility, service to the poor, and pure worship of One God."
	},
	{
		id: "muhammad",
		order: 25,
		name: "Prophet Muhammad ﷺ",
		arabicName: "مُحَمَّد ﷺ",
		title: "Khatam an-Nabiyyin · Mercy to All Worlds (Ulul-Azm)",
		era: "Makkah & Madinah (570–632 CE)",
		branch: "Branch of Ismail (AS)",
		parentId: "ismail",
		quranMentions: 4,
		keySurahs: "Al-Ahzab 33:40, Al-Anbiya 21:107, Al-Fath 48:29",
		miracleOrSign: "The Eternal Noble Quran, Isra & Mi’raj, perfected character",
		coreLesson: "Mercy, honesty (Al-Amin), forgiveness, and living Islam as a complete way of life."
	}
];
var NEW_MUSLIM_PATHWAY_STAGES = [
	{
		id: "stage_1_shahadah",
		stageNumber: 1,
		title: "The Shahadah & Six Articles of Faith",
		subtitle: "Understanding your direct relationship with Allah",
		estimatedMinutes: 8,
		summary: "Islam begins with a calm, direct bond with the One Creator—no intermediaries. Take it gently, one step at a time.",
		keyArabic: {
			arabic: "أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللَّهِ",
			transliteration: "Ash-hadu an la ilaha illallah, wa ash-hadu anna Muhammadar Rasulullah",
			meaning: "I bear witness that none has the right to be worshipped except Allah, and Muhammad is His Messenger."
		},
		actionSteps: [
			"Reflect on the 6 Articles of Iman: Allah, Angels, Books, Messengers, Last Day, and Divine Decree.",
			"Learn 3 beautiful Names of Allah today: Ar-Rahman (Most Merciful), Al-Ghafur (Forgiving), Al-Wadud (Most Loving).",
			"Remember: Allah loves small, consistent steps more than overwhelming haste."
		],
		recommendedRoute: "names99",
		recommendedRouteLabel: "Explore 99 Names of Allah"
	},
	{
		id: "stage_2_wudu",
		stageNumber: 2,
		title: "Purification & Step-by-Step Wudu",
		subtitle: "Washing away stress before standing in prayer",
		estimatedMinutes: 6,
		summary: "Wudu is a simple 2-minute washing ritual using clean water that refreshes both body and mind before Salah.",
		keyArabic: {
			arabic: "بِسْمِ اللَّهِ",
			transliteration: "Bismillah",
			meaning: "In the Name of Allah (said quietly before beginning Wudu)."
		},
		actionSteps: [
			"Wash hands (3x), rinse mouth (3x), rinse nose gently (3x), and wash face (3x).",
			"Wash right arm then left arm up to elbows (3x), wipe head & ears once, wash right then left foot (3x).",
			"Practice once using Ilmizo’s interactive Wudu Visual Coach."
		],
		recommendedRoute: "salah",
		recommendedRouteLabel: "Open Wudu & Salah Guide"
	},
	{
		id: "stage_3_first_salah",
		stageNumber: 3,
		title: "Your First 2-Rak’ah Prayer (Fajr)",
		subtitle: "Learn the postures without pressure",
		estimatedMinutes: 10,
		summary: "Start by mastering a simple 2-unit prayer (like Fajr). It is completely okay to read transliteration from a card while learning.",
		keyArabic: {
			arabic: "اللَّهُ أَكْبَرُ · سُبْحَانَ رَبِّيَ الْعَظِيمِ · سُبْحَانَ رَبِّيَ الْأَعْلَىٰ",
			transliteration: "Allahu Akbar · Subhana Rabbiyal-Azim · Subhana Rabbiyal-A’la",
			meaning: "Allah is Greatest · Glory to my Lord the Supreme (Ruku) · Glory to my Lord the Most High (Sujud)."
		},
		actionSteps: [
			"Face the Qibla direction using the Qibla Compass.",
			"Practice the 4 core postures: Standing (Qiyam), Bowing (Ruku), Prostrating (Sujud), and Sitting (Tashahhud).",
			"Log your first prayed Salah in the Salah Tracker to build a joyful habit."
		],
		recommendedRoute: "qibla",
		recommendedRouteLabel: "Find Qibla Direction"
	},
	{
		id: "stage_4_fatiha",
		stageNumber: 4,
		title: "Memorize Surah Al-Fatiha & Al-Ikhlas",
		subtitle: "The 7 essential verses recited in every prayer",
		estimatedMinutes: 12,
		summary: "Surah Al-Fatiha is a warm conversation between you and Allah. Listen to 1 Ayah at a time with Word-by-Word highlight.",
		keyArabic: {
			arabic: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ",
			transliteration: "Alhamdu lillahi Rabbil-Alamin",
			meaning: "All praise and gratitude belong to Allah, Lord of all worlds."
		},
		actionSteps: [
			"Play Surah Al-Fatiha (Surah 1) with continuous audio + Word-by-Word highlight.",
			"Listen to Surah Al-Ikhlas (Surah 112 — just 4 short verses) to recite after Al-Fatiha.",
			"Use Hifz Studio to practice one verse per day for one week."
		],
		recommendedRoute: "quran_read",
		recommendedRouteLabel: "Open Quran Reader"
	},
	{
		id: "stage_5_daily_adhkar",
		stageNumber: 5,
		title: "Everyday Prophetic Phrases & Du’a",
		subtitle: "Bringing remembrance into ordinary moments",
		estimatedMinutes: 5,
		summary: "Islam turns daily moments—eating, waking up, driving, thanking someone—into acts of peace and worship.",
		keyArabic: {
			arabic: "بِسْمِ اللَّهِ · الْحَمْدُ لِلَّهِ · سُبْحَانَ اللَّهِ · أَسْتَغْفِرُ اللَّهَ",
			transliteration: "Bismillah · Alhamdulillah · SubhanAllah · Astaghfirullah",
			meaning: "In Allah’s Name · Praise Allah · Glory to Allah · I seek Allah’s forgiveness."
		},
		actionSteps: [
			"Say Bismillah before meals and Alhamdulillah after finishing.",
			"Speak to Allah in your own native language in Du’a—He understands every heart.",
			"Try 33 SubhanAllah, 33 Alhamdulillah, 33 Allahu Akbar on the Tasbih Counter."
		],
		recommendedRoute: "duas",
		recommendedRouteLabel: "Browse Daily Duas"
	},
	{
		id: "stage_6_lifestyle",
		stageNumber: 6,
		title: "Halal Living, Character & Kindness",
		subtitle: "Mercy to parents, neighbors, and yourself",
		estimatedMinutes: 8,
		summary: "Being Muslim strengthens your kindness toward family and neighbors—regardless of their background.",
		actionSteps: [
			"Learn the simple Halal food basics (wholesome foods, no pork or intoxicants).",
			"Honor your parents and stay warm and patient with family questions.",
			"Read 1 short chapter from the Prophet’s Seerah to see how gently he treated people."
		],
		recommendedRoute: "seerah",
		recommendedRouteLabel: "Read Prophetic Seerah"
	},
	{
		id: "stage_7_growth",
		stageNumber: 7,
		title: "Sustainable Weekly Growth Rhythm",
		subtitle: "Friday Jummah, learning circles & steady habits",
		estimatedMinutes: 7,
		summary: "Avoid burnout. Anchor your week with Friday prayer (Jummah), one short lesson, and 5 minutes of Quran daily.",
		actionSteps: [
			"Explore the Friday (Jummah) Hub every Friday morning.",
			"Learn 5 words a week from the Top 600 Quran Vocabulary deck.",
			"Celebrate every milestone—Allah sees every effort you make."
		],
		recommendedRoute: "lessons",
		recommendedRouteLabel: "Explore Islamic Lessons"
	}
];
var FRIDAY_SUNNAH_CHECKLIST = [
	{
		id: "jummah_ghusl",
		title: "Take Ghusl (Friday Bath) & Clean Attire",
		subtitle: "Purify yourself, use Miswak/toothbrush, and apply gentle fragrance (for men).",
		source: "Sahih al-Bukhari 883"
	},
	{
		id: "jummah_kahf",
		title: "Read or Listen to Surah Al-Kahf (Surah 18)",
		subtitle: "Illuminates a spiritual light between this Friday and the next.",
		source: "Al-Mustadrak / Sahih al-Jami 6470",
		actionType: "open_kahf"
	},
	{
		id: "jummah_salawat",
		title: "Send Abundant Salawat upon Prophet Muhammad ﷺ",
		subtitle: "“Allahumma salli ‘ala Muhammadin wa ‘ala ali Muhammad.”",
		source: "Sunan Abi Dawud 1047 (Sahih)",
		actionType: "salawat_tap"
	},
	{
		id: "jummah_early",
		title: "Arrive Early for Jummah Khutbah & Listen Attentively",
		subtitle: "Angels record early arrivals at the Masjid doors before the Imam ascends.",
		source: "Sahih al-Bukhari 881"
	},
	{
		id: "jummah_sadaqah",
		title: "Give Friday Sadaqah or Do a Kind Deed",
		subtitle: "Even a smile, feeding someone, or a small secret charity carries immense barakah.",
		source: "Sahih Muslim 1009"
	},
	{
		id: "jummah_dua_hour",
		title: "Make Heartfelt Du’a in the Last Hour Before Maghrib",
		subtitle: "There is an hour on Friday when Allah answers every sincere believer’s Du’a.",
		source: "Sahih al-Bukhari 935 & Sunan Abi Dawud 1048"
	}
];
var ISLAMIC_REMINDER_CARDS = [
	{
		id: "rem_ease_1",
		category: "Ease & Patience",
		arabic: "فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ۝ إِنَّ مَعَ الْعُسْرِ يُسْرًا",
		transliteration: "Fa inna ma’al-usri yusra. Inna ma’al-usri yusra.",
		translation: "For indeed, with hardship comes ease. Indeed, with hardship comes ease.",
		source: "Surah Ash-Sharh 94:5–6"
	},
	{
		id: "rem_ease_2",
		category: "Ease & Patience",
		arabic: "لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا",
		transliteration: "La yukallifullahu nafsan illa wus’aha.",
		translation: "Allah does not burden any soul beyond that which it can bear.",
		source: "Surah Al-Baqarah 2:286"
	},
	{
		id: "rem_ease_3",
		category: "Ease & Patience",
		arabic: "إِنَّ اللَّهَ مَعَ الصَّابِرِينَ",
		transliteration: "Innallaha ma’as-sabirin.",
		translation: "Indeed, Allah is with those who remain patient.",
		source: "Surah Al-Baqarah 2:153"
	},
	{
		id: "rem_gratitude_1",
		category: "Gratitude",
		arabic: "لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ",
		transliteration: "La’in shakartum la-azidannakum.",
		translation: "If you are grateful, I will surely increase you in favor.",
		source: "Surah Ibrahim 14:7"
	},
	{
		id: "rem_gratitude_2",
		category: "Gratitude",
		arabic: "فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ",
		transliteration: "Fadhkuruni adhkurkum washkuru li wa la takfurun.",
		translation: "So remember Me; I will remember you. Be grateful to Me and do not deny Me.",
		source: "Surah Al-Baqarah 2:152"
	},
	{
		id: "rem_tawakkul_1",
		category: "Trust in Allah",
		arabic: "وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ",
		transliteration: "Wa man yatawakkal ‘alallahi fahuwa hasbuh.",
		translation: "And whoever puts their trust in Allah — then He is sufficient for them.",
		source: "Surah At-Talaq 65:3"
	},
	{
		id: "rem_tawakkul_2",
		category: "Trust in Allah",
		arabic: "حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ",
		transliteration: "Hasbunallahu wa ni’mal-wakil.",
		translation: "Sufficient for us is Allah, and He is the best Disposer of affairs.",
		source: "Surah Aal-Imran 3:173"
	},
	{
		id: "rem_tawakkul_3",
		category: "Trust in Allah",
		arabic: "أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ",
		transliteration: "Ala bi-dhikrillahi tatma’innul-qulub.",
		translation: "Unquestionably, by the remembrance of Allah do hearts find tranquility.",
		source: "Surah Ar-Ra’d 13:28"
	},
	{
		id: "rem_mercy_1",
		category: "Mercy",
		arabic: "وَرَحْمَتِي وَسِعَتْ كُلَّ شَيْءٍ",
		transliteration: "Wa rahmati wasi’at kulla shay’.",
		translation: "My mercy encompasses all things.",
		source: "Surah Al-A’raf 7:156"
	},
	{
		id: "rem_mercy_2",
		category: "Mercy",
		arabic: "الرَّاحِمُونَ يَرْحَمُهُمُ الرَّحْمَٰنُ",
		transliteration: "Ar-rahimuna yarhamuhumur-Rahman.",
		translation: "Those who are merciful will be shown mercy by the Most Merciful.",
		source: "Sunan Abi Dawud 4941 (Sahih)"
	},
	{
		id: "rem_mercy_3",
		category: "Mercy",
		arabic: "لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ",
		transliteration: "La taqnatu min rahmatillah.",
		translation: "Never despair of the mercy of Allah.",
		source: "Surah Az-Zumar 39:53"
	},
	{
		id: "rem_family_1",
		category: "Family",
		arabic: "رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ",
		transliteration: "Rabbana hab lana min azwajina wa dhurriyyatina qurrata a’yun.",
		translation: "Our Lord, grant us from among our spouses and offspring comfort to our eyes.",
		source: "Surah Al-Furqan 25:74"
	},
	{
		id: "rem_family_2",
		category: "Family",
		arabic: "خَيْرُكُمْ خَيْرُكُمْ لِأَهْلِهِ",
		transliteration: "Khayrukum khayrukum li-ahlih.",
		translation: "The best of you are those who are best to their families.",
		source: "Jami’ at-Tirmidhi 3895 (Sahih)"
	},
	{
		id: "rem_knowledge_1",
		category: "Knowledge",
		arabic: "وَقُل رَّبِّ زِدْنِي عِلْمًا",
		transliteration: "Wa qul Rabbi zidni ‘ilma.",
		translation: "And say: My Lord, increase me in knowledge.",
		source: "Surah Taha 20:114"
	},
	{
		id: "rem_knowledge_2",
		category: "Knowledge",
		arabic: "خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ",
		transliteration: "Khayrukum man ta’allamal-Qur’ana wa ‘allamah.",
		translation: "The best among you are those who learn the Quran and teach it.",
		source: "Sahih al-Bukhari 5027"
	}
];
var CAR_DRIVE_PRESET_SURAHS = [
	{
		number: 1,
		name: "Al-Fatiha",
		arabic: "الفاتحة",
		ayahs: 7,
		tag: "Opening"
	},
	{
		number: 18,
		name: "Al-Kahf",
		arabic: "الكهف",
		ayahs: 110,
		tag: "Friday Light"
	},
	{
		number: 36,
		name: "Ya-Sin",
		arabic: "يس",
		ayahs: 83,
		tag: "Heart of Quran"
	},
	{
		number: 55,
		name: "Ar-Rahman",
		arabic: "الرحمن",
		ayahs: 78,
		tag: "Most Merciful"
	},
	{
		number: 67,
		name: "Al-Mulk",
		arabic: "الملك",
		ayahs: 30,
		tag: "Night Shield"
	},
	{
		number: 112,
		name: "Al-Ikhlas",
		arabic: "الإخلاص",
		ayahs: 4,
		tag: "Pure Tawhid"
	}
];
// src/components/adult/SpecialModulesHub.tsx
var CAR_DRIVE_QUEUE_KEY = "ilmizo_car_drive_queue_v1";
var DEFAULT_DRIVE_QUEUE = [
	18,
	36,
	55,
	56,
	67,
	112
];
function loadCustomDriveQueue() {
	if (typeof localStorage === "undefined") return DEFAULT_DRIVE_QUEUE;
	try {
		const raw = localStorage.getItem(CAR_DRIVE_QUEUE_KEY);
		if (!raw) return DEFAULT_DRIVE_QUEUE;
		const parsed = JSON.parse(raw);
		if (!Array.isArray(parsed)) return DEFAULT_DRIVE_QUEUE;
		const valid = parsed.map((n) => Number(n)).filter((n) => Number.isInteger(n) && n >= 1 && n <= 114);
		return valid.length > 0 ? Array.from(new Set(valid)) : DEFAULT_DRIVE_QUEUE;
	} catch {
		return DEFAULT_DRIVE_QUEUE;
	}
}
var NEW_MUSLIM_STORAGE_KEY = "ilmizo_new_muslim_pathway_done_v1";
var FRIDAY_HUB_STORAGE_KEY = "ilmizo_friday_hub_state_v1";
function getCurrentFridayWeekKey() {
	const now = /* @__PURE__ */ new Date();
	const yearStart = new Date(now.getFullYear(), 0, 1);
	const weekNum = Math.ceil(((now.getTime() - yearStart.getTime()) / 864e5 + yearStart.getDay() + 1) / 7);
	return `${now.getFullYear()}-W${weekNum}`;
}
var SpecialModulesHub = ({ activeModule, onClose, onNavigateAdultRoute, onOpenSurahInReader, reciterName = "Mishary Rashid Alafasy", language = "en", initialCustomAyah = null }) => {
	const [treeBranchFilter, setTreeBranchFilter] = (0, import_react.useState)("All");
	const [selectedProphet, setSelectedProphet] = (0, import_react.useState)(PROPHETS_FAMILY_TREE[0]);
	const [completedStages, setCompletedStages] = (0, import_react.useState)(() => {
		try {
			const raw = localStorage.getItem(NEW_MUSLIM_STORAGE_KEY);
			return raw ? JSON.parse(raw) : [];
		} catch {
			return [];
		}
	});
	const [expandedStageId, setExpandedStageId] = (0, import_react.useState)(NEW_MUSLIM_PATHWAY_STAGES[0].id);
	const weekKey = (0, import_react.useMemo)(() => getCurrentFridayWeekKey(), []);
	const [fridayCheckedIds, setFridayCheckedIds] = (0, import_react.useState)(() => {
		try {
			const raw = localStorage.getItem(FRIDAY_HUB_STORAGE_KEY);
			const parsed = raw ? JSON.parse(raw) : null;
			return parsed && parsed.weekKey === weekKey && Array.isArray(parsed.checkedIds) ? parsed.checkedIds : [];
		} catch {
			return [];
		}
	});
	const [salawatCount, setSalawatCount] = (0, import_react.useState)(() => {
		try {
			const raw = localStorage.getItem(FRIDAY_HUB_STORAGE_KEY);
			const parsed = raw ? JSON.parse(raw) : null;
			return parsed && parsed.weekKey === weekKey && typeof parsed.salawatCount === "number" ? parsed.salawatCount : 0;
		} catch {
			return 0;
		}
	});
	const audioState = useAudioManager();
	const [driveQueue, setDriveQueue] = (0, import_react.useState)(() => loadCustomDriveQueue());
	const [driveSurahNumber, setDriveSurahNumber] = (0, import_react.useState)(() => loadCustomDriveQueue()[0] || 18);
	const [driveSpeed, setDriveSpeed] = (0, import_react.useState)(1);
	const [autoAdvanceQueue, setAutoAdvanceQueue] = (0, import_react.useState)(true);
	const [queueEditorOpen, setQueueEditorOpen] = (0, import_react.useState)(false);
	const [queueAddSurahVal, setQueueAddSurahVal] = (0, import_react.useState)("2");
	const [sleepSheetOpen, setSleepSheetOpen] = (0, import_react.useState)(false);
	const prevAudioStatusRef = (0, import_react.useRef)(audioState.status);
	const [reminderMode, setReminderMode] = (0, import_react.useState)(initialCustomAyah ? "any_ayah" : "curated");
	const [reminderCategory, setReminderCategory] = (0, import_react.useState)("All");
	const [reminderTheme, setReminderTheme] = (0, import_react.useState)("emerald");
	const [activeReminderIndex, setActiveReminderIndex] = (0, import_react.useState)(0);
	const [pickerSurahNum, setPickerSurahNum] = (0, import_react.useState)(initialCustomAyah?.surahNumber || 1);
	const [pickerAyahNum, setPickerAyahNum] = (0, import_react.useState)(initialCustomAyah?.ayahNumber || 1);
	const [customAyahCard, setCustomAyahCard] = (0, import_react.useState)(() => initialCustomAyah ? {
		id: `ayah_${initialCustomAyah.surahNumber}_${initialCustomAyah.ayahNumber}`,
		category: "Trust in Allah",
		arabic: initialCustomAyah.arabic,
		transliteration: initialCustomAyah.transliteration || "",
		translation: initialCustomAyah.translation,
		source: `Qur'an · Surah ${initialCustomAyah.surahName} (${initialCustomAyah.surahNumber}:${initialCustomAyah.ayahNumber})`
	} : null);
	const [loadingCustomAyah, setLoadingCustomAyah] = (0, import_react.useState)(false);
	const [shareToast, setShareToast] = (0, import_react.useState)(null);
	const toastTimerRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		return () => {
			if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
		};
	}, []);
	(0, import_react.useEffect)(() => {
		if (initialCustomAyah) {
			setReminderMode("any_ayah");
			setPickerSurahNum(initialCustomAyah.surahNumber);
			setPickerAyahNum(initialCustomAyah.ayahNumber);
			setCustomAyahCard({
				id: `ayah_${initialCustomAyah.surahNumber}_${initialCustomAyah.ayahNumber}`,
				category: "Trust in Allah",
				arabic: initialCustomAyah.arabic,
				transliteration: initialCustomAyah.transliteration || "",
				translation: initialCustomAyah.translation,
				source: `Qur'an · Surah ${initialCustomAyah.surahName} (${initialCustomAyah.surahNumber}:${initialCustomAyah.ayahNumber})`
			});
		}
	}, [initialCustomAyah]);
	(0, import_react.useEffect)(() => {
		if (activeModule !== "reminder_cards" || reminderMode !== "any_ayah") return;
		if (initialCustomAyah && initialCustomAyah.surahNumber === pickerSurahNum && initialCustomAyah.ayahNumber === pickerAyahNum && customAyahCard?.id === `ayah_${pickerSurahNum}_${pickerAyahNum}`) return;
		let cancelled = false;
		setLoadingCustomAyah(true);
		getSurahPayload(pickerSurahNum, language, reciterName).then((payload) => {
			if (cancelled) return;
			const meta = ALL_114_SURAHS[pickerSurahNum - 1];
			const safeAyahNum = Math.max(1, Math.min(meta?.ayahCount || 7, pickerAyahNum));
			const match = payload.ayahs.find((a) => a.numberInSurah === safeAyahNum) || payload.ayahs[0];
			if (match) {
				const translated = match.translations[language] || match.translations.en;
				setCustomAyahCard({
					id: `ayah_${pickerSurahNum}_${match.numberInSurah}`,
					category: "Trust in Allah",
					arabic: match.arabicUthmani,
					transliteration: match.transliteration || "",
					translation: translated,
					source: `Qur'an · Surah ${payload.meta.nameTranslit} (${payload.meta.number}:${match.numberInSurah})`
				});
			}
		}).catch(() => {}).finally(() => {
			if (!cancelled) setLoadingCustomAyah(false);
		});
		return () => {
			cancelled = true;
		};
	}, [
		activeModule,
		reminderMode,
		pickerSurahNum,
		pickerAyahNum,
		language,
		reciterName
	]);
	(0, import_react.useEffect)(() => {
		const prev = prevAudioStatusRef.current;
		prevAudioStatusRef.current = audioState.status;
		if (activeModule === "car_drive" && autoAdvanceQueue && prev === "playing" && audioState.status === "idle" && audioState.quranSequence.surahNumber === driveSurahNumber && (audioState.quranSequence.endAyah ?? 0) > 0 && (audioState.quranSequence.currentAyah ?? 0) >= (audioState.quranSequence.endAyah ?? 0)) {
			const idx = driveQueue.indexOf(driveSurahNumber);
			if (idx >= 0 && driveQueue.length > 1) {
				const nextSurah = driveQueue[(idx + 1) % driveQueue.length];
				setDriveSurahNumber(nextSurah);
				audioManager.playFullSurah({
					surahNumber: nextSurah,
					startFromAyah: 1,
					reciterName,
					rate: driveSpeed
				});
			}
		}
	}, [
		activeModule,
		autoAdvanceQueue,
		audioState.status,
		audioState.quranSequence.surahNumber,
		audioState.quranSequence.currentAyah,
		audioState.quranSequence.endAyah,
		driveSurahNumber,
		driveQueue,
		reciterName,
		driveSpeed
	]);
	if (!activeModule) return null;
	const showToast = (msg) => {
		setShareToast(msg);
		if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
		toastTimerRef.current = window.setTimeout(() => setShareToast(null), 2600);
	};
	const toggleNewMuslimStage = (stageId) => {
		triggerSuccessHaptic();
		setCompletedStages((prev) => {
			const next = prev.includes(stageId) ? prev.filter((id) => id !== stageId) : [...prev, stageId];
			try {
				localStorage.setItem(NEW_MUSLIM_STORAGE_KEY, JSON.stringify(next));
			} catch {}
			return next;
		});
	};
	const saveFridayState = (checkedIds, count) => {
		try {
			localStorage.setItem(FRIDAY_HUB_STORAGE_KEY, JSON.stringify({
				weekKey,
				checkedIds,
				salawatCount: count
			}));
		} catch {}
	};
	const toggleFridaySunnah = (id) => {
		triggerSelectionHaptic();
		const next = fridayCheckedIds.includes(id) ? fridayCheckedIds.filter((item) => item !== id) : [...fridayCheckedIds, id];
		setFridayCheckedIds(next);
		saveFridayState(next, salawatCount);
	};
	const markFridaySunnahDone = (id) => {
		if (fridayCheckedIds.includes(id)) return;
		const next = [...fridayCheckedIds, id];
		setFridayCheckedIds(next);
		saveFridayState(next, salawatCount);
	};
	const incrementSalawat = () => {
		triggerLightHaptic();
		const nextCount = salawatCount + 1;
		setSalawatCount(nextCount);
		const nextChecked = nextCount >= 10 && !fridayCheckedIds.includes("jummah_salawat") ? [...fridayCheckedIds, "jummah_salawat"] : fridayCheckedIds;
		setFridayCheckedIds(nextChecked);
		saveFridayState(nextChecked, nextCount);
	};
	const isKahfActive = audioState.quranSequence.surahNumber === 18 && (audioState.status === "playing" || audioState.status === "paused" || audioState.status === "loading");
	const isKahfPlaying = isKahfActive && audioState.status === "playing";
	const isKahfPaused = isKahfActive && audioState.status === "paused";
	const kahfCurrentAyah = isKahfActive ? audioState.quranSequence.currentAyah || 1 : 1;
	const kahfEndAyah = isKahfActive ? audioState.quranSequence.endAyah || 110 : 110;
	const kahfStartAyah = isKahfActive ? audioState.quranSequence.startAyah || 1 : 1;
	const kahfProgressPct = isKahfActive ? Math.min(100, Math.max(4, Math.round((kahfCurrentAyah - kahfStartAyah + 1) / Math.max(1, kahfEndAyah - kahfStartAyah + 1) * 100))) : 0;
	const handleTogglePlayKahf = () => {
		triggerLightHaptic();
		if (isKahfPlaying) {
			audioManager.pause();
			return;
		}
		if (isKahfPaused) {
			audioManager.resume();
			return;
		}
		markFridaySunnahDone("jummah_kahf");
		audioManager.playFullSurah({
			surahNumber: 18,
			startFromAyah: 1,
			reciterName,
			rate: 1,
			onError: (msg) => showToast(msg)
		});
		showToast("Playing Surah Al-Kahf · Continuous recitation");
	};
	const handlePlayKahfRange = (startAyah, endAyah, label) => {
		triggerLightHaptic();
		markFridaySunnahDone("jummah_kahf");
		audioManager.playAyahRange({
			surahNumber: 18,
			startAyah,
			endAyah,
			reciterName,
			rate: 1,
			onError: (msg) => showToast(msg)
		});
		showToast(`Playing Surah Al-Kahf · ${label}`);
	};
	const persistDriveQueue = (nextQueue) => {
		const clean = nextQueue.length > 0 ? nextQueue : DEFAULT_DRIVE_QUEUE;
		setDriveQueue(clean);
		try {
			localStorage.setItem(CAR_DRIVE_QUEUE_KEY, JSON.stringify(clean));
		} catch {}
	};
	const resolveDriveSurahInfo = (num) => {
		const preset = CAR_DRIVE_PRESET_SURAHS.find((s) => s.number === num);
		if (preset) return preset;
		const meta = ALL_114_SURAHS[num - 1] || ALL_114_SURAHS[0];
		return {
			number: meta.number,
			name: meta.nameTranslit,
			arabic: meta.nameArabic,
			ayahs: meta.ayahCount,
			tag: meta.revelationType
		};
	};
	const drivePreset = resolveDriveSurahInfo(driveSurahNumber);
	const handleDrivePlaySurah = (surahNum) => {
		triggerSelectionHaptic();
		setDriveSurahNumber(surahNum);
		const target = resolveDriveSurahInfo(surahNum);
		audioManager.playFullSurah({
			surahNumber: target.number,
			startFromAyah: 1,
			reciterName,
			rate: driveSpeed
		});
	};
	const handleDriveNextQueueSurah = () => {
		const idx = driveQueue.indexOf(driveSurahNumber);
		const nextNum = driveQueue[(idx + 1 + driveQueue.length) % driveQueue.length] || driveQueue[0];
		handleDrivePlaySurah(nextNum);
	};
	const handleDriveTogglePlay = () => {
		triggerLightHaptic();
		if (audioState.status === "playing") audioManager.pause();
		else if (audioState.status === "paused") audioManager.resume();
		else handleDrivePlaySurah(driveSurahNumber);
	};
	const handleDriveStepAyah = (delta) => {
		triggerLightHaptic();
		const currentSurah = audioState.quranSequence.surahNumber || drivePreset.number;
		const currentTotal = audioState.quranSequence.endAyah || drivePreset.ayahs;
		const currentAyah = audioState.quranSequence.currentAyah || 1;
		const nextAyah = Math.max(1, Math.min(currentTotal, currentAyah + delta));
		audioManager.playFullSurah({
			surahNumber: currentSurah,
			startFromAyah: nextAyah,
			reciterName,
			rate: driveSpeed
		});
	};
	const handleDriveCycleSpeed = () => {
		triggerLightHaptic();
		const speeds = [
			.75,
			1,
			1.25
		];
		const nextSpeed = speeds[(speeds.indexOf(driveSpeed) + 1) % speeds.length];
		setDriveSpeed(nextSpeed);
		audioManager.setPlaybackRate(nextSpeed);
	};
	const filteredReminders = reminderCategory === "All" ? ISLAMIC_REMINDER_CARDS : ISLAMIC_REMINDER_CARDS.filter((c) => c.category === reminderCategory);
	const currentReminder = reminderMode === "any_ayah" && customAyahCard ? customAyahCard : filteredReminders[activeReminderIndex % Math.max(1, filteredReminders.length)] || ISLAMIC_REMINDER_CARDS[0];
	const activeThemeStyle = {
		emerald: {
			bg: "bg-gradient-to-br from-[#0F3D24] via-[#14532D] to-[#0B2A19]",
			border: "border-amber-400/40",
			arabic: "text-amber-200",
			body: "text-emerald-50",
			accent: "text-amber-300",
			canvasBg: "#14532D",
			canvasFg: "#FDFBF7",
			canvasGold: "#F59E0B"
		},
		ivory: {
			bg: "bg-gradient-to-br from-[#FDFBF7] via-[#FAF3E0] to-[#F5EBD0]",
			border: "border-amber-300/80",
			arabic: "text-[#14532D]",
			body: "text-slate-800",
			accent: "text-amber-700",
			canvasBg: "#FDFBF7",
			canvasFg: "#14532D",
			canvasGold: "#B45309"
		},
		gold: {
			bg: "bg-gradient-to-br from-[#78350F] via-[#92400E] to-[#451A03]",
			border: "border-amber-300/50",
			arabic: "text-amber-100",
			body: "text-amber-50",
			accent: "text-amber-300",
			canvasBg: "#78350F",
			canvasFg: "#FFFBEB",
			canvasGold: "#FDE68A"
		},
		midnight: {
			bg: "bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#020617]",
			border: "border-emerald-400/35",
			arabic: "text-emerald-200",
			body: "text-slate-100",
			accent: "text-amber-300",
			canvasBg: "#0F172A",
			canvasFg: "#F8FAFC",
			canvasGold: "#F59E0B"
		}
	}[reminderTheme];
	const handleDownloadReminderCard = () => {
		triggerSuccessHaptic();
		try {
			const canvas = document.createElement("canvas");
			canvas.width = 1080;
			canvas.height = 1080;
			const ctx = canvas.getContext("2d");
			if (!ctx) return;
			ctx.fillStyle = activeThemeStyle.canvasBg;
			ctx.fillRect(0, 0, 1080, 1080);
			ctx.strokeStyle = activeThemeStyle.canvasGold;
			ctx.lineWidth = 4;
			ctx.strokeRect(48, 48, 984, 984);
			ctx.fillStyle = activeThemeStyle.canvasGold;
			ctx.font = "bold 28px sans-serif";
			ctx.textAlign = "center";
			ctx.fillText(currentReminder.category.toUpperCase(), 540, 150);
			ctx.fillStyle = activeThemeStyle.canvasGold;
			ctx.font = "bold 56px serif";
			ctx.fillText(currentReminder.arabic, 540, 390, 880);
			ctx.fillStyle = activeThemeStyle.canvasFg;
			ctx.font = "italic 30px sans-serif";
			ctx.fillText(currentReminder.transliteration, 540, 510, 880);
			ctx.font = "bold 36px sans-serif";
			const words = currentReminder.translation.split(" ");
			let line = "";
			let y = 630;
			for (const word of words) {
				const test = line ? `${line} ${word}` : word;
				if (ctx.measureText(test).width > 840) {
					ctx.fillText(line, 540, y);
					line = word;
					y += 50;
				} else line = test;
			}
			if (line) ctx.fillText(line, 540, y);
			ctx.fillStyle = activeThemeStyle.canvasGold;
			ctx.font = "bold 28px sans-serif";
			ctx.fillText(currentReminder.source, 540, 890);
			ctx.fillStyle = activeThemeStyle.canvasFg;
			ctx.globalAlpha = .7;
			ctx.font = "24px sans-serif";
			ctx.fillText("Ilmizo · Learn • Pray • Grow", 540, 965);
			const url = canvas.toDataURL("image/png");
			const a = document.createElement("a");
			a.href = url;
			a.download = `ilmizo-reminder-${currentReminder.id}.png`;
			a.click();
			showToast("Reminder card saved as PNG");
		} catch {
			showToast("Could not generate image on this browser");
		}
	};
	const handleShareReminder = async () => {
		triggerLightHaptic();
		const shareText = `${currentReminder.arabic}\n\n“${currentReminder.translation}”\n— ${currentReminder.source}\n\nShared via Ilmizo`;
		try {
			if (navigator.share) {
				await navigator.share({
					title: "Ilmizo Islamic Reminder",
					text: shareText
				});
				return;
			}
			if (navigator.clipboard) {
				await navigator.clipboard.writeText(shareText);
				showToast("Reminder copied to clipboard");
			}
		} catch {}
	};
	const visibleProphets = treeBranchFilter === "All" ? PROPHETS_FAMILY_TREE : PROPHETS_FAMILY_TREE.filter((p) => p.branch === treeBranchFilter);
	const isFridayToday = (/* @__PURE__ */ new Date()).getDay() === 5;
	const moduleTitles = {
		prophets_tree: {
			title: "Prophets Family Tree",
			subtitle: "All 25 Prophets mentioned by name in the Noble Quran"
		},
		new_muslim: {
			title: "New Muslim Pathway",
			subtitle: "Calm 7-stage offline companion for your first steps in Islam"
		},
		friday_hub: {
			title: "Friday (Jummah) Hub",
			subtitle: "Sunnah checklist, Surah Al-Kahf & Salawat counter"
		},
		car_drive: {
			title: "Car Drive Mode",
			subtitle: "Hands-free high-contrast Quran listening cockpit"
		},
		reminder_cards: {
			title: "Islamic Reminder Cards",
			subtitle: "Verified Quran & Hadith cards ready to save or share offline"
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		role: "dialog",
		"aria-modal": "true",
		"aria-label": moduleTitles[activeModule].title,
		className: `fixed inset-0 z-50 flex flex-col ${activeModule === "car_drive" ? "bg-[#071811] text-white" : "bg-[var(--bg-canvas)] text-[var(--text-primary)]"}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: `shrink-0 relative overflow-hidden pt-safe pb-3.5 px-4 rounded-b-[24px] border-b border-[#DFB958]/30 shadow-[0_8px_22px_rgba(7,32,20,0.22)] text-white ${activeModule === "car_drive" ? "bg-gradient-to-b from-[#061A12] via-[#0A291C] to-[#082117]" : "bg-gradient-to-b from-[#072B1B] via-[#0D3F26] to-[#0A321F]"}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlagshipHeaderBackdrop, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative z-10 flex items-center justify-between gap-3 pt-2 max-w-3xl mx-auto",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: onClose,
							"aria-label": "Back",
							className: "min-w-[44px] min-h-[44px] rounded-full bg-white/10 hover:bg-white/20 border border-[#DFB958]/40 text-[#FDE68A] flex items-center justify-center active:scale-95 transition shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-5 h-5" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 flex-1 text-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-[19px] font-extrabold tracking-tight text-white truncate",
								children: moduleTitles[activeModule].title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-medium text-emerald-100/85 truncate mt-0.5",
								children: moduleTitles[activeModule].subtitle
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: onClose,
							"aria-label": "Close",
							className: "min-w-[44px] min-h-[44px] rounded-full bg-white/10 hover:bg-white/20 border border-[#DFB958]/40 text-[#FDE68A] flex items-center justify-center active:scale-95 transition shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex-1 overflow-y-auto px-4 py-5 pb-12",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-3xl mx-auto space-y-5",
					children: [
						activeModule === "prophets_tree" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-3xl bg-gradient-to-br from-[#14532D] to-[#0D3820] text-white p-5 space-y-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 text-amber-300 text-xs font-bold",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GitBranch, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Sacred Prophetic Lineage · Adam (AS) to Muhammad ﷺ" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-emerald-50 leading-relaxed",
										children: "All 25 Prophets mentioned in the Quran carried one unbroken message of Tawhid. Tap any Prophet below to trace their lineage, Quranic Surahs, and timeless lesson."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-2 gap-2.5 pt-1 text-xs",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded-2xl bg-white/10 border border-white/15 p-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "font-extrabold text-amber-300",
												children: "Branch of Ismail (AS)"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-emerald-100/85 mt-0.5",
												children: "Ibrahim (AS) → Ismail (AS) → Prophet Muhammad ﷺ"
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded-2xl bg-white/10 border border-white/15 p-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "font-extrabold text-emerald-200",
												children: "Branch of Ishaq (AS)"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-emerald-100/85 mt-0.5",
												children: "Ibrahim → Ishaq → Yaqub → Yusuf, Musa, Dawud, Isa (AS)"
											})]
										})]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex gap-2 overflow-x-auto pb-1",
								children: [
									"All",
									"Foundations",
									"Branch of Ismail (AS)",
									"Branch of Ishaq (AS)",
									"Arabian & Ancient Nations"
								].map((branch) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										triggerLightHaptic();
										setTreeBranchFilter(branch);
									},
									className: `min-h-[42px] px-3.5 rounded-2xl text-xs font-bold whitespace-nowrap shrink-0 border transition ${treeBranchFilter === branch ? "bg-[#14532D] text-white border-[#14532D]" : "bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-subtle)]"}`,
									children: branch
								}, branch))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-3xl bg-[var(--bg-surface)] border border-amber-300/70 dark:border-amber-400/35 p-5 shadow-xs space-y-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs font-bold text-amber-700 dark:text-amber-300",
											children: [
												"#",
												selectedProphet.order,
												" · ",
												selectedProphet.branch
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "text-xl font-extrabold text-[var(--text-primary)] mt-0.5",
											children: selectedProphet.name
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs font-semibold text-[var(--text-secondary)]",
											children: [
												selectedProphet.title,
												" · ",
												selectedProphet.era
											]
										})
									] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-arabic-uthmani text-3xl text-[#14532D] dark:text-amber-300 shrink-0",
										children: selectedProphet.arabicName
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-2xl bg-[var(--bg-elevated)] p-3.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs font-bold text-[var(--text-secondary)]",
											children: [
												"Miracle & Sign · Mentioned ",
												selectedProphet.quranMentions,
												"x in Quran"
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm font-semibold text-[var(--text-primary)] mt-1",
											children: selectedProphet.miracleOrSign
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-2xl bg-[var(--bg-elevated)] p-3.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs font-bold text-[var(--text-secondary)]",
											children: ["Core Life Lesson · ", selectedProphet.keySurahs]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm font-semibold text-[var(--text-primary)] mt-1",
											children: selectedProphet.coreLesson
										})]
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5",
								children: visibleProphets.map((prophet) => {
									const isSelected = selectedProphet.id === prophet.id;
									const parentNode = prophet.parentId ? PROPHETS_FAMILY_TREE.find((p) => p.id === prophet.parentId) : null;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											triggerLightHaptic();
											setSelectedProphet(prophet);
										},
										className: `min-h-[72px] rounded-2xl border p-3.5 text-left flex items-center justify-between gap-3 transition active:scale-[0.98] ${isSelected ? "bg-[#14532D] text-white border-[#14532D] shadow-sm" : "bg-[var(--bg-surface)] text-[var(--text-primary)] border-[var(--border-subtle)] hover:border-emerald-600/40"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: `text-xs font-bold tabular-nums ${isSelected ? "text-amber-300" : "text-[var(--text-secondary)]"}`,
													children: [
														prophet.order,
														". ",
														parentNode ? `Line of ${parentNode.name.replace("Prophet ", "")}` : "Origin"
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-sm font-extrabold truncate mt-0.5",
													children: prophet.name
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: `text-xs truncate ${isSelected ? "text-emerald-100/85" : "text-[var(--text-secondary)]"}`,
													children: prophet.keySurahs
												})
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `font-arabic-uthmani text-2xl shrink-0 ${isSelected ? "text-amber-200" : "text-[#14532D] dark:text-emerald-200"}`,
											children: prophet.arabicName
										})]
									}, prophet.id);
								})
							})
						] }),
						activeModule === "new_muslim" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-3xl bg-gradient-to-br from-[#14532D] to-[#1A6338] text-white p-5 space-y-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 text-amber-300 text-xs font-bold",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Compass, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Welcome Home · Step-by-Step Companion" })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-xs font-extrabold tabular-nums text-emerald-100",
										children: [
											completedStages.length,
											"/",
											NEW_MUSLIM_PATHWAY_STAGES.length,
											" Completed"
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-emerald-50 leading-relaxed",
									children: "Take Islam at a peaceful, sustainable pace. Complete each stage offline and jump directly into Wudu, Qibla, Quran, or Duas whenever you are ready."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-2 rounded-full bg-white/20 overflow-hidden",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "h-full rounded-full bg-amber-300 transition-all duration-300",
										style: { width: `${Math.round(completedStages.length / NEW_MUSLIM_PATHWAY_STAGES.length * 100)}%` }
									})
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-3",
							children: NEW_MUSLIM_PATHWAY_STAGES.map((stage) => {
								const isDone = completedStages.includes(stage.id);
								const isExpanded = expandedStageId === stage.id;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] overflow-hidden",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											triggerLightHaptic();
											setExpandedStageId(isExpanded ? "" : stage.id);
										},
										className: "w-full p-4 text-left flex items-center justify-between gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-3 min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: `w-10 h-10 rounded-2xl flex items-center justify-center font-extrabold text-sm shrink-0 ${isDone ? "bg-[#22C55E] text-emerald-950" : "bg-emerald-50 dark:bg-emerald-900/50 text-[#14532D] dark:text-emerald-200"}`,
												children: isDone ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-5 h-5" }) : stage.stageNumber
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-sm font-extrabold text-[var(--text-primary)]",
													children: stage.title
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-xs text-[var(--text-secondary)]",
													children: [
														stage.subtitle,
														" · ",
														stage.estimatedMinutes,
														" min"
													]
												})]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-bold text-[#14532D] dark:text-emerald-300 shrink-0",
											children: isExpanded ? "Hide" : "Open"
										})]
									}), isExpanded && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "px-4 pb-4 pt-1 border-t border-[var(--border-subtle)] space-y-3.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm text-[var(--text-secondary)] leading-relaxed",
												children: stage.summary
											}),
											stage.keyArabic && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "rounded-2xl bg-[#FDFBF7] dark:bg-emerald-950/60 border border-amber-200/80 dark:border-emerald-700/40 p-4 text-center space-y-1.5",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														dir: "rtl",
														className: "font-arabic-uthmani text-2xl text-[#14532D] dark:text-amber-200 leading-loose",
														children: stage.keyArabic.arabic
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-xs font-bold text-[var(--text-primary)]",
														children: stage.keyArabic.transliteration
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-xs text-[var(--text-secondary)]",
														children: stage.keyArabic.meaning
													})
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
												className: "space-y-2",
												children: stage.actionSteps.map((step, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
													className: "text-xs text-[var(--text-primary)] flex items-start gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "font-extrabold text-emerald-700 dark:text-emerald-300 tabular-nums",
														children: [i + 1, "."]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: step })]
												}, i))
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap gap-2 pt-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => toggleNewMuslimStage(stage.id),
													className: `min-h-[44px] px-4 rounded-2xl text-xs font-extrabold flex items-center gap-1.5 transition active:scale-95 ${isDone ? "bg-emerald-100 dark:bg-emerald-900/60 text-[#14532D] dark:text-emerald-100" : "bg-[#14532D] text-white"}`,
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isDone ? "Completed" : "Mark Stage Complete" })]
												}), stage.recommendedRoute && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => {
														onClose();
														onNavigateAdultRoute(stage.recommendedRoute);
													},
													className: "min-h-[44px] px-4 rounded-2xl bg-amber-400 text-emerald-950 text-xs font-extrabold active:scale-95 transition",
													children: stage.recommendedRouteLabel
												})]
											})
										]
									})]
								}, stage.id);
							})
						})] }),
						activeModule === "friday_hub" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-3xl bg-gradient-to-br from-[#14532D] via-[#176135] to-[#0E3B20] text-white p-5 space-y-3.5 shadow-md",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2 text-amber-300 text-xs font-bold",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isFridayToday ? "Jumu’ah Mubarak Today" : "Friday Sunnah Cockpit" })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-xs font-extrabold tabular-nums text-emerald-100",
											children: [
												fridayCheckedIds.length,
												"/",
												FRIDAY_SUNNAH_CHECKLIST.length,
												" Sunnahs"
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-start justify-between gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "text-xl font-extrabold leading-tight",
												children: "Surah Al-Kahf"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-emerald-100/85 mt-1 leading-relaxed",
												children: "One-tap recitation & reading · 110 Ayahs · Light between two Fridays."
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											dir: "rtl",
											className: "font-arabic-uthmani text-2xl text-amber-300 shrink-0 leading-none pt-0.5",
											children: "سورة الكهف"
										})]
									}),
									isKahfActive && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-2xl bg-black/25 border border-white/15 p-3 space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2 min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-4 h-4 text-amber-300 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-xs font-extrabold text-white truncate tabular-nums",
													children: audioState.status === "loading" ? `Loading Ayah ${kahfCurrentAyah}…` : isKahfPaused ? `Paused · Ayah ${kahfCurrentAyah}/${kahfEndAyah}` : `Reciting · Ayah ${kahfCurrentAyah}/${kahfEndAyah}`
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-1 shrink-0",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														onClick: () => void audioManager.previousAyah(),
														"aria-label": "Previous Ayah",
														className: "w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition active:scale-95",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SkipBack, { className: "w-3.5 h-3.5" })
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														onClick: () => void audioManager.nextAyah(),
														"aria-label": "Next Ayah",
														className: "w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition active:scale-95",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SkipForward, { className: "w-3.5 h-3.5" })
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														onClick: () => audioManager.stopAll(),
														"aria-label": "Stop Recitation",
														className: "w-8 h-8 rounded-full bg-rose-500/25 hover:bg-rose-500/40 text-rose-200 flex items-center justify-center transition active:scale-95",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Square, { className: "w-3 h-3 fill-current" })
													})
												]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "h-1.5 rounded-full bg-white/15 overflow-hidden",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "h-full rounded-full bg-gradient-to-r from-[#22C55E] to-amber-300 transition-all duration-300",
												style: { width: `${kahfProgressPct}%` }
											})
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-2 gap-2.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: handleTogglePlayKahf,
											className: `min-h-[48px] rounded-2xl font-extrabold text-xs px-3 flex items-center justify-center gap-2 active:scale-95 transition shadow-xs ${isKahfPaused ? "bg-[#22C55E] text-emerald-950" : "bg-amber-400 hover:bg-amber-300 text-emerald-950"}`,
											children: isKahfPlaying ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { className: "w-4 h-4 fill-current shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Pause Al-Kahf" })] }) : isKahfPaused ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-4 h-4 fill-current shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Resume Al-Kahf" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-4 h-4 fill-current shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Play Al-Kahf" })] })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => {
												markFridaySunnahDone("jummah_kahf");
												onClose();
												onOpenSurahInReader(18, kahfCurrentAyah);
											},
											className: "min-h-[48px] rounded-2xl bg-white/15 hover:bg-white/25 border border-white/20 text-white font-extrabold text-xs px-3 flex items-center justify-center gap-2 active:scale-95 transition",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-4 h-4 text-amber-300 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isKahfActive ? `Read Ayah ${kahfCurrentAyah}` : "Read Full Surah" })]
										})]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-2 gap-2.5",
								children: [{
									title: "First 10 Ayahs",
									range: "Ayahs 1–10",
									start: 1,
									end: 10,
									note: "Protection from Dajjal"
								}, {
									title: "Last 10 Ayahs",
									range: "Ayahs 101–110",
									start: 101,
									end: 110,
									note: "Prophetic Sunnah Shield"
								}].map((passage) => {
									const isThisRangePlaying = isKahfPlaying && kahfStartAyah === passage.start && kahfEndAyah === passage.end;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-3.5 space-y-2.5 shadow-2xs",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs font-extrabold text-[var(--text-primary)]",
												children: passage.title
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] font-semibold text-[#14532D] dark:text-amber-300 tabular-nums mt-0.5",
												children: passage.range
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] text-[var(--text-muted)] mt-0.5 leading-snug",
												children: passage.note
											})
										] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => {
													if (isThisRangePlaying) audioManager.pause();
													else handlePlayKahfRange(passage.start, passage.end, passage.title);
												},
												className: `flex-1 min-h-[38px] rounded-xl text-[11px] font-extrabold inline-flex items-center justify-center gap-1 transition active:scale-95 ${isThisRangePlaying ? "bg-amber-400 text-emerald-950" : "bg-[#14532D] text-white hover:bg-emerald-800"}`,
												children: isThisRangePlaying ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { className: "w-3.5 h-3.5 fill-current" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Pause" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-3.5 h-3.5 fill-current" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Listen" })] })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => {
													markFridaySunnahDone("jummah_kahf");
													onClose();
													onOpenSurahInReader(18, passage.start);
												},
												className: "min-h-[38px] px-2.5 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--text-primary)] text-[11px] font-extrabold inline-flex items-center justify-center transition active:scale-95",
												children: "Read"
											})]
										})]
									}, passage.title);
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-3xl bg-[var(--bg-surface)] border border-amber-200 dark:border-amber-500/30 p-4 text-center space-y-2.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-bold text-amber-700 dark:text-amber-300",
										children: "Durood / Salawat upon Prophet Muhammad ﷺ"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										dir: "rtl",
										className: "font-arabic-uthmani text-2xl text-[#14532D] dark:text-emerald-100",
										children: "اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: incrementSalawat,
										className: "w-full min-h-[44px] rounded-2xl bg-amber-50 hover:bg-amber-100 dark:bg-amber-500/15 dark:hover:bg-amber-500/25 border border-amber-300/70 dark:border-amber-400/35 text-amber-950 dark:text-amber-200 font-extrabold text-xs px-4 inline-flex items-center justify-center gap-2 active:scale-[0.98] transition tabular-nums",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "w-4 h-4 text-amber-600 dark:text-amber-300 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
											"Tap to Count Salawat (",
											salawatCount,
											")"
										] })]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-2.5",
								children: FRIDAY_SUNNAH_CHECKLIST.map((item) => {
									const checked = fridayCheckedIds.includes(item.id);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => toggleFridaySunnah(item.id),
										className: `w-full rounded-2xl border p-4 text-left flex items-start gap-3 transition active:scale-[0.99] ${checked ? "bg-emerald-50 dark:bg-emerald-950/60 border-emerald-400/70" : "bg-[var(--bg-surface)] border-[var(--border-subtle)]"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: `w-6 h-6 rounded-lg border-2 flex items-center justify-center shrink-0 mt-0.5 ${checked ? "bg-[#14532D] border-[#14532D] text-white" : "border-slate-300 dark:border-emerald-700"}`,
											children: checked && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0 flex-1",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-sm font-extrabold text-[var(--text-primary)]",
													children: item.title
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs text-[var(--text-secondary)] mt-0.5",
													children: item.subtitle
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs font-semibold text-amber-700 dark:text-amber-300 mt-1",
													children: item.source
												})
											]
										})]
									}, item.id);
								})
							})
						] }),
						activeModule === "car_drive" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-3xl bg-[#0F2C20] border border-emerald-700/60 p-6 text-center space-y-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2 text-xs font-bold text-emerald-200",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Car, { className: "w-4 h-4 text-amber-300" }), "Eyes-On-Road Mode"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SleepTimerTriggerButton, {
											variant: "dark",
											compact: true,
											onClick: () => setSleepSheetOpen(true)
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "py-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "font-arabic-uthmani text-4xl text-amber-300",
												children: drivePreset.arabic
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
												className: "text-2xl font-black text-white mt-2",
												children: ["Surah ", drivePreset.name]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm text-emerald-200/85 mt-1 tabular-nums",
												children: audioState.status === "playing" || audioState.status === "paused" ? `Ayah ${audioState.quranSequence.currentAyah || 1} of ${audioState.quranSequence.endAyah || drivePreset.ayahs} · ${audioState.status === "playing" ? "Reciting" : "Paused"}` : `${drivePreset.ayahs} Ayahs · Tap Play for Continuous Recitation`
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-3 gap-3",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => handleDriveStepAyah(-1),
												"aria-label": "Previous Ayah",
												className: "min-h-[80px] rounded-3xl bg-white/10 hover:bg-white/20 border border-white/15 flex flex-col items-center justify-center gap-1 active:scale-95 transition",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SkipBack, { className: "w-7 h-7 text-white" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-xs font-bold text-emerald-100",
													children: "Previous"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: handleDriveTogglePlay,
												"aria-label": audioState.status === "playing" ? "Pause Recitation" : "Play Recitation",
												className: "min-h-[80px] rounded-3xl bg-amber-400 hover:bg-amber-300 text-emerald-950 flex flex-col items-center justify-center gap-1 shadow-lg active:scale-95 transition",
												children: [audioState.status === "playing" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { className: "w-9 h-9 fill-emerald-950" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-9 h-9 fill-emerald-950 ml-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-xs font-black",
													children: audioState.status === "playing" ? "Pause" : "Play"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => handleDriveStepAyah(1),
												"aria-label": "Next Ayah",
												className: "min-h-[80px] rounded-3xl bg-white/10 hover:bg-white/20 border border-white/15 flex flex-col items-center justify-center gap-1 active:scale-95 transition",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SkipForward, { className: "w-7 h-7 text-white" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-xs font-bold text-emerald-100",
													children: "Next"
												})]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-2 gap-2.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: handleDriveCycleSpeed,
											className: "min-h-[54px] rounded-2xl bg-white/10 border border-white/15 text-xs sm:text-sm font-extrabold text-amber-200 active:scale-[0.98] transition tabular-nums",
											children: [
												"Speed: ",
												driveSpeed,
												"x"
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: handleDriveNextQueueSurah,
											className: "min-h-[54px] rounded-2xl bg-emerald-500/20 border border-emerald-400/40 text-xs sm:text-sm font-extrabold text-emerald-100 active:scale-[0.98] transition",
											children: "Next Surah in Queue →"
										})]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs font-extrabold text-white",
										children: [
											"Your Custom Drive Playlist (",
											driveQueue.length,
											" Surahs)"
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-emerald-200/75",
										children: "Add any of the 114 Surahs · Lock-screen controls ready"
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => {
												triggerSelectionHaptic();
												setAutoAdvanceQueue((v) => !v);
											},
											className: `min-h-[38px] px-3 rounded-xl text-[11px] font-extrabold border transition ${autoAdvanceQueue ? "bg-emerald-500 text-emerald-950 border-emerald-300" : "bg-white/10 text-emerald-100 border-white/15"}`,
											children: ["Auto-Next: ", autoAdvanceQueue ? "ON" : "OFF"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => {
												triggerLightHaptic();
												setQueueEditorOpen(true);
											},
											className: "min-h-[38px] px-3 rounded-xl bg-amber-400 text-emerald-950 text-[11px] font-extrabold inline-flex items-center gap-1 active:scale-95 transition",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListMusic, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Edit Queue" })]
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-2 gap-3",
									children: driveQueue.map((surahNum, queueIdx) => {
										const info = resolveDriveSurahInfo(surahNum);
										const active = driveSurahNumber === info.number;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => handleDrivePlaySurah(info.number),
											className: `min-h-[78px] rounded-3xl border p-4 text-left flex flex-col justify-between transition active:scale-95 ${active ? "bg-emerald-500 text-emerald-950 border-emerald-300" : "bg-[#0F2C20] text-white border-emerald-800/80 hover:border-emerald-500/60"}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-sm sm:text-base font-black truncate",
													children: [
														queueIdx + 1,
														". ",
														info.name
													]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-arabic-uthmani text-lg shrink-0",
													children: info.arabic
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: `text-xs font-semibold tabular-nums ${active ? "text-emerald-950/80" : "text-emerald-200/75"}`,
												children: [
													info.tag,
													" · ",
													info.ayahs,
													" Ayahs"
												]
											})]
										}, `${info.number}-${queueIdx}`);
									})
								})]
							})]
						}),
						activeModule === "reminder_cards" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-1.5 p-1 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										triggerSelectionHaptic();
										setReminderMode("curated");
									},
									className: `min-h-[42px] rounded-xl text-xs font-extrabold transition ${reminderMode === "curated" ? "bg-[#14532D] text-amber-300 shadow-2xs" : "text-[var(--text-secondary)]"}`,
									children: [
										"Curated Cards (",
										ISLAMIC_REMINDER_CARDS.length,
										")"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										triggerSelectionHaptic();
										setReminderMode("any_ayah");
									},
									className: `min-h-[42px] rounded-xl text-xs font-extrabold transition ${reminderMode === "any_ayah" ? "bg-[#14532D] text-amber-300 shadow-2xs" : "text-[var(--text-secondary)]"}`,
									children: "Any Qur'an Ayah (6,236)"
								})]
							}),
							reminderMode === "curated" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex gap-2 overflow-x-auto pb-1",
								children: [
									"All",
									"Ease & Patience",
									"Gratitude",
									"Trust in Allah",
									"Mercy",
									"Family",
									"Knowledge"
								].map((cat) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										triggerLightHaptic();
										setReminderCategory(cat);
										setActiveReminderIndex(0);
									},
									className: `min-h-[42px] px-3.5 rounded-2xl text-xs font-bold whitespace-nowrap shrink-0 border transition ${reminderCategory === cat ? "bg-[#14532D] text-white border-[#14532D]" : "bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-subtle)]"}`,
									children: cat
								}, cat))
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-3.5 space-y-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5 items-center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectSheetField, {
										title: "Choose Any Surah (1–114)",
										subtitle: "Turn any verse of the Qur'an into a shareable card",
										ariaLabel: "Select Surah for Reminder Card",
										searchable: true,
										searchPlaceholder: "Search Surah name or number…",
										value: String(pickerSurahNum),
										onChange: (val) => {
											setPickerSurahNum(Number(val));
											setPickerAyahNum(1);
										},
										options: ALL_114_SURAHS.map((s) => ({
											value: String(s.number),
											label: `${s.number}. ${s.nameTranslit}`,
											subtitle: `${s.nameEnglish} · ${s.nameArabic}`,
											badge: `${s.ayahCount} ayahs`
										}))
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] px-3 py-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-extrabold text-[var(--text-secondary)]",
											children: "Ayah"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1.5",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => setPickerAyahNum((a) => Math.max(1, a - 1)),
													className: "min-w-[36px] min-h-[36px] rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-sm font-black text-[var(--text-primary)]",
													children: "−"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "number",
													min: 1,
													max: ALL_114_SURAHS[pickerSurahNum - 1]?.ayahCount || 7,
													value: pickerAyahNum,
													onChange: (e) => {
														const max = ALL_114_SURAHS[pickerSurahNum - 1]?.ayahCount || 7;
														setPickerAyahNum(Math.max(1, Math.min(max, Number(e.target.value) || 1)));
													},
													className: "w-16 text-center text-xs font-black text-[var(--text-primary)] bg-transparent tabular-nums"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => {
														const max = ALL_114_SURAHS[pickerSurahNum - 1]?.ayahCount || 7;
														setPickerAyahNum((a) => Math.min(max, a + 1));
													},
													className: "min-w-[36px] min-h-[36px] rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-sm font-black text-[var(--text-primary)]",
													children: "+"
												})
											]
										})]
									})]
								}), loadingCustomAyah && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] font-bold text-amber-700 dark:text-amber-300",
									children: "Loading verified Ayah text…"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: `rounded-3xl border p-6 sm:p-8 text-center space-y-4 shadow-md transition-colors ${activeThemeStyle.bg} ${activeThemeStyle.border}`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: `text-xs font-extrabold tracking-wide ${activeThemeStyle.accent}`,
										children: reminderMode === "any_ayah" ? "Noble Qur’an · Custom Ayah Card" : `${currentReminder.category} · ${activeReminderIndex + 1} of ${filteredReminders.length}`
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										dir: "rtl",
										className: `font-arabic-uthmani text-2xl sm:text-3xl leading-loose ${activeThemeStyle.arabic}`,
										children: currentReminder.arabic
									}),
									currentReminder.transliteration && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: `text-xs italic opacity-85 ${activeThemeStyle.body}`,
										children: currentReminder.transliteration
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: `text-base sm:text-lg font-bold leading-relaxed max-w-xl mx-auto ${activeThemeStyle.body}`,
										children: [
											"“",
											currentReminder.translation,
											"”"
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: `text-xs font-extrabold pt-2 ${activeThemeStyle.accent}`,
										children: currentReminder.source
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-bold text-[var(--text-secondary)]",
									children: "Card Style"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex items-center gap-2",
									children: [
										{
											id: "emerald",
											label: "Emerald"
										},
										{
											id: "ivory",
											label: "Ivory"
										},
										{
											id: "gold",
											label: "Gold"
										},
										{
											id: "midnight",
											label: "Night"
										}
									].map((th) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => {
											triggerLightHaptic();
											setReminderTheme(th.id);
										},
										className: `min-h-[38px] px-3 rounded-xl text-xs font-bold transition ${reminderTheme === th.id ? "bg-[#14532D] text-white" : "bg-[var(--bg-elevated)] text-[var(--text-secondary)]"}`,
										children: th.label
									}, th.id))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 sm:grid-cols-4 gap-2.5",
								children: [
									reminderMode === "curated" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => {
											triggerLightHaptic();
											setActiveReminderIndex((i) => (i - 1 + filteredReminders.length) % filteredReminders.length);
										},
										className: "min-h-[46px] rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs font-bold text-[var(--text-primary)] active:scale-95 transition",
										children: "Previous Card"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => {
											triggerLightHaptic();
											setActiveReminderIndex((i) => (i + 1) % filteredReminders.length);
										},
										className: "min-h-[46px] rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs font-bold text-[var(--text-primary)] active:scale-95 transition",
										children: "Next Card"
									})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => {
											triggerLightHaptic();
											setPickerAyahNum((a) => Math.max(1, a - 1));
										},
										className: "min-h-[46px] rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs font-bold text-[var(--text-primary)] active:scale-95 transition",
										children: "Prev Ayah"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => {
											triggerLightHaptic();
											const max = ALL_114_SURAHS[pickerSurahNum - 1]?.ayahCount || 7;
											setPickerAyahNum((a) => Math.min(max, a + 1));
										},
										className: "min-h-[46px] rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs font-bold text-[var(--text-primary)] active:scale-95 transition",
										children: "Next Ayah"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: handleDownloadReminderCard,
										className: "min-h-[46px] rounded-2xl bg-[#14532D] text-white text-xs font-extrabold flex items-center justify-center gap-1.5 active:scale-95 transition",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Save PNG" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => void handleShareReminder(),
										className: "min-h-[46px] rounded-2xl bg-amber-400 text-emerald-950 text-xs font-extrabold flex items-center justify-center gap-1.5 active:scale-95 transition",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Share" })]
									})
								]
							}),
							shareToast && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs font-bold text-center text-emerald-700 dark:text-emerald-300 flex items-center justify-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: shareToast })]
							})
						] })
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BottomSheet, {
				open: queueEditorOpen,
				onClose: () => setQueueEditorOpen(false),
				title: "Custom Car Drive Playlist",
				subtitle: "Add any of the 114 Surahs and reorder your hands-free listening queue.",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex-1 min-w-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectSheetField, {
								title: "Add Surah to Drive Queue",
								subtitle: "Choose from all 114 Surahs",
								ariaLabel: "Add Surah to Drive Queue",
								searchable: true,
								searchPlaceholder: "Search Surah name or number…",
								value: queueAddSurahVal,
								onChange: (val) => setQueueAddSurahVal(val),
								options: ALL_114_SURAHS.map((s) => ({
									value: String(s.number),
									label: `${s.number}. ${s.nameTranslit}`,
									subtitle: `${s.nameEnglish} · ${s.nameArabic}`,
									badge: `${s.ayahCount} ayahs`
								}))
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								const num = Number(queueAddSurahVal);
								if (!driveQueue.includes(num)) {
									triggerSuccessHaptic();
									persistDriveQueue([...driveQueue, num]);
								} else triggerLightHaptic();
							},
							className: "min-h-[44px] px-4 rounded-2xl bg-[#14532D] text-white text-xs font-extrabold inline-flex items-center gap-1 shrink-0 active:scale-95 transition",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-4 h-4 text-amber-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Add" })]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-2 max-h-[48vh] overflow-y-auto pr-1",
						children: driveQueue.map((num, idx) => {
							const info = resolveDriveSurahInfo(num);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] px-3.5 py-2.5 flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs font-extrabold text-[var(--text-primary)] truncate",
										children: [
											idx + 1,
											". Surah ",
											info.name,
											" (",
											info.number,
											")"
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[11px] text-[var(--text-secondary)]",
										children: [
											info.arabic,
											" · ",
											info.ayahs,
											" Ayahs"
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1 shrink-0",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											disabled: idx === 0,
											onClick: () => {
												const copy = [...driveQueue];
												[copy[idx - 1], copy[idx]] = [copy[idx], copy[idx - 1]];
												persistDriveQueue(copy);
											},
											className: "w-8 h-8 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex items-center justify-center disabled:opacity-30",
											"aria-label": "Move Up",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUp, { className: "w-3.5 h-3.5" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											disabled: idx === driveQueue.length - 1,
											onClick: () => {
												const copy = [...driveQueue];
												[copy[idx + 1], copy[idx]] = [copy[idx], copy[idx + 1]];
												persistDriveQueue(copy);
											},
											className: "w-8 h-8 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex items-center justify-center disabled:opacity-30",
											"aria-label": "Move Down",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDown, { className: "w-3.5 h-3.5" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											disabled: driveQueue.length <= 1,
											onClick: () => {
												persistDriveQueue(driveQueue.filter((s) => s !== num));
											},
											className: "w-8 h-8 rounded-xl bg-rose-500/10 text-rose-600 dark:text-rose-300 flex items-center justify-center disabled:opacity-30",
											"aria-label": "Remove Surah",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" })
										})
									]
								})]
							}, `${num}-${idx}`);
						})
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SleepTimerSheet, {
				open: sleepSheetOpen,
				onClose: () => setSleepSheetOpen(false),
				title: "Drive Sleep Timer"
			})
		]
	});
};
// src/components/adult/SurahMemorizationCheckCard.tsx
var SurahMemorizationCheckCard = ({ defaultSurahNumber = 112, reciterName = "Mishary Rashid Alafasy", onCompleteCheck }) => {
	const [scriptStyle] = useQuranScriptStyle();
	const [selectedSurah, setSelectedSurah] = (0, import_react.useState)(defaultSurahNumber);
	const [difficulty, setDifficulty] = (0, import_react.useState)("key_words");
	const [ayahs, setAyahs] = (0, import_react.useState)([]);
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [offlineNote, setOfflineNote] = (0, import_react.useState)(null);
	const [activeIdx, setActiveIdx] = (0, import_react.useState)(0);
	const [revealedWordIndices, setRevealedWordIndices] = (0, import_react.useState)(/* @__PURE__ */ new Set());
	const [revealFullAyah, setRevealFullAyah] = (0, import_react.useState)(false);
	const [grades, setGrades] = (0, import_react.useState)({});
	const [sessionFinished, setSessionFinished] = (0, import_react.useState)(false);
	const surahMeta = (0, import_react.useMemo)(() => ALL_114_SURAHS.find((s) => s.number === selectedSurah) || ALL_114_SURAHS[111], [selectedSurah]);
	const surahOptions = (0, import_react.useMemo)(() => ALL_114_SURAHS.map((s) => ({
		value: String(s.number),
		label: `${s.number}. ${s.nameTranslit} (${s.ayahCount} Ayahs)`,
		subtitle: `${s.nameEnglish} · ${s.nameArabic}`
	})), []);
	(0, import_react.useEffect)(() => {
		let cancelled = false;
		setLoading(true);
		setOfflineNote(null);
		setActiveIdx(0);
		setRevealedWordIndices(/* @__PURE__ */ new Set());
		setRevealFullAyah(false);
		setGrades({});
		setSessionFinished(false);
		getSurahPayload(selectedSurah, "en", reciterName).then((res) => {
			if (cancelled) return;
			setAyahs(res.ayahs.slice(0, 15));
			if (res.offlineUnavailable || res.ayahs.length === 0) setOfflineNote("Download this Surah in Offline Storage to run Memorization Check without internet.");
			setLoading(false);
		});
		return () => {
			cancelled = true;
		};
	}, [selectedSurah, reciterName]);
	const currentAyah = ayahs[activeIdx];
	const words = (0, import_react.useMemo)(() => {
		if (!currentAyah) return [];
		return formatAyahTextForScript(currentAyah.arabicUthmani, scriptStyle).trim().split(/\s+/).filter(Boolean);
	}, [currentAyah, scriptStyle]);
	const isWordHiddenByDefault = (idx) => {
		if (revealFullAyah || revealedWordIndices.has(idx)) return false;
		if (difficulty === "full_blind") return true;
		if (difficulty === "first_word") return idx > 0;
		return idx > 0 && idx % 2 === 1;
	};
	const toggleRevealWord = (idx) => {
		triggerLightHaptic();
		setRevealedWordIndices((prev) => {
			const next = new Set(prev);
			next.add(idx);
			return next;
		});
	};
	const handlePlayVerificationAudio = () => {
		if (!currentAyah) return;
		triggerLightHaptic();
		audioManager.playAyahRange({
			surahNumber: selectedSurah,
			startAyah: currentAyah.numberInSurah,
			endAyah: currentAyah.numberInSurah,
			reciterName
		});
	};
	const handleGrade = (grade) => {
		if (!currentAyah) return;
		const nextGrades = {
			...grades,
			[currentAyah.numberInSurah]: grade
		};
		setGrades(nextGrades);
		grade === "solid" ? triggerSuccessHaptic() : triggerLightHaptic();
		if (activeIdx + 1 < ayahs.length) {
			setActiveIdx((i) => i + 1);
			setRevealedWordIndices(/* @__PURE__ */ new Set());
			setRevealFullAyah(false);
		} else {
			setSessionFinished(true);
			const totalChecked = ayahs.length;
			const solidCount = Object.values(nextGrades).filter((g) => g === "solid").length;
			const hesitatedCount = Object.values(nextGrades).filter((g) => g === "hesitated").length;
			const accuracyPct = totalChecked > 0 ? Math.round((solidCount + hesitatedCount * .5) / totalChecked * 100) : 0;
			onCompleteCheck?.({
				surahNumber: selectedSurah,
				surahName: surahMeta.nameTranslit,
				accuracyPct,
				solidCount,
				totalChecked
			});
		}
	};
	const handleRestart = () => {
		triggerLightHaptic();
		setActiveIdx(0);
		setRevealedWordIndices(/* @__PURE__ */ new Set());
		setRevealFullAyah(false);
		setGrades({});
		setSessionFinished(false);
	};
	const summaryStats = (0, import_react.useMemo)(() => {
		const vals = Object.values(grades);
		const solid = vals.filter((g) => g === "solid").length;
		const hesitated = vals.filter((g) => g === "hesitated").length;
		const forgot = vals.filter((g) => g === "forgot").length;
		const total = ayahs.length || 1;
		return {
			solid,
			hesitated,
			forgot,
			total,
			scorePct: Math.round((solid + hesitated * .5) / total * 100)
		};
	}, [grades, ayahs.length]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-4 sm:p-5 shadow-xs space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-bold text-amber-600 dark:text-amber-300",
						children: "Memory Verification Drill"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-base font-extrabold text-[var(--text-primary)]",
						children: "Surah Memorization Check"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-[var(--text-secondary)] mt-0.5",
						children: "Recite from memory, tap masked blanks to peek, and score each Ayah honestly."
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: handleRestart,
					"aria-label": "Restart memorization check",
					className: "min-w-[44px] min-h-[44px] rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[#14532D] dark:hover:text-emerald-200 flex items-center justify-center shrink-0 transition active:scale-95",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "w-4 h-4" })
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-bold text-[var(--text-secondary)]",
						children: "Surah to Test"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectSheetField, {
						title: "Select Surah to Test",
						value: String(selectedSurah),
						options: surahOptions,
						onChange: (val) => setSelectedSurah(Number(val)),
						searchable: true
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-bold text-[var(--text-secondary)]",
						children: "Recall Mode"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-3 gap-1 p-1 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)]",
						children: [
							{
								id: "key_words",
								label: "Blanks"
							},
							{
								id: "first_word",
								label: "1st Word"
							},
							{
								id: "full_blind",
								label: "Full Blind"
							}
						].map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								triggerLightHaptic();
								setDifficulty(opt.id);
								setRevealedWordIndices(/* @__PURE__ */ new Set());
								setRevealFullAyah(false);
							},
							className: `min-h-[40px] rounded-xl text-xs font-bold whitespace-nowrap transition ${difficulty === opt.id ? "bg-[#14532D] text-white shadow-2xs" : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"}`,
							children: opt.label
						}, opt.id))
					})]
				})]
			}),
			loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "py-10 text-center text-xs font-semibold text-[var(--text-secondary)]",
				children: [
					"Loading ",
					surahMeta.nameTranslit,
					" verses…"
				]
			}) : offlineNote ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-700/40 p-4 flex items-start gap-2.5 text-xs text-amber-900 dark:text-amber-200",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "w-4 h-4 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: offlineNote })]
			}) : sessionFinished ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-700/40 p-5 text-center space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-12 h-12 rounded-2xl bg-[#14532D] text-amber-300 mx-auto flex items-center justify-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { className: "w-6 h-6" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs font-bold text-emerald-700 dark:text-emerald-300",
							children: [surahMeta.nameTranslit, " · Check Complete"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-3xl font-black text-[#14532D] dark:text-emerald-100 tabular-nums mt-1",
							children: [summaryStats.scorePct, "% Accuracy"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-[var(--text-secondary)] mt-1 tabular-nums",
							children: [
								summaryStats.solid,
								" Solid · ",
								summaryStats.hesitated,
								" Hesitated ·",
								" ",
								summaryStats.forgot,
								" Needs Review"
							]
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: handleRestart,
						className: "min-h-[44px] px-5 rounded-2xl bg-[#14532D] text-white text-xs font-extrabold inline-flex items-center gap-2 active:scale-95 transition",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Retest ", surahMeta.nameTranslit] })]
					})
				]
			}) : currentAyah ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between text-xs text-[var(--text-secondary)]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-bold tabular-nums",
							children: [
								"Ayah ",
								activeIdx + 1,
								" of ",
								ayahs.length,
								" · ",
								surahMeta.nameTranslit
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "tabular-nums",
							children: [Object.keys(grades).length, " checked"]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-2 rounded-full bg-slate-200 dark:bg-emerald-950 overflow-hidden",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-full rounded-full bg-gradient-to-r from-[#14532D] to-[#22C55E] transition-all duration-300",
							style: { width: `${Math.round((activeIdx + 1) / ayahs.length * 100)}%` }
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						dir: "rtl",
						className: "rounded-2xl bg-[#FDFBF7] dark:bg-emerald-950/60 border border-amber-200/80 dark:border-emerald-700/40 p-5 min-h-[120px] flex flex-wrap items-center justify-center gap-x-2.5 gap-y-3",
						children: words.map((word, idx) => {
							const hidden = isWordHiddenByDefault(idx);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => toggleRevealWord(idx),
								"aria-label": hidden ? `Reveal hidden word ${idx + 1}` : word,
								className: `min-h-[44px] px-3 py-1.5 rounded-xl transition active:scale-95 ${hidden ? "bg-emerald-900/10 dark:bg-emerald-400/15 border border-dashed border-emerald-700/40 dark:border-emerald-300/40 text-transparent select-none min-w-[68px]" : `${getArabicScriptFontClass(scriptStyle)} text-2xl sm:text-3xl text-[#14532D] dark:text-emerald-50`}`,
								children: hidden ? "••••" : word
							}, `${currentAyah.numberInSurah}_${idx}`);
						})
					}),
					revealFullAyah && currentAyah.translations?.en && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-[var(--text-secondary)] text-center leading-relaxed px-2",
						children: [
							"“",
							currentAyah.translations.en,
							"”"
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								triggerLightHaptic();
								setRevealFullAyah((v) => !v);
							},
							className: "min-h-[46px] rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-xs font-bold text-[var(--text-primary)] flex items-center justify-center gap-2 active:scale-[0.98] transition",
							children: [revealFullAyah ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "w-4 h-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: revealFullAyah ? "Hide Ayah" : "Reveal Full Ayah" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: handlePlayVerificationAudio,
							className: "min-h-[46px] rounded-2xl bg-amber-100 dark:bg-amber-500/20 border border-amber-300 dark:border-amber-400/40 text-xs font-extrabold text-amber-950 dark:text-amber-100 flex items-center justify-center gap-2 active:scale-[0.98] transition",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Verify Audio" })]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs font-semibold text-[var(--text-secondary)] text-center",
							children: [
								"How well did you recite Ayah ",
								currentAyah.numberInSurah,
								" from memory?"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-3 gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => handleGrade("forgot"),
									className: "min-h-[48px] rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-700/40 text-rose-800 dark:text-rose-200 text-xs font-extrabold active:scale-95 transition",
									children: "Forgot"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => handleGrade("hesitated"),
									className: "min-h-[48px] rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-700/40 text-amber-900 dark:text-amber-200 text-xs font-extrabold active:scale-95 transition",
									children: "Hesitated"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => handleGrade("solid"),
									className: "min-h-[48px] rounded-2xl bg-[#14532D] text-white text-xs font-extrabold flex items-center justify-center gap-1 active:scale-95 transition",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Solid" })]
								})
							]
						})]
					})
				]
			}) : null
		]
	});
};
// src/services/mushafPaginationEngine.ts
var READER_PREFS_KEY = "ilmizo_quran_reader_prefs_v1";
var ARABIC_INDIC_DIGITS = [
	"٠",
	"١",
	"٢",
	"٣",
	"٤",
	"٥",
	"٦",
	"٧",
	"٨",
	"٩"
];
function toArabicIndicNumber(num) {
	return String(Math.max(0, Math.floor(num))).split("").map((ch) => ARABIC_INDIC_DIGITS[Number(ch)] ?? ch).join("");
}
function formatOrnamentalAyahMarker(ayahNumber) {
	return `﴿${toArabicIndicNumber(ayahNumber)}﴾`;
}
function loadQuranReaderPreferences() {
	if (typeof localStorage === "undefined") return {
		viewMode: "card",
		mushafParchmentTheme: "ivory",
		quranScriptStyle: "uthmani",
		lastPageBySurah: {},
		bookmarkedPages: []
	};
	try {
		const raw = localStorage.getItem(READER_PREFS_KEY);
		if (!raw) return {
			viewMode: "card",
			mushafParchmentTheme: "ivory",
			quranScriptStyle: "uthmani",
			lastPageBySurah: {},
			bookmarkedPages: []
		};
		const parsed = JSON.parse(raw);
		return {
			viewMode: parsed.viewMode === "mushaf" || parsed.viewMode === "study" || parsed.viewMode === "card" ? parsed.viewMode : "card",
			mushafParchmentTheme: parsed.mushafParchmentTheme === "sepia" || parsed.mushafParchmentTheme === "night" || parsed.mushafParchmentTheme === "oled" || parsed.mushafParchmentTheme === "ivory" ? parsed.mushafParchmentTheme : "ivory",
			quranScriptStyle: parsed.quranScriptStyle === "indopak" ? "indopak" : "uthmani",
			lastPageBySurah: parsed.lastPageBySurah && typeof parsed.lastPageBySurah === "object" ? parsed.lastPageBySurah : {},
			bookmarkedPages: Array.isArray(parsed.bookmarkedPages) ? parsed.bookmarkedPages : []
		};
	} catch {
		return {
			viewMode: "card",
			mushafParchmentTheme: "ivory",
			quranScriptStyle: "uthmani",
			lastPageBySurah: {},
			bookmarkedPages: []
		};
	}
}
function saveQuranReaderPreferences(prefs) {
	if (typeof localStorage === "undefined") return;
	try {
		localStorage.setItem(READER_PREFS_KEY, JSON.stringify(prefs));
	} catch {}
}
/**
* Groups Surah Ayahs into calm, distraction-free Reflowable Uthmani Mushaf pages.
* - Uses authentic `ayah.mushafPage` grouping whenever present.
* - Falls back cleanly to balanced ~650-char / max-8-ayah reflowable pages when page metadata is absent.
* Never claims to be a scanned 15-line printed Mushaf.
*/
function buildReflowableMushafPages(ayahs) {
	if (!ayahs || ayahs.length === 0) return [];
	if (ayahs.every((a) => typeof a.mushafPage === "number" && Number.isFinite(a.mushafPage) && a.mushafPage > 0)) {
		const grouped = /* @__PURE__ */ new Map();
		for (const ayah of ayahs) {
			const pageNum = ayah.mushafPage;
			const list = grouped.get(pageNum) || [];
			list.push(ayah);
			grouped.set(pageNum, list);
		}
		return Array.from(grouped.entries()).map(([pageNum, list], idx) => ({
			pageIndex: idx,
			displayPageNumber: pageNum,
			isStandardMushafPageNumber: true,
			ayahs: list
		}));
	}
	const pages = [];
	let currentBucket = [];
	let charBudget = 0;
	for (const ayah of ayahs) {
		const len = (ayah.arabicUthmani || "").length;
		if (currentBucket.length > 0 && (charBudget + len > 680 || currentBucket.length >= 8)) {
			pages.push({
				pageIndex: pages.length,
				displayPageNumber: pages.length + 1,
				isStandardMushafPageNumber: false,
				ayahs: currentBucket
			});
			currentBucket = [];
			charBudget = 0;
		}
		currentBucket.push(ayah);
		charBudget += len;
	}
	if (currentBucket.length > 0) pages.push({
		pageIndex: pages.length,
		displayPageNumber: pages.length + 1,
		isStandardMushafPageNumber: false,
		ayahs: currentBucket
	});
	return pages;
}
// src/components/adult/QuranMushafView.tsx
var QuranMushafView = ({ surahPayload, activeAyahNumber, arabicFontScale, darkMode, onSelectAyah, onPlayAyahAudio, onToggleBookmarkAyah, isAyahBookmarked, onNavigateToSurahAyah, onCreateReminderCard, onToast }) => {
	const pages = (0, import_react.useMemo)(() => buildReflowableMushafPages(surahPayload.ayahs), [surahPayload.ayahs]);
	const [prefs, setPrefs] = (0, import_react.useState)(() => loadQuranReaderPreferences());
	const [pageIdx, setPageIdx] = (0, import_react.useState)(() => {
		const found = pages.findIndex((p) => p.ayahs.some((a) => a.numberInSurah === activeAyahNumber));
		if (found >= 0) return found;
		const saved = loadQuranReaderPreferences().lastPageBySurah[surahPayload.meta.number];
		if (typeof saved === "number" && saved >= 0 && saved < pages.length) return saved;
		return 0;
	});
	const [jumpSheetOpen, setJumpSheetOpen] = (0, import_react.useState)(false);
	const [jumpTab, setJumpTab] = (0, import_react.useState)("page");
	const [jumpPageInput, setJumpPageInput] = (0, import_react.useState)(1);
	const [loopRepeatCount, setLoopRepeatCount] = (0, import_react.useState)(1);
	const swipeTouchStartRef = (0, import_react.useRef)(null);
	const { state: khatamState, completePage: markKhatamPageComplete } = useKhatamPlanner();
	const activeAyahIdx = (0, import_react.useMemo)(() => {
		const idx = surahPayload.ayahs.findIndex((a) => a.numberInSurah === activeAyahNumber);
		return idx >= 0 ? idx : 0;
	}, [surahPayload.ayahs, activeAyahNumber]);
	const { isAyahHighlighted, registerAyahElement } = useQuranAudioSync({
		surahNumber: surahPayload.meta.number,
		ayahs: surahPayload.ayahs,
		activeAyahIdx,
		onAyahIndexChange: (nextIdx) => {
			const nextAyah = surahPayload.ayahs[nextIdx];
			if (nextAyah) onSelectAyah(nextAyah.numberInSurah);
		},
		enableHaptics: false,
		autoScroll: true
	});
	const [scriptStyle, setScriptStyle] = useQuranScriptStyle();
	const playbackClock = useAudioPlaybackClock();
	const scriptFontClass = getArabicScriptFontClass(scriptStyle);
	(0, import_react.useEffect)(() => {
		const found = pages.findIndex((p) => p.ayahs.some((a) => a.numberInSurah === activeAyahNumber));
		if (found >= 0) setPageIdx(found);
		else if (pages.length > 0) setPageIdx(0);
	}, [
		surahPayload.meta.number,
		pages.length,
		activeAyahNumber
	]);
	const currentPage = pages[pageIdx] || pages[0];
	const canonicalMushafPage = (0, import_react.useMemo)(() => {
		if (!currentPage) return 1;
		if (currentPage.isStandardMushafPageNumber && currentPage.displayPageNumber <= 604) return currentPage.displayPageNumber;
		const firstAyah = currentPage.ayahs[0]?.numberInSurah || 1;
		return getMushafPageForSurahAyah(surahPayload.meta.number, firstAyah);
	}, [currentPage, surahPayload.meta.number]);
	const canonicalPageMeta = (0, import_react.useMemo)(() => getMushafPageMeta(canonicalMushafPage), [canonicalMushafPage]);
	const isCurrentPageLoggedKhatam = khatamState.completedPages.includes(canonicalMushafPage);
	const persistPageIndex = (nextIdx) => {
		const clamped = Math.max(0, Math.min(pages.length - 1, nextIdx));
		setPageIdx(clamped);
		const nextPrefs = {
			...prefs,
			lastPageBySurah: {
				...prefs.lastPageBySurah,
				[surahPayload.meta.number]: clamped
			}
		};
		setPrefs(nextPrefs);
		saveQuranReaderPreferences(nextPrefs);
		const firstAyah = pages[clamped]?.ayahs[0];
		if (firstAyah) onSelectAyah(firstAyah.numberInSurah);
		triggerSelectionHaptic();
	};
	const handleGoToMushafPage = (targetPage) => {
		const clampedPage = Math.max(1, Math.min(604, Math.floor(targetPage)));
		const meta = getMushafPageMeta(clampedPage);
		triggerSelectionHaptic();
		if (meta.startSurah === surahPayload.meta.number) {
			const matchIdx = pages.findIndex((p) => p.isStandardMushafPageNumber && p.displayPageNumber === clampedPage || p.ayahs.some((a) => a.numberInSurah >= meta.startAyah));
			if (matchIdx >= 0) {
				persistPageIndex(matchIdx);
				setJumpSheetOpen(false);
				return;
			}
		}
		onNavigateToSurahAyah?.(meta.startSurah, meta.startAyah);
		onToast?.(`Opened Mushaf Page ${clampedPage} · Juz ${meta.juz} (${meta.primarySurahName})`);
		setJumpSheetOpen(false);
	};
	const handleStepPage = (delta) => {
		if (delta === -1) {
			if (pageIdx > 0) persistPageIndex(pageIdx - 1);
			else if (canonicalMushafPage > 1 && onNavigateToSurahAyah) handleGoToMushafPage(canonicalMushafPage - 1);
			return;
		}
		if (pageIdx < pages.length - 1) persistPageIndex(pageIdx + 1);
		else if (canonicalMushafPage < 604 && onNavigateToSurahAyah) handleGoToMushafPage(canonicalMushafPage + 1);
	};
	const handleTogglePageBookmark = () => {
		if (!currentPage) return;
		const exists = prefs.bookmarkedPages.some((b) => b.surahNumber === surahPayload.meta.number && b.pageIndex === currentPage.pageIndex);
		const nextBookmarks = exists ? prefs.bookmarkedPages.filter((b) => !(b.surahNumber === surahPayload.meta.number && b.pageIndex === currentPage.pageIndex)) : [{
			surahNumber: surahPayload.meta.number,
			surahName: surahPayload.meta.nameTranslit,
			pageIndex: currentPage.pageIndex,
			displayPageNumber: canonicalMushafPage,
			firstAyahNumber: currentPage.ayahs[0]?.numberInSurah || 1,
			savedAtIso: (/* @__PURE__ */ new Date()).toISOString()
		}, ...prefs.bookmarkedPages].slice(0, 40);
		const nextPrefs = {
			...prefs,
			bookmarkedPages: nextBookmarks
		};
		setPrefs(nextPrefs);
		saveQuranReaderPreferences(nextPrefs);
		triggerLightHaptic();
		onToast?.(exists ? `Removed bookmark for Mushaf Page ${canonicalMushafPage}` : `Bookmarked ${surahPayload.meta.nameTranslit} · Mushaf Page ${canonicalMushafPage}`);
	};
	const handleThemeChange = (theme) => {
		const nextPrefs = {
			...prefs,
			mushafParchmentTheme: theme
		};
		setPrefs(nextPrefs);
		saveQuranReaderPreferences(nextPrefs);
		triggerSelectionHaptic();
	};
	if (!currentPage) return null;
	const effectiveTheme = darkMode && (prefs.mushafParchmentTheme === "ivory" || prefs.mushafParchmentTheme === "sepia") ? "night" : prefs.mushafParchmentTheme;
	const isDarkPaper = effectiveTheme === "night" || effectiveTheme === "oled";
	const isPageBookmarked = prefs.bookmarkedPages.some((b) => b.surahNumber === surahPayload.meta.number && b.pageIndex === currentPage.pageIndex);
	const fontSizeClass = arabicFontScale <= 1 ? "text-[22px] leading-[2.35]" : arabicFontScale === 2 ? "text-[27px] leading-[2.4]" : arabicFontScale === 3 ? "text-[32px] leading-[2.45]" : "text-[36px] leading-[2.5]";
	const surfaceClasses = effectiveTheme === "oled" ? "bg-[#040B07] text-amber-50 border-emerald-500/30" : effectiveTheme === "night" ? "bg-[#081F15] text-amber-50 border-amber-400/35" : effectiveTheme === "sepia" ? "bg-[#F8F0DF] text-[#1C1917] border-[#D4AF37]/60" : "bg-[#FFFDF8] text-[#0F291E] border-[#D4AF37]/55";
	const handleTouchStartMushaf = (e) => {
		const touch = e.touches[0];
		if (!touch) return;
		swipeTouchStartRef.current = {
			x: touch.clientX,
			y: touch.clientY
		};
	};
	const handleTouchEndMushaf = (e) => {
		const start = swipeTouchStartRef.current;
		swipeTouchStartRef.current = null;
		const touch = e.changedTouches[0];
		if (!start || !touch) return;
		const dx = touch.clientX - start.x;
		const dy = touch.clientY - start.y;
		if (Math.abs(dx) >= 55 && Math.abs(dx) > Math.abs(dy) * 1.35) {
			if (dx < 0 && canGoNext) handleStepPage(1);
			else if (dx > 0 && canGoPrev) handleStepPage(-1);
		}
	};
	const handlePlayAyahWithRepeat = (ayah, repeatOpt) => {
		setLoopRepeatCount(repeatOpt);
		triggerSelectionHaptic();
		if (repeatOpt === 1) {
			onPlayAyahAudio(ayah);
			return;
		}
		audioManager.playAyahRange({
			surahNumber: surahPayload.meta.number,
			startAyah: ayah.numberInSurah,
			endAyah: ayah.numberInSurah,
			repeatOption: repeatOpt,
			isOnline: typeof navigator === "undefined" ? true : navigator.onLine,
			onAyahChange: (_s, a) => onSelectAyah(a)
		});
		const label = repeatOpt === "infinite" ? "∞ loop" : `${repeatOpt}x repeat`;
		onToast?.(`Looping ${surahPayload.meta.nameTranslit} ${surahPayload.meta.number}:${ayah.numberInSurah} (${label})`);
	};
	const selectedAyahObj = currentPage.ayahs.find((a) => a.numberInSurah === activeAyahNumber) || currentPage.ayahs[0];
	const canGoPrev = pageIdx > 0 || Boolean(onNavigateToSurahAyah) && canonicalMushafPage > 1;
	const canGoNext = pageIdx < pages.length - 1 || Boolean(onNavigateToSurahAyah) && canonicalMushafPage < 604;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-3 flex flex-wrap items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs font-extrabold text-[#14532D] dark:text-emerald-300 flex items-center gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-3.5 h-3.5 text-amber-600 dark:text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: scriptStyle === "indopak" ? "IndoPak (15-Line) · 604-Page Mushaf" : "Madani (Uthmani) · 604-Page Mushaf" })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[11px] text-[var(--text-secondary)]",
					children: "Live word highlight · Tap any Ayah to listen, bookmark or create card"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-1.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							role: "group",
							"aria-label": "Quran Script Style",
							className: "flex items-center bg-[var(--bg-subtle)] rounded-xl p-0.5 border border-[var(--border-subtle)]",
							children: [{
								id: "uthmani",
								label: "Madani"
							}, {
								id: "indopak",
								label: "IndoPak"
							}].map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-pressed": scriptStyle === opt.id,
								onClick: () => {
									setScriptStyle(opt.id);
									triggerSelectionHaptic();
								},
								className: `min-h-[34px] px-2.5 rounded-lg text-[11px] font-extrabold whitespace-nowrap transition ${scriptStyle === opt.id ? "bg-[#14532D] text-amber-300 shadow-2xs" : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"}`,
								children: opt.label
							}, opt.id))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							role: "group",
							"aria-label": "Mushaf Paper Theme",
							className: "flex items-center bg-[var(--bg-subtle)] rounded-xl p-0.5 border border-[var(--border-subtle)]",
							children: (darkMode ? [
								{
									id: "night",
									label: "Night"
								},
								{
									id: "oled",
									label: "OLED"
								},
								{
									id: "sepia",
									label: "Warm"
								}
							] : [
								{
									id: "ivory",
									label: "Ivory"
								},
								{
									id: "sepia",
									label: "Warm"
								},
								{
									id: "night",
									label: "Night"
								},
								{
									id: "oled",
									label: "OLED"
								}
							]).map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								"aria-pressed": effectiveTheme === opt.id,
								onClick: () => handleThemeChange(opt.id),
								className: `min-h-[34px] px-2.5 rounded-lg text-[11px] font-extrabold transition inline-flex items-center gap-1 ${effectiveTheme === opt.id ? "bg-[#14532D] text-[#FDE68A] shadow-2xs" : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"}`,
								children: [opt.id === "night" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "w-3 h-3" }) : opt.id === "ivory" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "w-3 h-3" }) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: opt.label })]
							}, opt.id))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								triggerLightHaptic();
								setJumpPageInput(canonicalMushafPage);
								setJumpSheetOpen(true);
							},
							className: "min-h-[38px] px-3 rounded-xl bg-[#14532D] text-amber-300 text-xs font-extrabold inline-flex items-center gap-1 tabular-nums transition active:scale-95",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Compass, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								"p. ",
								canonicalMushafPage,
								"/604"
							] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								triggerSuccessHaptic();
								markKhatamPageComplete(canonicalMushafPage);
								onToast?.(`Logged Mushaf Page ${canonicalMushafPage} toward your Khatam-ul-Qur'an goal!`);
							},
							"aria-pressed": isCurrentPageLoggedKhatam,
							className: `min-h-[38px] px-3 rounded-xl border text-xs font-extrabold inline-flex items-center gap-1 transition ${isCurrentPageLoggedKhatam ? "bg-[#22C55E] text-emerald-950 border-emerald-500" : "bg-[var(--bg-elevated)] text-[#14532D] dark:text-emerald-200 border-[var(--border-subtle)]"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isCurrentPageLoggedKhatam ? "Page Read ✓" : "Mark Read" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: handleTogglePageBookmark,
							"aria-pressed": isPageBookmarked,
							className: `min-h-[38px] px-3 rounded-xl border text-xs font-extrabold inline-flex items-center gap-1 transition ${isPageBookmarked ? "bg-amber-400 text-emerald-950 border-amber-500" : "bg-[var(--bg-elevated)] text-[#14532D] dark:text-emerald-200 border-[var(--border-subtle)] hover:border-emerald-500/40"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bookmark, { className: `w-3.5 h-3.5 ${isPageBookmarked ? "fill-current" : ""}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isPageBookmarked ? "Saved" : "Save" })]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				"aria-label": `Surah ${surahPayload.meta.nameTranslit} Mushaf Page ${canonicalMushafPage} of 604`,
				onTouchStart: handleTouchStartMushaf,
				onTouchEnd: handleTouchEndMushaf,
				className: `rounded-[24px] border-2 p-5 sm:p-7 shadow-sm space-y-5 transition-colors ${surfaceClasses}`,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between border-b border-amber-500/25 pb-3 text-xs font-extrabold",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "tabular-nums opacity-85",
								children: ["Juz ", currentPage.ayahs[0]?.juzNumber || canonicalPageMeta.juz]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-arabic text-xl font-bold tracking-normal",
								children: surahPayload.meta.nameArabic
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "tabular-nums opacity-85",
								children: [
									"Page ",
									canonicalMushafPage,
									" / ",
									604
								]
							})
						]
					}),
					currentPage.pageIndex === 0 && surahPayload.meta.number !== 9 && surahPayload.meta.number !== 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: `${scriptFontClass} text-2xl sm:text-3xl font-bold text-center opacity-95`,
						children: formatAyahTextForScript("بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ", scriptStyle)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						dir: "rtl",
						lang: "ar",
						className: `${scriptFontClass} text-justify ${fontSizeClass} select-text`,
						children: currentPage.ayahs.map((ayah) => {
							const isSelected = ayah.numberInSurah === activeAyahNumber;
							const isReciting = isAyahHighlighted(ayah.numberInSurah);
							const bookmarked = isAyahBookmarked(ayah.numberInSurah);
							const displayText = formatAyahTextForScript(ayah.arabicUthmani, scriptStyle);
							const words = isReciting ? displayText.split(/\s+/).filter(Boolean) : [];
							const liveWordIdx = isReciting ? getActiveWordIndexAtProgress(words, playbackClock.ratio) : -1;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								ref: registerAyahElement(ayah.numberInSurah),
								"data-mushaf-ayah": ayah.numberInSurah,
								onClick: () => {
									onSelectAyah(ayah.numberInSurah);
									triggerSelectionHaptic();
								},
								role: "button",
								tabIndex: 0,
								onKeyDown: (e) => {
									if (e.key === "Enter" || e.key === " ") {
										e.preventDefault();
										onSelectAyah(ayah.numberInSurah);
									}
								},
								className: `inline rounded-xl px-1.5 py-0.5 cursor-pointer transition-all duration-300 ${isReciting ? isDarkPaper ? "ilmizo-ayah-span-playing text-amber-100" : "ilmizo-ayah-span-playing text-[#0F3826]" : isSelected ? isDarkPaper ? "bg-amber-400/20 text-amber-100" : "bg-amber-200/55 text-[#0F3826]" : "hover:bg-amber-300/20"}`,
								children: [
									isReciting && words.length > 0 ? words.map((word, wIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_react.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										"data-live-word": wIdx === liveWordIdx ? "true" : void 0,
										className: wIdx === liveWordIdx ? "inline-block rounded-lg px-1 bg-amber-400/45 dark:bg-amber-400/35 text-[#0F3826] dark:text-amber-100 font-bold shadow-2xs transition-colors duration-150" : void 0,
										children: word
									}), " "] }, `${ayah.numberInSurah}-w-${wIdx}`)) : `${displayText} `,
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `inline-block mx-1 text-[0.72em] font-bold tabular-nums ${bookmarked ? "text-emerald-600" : isDarkPaper ? "text-amber-300" : "text-amber-700"}`,
										title: `Ayah ${ayah.numberInSurah}${bookmarked ? " (Bookmarked)" : ""}`,
										children: formatOrnamentalAyahMarker(ayah.numberInSurah)
									}),
									" "
								]
							}, ayah.numberInSurah);
						})
					}),
					selectedAyahObj && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `rounded-2xl p-3 border space-y-2.5 text-xs ${isDarkPaper ? "bg-white/5 border-white/10 text-emerald-100" : "bg-white/80 border-emerald-950/10 text-slate-800"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "font-extrabold tabular-nums",
									children: [
										"Selected: ",
										surahPayload.meta.nameTranslit,
										" ",
										surahPayload.meta.number,
										":",
										selectedAyahObj.numberInSurah
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] opacity-80 line-clamp-2 mt-0.5",
									children: selectedAyahObj.translations.en
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-1.5 shrink-0",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => handlePlayAyahWithRepeat(selectedAyahObj, loopRepeatCount),
										className: "min-h-[40px] px-3 rounded-xl bg-[#14532D] hover:bg-emerald-800 text-white text-xs font-extrabold inline-flex items-center gap-1.5 transition",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-3.5 h-3.5 text-amber-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Recite" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => onToggleBookmarkAyah(selectedAyahObj),
										className: "min-h-[40px] px-3 rounded-xl border border-amber-400/60 bg-amber-50 dark:bg-amber-500/20 text-emerald-950 dark:text-amber-200 text-xs font-extrabold inline-flex items-center gap-1 transition",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bookmark, { className: `w-3.5 h-3.5 ${isAyahBookmarked(selectedAyahObj.numberInSurah) ? "fill-current" : ""}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isAyahBookmarked(selectedAyahObj.numberInSurah) ? "Saved" : "Bookmark" })]
									}),
									onCreateReminderCard && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => onCreateReminderCard(selectedAyahObj),
										className: "min-h-[40px] px-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-emerald-950 text-xs font-extrabold inline-flex items-center gap-1 transition",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Card" })]
									})
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							role: "group",
							"aria-label": "Ayah Repeat Loop Mode",
							className: "flex items-center justify-between gap-2 pt-2 border-t border-current/10 flex-wrap",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-1.5 text-[11px] font-extrabold opacity-85",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Repeat, { className: "w-3.5 h-3.5 text-amber-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Hifz Loop · Swipe page left/right" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex items-center gap-1",
								children: [
									{
										value: 1,
										label: "1x"
									},
									{
										value: 3,
										label: "3x"
									},
									{
										value: 5,
										label: "5x"
									},
									{
										value: "infinite",
										label: "∞"
									}
								].map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-pressed": loopRepeatCount === opt.value,
									onClick: () => handlePlayAyahWithRepeat(selectedAyahObj, opt.value),
									className: `min-h-[34px] min-w-[36px] px-2.5 rounded-lg text-[11px] font-extrabold tabular-nums transition active:scale-95 ${loopRepeatCount === opt.value ? "bg-[#14532D] text-[#FDE68A] shadow-2xs" : isDarkPaper ? "bg-white/10 text-emerald-100 hover:bg-white/15" : "bg-emerald-950/5 text-emerald-950 hover:bg-emerald-950/10"}`,
									children: opt.label
								}, String(opt.value)))
							})]
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						disabled: !canGoPrev,
						onClick: () => handleStepPage(-1),
						className: "min-h-[48px] px-4 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[#14532D] dark:text-emerald-200 disabled:opacity-40 text-xs font-extrabold inline-flex items-center gap-1.5 shadow-2xs active:scale-95 transition",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Previous Page" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => {
							triggerLightHaptic();
							setJumpPageInput(canonicalMushafPage);
							setJumpSheetOpen(true);
						},
						className: "min-h-[42px] px-3 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-xs font-extrabold text-[var(--text-primary)] tabular-nums",
						children: [
							"Page ",
							canonicalMushafPage,
							" / ",
							604
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						disabled: !canGoNext,
						onClick: () => handleStepPage(1),
						className: "min-h-[48px] px-4 rounded-2xl bg-[#14532D] hover:bg-emerald-800 text-white disabled:opacity-40 text-xs font-extrabold inline-flex items-center gap-1.5 shadow-2xs active:scale-95 transition",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Next Page" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4" })]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BottomSheet, {
				open: jumpSheetOpen,
				onClose: () => setJumpSheetOpen(false),
				title: "Jump in 604-Page Mushaf",
				subtitle: "Navigate directly to any Madani Mushaf page (1–604) or Juz (1–30).",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-1.5 p-1 rounded-2xl bg-[var(--bg-subtle)]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setJumpTab("page"),
							className: `min-h-[40px] rounded-xl text-xs font-extrabold transition ${jumpTab === "page" ? "bg-[#14532D] text-amber-300" : "text-[var(--text-secondary)]"}`,
							children: "By Page (1–604)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setJumpTab("juz"),
							className: `min-h-[40px] rounded-xl text-xs font-extrabold transition ${jumpTab === "juz" ? "bg-[#14532D] text-amber-300" : "text-[var(--text-secondary)]"}`,
							children: "By Juz (1–30)"
						})]
					}), jumpTab === "page" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [(() => {
							const previewMeta = getMushafPageMeta(jumpPageInput);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-4 text-center space-y-1.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs font-extrabold text-amber-700 dark:text-amber-300 tabular-nums",
										children: [
											"Page ",
											previewMeta.page,
											" of ",
											604,
											" · Juz ",
											previewMeta.juz
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-arabic-uthmani text-2xl text-[var(--text-primary)]",
										children: previewMeta.primarySurahArabic
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-sm font-extrabold text-[var(--text-primary)]",
										children: [
											"Surah ",
											previewMeta.primarySurahName,
											" (",
											previewMeta.startSurah,
											":",
											previewMeta.startAyah,
											")"
										]
									})
								]
							});
						})(), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "range",
								min: 1,
								max: 604,
								value: jumpPageInput,
								onChange: (e) => setJumpPageInput(Number(e.target.value)),
								className: "w-full accent-[#14532D]"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "number",
									min: 1,
									max: 604,
									value: jumpPageInput,
									onChange: (e) => setJumpPageInput(Math.max(1, Math.min(604, Number(e.target.value) || 1))),
									className: "w-28 rounded-2xl ilmizo-input px-3 py-2.5 text-sm font-extrabold text-center tabular-nums"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => handleGoToMushafPage(jumpPageInput),
									className: "flex-1 min-h-[46px] rounded-2xl bg-[#14532D] text-white text-xs font-extrabold active:scale-95 transition",
									children: ["Open Mushaf Page ", jumpPageInput]
								})]
							})]
						})]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-2 gap-2 max-h-[52vh] overflow-y-auto pr-1",
						children: JUZ_30_BOUNDARIES.map((j) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => handleGoToMushafPage(j.startPage),
							className: "min-h-[58px] p-3 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] hover:border-[#14532D]/50 text-left transition active:scale-95",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-xs font-black text-[#14532D] dark:text-amber-300 tabular-nums",
									children: ["Juz ", j.juz]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[11px] text-[var(--text-muted)] tabular-nums",
									children: ["p. ", j.startPage]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-bold text-[var(--text-primary)] truncate mt-0.5",
								children: j.nameTranslit
							})]
						}, j.juz))
					})]
				})
			})
		]
	});
};
// src/services/salahFocusEngine.ts
/**
* Salah Focus & Deen-First App-Pause Engine (Local-First, Privacy-Safe)
*
* Powers:
*  - Distraction-free Salah Focus Sanctuary sessions (5 / 10 / 15 / 20 min)
*  - Mindful Exit Gate (3x Dhikr friction before leaving Focus early)
*  - "Before I Scroll" 30-second Anti-Doomscroll Dhikr Gate
*  - Streak, total distraction-free minutes & scroll-pause victory tracking
*/
var SALAH_FOCUS_STORAGE_KEY = "ilmizo_salah_focus_v1";
var DISTRACTION_APP_PRESETS = [
	{
		id: "instagram",
		label: "Instagram"
	},
	{
		id: "youtube",
		label: "YouTube"
	},
	{
		id: "reels",
		label: "Reels / Shorts"
	},
	{
		id: "x_social",
		label: "X / Feeds"
	},
	{
		id: "games",
		label: "Mobile Games"
	},
	{
		id: "chat",
		label: "Group Chats"
	}
];
var PRE_SALAH_DHIKR_PROMPTS = [
	{
		id: "istighfar",
		arabic: "أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ",
		translit: "Astaghfirullaha al-‘Adhim",
		meaning: "I seek forgiveness from Allah, the Most Great.",
		source: "Sahih Muslim 591"
	},
	{
		id: "subhanallah",
		arabic: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ",
		translit: "SubhanAllahi wa bi-hamdihi",
		meaning: "Glory and praise be to Allah.",
		source: "Sahih al-Bukhari 6405"
	},
	{
		id: "hawqala",
		arabic: "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",
		translit: "La hawla wa la quwwata illa billah",
		meaning: "There is no power nor strength except through Allah.",
		source: "Sahih al-Bukhari 4205"
	},
	{
		id: "sakina",
		arabic: "أَلَا بِذِكْرِ ٱللَّهِ تَطْمَئِنُّ ٱلْقُلُوبُ",
		translit: "Ala bi-dhikrillahi tatma’innul-qulub",
		meaning: "Unquestionably, by the remembrance of Allah do hearts find peace.",
		source: "Surah Ar-Ra’d 13:28"
	}
];
var DEFAULT_SALAH_FOCUS_STATE = {
	durationMinutes: 10,
	preSalahLeadMinutes: 10,
	pausedAppIds: [
		"instagram",
		"youtube",
		"reels"
	],
	mindfulExitGateEnabled: true,
	autoDndEnabled: true,
	autoLockAtAzanEnabled: false,
	totalFocusMinutes: 0,
	sessionsCompleted: 0,
	scrollPausesSaved: 0,
	completedDates: [],
	lastCompletedIso: null
};
function getFocusIsoDateKey(date = /* @__PURE__ */ new Date()) {
	return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}
function loadSalahFocusState() {
	if (typeof localStorage === "undefined") return { ...DEFAULT_SALAH_FOCUS_STATE };
	try {
		const raw = localStorage.getItem(SALAH_FOCUS_STORAGE_KEY);
		if (!raw) return { ...DEFAULT_SALAH_FOCUS_STATE };
		const parsed = JSON.parse(raw);
		return {
			durationMinutes: parsed.durationMinutes === 5 || parsed.durationMinutes === 10 || parsed.durationMinutes === 15 || parsed.durationMinutes === 20 ? parsed.durationMinutes : 10,
			preSalahLeadMinutes: parsed.preSalahLeadMinutes === 0 || parsed.preSalahLeadMinutes === 5 || parsed.preSalahLeadMinutes === 10 || parsed.preSalahLeadMinutes === 15 ? parsed.preSalahLeadMinutes : 10,
			pausedAppIds: Array.isArray(parsed.pausedAppIds) ? parsed.pausedAppIds.filter((x) => typeof x === "string") : [...DEFAULT_SALAH_FOCUS_STATE.pausedAppIds],
			mindfulExitGateEnabled: typeof parsed.mindfulExitGateEnabled === "boolean" ? parsed.mindfulExitGateEnabled : true,
			autoDndEnabled: typeof parsed.autoDndEnabled === "boolean" ? parsed.autoDndEnabled : true,
			autoLockAtAzanEnabled: typeof parsed.autoLockAtAzanEnabled === "boolean" ? parsed.autoLockAtAzanEnabled : false,
			totalFocusMinutes: typeof parsed.totalFocusMinutes === "number" && parsed.totalFocusMinutes >= 0 ? parsed.totalFocusMinutes : 0,
			sessionsCompleted: typeof parsed.sessionsCompleted === "number" && parsed.sessionsCompleted >= 0 ? parsed.sessionsCompleted : 0,
			scrollPausesSaved: typeof parsed.scrollPausesSaved === "number" && parsed.scrollPausesSaved >= 0 ? parsed.scrollPausesSaved : 0,
			completedDates: Array.isArray(parsed.completedDates) ? parsed.completedDates.filter((x) => typeof x === "string") : [],
			lastCompletedIso: typeof parsed.lastCompletedIso === "string" ? parsed.lastCompletedIso : null
		};
	} catch {
		return { ...DEFAULT_SALAH_FOCUS_STATE };
	}
}
function persistSalahFocusState(state) {
	if (typeof localStorage !== "undefined") try {
		localStorage.setItem(SALAH_FOCUS_STORAGE_KEY, JSON.stringify(state));
	} catch {}
	return state;
}
function saveSalahFocusSettings(patch) {
	return persistSalahFocusState({
		...loadSalahFocusState(),
		...patch
	});
}
function recordSalahFocusSession(minutesCompleted, now = /* @__PURE__ */ new Date()) {
	const prev = loadSalahFocusState();
	const safeMinutes = Math.max(1, Math.round(minutesCompleted));
	const todayKey = getFocusIsoDateKey(now);
	const completedDates = prev.completedDates.includes(todayKey) ? prev.completedDates : [todayKey, ...prev.completedDates].slice(0, 90);
	return persistSalahFocusState({
		...prev,
		totalFocusMinutes: prev.totalFocusMinutes + safeMinutes,
		sessionsCompleted: prev.sessionsCompleted + 1,
		completedDates,
		lastCompletedIso: now.toISOString()
	});
}
function recordScrollPauseVictory(now = /* @__PURE__ */ new Date()) {
	const prev = loadSalahFocusState();
	const todayKey = getFocusIsoDateKey(now);
	const completedDates = prev.completedDates.includes(todayKey) ? prev.completedDates : [todayKey, ...prev.completedDates].slice(0, 90);
	return persistSalahFocusState({
		...prev,
		scrollPausesSaved: prev.scrollPausesSaved + 1,
		completedDates,
		lastCompletedIso: now.toISOString()
	});
}
function computeSalahFocusStreak(completedDates, now = /* @__PURE__ */ new Date()) {
	if (!completedDates.length) return 0;
	const dateSet = new Set(completedDates);
	const cursor = new Date(now.getFullYear(), now.getMonth(), now.getDate());
	let streak = 0;
	if (!dateSet.has(getFocusIsoDateKey(cursor))) {
		cursor.setDate(cursor.getDate() - 1);
		if (!dateSet.has(getFocusIsoDateKey(cursor))) return 0;
	}
	while (dateSet.has(getFocusIsoDateKey(cursor))) {
		streak += 1;
		cursor.setDate(cursor.getDate() - 1);
	}
	return streak;
}
// src/services/nativeSalahBlockerBridge.ts
var IlmizoSalahBlocker = registerPlugin("IlmizoSalahBlocker");
/**
* Maps Ilmizo's user-friendly distraction categories to verified Android package IDs
* intercepted by IlmizoSalahBlockerAccessibilityService during active Salah Focus sessions.
*/
var DISTRACTION_APP_ANDROID_PACKAGES = {
	instagram: ["com.instagram.android", "com.instagram.lite"],
	youtube: [
		"com.google.android.youtube",
		"com.google.android.apps.youtube.kids",
		"com.google.android.apps.youtube.music"
	],
	reels: [
		"com.zhiliaoapp.musically",
		"com.ss.android.ugc.trill",
		"com.snapchat.android",
		"com.facebook.katana",
		"com.facebook.lite",
		"in.mohalla.sharechat",
		"in.mohalla.video"
	],
	x_social: [
		"com.twitter.android",
		"com.reddit.frontpage",
		"com.instagram.barcelona",
		"com.pinterest"
	],
	games: [
		"com.pubg.imobile",
		"com.dts.freefireth",
		"com.dts.freefiremax",
		"com.supercell.clashofclans",
		"com.king.candycrushsaga",
		"com.roblox.client",
		"com.activision.callofduty.shooter",
		"com.ludo.king"
	],
	chat: [
		"com.whatsapp",
		"com.whatsapp.w4b",
		"org.telegram.messenger",
		"com.discord",
		"com.facebook.orca"
	]
};
function resolveAndroidPackagesForAppIds(appIds) {
	const pkgSet = /* @__PURE__ */ new Set();
	for (const id of appIds) {
		const mapped = DISTRACTION_APP_ANDROID_PACKAGES[id];
		if (mapped) for (const pkg of mapped) pkgSet.add(pkg);
		else if (id.includes(".")) pkgSet.add(id.trim());
	}
	return Array.from(pkgSet);
}
function isNativeAndroidBlockerAvailable() {
	try {
		return Capacitor.isNativePlatform() && Capacitor.getPlatform() === "android";
	} catch {
		return false;
	}
}
function createWebFallbackBlockerStatus(armedPackages = [], autoBlockAtAzanEnabled = false) {
	return {
		supported: false,
		platform: "web",
		accessibilityEnabled: false,
		overlayEnabled: false,
		usageStatsEnabled: false,
		dndAccessEnabled: false,
		active: false,
		endsAtMs: 0,
		remainingSeconds: 0,
		nextPrayerName: "Salah",
		blockedPackages: armedPackages,
		blockedInterceptionsCount: 0,
		autoBlockAtAzanEnabled
	};
}
async function getNativeSalahBlockerStatus(armedPackages = []) {
	if (!isNativeAndroidBlockerAvailable()) return createWebFallbackBlockerStatus(armedPackages);
	try {
		return await IlmizoSalahBlocker.getStatus();
	} catch {
		return createWebFallbackBlockerStatus(armedPackages);
	}
}
async function startNativeSalahBlock(options) {
	if (!isNativeAndroidBlockerAvailable()) return createWebFallbackBlockerStatus(options.blockedPackages);
	try {
		return await IlmizoSalahBlocker.startFocusBlock(options);
	} catch {
		return createWebFallbackBlockerStatus(options.blockedPackages);
	}
}
async function stopNativeSalahBlock() {
	if (!isNativeAndroidBlockerAvailable()) return createWebFallbackBlockerStatus([]);
	try {
		return await IlmizoSalahBlocker.stopFocusBlock();
	} catch {
		return createWebFallbackBlockerStatus([]);
	}
}
async function configureNativeAutoAzanBlock(options) {
	if (!isNativeAndroidBlockerAvailable()) return createWebFallbackBlockerStatus(options.blockedPackages, options.enabled);
	try {
		return await IlmizoSalahBlocker.configureAutoAzanBlock(options);
	} catch {
		return createWebFallbackBlockerStatus(options.blockedPackages, options.enabled);
	}
}
async function openNativeAccessibilitySettings() {
	if (!isNativeAndroidBlockerAvailable()) return false;
	try {
		const res = await IlmizoSalahBlocker.openAccessibilitySettings();
		return Boolean(res?.opened);
	} catch {
		return false;
	}
}
async function openNativeOverlaySettings() {
	if (!isNativeAndroidBlockerAvailable()) return false;
	try {
		const res = await IlmizoSalahBlocker.openOverlaySettings();
		return Boolean(res?.opened);
	} catch {
		return false;
	}
}
async function openNativeDndSettings() {
	if (!isNativeAndroidBlockerAvailable()) return false;
	try {
		const res = await IlmizoSalahBlocker.openDndSettings();
		return Boolean(res?.opened);
	} catch {
		return false;
	}
}
// src/components/adult/SalahFocusModeCard.tsx
var DURATION_OPTIONS = [
	5,
	10,
	15,
	20
];
var LEAD_OPTIONS = [
	0,
	5,
	10,
	15
];
function formatMmSs(totalSec) {
	const safe = Math.max(0, totalSec);
	const mins = Math.floor(safe / 60);
	const secs = safe % 60;
	return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}
var SalahFocusModeCard = ({ nextPrayer, countdownLabel, isNextPrayerLogged, onMarkPrayerLogged, onToast }) => {
	const [focusState, setFocusState] = (0, import_react.useState)(() => loadSalahFocusState());
	const [focusModalOpen, setFocusModalOpen] = (0, import_react.useState)(false);
	const [secondsLeft, setSecondsLeft] = (0, import_react.useState)(focusState.durationMinutes * 60);
	const [focusCompleted, setFocusCompleted] = (0, import_react.useState)(false);
	const [checklist, setChecklist] = (0, import_react.useState)({
		dnd: false,
		wudu: false,
		niyyah: false
	});
	const [exitGateOpen, setExitGateOpen] = (0, import_react.useState)(false);
	const [exitDhikrTaps, setExitDhikrTaps] = (0, import_react.useState)(0);
	const [scrollGateOpen, setScrollGateOpen] = (0, import_react.useState)(false);
	const [scrollDhikrTaps, setScrollDhikrTaps] = (0, import_react.useState)(0);
	const [scrollPromptIdx, setScrollPromptIdx] = (0, import_react.useState)(0);
	const armedAndroidPackages = resolveAndroidPackagesForAppIds(focusState.pausedAppIds);
	const [nativeStatus, setNativeStatus] = (0, import_react.useState)(() => createWebFallbackBlockerStatus(armedAndroidPackages, focusState.autoLockAtAzanEnabled));
	const [sharePayload, setSharePayload] = (0, import_react.useState)(null);
	const wakeLockRef = (0, import_react.useRef)(null);
	const sessionStartSecRef = (0, import_react.useRef)(focusState.durationMinutes * 60);
	const focusStreak = computeSalahFocusStreak(focusState.completedDates);
	const activePrompt = PRE_SALAH_DHIKR_PROMPTS[scrollPromptIdx % PRE_SALAH_DHIKR_PROMPTS.length];
	const isNativeShieldReady = nativeStatus.supported && nativeStatus.accessibilityEnabled && nativeStatus.overlayEnabled;
	(0, import_react.useEffect)(() => {
		configureNativeAutoAzanBlock({
			enabled: focusState.autoLockAtAzanEnabled,
			blockedPackages: resolveAndroidPackagesForAppIds(focusState.pausedAppIds),
			durationMinutes: focusState.durationMinutes,
			enableDnd: focusState.autoDndEnabled,
			mindfulExitGateEnabled: focusState.mindfulExitGateEnabled
		}).then((status) => {
			if (status.supported) setNativeStatus(status);
		});
	}, [
		focusState.autoLockAtAzanEnabled,
		focusState.pausedAppIds,
		focusState.durationMinutes,
		focusState.autoDndEnabled,
		focusState.mindfulExitGateEnabled
	]);
	(0, import_react.useEffect)(() => {
		let active = true;
		const refreshStatus = async () => {
			const next = await getNativeSalahBlockerStatus(resolveAndroidPackagesForAppIds(focusState.pausedAppIds));
			if (active) setNativeStatus(next);
		};
		refreshStatus();
		const handleVisibility = () => {
			if (typeof document === "undefined" || document.visibilityState === "visible") refreshStatus();
		};
		if (typeof window !== "undefined") window.addEventListener("focus", handleVisibility);
		if (typeof document !== "undefined") document.addEventListener("visibilitychange", handleVisibility);
		return () => {
			active = false;
			if (typeof window !== "undefined") window.removeEventListener("focus", handleVisibility);
			if (typeof document !== "undefined") document.removeEventListener("visibilitychange", handleVisibility);
		};
	}, [focusState.pausedAppIds]);
	(0, import_react.useEffect)(() => {
		if (!focusModalOpen && !scrollGateOpen) return;
		const prevOverflow = typeof document !== "undefined" ? document.body.style.overflow : "";
		if (typeof document !== "undefined") document.body.style.overflow = "hidden";
		let cancelled = false;
		if (focusModalOpen && typeof navigator !== "undefined" && "wakeLock" in navigator && typeof navigator.wakeLock?.request === "function") navigator.wakeLock.request("screen").then((sentinel) => {
			if (cancelled) sentinel.release?.();
			else wakeLockRef.current = sentinel;
		}).catch(() => {});
		return () => {
			cancelled = true;
			if (typeof document !== "undefined") document.body.style.overflow = prevOverflow;
			if (wakeLockRef.current) {
				wakeLockRef.current.release?.().catch(() => {});
				wakeLockRef.current = null;
			}
		};
	}, [focusModalOpen, scrollGateOpen]);
	(0, import_react.useEffect)(() => {
		if (!focusModalOpen || focusCompleted) return;
		const id = window.setInterval(() => {
			setSecondsLeft((prev) => {
				if (prev <= 1) {
					window.clearInterval(id);
					setFocusCompleted(true);
					const updated = recordSalahFocusSession(focusState.durationMinutes);
					setFocusState(updated);
					stopNativeSalahBlock().then(setNativeStatus);
					triggerSuccessHaptic();
					playGentleCelebrationChime("lesson_complete");
					return 0;
				}
				return prev - 1;
			});
		}, 1e3);
		return () => window.clearInterval(id);
	}, [
		focusModalOpen,
		focusCompleted,
		focusState.durationMinutes
	]);
	const handleTogglePausedApp = (appId) => {
		triggerSelectionHaptic();
		const nextIds = focusState.pausedAppIds.includes(appId) ? focusState.pausedAppIds.filter((id) => id !== appId) : [...focusState.pausedAppIds, appId];
		setFocusState(saveSalahFocusSettings({ pausedAppIds: nextIds }));
	};
	const handleStartFocusSanctuary = () => {
		triggerSelectionHaptic();
		playGentleCelebrationChime("tap");
		const totalSec = focusState.durationMinutes * 60;
		sessionStartSecRef.current = totalSec;
		setSecondsLeft(totalSec);
		setFocusCompleted(false);
		setExitGateOpen(false);
		setExitDhikrTaps(0);
		setChecklist({
			dnd: focusState.autoDndEnabled && nativeStatus.dndAccessEnabled,
			wudu: false,
			niyyah: false
		});
		setFocusModalOpen(true);
		startNativeSalahBlock({
			blockedPackages: resolveAndroidPackagesForAppIds(focusState.pausedAppIds),
			durationSeconds: totalSec,
			nextPrayerName: nextPrayer,
			enableDnd: focusState.autoDndEnabled,
			mindfulExitGateEnabled: focusState.mindfulExitGateEnabled
		}).then((status) => {
			setNativeStatus(status);
			if (status.supported && status.accessibilityEnabled) onToast?.(`Android OS Shield active: ${status.blockedPackages.length} apps paused for ${nextPrayer}.`);
		});
	};
	const handleRequestExitFocus = () => {
		if (focusCompleted || !focusState.mindfulExitGateEnabled) {
			stopNativeSalahBlock().then(setNativeStatus);
			setFocusModalOpen(false);
			setExitGateOpen(false);
			return;
		}
		triggerSelectionHaptic();
		setExitDhikrTaps(0);
		setExitGateOpen(true);
	};
	const handleCompleteFocusEarlyAndLogPrayer = () => {
		const elapsedMin = Math.max(1, Math.round((sessionStartSecRef.current - secondsLeft) / 60));
		const updated = recordSalahFocusSession(elapsedMin);
		setFocusState(updated);
		stopNativeSalahBlock().then(setNativeStatus);
		if (!isNextPrayerLogged) onMarkPrayerLogged(nextPrayer);
		triggerSuccessHaptic();
		playGentleCelebrationChime("star");
		setFocusModalOpen(false);
		setExitGateOpen(false);
		onToast?.(`MashaAllah! ${nextPrayer} Focus completed (+${elapsedMin}m distraction-free).`);
	};
	const handleOpenScrollGate = () => {
		triggerSelectionHaptic();
		setScrollDhikrTaps(0);
		setScrollPromptIdx((idx) => (idx + 1) % PRE_SALAH_DHIKR_PROMPTS.length);
		setScrollGateOpen(true);
	};
	const handleTapScrollGateDhikr = () => {
		const next = Math.min(5, scrollDhikrTaps + 1);
		setScrollDhikrTaps(next);
		if (next >= 5) {
			const updated = recordScrollPauseVictory();
			setFocusState(updated);
			triggerSuccessHaptic();
			playGentleCelebrationChime("star");
			onToast?.("Alhamdulillah! You chose Deen before scrolling.");
		} else triggerLightHaptic();
	};
	const pausedLabels = DISTRACTION_APP_PRESETS.filter((a) => focusState.pausedAppIds.includes(a.id)).map((a) => a.label);
	const ringRadius = 72;
	const ringCircumference = 2 * Math.PI * ringRadius;
	const ringOffset = ringCircumference * (1 - (sessionStartSecRef.current > 0 ? Math.max(0, Math.min(1, 1 - secondsLeft / sessionStartSecRef.current)) : 1));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			"aria-label": "Salah Focus and App-Pause Mode",
			className: "rounded-[24px] bg-[var(--bg-surface)] border border-[#DFB958]/50 dark:border-emerald-700/55 p-4 shadow-[0_6px_22px_rgba(18,52,32,0.08)] dark:shadow-none space-y-3.5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start justify-between gap-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "inline-flex items-center gap-1.5 text-[11px] font-extrabold text-[#14532D] dark:text-[#FDE68A]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { className: "w-3.5 h-3.5 text-amber-500 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Salah Focus · Anti-Doomscroll Shield" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-base font-extrabold text-[var(--text-primary)] leading-tight mt-0.5",
								children: "Salah Focus & App-Pause Mode"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-[var(--text-secondary)] mt-0.5 leading-snug",
								children: [
									"Pause social scrolling around ",
									nextPrayer,
									" (",
									countdownLabel,
									") and step into calm Khushu."
								]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1.5 shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								triggerSelectionHaptic();
								setSharePayload({
									badge: "SALAH FOCUS · DEEN BEFORE SCROLLING",
									title: "My Salah Focus & Anti-Doomscroll Shield",
									arabic: "قَدْ أَفْلَحَ ٱلْمُؤْمِنُونَ ۝ ٱلَّذِينَ هُمْ فِى صَلَاتِهِمْ خَـٰشِعُونَ",
									translit: "Qad aflahal-mu’minun · Alladhina hum fi salatihim khashi’un",
									body: "“Successful indeed are the believers — those who humble themselves in their Salah.”",
									source: "Surah Al-Mu’minun 23:1–2",
									stats: [
										{
											label: "Focus Streak",
											value: `${focusStreak}d`
										},
										{
											label: "Distraction-Free",
											value: `${focusState.totalFocusMinutes}m`
										},
										{
											label: "Scrolls Saved",
											value: `${focusState.scrollPausesSaved}`
										}
									],
									fileNameSlug: "salah-focus-streak"
								});
							},
							"aria-label": "Share Salah Focus Streak Status Card",
							className: "min-h-[36px] px-2.5 rounded-full bg-[#FEF3C7] dark:bg-amber-500/20 border border-[#F59E0B]/55 text-[#92400E] dark:text-[#FDE68A] text-[11px] font-extrabold inline-flex items-center gap-1 active:scale-95 transition",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Share" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "px-2.5 py-1 rounded-full bg-[#EAF5E4] dark:bg-emerald-900/60 border border-[#C3DFB2] dark:border-emerald-700/50 text-[#14532D] dark:text-[#FDE68A] text-[11px] font-extrabold tabular-nums inline-block",
							children: [focusStreak, "d Streak"]
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-3 gap-2 text-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] px-2.5 py-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm font-black text-[#14532D] dark:text-[#FDE68A] tabular-nums",
								children: [focusState.totalFocusMinutes, "m"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] font-bold text-[var(--text-muted)]",
								children: "Focused"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] px-2.5 py-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-black text-[#14532D] dark:text-[#FDE68A] tabular-nums",
								children: focusState.sessionsCompleted
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] font-bold text-[var(--text-muted)]",
								children: "Salah Pauses"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] px-2.5 py-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-black text-[#14532D] dark:text-[#FDE68A] tabular-nums",
								children: focusState.scrollPausesSaved
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] font-bold text-[var(--text-muted)]",
								children: "Scrolls Saved"
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-extrabold text-[var(--text-primary)]",
						children: "Apps to Pause During Salah"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-wrap gap-1.5",
						children: DISTRACTION_APP_PRESETS.map((app) => {
							const selected = focusState.pausedAppIds.includes(app.id);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								"aria-pressed": selected,
								onClick: () => handleTogglePausedApp(app.id),
								className: `min-h-[36px] px-3 rounded-full text-xs font-extrabold border inline-flex items-center gap-1.5 transition active:scale-95 ${selected ? "bg-[#14532D] text-[#FDE68A] border-[#DFB958]/70 shadow-2xs" : "bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)]"}`,
								children: [selected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CirclePause, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: app.label })]
							}, app.id);
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-3 space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-[11px] font-extrabold text-[var(--text-secondary)] inline-flex items-center gap-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-3.5 h-3.5 text-[#14532D] dark:text-[#FDE68A]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Salah Focus Duration" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-4 gap-1.5",
							children: DURATION_OPTIONS.map((min) => {
								const active = focusState.durationMinutes === min;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									"aria-pressed": active,
									onClick: () => {
										triggerSelectionHaptic();
										setFocusState(saveSalahFocusSettings({ durationMinutes: min }));
									},
									className: `min-h-[36px] rounded-xl text-xs font-extrabold tabular-nums border transition ${active ? "bg-[#14532D] text-[#FDE68A] border-[#DFB958]/70" : "bg-[var(--bg-surface)] text-[var(--text-primary)] border-[var(--border-subtle)]"}`,
									children: [min, "m"]
								}, min);
							})
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-3 space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-[11px] font-extrabold text-[var(--text-secondary)] inline-flex items-center gap-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BellOff, { className: "w-3.5 h-3.5 text-[#14532D] dark:text-[#FDE68A]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Pre-Salah Wind-Down" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-4 gap-1.5",
							children: LEAD_OPTIONS.map((lead) => {
								const active = focusState.preSalahLeadMinutes === lead;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-pressed": active,
									onClick: () => {
										triggerSelectionHaptic();
										setFocusState(saveSalahFocusSettings({ preSalahLeadMinutes: lead }));
										onToast?.(lead === 0 ? "Pre-Salah wind-down set to At Azan." : `Pre-Salah pause cue set to ${lead}m before Azan.`);
									},
									className: `min-h-[36px] rounded-xl text-xs font-extrabold tabular-nums border transition ${active ? "bg-[#14532D] text-[#FDE68A] border-[#DFB958]/70" : "bg-[var(--bg-surface)] text-[var(--text-primary)] border-[var(--border-subtle)]"}`,
									children: lead === 0 ? "Azan" : `-${lead}m`
								}, lead);
							})
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-2 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] px-3.5 py-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-extrabold text-[var(--text-primary)]",
							children: "Mindful Exit Gate (3x Dhikr Lock)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-[var(--text-secondary)] leading-snug",
							children: "Requires 3 calm Dhikr taps before leaving Salah Focus early."
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						role: "switch",
						"aria-checked": focusState.mindfulExitGateEnabled,
						onClick: () => {
							triggerSelectionHaptic();
							setFocusState(saveSalahFocusSettings({ mindfulExitGateEnabled: !focusState.mindfulExitGateEnabled }));
						},
						className: `min-h-[36px] px-3 rounded-full text-xs font-extrabold border shrink-0 transition ${focusState.mindfulExitGateEnabled ? "bg-[#EAF5E4] dark:bg-emerald-900/60 border-[#22C55E]/60 text-[#14532D] dark:text-[#FDE68A]" : "bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-muted)]"}`,
						children: focusState.mindfulExitGateEnabled ? "Gate ON" : "Gate OFF"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl bg-[var(--bg-elevated)] border border-[#DFB958]/45 dark:border-emerald-700/60 p-3.5 space-y-2.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "inline-flex items-center gap-1.5 text-xs font-extrabold text-[var(--text-primary)]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smartphone, { className: "w-4 h-4 text-[#14532D] dark:text-[#FDE68A] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Android OS-Level App Blocker" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-[var(--text-secondary)] mt-0.5 leading-snug",
									children: nativeStatus.supported ? isNativeShieldReady ? `OS Shield armed for ${armedAndroidPackages.length} Android app packages during Salah.` : "Enable Android Accessibility Shield & Display Over Apps to lock Instagram/YouTube at OS level." : `${armedAndroidPackages.length} Android app packages armed. Real OS-level app blocking & Auto DND activate automatically in the Ilmizo Android APK.`
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `px-2.5 py-1 rounded-full text-[11px] font-extrabold shrink-0 border ${isNativeShieldReady ? "bg-[#EAF5E4] dark:bg-emerald-900/60 border-[#22C55E]/60 text-[#14532D] dark:text-[#FDE68A]" : nativeStatus.supported ? "bg-amber-50 dark:bg-amber-950/50 border-amber-400/60 text-amber-800 dark:text-amber-200" : "bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[#14532D] dark:text-[#FDE68A]"}`,
								children: isNativeShieldReady ? "OS Shield Ready" : nativeStatus.supported ? "Setup Needed" : "Android APK Built-In"
							})]
						}),
						nativeStatus.supported && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-1.5",
							children: [
								{
									key: "accessibility",
									title: "Accessibility Shield (Required)",
									subtitle: "Detects when a paused app opens during Salah",
									granted: nativeStatus.accessibilityEnabled,
									onEnable: async () => {
										await openNativeAccessibilitySettings();
										onToast?.("Turn ON \"Ilmizo Salah Focus Shield\" in Android Accessibility Settings.");
									}
								},
								{
									key: "overlay",
									title: "Display Over Apps (Required)",
									subtitle: "Shows the calm Salah lock screen over blocked apps",
									granted: nativeStatus.overlayEnabled,
									onEnable: async () => {
										await openNativeOverlaySettings();
										onToast?.("Allow \"Display over other apps\" for Ilmizo.");
									}
								},
								{
									key: "dnd",
									title: "Auto Do Not Disturb (Optional)",
									subtitle: "Silences notifications automatically during Salah Focus",
									granted: nativeStatus.dndAccessEnabled,
									onEnable: async () => {
										await openNativeDndSettings();
										onToast?.("Allow Do Not Disturb access for automatic Salah muting.");
									}
								}
							].map((perm) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] px-3 py-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-extrabold text-[var(--text-primary)] leading-tight",
										children: perm.title
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-[var(--text-secondary)] leading-snug",
										children: perm.subtitle
									})]
								}), perm.granted ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#EAF5E4] dark:bg-emerald-900/60 text-[#14532D] dark:text-[#FDE68A] text-[11px] font-extrabold shrink-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Active" })]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => void perm.onEnable(),
									className: "min-h-[38px] px-3 rounded-xl bg-[#14532D] text-[#FDE68A] text-xs font-extrabold inline-flex items-center gap-1 shrink-0 active:scale-95 transition",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Enable" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "w-3.5 h-3.5" })]
								})]
							}, perm.key))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2 rounded-xl bg-[var(--bg-surface)] border border-[#DFB958]/45 px-3 py-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-extrabold text-[var(--text-primary)]",
									children: "Auto-Pause Apps at Every Azan"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] text-[var(--text-secondary)] leading-snug",
									children: [
										"Automatically locks selected apps for ",
										focusState.durationMinutes,
										"m whenever Fajr–Isha Azan rings."
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								role: "switch",
								"aria-checked": focusState.autoLockAtAzanEnabled,
								onClick: () => {
									triggerSelectionHaptic();
									const nextVal = !focusState.autoLockAtAzanEnabled;
									setFocusState(saveSalahFocusSettings({ autoLockAtAzanEnabled: nextVal }));
									onToast?.(nextVal ? `Auto-Lock at Every Azan ON (${focusState.durationMinutes}m at each prayer).` : "Auto-Lock at Azan paused — you can still start Salah Focus anytime.");
								},
								className: `min-h-[38px] px-3 rounded-full text-xs font-extrabold border shrink-0 transition ${focusState.autoLockAtAzanEnabled ? "bg-[#14532D] border-[#DFB958]/70 text-[#FDE68A]" : "bg-[var(--bg-elevated)] border-[var(--border-subtle)] text-[var(--text-muted)]"}`,
								children: focusState.autoLockAtAzanEnabled ? "Auto ON" : "Auto OFF"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2 pt-0.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-extrabold text-[var(--text-primary)]",
									children: "Auto Do Not Disturb During Focus"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-[var(--text-muted)] leading-snug",
									children: "Privacy-first: Only checks foreground app ID while active — never reads messages or screen text."
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								role: "switch",
								"aria-checked": focusState.autoDndEnabled,
								onClick: () => {
									triggerSelectionHaptic();
									setFocusState(saveSalahFocusSettings({ autoDndEnabled: !focusState.autoDndEnabled }));
								},
								className: `min-h-[36px] px-3 rounded-full text-xs font-extrabold border shrink-0 transition ${focusState.autoDndEnabled ? "bg-[#EAF5E4] dark:bg-emerald-900/60 border-[#22C55E]/60 text-[#14532D] dark:text-[#FDE68A]" : "bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-muted)]"}`,
								children: focusState.autoDndEnabled ? "DND ON" : "DND OFF"
							})]
						}),
						nativeStatus.blockedInterceptionsCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl bg-[#EAF5E4] dark:bg-emerald-900/50 border border-[#C3DFB2] dark:border-emerald-700/50 px-3 py-2 text-xs font-extrabold text-[#14532D] dark:text-[#FDE68A] inline-flex items-center gap-1.5 w-full",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								"OS Shield intercepted ",
								nativeStatus.blockedInterceptionsCount,
								" distraction app open",
								nativeStatus.blockedInterceptionsCount === 1 ? "" : "s",
								"!"
							] })]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: handleStartFocusSanctuary,
						className: "min-h-[48px] px-4 rounded-2xl bg-gradient-to-r from-[#0F3F24] via-[#14532D] to-[#1A6338] text-white border border-[#DFB958]/60 text-xs font-extrabold inline-flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "w-4 h-4 text-[#FDE68A]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"Start ",
							focusState.durationMinutes,
							"m Salah Focus"
						] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: handleOpenScrollGate,
						className: "min-h-[48px] px-4 rounded-2xl bg-gradient-to-b from-[#FDE073] via-[#F5B935] to-[#E5A31E] text-[#112A1E] text-xs font-extrabold inline-flex items-center justify-center gap-2 shadow-xs active:scale-[0.98] transition",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Before I Scroll (30s Gate)" })]
					})]
				})
			]
		}),
		focusModalOpen && typeof document !== "undefined" && (0, import_react_dom.createPortal)(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			role: "dialog",
			"aria-modal": "true",
			"aria-label": "Salah Focus Sanctuary Active",
			className: "fixed inset-0 z-[98] w-screen h-dvh max-h-dvh bg-gradient-to-b from-[#061D11] via-[#0C331E] to-[#061A10] text-white flex flex-col overflow-y-auto px-5 py-6 pt-[calc(1.25rem+env(safe-area-inset-top))] pb-[calc(1.75rem+env(safe-area-inset-bottom))]",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-w-md w-full mx-auto flex-1 flex flex-col justify-between gap-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 border border-[#DFB958]/40 text-xs font-extrabold text-[#FDE68A]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [nextPrayer, " Focus Active"] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: handleRequestExitFocus,
							className: "min-h-[44px] px-3.5 rounded-full bg-white/10 border border-white/20 text-xs font-extrabold text-white inline-flex items-center gap-1.5 active:scale-95 transition",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: focusCompleted ? "Close" : "Leave Early" })]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col items-center text-center space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative w-44 h-44 flex items-center justify-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
									className: "w-44 h-44 -rotate-90",
									viewBox: "0 0 160 160",
									"aria-hidden": "true",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
										cx: "80",
										cy: "80",
										r: ringRadius,
										fill: "none",
										stroke: "rgba(255,255,255,0.14)",
										strokeWidth: "8"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
										cx: "80",
										cy: "80",
										r: ringRadius,
										fill: "none",
										stroke: focusCompleted ? "#4ADE80" : "#F5B935",
										strokeWidth: "8",
										strokeLinecap: "round",
										strokeDasharray: ringCircumference,
										strokeDashoffset: ringOffset,
										className: "transition-all duration-700"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "absolute inset-0 flex flex-col items-center justify-center",
									children: focusCompleted ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-9 h-9 text-emerald-300 mb-1" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-sm font-extrabold text-[#FDE68A]",
										children: "MashaAllah!"
									})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-4xl font-black tracking-tight tabular-nums text-white",
										children: formatMmSs(secondsLeft)
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-bold text-emerald-200/90 mt-0.5",
										children: "Leave Dunya Behind"
									})] })
								})]
							}),
							pausedLabels.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap items-center justify-center gap-1.5",
								children: pausedLabels.map((lbl) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "px-2.5 py-1 rounded-full bg-white/8 border border-white/15 text-[11px] font-bold text-emerald-100/90",
									children: ["Paused: ", lbl]
								}, lbl))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-3xl bg-white/8 border border-[#DFB958]/35 p-4 w-full space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									dir: "rtl",
									className: "font-arabic text-2xl font-bold text-white leading-loose",
									children: "قَدْ أَفْلَحَ ٱلْمُؤْمِنُونَ ۝ ٱلَّذِينَ هُمْ فِى صَلَاتِهِمْ خَـٰشِعُونَ"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-emerald-100/90 leading-snug",
									children: "“Successful indeed are the believers — those who humble themselves in their Salah.” (Surah Al-Mu’minun 23:1–2)"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-full space-y-2 text-left",
								children: [
									{
										key: "dnd",
										label: "Phone on Silent / Do Not Disturb"
									},
									{
										key: "wudu",
										label: "Fresh, calm Wudu complete"
									},
									{
										key: "niyyah",
										label: "Standing before Allah with full presence"
									}
								].map((item) => {
									const checked = checklist[item.key];
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											triggerLightHaptic();
											setChecklist((prev) => ({
												...prev,
												[item.key]: !prev[item.key]
											}));
										},
										className: `w-full min-h-[44px] px-3.5 py-2 rounded-2xl border flex items-center gap-2.5 text-xs font-bold transition ${checked ? "bg-emerald-500/20 border-emerald-400/60 text-emerald-100" : "bg-white/6 border-white/15 text-white/90"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: `w-4 h-4 shrink-0 ${checked ? "text-emerald-300" : "text-white/40"}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.label })]
									}, item.key);
								})
							})
						]
					}),
					exitGateOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						role: "alertdialog",
						"aria-label": "Mindful Exit Gate",
						className: "rounded-3xl bg-[#0D3822] border border-[#F5B935]/70 p-4 space-y-3 shadow-xl text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-extrabold text-[#FDE68A]",
								children: "Mindful Exit Gate · Pause Before Scrolling"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								dir: "rtl",
								className: "font-arabic text-2xl font-bold text-white",
								children: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-emerald-100/90",
								children: [
									"Tap Dhikr 3 times (",
									exitDhikrTaps,
									"/3) if you truly need to leave early."
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										triggerSelectionHaptic();
										setExitGateOpen(false);
									},
									className: "flex-1 min-h-[46px] rounded-2xl bg-white/12 text-white text-xs font-extrabold",
									children: "Stay in Focus"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										const next = exitDhikrTaps + 1;
										setExitDhikrTaps(next);
										triggerLightHaptic();
										if (next >= 3) {
											stopNativeSalahBlock().then(setNativeStatus);
											setExitGateOpen(false);
											setFocusModalOpen(false);
										}
									},
									className: "flex-1 min-h-[46px] rounded-2xl bg-[#F5B935] text-[#112A1E] text-xs font-extrabold tabular-nums",
									children: exitDhikrTaps >= 2 ? "Unlock (3/3)" : `Recite Dhikr (${exitDhikrTaps}/3)`
								})]
							})
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: handleCompleteFocusEarlyAndLogPrayer,
						className: "w-full min-h-[52px] rounded-2xl bg-gradient-to-b from-[#FDE073] via-[#F5B935] to-[#E5A31E] text-[#112A1E] text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-lg active:scale-[0.98] transition",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-5 h-5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isNextPrayerLogged ? `Complete ${nextPrayer} Focus Session` : `Finished Salah · Log ${nextPrayer} ✓` })]
					})
				]
			})
		}), document.body),
		scrollGateOpen && typeof document !== "undefined" && (0, import_react_dom.createPortal)(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			role: "dialog",
			"aria-modal": "true",
			"aria-label": "Before I Scroll 30-Second Dhikr Gate",
			className: "fixed inset-0 z-[98] w-screen h-dvh max-h-dvh bg-black/75 backdrop-blur-xs flex items-center justify-center p-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "w-full max-w-md rounded-[28px] bg-gradient-to-b from-[#0E3F24] via-[#14532D] to-[#0A2C1A] text-white border border-[#DFB958]/60 p-5 shadow-2xl space-y-4 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-xs font-extrabold text-[#FDE68A] inline-flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Deen-First Scroll Pause" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setScrollGateOpen(false),
							"aria-label": "Close Before I Scroll Gate",
							className: "w-10 h-10 rounded-full bg-white/12 flex items-center justify-center text-white",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-lg font-extrabold leading-snug",
							children: "Before Opening Social Media, Remember Allah"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-emerald-100/90",
							children: "Tap 5 calm times below to break the doomscroll impulse with Barakah."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl bg-white/10 border border-white/15 p-4 space-y-1.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								dir: "rtl",
								className: "font-arabic text-2xl font-bold text-white leading-loose",
								children: activePrompt.arabic
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-bold text-[#FDE68A]",
								children: activePrompt.translit
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-emerald-50/90",
								children: activePrompt.meaning
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-emerald-200/80",
								children: activePrompt.source
							})
						]
					}),
					scrollDhikrTaps < 5 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: handleTapScrollGateDhikr,
						className: "w-full min-h-[54px] rounded-2xl bg-gradient-to-b from-[#FDE073] via-[#F5B935] to-[#E5A31E] text-[#112A1E] text-sm font-black shadow-md active:scale-95 transition tabular-nums",
						children: [
							"Tap Dhikr (",
							scrollDhikrTaps,
							" / 5)"
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl bg-emerald-500/20 border border-emerald-400/50 px-3.5 py-2.5 text-xs font-extrabold text-emerald-100 inline-flex items-center justify-center gap-1.5 w-full",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 text-emerald-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Barakah Logged! Heart Anchored Before Scrolling" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setScrollGateOpen(false),
							className: "w-full min-h-[48px] rounded-2xl bg-white/15 border border-white/25 text-white text-xs font-extrabold",
							children: "Done · Close Gate"
						})]
					})
				]
			})
		}), document.body),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusCardShareModal, {
			payload: sharePayload,
			onClose: () => setSharePayload(null),
			onToast
		})
	] });
};
// src/components/adult/HeartRescueCard.tsx
var HeartRescueCard = ({ language, reciterName = "Mishary Rashid Alafasy", onOpenSurahAyah, onToast }) => {
	const [selectedMoodId, setSelectedMoodId] = (0, import_react.useState)(null);
	const [dhikrCount, setDhikrCount] = (0, import_react.useState)(0);
	const [sharePayload, setSharePayload] = (0, import_react.useState)(null);
	const activeMood = selectedMoodId ? HEART_RESCUE_MOODS.find((m) => m.id === selectedMoodId) || null : null;
	const resolveLang = (obj) => language === "ur" ? obj.ur : language === "hi" ? obj.hi : obj.en;
	const handleSelectMood = (mood) => {
		triggerSelectionHaptic();
		if (selectedMoodId === mood.id) {
			setSelectedMoodId(null);
			return;
		}
		setSelectedMoodId(mood.id);
		setDhikrCount(0);
	};
	const handlePlayComfortAyah = (mood) => {
		triggerLightHaptic();
		audioManager.playAyahRange({
			surahNumber: mood.ayah.surahNumber,
			startAyah: mood.ayah.ayahNumber,
			endAyah: mood.ayah.ayahNumber,
			repeatOption: 1,
			reciterName,
			isOnline: typeof navigator === "undefined" ? true : navigator.onLine
		});
		onToast?.(`Playing ${mood.ayah.refLabel} (${reciterName})`);
	};
	const handlePlayMoodDua = (mood) => {
		triggerLightHaptic();
		playHeartRescueHumanDuaAudio({
			mood,
			rate: .92,
			onStatus: onToast
		});
	};
	const handleTapDhikr = (mood) => {
		const next = Math.min(mood.dhikr.targetCount, dhikrCount + 1);
		setDhikrCount(next);
		if (next >= mood.dhikr.targetCount) {
			triggerSuccessHaptic();
			playGentleCelebrationChime("star");
			onToast?.("Alhamdulillah! May Allah fill your heart with sakina (peace).");
		} else triggerLightHaptic();
	};
	const ringRadius = 20;
	const ringCircumference = 2 * Math.PI * ringRadius;
	const target = activeMood?.dhikr.targetCount || 11;
	const ringOffset = ringCircumference * (1 - Math.min(target, dhikrCount) / target);
	const isDhikrComplete = activeMood ? dhikrCount >= activeMood.dhikr.targetCount : false;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		"aria-label": "Heart Rescue Mood to Quran and Dua",
		className: "rounded-[24px] bg-[var(--bg-surface)] border border-[#E5DAC2] dark:border-[var(--border-subtle)] p-4 shadow-[0_6px_22px_rgba(18,52,32,0.07)] dark:shadow-none space-y-3.5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "inline-flex items-center gap-1.5 text-[11px] font-extrabold text-[#14532D] dark:text-[#FDE68A]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "w-3.5 h-3.5 text-rose-500 fill-rose-500/20 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Heart Rescue · Instant Spiritual Calm" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-base font-extrabold text-[var(--text-primary)] leading-tight mt-0.5",
							children: "How Is Your Heart Today?"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-[var(--text-secondary)] mt-0.5 leading-snug",
							children: "Tap your feeling for 1 comforting Ayah, 1 authentic Dua & a calming Dhikr counter."
						})
					]
				}), activeMood && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => {
						triggerLightHaptic();
						setSelectedMoodId(null);
					},
					className: "min-h-[36px] px-2.5 rounded-full bg-[var(--bg-subtle)] text-[var(--text-secondary)] text-xs font-extrabold shrink-0",
					children: "Hide"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-2 sm:grid-cols-3 gap-2",
				children: HEART_RESCUE_MOODS.map((mood) => {
					const isSelected = selectedMoodId === mood.id;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						"aria-pressed": isSelected,
						onClick: () => handleSelectMood(mood),
						className: `min-h-[54px] rounded-2xl px-3 py-2.5 text-left border transition active:scale-[0.98] ${isSelected ? "bg-[#14532D] border-[#F5B921] text-white shadow-sm" : "bg-[var(--bg-elevated)] border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-emerald-500/40"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: `text-xs font-extrabold leading-tight ${isSelected ? "text-[#FDE68A]" : "text-[var(--text-primary)]"}`,
							children: mood.label
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: `text-[11px] mt-0.5 leading-snug ${isSelected ? "text-emerald-100/90" : "text-[var(--text-secondary)]"}`,
							children: mood.shortPrompt
						})]
					}, mood.id);
				})
			}),
			activeMood && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-3xl bg-gradient-to-b from-[#0E3F24] via-[#14532D] to-[#0B2E1B] text-white border border-[#DFB958]/50 p-4 space-y-3.5 shadow-md",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl bg-white/8 border border-white/12 p-3.5 space-y-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2 flex-wrap",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[11px] font-extrabold text-[#FDE68A] inline-flex items-center gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Quran Comfort · ", activeMood.ayah.refLabel] })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => handlePlayComfortAyah(activeMood),
											className: "min-h-[36px] px-3 rounded-full bg-[#F5B935] text-[#112A1E] text-[11px] font-extrabold inline-flex items-center gap-1 active:scale-95 transition",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Play Qari" })]
										}),
										onOpenSurahAyah && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => onOpenSurahAyah(activeMood.ayah.surahNumber, activeMood.ayah.ayahNumber),
											className: "min-h-[36px] px-3 rounded-full bg-white/12 text-white text-[11px] font-extrabold inline-flex items-center gap-1 active:scale-95 transition",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Read" })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => {
												triggerSelectionHaptic();
												setSharePayload({
													badge: `HEART RESCUE · ${activeMood.label.toUpperCase()}`,
													title: `Quran Comfort for ${activeMood.label}`,
													arabic: activeMood.ayah.arabic,
													translit: activeMood.ayah.translit,
													body: resolveLang(activeMood.ayah),
													source: `${activeMood.ayah.refLabel} · ${activeMood.dua.source}`,
													fileNameSlug: `heart-rescue-${activeMood.id}`
												});
											},
											"aria-label": "Share Heart Rescue Ayah as Status Card",
											className: "min-h-[36px] px-3 rounded-full bg-white/15 border border-[#FDE68A]/45 text-[#FDE68A] text-[11px] font-extrabold inline-flex items-center gap-1 active:scale-95 transition",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Status Card" })]
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								dir: "rtl",
								className: "font-arabic text-2xl font-bold text-white leading-[1.95] text-right",
								children: activeMood.ayah.arabic
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-semibold text-emerald-100/90 italic",
								children: activeMood.ayah.translit
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-medium text-white/95 leading-relaxed",
								children: resolveLang(activeMood.ayah)
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl bg-white/8 border border-white/12 p-3.5 space-y-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2 flex-wrap",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] font-extrabold text-[#FDE68A]",
									children: activeMood.dua.title
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => handlePlayMoodDua(activeMood),
									className: "min-h-[36px] px-3 rounded-full bg-white/14 hover:bg-white/20 text-[#FDE68A] text-[11px] font-extrabold inline-flex items-center gap-1 active:scale-95 transition",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Listen Dua" })]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								dir: "rtl",
								className: "font-arabic text-2xl font-bold text-white leading-[1.9] text-right",
								children: activeMood.dua.arabic
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-semibold text-emerald-100/90 italic",
								children: activeMood.dua.translit
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-white/95 leading-relaxed",
								children: resolveLang(activeMood.dua)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-emerald-200/80 font-bold",
								children: activeMood.dua.source
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl bg-black/25 border border-[#DFB958]/40 p-3.5 flex items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 flex-1 space-y-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] font-extrabold text-[#FDE68A]",
									children: ["Calming Dhikr · ", activeMood.dhikr.breathCue]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									dir: "rtl",
									className: "font-arabic text-xl font-bold text-white leading-snug text-right",
									children: activeMood.dhikr.arabic
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-bold text-emerald-100",
									children: activeMood.dhikr.translit
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-emerald-200/85",
									children: activeMood.dhikr.meaning
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col items-center gap-1.5 shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => handleTapDhikr(activeMood),
								"aria-label": `Tap calming dhikr counter, ${dhikrCount} of ${activeMood.dhikr.targetCount}`,
								className: "relative w-14 h-14 rounded-full bg-white/10 border border-[#FDE68A]/50 flex items-center justify-center active:scale-90 transition",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
									className: "w-14 h-14 -rotate-90",
									viewBox: "0 0 48 48",
									"aria-hidden": "true",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
										cx: "24",
										cy: "24",
										r: ringRadius,
										fill: "none",
										stroke: "rgba(255,255,255,0.2)",
										strokeWidth: "4"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
										cx: "24",
										cy: "24",
										r: ringRadius,
										fill: "none",
										stroke: isDhikrComplete ? "#4ADE80" : "#FDE047",
										strokeWidth: "4",
										strokeLinecap: "round",
										strokeDasharray: ringCircumference,
										strokeDashoffset: ringOffset,
										className: "transition-all duration-200"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "absolute text-xs font-black text-[#FDE68A] tabular-nums",
									children: isDhikrComplete ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-5 h-5 text-emerald-300" }) : `${dhikrCount}/${target}`
								})]
							}), dhikrCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									triggerLightHaptic();
									setDhikrCount(0);
								},
								"aria-label": "Reset calming dhikr counter",
								className: "text-[11px] font-bold text-emerald-200/85 inline-flex items-center gap-1 min-h-[28px] px-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Reset" })]
							})]
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusCardShareModal, {
				payload: sharePayload,
				onClose: () => setSharePayload(null),
				onToast
			})
		]
	});
};
// src/components/adult/NamazSurahMasteryCard.tsx
var NamazSurahMasteryCard = ({ onPracticeWithAiCoach, onToast }) => {
	const [masteryMap, setMasteryMap] = (0, import_react.useState)(() => loadNamazSurahMastery());
	(0, import_react.useEffect)(() => {
		const syncMastery = () => setMasteryMap(loadNamazSurahMastery());
		if (typeof window === "undefined") return;
		window.addEventListener("ilmizo:namaz-mastery-updated", syncMastery);
		return () => window.removeEventListener("ilmizo:namaz-mastery-updated", syncMastery);
	}, []);
	const masteredCount = NAMAZ_TOP_10_SURAHS.filter((s) => (masteryMap[s.surahNumber]?.bestScorePct ?? 0) >= 85).length;
	const dueRevisions = getDueNamazRevisionSurahs(masteryMap);
	const progressPct = Math.round(masteredCount / NAMAZ_TOP_10_SURAHS.length * 100);
	const handleQuickCleanSelfCheck = (surahNumber, nameTranslit) => {
		const next = markNamazSurahPracticed(surahNumber, 95);
		setMasteryMap(next);
		triggerSuccessHaptic();
		onToast?.(`MashaAllah! ${nameTranslit} logged as clean · Next spaced review in 7 days.`);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		"aria-label": "Namaz Top-10 Surahs Mastery and Spaced Revision Queue",
		className: "rounded-3xl bg-[var(--bg-surface)] border border-[#DFB958]/45 dark:border-emerald-700/50 p-4 shadow-xs space-y-3.5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start justify-between gap-2.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "inline-flex items-center gap-1.5 text-[11px] font-extrabold text-[#14532D] dark:text-[#FDE68A]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5 text-amber-500 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Free AI Ustad · 1d / 3d / 7d Spaced Revision" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-sm sm:text-base font-extrabold text-[var(--text-primary)] leading-tight mt-0.5",
							children: "Clean Your Daily Salah Surahs"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-[var(--text-secondary)] mt-0.5 leading-snug",
							children: "Perfect your Tajweed on Al-Fatiha & the last 10 Surahs with our Free AI Voice Coach."
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "px-2.5 py-1 rounded-full bg-[#14532D] text-[#FDE68A] text-[11px] font-extrabold tabular-nums shrink-0",
					children: [
						masteredCount,
						"/",
						NAMAZ_TOP_10_SURAHS.length,
						" Clean"
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "h-2 w-full rounded-full bg-[var(--bg-subtle)] overflow-hidden",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-full rounded-full bg-gradient-to-r from-[#16A34A] via-[#22C55E] to-[#F59E0B] transition-all duration-300",
					style: { width: `${Math.max(6, progressPct)}%` }
				})
			}),
			dueRevisions.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300/80 dark:border-amber-700/50 p-3 flex items-center justify-between gap-2.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "w-4 h-4 text-amber-700 dark:text-amber-300 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs font-extrabold text-amber-950 dark:text-amber-200",
							children: [
								dueRevisions.length,
								" Salah Surah",
								dueRevisions.length === 1 ? "" : "s",
								" Due for Revision"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-amber-900/85 dark:text-amber-200/85 truncate",
							children: dueRevisions.map((d) => d.nameTranslit).join(" · ")
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => {
						triggerSelectionHaptic();
						onPracticeWithAiCoach(dueRevisions[0].surahNumber);
					},
					className: "min-h-[38px] px-3 rounded-full bg-[#14532D] text-[#FDE68A] text-[11px] font-extrabold shrink-0 active:scale-95 transition",
					children: "Revise Now"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-1 sm:grid-cols-2 gap-2",
				children: NAMAZ_TOP_10_SURAHS.map((surah) => {
					const rec = masteryMap[surah.surahNumber];
					const isClean = (rec?.bestScorePct ?? 0) >= 85;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `rounded-2xl p-3 border flex items-center justify-between gap-2 ${isClean ? "bg-[#EAF5E4]/70 dark:bg-emerald-950/45 border-[#A8D69B] dark:border-emerald-700/55" : "bg-[var(--bg-elevated)] border-[var(--border-subtle)]"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-xs font-extrabold text-[var(--text-primary)] truncate",
									children: [
										surah.surahNumber,
										". ",
										surah.nameTranslit
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-arabic text-sm font-bold text-[#14532D] dark:text-[#FDE68A] shrink-0",
									children: surah.nameArabic
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-[var(--text-secondary)] mt-0.5 tabular-nums",
								children: rec ? `Best ${rec.bestScorePct}% · Next review in ${rec.intervalDays}d` : `${surah.ayahCount} Ayahs · ${surah.roleTip}`
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1 shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									triggerSelectionHaptic();
									onPracticeWithAiCoach(surah.surahNumber);
								},
								"aria-label": `Practice ${surah.nameTranslit} with Free AI Voice Coach`,
								className: "min-h-[40px] px-2.5 rounded-xl bg-[#14532D] text-white text-[11px] font-extrabold inline-flex items-center gap-1 active:scale-95 transition",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "w-3.5 h-3.5 text-[#FDE68A]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "AI Check" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => handleQuickCleanSelfCheck(surah.surahNumber, surah.nameTranslit),
								"aria-label": `Mark ${surah.nameTranslit} clean`,
								title: "Mark Clean (7d Review)",
								className: `min-h-[40px] min-w-[40px] rounded-xl border flex items-center justify-center active:scale-95 transition ${isClean ? "bg-[#22C55E] border-emerald-500 text-emerald-950" : "bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-muted)]"}`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4" })
							})]
						})]
					}, surah.surahNumber);
				})
			})
		]
	});
};
// src/components/adult/KhatamPlannerModal.tsx
var PRESETS = [
	{
		days: 30,
		label: "30 Days",
		desc: "1 Juz / day (~20 pages)"
	},
	{
		days: 60,
		label: "60 Days",
		desc: "½ Juz / day (~10 pages)"
	},
	{
		days: 90,
		label: "90 Days",
		desc: "Steady (~7 pages / day)"
	},
	{
		days: 180,
		label: "180 Days",
		desc: "Gentle (~4 pages / day)"
	}
];
var KhatamPlannerCard = ({ onOpenTodayInMushaf, onToast }) => {
	const { state, target, setGoalDays, completeTodayPortion, resetPlan } = useKhatamPlanner();
	const [sheetOpen, setSheetOpen] = (0, import_react.useState)(false);
	const [customDays, setCustomDays] = (0, import_react.useState)(state.targetDays);
	const handleMarkDone = () => {
		triggerSuccessHaptic();
		completeTodayPortion();
		onToast?.(`MashaAllah! Logged Pages ${target.startPage}–${target.endPage} (${target.pagesTargetToday} pages) toward your Khatam.`);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "rounded-[24px] bg-gradient-to-br from-[#FFFFFF] via-[#FFFDF7] to-[#FAF2DF] dark:from-[#0E281D] dark:via-[#0C2219] dark:to-[#112F22] border border-[#E6DAC0] dark:border-amber-400/25 p-3 shadow-[0_6px_20px_rgba(20,55,35,0.07)] dark:shadow-none",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-stretch gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "w-[104px] sm:w-[126px] rounded-[18px] overflow-hidden shrink-0 relative bg-[#0B2D1E] border border-[#DFB958]/45 shadow-xs",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: "/assets/illustrations/tile_kids_quran.webp",
					alt: "Holy Quran on carved wooden Rehal",
					loading: "eager",
					decoding: "async",
					referrerPolicy: "no-referrer",
					className: "w-full h-full object-cover object-center scale-105"
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex-1 min-w-0 flex flex-col justify-between gap-2 py-0.5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1.5 text-[11px] font-bold text-[#14532D] dark:text-amber-300",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, {
								className: "w-3.5 h-3.5 shrink-0",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "truncate",
								children: [
									"Khatam Planner · ",
									state.targetDays,
									"-Day Goal"
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-1.5 mt-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-[17px] sm:text-lg font-extrabold text-[#0F291E] dark:text-white leading-tight truncate",
								children: target.isComplete ? "Khatam Complete" : `Pages ${target.startPage} – ${target.endPage}`
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									triggerLightHaptic();
									setCustomDays(state.targetDays);
									setSheetOpen(true);
								},
								"aria-label": "View Khatam Plan",
								className: "min-h-[34px] px-2.5 rounded-full bg-[#E5F1DA] dark:bg-emerald-900/50 border border-[#C6DFB0] dark:border-emerald-700/60 text-[11px] font-extrabold text-[#14532D] dark:text-emerald-200 inline-flex items-center gap-1 shrink-0 hover:brightness-95 active:scale-95 transition whitespace-nowrap",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "View Plan" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "w-3 h-3 shrink-0" })]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs font-bold text-[var(--text-secondary)] mt-0.5 tabular-nums",
							children: [
								state.completedPages.length,
								" / ",
								604,
								" pages · ",
								target.progressPct,
								"%"
							]
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-2 rounded-full bg-[#ECE3CE] dark:bg-emerald-950/90 overflow-hidden",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-full rounded-full bg-gradient-to-r from-[#14532D] via-[#22C55E] to-[#EAB308] transition-all duration-500",
							style: { width: `${Math.max(state.completedPages.length > 0 ? 4 : 0, target.progressPct)}%` }
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => {
							triggerSelectionHaptic();
							onOpenTodayInMushaf(target.startMeta.startSurah, target.startMeta.startAyah, target.startPage);
						},
						className: "w-full min-h-[42px] px-4 rounded-full bg-gradient-to-b from-[#176A39] to-[#0D3F23] hover:brightness-110 text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 shadow-[0_4px_12px_rgba(13,63,35,0.25)] active:scale-95 transition whitespace-nowrap",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-3.5 h-3.5 fill-current text-[#FEF3C7] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Continue Reading" })]
					})
				]
			})]
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BottomSheet, {
		open: sheetOpen,
		onClose: () => setSheetOpen(false),
		title: "Khatam-ul-Qur'an Goal Planner",
		subtitle: "Set a realistic pace — Ilmizo auto-adjusts guilt-free if you ever miss a day.",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-4",
			children: [
				!target.isComplete && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-3.5 space-y-2.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2 text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-extrabold text-[var(--text-primary)]",
								children: [
									"Today: Pages ",
									target.startPage,
									"–",
									target.endPage,
									" (",
									target.pagesTargetToday,
									"p)"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-bold text-amber-700 dark:text-amber-300 inline-flex items-center gap-1 tabular-nums",
								children: [target.streakDays > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [target.streakDays, "d ·"] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Est. ", target.projectedFinishDateLabel] })]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-[var(--text-secondary)]",
							children: [
								"Juz ",
								target.startMeta.juz,
								" · Surah ",
								target.startMeta.primarySurahName,
								" · ~",
								target.estimatedMinutes,
								" min"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: handleMarkDone,
							className: `w-full min-h-[44px] px-3.5 rounded-xl text-xs font-extrabold inline-flex items-center justify-center gap-1.5 border transition active:scale-95 ${target.todayCompleted ? "bg-emerald-50 dark:bg-emerald-900/40 text-[#14532D] dark:text-emerald-200 border-emerald-400/60" : "bg-amber-400 hover:bg-amber-300 text-emerald-950 border-amber-400"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: target.todayCompleted ? `Log Next ${target.pagesTargetToday} Pages` : `Mark Today Done (${target.pagesTargetToday}p)` })]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-2 gap-2.5",
					children: PRESETS.map((preset) => {
						const active = state.targetDays === preset.days;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								triggerSelectionHaptic();
								setCustomDays(preset.days);
								setGoalDays(preset.days, false);
								onToast?.(`Khatam goal updated to ${preset.days} days`);
							},
							className: `min-h-[64px] p-3.5 rounded-2xl border text-left transition active:scale-95 ${active ? "bg-[#14532D] text-white border-[#D4AF37]" : "bg-[var(--bg-elevated)] text-[var(--text-primary)] border-[var(--border-subtle)]"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-extrabold",
								children: preset.label
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: `text-[11px] mt-0.5 ${active ? "text-emerald-100" : "text-[var(--text-secondary)]"}`,
								children: preset.desc
							})]
						}, preset.days);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-3.5 space-y-2.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between text-xs font-extrabold",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[var(--text-primary)]",
								children: "Custom Khatam Timeline"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-[#14532D] dark:text-amber-300 tabular-nums",
								children: [
									customDays,
									" Days (~",
									Math.max(1, Math.ceil(target.pagesRemainingTotal / Math.max(1, customDays))),
									" pages/day)"
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "range",
							min: 15,
							max: 365,
							step: 5,
							value: customDays,
							onChange: (e) => setCustomDays(Number(e.target.value)),
							className: "w-full accent-[#14532D]"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								triggerSuccessHaptic();
								setGoalDays(customDays, false);
								onToast?.(`Custom ${customDays}-day Khatam pace saved!`);
								setSheetOpen(false);
							},
							className: "w-full min-h-[44px] rounded-xl bg-[#14532D] text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4 text-amber-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								"Save ",
								customDays,
								"-Day Goal"
							] })]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/30 p-3 text-xs text-amber-950 dark:text-amber-200 leading-relaxed",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Guilt-Free Catch-Up:" }),
						" ",
						target.pagesRemainingTotal,
						" pages remain across",
						" ",
						target.daysRemaining,
						" days — your daily target automatically stays balanced at",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
							className: "tabular-nums",
							children: [target.recalculatedPagesPerDay, " pages/day"]
						}),
						"."
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => {
						triggerLightHaptic();
						resetPlan(state.targetDays);
						onToast?.("Started a fresh 604-page Khatam from Page 1.");
						setSheetOpen(false);
					},
					className: "w-full min-h-[44px] rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-xs font-bold text-[var(--text-secondary)] inline-flex items-center justify-center gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Start Fresh Khatam from Page 1" })]
				})
			]
		})
	})] });
};
// src/components/adult/GuidedAdhkarPanel.tsx
var GuidedAdhkarPanel = ({ initialPeriod, language, reciterName = "Mishary Rashid Alafasy", playbackRate = 1, onToast }) => {
	const defaultPeriod = initialPeriod || ((/* @__PURE__ */ new Date()).getHours() >= 15 ? "evening" : "morning");
	const [period, setPeriod] = (0, import_react.useState)(defaultPeriod);
	const [progress, setProgress] = (0, import_react.useState)(() => loadDailyAdhkarProgress());
	const [activeIndex, setActiveIndex] = (0, import_react.useState)(0);
	const deck = (0, import_react.useMemo)(() => getAdhkarDeck(period), [period]);
	const stats = (0, import_react.useMemo)(() => getAdhkarCompletionStats(period, progress), [period, progress]);
	const safeIndex = Math.min(activeIndex, Math.max(0, deck.length - 1));
	const currentItem = deck[safeIndex];
	const currentCount = currentItem ? progress[period][currentItem.id] || 0 : 0;
	const itemDone = currentItem ? currentCount >= currentItem.targetCount : false;
	const switchPeriod = (nextPeriod) => {
		triggerSelectionHaptic();
		setPeriod(nextPeriod);
		const firstIncomplete = getAdhkarDeck(nextPeriod).findIndex((item) => (progress[nextPeriod][item.id] || 0) < item.targetCount);
		setActiveIndex(firstIncomplete >= 0 ? firstIncomplete : 0);
	};
	const handleTapCount = () => {
		if (!currentItem) return;
		const prevCount = progress[period][currentItem.id] || 0;
		const nextCount = Math.min(currentItem.targetCount, prevCount + 1);
		const nextProgress = {
			...progress,
			[period]: {
				...progress[period],
				[currentItem.id]: nextCount
			}
		};
		setProgress(nextProgress);
		saveDailyAdhkarProgress(nextProgress);
		if (nextCount >= currentItem.targetCount) {
			triggerSuccessHaptic();
			if (getAdhkarCompletionStats(period, nextProgress).isComplete) onToast(`MashaAllah! Completed all ${period === "morning" ? "Morning" : "Evening"} Adhkar today.`);
			else if (safeIndex < deck.length - 1) window.setTimeout(() => {
				setActiveIndex((idx) => Math.min(deck.length - 1, idx + 1));
			}, 260);
		} else triggerLightHaptic();
	};
	const handleResetPeriod = () => {
		triggerSelectionHaptic();
		const nextProgress = {
			...progress,
			[period]: {}
		};
		setProgress(nextProgress);
		saveDailyAdhkarProgress(nextProgress);
		setActiveIndex(0);
		onToast(`Reset ${period === "morning" ? "Morning" : "Evening"} Adhkar for a fresh session.`);
	};
	const handlePlayAudio = () => {
		if (!currentItem) return;
		triggerLightHaptic();
		if (currentItem.audioSurah && currentItem.audioAyah) {
			if (currentItem.audioSurah >= 112) audioManager.playFullSurah({
				surahNumber: currentItem.audioSurah,
				startFromAyah: 1,
				reciterName,
				rate: playbackRate,
				onError: (msg) => onToast(msg)
			});
			else audioManager.playQariRecitationAyah({
				id: `adhkar_${currentItem.id}`,
				surahNumber: currentItem.audioSurah,
				ayahNumberInSurah: currentItem.audioAyah,
				globalAyahNumber: currentItem.audioGlobalAyah,
				reciterName,
				rate: playbackRate,
				repeatOption: 1,
				onError: (msg) => onToast(msg)
			});
			return;
		}
		const linkedDua = currentItem.linkedDuaId ? VERIFIED_DUAS.find((d) => d.id === currentItem.linkedDuaId) : void 0;
		if (linkedDua) playHumanDuaAudio({
			dua: linkedDua,
			rate: playbackRate,
			onStatus: (msg) => onToast(msg)
		});
	};
	if (!currentItem) return null;
	const localizedMeaning = currentItem.translations[language] || currentItem.translations.en;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3.5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "inline-flex items-center gap-1 p-1 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => switchPeriod("morning"),
						className: `min-h-[38px] px-3.5 rounded-xl text-xs font-extrabold inline-flex items-center gap-1.5 transition ${period === "morning" ? "bg-[#14532D] text-amber-300 shadow-2xs" : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Morning" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => switchPeriod("evening"),
						className: `min-h-[38px] px-3.5 rounded-xl text-xs font-extrabold inline-flex items-center gap-1.5 transition ${period === "evening" ? "bg-[#14532D] text-amber-300 shadow-2xs" : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Evening" })]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 text-xs font-bold text-[var(--text-secondary)] tabular-nums",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
						stats.completedCount,
						"/",
						stats.totalCount,
						" done"
					] }), stats.completedCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: handleResetPeriod,
						"aria-label": "Reset Adhkar progress",
						title: "Restart session",
						className: "w-8 h-8 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] flex items-center justify-center transition",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "w-3.5 h-3.5" })
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-6 gap-1.5",
				children: deck.map((item, idx) => {
					const done = (progress[period][item.id] || 0) >= item.targetCount;
					const active = idx === safeIndex;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => {
							triggerSelectionHaptic();
							setActiveIndex(idx);
						},
						"aria-label": `Step ${idx + 1}: ${item.title}`,
						className: `h-2 rounded-full transition-all ${done ? "bg-[#14532D] dark:bg-[#22C55E]" : active ? "bg-[#D4AF37]" : "bg-emerald-950/10 dark:bg-white/15"}`
					}, item.id);
				})
			}),
			stats.isComplete && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-3xl bg-gradient-to-br from-[#0F3F26] to-[#0B2D1C] text-white border border-[#DFB958]/45 p-4 flex items-center justify-between gap-3 shadow-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3 min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-6 h-6 text-[#FDE68A] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm font-extrabold text-white",
							children: [period === "morning" ? "Morning" : "Evening", " Adhkar Complete"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-emerald-100/85 mt-0.5",
							children: "May Allah protect you and fill your day with barakah."
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: handleResetPeriod,
					className: "min-h-[38px] px-3 rounded-xl bg-white/15 hover:bg-white/25 text-xs font-extrabold text-amber-200 shrink-0 transition",
					children: "Restart"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-4 sm:p-5 shadow-xs space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs font-bold text-[#14532D] dark:text-amber-300 tabular-nums",
								children: [
									"Adhkar ",
									safeIndex + 1,
									" of ",
									deck.length,
									" · Recite ",
									currentItem.targetCount,
									"x"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-lg font-extrabold text-[var(--text-primary)] mt-0.5 leading-snug",
								children: currentItem.title
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: handlePlayAudio,
							className: "min-h-[40px] px-3 rounded-xl bg-[#14532D] hover:bg-emerald-800 text-amber-200 text-xs font-extrabold inline-flex items-center gap-1.5 shrink-0 active:scale-95 transition",
							title: "Play authentic Qari audio",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-3.5 h-3.5 text-amber-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Listen" })]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "rounded-2xl bg-[#FBF7EC] dark:bg-[#092116] border border-[#E7D8B1] dark:border-amber-400/20 px-4 py-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							dir: "rtl",
							lang: "ar",
							className: "font-arabic-uthmani text-2xl sm:text-[28px] leading-[2.15] text-right text-[#0F291E] dark:text-amber-50 font-bold",
							children: currentItem.arabic
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2 text-left",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-semibold italic text-[#14532D] dark:text-emerald-300 leading-relaxed",
								children: currentItem.transliteration
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-[var(--text-primary)] leading-relaxed",
								children: localizedMeaning
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-[var(--text-secondary)] pt-1 border-t border-[var(--divider)] leading-relaxed",
								children: [
									currentItem.virtue,
									" · ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-semibold",
										children: currentItem.source
									})
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 pt-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: safeIndex === 0,
								onClick: () => {
									triggerSelectionHaptic();
									setActiveIndex((idx) => Math.max(0, idx - 1));
								},
								"aria-label": "Previous Adhkar",
								className: "min-w-[48px] min-h-[52px] rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--text-primary)] disabled:opacity-35 flex items-center justify-center active:scale-95 transition",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "w-5 h-5" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: handleTapCount,
								className: `flex-1 min-h-[52px] rounded-2xl font-extrabold text-sm inline-flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition tabular-nums ${itemDone ? "bg-emerald-100 dark:bg-emerald-900/50 text-[#14532D] dark:text-emerald-200 border border-emerald-400/50" : "bg-[#14532D] hover:bg-emerald-800 text-white"}`,
								children: itemDone ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4 stroke-[3]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									"Completed (",
									currentCount,
									"/",
									currentItem.targetCount,
									")"
								] })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									"Tap to Count · ",
									currentCount,
									" / ",
									currentItem.targetCount
								] })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: safeIndex >= deck.length - 1,
								onClick: () => {
									triggerSelectionHaptic();
									setActiveIndex((idx) => Math.min(deck.length - 1, idx + 1));
								},
								"aria-label": "Next Adhkar",
								className: "min-w-[48px] min-h-[52px] rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--text-primary)] disabled:opacity-35 flex items-center justify-center active:scale-95 transition",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-5 h-5" })
							})
						]
					})
				]
			})
		]
	});
};
// src/components/adult/AdultModeView.tsx
var AdultCalendarScreen = (0, import_react.lazy)(() => __vitePreload(() => import("./AdultExtraScreens-DQf08Kc0.js").then((m) => ({ default: m.AdultCalendarScreen })), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12])));
var IslamicBooksLibraryScreen = (0, import_react.lazy)(() => __vitePreload(() => import("./IslamicBooksLibraryScreen-K_Vpj2Rv.js").then((m) => ({ default: m.IslamicBooksLibraryScreen })), __vite__mapDeps([13,1,2,3,4,5,7,6,8,10,11])));
var AdultLessonsScreen = (0, import_react.lazy)(() => __vitePreload(() => import("./AdultExtraScreens-DQf08Kc0.js").then((m) => ({ default: m.AdultLessonsScreen })), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12])));
var AdultMoreSettingsScreen = (0, import_react.lazy)(() => __vitePreload(() => import("./AdultExtraScreens-DQf08Kc0.js").then((m) => ({ default: m.AdultMoreSettingsScreen })), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12])));
var AdultProfileScreen = (0, import_react.lazy)(() => __vitePreload(() => import("./AdultExtraScreens-DQf08Kc0.js").then((m) => ({ default: m.AdultProfileScreen })), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12])));
var AdultProgressScreen = (0, import_react.lazy)(() => __vitePreload(() => import("./AdultExtraScreens-DQf08Kc0.js").then((m) => ({ default: m.AdultProgressScreen })), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12])));
var AdultQiblaScreen = (0, import_react.lazy)(() => __vitePreload(() => import("./AdultExtraScreens-DQf08Kc0.js").then((m) => ({ default: m.AdultQiblaScreen })), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12])));
var AdultQuizzesScreen = (0, import_react.lazy)(() => __vitePreload(() => import("./AdultExtraScreens-DQf08Kc0.js").then((m) => ({ default: m.AdultQuizzesScreen })), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12])));
var AdultTasbihScreen = (0, import_react.lazy)(() => __vitePreload(() => import("./AdultExtraScreens-DQf08Kc0.js").then((m) => ({ default: m.AdultTasbihScreen })), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12])));
var AdultTasksAndExpensesScreen = (0, import_react.lazy)(() => __vitePreload(() => import("./AdultExtraScreens-DQf08Kc0.js").then((m) => ({ default: m.AdultTasksAndExpensesScreen })), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12])));
function build99NamesQuizQuestion(allNames, targetIdx, randomFn) {
	const safeList = allNames.length > 0 ? allNames : ASMA_UL_HUSNA;
	const normalizedIdx = (targetIdx % safeList.length + safeList.length) % safeList.length;
	const target = safeList[normalizedIdx];
	const pool = safeList.filter((item) => item.number !== target.number && item.meaning !== target.meaning);
	const distractors = [];
	const usedMeanings = /* @__PURE__ */ new Set([target.meaning]);
	const usedNumbers = /* @__PURE__ */ new Set([target.number]);
	if (randomFn) {
		const candidates = [...pool];
		while (distractors.length < 3 && candidates.length > 0) {
			const pickIdx = Math.floor(randomFn() * candidates.length) % candidates.length;
			const picked = candidates.splice(pickIdx, 1)[0];
			if (!usedMeanings.has(picked.meaning) && !usedNumbers.has(picked.number)) {
				distractors.push(picked);
				usedMeanings.add(picked.meaning);
				usedNumbers.add(picked.number);
			}
		}
	} else {
		for (const off of [
			17,
			41,
			67,
			29,
			53,
			83
		]) {
			if (distractors.length >= 3) break;
			const candidate = pool[(normalizedIdx * 13 + off) % pool.length];
			if (candidate && !usedMeanings.has(candidate.meaning) && !usedNumbers.has(candidate.number)) {
				distractors.push(candidate);
				usedMeanings.add(candidate.meaning);
				usedNumbers.add(candidate.number);
			}
		}
		for (const candidate of pool) {
			if (distractors.length >= 3) break;
			if (!usedMeanings.has(candidate.meaning) && !usedNumbers.has(candidate.number)) {
				distractors.push(candidate);
				usedMeanings.add(candidate.meaning);
				usedNumbers.add(candidate.number);
			}
		}
	}
	const options = [...[{
		number: target.number,
		transliteration: target.transliteration,
		meaning: target.meaning,
		isCorrect: true
	}, ...distractors.map((d) => ({
		number: d.number,
		transliteration: d.transliteration,
		meaning: d.meaning,
		isCorrect: false
	}))]];
	if (randomFn) for (let i = options.length - 1; i > 0; i--) {
		const j = Math.floor(randomFn() * (i + 1)) % (i + 1);
		[options[i], options[j]] = [options[j], options[i]];
	}
	else {
		const targetSlot = (normalizedIdx * 3 + 1) % options.length;
		const correctOpt = options[0];
		options.splice(0, 1);
		options.splice(targetSlot, 0, correctOpt);
	}
	return {
		target,
		options
	};
}
function validate99NamesQuizAnswer(target, selectedOption) {
	if (!selectedOption) return false;
	return selectedOption.number === target.number && selectedOption.meaning === target.meaning;
}
var AdultModeView = () => {
	const shouldReduceMotion = useReducedMotion();
	const { mode, adultRoute, setAdultRoute, setMode, user, themeMode, setThemeMode, updateUser, autoPlayRecitation, toggleAutoPlayRecitation, openSurahForReading, dailyVerseActivity, recordVerseRead, selectedSurahNumber, bookmarks, toggleBookmark, recentlyOpenedSurahs, hifzPlans, updateHifzProgress, addHifzPlan, resetHifzPlan, canUndoHifz, undoLastHifzAction, revisionItems, recordRevisionAttempt, salahRecords, togglePrayerStatus, setPrayerStatusExplicit, favoriteDuaIds, toggleFavoriteDua, seerahMilestoneIds, toggleSeerahMilestone, completedLessonIds, recordQuizAttempt, personalNotes, addPersonalNote, deletePersonalNote, studiedNames99Numbers, markName99Studied, storageMetrics, downloadSurahOffline, deleteOfflineSurah, isAudioMuted, toggleAudioMute, registerSubScreenBackHandler, activeChild, childrenProfiles } = useIlmizo();
	const { t, resolveText, isRTL, language, setLanguage, supportedLanguages } = useTranslation();
	const deepUi = getDeepUiCopy(language);
	const { feedback: swipeFeedback, swipeHandlers } = useSwipeNavigation({
		routes: ADULT_ROUTE_ORDER,
		activeRoute: adultRoute,
		onSelectRoute: setAdultRoute,
		isRTL
	});
	const [toastMsg, setToastMsg] = (0, import_react.useState)(null);
	const triggerToast = (msg) => {
		setToastMsg(msg);
		window.setTimeout(() => {
			setToastMsg((prev) => prev === msg ? null : prev);
		}, 2600);
	};
	const [adultPaywallOpen, setAdultPaywallOpen] = (0, import_react.useState)(false);
	const [adultPaywallReason, setAdultPaywallReason] = (0, import_react.useState)(void 0);
	const openAdultPaywall = (reason) => {
		setAdultPaywallReason(reason);
		setAdultPaywallOpen(true);
	};
	const [quranTab, setQuranTab] = (0, import_react.useState)("Surah");
	const [readerViewMode, setReaderViewMode] = (0, import_react.useState)(() => loadQuranReaderPreferences().viewMode);
	const [adultScriptStyle, setAdultScriptStyle] = useQuranScriptStyle();
	const [activeSpecialModule, setActiveSpecialModule] = (0, import_react.useState)(null);
	const [customReminderAyah, setCustomReminderAyah] = (0, import_react.useState)(null);
	const [seniorMinimalMode, setSeniorMinimalMode] = useSeniorMinimalMode();
	const [batteryGuardOpen, setBatteryGuardOpen] = (0, import_react.useState)(false);
	const [fullScreenPlayerOpen, setFullScreenPlayerOpen] = (0, import_react.useState)(false);
	const [readerFocusMode, setReaderFocusMode] = (0, import_react.useState)(false);
	const [homeRecitationModal, setHomeRecitationModal] = (0, import_react.useState)({
		open: false,
		surahNumber: 1
	});
	(0, import_react.useEffect)(() => {
		if (adultRoute !== "quran_read" && readerFocusMode) setReaderFocusMode(false);
	}, [adultRoute, readerFocusMode]);
	const [lessonsTabRequest, setLessonsTabRequest] = (0, import_react.useState)({
		tab: "Hub",
		nonce: 0
	});
	const [distractionFreeNavHidden, setDistractionFreeNavHidden] = (0, import_react.useState)(false);
	const openTop600FromHome = () => {
		setLessonsTabRequest((prev) => ({
			tab: "Vocab600",
			nonce: prev.nonce + 1
		}));
		setAdultRoute("lessons");
	};
	const openAyahInReminderStudio = (ayah, surahMeta) => {
		triggerSelectionHaptic();
		setCustomReminderAyah({
			surahNumber: surahMeta.number,
			surahName: surahMeta.nameTranslit,
			ayahNumber: ayah.numberInSurah,
			arabic: ayah.arabicUthmani,
			transliteration: ayah.transliteration,
			translation: resolveText(ayah.translations, ayah.translations.en)
		});
		setActiveSpecialModule("reminder_cards");
	};
	(0, import_react.useEffect)(() => {
		const onOpenSpecial = (e) => {
			const custom = e;
			if (custom.detail) {
				if (custom.detail !== "reminder_cards") setCustomReminderAyah(null);
				setActiveSpecialModule(custom.detail);
			}
		};
		window.addEventListener("ilmizo:open-special-module", onOpenSpecial);
		const onOpenHifzTab = (e) => {
			const custom = e;
			if (custom.detail === "My Hifz" || custom.detail === "Revision" || custom.detail === "Stats") setHifzTab(custom.detail);
			setAdultRoute("hifz");
		};
		window.addEventListener("ilmizo:open-hifz-tab", onOpenHifzTab);
		const onRecitationVisibility = (e) => {
			setDistractionFreeNavHidden(Boolean(e.detail?.open));
		};
		window.addEventListener("ilmizo:recitation-studio-visibility", onRecitationVisibility);
		return () => {
			window.removeEventListener("ilmizo:open-special-module", onOpenSpecial);
			window.removeEventListener("ilmizo:open-hifz-tab", onOpenHifzTab);
			window.removeEventListener("ilmizo:recitation-studio-visibility", onRecitationVisibility);
		};
	}, []);
	const handleChangeReaderViewMode = (nextMode) => {
		setReaderViewMode(nextMode);
		saveQuranReaderPreferences({
			...loadQuranReaderPreferences(),
			viewMode: nextMode
		});
		triggerSelectionHaptic();
	};
	const openTodayInMushaf = (surahNumber, ayahNumber) => {
		handleChangeReaderViewMode("mushaf");
		openSurahForReading(surahNumber, ayahNumber);
	};
	const [surahSearch, setSurahSearch] = (0, import_react.useState)("");
	const [offlineVerseMatches, setOfflineVerseMatches] = (0, import_react.useState)([]);
	(0, import_react.useEffect)(() => {
		let active = true;
		if (surahSearch.trim().length < 2) {
			setOfflineVerseMatches([]);
			return;
		}
		searchOfflineQuran(surahSearch, user.language, 12).then((res) => {
			if (active) setOfflineVerseMatches(res);
		}).catch(() => {
			if (active) setOfflineVerseMatches([]);
		});
		return () => {
			active = false;
		};
	}, [surahSearch, user.language]);
	const [surahPayload, setSurahPayload] = (0, import_react.useState)(null);
	const [loadingSurah, setLoadingSurah] = (0, import_react.useState)(false);
	const [activeAyahIdx, setActiveAyahIdx] = (0, import_react.useState)(0);
	const [repeatAyah, setRepeatAyah] = (0, import_react.useState)(false);
	const [showTafsir, setShowTafsir] = (0, import_react.useState)(false);
	const [showVerseNotes, setShowVerseNotes] = (0, import_react.useState)(false);
	const [newVerseNoteBody, setNewVerseNoteBody] = (0, import_react.useState)("");
	const showTranslation = user.showTranslation ?? true;
	const setShowTranslation = (next) => updateUser({ showTranslation: next });
	const [showReaderControls, setShowReaderControls] = (0, import_react.useState)(false);
	const [downloadingQariSurah, setDownloadingQariSurah] = (0, import_react.useState)(false);
	const [showAdultTajweedCoach, setShowAdultTajweedCoach] = (0, import_react.useState)(false);
	const [adultMicActive, setAdultMicActive] = (0, import_react.useState)(false);
	const [adultRecUrl, setAdultRecUrl] = (0, import_react.useState)(null);
	const [adultHasBlob, setAdultHasBlob] = (0, import_react.useState)(false);
	const [adultTajweedLoading, setAdultTajweedLoading] = (0, import_react.useState)(false);
	const [adultTajweedError, setAdultTajweedError] = (0, import_react.useState)(null);
	const [adultTajweedResult, setAdultTajweedResult] = (0, import_react.useState)(null);
	const adultMediaRecorderRef = (0, import_react.useRef)(null);
	const adultMediaStreamRef = (0, import_react.useRef)(null);
	const adultAudioChunksRef = (0, import_react.useRef)([]);
	const adultRecBlobRef = (0, import_react.useRef)(null);
	const adultRecUrlRef = (0, import_react.useRef)(null);
	const audioState = useAudioManager();
	(0, import_react.useEffect)(() => {
		setAdultTajweedResult(null);
		setAdultTajweedError(null);
		setAdultHasBlob(false);
		adultRecBlobRef.current = null;
		if (adultRecUrlRef.current) {
			try {
				URL.revokeObjectURL(adultRecUrlRef.current);
			} catch {}
			adultRecUrlRef.current = null;
		}
		setAdultRecUrl(null);
	}, [selectedSurahNumber, activeAyahIdx]);
	(0, import_react.useEffect)(() => {
		return () => {
			if (adultMediaRecorderRef.current && adultMediaRecorderRef.current.state !== "inactive") try {
				adultMediaRecorderRef.current.stop();
			} catch {}
			if (adultMediaStreamRef.current) adultMediaStreamRef.current.getTracks().forEach((tr) => tr.stop());
			if (adultRecUrlRef.current) try {
				URL.revokeObjectURL(adultRecUrlRef.current);
			} catch {}
		};
	}, []);
	const handleToggleAdultMic = async () => {
		if (adultMicActive) {
			if (adultMediaRecorderRef.current && adultMediaRecorderRef.current.state !== "inactive") try {
				adultMediaRecorderRef.current.stop();
			} catch {}
			if (adultMediaStreamRef.current) {
				adultMediaStreamRef.current.getTracks().forEach((tr) => tr.stop());
				adultMediaStreamRef.current = null;
			}
			setAdultMicActive(false);
			return;
		}
		if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
			triggerToast("Microphone recording is not supported on this browser.");
			return;
		}
		audioManager.stopAll();
		setAdultTajweedError(null);
		setAdultTajweedResult(null);
		adultRecBlobRef.current = null;
		setAdultHasBlob(false);
		if (adultRecUrlRef.current) {
			try {
				URL.revokeObjectURL(adultRecUrlRef.current);
			} catch {}
			adultRecUrlRef.current = null;
		}
		setAdultRecUrl(null);
		try {
			const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
			adultMediaStreamRef.current = stream;
			const mimeType = pickSupportedAudioMimeType();
			const recorder = mimeType ? new MediaRecorder(stream, { mimeType }) : new MediaRecorder(stream);
			adultAudioChunksRef.current = [];
			recorder.ondataavailable = (ev) => {
				if (ev.data && ev.data.size > 0) adultAudioChunksRef.current.push(ev.data);
			};
			recorder.onstop = () => {
				const finalType = recorder.mimeType || mimeType || "audio/webm";
				const blob = new Blob(adultAudioChunksRef.current, { type: finalType });
				adultAudioChunksRef.current = [];
				if (blob.size > 0) {
					adultRecBlobRef.current = blob;
					setAdultHasBlob(true);
					const url = URL.createObjectURL(blob);
					adultRecUrlRef.current = url;
					setAdultRecUrl(url);
				}
				stream.getTracks().forEach((tr) => tr.stop());
			};
			adultMediaRecorderRef.current = recorder;
			recorder.start();
			setAdultMicActive(true);
		} catch {
			triggerToast("Microphone permission denied. Allow mic access to check Tajweed.");
		}
	};
	const handleRunAdultAiTajweed = async (arabicText, translit) => {
		const blob = adultRecBlobRef.current;
		if (!blob || blob.size < 256) {
			triggerToast("Record your Ayah recitation first!");
			return;
		}
		const todayKey = getLocalDateKeyWithOffset(0, /* @__PURE__ */ new Date());
		if (!canUseAiTajweedCheck(user, todayKey).allowed) {
			openAdultPaywall("You used all 2 Free daily AI Tajweed checks today. Upgrade to Adult Quran Plus (₹99/yr) or Family Plus (₹199/yr) for unlimited Harakat & Makhraj feedback!");
			return;
		}
		setAdultTajweedLoading(true);
		setAdultTajweedError(null);
		const res = await analyzeRecitationWithAiTajweed({
			audioBlob: blob,
			targetArabic: arabicText,
			targetTransliteration: translit,
			uiLanguage: user.language,
			mode: "adult"
		});
		setAdultTajweedLoading(false);
		if (res.ok && res.result) {
			updateUser(recordAiTajweedUsagePatch(user, todayKey));
			setAdultTajweedResult(res.result);
		} else setAdultTajweedError(res.error || "AI Tajweed Coach unavailable.");
	};
	const [hifzTab, setHifzTab] = (0, import_react.useState)("My Hifz");
	const [activeRecallBlur, setActiveRecallBlur] = (0, import_react.useState)(false);
	const [revealedCardIds, setRevealedCardIds] = (0, import_react.useState)([]);
	const [showNewHifzForm, setShowNewHifzForm] = (0, import_react.useState)(false);
	const [newHifzSurahNum, setNewHifzSurahNum] = (0, import_react.useState)(67);
	const [newHifzDailyTarget, setNewHifzDailyTarget] = (0, import_react.useState)(5);
	const [newHifzStartAyah, setNewHifzStartAyah] = (0, import_react.useState)(1);
	const [newHifzEndAyah, setNewHifzEndAyah] = (0, import_react.useState)(30);
	const [confirmResetSurahNum, setConfirmResetSurahNum] = (0, import_react.useState)(null);
	const [salahSubView, setSalahSubView] = (0, import_react.useState)("overview");
	const [salahReminderSheetOpen, setSalahReminderSheetOpen] = (0, import_react.useState)(false);
	const [prayerRemindersMap, setPrayerRemindersMap] = (0, import_react.useState)(() => {
		try {
			const raw = localStorage.getItem("ilmizo_salah_reminders_v1");
			if (raw) {
				const parsed = JSON.parse(raw);
				if (parsed && typeof parsed === "object") return {
					Fajr: Boolean(parsed.Fajr),
					Dhuhr: Boolean(parsed.Dhuhr),
					Asr: Boolean(parsed.Asr),
					Maghrib: Boolean(parsed.Maghrib),
					Isha: Boolean(parsed.Isha)
				};
			}
		} catch {}
		return {
			Fajr: true,
			Dhuhr: false,
			Asr: false,
			Maghrib: true,
			Isha: false
		};
	});
	const toggleSinglePrayerReminder = (prayer) => {
		setPrayerRemindersMap((prev) => {
			const next = {
				...prev,
				[prayer]: !prev[prayer]
			};
			try {
				localStorage.setItem("ilmizo_salah_reminders_v1", JSON.stringify(next));
			} catch {}
			triggerToast(next[prayer] ? `${prayer} reminder enabled (${formatPrayerTime12h(prayerTimings[prayer])})` : `${prayer} reminder paused`);
			return next;
		});
	};
	const [showSalahCalcConfig, setShowSalahCalcConfig] = (0, import_react.useState)(false);
	const [salahDayOffset, setSalahDayOffset] = (0, import_react.useState)(0);
	const [prayerTimings, setPrayerTimings] = (0, import_react.useState)({
		Fajr: "4:52 AM",
		Dhuhr: "12:08 PM",
		Asr: "3:35 PM",
		Maghrib: "5:52 PM",
		Isha: "7:08 PM"
	});
	const [hijriLabel, setHijriLabel] = (0, import_react.useState)("1448 AH");
	const [isLiveTimingsSynced, setIsLiveTimingsSynced] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		let active = true;
		const formatTo12Hr = (raw24) => {
			const [hStr, mStr] = raw24.split(" ")[0].split(":");
			const h = Number(hStr);
			const m = Number(mStr);
			if (Number.isNaN(h) || Number.isNaN(m)) return raw24;
			const suffix = h >= 12 ? "PM" : "AM";
			return `${h % 12 === 0 ? 12 : h % 12}:${String(m).padStart(2, "0")} ${suffix}`;
		};
		const rawCity = user.city || "Jamshedpur";
		const rawCountry = user.country || "India";
		const city = encodeURIComponent(rawCity);
		const country = encodeURIComponent(rawCountry);
		const method = user.prayerCalculationMethod || 1;
		const school = user.prayerAsrSchool ?? 1;
		const todayDateKey = getLocalDateKeyWithOffset(0, /* @__PURE__ */ new Date());
		getCachedPrayerTimings(rawCity, rawCountry, method, school, todayDateKey).then((cached) => {
			if (!active || !cached) return;
			setPrayerTimings(cached.timings);
			if (cached.hijriLabel) setHijriLabel(cached.hijriLabel);
			setIsLiveTimingsSynced(true);
		}).catch(() => {});
		fetch(`https://api.aladhan.com/v1/timingsByCity?city=${city}&country=${country}&method=${method}&school=${school}`).then((res) => res.json()).then((json) => {
			if (!active || !json?.data?.timings) return;
			const tData = json.data.timings;
			const nextTimings = {
				Fajr: formatTo12Hr(tData.Fajr || "05:12"),
				Dhuhr: formatTo12Hr(tData.Dhuhr || "12:28"),
				Asr: formatTo12Hr(tData.Asr || "16:01"),
				Maghrib: formatTo12Hr(tData.Maghrib || "18:18"),
				Isha: formatTo12Hr(tData.Isha || "19:46")
			};
			setPrayerTimings(nextTimings);
			let computedHijri = hijriLabel;
			if (json.data?.date?.hijri) {
				const hj = json.data.date.hijri;
				computedHijri = `${hj.day} ${hj.month?.en || ""} ${hj.year} AH`;
				setHijriLabel(computedHijri);
			}
			setIsLiveTimingsSynced(true);
			saveCachedPrayerTimings({
				city: rawCity,
				country: rawCountry,
				method,
				school,
				dateKey: todayDateKey,
				timings: nextTimings,
				hijriLabel: computedHijri
			}).catch(() => {});
		}).catch(() => {});
		return () => {
			active = false;
		};
	}, [
		user.city,
		user.country,
		user.prayerCalculationMethod,
		user.prayerAsrSchool
	]);
	(0, import_react.useEffect)(() => {
		syncNativePrayerWidget({
			city: user.city || "Jamshedpur",
			hijriDate: hijriLabel,
			prayerTimes: prayerTimings
		});
	}, [
		user.city,
		hijriLabel,
		prayerTimings
	]);
	const [duaTab, setDuaTab] = (0, import_react.useState)("Categories");
	const [selectedDuaCategory, setSelectedDuaCategory] = (0, import_react.useState)(null);
	const [duaSearch, setDuaSearch] = (0, import_react.useState)("");
	const [guidedAdhkarPeriod, setGuidedAdhkarPeriod] = (0, import_react.useState)(() => (/* @__PURE__ */ new Date()).getHours() >= 15 ? "evening" : "morning");
	const [ayahJumperOpen, setAyahJumperOpen] = (0, import_react.useState)(false);
	const [ayahJumpInput, setAyahJumpInput] = (0, import_react.useState)("");
	const cardSwipeStartRef = (0, import_react.useRef)(null);
	const [nameIdx, setNameIdx] = (0, import_react.useState)(0);
	const [namesViewMode, setNamesViewMode] = (0, import_react.useState)("card");
	const [namesArtStyle, setNamesArtStyle] = (0, import_react.useState)("adult");
	const [namesSearch, setNamesSearch] = (0, import_react.useState)("");
	const [namesQuizIdx, setNamesQuizIdx] = (0, import_react.useState)(0);
	const [namesQuizSelected, setNamesQuizSelected] = (0, import_react.useState)(null);
	const [namesQuizScore, setNamesQuizScore] = (0, import_react.useState)(0);
	const [namesQuizDone, setNamesQuizDone] = (0, import_react.useState)(false);
	const [seerahTab, setSeerahTab] = (0, import_react.useState)("Timeline");
	const [selectedSeerahId, setSelectedSeerahId] = (0, import_react.useState)(SEERAH_TIMELINE[0]?.id || "seerah_1");
	const [seerahSearch, setSeerahSearch] = (0, import_react.useState)("");
	const [seerahLocationFilter, setSeerahLocationFilter] = (0, import_react.useState)("All");
	(0, import_react.useEffect)(() => {
		if (adultRoute === "salah" && (salahSubView === "prayer_guide" || salahSubView === "wudu_guide")) {
			registerSubScreenBackHandler(() => {
				setSalahSubView("tracker");
				return true;
			});
			return () => registerSubScreenBackHandler(null);
		}
		if (adultRoute === "salah" && salahSubView === "tracker") {
			registerSubScreenBackHandler(() => {
				setSalahSubView("overview");
				return true;
			});
			return () => registerSubScreenBackHandler(null);
		}
		if (adultRoute === "duas" && selectedDuaCategory !== null) {
			registerSubScreenBackHandler(() => {
				setSelectedDuaCategory(null);
				setDuaSearch("");
				return true;
			});
			return () => registerSubScreenBackHandler(null);
		}
		registerSubScreenBackHandler(null);
		return () => registerSubScreenBackHandler(null);
	}, [
		adultRoute,
		salahSubView,
		selectedDuaCategory,
		registerSubScreenBackHandler
	]);
	const startPlayback = (audioUrl, arabicText, trackId = "adult_audio") => {
		const rate = user.playbackRate || 1;
		audioManager.playAudioUrl({
			id: trackId,
			url: audioUrl,
			fallbackText: arabicText,
			fallbackLang: "ar-SA",
			rate,
			repeat: repeatAyah,
			onError: (msg) => triggerToast(msg)
		});
	};
	(0, import_react.useEffect)(() => {
		audioManager.setRepeatEnabled(repeatAyah);
	}, [repeatAyah]);
	const [surahReloadTick, setSurahReloadTick] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		let mounted = true;
		setLoadingSurah(true);
		audioManager.stopAll();
		getSurahPayload(selectedSurahNumber, user.language, user.reciterName).then((payload) => {
			if (mounted) {
				setSurahPayload(payload);
				const targetAyahNum = user.lastRead.surahNumber === selectedSurahNumber ? user.lastRead.ayahNumber : 1;
				const initialIdx = resolveAyahIndexByNumber(payload.ayahs, targetAyahNum);
				setActiveAyahIdx(initialIdx);
				setLoadingSurah(false);
				if (adultRoute === "quran_read" && payload.ayahs.length > 0 && !payload.offlineUnavailable) {
					const firstAyah = payload.ayahs[initialIdx] || payload.ayahs[0];
					recordVerseRead(payload.meta.number, firstAyah.numberInSurah);
				}
			}
		});
		return () => {
			mounted = false;
		};
	}, [
		selectedSurahNumber,
		user.language,
		user.reciterName,
		surahReloadTick
	]);
	const speakArabicOrPlayAudio = (audioUrl, arabicText, trackId = "adult_audio") => {
		if (audioState.status === "playing" && (!trackId || audioState.activeTrackId === trackId)) {
			audioManager.pause();
			return;
		}
		if (audioState.status === "paused" && audioState.activeTrackId === trackId) {
			audioManager.resume();
			return;
		}
		startPlayback(audioUrl, arabicText, trackId);
	};
	const playQuranAyahAudio = (surahNumber, ayahNumberInSurah, globalAyahNumber) => {
		const trackId = `quran_${surahNumber}_${ayahNumberInSurah}`;
		const isSameSurahActive = audioState.activeTrackId === trackId || audioState.quranSequence.surahNumber === surahNumber && audioState.quranSequence.currentAyah === ayahNumberInSurah;
		if (audioState.status === "playing" && isSameSurahActive) {
			audioManager.pause();
			return;
		}
		if (audioState.status === "paused" && isSameSurahActive) {
			audioManager.resume();
			return;
		}
		if (repeatAyah) {
			audioManager.playQariRecitationAyah({
				id: trackId,
				surahNumber,
				ayahNumberInSurah,
				globalAyahNumber,
				reciterName: user.reciterName,
				rate: user.playbackRate || 1,
				repeat: true,
				repeatOption: "infinite",
				onError: (msg) => triggerToast(msg)
			});
			return;
		}
		audioManager.playFullSurah({
			surahNumber,
			startFromAyah: ayahNumberInSurah,
			reciterName: user.reciterName,
			rate: user.playbackRate || 1,
			repeatOption: 1,
			onAyahChange: (_sNum, nextAyahNum) => {
				if (!surahPayload || surahPayload.meta.number !== surahNumber) return;
				const nextIdx = surahPayload.ayahs.findIndex((a) => a.numberInSurah === nextAyahNum);
				if (nextIdx >= 0) setActiveAyahIdx(nextIdx);
			},
			onError: (msg) => triggerToast(msg)
		});
	};
	const { isAyahHighlighted: isAdultAyahHighlighted, registerAyahElement: registerAdultAyahElement } = useQuranAudioSync({
		surahNumber: surahPayload?.meta.number || selectedSurahNumber,
		ayahs: surahPayload?.ayahs || [],
		activeAyahIdx,
		onAyahIndexChange: setActiveAyahIdx,
		enabled: adultRoute === "quran_read",
		enableHaptics: true,
		autoScroll: true
	});
	const getDateKeyWithOffset = (offsetDays) => {
		return getLocalDateKeyWithOffset(offsetDays, /* @__PURE__ */ new Date());
	};
	const activeSalahDateKey = getDateKeyWithOffset(salahDayOffset);
	const activeSalahDateLabel = (() => {
		const d = /* @__PURE__ */ new Date();
		d.setDate(d.getDate() + salahDayOffset);
		return d.toLocaleDateString("en-US", {
			weekday: "short",
			day: "numeric",
			month: "short",
			year: "numeric"
		});
	})();
	const activeSalahPrayers = salahRecords[activeSalahDateKey]?.prayers || createEmptySalahDayRecord(activeSalahDateKey).prayers;
	const fontScaleClass = {
		1: "text-[22px] leading-[2.05]",
		2: "text-[26px] sm:text-3xl leading-[2.1]",
		3: "text-[31px] sm:text-4xl leading-[2.15]",
		4: "text-4xl sm:text-5xl leading-[2.2]"
	}[user.arabicFontScale] || "text-[26px] sm:text-3xl leading-[2.1]";
	const handleCopyText = (text, label) => {
		if (navigator.clipboard) navigator.clipboard.writeText(text).catch(() => {});
		triggerToast(label);
	};
	const renderScreen = () => {
		switch (adultRoute) {
			case "home": {
				const activeHifzPlan = hifzPlans.find((p) => p.surahNumber === user.lastRead.surahNumber) || hifzPlans.find((p) => p.status !== "completed") || hifzPlans[0];
				if (seniorMinimalMode) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "pb-24 bg-[var(--bg-app)] text-[var(--text-primary)] min-h-full transition-colors",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-gradient-to-b from-[#0F3826] to-[#14532D] text-white rounded-b-[28px] px-5 pt-safe pb-6 shadow-md space-y-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm font-bold text-amber-300",
								children: ["Assalamu Alaikum, ", user.name]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "text-2xl font-black tracking-tight",
								children: "Daily Worship Essentials"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm text-emerald-100/90 tabular-nums",
								children: [
									user.city,
									" · Fajr ",
									prayerTimings.Fajr,
									" · Maghrib ",
									prayerTimings.Maghrib
								]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "px-4 pt-5 space-y-4 max-w-xl mx-auto",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 sm:grid-cols-2 gap-3.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => openTodayInMushaf(user.lastRead.surahNumber, user.lastRead.ayahNumber),
									className: "min-h-[108px] rounded-[24px] bg-[#14532D] text-white p-5 text-left shadow-md flex flex-col justify-between active:scale-[0.98] transition",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-8 h-8 text-amber-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xl font-black",
										children: "Read Qur'an"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-sm text-emerald-100 mt-0.5",
										children: [
											"Continue Surah ",
											user.lastRead.surahNumber,
											" · Large Mushaf"
										]
									})] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setAdultRoute("salah"),
									className: "min-h-[108px] rounded-[24px] bg-[var(--bg-surface)] border-2 border-[#14532D]/30 p-5 text-left shadow-xs flex flex-col justify-between active:scale-[0.98] transition",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-8 h-8 text-[#14532D] dark:text-amber-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xl font-black text-[var(--text-primary)]",
										children: "Prayer Times"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-[var(--text-secondary)] mt-0.5",
										children: "5 Daily Salah & Adhan Guard"
									})] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setAdultRoute("duas"),
									className: "min-h-[108px] rounded-[24px] bg-[var(--bg-surface)] border-2 border-amber-400/50 p-5 text-left shadow-xs flex flex-col justify-between active:scale-[0.98] transition",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "w-8 h-8 text-amber-600 dark:text-amber-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xl font-black text-[var(--text-primary)]",
										children: "Daily Duas"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-[var(--text-secondary)] mt-0.5",
										children: "Morning, Evening & Healing Adhkar"
									})] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setAdultRoute("tasbih"),
									className: "min-h-[108px] rounded-[24px] bg-[var(--bg-surface)] border-2 border-emerald-500/40 p-5 text-left shadow-xs flex flex-col justify-between active:scale-[0.98] transition",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-8 h-8 text-emerald-700 dark:text-emerald-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xl font-black text-[var(--text-primary)]",
										children: "Tasbih Counter"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-[var(--text-secondary)] mt-0.5",
										children: "SubhanAllah · Alhamdulillah · Allahu Akbar"
									})] })]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								triggerSelectionHaptic();
								setSeniorMinimalMode(false);
								triggerToast("Switched back to Full Ilmizo Mode");
							},
							className: "w-full min-h-[54px] rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-sm font-extrabold text-[#14532D] dark:text-emerald-200 active:scale-[0.98] transition",
							children: "Switch Back to Full Ilmizo Mode"
						})]
					})]
				});
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdultHomeDashboard, {
					user,
					hijriLabel,
					prayerTimings,
					activeSalahPrayers,
					isLiveTimingsSynced,
					activeHifzPlan,
					dailyVerseActivity,
					activeChild,
					childrenProfiles,
					onOpenAiVoiceCoach: (surahNum) => setHomeRecitationModal({
						open: true,
						surahNumber: surahNum || user.lastRead.surahNumber || 1
					}),
					onSelectMode: setMode,
					onSelectRoute: (route) => {
						if (route === "lessons") setLessonsTabRequest((prev) => ({
							tab: "Hub",
							nonce: prev.nonce + 1
						}));
						setAdultRoute(route);
					},
					onOpenTop600: openTop600FromHome,
					onContinueReading: () => openSurahForReading(user.lastRead.surahNumber, user.lastRead.ayahNumber),
					onOpenSurahAyah: (surahNum, ayahNum) => openSurahForReading(surahNum, ayahNum),
					onOpenTodayInMushaf: (surahNum, ayahNum) => openTodayInMushaf(surahNum, ayahNum),
					onOpenSpecialModule: (moduleId) => {
						if (moduleId !== "reminder_cards") setCustomReminderAyah(null);
						setActiveSpecialModule(moduleId);
					},
					onOpenProfile: () => setAdultRoute("profile"),
					onOpenProgress: () => setAdultRoute("progress"),
					onOpenGuidedAdhkar: (period) => {
						setGuidedAdhkarPeriod(period);
						setDuaTab("Daily");
						setSelectedDuaCategory(null);
						setDuaSearch("");
						setAdultRoute("duas");
					},
					onOpenDuaCategory: (catId) => {
						setDuaTab("Categories");
						setSelectedDuaCategory(catId);
						setDuaSearch("");
						setAdultRoute("duas");
					},
					onOpenDuaSearch: (query) => {
						setDuaTab("Categories");
						setSelectedDuaCategory("all");
						setDuaSearch(query);
						setAdultRoute("duas");
					},
					onPlaySurahDirectly: (surahNum) => {
						audioManager.playFullSurah({
							surahNumber: surahNum,
							startFromAyah: 1,
							reciterName: user.reciterName,
							rate: user.playbackRate || 1,
							repeatOption: 1,
							onError: (msg) => triggerToast(msg)
						});
						openSurahForReading(surahNum, 1);
					},
					onToast: triggerToast,
					t
				});
			}
			case "quran_list": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdultQuranListScreen, {
				user,
				quranTab,
				onChangeQuranTab: setQuranTab,
				surahSearch,
				onChangeSurahSearch: setSurahSearch,
				offlineVerseMatches,
				bookmarks,
				downloadedSurahNumbers: storageMetrics.downloadedSurahNumbers,
				cachedSurahNumbers: storageMetrics.cachedSurahNumbers,
				versesReadToday: dailyVerseActivity.ayahKeys.length,
				audioState,
				khatamCard: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(KhatamPlannerCard, {
					onOpenTodayInMushaf: (surahNum, ayahNum) => openTodayInMushaf(surahNum, ayahNum),
					onToast: triggerToast
				}),
				onOpenSurah: (surahNum, ayahNum) => openSurahForReading(surahNum, ayahNum),
				onToggleBookmark: (payload) => toggleBookmark(payload),
				onDownloadSurahOffline: downloadSurahOffline,
				onDeleteOfflineSurah: deleteOfflineSurah,
				onToggleRecitationSurah: (surahNum) => {
					const isSameSurah = audioState.quranSequence.surahNumber === surahNum;
					if (audioState.status === "playing" && isSameSurah) {
						audioManager.pause();
						return;
					}
					if (audioState.status === "paused" && isSameSurah) {
						audioManager.resume();
						return;
					}
					audioManager.playFullSurah({
						surahNumber: surahNum,
						startFromAyah: 1,
						reciterName: user.reciterName,
						rate: user.playbackRate || 1,
						repeatOption: 1,
						onError: (msg) => triggerToast(msg)
					});
				},
				onSwitchRecitationSurah: (surahNum) => {
					audioManager.playFullSurah({
						surahNumber: surahNum,
						startFromAyah: 1,
						reciterName: user.reciterName,
						rate: user.playbackRate || 1,
						repeatOption: 1,
						onError: (msg) => triggerToast(msg)
					});
				},
				onOpenFullPlayer: () => setFullScreenPlayerOpen(true),
				onToast: triggerToast,
				t
			});
			case "quran_read": {
				const currentAyah = surahPayload?.ayahs[activeAyahIdx] || surahPayload?.ayahs[0];
				const isBookmarked = currentAyah && bookmarks.some((b) => b.surahNumber === selectedSurahNumber && b.ayahNumber === currentAyah.numberInSurah);
				const jumpToAyahIndex = (targetIdx) => {
					if (!surahPayload || surahPayload.ayahs.length === 0) return;
					const clampedIdx = Math.max(0, Math.min(surahPayload.ayahs.length - 1, targetIdx));
					audioManager.stopAll();
					setActiveAyahIdx(clampedIdx);
					const targetAyah = surahPayload.ayahs[clampedIdx];
					if (targetAyah) {
						recordVerseRead(surahPayload.meta.number, targetAyah.numberInSurah);
						updateUser({ lastRead: {
							surahNumber: surahPayload.meta.number,
							surahName: surahPayload.meta.nameTranslit,
							ayahNumber: targetAyah.numberInSurah
						} });
					}
				};
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "pb-40 min-h-full transition-colors bg-[var(--bg-app)] text-[var(--text-primary)]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-gradient-to-b from-[#0F3826] to-[#14532D] text-white pb-3 shadow-md",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MobileStatusBar, { light: true }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2 px-3.5 pt-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScreenBackButton, { variant: "dark" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-center min-w-0 flex-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex items-center justify-center gap-1",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectSheetField, {
												title: "Select Surah",
												subtitle: "Jump to any of the 114 Surahs",
												ariaLabel: "Switch Surah",
												variant: "dark-pill",
												searchable: true,
												searchPlaceholder: "Search Surah name or number…",
												className: "max-w-[185px] sm:max-w-[225px]",
												value: String(selectedSurahNumber),
												onChange: (val) => {
													audioManager.stopAll();
													openSurahForReading(Number(val), 1);
												},
												options: ALL_114_SURAHS.map((s) => ({
													value: String(s.number),
													label: `${s.number}. ${s.nameTranslit}`,
													subtitle: `${s.nameEnglish} · ${s.nameArabic}`,
													badge: `${s.ayahCount} ayahs`
												}))
											})
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs text-emerald-200 tabular-nums truncate",
											children: [
												currentAyah?.mushafPage ? `Page ${currentAyah.mushafPage} · ` : "",
												"Juz ",
												currentAyah?.juzNumber || surahPayload?.meta.juz || 1,
												surahPayload?.offlineSourceType === "bundled_full" ? " · Bundled" : surahPayload?.offlineSourceType === "downloaded_idb" ? " · Saved Offline" : surahPayload?.offlineSourceType === "cached_idb" ? " · Cached" : surahPayload?.isPartialOfflineBundle ? " · Key Verses" : ""
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1 shrink-0",
										children: [
											surahPayload && surahPayload.offlineSourceType !== "bundled_full" && surahPayload.offlineSourceType !== "downloaded_idb" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: async () => {
													const res = await downloadSurahOffline(selectedSurahNumber);
													triggerToast(res.ok ? `Saved Surah ${selectedSurahNumber} on this device for offline reading` : res.error || "Unable to download Surah while offline");
													if (res.ok) setSurahReloadTick((t) => t + 1);
												},
												className: "w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-amber-300 transition",
												title: "Save full Surah on this device for offline reading",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HardDrive, { className: "w-4 h-4" })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: toggleAudioMute,
												"aria-pressed": isAudioMuted,
												className: `px-2.5 h-10 rounded-full flex items-center gap-1 text-xs font-extrabold border transition ${!isAudioMuted ? "bg-white/15 text-emerald-100 border-white/20 hover:bg-white/25" : "bg-rose-500/25 text-rose-200 border-rose-400/40"}`,
												title: isAudioMuted ? "Audio is Muted — Tap to Unmute" : "Audio Sound On — Tap to Mute",
												children: [!isAudioMuted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-3.5 h-3.5 text-amber-300" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, { className: "w-3.5 h-3.5 text-rose-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "hidden xs:inline",
													children: !isAudioMuted ? "Sound" : "Muted"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => {
													triggerSelectionHaptic();
													setReaderFocusMode(true);
												},
												className: "min-w-[40px] h-10 px-2.5 flex items-center justify-center gap-1 rounded-full border border-[#DFB958]/45 bg-[#082B1B]/80 hover:bg-white/20 text-[#FDE68A] text-xs font-extrabold transition active:scale-95",
												title: "Enter Distraction-Free Focus Mode",
												"aria-label": "Enter Focus Mode",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Maximize2, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "hidden xs:inline",
													children: "Focus"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setShowReaderControls(true),
												className: "w-10 h-10 flex items-center justify-center rounded-full border border-white/15 bg-white/10 hover:bg-white/20 transition",
												title: "Reader Settings, Qari Reciter & Appearance",
												"aria-label": "Open Reader Settings and Reciter Selector",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersHorizontal, { className: "w-4 h-4" })
											})
										]
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BottomSheet, {
							open: showReaderControls,
							onClose: () => setShowReaderControls(false),
							title: "Reader Settings & Reciter",
							subtitle: "Customize Arabic script size, Qari audio, playback speed, and appearance.",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-extrabold text-[var(--text-secondary)]",
											children: "Appearance"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemeModeSegmentedControl, {
											value: themeMode,
											onChange: setThemeMode,
											compact: true
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-extrabold text-[var(--text-primary)]",
											children: "Mushaf Script"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "inline-flex items-center gap-1 p-1 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)]",
											children: [{
												id: "uthmani",
												label: "Madani"
											}, {
												id: "indopak",
												label: "IndoPak"
											}].map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												"aria-pressed": adultScriptStyle === opt.id,
												onClick: () => setAdultScriptStyle(opt.id),
												className: `min-h-[34px] px-3 rounded-lg text-xs font-extrabold transition ${adultScriptStyle === opt.id ? "bg-[#14532D] text-amber-300" : "text-[var(--text-secondary)]"}`,
												children: opt.label
											}, opt.id))
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-extrabold text-[var(--text-primary)]",
											children: "Arabic Script Size"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex items-center gap-1.5",
											children: [
												1,
												2,
												3,
												4
											].map((scale) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => updateUser({ arabicFontScale: scale }),
												className: `min-w-[40px] min-h-[38px] px-2.5 rounded-xl font-extrabold text-xs border transition ${user.arabicFontScale === scale ? "bg-[#14532D] text-amber-300 border-[#14532D]" : "bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)]"}`,
												children: scale === 1 ? "A-" : scale === 4 ? "A+" : `${scale}x`
											}, scale))
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-extrabold text-[var(--text-primary)]",
											children: "Audio Speed"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex items-center gap-1.5",
											children: [
												.75,
												1,
												1.25,
												1.5
											].map((rate) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => updateUser({ playbackRate: rate }),
												className: `min-h-[38px] px-2.5 rounded-xl font-extrabold text-xs tabular-nums border transition ${(user.playbackRate || 1) === rate ? "bg-[#14532D] text-amber-300 border-[#14532D]" : "bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)]"}`,
												children: [rate, "x"]
											}, rate))
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-extrabold text-[var(--text-primary)]",
											children: "Qari Reciter"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "space-y-1.5",
											children: [
												{
													id: "Mishary Rashid Alafasy",
													edition: "ar.alafasy",
													style: "Murattal · Balanced pace"
												},
												{
													id: "Abdul Basit Abdus Samad",
													edition: "ar.abdulbasitmurattal",
													style: "Classic Murattal"
												},
												{
													id: "Abdur-Rahman as-Sudais",
													edition: "ar.abdurrahmaansudais",
													style: "Haramain · Clear articulation"
												},
												{
													id: "Mahmoud Khalil Al-Husary",
													edition: "ar.husary",
													style: "Tajweed teacher pace"
												}
											].map((qari) => {
												const selected = (user.reciterName || "Mishary Rashid Alafasy") === qari.id;
												return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => {
														updateUser({ reciterName: qari.id });
														triggerToast(`Reciter switched to ${qari.id}`);
													},
													className: `w-full min-h-[48px] px-3.5 py-2.5 rounded-2xl border text-left flex items-center justify-between gap-2 transition ${selected ? "bg-[#14532D] text-white border-[#D4AF37]" : "bg-[var(--bg-elevated)] text-[var(--text-primary)] border-[var(--border-subtle)] hover:border-[#14532D]/50"}`,
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-xs font-extrabold",
														children: qari.id
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: `text-[11px] ${selected ? "text-emerald-200" : "text-[var(--text-muted)]"}`,
														children: qari.style
													})] }), selected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4 text-amber-300 shrink-0" })]
												}, qari.id);
											})
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2 pt-2 border-t border-[var(--divider)]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-extrabold text-[var(--text-primary)]",
											children: "Offline Qari Audio"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[11px] text-[var(--text-muted)]",
											children: [
												"Save Surah ",
												selectedSurahNumber,
												" on device"
											]
										})] }), (() => {
											const activeReciterCfg = resolveReciterConfig(user.reciterName);
											const audioKey = `${activeReciterCfg.editionId}:${selectedSurahNumber}`;
											return storageMetrics.downloadedAudioKeys.includes(audioKey) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "px-3 py-1.5 rounded-xl bg-emerald-500/15 border border-emerald-500/35 text-emerald-700 dark:text-emerald-300 font-bold text-xs",
												children: "Saved Offline"
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												disabled: downloadingQariSurah,
												onClick: async () => {
													setDownloadingQariSurah(true);
													triggerToast(`Downloading ${activeReciterCfg.label} audio for Surah ${selectedSurahNumber}...`);
													const res = await audioDownloadManager.downloadSurahQariAudio({
														surahNumber: selectedSurahNumber,
														reciterName: activeReciterCfg.id
													});
													setDownloadingQariSurah(false);
													triggerToast(res.ok ? `Saved ${activeReciterCfg.label} audio for Surah ${selectedSurahNumber} offline!` : res.error || "Could not download Qari audio.");
												},
												className: "min-h-[40px] px-3.5 rounded-xl bg-amber-400 text-emerald-950 font-extrabold text-xs flex items-center gap-1.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: downloadingQariSurah ? "Downloading…" : "Download" })]
											});
										})()]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2 pt-2 border-t border-[var(--divider)]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-extrabold text-[var(--text-primary)]",
											children: "Repeat Current Ayah"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => {
												const nextRepeat = !repeatAyah;
												setRepeatAyah(nextRepeat);
												audioManager.setRepeatEnabled(nextRepeat);
												triggerToast(nextRepeat ? "Repeat Ayah: ON" : "Repeat Ayah: OFF");
											},
											className: `min-h-[40px] px-3.5 rounded-xl font-extrabold text-xs border transition ${repeatAyah ? "bg-[#14532D] text-amber-200 border-[#14532D]" : "bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)]"}`,
											children: repeatAyah ? "Loop ON" : "Loop OFF"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2 pt-2 border-t border-[var(--divider)]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-extrabold text-[var(--text-primary)]",
											children: "Translation Display"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setShowTranslation(!showTranslation),
											className: `min-h-[40px] px-3.5 rounded-xl font-extrabold text-xs border transition ${showTranslation ? "bg-[#14532D] text-amber-200 border-[#14532D]" : "bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)]"}`,
											children: showTranslation ? "Shown" : "Hidden"
										})]
									})
								]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BottomSheet, {
							open: ayahJumperOpen,
							onClose: () => setAyahJumperOpen(false),
							title: "Jump to Ayah",
							subtitle: surahPayload ? `${surahPayload.meta.nameTranslit} · ${surahPayload.ayahs.length} Ayahs available` : "Select an Ayah number",
							children: surahPayload && surahPayload.ayahs.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
										onSubmit: (e) => {
											e.preventDefault();
											const requested = Number.parseInt(ayahJumpInput, 10);
											if (!Number.isFinite(requested)) return;
											const exactIdx = surahPayload.ayahs.findIndex((a) => a.numberInSurah === requested);
											if (exactIdx >= 0) {
												triggerSelectionHaptic();
												jumpToAyahIndex(exactIdx);
												setAyahJumperOpen(false);
											} else triggerToast(`Ayah ${requested} is outside the loaded range (1–${surahPayload.ayahs[surahPayload.ayahs.length - 1]?.numberInSurah || surahPayload.meta.ayahCount})`);
										},
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "number",
											inputMode: "numeric",
											min: 1,
											max: surahPayload.meta.ayahCount,
											value: ayahJumpInput,
											onChange: (e) => setAyahJumpInput(e.target.value),
											placeholder: `Enter Ayah (1–${surahPayload.meta.ayahCount})`,
											className: "flex-1 min-h-[46px] rounded-xl ilmizo-input px-3.5 text-sm font-bold tabular-nums"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "submit",
											className: "min-h-[46px] px-5 rounded-xl bg-[#14532D] text-[#FDE68A] text-xs font-extrabold active:scale-95 transition",
											children: "Go"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap gap-1.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => {
													triggerSelectionHaptic();
													jumpToAyahIndex(0);
													setAyahJumperOpen(false);
												},
												className: "min-h-[36px] px-3 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-xs font-bold text-[var(--text-primary)] hover:border-[#14532D]/40 transition",
												children: "Ayah 1"
											}),
											surahPayload.meta.number === 2 && surahPayload.ayahs.some((a) => a.numberInSurah === 255) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => {
													const idx = surahPayload.ayahs.findIndex((a) => a.numberInSurah === 255);
													if (idx >= 0) {
														triggerSelectionHaptic();
														jumpToAyahIndex(idx);
														setAyahJumperOpen(false);
													}
												},
												className: "min-h-[36px] px-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300/60 dark:border-amber-400/30 text-xs font-extrabold text-amber-900 dark:text-amber-200 transition",
												children: "255 · Ayat al-Kursi"
											}),
											surahPayload.meta.number === 18 && surahPayload.ayahs.some((a) => a.numberInSurah === 10) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => {
													const idx = surahPayload.ayahs.findIndex((a) => a.numberInSurah === 10);
													if (idx >= 0) {
														triggerSelectionHaptic();
														jumpToAyahIndex(idx);
														setAyahJumperOpen(false);
													}
												},
												className: "min-h-[36px] px-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-700/40 text-xs font-bold text-[#14532D] dark:text-emerald-200 transition",
												children: "Ayah 10 · First 10"
											}),
											surahPayload.ayahs.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => {
													triggerSelectionHaptic();
													jumpToAyahIndex(surahPayload.ayahs.length - 1);
													setAyahJumperOpen(false);
												},
												className: "min-h-[36px] px-3 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-xs font-bold text-[var(--text-primary)] hover:border-[#14532D]/40 transition",
												children: [
													"Last Ayah (",
													surahPayload.ayahs[surahPayload.ayahs.length - 1]?.numberInSurah,
													")"
												]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-5 sm:grid-cols-6 gap-2 max-h-60 overflow-y-auto pr-0.5",
										children: surahPayload.ayahs.map((ayah, idx) => {
											return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => {
													triggerSelectionHaptic();
													jumpToAyahIndex(idx);
													setAyahJumperOpen(false);
												},
												className: `min-h-[44px] rounded-xl text-xs font-extrabold tabular-nums transition active:scale-95 border ${idx === activeAyahIdx ? "bg-[#14532D] text-[#FDE68A] border-[#D4AF37] shadow-xs" : "bg-[var(--bg-elevated)] text-[var(--text-primary)] border-[var(--border-subtle)] hover:border-[#14532D]/40"}`,
												children: ayah.numberInSurah
											}, ayah.numberInSurah);
										})
									})
								]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "p-3.5",
							children: loadingSurah ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-3",
								"aria-busy": "true",
								"aria-label": "Loading Surah",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SkeletonList, { count: 4 })
							}) : surahPayload && (surahPayload.offlineUnavailable || surahPayload.ayahs.length === 0) ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: `rounded-3xl border-2 border-[#D4AF37] p-6 text-center shadow-md space-y-4 ${user.darkMode ? "bg-[#0B291C] text-white" : "bg-[#FFFDF7] text-slate-900"}`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-12 h-12 rounded-2xl bg-amber-400/20 border border-[#D4AF37] flex items-center justify-center mx-auto text-amber-500",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-6 h-6" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "inline-block px-3 py-0.5 rounded-full bg-amber-500/15 border border-amber-400/40 text-[11px] font-extrabold uppercase tracking-wider text-amber-600 dark:text-amber-300",
												children: "Offline Mode — Not Saved on Device"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
												className: "text-lg font-extrabold",
												children: [
													"Surah ",
													surahPayload.meta.number,
													": ",
													surahPayload.meta.nameTranslit,
													" (",
													surahPayload.meta.nameEnglish,
													")"
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: `text-xs leading-relaxed max-w-xs mx-auto ${user.darkMode ? "text-emerald-100/90" : "text-slate-600"}`,
												children: [
													"Surah ",
													surahPayload.meta.nameTranslit,
													" (",
													surahPayload.meta.ayahCount,
													" Ayahs) has not been downloaded to your offline storage yet. Connect to the internet once to cache its verified Uthmani text and audio."
												]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-col sm:flex-row gap-2 justify-center pt-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setSurahReloadTick((t) => t + 1),
											className: "px-4 py-2.5 rounded-xl bg-[#14532D] text-white text-xs font-extrabold shadow-xs hover:bg-emerald-800 transition",
											children: "Retry Connection"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setAdultRoute("quran_list"),
											className: "px-4 py-2.5 rounded-xl bg-amber-400 text-emerald-950 text-xs font-extrabold shadow-xs hover:bg-amber-300 transition",
											children: "Browse Offline-Ready Surahs"
										})]
									})
								]
							}) : surahPayload && currentAyah && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									role: "tablist",
									"aria-label": "Quran Reading Mode",
									className: "grid grid-cols-3 gap-1.5 p-1 rounded-2xl border bg-[var(--bg-surface)] border-[var(--border-subtle)] shadow-2xs",
									children: [
										{
											id: "card",
											label: "Card View"
										},
										{
											id: "mushaf",
											label: "Mushaf Mode"
										},
										{
											id: "study",
											label: "Study View"
										}
									].map((tab) => {
										const active = readerViewMode === tab.id;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											role: "tab",
											"aria-selected": active,
											onClick: () => handleChangeReaderViewMode(tab.id),
											className: `min-h-[44px] rounded-xl text-xs font-extrabold transition ${active ? "bg-[#14532D] text-amber-300 shadow-2xs" : "text-[var(--text-secondary)] hover:bg-emerald-500/10"}`,
											children: tab.label
										}, tab.id);
									})
								}), readerViewMode === "mushaf" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuranMushafView, {
									surahPayload,
									activeAyahNumber: currentAyah.numberInSurah,
									arabicFontScale: user.arabicFontScale || 2,
									darkMode: user.darkMode,
									language,
									onSelectAyah: (ayahNum) => {
										const idx = surahPayload.ayahs.findIndex((a) => a.numberInSurah === ayahNum);
										if (idx >= 0) setActiveAyahIdx(idx);
										recordVerseRead(surahPayload.meta.number, ayahNum);
									},
									onPlayAyahAudio: (ayah) => playQuranAyahAudio(surahPayload.meta.number, ayah.numberInSurah, ayah.globalNumber),
									onToggleBookmarkAyah: (ayah) => {
										toggleBookmark({
											surahNumber: surahPayload.meta.number,
											surahName: surahPayload.meta.nameTranslit,
											ayahNumber: ayah.numberInSurah,
											arabicSnippet: ayah.arabicUthmani.slice(0, 64)
										});
										triggerToast(`Updated bookmark for ${surahPayload.meta.nameTranslit} ${surahPayload.meta.number}:${ayah.numberInSurah}`);
									},
									isAyahBookmarked: (ayahNum) => bookmarks.some((b) => b.surahNumber === surahPayload.meta.number && b.ayahNumber === ayahNum),
									onNavigateToSurahAyah: (nextSurah, nextAyah) => openSurahForReading(nextSurah, nextAyah),
									onCreateReminderCard: (ayah) => openAyahInReminderStudio(ayah, surahPayload.meta),
									onToast: triggerToast
								}) : readerViewMode === "study" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-3 flex flex-wrap items-center justify-between gap-2 text-xs",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-extrabold text-[#14532D] dark:text-amber-300",
											children: [
												"Study View · ",
												surahPayload.meta.nameTranslit,
												" (",
												surahPayload.ayahs.length,
												" Ayahs)"
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex items-center gap-1 bg-[var(--bg-subtle)] p-0.5 rounded-xl border border-[var(--border-subtle)]",
											children: [{
												id: "uthmani",
												label: "Madani"
											}, {
												id: "indopak",
												label: "IndoPak"
											}].map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												"aria-pressed": adultScriptStyle === opt.id,
												onClick: () => setAdultScriptStyle(opt.id),
												className: `min-h-[32px] px-2.5 rounded-lg text-[11px] font-extrabold transition ${adultScriptStyle === opt.id ? "bg-[#14532D] text-amber-300" : "text-[var(--text-secondary)]"}`,
												children: opt.label
											}, opt.id))
										})]
									}), surahPayload.ayahs.slice(0, Math.max(40, activeAyahIdx + 12)).map((ayah) => {
										const saved = bookmarks.some((b) => b.surahNumber === surahPayload.meta.number && b.ayahNumber === ayah.numberInSurah);
										const isReciting = isAdultAyahHighlighted(ayah.numberInSurah);
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											ref: registerAdultAyahElement(ayah.numberInSurah),
											"data-study-ayah": ayah.numberInSurah,
											className: `rounded-3xl border p-4 space-y-2.5 shadow-2xs transition-all duration-300 ${isReciting ? "ilmizo-ayah-playing bg-amber-50/70 dark:bg-emerald-950/70 text-[var(--text-primary)]" : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)]"}`,
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center justify-between gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center gap-2",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "text-xs font-extrabold text-amber-700 dark:text-amber-300 tabular-nums",
															children: [
																surahPayload.meta.number,
																":",
																ayah.numberInSurah
															]
														}), isReciting && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "px-2 py-0.5 rounded-full bg-amber-400/25 border border-amber-400/60 text-[11px] font-extrabold text-amber-900 dark:text-amber-200 inline-flex items-center gap-1",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Reciting" })]
														})]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center gap-1.5",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
															type: "button",
															onClick: () => playQuranAyahAudio(surahPayload.meta.number, ayah.numberInSurah, ayah.globalNumber),
															className: `min-h-[40px] px-3 rounded-xl text-xs font-extrabold inline-flex items-center gap-1 transition ${isReciting ? "bg-amber-400 text-emerald-950" : "bg-[#14532D] text-white"}`,
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: `w-3.5 h-3.5 ${isReciting ? "text-emerald-950" : "text-amber-300"}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isReciting ? "Playing" : "Play" })]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookmarkPopButton, {
															saved,
															onToggle: () => toggleBookmark({
																surahNumber: surahPayload.meta.number,
																surahName: surahPayload.meta.nameTranslit,
																ayahNumber: ayah.numberInSurah,
																arabicSnippet: ayah.arabicUthmani.slice(0, 64)
															})
														})]
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													dir: "rtl",
													lang: "ar",
													className: `${getArabicScriptFontClass(adultScriptStyle)} text-2xl sm:text-3xl text-right`,
													children: formatAyahTextForScript(ayah.arabicUthmani, adultScriptStyle)
												}),
												ayah.transliteration && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs italic text-emerald-800 dark:text-emerald-200",
													children: ayah.transliteration
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-sm leading-relaxed",
													children: resolveText(ayah.translations, ayah.translations.en)
												}),
												ayah.tafsirBrief && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-xs text-slate-600 dark:text-emerald-100/80 border-t border-slate-100 dark:border-white/10 pt-2",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Brief Tafsir:" }),
														" ",
														ayah.tafsirBrief
													]
												})
											]
										}, ayah.numberInSurah);
									})]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									ref: registerAdultAyahElement(currentAyah.numberInSurah),
									"data-card-ayah": currentAyah.numberInSurah,
									onTouchStart: (e) => {
										const touch = e.touches[0];
										if (touch) cardSwipeStartRef.current = {
											x: touch.clientX,
											y: touch.clientY
										};
									},
									onTouchEnd: (e) => {
										const start = cardSwipeStartRef.current;
										cardSwipeStartRef.current = null;
										const touch = e.changedTouches[0];
										if (!start || !touch) return;
										const dx = touch.clientX - start.x;
										const dy = touch.clientY - start.y;
										if (Math.abs(dx) >= 56 && Math.abs(dx) > Math.abs(dy) * 1.5) {
											if (dx < 0 && activeAyahIdx < surahPayload.ayahs.length - 1) {
												triggerLightHaptic();
												jumpToAyahIndex(activeAyahIdx + 1);
											} else if (dx > 0 && activeAyahIdx > 0) {
												triggerLightHaptic();
												jumpToAyahIndex(activeAyahIdx - 1);
											}
										}
									},
									className: `rounded-3xl border p-3.5 sm:p-4 shadow-sm space-y-3.5 relative overflow-hidden transition-all duration-300 ${isAdultAyahHighlighted(currentAyah.numberInSurah) ? "ilmizo-ayah-playing border-[#D4AF37]" : "border-[var(--border-subtle)]"} ${user.darkMode ? "bg-[#0B291C] text-white" : "bg-[var(--bg-surface)] text-slate-900"}`,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: `rounded-2xl border px-3 py-3 text-center space-y-2 ${user.darkMode ? "bg-gradient-to-b from-[#113626] to-[#0A2318] border-amber-400/25" : "bg-gradient-to-b from-[#FBF6E8] to-[#FFFDF9] border-[#E6D5A7]"}`,
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center justify-between gap-2 pb-1.5 border-b border-amber-500/15 text-[11px] font-bold",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "text-[#14532D] dark:text-amber-300 tracking-wide uppercase tabular-nums",
														children: [
															"Surah ",
															surahPayload.meta.number,
															" · Juz ",
															currentAyah.juzNumber || surahPayload.meta.juz
														]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														onClick: () => {
															triggerSelectionHaptic();
															setAyahJumpInput(String(currentAyah.numberInSurah));
															setAyahJumperOpen(true);
														},
														className: "inline-flex items-center gap-1 rounded-lg px-2 py-0.5 text-[11px] font-extrabold text-[#14532D] dark:text-amber-200 hover:bg-emerald-950/10 dark:hover:bg-white/10 transition tabular-nums",
														"aria-label": "Open Quick Ayah Jumper",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
															"Ayah ",
															currentAyah.numberInSurah,
															" of ",
															surahPayload.meta.ayahCount
														] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-3 h-3 opacity-70" })]
													})]
												}),
												surahPayload.meta.number !== 1 && surahPayload.meta.number !== 9 && currentAyah.numberInSurah === 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													dir: "rtl",
													className: `font-arabic text-xl font-bold pt-0.5 ${user.darkMode ? "text-amber-200" : "text-emerald-950"}`,
													children: "بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InteractiveTajweedAyahView, {
													ayah: currentAyah,
													surahNumber: surahPayload.meta.number,
													fontScaleClass,
													darkMode: user.darkMode,
													compactHeader: true,
													onPlayAyahAudio: () => playQuranAyahAudio(surahPayload.meta.number, currentAyah.numberInSurah, currentAyah.globalNumber)
												})
											]
										}),
										showTranslation && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-2 text-left",
											children: [currentAyah.transliteration && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: `rounded-xl px-3 py-2 text-xs font-semibold italic leading-relaxed ${user.darkMode ? "bg-white/5 text-emerald-200" : "bg-emerald-950/[0.04] text-emerald-900"}`,
												children: currentAyah.transliteration
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: `text-[15px] leading-relaxed px-0.5 ${user.darkMode ? "text-emerald-50" : "text-slate-800"}`,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
													className: "tabular-nums mr-1.5 text-[#14532D] dark:text-amber-300",
													children: [currentAyah.numberInSurah, "."]
												}), resolveText(currentAyah.translations, currentAyah.translations.en)]
											})]
										}),
										(() => {
											const verseNoteCount = personalNotes.filter((n) => n.surahNumber === surahPayload.meta.number && n.ayahNumber === currentAyah.numberInSurah || n.surahReference?.includes(`${surahPayload.meta.number}:${currentAyah.numberInSurah}`)).length;
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between gap-1.5 pt-2 border-t border-[var(--divider)]",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-1.5 flex-wrap",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
															type: "button",
															onClick: () => setShowTafsir(!showTafsir),
															className: `min-h-[38px] px-2.5 rounded-xl text-xs font-extrabold inline-flex items-center gap-1.5 border transition active:scale-95 ${showTafsir ? "bg-[#14532D] text-amber-300 border-[#14532D]" : "bg-[var(--bg-elevated)] text-[var(--text-primary)] border-[var(--border-subtle)]"}`,
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("tafsir") })]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
															type: "button",
															onClick: () => {
																toggleBookmark({
																	surahNumber: surahPayload.meta.number,
																	surahName: surahPayload.meta.nameTranslit,
																	ayahNumber: currentAyah.numberInSurah,
																	arabicSnippet: currentAyah.arabicUthmani
																});
																triggerToast(isBookmarked ? "Removed verse bookmark" : `Bookmarked ${surahPayload.meta.nameTranslit} ${surahPayload.meta.number}:${currentAyah.numberInSurah}`);
															},
															className: `min-h-[38px] px-2.5 rounded-xl text-xs font-extrabold inline-flex items-center gap-1.5 border transition active:scale-95 ${isBookmarked ? "bg-amber-400/25 text-amber-900 dark:text-amber-200 border-amber-400/60" : "bg-[var(--bg-elevated)] text-[var(--text-primary)] border-[var(--border-subtle)]"}`,
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bookmark, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isBookmarked ? t("saved") : t("bookmark") })]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
															type: "button",
															onClick: () => setShowVerseNotes(!showVerseNotes),
															className: `min-h-[38px] px-2.5 rounded-xl text-xs font-extrabold inline-flex items-center gap-1.5 border transition active:scale-95 tabular-nums ${showVerseNotes ? "bg-[#14532D] text-amber-300 border-[#14532D]" : "bg-[var(--bg-elevated)] text-[var(--text-primary)] border-[var(--border-subtle)]"}`,
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Notes", verseNoteCount > 0 ? ` (${verseNoteCount})` : ""] })]
														})
													]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-1 shrink-0",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														onClick: () => openAyahInReminderStudio(currentAyah, surahPayload.meta),
														title: "Create Shareable Reminder Card",
														"aria-label": "Create Shareable Reminder Card",
														className: "w-9 h-9 rounded-xl bg-amber-400/20 hover:bg-amber-400/35 text-amber-900 dark:text-amber-200 border border-amber-400/45 flex items-center justify-center transition active:scale-95",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4" })
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														onClick: () => handleCopyText(`${currentAyah.arabicUthmani}\n"${resolveText(currentAyah.translations, currentAyah.translations.en)}"\n— Quran ${surahPayload.meta.nameTranslit} (${surahPayload.meta.number}:${currentAyah.numberInSurah})`, `Copied ${surahPayload.meta.nameTranslit} ${surahPayload.meta.number}:${currentAyah.numberInSurah}`),
														title: "Share / Copy Ayah",
														"aria-label": "Share or Copy Ayah",
														className: "w-9 h-9 rounded-xl bg-[var(--bg-elevated)] hover:bg-emerald-950/10 text-[var(--text-primary)] border border-[var(--border-subtle)] flex items-center justify-center transition active:scale-95",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { className: "w-4 h-4" })
													})]
												})]
											});
										})(),
										showTafsir && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: `rounded-2xl border p-3 text-xs space-y-1 ${user.darkMode ? "bg-black/30 border-emerald-700/40 text-emerald-100" : "bg-emerald-950/[0.04] border-emerald-900/15 text-slate-700"}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "font-bold text-amber-600 dark:text-amber-400",
												children: "Tafsir & Reflection"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "leading-relaxed",
												children: currentAyah.tafsirBrief
											})]
										}),
										showVerseNotes && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)] p-3 text-xs space-y-2.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
												onSubmit: (e) => {
													e.preventDefault();
													if (!newVerseNoteBody.trim()) return;
													addPersonalNote(`${surahPayload.meta.nameTranslit} ${surahPayload.meta.number}:${currentAyah.numberInSurah}`, newVerseNoteBody.trim(), `${surahPayload.meta.nameTranslit} ${surahPayload.meta.number}:${currentAyah.numberInSurah}`, surahPayload.meta.number, currentAyah.numberInSurah);
													setNewVerseNoteBody("");
													triggerToast("Saved reflection note for this Ayah");
												},
												className: "flex gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "text",
													value: newVerseNoteBody,
													onChange: (e) => setNewVerseNoteBody(e.target.value),
													placeholder: `Write a personal reflection on ${surahPayload.meta.nameTranslit} ${surahPayload.meta.number}:${currentAyah.numberInSurah}...`,
													className: "flex-1 rounded-xl ilmizo-input px-3 py-2 text-xs"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "submit",
													className: "px-3.5 py-2 rounded-xl bg-[#14532D] text-white font-extrabold text-xs shrink-0",
													children: "Save"
												})]
											}), personalNotes.filter((n) => n.surahNumber === surahPayload.meta.number && n.ayahNumber === currentAyah.numberInSurah || n.surahReference?.includes(`${surahPayload.meta.number}:${currentAyah.numberInSurah}`)).map((note) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-2.5 flex items-start justify-between gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "font-bold text-[#14532D] dark:text-amber-300 text-[11px]",
													children: [
														note.surahReference || note.title,
														" · ",
														note.createdAt
													]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[var(--text-secondary)] mt-0.5",
													children: note.body
												})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => deletePersonalNote(note.id),
													className: "text-[var(--text-muted)] hover:text-rose-500 p-1",
													title: "Delete Note",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" })
												})]
											}, note.id))]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2.5 pt-1",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													disabled: activeAyahIdx === 0,
													"aria-label": "Previous Ayah",
													onClick: () => {
														triggerLightHaptic();
														jumpToAyahIndex(activeAyahIdx - 1);
													},
													className: "min-h-[44px] px-3.5 rounded-2xl bg-[var(--bg-elevated)] hover:bg-emerald-950/10 border border-[var(--border-subtle)] disabled:opacity-35 inline-flex items-center gap-1.5 text-xs font-extrabold text-[var(--text-primary)] transition active:scale-95 shrink-0",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Prev" })]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => {
														triggerSelectionHaptic();
														setAyahJumpInput(String(currentAyah.numberInSurah));
														setAyahJumperOpen(true);
													},
													className: "flex-1 min-h-[44px] px-2 rounded-2xl hover:bg-[var(--bg-elevated)] text-center space-y-1 min-w-0 transition",
													"aria-label": "Jump to any Ayah in this Surah",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "h-1.5 rounded-full bg-emerald-100 dark:bg-white/15 overflow-hidden",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "h-full bg-[#14532D] dark:bg-amber-400 rounded-full transition-all",
															style: { width: `${(activeAyahIdx + 1) / Math.max(1, surahPayload.ayahs.length) * 100}%` }
														})
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-[11px] font-bold tabular-nums text-[var(--text-muted)] truncate",
														children: [
															"Ayah ",
															currentAyah.numberInSurah,
															" / ",
															surahPayload.meta.ayahCount,
															" · Tap to jump"
														]
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													disabled: activeAyahIdx >= surahPayload.ayahs.length - 1,
													"aria-label": "Next Ayah",
													onClick: () => {
														triggerLightHaptic();
														jumpToAyahIndex(activeAyahIdx + 1);
													},
													className: "min-h-[44px] px-3.5 rounded-2xl bg-[#14532D] hover:bg-emerald-800 text-white disabled:opacity-35 inline-flex items-center gap-1.5 text-xs font-extrabold transition active:scale-95 shrink-0",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Next" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "w-4 h-4" })]
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded-2xl border p-3 space-y-2.5 bg-[var(--bg-elevated)] border-[var(--border-subtle)]",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: `text-xs font-extrabold ${user.darkMode ? "text-white" : "text-slate-900"}`,
													children: "AI Tajweed & Harakat Coach"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: `text-[11px] tabular-nums ${user.darkMode ? "text-emerald-200" : "text-slate-600"}`,
													children: (() => {
														const q = canUseAiTajweedCheck(user, getLocalDateKeyWithOffset(0, /* @__PURE__ */ new Date()));
														return q.limit === null ? "Unlimited Ayah checks active" : `${q.remaining}/${q.limit} free checks left today`;
													})()
												})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => setShowAdultTajweedCoach((prev) => !prev),
													className: "px-3 min-h-[40px] rounded-xl bg-[#14532D] text-white text-xs font-extrabold flex items-center gap-1.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "w-3.5 h-3.5 text-amber-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: showAdultTajweedCoach ? "Hide Mic" : "Check Recitation" })]
												})]
											}), showAdultTajweedCoach && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-2.5 pt-1 border-t border-emerald-950/10",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex flex-wrap items-center gap-2",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																type: "button",
																onClick: () => void handleToggleAdultMic(),
																className: `px-3.5 min-h-[44px] rounded-xl text-xs font-extrabold flex items-center gap-1.5 transition ${adultMicActive ? "bg-rose-600 text-white" : "bg-[#22C55E] text-emerald-950"}`,
																children: adultMicActive ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Square, { className: "w-3.5 h-3.5 fill-current" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Stop Recording" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Recite Ayah" })] })
															}),
															adultRecUrl && !adultMicActive && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																type: "button",
																onClick: () => audioManager.playAudioUrl({
																	id: `adult-rec-${currentAyah.numberInSurah}`,
																	url: adultRecUrl
																}),
																className: "px-3 min-h-[44px] rounded-xl bg-amber-100 text-amber-950 text-xs font-extrabold flex items-center gap-1.5",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Play Mine" })]
															}),
															adultHasBlob && !adultMicActive && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																type: "button",
																disabled: adultTajweedLoading,
																onClick: () => void handleRunAdultAiTajweed(currentAyah.arabicUthmani, currentAyah.transliteration),
																className: "px-3.5 min-h-[44px] rounded-xl bg-[#14532D] hover:bg-emerald-800 disabled:opacity-60 text-white text-xs font-extrabold flex items-center gap-1.5",
																children: adultTajweedLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-3.5 h-3.5 animate-spin text-amber-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Analyzing…" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5 text-amber-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Analyze Tajweed" })] })
															})
														]
													}),
													adultTajweedError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-xs font-semibold text-rose-600",
														children: adultTajweedError
													}),
													adultTajweedResult && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "rounded-xl bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-subtle)] p-3 space-y-2.5",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "flex items-center justify-between gap-2",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "text-xs font-extrabold text-[#14532D] dark:text-amber-300",
																	children: adultTajweedResult.accuracyLabel
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																	className: "text-sm font-black tabular-nums text-[#14532D] dark:text-emerald-300",
																	children: [adultTajweedResult.overallScore, "%"]
																})]
															}),
															adultTajweedResult.wordFeedback.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																dir: "rtl",
																className: "flex flex-wrap gap-1.5",
																children: adultTajweedResult.wordFeedback.map((wf, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																	className: `rounded-xl border px-2 py-1 text-center ${wf.status === "correct" ? "bg-emerald-50 dark:bg-emerald-900/40 border-emerald-300 dark:border-emerald-700 text-emerald-950 dark:text-emerald-100" : wf.status === "harakat_issue" ? "bg-amber-50 dark:bg-amber-900/30 border-amber-300 dark:border-amber-700 text-amber-950 dark:text-amber-100" : "bg-rose-50 dark:bg-rose-900/30 border-rose-300 dark:border-rose-700 text-rose-900 dark:text-rose-100"}`,
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																		className: "font-arabic text-lg font-bold",
																		children: wf.word
																	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																		dir: "ltr",
																		className: "text-[11px] font-semibold",
																		children: wf.note
																	})]
																}, `${wf.word}-${idx}`))
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																className: "text-xs font-semibold text-[var(--text-primary)]",
																children: adultTajweedResult.feedbackSummary
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																className: "text-xs font-bold text-[#14532D] dark:text-emerald-300",
																children: ["Makhraj Tip: ", adultTajweedResult.makhrajTip]
															})
														]
													})
												]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VerifiedSourceFooter, {
											source: surahPayload.verification.source,
											reference: surahPayload.verification.reference,
											reviewer: surahPayload.verification.reviewer
										})
									]
								})]
							})
						}),
						!loadingSurah && surahPayload && !surahPayload.offlineUnavailable && surahPayload.ayahs.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuranAdvancedAudioPlayerBar, {
							floatingDock: true,
							surahPayload,
							activeAyahIdx,
							onSelectAyahIdx: (idx) => setActiveAyahIdx(idx),
							onTriggerToast: triggerToast
						})
					]
				});
			}
			case "hifz": {
				const completedCount = hifzPlans.filter((p) => p.status === "completed").length;
				const pct = Math.round(completedCount / 114 * 100);
				const totalMemorizedAyahs = hifzPlans.reduce((acc, p) => acc + p.memorizedAyahs, 0);
				const totalRevisionsLogged = revisionItems.reduce((acc, r) => acc + r.attemptsCount, 0);
				const adultPlusUnlocked = isAdultPlusActive(user);
				const wordByWordUnlocked = canAccessWordByWordHifzStudio(user);
				const defaultHifzSurahs = /* @__PURE__ */ new Set([
					1,
					2,
					3,
					4,
					67,
					103,
					108,
					109,
					110,
					112,
					113,
					114
				]);
				const customHifzCount = hifzPlans.filter((p) => !defaultHifzSurahs.has(p.surahNumber)).length;
				const toggleRevealCard = (id) => {
					setRevealedCardIds((prev) => prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]);
				};
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "pb-24 bg-[var(--bg-app)] text-[var(--text-primary)] min-h-full transition-colors",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-gradient-to-b from-[#0F3826] to-[#14532D] text-white rounded-b-[28px] pb-4 shadow-md",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MobileStatusBar, { light: true }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between px-4 pt-1 pb-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScreenBackButton, { variant: "dark" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
										className: "text-lg font-extrabold",
										children: "Hifz Mastery"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											setActiveRecallBlur(!activeRecallBlur);
											setRevealedCardIds([]);
											triggerToast(!activeRecallBlur ? "Active Recall Blur ON: Tap blurred Arabic to test memory" : "Active Recall Blur OFF");
										},
										className: `px-3 h-9 rounded-full flex items-center gap-1 text-xs font-extrabold border transition ${activeRecallBlur ? "bg-amber-400 text-emerald-950 border-amber-300" : "bg-white/10 text-amber-300 border-white/15"}`,
										title: "Toggle Active Recall Blur",
										children: [activeRecallBlur ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: activeRecallBlur ? "Blur ON" : "Recall" })]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mx-4 grid grid-cols-3 gap-1.5 bg-black/25 p-1 rounded-full",
								children: [
									"My Hifz",
									"Revision",
									"Stats"
								].map((tName) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setHifzTab(tName),
									className: `min-h-[38px] py-1.5 rounded-full text-xs font-extrabold transition ${hifzTab === tName ? "bg-amber-400 text-emerald-950 shadow-xs" : "text-emerald-100 hover:bg-white/10"}`,
									children: tName
								}, tName))
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "px-4 pt-4 space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NamazSurahMasteryCard, {
								onPracticeWithAiCoach: (surahNum) => setHomeRecitationModal({
									open: true,
									surahNumber: surahNum
								}),
								onToast: triggerToast
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-3xl bg-[var(--bg-surface)] p-4 shadow-xs border border-[var(--border-subtle)] space-y-3.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2 min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-sm font-extrabold text-[var(--text-primary)]",
													children: "Progress Overview"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs text-[var(--text-secondary)]",
													children: "Spaced-repetition review schedule"
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(InfoDisclosure, {
												label: "SRS Info",
												sheetTitle: "How Hifz Spaced Repetition Works",
												sheetSubtitle: "Honest self-assessment scheduling stored privately on your device.",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Ilmizo uses a self-assessment spaced-repetition schedule (not automated AI recitation grading). After reciting from memory, rate your own fluency:" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
														className: "list-disc pl-5 space-y-1",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Needs Work:" }), " Reschedules review in 1 day."] }),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Good:" }), " Expands interval by ×1.8."] }),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Fluent:" }), " Expands interval by ×2.5."] })
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "All Hifz plans and revision attempts stay 100% private on this device with zero cloud tracking." })
												]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1.5 shrink-0",
											children: [canUndoHifz && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => {
													undoLastHifzAction();
													triggerToast("Undid last Hifz change");
												},
												className: "min-h-[36px] text-xs font-extrabold text-amber-900 dark:text-amber-200 bg-amber-100 dark:bg-amber-500/20 border border-amber-300 dark:border-amber-400/40 px-2.5 py-1 rounded-full flex items-center gap-1",
												title: "Undo last Hifz action",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Undo" })]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => setShowNewHifzForm(!showNewHifzForm),
												className: "min-h-[36px] text-xs font-extrabold text-[#14532D] dark:text-emerald-200 bg-emerald-50 dark:bg-emerald-900/40 border border-emerald-200 dark:border-emerald-700/50 px-3 py-1 rounded-full flex items-center gap-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: showNewHifzForm ? "Close" : "Add Plan" })]
											})]
										})]
									}),
									showNewHifzForm && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
										onSubmit: (e) => {
											e.preventDefault();
											if (!hifzPlans.some((p) => p.surahNumber === newHifzSurahNum) && !canAddCustomHifzPlan(user, customHifzCount)) {
												openAdultPaywall(`Free plan includes 12 starter Surahs + 1 custom Surah plan. Unlock unlimited custom Hifz targets across all 114 Surahs with Adult Quran Plus (₹99/yr).`);
												return;
											}
											addHifzPlan(newHifzSurahNum, newHifzDailyTarget, `Ayahs ${newHifzStartAyah}-${newHifzEndAyah}`);
											setShowNewHifzForm(false);
											const sMeta = ALL_114_SURAHS.find((s) => s.number === newHifzSurahNum);
											triggerToast(`Saved ${sMeta?.nameTranslit || "Surah"} (Ayahs ${newHifzStartAyah}-${newHifzEndAyah}) to Hifz Plan`);
										},
										className: "rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-3.5 space-y-2.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs font-extrabold text-[var(--text-primary)]",
												children: "Create / Update Surah & Ayah Range Target"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "grid grid-cols-1 sm:grid-cols-2 gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectSheetField, {
													title: "Select Surah for Hifz Plan",
													ariaLabel: "Hifz Surah",
													variant: "compact",
													searchable: true,
													searchPlaceholder: "Search Surah…",
													className: "w-full",
													value: String(newHifzSurahNum),
													onChange: (val) => {
														const sNum = Number(val);
														setNewHifzSurahNum(sNum);
														const meta = ALL_114_SURAHS.find((s) => s.number === sNum);
														setNewHifzStartAyah(1);
														setNewHifzEndAyah(meta?.ayahCount || 7);
													},
													options: ALL_114_SURAHS.map((s) => ({
														value: String(s.number),
														label: `${s.number}. ${s.nameTranslit}`,
														subtitle: s.nameEnglish,
														badge: `${s.ayahCount} ayahs`
													}))
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectSheetField, {
													title: "Daily Memorization Target",
													ariaLabel: "Daily Ayah target",
													variant: "compact",
													className: "w-full",
													value: String(newHifzDailyTarget),
													onChange: (val) => setNewHifzDailyTarget(Number(val)),
													options: [
														{
															value: "3",
															label: "3 Ayahs / day",
															subtitle: "Gentle steady pace"
														},
														{
															value: "5",
															label: "5 Ayahs / day",
															badge: "Recommended"
														},
														{
															value: "10",
															label: "10 Ayahs / day",
															subtitle: "Focused study"
														},
														{
															value: "15",
															label: "15 Ayahs / day",
															subtitle: "Intensive revision"
														}
													]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "grid grid-cols-2 gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
													className: "text-xs font-bold text-[var(--text-secondary)]",
													children: ["Start Ayah", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "number",
														min: 1,
														value: newHifzStartAyah,
														onChange: (e) => setNewHifzStartAyah(Math.max(1, Number(e.target.value))),
														className: "mt-1 w-full min-h-[40px] rounded-xl ilmizo-input px-2.5 py-1.5 text-xs font-bold tabular-nums"
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
													className: "text-xs font-bold text-[var(--text-secondary)]",
													children: ["End Ayah", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "number",
														min: newHifzStartAyah,
														value: newHifzEndAyah,
														onChange: (e) => setNewHifzEndAyah(Math.max(newHifzStartAyah, Number(e.target.value))),
														className: "mt-1 w-full min-h-[40px] rounded-xl ilmizo-input px-2.5 py-1.5 text-xs font-bold tabular-nums"
													})]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "submit",
												className: "w-full min-h-[44px] py-2 rounded-xl bg-[#14532D] hover:bg-emerald-800 text-white text-xs font-extrabold transition",
												children: "Save Hifz Plan"
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-3xl font-extrabold text-[var(--text-primary)] tabular-nums",
											children: [completedCount, " / 114"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-[var(--text-secondary)] mt-0.5",
											children: t("surahs_completed")
										})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "w-16 h-16 rounded-full border-[5px] border-amber-400 flex items-center justify-center font-extrabold text-sm text-[var(--text-primary)] tabular-nums shadow-inner",
											children: [pct, "%"]
										})]
									}),
									(() => {
										const dueRev = revisionItems.find((r) => r.dueStatus === "overdue") || revisionItems.find((r) => r.dueStatus === "due_today") || revisionItems[0];
										const targetSurah = dueRev?.surahNumber || 2;
										const parsedRange = dueRev ? parseHifzAyahRange(dueRev.ayahRange, ALL_114_SURAHS.find((s) => s.number === targetSurah)?.ayahCount || 286) : {
											startAyah: 255,
											endAyah: 255
										};
										const targetAyah = dueRev?.startAyah || parsedRange.startAyah;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => openSurahForReading(targetSurah, targetAyah),
											className: "w-full min-h-[56px] rounded-2xl bg-[#14532D] text-white p-3.5 flex items-center justify-between hover:bg-emerald-800 transition shadow-sm",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-3 text-left",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "w-9 h-9 rounded-xl bg-amber-400/20 text-amber-300 flex items-center justify-center",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-5 h-5" })
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-sm font-extrabold",
													children: ["Practice Loop · ", t("continue_hifz")]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs text-emerald-200",
													children: dueRev ? formatRevisionReference(dueRev) : "Al-Baqarah · Ayah 255"
												})] })]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "w-5 h-5 text-white" })]
										});
									})()
								]
							}),
							wordByWordUnlocked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WordByWordHifzRevealPanel, { surahPayload }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-3xl bg-[var(--bg-surface)] border border-amber-400/50 p-4 shadow-xs space-y-2.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex items-center justify-between gap-2",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[11px] font-extrabold uppercase tracking-wider text-amber-700 dark:text-amber-300 flex items-center gap-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Adult Quran Plus · ₹99/yr" })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "text-sm font-extrabold text-[var(--text-primary)] mt-0.5",
											children: "Word-by-Word Hifz Active Recall Studio"
										})] })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-[var(--text-secondary)] leading-relaxed",
										children: "Hide and reveal Arabic words one by one inside any Ayah to test exact word-order memorization. Included with Adult Quran Plus (₹99/yr) & Family Plus (₹199/yr)."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => openAdultPaywall("Unlock Word-by-Word Hifz Studio, unlimited custom Surah plans, 600+ Core Quranic words, and retention analytics with Adult Quran Plus (₹99/yr · 7-Day Free Trial)."),
										className: "w-full min-h-[44px] rounded-2xl bg-[#14532D] hover:bg-emerald-800 text-white text-xs font-extrabold transition",
										children: "Start 7-Day Free Trial · Unlock Hifz Studio"
									})
								]
							}),
							hifzTab === "Revision" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2.5",
								children: [activeRecallBlur && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "rounded-2xl bg-amber-50 dark:bg-amber-500/15 border border-amber-300 dark:border-amber-400/35 px-3.5 py-2.5 text-xs font-bold text-amber-950 dark:text-amber-200",
									children: "Active Recall Mode is ON. Recite from memory, tap the blurred verse to verify, then grade yourself honestly."
								}), revisionItems.map((rev) => {
									const surahMeta = ALL_114_SURAHS.find((s) => s.number === rev.surahNumber);
									const isBlurred = activeRecallBlur && !revealedCardIds.includes(rev.id);
									const parsedRange = parseHifzAyahRange(rev.ayahRange, surahMeta?.ayahCount || 286);
									const targetStartAyah = rev.startAyah || parsedRange.startAyah;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-2xl bg-[var(--bg-surface)] p-4 shadow-xs border border-[var(--border-subtle)] space-y-2.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
													className: "text-sm font-bold text-[var(--text-primary)]",
													children: formatRevisionReference(rev)
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-xs text-[var(--text-secondary)]",
													children: [
														rev.dueDate,
														" · ",
														rev.attemptsCount,
														" logged · ",
														rev.dueStatus.replace("_", " ")
													]
												})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => openSurahForReading(rev.surahNumber, targetStartAyah),
													className: "min-h-[36px] text-xs font-extrabold text-[#14532D] dark:text-amber-300 bg-emerald-50 dark:bg-emerald-900/40 border border-emerald-200 dark:border-emerald-700/50 px-3 py-1 rounded-full hover:brightness-95 transition shrink-0",
													children: "Practice"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => toggleRevealCard(rev.id),
												className: "w-full rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-3 flex items-center justify-between",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-xs font-bold text-[var(--text-muted)]",
													children: isBlurred ? "Tap to reveal Surah prompt" : "Surah Calligraphic Prompt"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: `font-arabic text-xl font-bold text-[#14532D] dark:text-amber-300 transition ${isBlurred ? "blur-xs select-none" : ""}`,
													children: surahMeta?.nameArabic || "سورة"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "grid grid-cols-3 gap-2",
												children: [
													"Needs Work",
													"Good",
													"Fluent"
												].map((rating) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => {
														recordRevisionAttempt(rev.id, rating);
														triggerToast(`Self-assessed "${rating}" for ${rev.surahName}`);
													},
													className: "min-h-[40px] py-2 rounded-xl bg-[var(--bg-elevated)] hover:bg-[#14532D] hover:text-white border border-[var(--border-subtle)] text-xs font-bold text-[var(--text-primary)] transition",
													children: rating
												}, rating))
											})
										]
									}, rev.id);
								})]
							}) : hifzTab === "Stats" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-2 gap-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-2xl bg-[var(--bg-surface)] p-4 border border-[var(--border-subtle)] shadow-2xs",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs font-bold text-[var(--text-secondary)]",
												children: "Memorized Ayahs"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-2xl font-extrabold text-[var(--text-primary)] tabular-nums mt-1",
												children: totalMemorizedAyahs
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-[11px] text-[var(--text-muted)] mt-0.5",
												children: [
													"Across ",
													hifzPlans.length,
													" tracked Surahs"
												]
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-2xl bg-[var(--bg-surface)] p-4 border border-[var(--border-subtle)] shadow-2xs",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs font-bold text-[var(--text-secondary)]",
												children: "Revision Sessions"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-2xl font-extrabold text-[var(--text-primary)] tabular-nums mt-1",
												children: totalRevisionsLogged
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] text-[var(--text-muted)] mt-0.5",
												children: "Recorded self-assessments"
											})
										]
									})]
								}), adultPlusUnlocked ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-3xl bg-[var(--bg-surface)] p-4 border border-[var(--border-subtle)] shadow-2xs space-y-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-xs font-extrabold text-[var(--text-primary)]",
										children: "Retention Strength Breakdown (Self-Reported)"
									}), [
										"Fluent",
										"Good",
										"Needs Work"
									].map((strength) => {
										const count = revisionItems.filter((r) => r.lastSelfReport === strength).length;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between text-xs",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-bold text-[var(--text-secondary)]",
												children: strength
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-extrabold text-[#14532D] dark:text-amber-300 tabular-nums",
												children: [count, " Surahs"]
											})]
										}, strength);
									})]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-3xl bg-gradient-to-br from-[#0F3826] to-[#14532D] text-white p-4 shadow-md border border-amber-400/40 space-y-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[11px] font-extrabold uppercase tracking-wider text-amber-300 flex items-center gap-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Adult Quran Plus · ₹99/yr" })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "text-sm font-extrabold",
											children: "Retention Strength & Weak-Surah Analytics"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-emerald-100 leading-relaxed",
											children: "See which Surahs are Fluent vs. Needs Work across your spaced-repetition history with Adult Quran Plus (₹99/yr · 7-Day Free Trial)."
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => openAdultPaywall("Unlock Retention Strength Analytics, Word-by-Word Hifz Studio, and Full 600+ Core Quranic Vocabulary with Adult Quran Plus (₹99/yr)."),
											className: "w-full min-h-[44px] rounded-2xl bg-amber-400 hover:bg-amber-300 text-emerald-950 text-xs font-extrabold transition",
											children: "Unlock Hifz Analytics · 7-Day Free Trial"
										})
									]
								})]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between px-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-sm font-extrabold text-[var(--text-primary)]",
										children: "Surah Progress"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-bold text-[var(--text-muted)]",
										children: "Tap +1 to log memorized Ayah"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "bg-[var(--bg-surface)] rounded-3xl border border-[var(--border-subtle)] divide-y divide-[var(--divider)] shadow-xs overflow-hidden",
									children: hifzPlans.map((plan) => {
										const surahMeta = ALL_114_SURAHS.find((s) => s.number === plan.surahNumber);
										const isBlurred = activeRecallBlur && !revealedCardIds.includes(`plan_${plan.surahNumber}`);
										const isConfirmingReset = confirmResetSurahNum === plan.surahNumber;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "p-3.5 flex items-center justify-between gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-3 min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => toggleRevealCard(`plan_${plan.surahNumber}`),
													className: `font-arabic text-lg text-[#14532D] dark:text-amber-300 font-bold w-12 text-center transition shrink-0 ${isBlurred ? "blur-xs select-none" : ""}`,
													children: surahMeta?.nameArabic || "سورة"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "min-w-0",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
														className: "text-sm font-extrabold text-[var(--text-primary)] truncate",
														children: plan.surahName
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-xs text-[var(--text-secondary)] tabular-nums",
														children: [
															plan.memorizedAyahs,
															"/",
															plan.totalAyahs,
															" Ayahs · Range",
															" ",
															plan.startAyah || 1,
															"-",
															plan.endAyah || plan.totalAyahs,
															" ·",
															" ",
															(plan.memorizationState || plan.status).replace("_", " ")
														]
													})]
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "flex items-center gap-1.5 shrink-0",
												children: isConfirmingReset ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => {
														resetHifzPlan(plan.surahNumber);
														setConfirmResetSurahNum(null);
														triggerToast(`Reset ${plan.surahName} progress to 0`);
													},
													className: "min-h-[34px] px-2.5 rounded-lg bg-rose-600 text-white text-xs font-extrabold",
													children: "Reset"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => setConfirmResetSurahNum(null),
													className: "min-h-[34px] px-2.5 rounded-lg bg-[var(--bg-elevated)] text-[var(--text-secondary)] text-xs font-bold",
													children: "Cancel"
												})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [plan.memorizedAyahs > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => setConfirmResetSurahNum(plan.surahNumber),
													title: "Reset Surah Hifz Progress",
													className: "w-9 h-9 rounded-full flex items-center justify-center text-[var(--text-muted)] hover:text-rose-500 hover:bg-rose-500/10",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "w-3.5 h-3.5" })
												}), plan.status === "completed" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "text-xs font-bold text-[var(--text-secondary)] tabular-nums",
														children: [
															plan.memorizedAyahs,
															"/",
															plan.totalAyahs
														]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "w-7 h-7 rounded-full bg-[#14532D] text-white flex items-center justify-center",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5" })
													})]
												}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => updateHifzProgress(plan.surahNumber, plan.memorizedAyahs + 1),
													className: "min-h-[36px] flex items-center gap-1.5 text-xs font-extrabold text-[#14532D] dark:text-emerald-200 bg-emerald-50 dark:bg-emerald-900/40 border border-emerald-300 dark:border-emerald-700/60 px-3 py-1 rounded-full tabular-nums active:scale-95 transition",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
														plan.memorizedAyahs,
														"/",
														plan.totalAyahs
													] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-emerald-700 dark:text-amber-300",
														children: "+1"
													})]
												})] })
											})]
										}, plan.surahNumber);
									})
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SurahMemorizationCheckCard, {
								defaultSurahNumber: user.lastRead.surahNumber || 112,
								reciterName: user.reciterName || "Mishary Rashid Alafasy",
								onCompleteCheck: (summary) => {
									triggerToast(`${summary.surahName} Check: ${summary.accuracyPct}% (${summary.solidCount}/${summary.totalChecked} solid)`);
								}
							})
						]
					})]
				});
			}
			case "salah": {
				const salahHistory = computeSalahHistoricalSummary(salahRecords, /* @__PURE__ */ new Date());
				const last7Days = salahHistory.last7Days;
				const nextPrayerHero = computeNextPrayerState(prayerTimings, /* @__PURE__ */ new Date(), activeSalahPrayers);
				const loggedTodayCount = [
					"Fajr",
					"Dhuhr",
					"Asr",
					"Maghrib",
					"Isha"
				].filter((pName) => {
					const st = activeSalahPrayers[pName];
					return st === "prayed_on_time" || st === "prayed" || st === "qaza" || st === "excused";
				}).length;
				const remindersEnabledCount = [
					"Fajr",
					"Dhuhr",
					"Asr",
					"Maghrib",
					"Isha"
				].filter((p) => prayerRemindersMap[p]).length;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "pb-[calc(6.75rem+env(safe-area-inset-bottom))] lg:pb-12 bg-[var(--bg-app)] text-[var(--text-primary)] min-h-full overflow-x-hidden transition-colors",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(FlagshipScreenHeader, {
							bannerOpacity: "vibrant",
							title: salahSubView === "tracker" ? "Salah Tracker" : salahSubView === "prayer_guide" ? t("prayer_guide") : salahSubView === "wudu_guide" ? t("wudu_guide") : t("salah") || "Salah",
							subtitle: salahSubView === "overview" ? "Pray • Track • Be Closer to Allah" : `${user.city} · ${hijriLabel}`,
							rightSlot: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									triggerSelectionHaptic();
									setShowSalahCalcConfig(true);
								},
								className: "min-w-[44px] min-h-[44px] w-11 h-11 rounded-full bg-[#082B1B]/75 border border-[#DFB958]/70 hover:bg-white/10 text-[#FDE68A] flex items-center justify-center active:scale-95 transition",
								title: "Calculation Method & Asr School Settings",
								"aria-label": "Open Prayer Calculation Method Settings",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings, { className: "w-4 h-4" })
							}),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WorshipHubTabs, {
								activeRoute: "salah",
								onSelectRoute: setAdultRoute,
								variant: "dark"
							}), salahSubView === "tracker" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between text-xs font-bold text-[#FEF3C7] bg-[#051E13]/75 border border-[#DFB958]/25 rounded-full px-2.5 py-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => {
											triggerSelectionHaptic();
											setSalahDayOffset((d) => d - 1);
										},
										className: "min-w-[36px] min-h-[36px] rounded-full hover:bg-white/10 flex items-center justify-center transition",
										"aria-label": "Previous Day",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "w-4 h-4" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "tabular-nums tracking-tight",
										children: activeSalahDateLabel
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: salahDayOffset >= 0,
										onClick: () => {
											triggerSelectionHaptic();
											setSalahDayOffset((d) => Math.min(0, d + 1));
										},
										className: "min-w-[36px] min-h-[36px] rounded-full hover:bg-white/10 disabled:opacity-30 flex items-center justify-center transition",
										"aria-label": "Next Day",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4" })
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BottomSheet, {
							open: showSalahCalcConfig,
							onClose: () => setShowSalahCalcConfig(false),
							title: "Prayer Timing Method & Madhhab",
							subtitle: `Timings for ${user.city}, ${user.country} · ${isLiveTimingsSynced ? "Aladhan Live Sync" : "Offline Preset"}`,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-extrabold text-[var(--text-primary)]",
										children: "Calculation Convention"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "space-y-1.5",
										children: PRAYER_CALCULATION_METHODS.map((m) => {
											const active = (user.prayerCalculationMethod || 1) === m.id;
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => {
													updateUser({ prayerCalculationMethod: m.id });
													triggerToast(`Prayer method set to ${m.label}`);
												},
												className: `w-full min-h-[46px] px-3.5 py-2.5 rounded-2xl border text-left flex items-center justify-between gap-2 text-xs font-extrabold transition ${active ? "bg-[#14532D] text-white border-[#D4AF37]" : "bg-[var(--bg-elevated)] text-[var(--text-primary)] border-[var(--border-subtle)]"}`,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: m.label }), active && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4 text-amber-300 shrink-0" })]
											}, m.id);
										})
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2 pt-2 border-t border-[var(--divider)]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-extrabold text-[var(--text-primary)]",
										children: "Asr Juristic School"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-2 gap-2",
										children: [{
											id: 0,
											label: "Standard",
											desc: "Shafi, Maliki, Hanbali"
										}, {
											id: 1,
											label: "Hanafi",
											desc: "Later shadow ratio"
										}].map((sch) => {
											const active = (user.prayerAsrSchool ?? 1) === sch.id;
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => {
													updateUser({ prayerAsrSchool: sch.id });
													triggerToast(`Asr school set to ${sch.label}`);
												},
												className: `min-h-[54px] p-3 rounded-2xl border text-left transition ${active ? "bg-[#14532D] text-white border-[#D4AF37]" : "bg-[var(--bg-elevated)] text-[var(--text-primary)] border-[var(--border-subtle)]"}`,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs font-extrabold",
													children: sch.label
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: `text-[11px] ${active ? "text-emerald-200" : "text-[var(--text-muted)]"}`,
													children: sch.desc
												})]
											}, sch.id);
										})
									})]
								})]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BottomSheet, {
							open: salahReminderSheetOpen,
							onClose: () => setSalahReminderSheetOpen(false),
							title: "Salah Reminders & Azan Alerts",
							subtitle: `${user.city}, ${user.country} · ${remindersEnabledCount}/5 prayers active`,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-4 pb-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-extrabold text-[var(--text-primary)]",
											children: "Daily Prayer Alerts"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "space-y-1.5",
											children: [
												"Fajr",
												"Dhuhr",
												"Asr",
												"Maghrib",
												"Isha"
											].map((pName) => {
												const active = prayerRemindersMap[pName];
												return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => {
														triggerSelectionHaptic();
														toggleSinglePrayerReminder(pName);
													},
													className: `w-full min-h-[48px] px-3.5 py-2.5 rounded-2xl border flex items-center justify-between gap-3 text-left transition ${active ? "bg-[#EAF5E4] dark:bg-emerald-950/60 border-[#8CC184] dark:border-emerald-600/60" : "bg-[var(--bg-elevated)] border-[var(--border-subtle)]"}`,
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-sm font-extrabold text-[var(--text-primary)]",
														children: pName
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-xs text-[var(--text-secondary)] tabular-nums",
														children: formatPrayerTime12h(prayerTimings[pName])
													})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: `px-3 py-1 rounded-full text-xs font-extrabold ${active ? "bg-[#14532D] text-[#FDE68A]" : "bg-[var(--bg-surface)] text-[var(--text-muted)] border border-[var(--border-subtle)]"}`,
														children: active ? "On" : "Off"
													})]
												}, pName);
											})
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NativeApkAndAzanNotificationStudio, {
										prayerTimes24h: prayerTimings,
										city: user.city || "Jamshedpur",
										hijriDate: hijriLabel,
										onTriggerToast: triggerToast
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											triggerSelectionHaptic();
											setSalahReminderSheetOpen(false);
											setBatteryGuardOpen(true);
										},
										className: "w-full min-h-[54px] rounded-2xl bg-[var(--bg-surface)] border border-[#DFB958]/60 px-4 py-3 flex items-center justify-between gap-3 text-left active:scale-[0.99] transition",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs font-extrabold text-[#14532D] dark:text-[#FDE68A]",
												children: "Adhan Alarm Battery-Guard Wizard"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-[var(--text-secondary)] truncate mt-0.5",
												children: "Prevent Xiaomi, Samsung, Vivo & Oppo from silencing Fajr alerts"
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "min-h-[34px] px-3 rounded-full bg-gradient-to-b from-[#FDE073] to-[#F5B935] text-[#112A1E] text-xs font-extrabold inline-flex items-center shrink-0",
											children: "Fix Alerts"
										})]
									})
								]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "px-4 pt-4 space-y-3.5 max-w-4xl mx-auto",
							children: salahSubView === "overview" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SalahHubOverview, {
									prayerTimings,
									activeSalahPrayers,
									nextPrayer: nextPrayerHero.nextPrayer,
									countdownLabel: nextPrayerHero.countdownLabel,
									isRolloverToTomorrow: nextPrayerHero.isRolloverToTomorrow,
									loggedTodayCount,
									remindersEnabledCount,
									isNextPrayerReminderOn: prayerRemindersMap[nextPrayerHero.nextPrayer],
									onTogglePrayer: (pName) => {
										togglePrayerStatus(activeSalahDateKey, pName);
										const wasDone = activeSalahPrayers[pName] === "prayed_on_time" || activeSalahPrayers[pName] === "prayed";
										triggerToast(wasDone ? `${pName} unmarked for today` : `MashaAllah! ${pName} logged today`);
									},
									onOpenSalahTracker: () => setSalahSubView("tracker"),
									onOpenQibla: () => setAdultRoute("qibla"),
									onOpenTasbih: () => setAdultRoute("tasbih"),
									onOpenReminders: () => setSalahReminderSheetOpen(true),
									onQuickNotifyNextPrayer: () => {
										if (!prayerRemindersMap[nextPrayerHero.nextPrayer]) toggleSinglePrayerReminder(nextPrayerHero.nextPrayer);
										setSalahReminderSheetOpen(true);
									}
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SalahFocusModeCard, {
									nextPrayer: nextPrayerHero.nextPrayer,
									countdownLabel: nextPrayerHero.countdownLabel,
									isNextPrayerLogged: activeSalahPrayers[nextPrayerHero.nextPrayer] === "prayed_on_time" || activeSalahPrayers[nextPrayerHero.nextPrayer] === "prayed",
									onMarkPrayerLogged: (pName) => {
										if (!(activeSalahPrayers[pName] === "prayed_on_time" || activeSalahPrayers[pName] === "prayed")) togglePrayerStatus(activeSalahDateKey, pName);
									},
									onToast: triggerToast
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SalahKhushuExplorerCard, {
									language: user.language,
									reciterName: user.reciterName,
									onToast: triggerToast
								})
							] }) : salahSubView === "tracker" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											triggerSelectionHaptic();
											setSalahSubView("overview");
										},
										className: "min-h-[40px] px-3.5 rounded-full bg-[var(--bg-surface)] border border-[#EAE0CA] dark:border-[var(--border-subtle)] text-xs font-extrabold text-[#14532D] dark:text-[#FDE68A] inline-flex items-center gap-1.5 active:scale-95 transition",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Back to Salah" })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => {
											triggerSelectionHaptic();
											setSalahReminderSheetOpen(true);
										},
										className: "min-h-[40px] px-3.5 rounded-full bg-[#EAF5E4] dark:bg-emerald-900/50 border border-[#9CD08E] dark:border-emerald-700/50 text-xs font-extrabold text-[#14532D] dark:text-[#FDE68A] inline-flex items-center gap-1.5 active:scale-95 transition",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
											"Reminders (",
											remindersEnabledCount,
											"/5)"
										] })
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-[22px] bg-[var(--bg-surface)] px-4 py-3.5 shadow-[0_3px_12px_rgba(20,55,35,0.04)] dark:shadow-none border border-[#EAE0CA] dark:border-[var(--border-subtle)] space-y-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-sm font-extrabold text-[var(--text-primary)]",
												children: "7-Day Log"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-xs text-[var(--text-secondary)] ml-2 tabular-nums",
												children: [
													salahHistory.weeklyPrayedCount,
													"/35 week · ",
													salahHistory.monthlyPrayedCount,
													"/150 in 30d"
												]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(InfoDisclosure, {
											label: "Method",
											sheetTitle: "Prayer Timings & Local Log",
											sheetSubtitle: `${user.city}, ${user.country}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
												"Timings are calculated for ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: user.city }),
												" using",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: PRAYER_CALCULATION_METHODS.find((m) => m.id === (user.prayerCalculationMethod || 1))?.label || "Karachi" }),
												" ",
												"(",
												(user.prayerAsrSchool ?? 1) === 1 ? "Hanafi Asr" : "Standard Asr",
												")."
											] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Your self-reported prayer log and excused-day entries are stored privately on your device and never leave your phone." })]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-7 gap-1",
										children: last7Days.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => {
												triggerSelectionHaptic();
												setSalahDayOffset(d.offset);
											},
											className: `min-h-[54px] flex flex-col items-center justify-center gap-1 py-1.5 rounded-2xl transition ${salahDayOffset === d.offset ? "bg-[#EDF5E4] dark:bg-emerald-900/50 ring-1 ring-[#14532D] dark:ring-[#DFB958]" : "hover:bg-[var(--bg-elevated)]"}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[11px] font-bold text-[var(--text-muted)]",
												children: d.dayLabel
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: `w-7 h-7 rounded-full text-xs font-extrabold flex items-center justify-center tabular-nums ${d.doneCount === 5 ? "bg-[#14532D] text-[#FEF3C7]" : d.doneCount > 0 ? "bg-[#FEF3C7] dark:bg-amber-500/20 text-[#92400E] dark:text-[#FDE68A]" : "bg-[var(--bg-elevated)] text-[var(--text-muted)]"}`,
												children: d.doneCount
											})]
										}, d.key))
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "space-y-2.5",
									children: (() => {
										const nextPrayerState = nextPrayerHero;
										return [
											{
												name: "Fajr",
												time: prayerTimings.Fajr,
												icon: "crescent"
											},
											{
												name: "Dhuhr",
												time: prayerTimings.Dhuhr,
												icon: "sun"
											},
											{
												name: "Asr",
												time: prayerTimings.Asr,
												icon: "sun"
											},
											{
												name: "Maghrib",
												time: prayerTimings.Maghrib,
												icon: "crescent"
											},
											{
												name: "Isha",
												time: prayerTimings.Isha,
												icon: "moon"
											}
										].map((p) => {
											const status = activeSalahPrayers[p.name] || "pending";
											const isDone = status === "prayed_on_time" || status === "prayed";
											const statusLabel = status === "prayed_on_time" ? "On Time" : status === "prayed" ? "Prayed" : status === "qaza" ? "Qaza" : status === "excused" ? "Excused" : "Log";
											const isNextPendingToday = salahDayOffset === 0 && !nextPrayerState.isRolloverToTomorrow && nextPrayerState.nextPrayer === p.name && status === "pending";
											const isNextTomorrowRollover = salahDayOffset === 0 && nextPrayerState.isRolloverToTomorrow && p.name === "Fajr";
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: `w-full rounded-[20px] px-4 py-3.5 flex items-center justify-between gap-2.5 transition ${isNextPendingToday || isNextTomorrowRollover ? "bg-gradient-to-r from-[#FFFDF2] via-[#FFFFFF] to-[#FEF7DF] dark:from-[#123123] dark:via-[#0F2A1E] dark:to-[#133223] border-[1.6px] border-[#DFB958] shadow-[0_4px_16px_rgba(212,175,55,0.16)] dark:shadow-none" : "bg-[var(--bg-surface)] border border-[#EAE0CA] dark:border-[var(--border-subtle)] shadow-[0_3px_12px_rgba(20,55,35,0.04)] dark:shadow-none"}`,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => togglePrayerStatus(activeSalahDateKey, p.name),
													className: "flex items-center gap-3.5 text-left flex-1 min-w-0",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: `w-11 h-11 rounded-full flex items-center justify-center shrink-0 ${isDone ? "bg-[#D3E7C2] dark:bg-emerald-900/60 text-[#14532D] dark:text-emerald-200" : "bg-[#FEF3C7] dark:bg-amber-500/15 text-[#B45309] dark:text-[#FDE68A]"}`,
														children: p.icon === "sun" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "w-5 h-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "w-5 h-5" })
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "min-w-0",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex items-center gap-1.5 flex-wrap",
															children: [
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																	className: "text-[15px] font-extrabold text-[var(--text-primary)] leading-tight",
																	children: p.name
																}),
																isNextPendingToday && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "px-1.5 py-0.5 rounded-full bg-[#FEF3C7] dark:bg-amber-500/20 text-[#92400E] dark:text-[#FDE68A] text-[11px] font-extrabold leading-none tabular-nums whitespace-nowrap",
																	children: nextPrayerState.countdownLabel.replace(" left", "")
																}),
																isNextTomorrowRollover && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "px-1.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-900/40 text-[#14532D] dark:text-emerald-200 text-[11px] font-extrabold leading-none whitespace-nowrap",
																	children: "Next"
																})
															]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-xs font-medium text-[var(--text-secondary)] mt-0.5 tabular-nums whitespace-nowrap",
															children: p.time
														})]
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-2 shrink-0",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectSheetField, {
														title: `${p.name} Prayer Status`,
														subtitle: `Update status for ${activeSalahDateKey}`,
														ariaLabel: `${p.name} status`,
														variant: "inline",
														value: status,
														onChange: (val) => setPrayerStatusExplicit(activeSalahDateKey, p.name, val),
														options: [
															{
																value: "pending",
																label: "Pending",
																subtitle: "Not logged yet"
															},
															{
																value: "prayed_on_time",
																label: "On Time",
																subtitle: "Prayed within its time"
															},
															{
																value: "prayed",
																label: "Prayed",
																subtitle: "Completed"
															},
															{
																value: "qaza",
																label: "Qaza",
																subtitle: "Made up after time"
															},
															{
																value: "excused",
																label: "Excused",
																subtitle: "Exempt (streak protected)"
															}
														]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SalahStatusButton, {
														active: isDone || status === "qaza" || status === "excused",
														label: statusLabel,
														ariaLabel: `Toggle ${p.name} (${statusLabel})`,
														activeClassName: isDone ? "bg-[#14532D] border-[#14532D] text-white" : status === "qaza" ? "bg-amber-500 border-amber-500 text-emerald-950" : "bg-purple-600 border-purple-600 text-white",
														onClick: () => togglePrayerStatus(activeSalahDateKey, p.name)
													})]
												})]
											}, p.name);
										});
									})()
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SalahCompleteGuideAndExcusedPanel, {
									activeDateKey: activeSalahDateKey,
									onTriggerToast: triggerToast
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NativeApkAndAzanNotificationStudio, {
									prayerTimes24h: prayerTimings,
									city: user.city || "Jamshedpur",
									hijriDate: hijriLabel,
									onTriggerToast: triggerToast
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-2 gap-3 pt-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											triggerSelectionHaptic();
											setSalahSubView("prayer_guide");
										},
										className: "min-h-[76px] rounded-[20px] bg-[var(--bg-surface)] p-3.5 border border-[#EAE0CA] dark:border-[var(--border-subtle)] shadow-[0_3px_12px_rgba(20,55,35,0.04)] dark:shadow-none text-left flex items-center gap-3 hover:border-[#DFB958] active:scale-[0.98] transition",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-11 h-11 rounded-2xl bg-[#EDF5E4] dark:bg-emerald-900/50 border border-[#D7E6C7] dark:border-emerald-700/40 text-[#14532D] dark:text-[#FDE68A] flex items-center justify-center shrink-0",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-5 h-5" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm font-extrabold text-[var(--text-primary)] leading-tight truncate",
												children: t("prayer_guide")
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-[var(--text-secondary)] mt-0.5 truncate",
												children: "Step by step · Audio"
											})]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											triggerSelectionHaptic();
											setSalahSubView("wudu_guide");
										},
										className: "min-h-[76px] rounded-[20px] bg-[var(--bg-surface)] p-3.5 border border-[#EAE0CA] dark:border-[var(--border-subtle)] shadow-[0_3px_12px_rgba(20,55,35,0.04)] dark:shadow-none text-left flex items-center gap-3 hover:border-[#DFB958] active:scale-[0.98] transition",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-11 h-11 rounded-2xl bg-[#FEF3C7] dark:bg-amber-500/15 border border-[#F5D68A]/70 dark:border-amber-500/30 text-[#B45309] dark:text-[#FDE68A] flex items-center justify-center shrink-0",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-5 h-5" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm font-extrabold text-[var(--text-primary)] leading-tight truncate",
												children: t("wudu_guide")
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-[var(--text-secondary)] mt-0.5 truncate",
												children: "Prophetic steps"
											})]
										})]
									})]
								})
							] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											triggerSelectionHaptic();
											setSalahSubView("tracker");
										},
										className: "min-h-[44px] px-3.5 rounded-full bg-[var(--bg-surface)] border border-[#EAE0CA] dark:border-[var(--border-subtle)] text-xs font-extrabold text-[#14532D] dark:text-[#FDE68A] inline-flex items-center gap-1.5 shadow-2xs active:scale-95 transition",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Back to Daily Salah Tracker" })]
									}),
									(salahSubView === "prayer_guide" ? SALAH_STEPS : WUDU_STEPS).map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-[22px] bg-[var(--bg-surface)] p-4 shadow-[0_3px_12px_rgba(20,55,35,0.04)] dark:shadow-none border border-[#EAE0CA] dark:border-[var(--border-subtle)] space-y-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between gap-2.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-2.5 min-w-0",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "w-8 h-8 rounded-full bg-[#D3E7C2] dark:bg-emerald-900/60 text-[#14532D] dark:text-emerald-200 text-xs font-extrabold inline-flex items-center justify-center shrink-0 tabular-nums",
														children: s.step
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-sm font-extrabold text-[var(--text-primary)] truncate",
														children: s.title
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-2 shrink-0",
													children: [s.arabic && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-arabic text-xl text-[#14532D] dark:text-[#FDE68A] font-bold",
														children: s.arabic
													}), s.arabic && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														onClick: () => {
															speakArabicOrPlayAudio(void 0, s.arabic);
															triggerToast("Playing Arabic pronunciation");
														},
														className: "min-w-[40px] min-h-[40px] w-10 h-10 rounded-full bg-[#EDF5E4] dark:bg-emerald-900/50 text-[#14532D] dark:text-[#FDE68A] flex items-center justify-center active:scale-95 transition",
														title: "Listen to Arabic pronunciation",
														"aria-label": `Listen to step ${s.step} Arabic pronunciation`,
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-4 h-4" })
													})]
												})]
											}),
											s.transliteration && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs font-semibold text-[#14532D] dark:text-emerald-300 italic",
												children: s.transliteration
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed",
												children: s.meaning || s.desc
											})
										]
									}, s.step)),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VerifiedSourceFooter, {
										source: salahSubView === "prayer_guide" ? "Sahih al-Bukhari (Book of Adhan / Sifat as-Salah) & Sahih Muslim" : "Quran 5:6 & Sahih al-Bukhari 159 (Hadith of Humran on Prophetic Wudu)",
										reference: "Verified Sunni Fiqh & Hadith Compendium"
									})
								]
							})
						})
					]
				});
			}
			case "duas": {
				const categories = [
					{
						id: "morning_evening",
						title: "Morning & Evening",
						sub: "Daily protection",
						tone: "gold",
						icon: Sun
					},
					{
						id: "eating",
						title: "Before Eating",
						sub: "Blessed meals",
						tone: "emerald",
						icon: Heart
					},
					{
						id: "after_eating",
						title: "After Eating",
						sub: "Gratitude to Allah",
						tone: "emerald",
						icon: Sparkles
					},
					{
						id: "travel",
						title: "Travel",
						sub: "Safe journey",
						tone: "emerald",
						icon: Compass
					},
					{
						id: "sleep",
						title: "Sleep",
						sub: "Peaceful rest",
						tone: "gold",
						icon: Moon
					},
					{
						id: "family",
						title: "Family",
						sub: "For loved ones",
						tone: "gold",
						icon: User
					},
					{
						id: "health",
						title: "Health",
						sub: "Healing & strength",
						tone: "emerald",
						icon: Heart
					},
					{
						id: "all",
						title: "All Duas",
						sub: "Full verified archive",
						tone: "emerald",
						icon: BookOpen
					}
				];
				const getCategoryDuaCount = (catId) => {
					if (catId === "all") return VERIFIED_DUAS.length;
					if (catId === "after_eating") return VERIFIED_DUAS.filter((d) => d.id === "dua_after_eating" || d.category === "eating").length;
					return VERIFIED_DUAS.filter((d) => d.category === catId).length;
				};
				const displayedDuas = VERIFIED_DUAS.filter((d) => {
					if (duaTab === "Favorites" && !favoriteDuaIds.includes(d.id)) return false;
					if (selectedDuaCategory && selectedDuaCategory !== "all") {
						if (selectedDuaCategory === "after_eating") {
							if (d.id !== "dua_after_eating" && d.category !== "eating") return false;
						} else if (selectedDuaCategory === "eating") {
							if (d.category !== "eating") return false;
						} else if (d.category !== selectedDuaCategory) return false;
					}
					if (duaSearch.trim()) {
						const q = duaSearch.toLowerCase();
						return d.title.toLowerCase().includes(q) || d.transliteration.toLowerCase().includes(q) || d.translations.en.toLowerCase().includes(q);
					}
					return true;
				});
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "pb-[calc(6.75rem+env(safe-area-inset-bottom))] lg:pb-12 bg-[var(--bg-app)] text-[var(--text-primary)] min-h-full overflow-x-clip transition-colors",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlagshipScreenHeader, {
						bannerOpacity: "vibrant",
						title: t("duas"),
						subtitle: deepUi.duasSubtitle,
						rightSlot: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								triggerSelectionHaptic();
								setDuaTab("Favorites");
							},
							className: "min-w-[44px] min-h-[44px] w-11 h-11 rounded-full bg-[#082B1B]/75 border border-[#DFB958]/70 hover:bg-white/10 flex items-center justify-center text-[#FDE68A] active:scale-95 transition",
							title: "Saved Duas",
							"aria-label": "Open Saved Favorite Duas",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4" })
						}),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-3 gap-1.5 bg-[#051E13]/80 border border-[#DFB958]/25 p-1 rounded-full",
							children: [
								"Categories",
								"Daily",
								"Favorites"
							].map((tName) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									triggerSelectionHaptic();
									setDuaTab(tName);
									if (tName !== "Categories") setSelectedDuaCategory(null);
								},
								className: `min-h-[38px] py-1.5 rounded-full text-xs font-extrabold transition active:scale-95 whitespace-nowrap ${duaTab === tName ? "bg-gradient-to-b from-[#FDE073] via-[#F5B935] to-[#E5A31E] text-[#112A1E] shadow-[0_3px_10px_rgba(245,185,53,0.35)]" : "text-emerald-100/90 hover:bg-white/10"}`,
								children: tName === "Daily" ? "Guided Adhkar" : tName === "Favorites" ? `Favorites (${favoriteDuaIds.length})` : tName
							}, tName))
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "px-4 pt-4 space-y-4 max-w-4xl mx-auto",
						children: [
							duaTab === "Daily" && !duaSearch.trim() && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GuidedAdhkarPanel, {
								initialPeriod: guidedAdhkarPeriod,
								language: user.language,
								reciterName: user.reciterName,
								playbackRate: user.playbackRate || 1,
								onToast: triggerToast
							}, guidedAdhkarPeriod),
							duaTab !== "Daily" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeartRescueCard, {
								language: user.language,
								reciterName: user.reciterName,
								onOpenSurahAyah: (surahNum, ayahNum) => openSurahForReading(surahNum, ayahNum),
								onToast: triggerToast
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: duaSearch,
									onChange: (e) => {
										setDuaSearch(e.target.value);
										if (e.target.value.trim() && duaTab === "Categories" && !selectedDuaCategory) setSelectedDuaCategory("all");
									},
									placeholder: "Search Duas by topic, meaning or transliteration...",
									className: "w-full min-h-[44px] rounded-full ilmizo-input pl-10 pr-4 py-2.5 text-xs font-medium shadow-2xs"
								})]
							}),
							duaTab === "Categories" && !selectedDuaCategory && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-3.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-3xl bg-gradient-to-br from-[#0B2D1E] via-[#103D29] to-[#14532D] border border-[#D4AF37]/35 p-4 text-white shadow-sm space-y-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex items-start justify-between gap-3",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0 space-y-0.5",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[11px] font-bold uppercase tracking-wider text-[#FDE68A]",
													children: "Daily Sunnah Routine · Step-by-Step"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
													className: "text-base font-extrabold text-white leading-snug",
													children: "Guided Morning & Evening Adhkar"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs text-emerald-100/85",
													children: "Recite with verified audio, live repetition counters, and daily completion progress."
												})
											]
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-2 gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => {
												triggerSelectionHaptic();
												setGuidedAdhkarPeriod("morning");
												setDuaTab("Daily");
											},
											className: "min-h-[44px] rounded-2xl bg-[#FDE68A] hover:bg-amber-200 text-[#0B2D1E] text-xs font-extrabold flex items-center justify-center gap-1.5 active:scale-[0.98] transition",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Morning Adhkar" })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => {
												triggerSelectionHaptic();
												setGuidedAdhkarPeriod("evening");
												setDuaTab("Daily");
											},
											className: "min-h-[44px] rounded-2xl bg-white/10 hover:bg-white/15 border border-white/20 text-white text-xs font-extrabold flex items-center justify-center gap-1.5 active:scale-[0.98] transition",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "w-4 h-4 text-[#FDE68A]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Evening Adhkar" })]
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-2 gap-3",
									children: categories.map((cat) => {
										const Icon = cat.icon;
										const count = getCategoryDuaCount(cat.id);
										const isGold = cat.tone === "gold";
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => {
												triggerSelectionHaptic();
												setSelectedDuaCategory(cat.id);
											},
											className: "rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[#14532D]/40 dark:hover:border-amber-400/35 p-4 text-left shadow-2xs active:scale-[0.98] transition min-h-[112px] flex flex-col justify-between gap-2.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: `w-10 h-10 rounded-xl flex items-center justify-center border ${isGold ? "bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border-amber-300/50 dark:border-amber-400/25" : "bg-emerald-50 dark:bg-emerald-950/60 text-[#14532D] dark:text-emerald-200 border-emerald-900/10 dark:border-emerald-700/35"}`,
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "w-5 h-5" })
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-[11px] font-bold text-[var(--text-muted)] tabular-nums",
													children: [count, " Duas"]
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "text-sm font-extrabold text-[var(--text-primary)] leading-tight",
												children: cat.title
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-[var(--text-secondary)] mt-0.5",
												children: cat.sub
											})] })]
										}, cat.id);
									})
								})]
							}),
							(selectedDuaCategory || duaTab !== "Categories") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-3",
								children: [
									selectedDuaCategory && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											setSelectedDuaCategory(null);
											setDuaSearch("");
										},
										className: "min-h-[38px] text-xs font-extrabold text-[#14532D] dark:text-amber-300 flex items-center gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Back to Categories Grid" })]
									}),
									duaTab === "Daily" && !duaSearch.trim() && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "pt-1",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]",
											children: [
												"Verified Daily Duas Archive · ",
												displayedDuas.length,
												" Supplications"
											]
										})
									}),
									displayedDuas.map((dua) => {
										const isFav = favoriteDuaIds.includes(dua.id);
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded-3xl bg-[var(--bg-surface)] p-4 shadow-xs border border-[var(--border-subtle)] space-y-2.5",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-start justify-between gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "min-w-0",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
															className: "text-sm font-extrabold text-[var(--text-primary)]",
															children: dua.title
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
															className: "text-[11px] font-semibold text-[#14532D] dark:text-emerald-300 mt-0.5",
															children: [
																dua.verification.status === "Verified" ? "Verified" : "Review",
																" ·",
																" ",
																resolveDuaHumanAudio(dua).reciterName
															]
														})]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center gap-1.5 shrink-0",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																type: "button",
																onClick: () => {
																	playHumanDuaAudio({
																		dua,
																		rate: user.playbackRate || 1,
																		onStatus: (msg) => triggerToast(msg)
																	});
																},
																className: "px-3 h-9 rounded-full bg-[#14532D] text-amber-200 flex items-center gap-1 text-xs font-extrabold shadow-2xs hover:bg-emerald-800 transition",
																title: "Listen to Real Human Qari Audio (MP3)",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-3.5 h-3.5 text-amber-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Audio" })]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																type: "button",
																onClick: () => handleCopyText(`${dua.title}\n${dua.arabic}\n${dua.transliteration}\n"${resolveText(dua.translations, dua.translations.en)}"\nSource: ${dua.verification.source}`, `Copied "${dua.title}" with verified source`),
																className: "w-9 h-9 rounded-full bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] flex items-center justify-center",
																title: "Share / Copy Dua",
																children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "w-3.5 h-3.5" })
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																type: "button",
																onClick: () => toggleFavoriteDua(dua.id),
																className: `w-9 h-9 rounded-full flex items-center justify-center transition active:scale-90 ${isFav ? "bg-rose-100 dark:bg-rose-500/20 text-rose-600 dark:text-rose-300" : "bg-[var(--bg-elevated)] text-[var(--text-muted)]"}`,
																title: "Save to Favorites",
																children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "w-4 h-4 fill-current" })
															})
														]
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "font-arabic text-2xl text-[var(--text-primary)] text-right leading-[2.05]",
													dir: "rtl",
													lang: "ar",
													children: dua.arabic
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs font-semibold text-[#14532D] dark:text-emerald-300 italic",
													children: dua.transliteration
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-sm text-[var(--text-secondary)] leading-relaxed",
													children: resolveText(dua.translations, dua.translations.en)
												}),
												dua.whenToUse && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-xs text-amber-900 dark:text-amber-200 bg-amber-50 dark:bg-amber-500/15 border border-amber-200 dark:border-amber-400/30 rounded-xl px-3 py-2",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "When to recite:" }),
														" ",
														dua.whenToUse
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VerifiedSourceFooter, {
													source: dua.verification.source,
													reference: dua.verification.reference
												})
											]
										}, dua.id);
									})
								]
							})
						]
					})]
				});
			}
			case "names99": {
				const currentName = ASMA_UL_HUSNA[nameIdx] || ASMA_UL_HUSNA[0];
				const enrichedCurrentName = getEnrichedAsmaCard(currentName);
				const todayNameNumber = getDailyAsmaNumber();
				const filteredNames = ASMA_UL_HUSNA.filter((n) => n.transliteration.toLowerCase().includes(namesSearch.toLowerCase()) || n.meaning.toLowerCase().includes(namesSearch.toLowerCase()) || String(n.number).includes(namesSearch));
				const quizQuestion = build99NamesQuizQuestion(ASMA_UL_HUSNA, namesQuizIdx);
				const quizTarget = quizQuestion.target;
				const quizOptions = quizQuestion.options;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "pb-[calc(6.75rem+env(safe-area-inset-bottom))] lg:pb-12 bg-[var(--bg-app)] text-[var(--text-primary)] min-h-full overflow-x-clip transition-colors",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlagshipScreenHeader, {
						bannerOpacity: "vibrant",
						title: t("names_99"),
						subtitle: deepUi.names99Subtitle,
						rightSlot: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(InfoDisclosure, {
							label: "Sources",
							variant: "dark",
							sheetTitle: "Scholarly Note on the 99 Names",
							sheetSubtitle: "Enumeration & Educational Reflections",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
								"The virtue of learning and living by Allah’s 99 Names is established in",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Sahih al-Bukhari (2736)" }),
								" and",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Sahih Muslim (2677)" }),
								"."
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
								"The widely taught 99-Name listing follows the narration of Al-Walid ibn Muslim in ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Jami` at-Tirmidhi (3507)" }),
								". Reflections shown alongside each Name are educational Tadabbur and not normative fiqh rulings."
							] })]
						}),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-3 gap-1.5 bg-[#051E13]/80 border border-[#DFB958]/25 p-1 rounded-full",
							children: [
								{
									id: "card",
									label: "3D Cards"
								},
								{
									id: "list",
									label: "Browse All"
								},
								{
									id: "quiz",
									label: "Recall Quiz"
								}
							].map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									triggerSelectionHaptic();
									setNamesViewMode(m.id);
								},
								className: `min-h-[38px] py-1 rounded-full text-xs font-extrabold transition active:scale-95 ${namesViewMode === m.id ? "bg-gradient-to-b from-[#FDE073] via-[#F5B935] to-[#E5A31E] text-[#112A1E] shadow-[0_3px_10px_rgba(245,185,53,0.35)]" : "text-emerald-100/90 hover:bg-white/10"}`,
								children: m.label
							}, m.id))
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "px-4 pt-4 space-y-4 max-w-4xl mx-auto",
						children: [
							namesViewMode !== "quiz" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2 max-w-xl mx-auto",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-bold text-[var(--text-secondary)]",
									children: "3D Artwork Theme"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "inline-flex items-center gap-1 p-1 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]",
									children: [{
										id: "adult",
										label: "Majestic 3D"
									}, {
										id: "kids",
										label: "Family Kids 3D"
									}].map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => {
											triggerSelectionHaptic();
											setNamesArtStyle(opt.id);
										},
										className: `min-h-[34px] px-3 rounded-lg text-xs font-extrabold transition whitespace-nowrap ${namesArtStyle === opt.id ? "bg-[#14532D] text-[#FDE68A] shadow-2xs" : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"}`,
										children: opt.label
									}, opt.id))
								})]
							}),
							namesViewMode === "card" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AsmaCollectorCard, {
								card: enrichedCurrentName,
								variant: "adult",
								artStyle: namesArtStyle,
								localizedMeaning: resolveText(currentName.translations, currentName.meaning),
								isLearned: studiedNames99Numbers.includes(currentName.number),
								learnedCount: studiedNames99Numbers.length,
								isTodaySpotlight: currentName.number === todayNameNumber,
								onPrev: () => setNameIdx((i) => i > 0 ? i - 1 : ASMA_UL_HUSNA.length - 1),
								onNext: () => setNameIdx((i) => (i + 1) % ASMA_UL_HUSNA.length),
								onRandom: () => setNameIdx(Math.floor(Math.random() * ASMA_UL_HUSNA.length)),
								onJumpToToday: () => {
									const idx = ASMA_UL_HUSNA.findIndex((n) => n.number === todayNameNumber);
									if (idx >= 0) setNameIdx(idx);
								},
								onPlayAudio: (c) => speakArabicOrPlayAudio(void 0, c.arabic),
								onMarkLearned: (c) => {
									markName99Studied(c.number, c.transliteration);
									triggerToast(`Studied ${c.transliteration} — ${c.meaning}`);
								},
								onToast: triggerToast
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VerifiedSourceFooter, {
								source: currentName.verification.source,
								reference: currentName.verification.reference
							})] }),
							namesViewMode === "list" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-3.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: namesSearch,
										onChange: (e) => setNamesSearch(e.target.value),
										placeholder: "Search Name of Allah, number (1–99), or meaning...",
										className: "w-full min-h-[44px] rounded-full ilmizo-input pl-10 pr-4 py-2.5 text-xs font-medium shadow-2xs"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-2 sm:grid-cols-3 gap-3",
									children: filteredNames.map((item) => {
										const enriched = getEnrichedAsmaCard(item);
										const idxInFull = ASMA_UL_HUSNA.findIndex((n) => n.number === item.number);
										const isStudied = studiedNames99Numbers.includes(item.number);
										const thumbSrc = namesArtStyle === "kids" ? enriched.collector.kidsArt : enriched.collector.adultArt;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => {
												triggerSelectionHaptic();
												setNameIdx(Math.max(0, idxInFull));
												setNamesViewMode("card");
											},
											className: "rounded-2xl bg-[#FAF6EC] dark:bg-[#0C291C] border border-[#14532D]/20 dark:border-amber-400/25 hover:border-[#14532D] dark:hover:border-amber-400 overflow-hidden text-left shadow-2xs active:scale-[0.98] transition flex flex-col",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "relative aspect-[4/3] w-full overflow-hidden bg-emerald-950",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
														src: thumbSrc,
														alt: item.transliteration,
														loading: "lazy",
														decoding: "async",
														referrerPolicy: "no-referrer",
														className: "w-full h-full object-cover"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "absolute top-2 left-2 w-7 h-7 rounded-full bg-[#14532D]/90 border border-[#FDE68A]/70 text-[#FDE68A] text-[11px] font-extrabold tabular-nums flex items-center justify-center",
														children: String(item.number).padStart(2, "0")
													}),
													isStudied && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "absolute top-2 right-2 w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center shadow-xs",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5" })
													})
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "p-2.5 text-center space-y-0.5",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														dir: "rtl",
														className: "font-arabic text-xl font-bold text-[#14532D] dark:text-[#FDE68A] leading-tight",
														children: item.arabic
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
														className: "text-xs font-extrabold text-[var(--text-primary)] truncate",
														children: item.transliteration
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-[11px] font-medium text-[#B47B19] dark:text-amber-300 truncate",
														children: resolveText(item.translations, item.meaning)
													})
												]
											})]
										}, item.number);
									})
								})]
							}),
							namesViewMode === "quiz" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "rounded-3xl bg-[var(--bg-surface)] p-5 border border-[var(--border-subtle)] shadow-xs space-y-4",
								children: namesQuizDone ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-center space-y-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-14 h-14 rounded-full bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300 flex items-center justify-center mx-auto",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { className: "w-7 h-7" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "text-lg font-extrabold text-[var(--text-primary)]",
											children: "Asma ul-Husna Recall Complete!"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs text-[var(--text-secondary)]",
											children: [
												"You scored",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
													className: "text-[#14532D] dark:text-amber-300 tabular-nums",
													children: [
														namesQuizScore,
														" / ",
														ASMA_UL_HUSNA.length
													]
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => {
												setNamesQuizIdx(0);
												setNamesQuizScore(0);
												setNamesQuizSelected(null);
												setNamesQuizDone(false);
											},
											className: "w-full min-h-[44px] py-2.5 rounded-2xl bg-[#14532D] text-white text-xs font-extrabold",
											children: "Practice Again"
										})
									]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between text-xs font-bold text-[var(--text-secondary)]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Match the Divine Name" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "tabular-nums",
											children: [
												namesQuizIdx + 1,
												" / ",
												ASMA_UL_HUSNA.length
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-2xl bg-[#0F3826] text-white p-4 text-center",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-arabic text-4xl text-amber-300 font-bold",
											children: quizTarget.arabic
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-base font-extrabold mt-1",
											children: quizTarget.transliteration
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "space-y-2",
										children: quizOptions.map((opt) => {
											const isCorrect = validate99NamesQuizAnswer(quizTarget, opt);
											const isPicked = namesQuizSelected !== null && namesQuizSelected.number === opt.number && namesQuizSelected.meaning === opt.meaning;
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												disabled: namesQuizSelected !== null,
												onClick: () => {
													setNamesQuizSelected(opt);
													if (validate99NamesQuizAnswer(quizTarget, opt)) setNamesQuizScore((s) => s + 1);
												},
												className: `w-full min-h-[46px] text-left p-3 rounded-2xl border text-xs font-bold transition flex items-center justify-between ${namesQuizSelected !== null ? isCorrect ? "bg-emerald-50 dark:bg-emerald-900/40 border-emerald-600 text-emerald-950 dark:text-emerald-100" : isPicked ? "bg-rose-50 dark:bg-rose-900/40 border-rose-500 text-rose-900 dark:text-rose-100" : "bg-[var(--bg-elevated)] border-[var(--border-subtle)] text-[var(--text-muted)]" : "bg-[var(--bg-elevated)] border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[#14532D]"}`,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: opt.meaning }), namesQuizSelected !== null && isCorrect && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 text-emerald-600 dark:text-emerald-400" })]
											}, `${opt.number}_${opt.meaning}`);
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: namesQuizSelected === null,
										onClick: () => {
											if (namesQuizIdx + 1 < ASMA_UL_HUSNA.length) {
												setNamesQuizIdx((i) => i + 1);
												setNamesQuizSelected(null);
											} else {
												recordQuizAttempt({
													quizId: "quiz_names_99_recall",
													quizTitle: "99 Names of Allah Recall",
													score: namesQuizScore,
													total: ASMA_UL_HUSNA.length,
													mode: "adult"
												});
												setNamesQuizDone(true);
											}
										},
										className: "w-full min-h-[44px] py-2.5 rounded-2xl bg-[#14532D] disabled:opacity-40 text-white text-xs font-extrabold",
										children: namesQuizIdx + 1 < ASMA_UL_HUSNA.length ? "Next Name" : "Finish Quiz"
									})
								] })
							})
						]
					})]
				});
			}
			case "seerah": {
				const activeSeerah = SEERAH_TIMELINE.find((ev) => ev.id === selectedSeerahId) || SEERAH_TIMELINE[0];
				const thumbs = [
					"/assets/illustrations/adult_mosque_banner.webp",
					"/assets/illustrations/adult_calendar_mosque.webp",
					"/assets/illustrations/adult_99names_scenic.webp"
				];
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "pb-[calc(6.75rem+env(safe-area-inset-bottom))] lg:pb-12 bg-[var(--bg-app)] text-[var(--text-primary)] min-h-full overflow-x-clip transition-colors",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlagshipScreenHeader, {
						bannerOpacity: "vibrant",
						title: deepUi.seerahTitle,
						subtitle: deepUi.seerahSubtitle,
						rightSlot: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								triggerSelectionHaptic();
								setSeerahTab(seerahTab === "Map" ? "Timeline" : "Map");
							},
							className: "min-w-[44px] min-h-[44px] w-11 h-11 rounded-full bg-[#082B1B]/75 border border-[#DFB958]/70 hover:bg-white/10 flex items-center justify-center text-[#FDE68A] active:scale-95 transition",
							title: "Toggle Hijaz Map View",
							"aria-label": "Toggle Hijaz Map View",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-4 h-4" })
						}),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-4 gap-1 bg-[#051E13]/80 border border-[#DFB958]/25 p-1 rounded-full",
							children: [
								"Timeline",
								"Stories",
								"Lessons",
								"Map"
							].map((tName) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									triggerSelectionHaptic();
									setSeerahTab(tName);
								},
								className: `min-h-[38px] py-1.5 rounded-full text-[11.5px] min-[390px]:text-xs font-extrabold transition active:scale-95 ${seerahTab === tName ? "bg-gradient-to-b from-[#FDE073] via-[#F5B935] to-[#E5A31E] text-[#112A1E] shadow-[0_3px_10px_rgba(245,185,53,0.35)]" : "text-emerald-100/90 hover:bg-white/10"}`,
								children: tName
							}, tName))
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "px-4 pt-4 space-y-3 max-w-4xl mx-auto",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col sm:flex-row gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: seerahSearch,
									onChange: (e) => setSeerahSearch(e.target.value),
									placeholder: "Search Seerah events, years or lessons...",
									className: "w-full min-h-[42px] rounded-full ilmizo-input pl-10 pr-4 py-2 text-xs font-medium shadow-2xs"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex gap-1.5",
								children: [
									"All",
									"Makkah",
									"Madinah"
								].map((loc) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setSeerahLocationFilter(loc),
									className: `min-h-[40px] px-3.5 py-1.5 rounded-full text-xs font-extrabold transition ${seerahLocationFilter === loc ? "bg-[#14532D] text-white" : "bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-secondary)]"}`,
									children: loc
								}, loc))
							})]
						}), seerahTab === "Map" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-3",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-3xl bg-[#0F3826] text-white p-4 border-2 border-[#D4AF37] shadow-md space-y-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] uppercase tracking-wider text-amber-300 font-extrabold",
											children: "Interactive Seerah Atlas"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
											className: "text-sm font-extrabold",
											children: "Makkah, Cave Hira & Al-Madinah Route"
										})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Compass, { className: "w-5 h-5 text-amber-300" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "relative rounded-2xl bg-[#092418] border border-emerald-700/50 p-4 space-y-2.5",
										children: SEERAH_TIMELINE.map((ev, i) => {
											const isSelected = ev.id === activeSeerah?.id;
											const isSaved = seerahMilestoneIds.includes(ev.id);
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => setSelectedSeerahId(ev.id),
												className: `w-full text-left rounded-xl p-2.5 border transition flex items-center justify-between ${isSelected ? "bg-amber-400/20 border-amber-300 text-white" : "bg-white/5 border-white/10 text-emerald-100 hover:bg-white/10"}`,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-2.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "w-6 h-6 rounded-full bg-amber-400 text-emerald-950 font-extrabold text-xs flex items-center justify-center tabular-nums",
														children: i + 1
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-xs font-extrabold",
														children: ev.location
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-[11px] text-emerald-200",
														children: [
															ev.title,
															" (",
															ev.years,
															")"
														]
													})] })]
												}), isSaved && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bookmark, { className: "w-3.5 h-3.5 text-amber-300 fill-current" })]
											}, ev.id);
										})
									}),
									activeSeerah && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-2xl bg-[var(--bg-surface)] text-[var(--text-primary)] p-3.5 space-y-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
													className: "text-sm font-extrabold text-[var(--text-primary)]",
													children: activeSeerah.title
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-xs font-bold text-amber-700 dark:text-amber-300",
													children: activeSeerah.years
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-xs text-[var(--text-secondary)] leading-relaxed",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Historical Summary:" }),
													" ",
													activeSeerah.summary
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-xs font-semibold text-[#14532D] dark:text-emerald-200 bg-emerald-50 dark:bg-emerald-900/35 p-2.5 rounded-xl",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Educational Reflection:" }),
													" ",
													activeSeerah.keyLesson
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VerifiedSourceFooter, {
												source: activeSeerah.verification.source,
												reference: activeSeerah.verification.reference
											})
										]
									})
								]
							})
						}) : SEERAH_TIMELINE.filter((ev) => {
							if (seerahLocationFilter !== "All" && !ev.location.toLowerCase().includes(seerahLocationFilter.toLowerCase())) return false;
							if (seerahSearch.trim()) {
								const q = seerahSearch.toLowerCase();
								return ev.title.toLowerCase().includes(q) || ev.summary.toLowerCase().includes(q) || ev.keyLesson.toLowerCase().includes(q) || ev.years.toLowerCase().includes(q);
							}
							return true;
						}).map((ev, idx) => {
							const isExpanded = selectedSeerahId === ev.id;
							const isSaved = seerahMilestoneIds.includes(ev.id);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl bg-[var(--bg-surface)] p-3.5 shadow-2xs border border-[var(--border-subtle)] space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setSelectedSeerahId(isExpanded ? "" : ev.id),
										className: "flex items-center gap-3 text-left flex-1 min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: thumbs[idx % thumbs.length],
											alt: ev.title,
											loading: "lazy",
											decoding: "async",
											className: "w-14 h-14 rounded-xl object-cover shrink-0 border border-amber-300/40"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "text-sm font-extrabold text-[var(--text-primary)]",
												children: ev.title
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-xs text-[var(--text-secondary)] mt-0.5",
												children: [
													ev.years,
													" · ",
													ev.location,
													" ·",
													" ",
													ev.verification.status === "Verified" ? "Verified" : "Review"
												]
											})]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1 shrink-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookmarkPopButton, {
											saved: isSaved,
											onToggle: () => {
												toggleSeerahMilestone(ev.id);
												triggerToast(isSaved ? `Removed "${ev.title}" from studied milestones` : `Marked "${ev.title}" studied & saved`);
											}
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: `w-4 h-4 text-[var(--text-muted)] transition-transform ${isExpanded ? "rotate-90" : ""}` })]
									})]
								}), (seerahTab !== "Timeline" || isExpanded) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "pt-2 border-t border-[var(--divider)] space-y-2 text-xs text-[var(--text-secondary)]",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "leading-relaxed",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
													className: "text-[var(--text-primary)]",
													children: "Verified Historical Account:"
												}),
												" ",
												seerahTab === "Lessons" ? ev.keyLesson : ev.summary
											]
										}),
										seerahTab !== "Lessons" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs font-semibold text-[#14532D] dark:text-emerald-200 bg-emerald-50 dark:bg-emerald-900/35 p-2.5 rounded-xl",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Educational Reflection:" }),
												" ",
												ev.keyLesson
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VerifiedSourceFooter, {
											source: ev.verification.source,
											reference: ev.verification.reference
										})
									]
								})]
							}, ev.id);
						})]
					})]
				});
			}
			case "quran_journal": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuranJournalScreen, { onTriggerToast: triggerToast });
			case "lessons": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdultLessonsScreen, {
				initialTab: lessonsTabRequest.tab,
				tabRequestNonce: lessonsTabRequest.nonce,
				onOpenSpecialModule: (moduleId) => {
					if (moduleId !== "reminder_cards") setCustomReminderAyah(null);
					setActiveSpecialModule(moduleId);
				}
			});
			case "books": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IslamicBooksLibraryScreen, {
				defaultLanguage: language,
				onLanguageChange: setLanguage,
				onToast: triggerToast
			});
			case "quizzes": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdultQuizzesScreen, {});
			case "progress": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdultProgressScreen, {});
			case "qibla": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdultQiblaScreen, {});
			case "tasbih": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdultTasbihScreen, {});
			case "calendar": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdultCalendarScreen, {});
			case "tasks_expenses": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdultTasksAndExpensesScreen, {});
			case "more": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdultMoreSettingsScreen, {});
			case "profile": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdultProfileScreen, {});
			default: return null;
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		...swipeHandlers,
		className: "relative min-h-dvh flex-1 flex flex-col bg-[var(--bg-app)] text-[var(--text-primary)] touch-pan-y transition-colors",
		children: [
			toastMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "fixed top-14 left-1/2 -translate-x-1/2 z-50 bg-[#0F3826] text-amber-200 border border-amber-400/50 px-4 py-2 rounded-full shadow-lg text-xs font-extrabold flex items-center gap-2 max-w-[90vw]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 text-amber-300 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "truncate",
					children: toastMsg
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex-1 will-change-transform",
				style: {
					transform: swipeFeedback.offsetX ? `translateX(${swipeFeedback.offsetX}px)` : void 0,
					transition: swipeFeedback.swiping ? "none" : "transform 220ms cubic-bezier(0.22, 1, 0.36, 1)"
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
					fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScreenSkeleton, {}),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, {
						mode: "wait",
						initial: false,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
							initial: shouldReduceMotion ? false : {
								opacity: 0,
								y: 6
							},
							animate: {
								opacity: 1,
								y: 0
							},
							exit: shouldReduceMotion ? void 0 : {
								opacity: 0,
								y: -4
							},
							transition: {
								duration: .17,
								ease: [
									.22,
									1,
									.36,
									1
								]
							},
							className: "min-h-full",
							children: renderScreen()
						}, adultRoute)
					})
				})
			}),
			!distractionFreeNavHidden && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdultBottomNav, {
				activeRoute: adultRoute,
				onSelectRoute: (route) => {
					if (route === "lessons") setLessonsTabRequest((prev) => ({
						tab: "Hub",
						nonce: prev.nonce + 1
					}));
					setAdultRoute(route);
				},
				t
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FamilyPlusPaywallModal, {
				open: adultPaywallOpen,
				onClose: () => setAdultPaywallOpen(false),
				triggerReason: adultPaywallReason,
				skipParentGate: true,
				onUnlocked: (msg) => triggerToast(msg)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpecialModulesHub, {
				activeModule: activeSpecialModule,
				onClose: () => {
					setActiveSpecialModule(null);
					setCustomReminderAyah(null);
				},
				onNavigateAdultRoute: (route) => setAdultRoute(route),
				onOpenSurahInReader: (surahNum, ayahNum) => openSurahForReading(surahNum, ayahNum || 1),
				reciterName: user.reciterName || "Mishary Rashid Alafasy",
				language,
				initialCustomAyah: customReminderAyah
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OemBatteryGuardSheet, {
				open: batteryGuardOpen,
				onClose: () => setBatteryGuardOpen(false),
				onToast: triggerToast
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FullScreenQuranPlayer, {
				open: fullScreenPlayerOpen,
				onClose: () => setFullScreenPlayerOpen(false),
				user,
				audioState,
				bookmarks,
				onToggleBookmark: (payload) => toggleBookmark(payload),
				onOpenSurahInReader: (surahNum, ayahNum) => openSurahForReading(surahNum, ayahNum),
				onSelectReciter: (reciterName) => updateUser({ reciterName }),
				onSelectPlaybackRate: (playbackRate) => updateUser({ playbackRate }),
				onToast: triggerToast
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RecitationPracticeModal, {
				open: homeRecitationModal.open,
				onClose: () => setHomeRecitationModal((prev) => ({
					...prev,
					open: false
				})),
				user,
				initialSurahNumber: homeRecitationModal.surahNumber
			}),
			surahPayload && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuranFocusModeOverlay, {
				open: readerFocusMode && adultRoute === "quran_read",
				onExit: () => setReaderFocusMode(false),
				surahPayload,
				activeAyahIdx,
				scriptStyle: adultScriptStyle,
				arabicFontScale: user.arabicFontScale || 2,
				darkMode: user.darkMode,
				translationText: surahPayload.ayahs[activeAyahIdx] ? resolveText(surahPayload.ayahs[activeAyahIdx].translations, surahPayload.ayahs[activeAyahIdx].translations.en) : "",
				audioState,
				onChangeFontScale: (scale) => updateUser({ arabicFontScale: scale }),
				onPrevAyah: () => {
					setActiveAyahIdx((idx) => {
						const next = Math.max(0, idx - 1);
						const target = surahPayload.ayahs[next];
						if (target) recordVerseRead(surahPayload.meta.number, target.numberInSurah);
						return next;
					});
				},
				onNextAyah: () => {
					setActiveAyahIdx((idx) => {
						const next = Math.min(surahPayload.ayahs.length - 1, idx + 1);
						const target = surahPayload.ayahs[next];
						if (target) recordVerseRead(surahPayload.meta.number, target.numberInSurah);
						return next;
					});
				},
				onTogglePlayAyah: (ayah) => {
					if (audioState.status === "playing" && audioState.quranSequence.surahNumber === surahPayload.meta.number && audioState.quranSequence.currentAyah === ayah.numberInSurah) audioManager.pause();
					else if (audioState.status === "paused" && audioState.quranSequence.surahNumber === surahPayload.meta.number && audioState.quranSequence.currentAyah === ayah.numberInSurah) audioManager.resume();
					else audioManager.playFullSurah({
						surahNumber: surahPayload.meta.number,
						startFromAyah: ayah.numberInSurah,
						reciterName: user.reciterName,
						rate: user.playbackRate || 1,
						onAyahChange: (sNum, aNum) => {
							if (sNum === surahPayload.meta.number) {
								const nextIdx = surahPayload.ayahs.findIndex((a) => a.numberInSurah === aNum);
								if (nextIdx >= 0) setActiveAyahIdx(nextIdx);
							}
						},
						onError: (msg) => triggerToast(msg)
					});
				}
			})
		]
	});
};
export { AdultModeView, getBookUiLabels as a, translateBookChapter as c, WorshipHubTabs as d, RecitationPracticeModal as f, getBookLanguageOption as i, translateBookOverview as l, tokenizeArabicAyahWords as m, TasbihTapRing as n, getCachedBookChapter as o, normalizeArabicForRecitation as p, getAppShellLocaleLabels as r, getCachedBookOverview as s, StatusCardShareModal as t, OemBatteryGuardSheet as u };
