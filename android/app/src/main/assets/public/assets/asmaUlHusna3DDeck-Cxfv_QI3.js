import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { At as Copy, B as Play, Bt as ChevronRight, C as SlidersHorizontal, Dt as Download, E as Shuffle, H as PenLine, I as Repeat, N as Search, P as RotateCw, T as SkipBack, U as Pause, Ut as Check, Vt as ChevronLeft, Xt as BookMarked, Yt as BookOpen, Zt as Bell, b as Square, g as Tag, k as ShieldAlert, m as Trash2, o as Volume2, on as require_react, rt as Lightbulb, ut as Heart, w as SkipForward, x as Sparkles, y as Star, z as Plus } from "./vendor-icons-DYPQno8Q.js";
import { a as require_jsx_runtime, r as useReducedMotion } from "./vendor-motion-DHL9Z7D6.js";
import { c as TOP_QURAN_VOCAB, g as ALL_114_SURAHS, t as ASMA_UL_HUSNA, v as VERIFIED_RECITER_EDITIONS } from "./data-islamic-content-Ri1lmftv.js";
import { o as Capacitor, s as registerPlugin, t as LocalNotifications } from "./vendor-capacitor-BtYYifC8.js";
import { Ct as ScreenBackButton, Dt as useAudioManager, Et as audioManager, Ot as useAudioPlaybackClock, Xt as COMPLETE_PRAYER_GUIDES, Zt as COMPLETE_SALAH_RECITATIONS, _t as triggerSuccessHaptic, gt as triggerSelectionHaptic, kt as validateSurahAyahRange, lt as SelectSheetField, mt as triggerLightHaptic, ut as BottomSheet, v as useIlmizo, vt as triggerVerseTransitionHaptic } from "./index-XQOItMCL.js";
import "./realHumanArabicAudioService-Br0PZSTj.js";
// src/services/quranScriptEngine.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var SCRIPT_STORAGE_KEY = "ilmizo_quran_script_style_v1";
var SCRIPT_CHANGE_EVENT = "ilmizo-quran-script-change";
function loadQuranScriptStyle() {
	if (typeof localStorage === "undefined") return "uthmani";
	try {
		return localStorage.getItem(SCRIPT_STORAGE_KEY) === "indopak" ? "indopak" : "uthmani";
	} catch {
		return "uthmani";
	}
}
function saveQuranScriptStyle(style) {
	const safeStyle = style === "indopak" ? "indopak" : "uthmani";
	if (typeof localStorage !== "undefined") try {
		localStorage.setItem(SCRIPT_STORAGE_KEY, safeStyle);
	} catch {}
	if (typeof window !== "undefined" && typeof window.dispatchEvent === "function") window.dispatchEvent(new CustomEvent(SCRIPT_CHANGE_EVENT, { detail: safeStyle }));
}
/**
* Shared React hook keeping Madani (Uthmani) vs South Asian IndoPak (15-Line) script
* preference synchronized instantly across Adult Card, Mushaf, Study, and Kids Quran screens.
*/
function useQuranScriptStyle() {
	const [scriptStyle, setScriptStyleState] = (0, import_react.useState)(() => loadQuranScriptStyle());
	(0, import_react.useEffect)(() => {
		if (typeof window === "undefined") return;
		const onChange = (ev) => {
			const detail = ev.detail;
			if (detail === "indopak" || detail === "uthmani") setScriptStyleState(detail);
			else setScriptStyleState(loadQuranScriptStyle());
		};
		window.addEventListener(SCRIPT_CHANGE_EVENT, onChange);
		return () => window.removeEventListener(SCRIPT_CHANGE_EVENT, onChange);
	}, []);
	return [scriptStyle, (0, import_react.useCallback)((next) => {
		saveQuranScriptStyle(next);
		setScriptStyleState(next);
	}, [])];
}
function getArabicScriptFontClass(style) {
	return style === "indopak" ? "font-arabic-indopak" : "font-arabic-uthmani";
}
/**
* Renders verified Quran text tailored for either Madani (Uthmani) or South Asian IndoPak readability.
* Preserves every Arabic word and Tajweed vowel faithfully while adapting Uthmani-only symbols
* (such as Alef Wasla ٱ and Uthmani small high rounded zero ۟) into crisp South Asian Mushaf forms.
*/
function formatAyahTextForScript(arabicUthmani, style) {
	if (!arabicUthmani) return "";
	if (style === "uthmani") return arabicUthmani;
	return arabicUthmani.replace(/\u0671/g, "ا").replace(/\u06DF/g, "ْ").replace(/\u06E0/g, "ْ").replace(/\u06E1/g, "ْ").replace(/\u06CC/g, "ي").replace(/\u0640+/g, "");
}
/**
* Estimates syllable/tajweed-weighted timing boundaries [startRatio, endRatio) for each Arabic word
* in an Ayah so Word-by-Word Live Highlighting smoothly tracks Qari recitation even without
* external server-side millisecond word-timestamp files.
*
* Weights reflect real recitation acoustics:
* - Madd (elongation ٓ / ٰ / long vowels ا و ي) adds duration
* - Shaddah (ّ) adds doubled-consonant hold duration
* - Base Arabic letters contribute proportional articulation duration
*/
function computeWordTimingRanges(words) {
	if (!words || words.length === 0) return [];
	const weights = words.map((rawWord) => {
		const word = rawWord || "";
		let w = 1.2;
		for (let i = 0; i < word.length; i++) {
			const code = word.charCodeAt(i);
			if (code === 1619 || code === 1648) w += 2.2;
			else if (code === 1617) w += 1.35;
			else if (code === 1575 || code === 1608 || code === 1610 || code === 1609 || code === 1649) w += .95;
			else if (code >= 1569 && code <= 1610) w += .8;
			else if (code >= 1611 && code <= 1616) w += .25;
		}
		return Math.max(1.5, w);
	});
	const totalWeight = weights.reduce((acc, v) => acc + v, 0) || 1;
	let cursor = 0;
	return words.map((word, index) => {
		const startRatio = cursor / totalWeight;
		cursor += weights[index];
		return {
			index,
			word,
			startRatio,
			endRatio: index === words.length - 1 ? 1 : cursor / totalWeight
		};
	});
}
/**
* Resolves the 0-based active Arabic word index for a given playback progress ratio (0..1).
* Returns -1 when playback is inactive or progress is out of bounds.
*/
function getActiveWordIndexAtProgress(words, progressRatio) {
	if (!words || words.length === 0) return -1;
	if (!Number.isFinite(progressRatio) || progressRatio < 0) return -1;
	const clamped = Math.max(0, Math.min(.9999, progressRatio));
	const ranges = computeWordTimingRanges(words);
	for (let i = 0; i < ranges.length; i++) if (clamped >= ranges[i].startRatio && clamped < ranges[i].endRatio) return i;
	return ranges.length - 1;
}
// src/services/capacitorNativeBridge.ts
var AZAN_PREFS_STORAGE_KEY = "ilmizo_azan_notification_prefs_v1";
var ADHAN_AUDIO_STREAMS = {
	makkah_haram: {
		label: "Makkah Al-Mukarramah Adhan",
		reciter: "Masjid al-Haram Muadhin (Authentic Adhan MP3)",
		mp3Url: "https://cdn.aladhan.com/audio/adhans/a1.mp3",
		fallbackArabicText: "ٱللَّهُ أَكْبَرُ ٱللَّهُ أَكْبَرُ ، أَشْهَدُ أَنْ لَا إِلَـٰهَ إِلَّا ٱللَّهُ ، حَيَّ عَلَى ٱلصَّلَاةِ"
	},
	alafasy_adhan: {
		label: "Sheikh Mishary Rashid Alafasy Adhan",
		reciter: "Mishary Rashid Alafasy (Authentic Adhan MP3)",
		mp3Url: "https://www.islamcan.com/audio/adhan/azan1.mp3",
		fallbackArabicText: "ٱللَّهُ أَكْبَرُ ٱللَّهُ أَكْبَرُ ، أَشْهَدُ أَنْ لَا إِلَـٰهَ إِلَّا ٱللَّهُ ، حَيَّ عَلَى ٱلْفَلَاحِ"
	},
	madinah_fajr: {
		label: "Madinah Al-Munawwarah Fajr Adhan",
		reciter: "Masjid an-Nabawi Style (Authentic Adhan MP3)",
		mp3Url: "https://cdn.aladhan.com/audio/adhans/a4.mp3",
		fallbackArabicText: "ٱلصَّلَاةُ خَيْرٌ مِنَ ٱلنَّوْمِ ، قَدْ قَامَتِ ٱلصَّلَاةُ"
	}
};
var DEFAULT_AZAN_NOTIFICATION_PREFS = {
	masterEnabled: true,
	defaultAdhanVoice: "makkah_haram",
	prayers: {
		Fajr: {
			enabled: true,
			soundMode: "madinah_fajr",
			minutesBeforeReminder: 0
		},
		Dhuhr: {
			enabled: true,
			soundMode: "makkah_haram",
			minutesBeforeReminder: 0
		},
		Asr: {
			enabled: true,
			soundMode: "makkah_haram",
			minutesBeforeReminder: 0
		},
		Maghrib: {
			enabled: true,
			soundMode: "makkah_haram",
			minutesBeforeReminder: 0
		},
		Isha: {
			enabled: true,
			soundMode: "alafasy_adhan",
			minutesBeforeReminder: 0
		}
	},
	lastScheduledIso: null
};
/**
* Inspects whether Ilmizo is running inside a Capacitor Android/iOS native wrapper
* or a standard Web/PWA environment.
*/
function getCapacitorRuntimeStatus() {
	const isNative = typeof window !== "undefined" && typeof Capacitor?.isNativePlatform === "function" && Capacitor.isNativePlatform();
	const rawPlatform = typeof window !== "undefined" && typeof Capacitor?.getPlatform === "function" ? Capacitor.getPlatform() : "web";
	const platform = rawPlatform === "android" || rawPlatform === "ios" ? rawPlatform : "web";
	let notificationPermission = "unsupported";
	if (typeof Notification !== "undefined") notificationPermission = Notification.permission;
	else if (isNative) notificationPermission = "granted";
	return {
		isNativeApp: isNative,
		platform,
		appId: "com.ilmizo.tarbiyah",
		appName: "Ilmizo - Islamic Learning & Tarbiyah",
		notificationPermission,
		supportsBackgroundLocalNotifications: isNative
	};
}
function loadAzanNotificationPrefs() {
	if (typeof localStorage === "undefined") return { ...DEFAULT_AZAN_NOTIFICATION_PREFS };
	try {
		const raw = localStorage.getItem(AZAN_PREFS_STORAGE_KEY);
		if (!raw) return { ...DEFAULT_AZAN_NOTIFICATION_PREFS };
		const parsed = JSON.parse(raw);
		return {
			masterEnabled: typeof parsed.masterEnabled === "boolean" ? parsed.masterEnabled : DEFAULT_AZAN_NOTIFICATION_PREFS.masterEnabled,
			defaultAdhanVoice: parsed.defaultAdhanVoice || "makkah_haram",
			prayers: {
				Fajr: {
					...DEFAULT_AZAN_NOTIFICATION_PREFS.prayers.Fajr,
					...parsed.prayers?.Fajr || {}
				},
				Dhuhr: {
					...DEFAULT_AZAN_NOTIFICATION_PREFS.prayers.Dhuhr,
					...parsed.prayers?.Dhuhr || {}
				},
				Asr: {
					...DEFAULT_AZAN_NOTIFICATION_PREFS.prayers.Asr,
					...parsed.prayers?.Asr || {}
				},
				Maghrib: {
					...DEFAULT_AZAN_NOTIFICATION_PREFS.prayers.Maghrib,
					...parsed.prayers?.Maghrib || {}
				},
				Isha: {
					...DEFAULT_AZAN_NOTIFICATION_PREFS.prayers.Isha,
					...parsed.prayers?.Isha || {}
				}
			},
			lastScheduledIso: parsed.lastScheduledIso || null
		};
	} catch {
		return { ...DEFAULT_AZAN_NOTIFICATION_PREFS };
	}
}
function saveAzanNotificationPrefs(prefs) {
	if (typeof localStorage === "undefined") return;
	try {
		localStorage.setItem(AZAN_PREFS_STORAGE_KEY, JSON.stringify(prefs));
	} catch {}
}
/**
* Computes the next scheduled Azan notification items from a 5-prayer time map (e.g. { Fajr: "05:12", ... }).
*/
function buildDailyAzanSchedule(params) {
	const { prayerTimes24h, prefs, referenceDate = /* @__PURE__ */ new Date() } = params;
	if (!prefs.masterEnabled) return [];
	const prayerOrder = [
		"Fajr",
		"Dhuhr",
		"Asr",
		"Maghrib",
		"Isha"
	];
	const items = [];
	prayerOrder.forEach((prayer, idx) => {
		const cfg = prefs.prayers[prayer];
		if (!cfg || !cfg.enabled) return;
		const rawTime = prayerTimes24h[prayer] || "12:00";
		const [hhStr, mmStr] = rawTime.split(":");
		const hh = Number(hhStr) || 0;
		const mm = Number(mmStr) || 0;
		const target = new Date(referenceDate);
		target.setHours(hh, mm, 0, 0);
		if (cfg.minutesBeforeReminder > 0) target.setMinutes(target.getMinutes() - cfg.minutesBeforeReminder);
		if (target.getTime() <= referenceDate.getTime()) target.setDate(target.getDate() + 1);
		items.push({
			id: 1001 + idx,
			prayerName: prayer,
			scheduledTime24h: rawTime,
			scheduledDateIso: target.toISOString(),
			title: cfg.minutesBeforeReminder > 0 ? `${prayer} Salah in ${cfg.minutesBeforeReminder} mins` : `Time for ${prayer} Salah (${rawTime})`,
			body: prayer === "Fajr" ? "As-salatu khayrun minan-nawm — Prayer is better than sleep." : `Hayya 'alas-Salah — Come to prayer, come to success (${prayer}).`,
			soundMode: cfg.soundMode
		});
	});
	return items;
}
/**
* Requests notification permission and schedules local notifications via Capacitor LocalNotifications
* (when inside the Android/iOS APK) or Web Notification API (when on Web/PWA).
*/
async function scheduleDailyAzanNotifications(params) {
	const schedule = buildDailyAzanSchedule(params);
	const runtime = getCapacitorRuntimeStatus();
	if (runtime.isNativeApp && typeof LocalNotifications?.schedule === "function") try {
		const perm = await LocalNotifications.requestPermissions();
		if (perm.display === "granted" || perm.display === "prompt") {
			if (runtime.platform === "android" && typeof LocalNotifications.createChannel === "function") await LocalNotifications.createChannel({
				id: "ilmizo_azan_channel",
				name: "Ilmizo Daily Azan Reminders",
				description: "Five daily Salah & Azan alerts",
				importance: 5,
				visibility: 1,
				sound: "adhan_makkah.wav",
				vibration: true
			});
			const pending = await LocalNotifications.getPending?.();
			if (pending?.notifications?.length) await LocalNotifications.cancel({ notifications: pending.notifications.map((n) => ({ id: n.id })) });
			await LocalNotifications.schedule({ notifications: schedule.map((item) => ({
				id: item.id,
				title: item.title,
				body: item.body,
				channelId: runtime.platform === "android" ? "ilmizo_azan_channel" : void 0,
				schedule: {
					at: new Date(item.scheduledDateIso),
					allowWhileIdle: true
				},
				sound: item.soundMode === "silent_visual" ? void 0 : "adhan_makkah.wav"
			})) });
			let exactScheduledCount = 0;
			if (runtime.platform === "android") try {
				const exactRes = await IlmizoPrayerWidgetNative.scheduleExactAdhanAlarms({ alarms: schedule.map((item) => ({
					id: item.id,
					prayerName: item.prayerName,
					triggerAtMillis: new Date(item.scheduledDateIso).getTime(),
					title: item.title,
					body: item.body,
					soundMode: item.soundMode
				})) });
				exactScheduledCount = Number(exactRes?.scheduled || 0);
			} catch {}
			saveAzanNotificationPrefs({
				...params.prefs,
				lastScheduledIso: (/* @__PURE__ */ new Date()).toISOString()
			});
			return {
				ok: true,
				scheduledCount: Math.max(schedule.length, exactScheduledCount),
				schedule,
				message: exactScheduledCount > 0 ? `Scheduled ${exactScheduledCount} Android Exact Background Adhan Alarms (Doze-safe).` : `Scheduled ${schedule.length} native ${runtime.platform.toUpperCase()} background Azan notifications.`
			};
		}
	} catch {}
	if (typeof Notification !== "undefined" && Notification.permission === "default") try {
		await Notification.requestPermission();
	} catch {}
	saveAzanNotificationPrefs({
		...params.prefs,
		lastScheduledIso: (/* @__PURE__ */ new Date()).toISOString()
	});
	return {
		ok: true,
		scheduledCount: schedule.length,
		schedule,
		message: schedule.length > 0 ? `Scheduled ${schedule.length} daily Salah reminders (${schedule.map((s) => s.prayerName).join(", ")}).` : "Azan notifications are currently paused."
	};
}
/**
* Plays an authentic Human Adhan call to prayer when the user taps "Test Adhan Audio"
* or when a foreground prayer alert triggers.
*/
function playHumanAdhanPreview(voice = "makkah_haram", onStatus) {
	if (voice === "silent_visual") {
		if (onStatus) onStatus("Silent visual notification mode selected (no audio played).");
		return;
	}
	const descriptor = ADHAN_AUDIO_STREAMS[voice] || ADHAN_AUDIO_STREAMS.makkah_haram;
	audioManager.playAudioUrl({
		id: `adhan_preview_${voice}`,
		url: descriptor.mp3Url,
		fallbackText: descriptor.fallbackArabicText,
		fallbackLang: "ar-SA",
		allowTtsFallback: true,
		onError: (err) => {
			if (onStatus) onStatus(err);
		}
	});
	if (onStatus) onStatus(`Playing ${descriptor.label} (${descriptor.reciter})`);
}
var IlmizoPrayerWidgetNative = registerPlugin("IlmizoPrayerWidget");
var PERSISTENT_COUNTDOWN_KEY = "ilmizo_persistent_prayer_countdown_v1";
var LAST_WIDGET_PAYLOAD_KEY = "ilmizo_prayer_widget_payload_v1";
function isPersistentPrayerCountdownEnabled() {
	if (typeof localStorage === "undefined") return false;
	try {
		return localStorage.getItem(PERSISTENT_COUNTDOWN_KEY) === "true";
	} catch {
		return false;
	}
}
function getPrayerWidgetPlatformCapability() {
	const runtime = getCapacitorRuntimeStatus();
	if (runtime.isNativeApp && runtime.platform === "android") return {
		platform: "android",
		supportsHomeScreenWidget: true,
		supportsPersistentCountdownNotification: true,
		honestStatusNote: "Native Android AppWidget (Small & Medium) and opt-in ongoing prayer countdown notification are ready on this device."
	};
	if (runtime.isNativeApp && runtime.platform === "ios") return {
		platform: "ios",
		supportsHomeScreenWidget: false,
		supportsPersistentCountdownNotification: false,
		honestStatusNote: "iOS WidgetKit / Live Activities require a Swift Widget Extension compiled in Xcode on macOS."
	};
	return {
		platform: "web",
		supportsHomeScreenWidget: false,
		supportsPersistentCountdownNotification: false,
		honestStatusNote: "Running in Web/PWA mode. Android home-screen widgets & ongoing countdown notifications activate automatically inside the installed Android APK."
	};
}
/**
* Resolves which of the 5 daily prayers is next based on 12-hour or 24-hour time strings.
*/
function resolveNextPrayerForWidget(prayerTimes, now = /* @__PURE__ */ new Date()) {
	const order = [
		"Fajr",
		"Dhuhr",
		"Asr",
		"Maghrib",
		"Isha"
	];
	const nowMinutes = now.getHours() * 60 + now.getMinutes();
	const parseToMinutes = (raw) => {
		if (!raw) return null;
		const match = raw.trim().match(/^(\d{1,2}):(\d{2})(?:\s*(AM|PM))?/i);
		if (!match) return null;
		let h = Number(match[1]);
		const m = Number(match[2]);
		const meridiem = match[3]?.toUpperCase();
		if (meridiem === "PM" && h < 12) h += 12;
		if (meridiem === "AM" && h === 12) h = 0;
		return h * 60 + m;
	};
	for (const name of order) {
		const mins = parseToMinutes(prayerTimes[name]);
		if (mins !== null && mins > nowMinutes) return {
			name,
			time: prayerTimes[name]
		};
	}
	return {
		name: "Fajr",
		time: prayerTimes.Fajr || "5:00 AM"
	};
}
/**
* Persists the latest prayer timings locally and pushes them to the native Android
* AppWidgetProvider & optional ongoing countdown notification when running inside the APK.
*/
async function syncNativePrayerWidget(params) {
	const next = resolveNextPrayerForWidget(params.prayerTimes);
	const countdownEnabled = typeof params.persistentCountdownEnabled === "boolean" ? params.persistentCountdownEnabled : isPersistentPrayerCountdownEnabled();
	const payload = {
		city: params.city || "Jamshedpur",
		hijriDate: params.hijriDate || "1448 AH",
		nextPrayerName: next.name,
		nextPrayerTime: next.time,
		fajr: params.prayerTimes.Fajr,
		dhuhr: params.prayerTimes.Dhuhr,
		asr: params.prayerTimes.Asr,
		maghrib: params.prayerTimes.Maghrib,
		isha: params.prayerTimes.Isha,
		persistentCountdownEnabled: countdownEnabled,
		updatedAtIso: (/* @__PURE__ */ new Date()).toISOString()
	};
	if (typeof localStorage !== "undefined") try {
		localStorage.setItem(LAST_WIDGET_PAYLOAD_KEY, JSON.stringify(payload));
	} catch {}
	const runtime = getCapacitorRuntimeStatus();
	if (runtime.isNativeApp && runtime.platform === "android") try {
		const res = await IlmizoPrayerWidgetNative.syncPrayerSchedule(payload);
		return {
			syncedNative: Boolean(res?.synced),
			widgetsUpdated: Number(res?.widgetsUpdated || 0),
			countdownActive: Boolean(res?.countdownActive),
			payload
		};
	} catch {
		return {
			syncedNative: false,
			widgetsUpdated: 0,
			countdownActive: false,
			payload
		};
	}
	return {
		syncedNative: false,
		widgetsUpdated: 0,
		countdownActive: false,
		payload
	};
}
async function setPersistentPrayerCountdownEnabled(enabled) {
	if (typeof localStorage !== "undefined") try {
		localStorage.setItem(PERSISTENT_COUNTDOWN_KEY, enabled ? "true" : "false");
	} catch {}
	const runtime = getCapacitorRuntimeStatus();
	if (runtime.isNativeApp && runtime.platform === "android") try {
		const res = await IlmizoPrayerWidgetNative.setPersistentCountdown({ enabled });
		return {
			enabled: Boolean(res?.enabled ?? enabled),
			syncedNative: true,
			countdownActive: Boolean(res?.countdownActive)
		};
	} catch {
		return {
			enabled,
			syncedNative: false,
			countdownActive: false
		};
	}
	return {
		enabled,
		syncedNative: false,
		countdownActive: false
	};
}
/**
* Triggers Android 8+ native AppWidgetManager.requestPinAppWidget() so users can add
* the Compact (2x1) or Full 5-Prayer (4x2) Salah Widget to their home screen in 1 tap.
*/
async function requestPinNativePrayerWidget(size = "medium") {
	const runtime = getCapacitorRuntimeStatus();
	if (runtime.isNativeApp && runtime.platform === "android") try {
		const res = await IlmizoPrayerWidgetNative.requestPinPrayerWidget({ size });
		if (res?.requested) return {
			requested: true,
			supported: true,
			message: size === "medium" ? "Pin request sent! Tap \"Add\" on your Android Home Screen for the 5-Prayer Widget." : "Pin request sent! Tap \"Add\" on your Android Home Screen for the Compact Prayer Widget."
		};
		return {
			requested: false,
			supported: Boolean(res?.supported),
			message: res?.reason || "Long-press your Android Home Screen -> Widgets -> Ilmizo to add the Prayer Widget."
		};
	} catch {
		return {
			requested: false,
			supported: false,
			message: "Long-press your Android Home Screen -> Widgets -> Ilmizo to place the Salah Widget."
		};
	}
	return {
		requested: false,
		supported: false,
		message: "Install the Ilmizo Android APK to pin the live Salah Widget directly to your phone Home Screen."
	};
}
// src/hooks/useQuranAudioSync.ts
/**
* Unified Quran audio synchronization hook shared by Adult (Card, Mushaf & Study views)
* and Kids Quran learning screens. Monitors centralized audioManager events to keep:
* - active verse index auto-advancing cleanly,
* - subtle @capacitor/haptics feedback on verse transitions,
* - smooth auto-scrolling onto the reciting Ayah, and
* - consistent playback progress tracking & verse highlight state.
*/
function useQuranAudioSync({ surahNumber, ayahs, activeAyahIdx, onAyahIndexChange, onVerseAdvance, enabled = true, enableHaptics = true, autoScroll = true }) {
	const audioState = useAudioManager();
	const prefersReducedMotion = useReducedMotion();
	const ayahElementMapRef = (0, import_react.useRef)(/* @__PURE__ */ new Map());
	const lastTrackedTransitionRef = (0, import_react.useRef)(null);
	const lastScrolledKeyRef = (0, import_react.useRef)(null);
	const onAyahIndexChangeRef = (0, import_react.useRef)(onAyahIndexChange);
	const onVerseAdvanceRef = (0, import_react.useRef)(onVerseAdvance);
	onAyahIndexChangeRef.current = onAyahIndexChange;
	onVerseAdvanceRef.current = onVerseAdvance;
	const seq = audioState.quranSequence;
	const isSameSurah = seq.surahNumber === surahNumber;
	const isPlayingThisSurah = isSameSurah && (audioState.status === "playing" || audioState.status === "loading");
	const isPausedThisSurah = isSameSurah && audioState.status === "paused";
	const isActiveThisSurah = isPlayingThisSurah || isPausedThisSurah;
	const playingAyahNumber = isActiveThisSurah && typeof seq.currentAyah === "number" ? seq.currentAyah : null;
	const registerAyahElement = (0, import_react.useCallback)((ayahNumberInSurah) => {
		return (el) => {
			if (el) ayahElementMapRef.current.set(ayahNumberInSurah, el);
			else ayahElementMapRef.current.delete(ayahNumberInSurah);
		};
	}, []);
	const scrollToAyah = (0, import_react.useCallback)((ayahNumberInSurah) => {
		if (typeof window === "undefined") return;
		const runScroll = () => {
			const target = ayahElementMapRef.current.get(ayahNumberInSurah);
			if (!target || typeof target.scrollIntoView !== "function") return;
			try {
				target.scrollIntoView({
					behavior: prefersReducedMotion ? "auto" : "smooth",
					block: "center",
					inline: "nearest"
				});
			} catch {
				target.scrollIntoView();
			}
		};
		if (typeof window.requestAnimationFrame === "function") window.requestAnimationFrame(runScroll);
		else runScroll();
	}, [prefersReducedMotion]);
	(0, import_react.useEffect)(() => {
		if (!isActiveThisSurah) {
			lastTrackedTransitionRef.current = null;
			lastScrolledKeyRef.current = null;
		}
	}, [isActiveThisSurah, surahNumber]);
	(0, import_react.useEffect)(() => {
		if (!enabled || !isActiveThisSurah || playingAyahNumber === null) return;
		const targetIdx = ayahs.findIndex((a) => a.numberInSurah === playingAyahNumber);
		if (targetIdx >= 0 && targetIdx !== activeAyahIdx) onAyahIndexChangeRef.current(targetIdx);
		const transitionKey = `${surahNumber}:${playingAyahNumber}:r${seq.currentRepetition}`;
		const prevKey = lastTrackedTransitionRef.current;
		if (prevKey !== transitionKey) {
			lastTrackedTransitionRef.current = transitionKey;
			if (prevKey !== null && enableHaptics && audioState.status === "playing") triggerVerseTransitionHaptic();
			if (prevKey !== null) onVerseAdvanceRef.current?.(playingAyahNumber);
		}
		if (autoScroll && lastScrolledKeyRef.current !== transitionKey) {
			lastScrolledKeyRef.current = transitionKey;
			scrollToAyah(playingAyahNumber);
		}
	}, [
		enabled,
		isActiveThisSurah,
		playingAyahNumber,
		surahNumber,
		ayahs,
		activeAyahIdx,
		seq.currentRepetition,
		audioState.status,
		enableHaptics,
		autoScroll,
		scrollToAyah
	]);
	return {
		audioState,
		isPlayingThisSurah,
		isPausedThisSurah,
		isActiveThisSurah,
		playingAyahNumber,
		progressPercent: (0, import_react.useMemo)(() => {
			if (isActiveThisSurah && playingAyahNumber !== null) {
				const start = seq.startAyah ?? 1;
				const end = seq.endAyah ?? Math.max(1, ayahs.length);
				const span = Math.max(1, end - start + 1);
				const position = Math.max(1, playingAyahNumber - start + 1);
				return Math.min(100, Math.round(position / span * 100));
			}
			if (ayahs.length === 0) return 0;
			return Math.min(100, Math.round((activeAyahIdx + 1) / ayahs.length * 100));
		}, [
			isActiveThisSurah,
			playingAyahNumber,
			seq.startAyah,
			seq.endAyah,
			ayahs.length,
			activeAyahIdx
		]),
		isAyahHighlighted: (0, import_react.useCallback)((ayahNumberInSurah) => isPlayingThisSurah && playingAyahNumber === ayahNumberInSurah, [isPlayingThisSurah, playingAyahNumber]),
		registerAyahElement,
		scrollToAyah
	};
}
// src/services/familyBarakahEngine.ts
var FAMILY_BARAKAH_STORAGE_KEY = "ilmizo_family_barakah_v1";
var FAMILY_BARAKAH_UPDATED_EVENT = "ilmizo:family-barakah-updated";
var DAILY_FAMILY_SUNNAH_CHALLENGES = [
	{
		id: "maghrib_together",
		title: "Pray Maghrib Together at Home",
		kidsPrompt: "Stand beside Mom or Dad and pray Maghrib together!",
		sunnahTip: "Praying in congregation multiplies reward and fills the home with peace.",
		bonusStars: 15
	},
	{
		id: "bismillah_meal",
		title: "Say Bismillah & Eat Together",
		kidsPrompt: "Recite Dua Before Eating aloud together before your meal!",
		sunnahTip: "Eating together from one table brings Barakah into the meal.",
		bonusStars: 15
	},
	{
		id: "mulk_before_sleep",
		title: "Recite 3 Ayahs Together Before Sleep",
		kidsPrompt: "Listen to or recite Surah Al-Ikhlas & Al-Falaq with Mom or Dad before bed!",
		sunnahTip: "Ending the night with Quran brings calm protection until Fajr.",
		bonusStars: 15
	},
	{
		id: "call_elders",
		title: "Check In on Grandparents or Elders",
		kidsPrompt: "Give Salam and share a kind message with your grandparents or elders!",
		sunnahTip: "Maintaining family ties (Silat al-Rahim) increases Barakah in life.",
		bonusStars: 15
	},
	{
		id: "salam_first",
		title: "Be First to Say Assalamu Alaikum",
		kidsPrompt: "Say Assalamu Alaikum with a big smile to everyone at home today!",
		sunnahTip: "Spreading Salam grows love and warmth across the whole household.",
		bonusStars: 15
	},
	{
		id: "sadaqah_jar",
		title: "Drop a Coin in the Family Sadaqah Jar",
		kidsPrompt: "Put a small charity coin together in your family Sadaqah box!",
		sunnahTip: "Charity never decreases wealth — even a small coin given regularly is beloved.",
		bonusStars: 15
	},
	{
		id: "salawat_together",
		title: "Send 10 Salawat on the Prophet (ﷺ)",
		kidsPrompt: "Say Allahumma salli ala Muhammad 10 times together with your family!",
		sunnahTip: "Whoever sends one Salawat upon the Prophet (ﷺ), Allah sends ten blessings upon them.",
		bonusStars: 15
	},
	{
		id: "help_table",
		title: "Set & Clear the Meal Table Together",
		kidsPrompt: "Help Mom or Dad set the table and tidy up after eating!",
		sunnahTip: "The Prophet (ﷺ) served his own family at home with humility and joy.",
		bonusStars: 15
	},
	{
		id: "alhamdulillah_circle",
		title: "Share 1 Blessing You Thank Allah For",
		kidsPrompt: "Tell your family one thing you said Alhamdulillah for today!",
		sunnahTip: "Gratitude turns what we already have into abundance.",
		bonusStars: 15
	},
	{
		id: "wudu_sunnah",
		title: "Practice Calm Wudu Without Wasting Water",
		kidsPrompt: "Make neat Wudu carefully without wasting a single drop of water!",
		sunnahTip: "Conserving water during Wudu is a beautiful Sunnah of the Prophet (ﷺ).",
		bonusStars: 15
	},
	{
		id: "evening_adhkar",
		title: "Recite Evening Protection Duas Together",
		kidsPrompt: "Recite Ayat al-Kursi or the 3 Quls with your family this evening!",
		sunnahTip: "Evening Adhkar wrap the whole home in tranquility and protection.",
		bonusStars: 15
	},
	{
		id: "prophet_story",
		title: "Share One Short Prophet Story Together",
		kidsPrompt: "Read or listen to 1 Prophet story together and talk about its lesson!",
		sunnahTip: "Stories of the Prophets plant courage, honesty, and faith in young hearts.",
		bonusStars: 15
	},
	{
		id: "dua_for_ummah",
		title: "Make a Kind Dua for Neighbors & the Ummah",
		kidsPrompt: "Raise your hands together and make a sweet Dua for your neighbors and friends!",
		sunnahTip: "The angels say \"Ameen, and for you the same\" when you pray for others.",
		bonusStars: 15
	},
	{
		id: "smile_sunnah",
		title: "Give a Warm Smile & Kind Compliment",
		kidsPrompt: "Give a genuine smile and say something kind to someone in your family!",
		sunnahTip: "Your smile for your brother or sister is counted as charity (Sadaqah).",
		bonusStars: 15
	}
];
function getStorageSafe() {
	try {
		if (typeof globalThis !== "undefined" && "localStorage" in globalThis && globalThis.localStorage) return globalThis.localStorage;
	} catch {}
	return null;
}
function uniqueTrimmedDates(dates) {
	return Array.from(new Set(dates.filter((d) => typeof d === "string" && /^\d{4}-\d{2}-\d{2}$/.test(d)))).sort().slice(-120);
}
function getLocalDateKeyForBarakah(date = /* @__PURE__ */ new Date()) {
	return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}
function parseDateKeyToUtcMidnight(dateKey) {
	const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateKey);
	if (!match) return null;
	const year = Number(match[1]);
	const month = Number(match[2]) - 1;
	const day = Number(match[3]);
	return Date.UTC(year, month, day);
}
function shiftDateKey(dateKey, deltaDays) {
	const utc = parseDateKeyToUtcMidnight(dateKey);
	if (utc === null) return dateKey;
	const next = new Date(utc + deltaDays * 864e5);
	return `${next.getUTCFullYear()}-${String(next.getUTCMonth() + 1).padStart(2, "0")}-${String(next.getUTCDate()).padStart(2, "0")}`;
}
/**
* Deterministic daily Sunnah challenge so Adult Home and Kids Mode always match on the same day.
*/
function getTodaysFamilyChallenge(dateKey = getLocalDateKeyForBarakah()) {
	const utc = parseDateKeyToUtcMidnight(dateKey);
	return DAILY_FAMILY_SUNNAH_CHALLENGES[((utc !== null ? Math.floor(utc / 864e5) : 0) % DAILY_FAMILY_SUNNAH_CHALLENGES.length + DAILY_FAMILY_SUNNAH_CHALLENGES.length) % DAILY_FAMILY_SUNNAH_CHALLENGES.length];
}
function createEmptyState() {
	return {
		adultCheckedDates: [],
		childCheckedDatesByChildId: {},
		completedTogetherDates: []
	};
}
function loadFamilyBarakahState() {
	const storage = getStorageSafe();
	if (!storage) return createEmptyState();
	try {
		const raw = storage.getItem(FAMILY_BARAKAH_STORAGE_KEY);
		if (!raw) return createEmptyState();
		const parsed = JSON.parse(raw);
		const adultCheckedDates = uniqueTrimmedDates(Array.isArray(parsed.adultCheckedDates) ? parsed.adultCheckedDates : []);
		const childCheckedDatesByChildId = {};
		if (parsed.childCheckedDatesByChildId && typeof parsed.childCheckedDatesByChildId === "object") {
			for (const [childId, list] of Object.entries(parsed.childCheckedDatesByChildId)) if (typeof childId === "string" && Array.isArray(list)) childCheckedDatesByChildId[childId] = uniqueTrimmedDates(list);
		}
		return {
			adultCheckedDates,
			childCheckedDatesByChildId,
			completedTogetherDates: uniqueTrimmedDates(Array.isArray(parsed.completedTogetherDates) ? parsed.completedTogetherDates : [])
		};
	} catch {
		return createEmptyState();
	}
}
function saveFamilyBarakahState(state) {
	const normalized = {
		adultCheckedDates: uniqueTrimmedDates(state.adultCheckedDates),
		childCheckedDatesByChildId: Object.fromEntries(Object.entries(state.childCheckedDatesByChildId).map(([cid, dates]) => [cid, uniqueTrimmedDates(dates)])),
		completedTogetherDates: uniqueTrimmedDates(state.completedTogetherDates)
	};
	const storage = getStorageSafe();
	if (storage) try {
		storage.setItem(FAMILY_BARAKAH_STORAGE_KEY, JSON.stringify(normalized));
	} catch {}
	if (typeof window !== "undefined" && typeof window.dispatchEvent === "function") window.dispatchEvent(new CustomEvent(FAMILY_BARAKAH_UPDATED_EVENT));
	return normalized;
}
function isAdultFamilyBarakahDone(state, dateKey) {
	return state.adultCheckedDates.includes(dateKey);
}
function isChildFamilyBarakahDone(state, childId, dateKey) {
	const list = state.childCheckedDatesByChildId[childId];
	return Array.isArray(list) ? list.includes(dateKey) : false;
}
function anyChildDoneOnDate(state, dateKey) {
	return Object.values(state.childCheckedDatesByChildId).some((dates) => dates.includes(dateKey));
}
function recomputeTogetherDates(state, dateKey) {
	const bothDone = state.adultCheckedDates.includes(dateKey) && anyChildDoneOnDate(state, dateKey);
	const existing = state.completedTogetherDates.filter((d) => d !== dateKey);
	if (bothDone) existing.push(dateKey);
	return uniqueTrimmedDates(existing);
}
function toggleAdultFamilyBarakah(dateKey = getLocalDateKeyForBarakah()) {
	const prev = loadFamilyBarakahState();
	const wasTogether = prev.completedTogetherDates.includes(dateKey);
	const currentlyDone = prev.adultCheckedDates.includes(dateKey);
	const nextAdultDates = currentlyDone ? prev.adultCheckedDates.filter((d) => d !== dateKey) : [...prev.adultCheckedDates, dateKey];
	const draft = {
		...prev,
		adultCheckedDates: uniqueTrimmedDates(nextAdultDates)
	};
	draft.completedTogetherDates = recomputeTogetherDates(draft, dateKey);
	const saved = saveFamilyBarakahState(draft);
	const completedTogetherToday = saved.completedTogetherDates.includes(dateKey);
	return {
		state: saved,
		adultDone: !currentlyDone,
		completedTogetherToday,
		newlyCompletedTogether: !wasTogether && completedTogetherToday
	};
}
function markChildFamilyBarakahDone(childId, dateKey = getLocalDateKeyForBarakah()) {
	const prev = loadFamilyBarakahState();
	const wasTogether = prev.completedTogetherDates.includes(dateKey);
	const prevChildDates = prev.childCheckedDatesByChildId[childId] || [];
	const nextChildDates = prevChildDates.includes(dateKey) ? prevChildDates : [...prevChildDates, dateKey];
	const draft = {
		...prev,
		childCheckedDatesByChildId: {
			...prev.childCheckedDatesByChildId,
			[childId]: uniqueTrimmedDates(nextChildDates)
		}
	};
	draft.completedTogetherDates = recomputeTogetherDates(draft, dateKey);
	const saved = saveFamilyBarakahState(draft);
	const completedTogetherToday = saved.completedTogetherDates.includes(dateKey);
	return {
		state: saved,
		completedTogetherToday,
		newlyCompletedTogether: !wasTogether && completedTogetherToday
	};
}
/**
* Counts consecutive days where BOTH parent and child completed the daily Family Barakah challenge.
* Keeps yesterday's streak alive while today is still in progress.
*/
function computeFamilyBarakahStreak(completedTogetherDates, todayDateKey = getLocalDateKeyForBarakah()) {
	const dateSet = new Set(completedTogetherDates);
	if (dateSet.size === 0) return 0;
	let cursor = todayDateKey;
	if (!dateSet.has(cursor)) {
		const yesterday = shiftDateKey(todayDateKey, -1);
		if (!dateSet.has(yesterday)) return 0;
		cursor = yesterday;
	}
	let streak = 0;
	while (dateSet.has(cursor)) {
		streak += 1;
		cursor = shiftDateKey(cursor, -1);
	}
	return streak;
}
var PARENT_BLESSING_STORAGE_KEY = "ilmizo_parent_blessings_v1";
var PARENT_BLESSING_UPDATED_EVENT = "ilmizo:parent-blessing-updated";
var PARENT_BLESSING_PRESETS = [
	{
		id: "proud_of_you",
		title: {
			en: "Shabash! So Proud of You",
			hi: "शाबाश! हमें तुम पर नाज़ है",
			ur: "شاباش! ہمیں تم پر فخر ہے",
			hinglish: "Shabash! Ammi/Abbu Ko Tum Par Naaz Hai"
		},
		message: {
			en: "MashaAllah! Keep loving Allah and doing your daily Deen steps with a smile.",
			hi: "माशाअल्लाह! ऐसे ही मुस्कुराते हुए रोज़ाना दीन सीखते रहो।",
			ur: "ماشاءاللہ! اسی طرح مسکراتے ہوئے روزانہ دین سیکھتے رہو۔",
			hinglish: "MashaAllah! Aise hi muskurate hue rozana Deen seekhte raho."
		},
		duaArabic: "بَارَكَ اللَّهُ فِيكَ وَزَادَكَ عِلْمًا",
		duaMeaning: {
			en: "May Allah bless you and increase you in knowledge.",
			hi: "अल्लाह तुम में बरकत दे और तुम्हारा इल्म बढ़ाए।",
			ur: "اللہ تم میں برکت دے اور تمہارے علم میں اضافہ فرمائے۔",
			hinglish: "Allah tum mein barakah de aur tumhara ilm badhaye."
		},
		bonusStars: 5
	},
	{
		id: "story_unlocked",
		title: {
			en: "Bedtime Hero Story Gift!",
			hi: "आज की हीरो स्टोरी तुम्हारा तोहफ़ा!",
			ur: "آج کی اسلامی کہانی تمہارا تحفہ!",
			hinglish: "Aaj Ki Hero Story Tumhara Gift Hai!"
		},
		message: {
			en: "Because you tried so well today, let’s listen to your favorite Islamic Hero Story tonight!",
			hi: "आज तुमने बहुत अच्छी कोशिश की, आज रात हम तुम्हारी पसंदीदा इस्लामी कहानी सुनेंगे!",
			ur: "آج تم نے بہت اچھی کوشش کی، آج رات ہم تمہاری پسندیدہ اسلامی کہانی سنیں گے!",
			hinglish: "Aaj tumne bahut achhi koshish ki, raat ko tumhari favourite Islamic Hero Story sunenge!"
		},
		duaArabic: "رَبِّ زِدْنِي عِلْمًا",
		duaMeaning: {
			en: "My Lord, increase me in beneficial knowledge.",
			hi: "ऐ मेरे रब, मेरे इल्म में इज़ाफ़ा फ़रमा।",
			ur: "اے میرے رب، میرے علم میں اضافہ فرما۔",
			hinglish: "Aye mere Rabb, mere ilm mein izafa farma."
		},
		bonusStars: 5
	},
	{
		id: "hafiz_dua",
		title: {
			en: "Quran Star Blessing",
			hi: "क़ुरआन स्टार की दुआ",
			ur: "قرآن اسٹار کی دعا",
			hinglish: "Quran Star Ki Special Dua"
		},
		message: {
			en: "May Allah make the Noble Quran the light of your heart and guide every step you take.",
			hi: "अल्लाह पाक क़ुरआन को तुम्हारे दिल का नूर बनाए और हर क़दम पर हिदायत दे।",
			ur: "اللہ پاک قرآن کو تمہارے دل کا نور بنائے اور ہر قدم پر ہدایت دے۔",
			hinglish: "Allah Pak Quran ko tumhare dil ka noor banaye aur har qadam par hidayat de."
		},
		duaArabic: "اللَّهُمَّ اجْعَلِ الْقُرْآنَ رَبِيعَ قَلْبِهِ",
		duaMeaning: {
			en: "O Allah, make the Quran the spring of their heart.",
			hi: "ऐ अल्लाह, क़ुरआन को इनके दिल की बहार बना दे।",
			ur: "اے اللہ، قرآن کو ان کے دل کی بہار بنا دے۔",
			hinglish: "Aye Allah, Quran ko inke dil ki bahaar bana de."
		},
		bonusStars: 5
	},
	{
		id: "kind_akhlaq",
		title: {
			en: "Beautiful Akhlaq Award",
			hi: "बेहतरीन अख़लाक़ का इनाम",
			ur: "بہترین اخلاق کا انعام",
			hinglish: "Best Akhlaq & Kindness Award"
		},
		message: {
			en: "Your kind words, respect, and sweet smile made our whole home happy today!",
			hi: "तुम्हारी प्यारी बातों, अदब और मुस्कान ने आज पूरे घर को ख़ुश कर दिया!",
			ur: "تمہاری پیاری باتوں، ادب اور مسکراہٹ نے آج پورے گھر کو خوش کر دیا!",
			hinglish: "Tumhari pyari baaton, adab aur smile ne aaj pure ghar ko khush kar diya!"
		},
		duaArabic: "جَزَاكَ اللَّهُ خَيْرًا كَثِيرًا",
		duaMeaning: {
			en: "May Allah reward you with abundant goodness.",
			hi: "अल्लाह तुम्हें बहुत बेहतर बदला दे।",
			ur: "اللہ تمہیں بہت بہترین جزا دے۔",
			hinglish: "Allah tumhe bahut behtareen badla de."
		},
		bonusStars: 5
	}
];
function loadAllParentBlessings() {
	const storage = getStorageSafe();
	if (!storage) return [];
	try {
		const raw = storage.getItem(PARENT_BLESSING_STORAGE_KEY);
		if (!raw) return [];
		const parsed = JSON.parse(raw);
		return Array.isArray(parsed) ? parsed : [];
	} catch {
		return [];
	}
}
function saveAllParentBlessings(notes) {
	const storage = getStorageSafe();
	if (storage) try {
		storage.setItem(PARENT_BLESSING_STORAGE_KEY, JSON.stringify(notes.slice(-30)));
	} catch {}
	if (typeof window !== "undefined" && typeof window.dispatchEvent === "function") window.dispatchEvent(new CustomEvent(PARENT_BLESSING_UPDATED_EVENT));
}
function sendParentBlessingToChild(input) {
	const note = {
		id: `blessing_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
		childId: input.childId,
		senderName: (input.senderName || "Mom / Dad").trim(),
		presetId: input.presetId,
		title: input.title.trim(),
		message: input.message.trim(),
		duaArabic: input.duaArabic.trim(),
		duaMeaning: input.duaMeaning.trim(),
		bonusStars: Math.max(0, Math.min(25, input.bonusStars ?? 5)),
		createdAtIso: (/* @__PURE__ */ new Date()).toISOString()
	};
	saveAllParentBlessings([...loadAllParentBlessings(), note]);
	return note;
}
function getLatestParentBlessingForChild(childId) {
	const list = loadAllParentBlessings().filter((n) => n.childId === childId);
	if (list.length === 0) return null;
	return list[list.length - 1] || null;
}
function markParentBlessingSeen(noteId) {
	const list = loadAllParentBlessings();
	let updatedNote = null;
	const next = list.map((n) => {
		if (n.id === noteId) {
			updatedNote = {
				...n,
				seenAtIso: n.seenAtIso || (/* @__PURE__ */ new Date()).toISOString()
			};
			return updatedNote;
		}
		return n;
	});
	if (updatedNote) saveAllParentBlessings(next);
	return updatedNote;
}
// src/hooks/useSwipeNavigation.ts
var ADULT_ROUTE_ORDER = [
	"home",
	"quran_list",
	"quran_read",
	"hifz",
	"salah",
	"duas",
	"names99",
	"seerah",
	"lessons",
	"books",
	"quizzes",
	"progress",
	"qibla",
	"tasbih",
	"calendar",
	"more",
	"profile",
	"tasks_expenses"
];
var KIDS_ROUTE_ORDER = [
	"kids_home",
	"arabic_learn",
	"todays_quest",
	"quran_learning",
	"recitation_practice",
	"duas_learning",
	"salah_learning",
	"stories",
	"adventure_map",
	"daily_quiz",
	"good_deed",
	"family_challenge",
	"mission_complete",
	"kids_progress",
	"needs_practice",
	"badges",
	"certificate"
];
function isInsideInteractiveOrScrollableElement(target) {
	if (!(target instanceof HTMLElement)) return false;
	return Boolean(target.closest("input, textarea, select, [data-no-swipe=\"true\"], .overflow-x-auto"));
}
function useSwipeNavigation({ routes, activeRoute, onSelectRoute, isRTL = false, minSwipeDistance = 52, maxSwipeTimeMs = 700, enabled = true }) {
	const touchStartRef = (0, import_react.useRef)(null);
	const [feedback, setFeedback] = (0, import_react.useState)({
		direction: null,
		offsetX: 0,
		swiping: false
	});
	const currentIndex = Math.max(0, routes.indexOf(activeRoute));
	const goToNext = (0, import_react.useCallback)(() => {
		if (!enabled || routes.length === 0) return;
		const nextIdx = (currentIndex + 1) % routes.length;
		setFeedback({
			direction: "next",
			offsetX: 0,
			swiping: false
		});
		onSelectRoute(routes[nextIdx]);
	}, [
		currentIndex,
		enabled,
		onSelectRoute,
		routes
	]);
	const goToPrev = (0, import_react.useCallback)(() => {
		if (!enabled || routes.length === 0) return;
		const prevIdx = (currentIndex - 1 + routes.length) % routes.length;
		setFeedback({
			direction: "prev",
			offsetX: 0,
			swiping: false
		});
		onSelectRoute(routes[prevIdx]);
	}, [
		currentIndex,
		enabled,
		onSelectRoute,
		routes
	]);
	const onTouchStart = (0, import_react.useCallback)((e) => {
		if (!enabled || e.touches.length !== 1) return;
		const touch = e.touches[0];
		touchStartRef.current = {
			x: touch.clientX,
			y: touch.clientY,
			time: Date.now(),
			ignore: isInsideInteractiveOrScrollableElement(e.target)
		};
	}, [enabled]);
	const onTouchMove = (0, import_react.useCallback)((e) => {
		const start = touchStartRef.current;
		if (!enabled || !start || start.ignore || e.touches.length !== 1) return;
		const touch = e.touches[0];
		const deltaX = touch.clientX - start.x;
		const deltaY = touch.clientY - start.y;
		if (Math.abs(deltaX) > 18 && Math.abs(deltaX) > Math.abs(deltaY) * 1.35) {
			const dampedOffset = Math.max(-48, Math.min(48, deltaX * .25));
			setFeedback((prev) => ({
				...prev,
				offsetX: dampedOffset,
				swiping: true
			}));
		}
	}, [enabled]);
	const onTouchEnd = (0, import_react.useCallback)((e) => {
		const start = touchStartRef.current;
		touchStartRef.current = null;
		if (!enabled || !start || start.ignore || e.changedTouches.length === 0) {
			setFeedback((prev) => prev.swiping ? {
				...prev,
				offsetX: 0,
				swiping: false
			} : prev);
			return;
		}
		const touch = e.changedTouches[0];
		const deltaX = touch.clientX - start.x;
		const deltaY = touch.clientY - start.y;
		if (!(Date.now() - start.time <= maxSwipeTimeMs && Math.abs(deltaX) >= minSwipeDistance && Math.abs(deltaX) > Math.abs(deltaY) * 1.35)) {
			setFeedback({
				direction: null,
				offsetX: 0,
				swiping: false
			});
			return;
		}
		const swipedLeft = deltaX < 0;
		if (isRTL) {
			if (swipedLeft) goToPrev();
			else goToNext();
		} else if (swipedLeft) goToNext();
		else goToPrev();
	}, [
		enabled,
		goToNext,
		goToPrev,
		isRTL,
		maxSwipeTimeMs,
		minSwipeDistance
	]);
	const onTouchCancel = (0, import_react.useCallback)(() => {
		touchStartRef.current = null;
		setFeedback({
			direction: null,
			offsetX: 0,
			swiping: false
		});
	}, []);
	return {
		currentIndex,
		totalRoutes: routes.length,
		goToNext,
		goToPrev,
		feedback,
		swipeHandlers: {
			onTouchStart,
			onTouchMove,
			onTouchEnd,
			onTouchCancel
		}
	};
}
// src/engines/quranJournalAndWordEngine.ts
var TADABBUR_DISCLAIMER = {
	en: "Personal Tadabbur reflection is for self-accountability and spiritual contemplation; it is not scholarly Tafsir.",
	hi: "व्यक्तिगत तदब्बुर (चिंतन) आत्म-सुधार के लिए है; यह आलिमों की आधिकारिक तफ़्सीर नहीं है।",
	ur: "ذاتی تدبر اور غور و فکر اپنی اصلاح کے لیے ہے؛ یہ مستند علمی تفسیر کا متبادل نہیں ہے۔",
	hinglish: "Personal Tadabbur reflection apni islah ke liye hai; yeh scholarly Tafsir nahi hai.",
	ar: "التدبر الشخصي هو للتأمل ومحاسبة النفس، وليس تفسيراً علمياً معتمداً للآية."
};
var TADABBUR_REFLECTION_PROMPTS = [
	{
		id: "tadabbur_learn",
		prompt: "What did I learn from this Ayah?",
		localizedPrompts: {
			en: "What did I learn from this Ayah?",
			hi: "इस आयत से मैंने क्या सीखा?",
			ur: "اس آیت سے میں نے کیا سیکھا؟",
			hinglish: "Is Ayah se maine kya seekha?",
			ar: "ماذا تعلمت من هذه الآية؟"
		}
	},
	{
		id: "tadabbur_improve",
		prompt: "What should I improve in my character or worship?",
		localizedPrompts: {
			en: "What should I improve in my character or worship?",
			hi: "मुझे अपने अख़लाक़ या इबादत में क्या सुधारना चाहिए?",
			ur: "مجھے اپنے اخلاق یا عبادت میں کیا بہتری لانی چاہیے؟",
			hinglish: "Mujhe apne akhlaq ya ibadat mein kya behtar karna chahiye?",
			ar: "ما الذي ينبغي أن أحسّنه في خُلقي أو عبادتي؟"
		}
	},
	{
		id: "tadabbur_apply",
		prompt: "How can I apply this Ayah today?",
		localizedPrompts: {
			en: "How can I apply this Ayah today?",
			hi: "मैं आज इस आयत पर कैसे अमल कर सकता/सकती हूँ?",
			ur: "میں آج اس آیت پر کیسے عمل کر سکتا/سکتی ہوں؟",
			hinglish: "Main aaj is Ayah par kaise amal kar sakta hoon?",
			ar: "كيف يمكنني تطبيق هذه الآية في يومي؟"
		}
	},
	{
		id: "tadabbur_explore",
		prompt: "What question do I want to explore in verified Tafsir?",
		localizedPrompts: {
			en: "What question do I want to explore in verified Tafsir?",
			hi: "मैं प्रामाणिक तफ़्सीर में कौन-सा सवाल और गहराई से समझना चाहता/चाहती हूँ?",
			ur: "میں مستند تفسیر میں کون سا نکتہ مزید تلاش کرنا چاہتا/چاہتی ہوں؟",
			hinglish: "Main verified Tafsir mein kaun sa sawal aur samajhna chahta hoon?",
			ar: "ما السؤال الذي أودّ البحث عنه في كتب التفسير المعتمدة؟"
		}
	}
];
function buildUnifiedQuranJournalEntries(params) {
	const entries = [];
	for (const bm of params.bookmarks || []) entries.push({
		id: `bm_${bm.id}`,
		kind: "bookmark",
		surahNumber: bm.surahNumber,
		surahName: bm.surahName,
		ayahNumber: bm.ayahNumber,
		referenceLabel: `${bm.surahName} (${bm.surahNumber}:${bm.ayahNumber})`,
		title: bm.customLabel || `Bookmark · ${bm.surahName} ${bm.surahNumber}:${bm.ayahNumber}`,
		body: bm.note || "",
		arabicSnippet: bm.arabicSnippet,
		tags: bm.folder ? [bm.folder] : [],
		folder: bm.folder || "General Bookmarks",
		readingList: bm.readingList,
		createdAt: bm.createdAt,
		updatedAt: bm.updatedAt || bm.createdAt
	});
	for (const note of params.personalNotes || []) {
		const sNum = note.surahNumber || 1;
		const aNum = note.ayahNumber || 1;
		const isTadabbur = Boolean(note.tadabburPrompt) || note.noteType === "tadabbur";
		const kind = note.noteType === "hifz_note" ? "hifz_note" : isTadabbur ? "tadabbur" : "note";
		entries.push({
			id: note.id,
			kind,
			surahNumber: sNum,
			surahName: note.surahReference || `Surah ${sNum}`,
			ayahNumber: aNum,
			referenceLabel: note.surahReference || `${sNum}:${aNum}`,
			title: note.title,
			body: note.body,
			tags: Array.isArray(note.tags) ? note.tags : [],
			tadabburPrompt: note.tadabburPrompt,
			createdAt: note.createdAt,
			updatedAt: note.updatedAt || note.createdAt
		});
	}
	for (const rev of params.revisionItems || []) if (rev.personalNotes && rev.personalNotes.trim()) entries.push({
		id: `hifz_${rev.id}`,
		kind: "hifz_note",
		surahNumber: rev.surahNumber,
		surahName: rev.surahName,
		ayahNumber: rev.startAyah || 1,
		referenceLabel: `${rev.surahName} (${rev.ayahRange})`,
		title: `Hifz Revision Note · ${rev.surahName} ${rev.ayahRange}`,
		body: rev.personalNotes.trim(),
		tags: ["Hifz", rev.difficulty],
		createdAt: rev.lastPracticedAt || rev.dueDate,
		updatedAt: rev.lastPracticedAt || rev.dueDate
	});
	return entries;
}
function queryQuranJournalEntries(entries, options = {}) {
	const { kindFilter = "all", surahFilter = null, tagFilter = null, folderFilter = null, searchQuery = "", dateFrom, dateTo, sortOrder = "newest" } = options;
	const q = searchQuery.trim().toLowerCase();
	return entries.filter((entry) => {
		if (kindFilter !== "all" && entry.kind !== kindFilter) return false;
		if (surahFilter !== null && surahFilter > 0 && entry.surahNumber !== surahFilter) return false;
		if (tagFilter && tagFilter.trim()) {
			const targetTag = tagFilter.trim().toLowerCase();
			if (!entry.tags.some((t) => t.toLowerCase() === targetTag)) return false;
		}
		if (folderFilter && folderFilter.trim()) {
			if ((entry.folder || "").toLowerCase() !== folderFilter.trim().toLowerCase()) return false;
		}
		if (dateFrom && entry.createdAt < dateFrom) return false;
		if (dateTo && entry.createdAt > dateTo) return false;
		if (q) {
			if (![
				entry.title,
				entry.body,
				entry.referenceLabel,
				entry.arabicSnippet || "",
				entry.tadabburPrompt || "",
				entry.folder || "",
				entry.readingList || "",
				`${entry.surahNumber}:${entry.ayahNumber}`,
				...entry.tags
			].join(" ").toLowerCase().includes(q)) return false;
		}
		return true;
	}).sort((a, b) => {
		if (sortOrder === "surah_asc") return a.surahNumber !== b.surahNumber ? a.surahNumber - b.surahNumber : a.ayahNumber - b.ayahNumber;
		if (sortOrder === "surah_desc") return a.surahNumber !== b.surahNumber ? b.surahNumber - a.surahNumber : b.ayahNumber - a.ayahNumber;
		if (sortOrder === "oldest") return a.createdAt.localeCompare(b.createdAt);
		return b.createdAt.localeCompare(a.createdAt);
	});
}
/**
* Splits an Uthmani Arabic Ayah into individual words while keeping standalone Quranic
* pause marks (Waqf symbols like ۖ ۗ ۘ ۙ ۚ ۛ ۜ ۝) attached to the preceding word so
* word-by-word reveal never lands on a bare punctuation mark.
*/
function tokenizeArabicAyahWords(arabicText) {
	const rawTokens = (arabicText || "").trim().split(/\s+/).filter(Boolean);
	const mergedWords = [];
	const waqfOnlyRegex = /^[\u06D6-\u06ED\u06DD\u06DE\u06E9\uFD3E\uFD3F٠-٩0-9]+$/;
	for (const token of rawTokens) if (waqfOnlyRegex.test(token) && mergedWords.length > 0) mergedWords[mergedWords.length - 1] = `${mergedWords[mergedWords.length - 1]} ${token}`;
	else mergedWords.push(token);
	return mergedWords;
}
function createWordByWordSession(surahNumber, ayahNumber, arabicText, initialRevealedCount = 0) {
	const words = tokenizeArabicAyahWords(arabicText);
	const clamped = Math.max(0, Math.min(words.length, initialRevealedCount));
	return {
		surahNumber,
		ayahNumber,
		originalArabicText: arabicText,
		words,
		totalWords: words.length,
		revealedCount: clamped,
		isFullyRevealed: clamped >= words.length && words.length > 0
	};
}
function revealNextWord(state) {
	const nextCount = Math.min(state.totalWords, state.revealedCount + 1);
	return {
		...state,
		revealedCount: nextCount,
		isFullyRevealed: nextCount >= state.totalWords && state.totalWords > 0
	};
}
function revealPreviousWord(state) {
	const prevCount = Math.max(0, state.revealedCount - 1);
	return {
		...state,
		revealedCount: prevCount,
		isFullyRevealed: prevCount >= state.totalWords && state.totalWords > 0
	};
}
function revealCompleteAyah(state) {
	return {
		...state,
		revealedCount: state.totalWords,
		isFullyRevealed: true
	};
}
function resetWordByWordSession(state) {
	return {
		...state,
		revealedCount: 0,
		isFullyRevealed: false
	};
}
// src/engines/tajweedAndWordMeaningEngine.ts
var TAJWEED_RULES_META = {
	ghunnah: {
		id: "ghunnah",
		label: "Ghunnah (Nasalization - 2 Beats)",
		shortLabel: "Ghunnah",
		colorHex: "#16A34A",
		darkColorHex: "#4ADE80",
		bgClass: "bg-emerald-100 border-emerald-400 text-emerald-950",
		textClass: "text-[#15803D]",
		darkTextClass: "text-[#4ADE80]",
		description: {
			en: "Nasal sound held for 2 counts on Noon Mushaddadah (نّ) or Meem Mushaddadah (مّ).",
			hi: "नून मुशद्दद (نّ) या मीम मुशद्दद (مّ) पर नाक में 2 हरकत तक आवाज़ ठहराना (ग़ुन्ना)।",
			ur: "نون مشدد (نّ) یا میم مشدد (مّ) پر ناک میں دو حرکت تک آواز ٹھہرانا (غنہ)۔",
			hinglish: "Noon Mushaddadah (نّ) ya Meem Mushaddadah (مّ) par naak se 2 counts tak aawaz rokna (Ghunnah).",
			ar: "غُنَّة بمقدار حركتين عند النون والميم المشددتين."
		}
	},
	qalqalah: {
		id: "qalqalah",
		label: "Qalqalah (Echoing Bounce)",
		shortLabel: "Qalqalah",
		colorHex: "#2563EB",
		darkColorHex: "#60A5FA",
		bgClass: "bg-blue-100 border-blue-400 text-blue-950",
		textClass: "text-[#1D4ED8]",
		darkTextClass: "text-[#60A5FA]",
		description: {
			en: "Slight echoing bounce when pronouncing Qaf, Ta, Ba, Jeem, or Dal (قطب جد) with Sukoon.",
			hi: "क़ाफ़, ता, बा, जीम या दाल (قطب جد) पर सुकून होने पर हल्की गूंज (क़लक़ला) के साथ पढ़ना।",
			ur: "ق، ط، ب، ج، د (قطب جد) ساکن ہونے پر ہلکی گونج (قلقلہ) کے ساتھ ادا کرنا۔",
			hinglish: "Qaf, Ta, Ba, Jeem ya Dal (قطب جد) par sukoon ho toh halka bounce/echo (Qalqalah) karna.",
			ar: "قلقلة الحرف الساكن من حروف (قطب جد)اضطراباً خفيفاً في المخرج."
		}
	},
	madd: {
		id: "madd",
		label: "Madd (Vowel Elongation - 2 to 6 Beats)",
		shortLabel: "Madd",
		colorHex: "#DC2626",
		darkColorHex: "#F87171",
		bgClass: "bg-rose-100 border-rose-400 text-rose-950",
		textClass: "text-[#B91C1C]",
		darkTextClass: "text-[#FCA5A5]",
		description: {
			en: "Stretch and elongate the long vowel sound smoothly for 2 to 4/6 beats.",
			hi: "मद्द के निशान या अलिफ़/वाव/या मद्दाह पर आवाज़ को 2 से 4/6 हरकत तक खींच कर पढ़ना।",
			ur: "مد کی علامت یا حروفِ مدہ پر آواز کو 2 سے 6 حرکت تک کھینچ کر پڑھنا۔",
			hinglish: "Madd sign ya long vowel par aawaz ko 2 se 4/6 counts tak lamba kheench kar padhna.",
			ar: "إطالة الصوت بحرف المد من حركتين إلى ست حركات حسب نوع المد."
		}
	},
	idgham_ikhfa: {
		id: "idgham_ikhfa",
		label: "Noon Sakinah / Tanween Rule (Idgham / Ikhfa)",
		shortLabel: "Tanween / Noon",
		colorHex: "#D97706",
		darkColorHex: "#FBBF24",
		bgClass: "bg-amber-100 border-amber-400 text-amber-950",
		textClass: "text-[#B45309]",
		darkTextClass: "text-[#FCD34D]",
		description: {
			en: "Apply Noon Sakinah or Tanween blending (Idgham) or soft nasal hiding (Ikhfa) into the following letter.",
			hi: "नून साकिन या तनवीन (ً ٍ ٌ) को अगले हर्फ़ के साथ मिलाकर (इदग़ाम) या छुपाकर (इख़्फ़ा) पढ़ना।",
			ur: "نون ساکن یا تنوین کو اگلے حرف کے ساتھ ملا کر (ادغام) یا چھپا کر (اخفاء) پڑھنا۔",
			hinglish: "Noon Sakinah ya Tanween ko agle harf ke saath blend (Idgham) ya soft nasal (Ikhfa) ke saath padhna.",
			ar: "أحكام النون الساكنة والتنوين من إدغام أو إخفاء أو إقلاب."
		}
	},
	tafkheem_allah: {
		id: "tafkheem_allah",
		label: "Tafkheem / Lafzatullah (Full-Mouth Heavy Sound)",
		shortLabel: "Tafkheem",
		colorHex: "#7C3AED",
		darkColorHex: "#C084FC",
		bgClass: "bg-purple-100 border-purple-400 text-purple-950",
		textClass: "text-[#6D28D9]",
		darkTextClass: "text-[#C4B5FD]",
		description: {
			en: "Pronounce with a resonant, full-mouth heavy tone (Tafkheem) on the Divine Name or elevated letters (خص ضغط قظ).",
			hi: "अल्लाह के नाम या मोटे हुरूफ़ (خص ضغط قظ) को मुंह भर कर भारी आवाज़ (तफ़ख़ीम) से अदा करना।",
			ur: "لفظِ اللّٰہ یا حروفِ مستعلیہ (خص ضغط قظ) کو پر (موٹا) کر کے پڑھنا۔",
			hinglish: "Lafz-e-Allah ya heavy letters (خص ضغط قظ) ko full-mouth heavy tone (Tafkheem) se padhna.",
			ar: "تفخيم لفظ الجلالة أو حروف الاستعلاء (خص ضغط قظ)."
		}
	},
	normal: {
		id: "normal",
		label: "Standard Uthmani Articulation (Tarqeeq)",
		shortLabel: "Clear Reading",
		colorHex: "#0F172A",
		darkColorHex: "#F8FAFC",
		bgClass: "bg-slate-100 border-slate-300 text-slate-900",
		textClass: "text-slate-900",
		darkTextClass: "text-white",
		description: {
			en: "Clear, natural Arabic articulation (Tarqeeq) giving each letter its proper Makhraj and Harakah.",
			hi: "हर हर्फ़ को उसके सही मख़रज और हरकत के साथ साफ़ और स्पष्ट पढ़ना।",
			ur: "ہر حرف کو اس کے درست مخرج اور حرکت کے ساتھ صاف ادا کرنا۔",
			hinglish: "Har Arabic letter ko uske sahi makhraj aur harakah ke saath saaf padhna.",
			ar: "النطق الفصيح الواضح بالحرف مع إعطاء كل حرف حقه ومستحقه."
		}
	}
};
/**
* Strips Arabic diacritics and Uthmani signs for dictionary lookup while keeping root letters.
*/
function normalizeArabicWordForLookup(word) {
	return word.replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, "").replace(/[ٱأإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").trim();
}
var COMBINING_ARABIC_RE = /^[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]$/u;
var QALQALAH_LETTERS = /* @__PURE__ */ new Set([
	"ق",
	"ط",
	"ب",
	"ج",
	"د"
]);
var TAFKHEEM_LETTERS = /* @__PURE__ */ new Set([
	"خ",
	"ص",
	"ض",
	"غ",
	"ط",
	"ق",
	"ظ"
]);
var THROAT_IZHAR_LETTERS = /* @__PURE__ */ new Set([
	"ء",
	"أ",
	"إ",
	"آ",
	"ؤ",
	"ئ",
	"ه",
	"ع",
	"ح",
	"غ",
	"خ"
]);
var IDGHAM_GHUNNAH_LETTERS = /* @__PURE__ */ new Set([
	"ي",
	"ن",
	"م",
	"و"
]);
var IDGHAM_BILA_GHUNNAH_LETTERS = /* @__PURE__ */ new Set(["ل", "ر"]);
var MADD_TRIGGER_SIGNS = /[\u0653\u0670آ]/u;
function splitWordIntoGraphemeClusters(word) {
	const clusters = [];
	for (const ch of Array.from(word)) if (COMBINING_ARABIC_RE.test(ch) && clusters.length > 0) clusters[clusters.length - 1] += ch;
	else clusters.push(ch);
	return clusters;
}
function getBaseLetter(cluster) {
	for (const ch of Array.from(cluster)) if (!COMBINING_ARABIC_RE.test(ch)) return ch;
	return "";
}
function classifyNoonOrTanweenFollowLetter(nextBase) {
	if (!nextBase) return { ruleId: "normal" };
	if (THROAT_IZHAR_LETTERS.has(nextBase)) return {
		ruleId: "normal",
		note: "Izhar (clear Noon/Tanween before throat letter)"
	};
	if (nextBase === "ب") return {
		ruleId: "idgham_ikhfa",
		note: "Iqlab (Noon/Tanween turns into hidden Meem before ب)"
	};
	if (IDGHAM_GHUNNAH_LETTERS.has(nextBase)) return {
		ruleId: "idgham_ikhfa",
		note: "Idgham ma‘al-Ghunnah (merge with 2-beat nasalization)"
	};
	if (IDGHAM_BILA_GHUNNAH_LETTERS.has(nextBase)) return {
		ruleId: "idgham_ikhfa",
		note: "Idgham bila Ghunnah (complete merge without nasalization)"
	};
	return {
		ruleId: "idgham_ikhfa",
		note: "Ikhfa (soft nasal hiding for 2 beats)"
	};
}
/**
* Segments an array of Arabic words in an Ayah into character-cluster Tajweed spans,
* evaluating both intra-word rules (Ghunnah, Qalqalah, Madd, Tafkheem, Lafzatullah)
* and cross-word Noon Sakinah / Tanween rules (Iqlab, Idgham, Ikhfa, Izhar).
*/
function segmentArabicWordsWithTajweed(words) {
	return words.map((rawWord, wordIdx) => {
		const w = rawWord.trim();
		if (!w) return [];
		const clusters = splitWordIntoGraphemeClusters(w);
		const normWord = normalizeArabicWordForLookup(w);
		const isLafzatullah = normWord === "الله" || normWord === "لله" || normWord === "بالله" || normWord === "والله" || normWord === "تالله" || normWord === "فالله" || normWord === "اللهم";
		const nextWord = words[wordIdx + 1]?.trim() || "";
		const nextWordClusters = nextWord ? splitWordIntoGraphemeClusters(nextWord) : [];
		const firstNextLetter = (() => {
			for (const c of nextWordClusters) {
				const b = getBaseLetter(c);
				if (b && b !== "ٱ") return b;
			}
			return "";
		})();
		const clusterRules = clusters.map((cluster, cIdx) => {
			const base = getBaseLetter(cluster);
			const hasShaddah = cluster.includes("ّ");
			const hasSukoon = cluster.includes("ْ") || cluster.includes("ۡ");
			const hasTanween = /[\u064B\u064C\u064D]/u.test(cluster);
			const hasFatha = cluster.includes("َ");
			const hasDamma = cluster.includes("ُ");
			const nextClusterInWord = clusters[cIdx + 1] || "";
			const nextBaseInWord = getBaseLetter(nextClusterInWord);
			if ((base === "ن" || base === "م") && hasShaddah) return {
				text: cluster,
				ruleId: "ghunnah",
				note: "Ghunnah (2-beat nasal sound)"
			};
			const isNoonSakinah = base === "ن" && (hasSukoon || !/[\u064E\u064F\u0650\u0651]/u.test(cluster) && cIdx > 0);
			if (hasTanween || isNoonSakinah) {
				let targetFollow = nextBaseInWord;
				if (!targetFollow || hasTanween && nextBaseInWord === "ا" && cIdx === clusters.length - 2) targetFollow = firstNextLetter;
				const classified = classifyNoonOrTanweenFollowLetter(targetFollow);
				if (classified.ruleId !== "normal") return {
					text: cluster,
					ruleId: classified.ruleId,
					note: classified.note
				};
			}
			if (MADD_TRIGGER_SIGNS.test(cluster)) return {
				text: cluster,
				ruleId: "madd",
				note: "Madd (4–6 beat elongation)"
			};
			if ((base === "ا" || base === "و" || base === "ي") && !hasSukoon && !hasFatha && !hasDamma && !cluster.includes("ِ")) {
				if ([
					"ء",
					"أ",
					"إ",
					"ئ",
					"ؤ"
				].includes(nextBaseInWord) || cIdx === clusters.length - 1 && [
					"ء",
					"أ",
					"إ"
				].includes(firstNextLetter)) return {
					text: cluster,
					ruleId: "madd",
					note: "Madd Muttasil / Munfasil (4–5 beats before Hamzah)"
				};
				if (nextClusterInWord.includes("ّ")) return {
					text: cluster,
					ruleId: "madd",
					note: "Madd Lazim (6 beats before Shaddah)"
				};
			}
			if (QALQALAH_LETTERS.has(base) && (hasSukoon || wordIdx === words.length - 1 && cIdx === clusters.length - 1)) return {
				text: cluster,
				ruleId: "qalqalah",
				note: "Qalqalah (echoing bounce)"
			};
			if (isLafzatullah && (base === "ل" || base === "ه")) return {
				text: cluster,
				ruleId: "tafkheem_allah",
				note: "Lafzatullah (Tafkheem)"
			};
			if (TAFKHEEM_LETTERS.has(base) || base === "ر" && (hasFatha || hasDamma)) return {
				text: cluster,
				ruleId: "tafkheem_allah",
				note: "Tafkheem (full-mouth heavy letter)"
			};
			return {
				text: cluster,
				ruleId: "normal"
			};
		});
		const merged = [];
		for (const seg of clusterRules) {
			const prev = merged[merged.length - 1];
			if (prev && prev.ruleId === seg.ruleId && prev.ruleNote === seg.note) prev.text += seg.text;
			else merged.push({
				text: seg.text,
				ruleId: seg.ruleId,
				...seg.note ? { ruleNote: seg.note } : {}
			});
		}
		return merged;
	});
}
/**
* Curated high-frequency word-by-word dictionary covering Al-Fatiha, Juz Amma, Ayat al-Kursi,
* and common Quranic particles/nouns/verbs, augmented by TOP_QURAN_VOCAB (315 words).
*/
var CURATED_WORD_DICTIONARY = {
	بسم: {
		transliteration: "Bismi",
		meanings: {
			en: "In the Name of",
			hi: "के नाम से (शुरू करता हूँ)",
			ur: "کے نام سے (شروع کرتا ہوں)",
			hinglish: "Ke naam se (shuru karta hoon)",
			ar: "بِاسْمِ (أبتدئ)"
		},
		grammarHint: "Preposition (بِ) + Noun (اسْم)"
	},
	الله: {
		transliteration: "Allahi",
		meanings: {
			en: "Allah (The One True Creator)",
			hi: "अल्लाह (एकमात्र सच्चा रब)",
			ur: "اللّٰہ (ایک سچا معبود)",
			hinglish: "Allah (Ek Sacha Ma’bood)",
			ar: "اللهُ جل جلاله"
		},
		grammarHint: "Proper Divine Name (Lafzatullah)"
	},
	الرحمن: {
		transliteration: "Ar-Rahmani",
		meanings: {
			en: "The Entirely Merciful",
			hi: "बेहद रहम करने वाला",
			ur: "بڑا مہربان",
			hinglish: "Bada Meherbaan (Sab par reham karne wala)",
			ar: "ذو الرحمة الواسعة لجميع الخلق"
		},
		grammarHint: "Divine Attribute (Intensive Form فَعْلان)"
	},
	الرحيم: {
		transliteration: "Ar-Raheem",
		meanings: {
			en: "The Especially Merciful",
			hi: "निहायत रहम वाला (लगातार कृपा करने वाला)",
			ur: "نہایت رحم والا",
			hinglish: "Nihayat Reham Wala",
			ar: "الدائم الرحمة بالمؤمنين"
		},
		grammarHint: "Divine Attribute (Permanent Form فَعِيل)"
	},
	الحمد: {
		transliteration: "Al-Hamdu",
		meanings: {
			en: "All Praise and Gratitude",
			hi: "तमाम तारीफ़ और शुक्र",
			ur: "تمام تعریف اور شکر",
			hinglish: "Tamaam tareef aur shukr",
			ar: "الثناء الكامل والشكر"
		},
		grammarHint: "Definite Noun (Subject / Mubtada)"
	},
	لله: {
		transliteration: "Lillahi",
		meanings: {
			en: "Belongs to Allah alone",
			hi: "अल्लाह ही के लिए है",
			ur: "اللّٰہ ہی کے لیے ہے",
			hinglish: "Sirf Allah hi ke liye hai",
			ar: "مستحق لله وحده"
		},
		grammarHint: "Preposition (لِ) + Divine Name"
	},
	رب: {
		transliteration: "Rabbi",
		meanings: {
			en: "Lord, Cherisher & Sustainer",
			hi: "पालनहार और मालिक (रब)",
			ur: "پالنے والا اور مالک (رب)",
			hinglish: "Paalne wala aur Maalik (Rabb)",
			ar: "المالك والمدبر والمربي"
		},
		grammarHint: "Noun (Mudhaf / Possessive)"
	},
	العلمين: {
		transliteration: "Al-'Aalameen",
		meanings: {
			en: "Of all the worlds / universe",
			hi: "सारे जहानों का",
			ur: "سارے جہانوں کا",
			hinglish: "Saare jahanon (worlds) ka",
			ar: "جميع المخلوقات والعوالم"
		},
		grammarHint: "Sound Masculine Plural Noun"
	},
	العالمين: {
		transliteration: "Al-'Aalameen",
		meanings: {
			en: "Of all the worlds / universe",
			hi: "सारे जहानों का",
			ur: "سارے جہانوں کا",
			hinglish: "Saare jahanon (worlds) ka",
			ar: "جميع المخلوقات والعوالم"
		},
		grammarHint: "Sound Masculine Plural Noun"
	},
	ملك: {
		transliteration: "Maliki",
		meanings: {
			en: "Sovereign Master / King",
			hi: "मालिक और बादशाह",
			ur: "مالک اور بادشاہ",
			hinglish: "Maalik aur Badshah",
			ar: "المتصرف المطلق وصاحب الملك"
		},
		grammarHint: "Active Participle / Noun"
	},
	يوم: {
		transliteration: "Yawmi",
		meanings: {
			en: "Of the Day",
			hi: "उस दिन का",
			ur: "اس دن کا",
			hinglish: "Us din (Day) ka",
			ar: "وقت وزمان"
		},
		grammarHint: "Noun of Time"
	},
	الدين: {
		transliteration: "Ad-Deen",
		meanings: {
			en: "Of Judgment & Recompense (or Faith)",
			hi: "बदले और इंसाफ़ (या दीन)",
			ur: "بدلے اور جزا (یا دین)",
			hinglish: "Hisab aur Badle (Judgement) ke",
			ar: "الجزاء والحساب"
		},
		grammarHint: "Definite Noun"
	},
	اياك: {
		transliteration: "Iyyaka",
		meanings: {
			en: "You Alone",
			hi: "तुझ ही को (सिर्फ़ तेरी)",
			ur: "تجھ ہی کو (صرف تیری)",
			hinglish: "Sirf Tujh hi ko (You alone)",
			ar: "نخصك وحدك"
		},
		grammarHint: "Detached Object Pronoun (for exclusivity)"
	},
	نعبد: {
		transliteration: "Na'budu",
		meanings: {
			en: "We worship",
			hi: "हम इबादत करते हैं",
			ur: "ہم عبادت کرتے ہیں",
			hinglish: "Hum ibadat karte hain",
			ar: "نطيع ونخضع بغاية المحبة"
		},
		grammarHint: "Present Tense Verb (1st Person Plural)"
	},
	واياك: {
		transliteration: "Wa-iyyaka",
		meanings: {
			en: "And You Alone",
			hi: "और तुझ ही से",
			ur: "اور تجھ ہی سے",
			hinglish: "Aur sirf Tujh hi se",
			ar: "وبك وحدك"
		},
		grammarHint: "Conjunction (وَ) + Pronoun"
	},
	نستعين: {
		transliteration: "Nasta'een",
		meanings: {
			en: "We ask for help",
			hi: "हम मदद मांगते हैं",
			ur: "ہم مدد مانگتے ہیں",
			hinglish: "Hum madad maangte hain",
			ar: "نطلب المعونة والتوفيق"
		},
		grammarHint: "Present Tense Verb (Form X - Seeking)"
	},
	اهدنا: {
		transliteration: "Ihdina",
		meanings: {
			en: "Guide us",
			hi: "हमें हिदायत दे (रास्ता दिखा)",
			ur: "ہمیں ہدایت دے (راستہ دکھا)",
			hinglish: "Humein seedha raasta dikha (Guide us)",
			ar: "دلّنا وأرشدنا وثبتنا"
		},
		grammarHint: "Imperative/Supplication Verb + Pronoun (نا)"
	},
	الصرط: {
		transliteration: "As-Sirata",
		meanings: {
			en: "The Path / Way",
			hi: "रास्ता",
			ur: "راستہ",
			hinglish: "Raasta (Path)",
			ar: "الطريق الواضح"
		},
		grammarHint: "Definite Noun"
	},
	المستقيم: {
		transliteration: "Al-Mustaqeem",
		meanings: {
			en: "The Straight & Upright",
			hi: "सीधा और सच्चा",
			ur: "سیدھا اور سچا",
			hinglish: "Seedha aur sacha (Straight)",
			ar: "المعتدل الذي لا اعوجاج فيه"
		},
		grammarHint: "Adjective (Active Participle)"
	},
	صرط: {
		transliteration: "Sirata",
		meanings: {
			en: "The Path of",
			hi: "रास्ता (उनका)",
			ur: "راستہ (ان کا)",
			hinglish: "Raasta un logon ka",
			ar: "طريق ومنهج"
		},
		grammarHint: "Noun in Apposition (Badal)"
	},
	الذين: {
		transliteration: "Alladheena",
		meanings: {
			en: "Those who",
			hi: "वो लोग जिन",
			ur: "وہ لوگ جن",
			hinglish: "Woh log jin",
			ar: "اسم موصول للجمع"
		},
		grammarHint: "Relative Pronoun (Plural)"
	},
	انعمت: {
		transliteration: "An'amta",
		meanings: {
			en: "You have bestowed favor / grace",
			hi: "तूने इनाम और नेमत अता की",
			ur: "تو نے انعام فرمایا",
			hinglish: "Tu ne in’aam aur barkat ata ki",
			ar: "مننتَ عليهم بالهدى والتوفيق"
		},
		grammarHint: "Past Tense Verb (2nd Person Singular)"
	},
	عليهم: {
		transliteration: "'Alayhim",
		meanings: {
			en: "Upon them",
			hi: "उन पर",
			ur: "ان پر",
			hinglish: "Un par (Upon them)",
			ar: "عليهم"
		},
		grammarHint: "Preposition (عَلَى) + Pronoun (هُمْ)"
	},
	غير: {
		transliteration: "Ghayri",
		meanings: {
			en: "Not of / Other than",
			hi: "न कि (उनके सिवा)",
			ur: "نہ کہ (ان کے سوا)",
			hinglish: "Na ki unke",
			ar: "سوى / ليس"
		},
		grammarHint: "Noun of Negation/Exclusion"
	},
	المغضوب: {
		transliteration: "Al-Maghdoobi",
		meanings: {
			en: "Those who earned anger/wrath",
			hi: "जिन पर ग़ज़ब (नाराज़गी) हुआ",
			ur: "جن پر غضب ہوا",
			hinglish: "Jin par naraazgi hui",
			ar: "من عرفوا الحق وتركوه"
		},
		grammarHint: "Passive Participle (مَفْعُول)"
	},
	ولا: {
		transliteration: "Wa-la",
		meanings: {
			en: "And not / Nor",
			hi: "और न ही",
			ur: "اور نہ ہی",
			hinglish: "Aur na hi",
			ar: "وليس أيضاً"
		},
		grammarHint: "Conjunction + Negative Particle"
	},
	الضالين: {
		transliteration: "Ad-Daalleen",
		meanings: {
			en: "Those who went astray",
			hi: "जो भटक गए (गुमराह हुए)",
			ur: "جو بھٹک گئے (گمراہ ہوئے)",
			hinglish: "Jo raaste se bhatak gaye",
			ar: "التائهين عن طريق الحق"
		},
		grammarHint: "Active Participle Plural (Madd Lazim 6 counts)"
	},
	قل: {
		transliteration: "Qul",
		meanings: {
			en: "Say / Declare (O Prophet)",
			hi: "कह दीजिए (ऐ नबी ﷺ)",
			ur: "کہہ دیجیے (اے نبی ﷺ)",
			hinglish: "Keh dijiye (Say!)",
			ar: "قُلْ بلسانك موقناً بقلبك"
		},
		grammarHint: "Imperative Verb (أمر)"
	},
	هو: {
		transliteration: "Huwa",
		meanings: {
			en: "He is",
			hi: "वह (अल्लाह) है",
			ur: "وہ (اللّٰہ) ہے",
			hinglish: "Woh (Allah) hai",
			ar: "ضمير الشأن لله تعالى"
		},
		grammarHint: "3rd Person Singular Pronoun"
	},
	احد: {
		transliteration: "Ahad",
		meanings: {
			en: "One and Unique (Indivisible)",
			hi: "एक और बेमिसाल (अकेला)",
			ur: "ایک اور بے مثال (یکتا)",
			hinglish: "Ek aur Bemisaal (Unique One)",
			ar: "الواحد الأحد الذي لا نظير له"
		},
		grammarHint: "Attribute of Absolute Oneness"
	},
	الصمد: {
		transliteration: "As-Samad",
		meanings: {
			en: "The Eternal Refuge (Self-Sufficient Master needed by all)",
			hi: "बेनियाज़ मालिक (जिसके सब मोहताज हैं और वह किसी का मोहताज नहीं)",
			ur: "بے نیاز آقا (جس کے سب محتاج ہیں)",
			hinglish: "Be-niyaz Maalik (Jiski sabko zaroorat hai)",
			ar: "السيد المقصود في جميع الحوائج المستغني عن كل أحد"
		},
		grammarHint: "Definite Divine Attribute"
	},
	لم: {
		transliteration: "Lam",
		meanings: {
			en: "Did not / Never",
			hi: "नहीं (कभी नहीं)",
			ur: "نہیں (کبھی نہیں)",
			hinglish: "Kabhi nahi",
			ar: "حرف نفي وجزم وقلب"
		},
		grammarHint: "Negative Particle (Jazim)"
	},
	يلد: {
		transliteration: "Yalid",
		meanings: {
			en: "He begets / gives birth",
			hi: "उसने किसी को जना (औलाद)",
			ur: "اس نے کسی کو جنا",
			hinglish: "Usne kisi ko paida kiya (as child)",
			ar: "لم يخرج منه ولد"
		},
		grammarHint: "Jussive Verb (Majzoom)"
	},
	ولم: {
		transliteration: "Wa-lam",
		meanings: {
			en: "And never",
			hi: "और न ही",
			ur: "اور نہ ہی",
			hinglish: "Aur na hi kabhi",
			ar: "وحرف عطف ونفي"
		},
		grammarHint: "Conjunction + Negative Particle"
	},
	يولد: {
		transliteration: "Yoolad",
		meanings: {
			en: "Was He begotten / born",
			hi: "वह किसी से पैदा हुआ",
			ur: "وہ کسی سے پیدا ہوا",
			hinglish: "Woh kisi se paida hua",
			ar: "لم يولد من أب أو أم"
		},
		grammarHint: "Passive Jussive Verb"
	},
	يكن: {
		transliteration: "Yakun",
		meanings: {
			en: "Is / Has ever been",
			hi: "है / हुआ",
			ur: "ہے / ہوا",
			hinglish: "Hai / raha hai",
			ar: "فعل مضارع مجزوم"
		},
		grammarHint: "Jussive Verb (from كان)"
	},
	له: {
		transliteration: "Lahu",
		meanings: {
			en: "Unto Him / For Him",
			hi: "उसके लिए",
			ur: "اس کے لیے",
			hinglish: "Uske barabar / liye",
			ar: "لله تعالى"
		},
		grammarHint: "Preposition + Pronoun"
	},
	كفوا: {
		transliteration: "Kufuwan",
		meanings: {
			en: "Comparable / Equivalent",
			hi: "बराबर या हमसर (मुक़ाबले का)",
			ur: "برابر یا ہمسر",
			hinglish: "Barabar ya hamsar (Equal)",
			ar: "مكافئاً أو مماثلاً أو شبيهاً"
		},
		grammarHint: "Predicate Noun"
	},
	اعوذ: {
		transliteration: "A'oodhu",
		meanings: {
			en: "I seek refuge and protection",
			hi: "मैं पनाह मांगता हूँ",
			ur: "میں پناہ مانگتا ہوں",
			hinglish: "Main panaah (protection) maangta hoon",
			ar: "ألتجئ وأعتصم وأتحصن"
		},
		grammarHint: "Present Tense Verb (1st Person Singular)"
	},
	برب: {
		transliteration: "Bi-Rabbi",
		meanings: {
			en: "In the Lord of",
			hi: "रब (मालिक) की पनाह में",
			ur: "رب (مالک) کی پناہ میں",
			hinglish: "Rabb (Maalik) ki",
			ar: "بخالق ومالك"
		},
		grammarHint: "Preposition (بِ) + Noun (رَبّ)"
	},
	الفلق: {
		transliteration: "Al-Falaq",
		meanings: {
			en: "The Daybreak / Dawn",
			hi: "सुबह की पौ (सवेरा)",
			ur: "صبح کی روشنی",
			hinglish: "Subah ki roshni (Dawn)",
			ar: "الصبح الذي ينفلق عن الليل"
		},
		grammarHint: "Definite Noun (with Qalqalah on stopping)"
	},
	الناس: {
		transliteration: "An-Naas",
		meanings: {
			en: "Mankind / Humanity",
			hi: "इंसानों (लोगों)",
			ur: "انسانوں (لوگوں)",
			hinglish: "Insanon (Mankind)",
			ar: "البشر جميعاً"
		},
		grammarHint: "Definite Collective Noun (with Ghunnah on نّ)"
	},
	من: {
		transliteration: "Min",
		meanings: {
			en: "From / Of",
			hi: "से",
			ur: "سے",
			hinglish: "Se (From)",
			ar: "حرف جر لابتداء الغاية"
		},
		grammarHint: "Preposition (Harf Jarr)"
	},
	شر: {
		transliteration: "Sharri",
		meanings: {
			en: "The evil / harm of",
			hi: "बुराई और नुकसान से",
			ur: "شر اور برائی سے",
			hinglish: "Buraayi aur nuqsan se",
			ar: "أذى وسوء وفساد"
		},
		grammarHint: "Noun"
	},
	ما: {
		transliteration: "Maa",
		meanings: {
			en: "What / That which",
			hi: "जो कुछ",
			ur: "جو کچھ",
			hinglish: "Jo kuch",
			ar: "اسم موصول بمعنى الذي"
		},
		grammarHint: "Relative Particle"
	},
	خلق: {
		transliteration: "Khalaq",
		meanings: {
			en: "He created",
			hi: "उसने पैदा किया",
			ur: "اس نے پیدا کیا",
			hinglish: "Usne paida kiya (Created)",
			ar: "أوجد وأبدع من العدم"
		},
		grammarHint: "Past Tense Verb"
	},
	في: {
		transliteration: "Fee",
		meanings: {
			en: "In / Within",
			hi: "में",
			ur: "میں",
			hinglish: "Mein (In)",
			ar: "حرف جر للظرفية"
		},
		grammarHint: "Preposition"
	},
	على: {
		transliteration: "'Alaa",
		meanings: {
			en: "Upon / Over",
			hi: "पर / के ऊपर",
			ur: "پر / کے اوپر",
			hinglish: "Par (Upon)",
			ar: "حرف جر للاستعلاء"
		},
		grammarHint: "Preposition"
	},
	ان: {
		transliteration: "Inna",
		meanings: {
			en: "Indeed / Verily",
			hi: "बेशक / निश्चय ही",
			ur: "بے شک / یقیناً",
			hinglish: "Beshak (Indeed)",
			ar: "حرف توكيد ونصب"
		},
		grammarHint: "Particle of Emphasis (Harf Tawkeed)"
	},
	اعطيناك: {
		transliteration: "A'taynaaka",
		meanings: {
			en: "We have granted you",
			hi: "हमने आपको अता किया",
			ur: "ہم نے آپ کو عطا کیا",
			hinglish: "Humne aapko ata kiya",
			ar: "وهبناك ومنحناك"
		},
		grammarHint: "Past Tense Verb + Subject (نا) + Object (كَ)"
	},
	الكوثر: {
		transliteration: "Al-Kawthar",
		meanings: {
			en: "Abundant Good & The River of Al-Kawthar in Paradise",
			hi: "ढेर सारी भलाई और जन्नत की हौज़-ए-कौसर",
			ur: "خیرِ کثیر اور جنت کا حوضِ کوثر",
			hinglish: "Beshumaar khair aur Jannat ka Hauz-e-Kawthar",
			ar: "الخير الكثير ونهر الكوثر في الجنة"
		},
		grammarHint: "Definite Noun"
	},
	فصل: {
		transliteration: "Fa-salli",
		meanings: {
			en: "So pray / establish Salah",
			hi: "तो नमाज़ पढ़िए",
			ur: "پس نماز پڑھیے",
			hinglish: "Toh Namaz padhiye",
			ar: "أخلص صلاتك المفروضة والنافلة"
		},
		grammarHint: "Conjunction (فَ) + Imperative Verb"
	},
	لربك: {
		transliteration: "Li-Rabbika",
		meanings: {
			en: "To your Lord alone",
			hi: "अपने रब के लिए",
			ur: "اپنے رب کے لیے",
			hinglish: "Apne Rabb ke liye",
			ar: "لمولاك وخالقك وحده"
		},
		grammarHint: "Preposition + Noun + Pronoun"
	},
	وانحر: {
		transliteration: "Wanhar",
		meanings: {
			en: "And sacrifice (for His sake)",
			hi: "और क़ुर्बानी कीजिए",
			ur: "اور قربانی کیجیے",
			hinglish: "Aur qurbani kijiye",
			ar: "واذبح نسكك على اسمه وحده"
		},
		grammarHint: "Conjunction + Imperative Verb"
	},
	والعصر: {
		transliteration: "Wal-'Asr",
		meanings: {
			en: "By Time (through the ages)",
			hi: "ज़माने (वक्त) की क़सम",
			ur: "زمانے (وقت) کی قسم",
			hinglish: "Waqt (Time) ki qasam",
			ar: "أقسم الله بالدهر والزمان"
		},
		grammarHint: "Oath Particle (وَ) + Definite Noun"
	},
	الانسن: {
		transliteration: "Al-Insaana",
		meanings: {
			en: "Mankind / The human being",
			hi: "इंसान",
			ur: "انسان",
			hinglish: "Insaan (Human being)",
			ar: "جنس الإنسان"
		},
		grammarHint: "Definite Noun"
	},
	الانسان: {
		transliteration: "Al-Insaana",
		meanings: {
			en: "Mankind / The human being",
			hi: "इंसान",
			ur: "انسان",
			hinglish: "Insaan (Human being)",
			ar: "جنس الإنسان"
		},
		grammarHint: "Definite Noun"
	},
	لفي: {
		transliteration: "La-fee",
		meanings: {
			en: "Is surely in",
			hi: "यक़ीनन में है",
			ur: "یقیناً میں ہے",
			hinglish: "Yaqeenan mein hai",
			ar: "اللام للتوكيد وفي للظرفية"
		},
		grammarHint: "Emphatic Lam + Preposition"
	},
	خسر: {
		transliteration: "Khusr",
		meanings: {
			en: "Loss and ruin",
			hi: "घाटे और नुक़सान में",
			ur: "خسارے اور نقصان میں",
			hinglish: "Khasare aur nuqsan (Loss) mein",
			ar: "نقصان وهلاك وغبن"
		},
		grammarHint: "Indefinite Noun for Emphasis"
	},
	الا: {
		transliteration: "Illaa",
		meanings: {
			en: "Except / Save for",
			hi: "सिवाय (मगर)",
			ur: "سوائے (مگر)",
			hinglish: "Siwaye (Except)",
			ar: "أداة استثناء"
		},
		grammarHint: "Particle of Exception"
	},
	ءامنوا: {
		transliteration: "Aamanoo",
		meanings: {
			en: "Believed with true faith",
			hi: "ईमान लाए",
			ur: "ایمان لائے",
			hinglish: "Emaan laaye (Believed)",
			ar: "صدقوا بالله ورسوله"
		},
		grammarHint: "Past Tense Verb (3rd Person Plural)"
	},
	وعملوا: {
		transliteration: "Wa-'amiloo",
		meanings: {
			en: "And did / performed",
			hi: "और उन्होंने अमल किए",
			ur: "اور انہوں نے عمل کیے",
			hinglish: "Aur unhone amal kiye",
			ar: "وفعلوا وأدّوا"
		},
		grammarHint: "Conjunction + Past Tense Verb"
	},
	الصلحت: {
		transliteration: "As-Saalihaat",
		meanings: {
			en: "Righteous good deeds",
			hi: "नेक और भले काम",
			ur: "نیک اور صالح اعمال",
			hinglish: "Nek aur acche aamaal (Good deeds)",
			ar: "الأعمال الصالحة المرضية لله"
		},
		grammarHint: "Sound Feminine Plural Noun"
	},
	وتواصوا: {
		transliteration: "Wa-tawaasaw",
		meanings: {
			en: "And advised/encouraged one another",
			hi: "और एक-दूसरे को नसीहत की",
			ur: "اور ایک دوسرے کو نصیحت کی",
			hinglish: "Aur ek doosre ko naseehat/encourage kiya",
			ar: "أوصى بعضهم بعضاً"
		},
		grammarHint: "Reciprocal Past Verb (Form VI)"
	},
	بالحق: {
		transliteration: "Bil-Haqqi",
		meanings: {
			en: "To the Truth",
			hi: "हक़ और सच्चाई की",
			ur: "حق اور سچائی کی",
			hinglish: "Haq aur sachaayi (Truth) ki",
			ar: "بالثبات على الإيمان والخير"
		},
		grammarHint: "Preposition + Definite Noun"
	},
	بالصبر: {
		transliteration: "Bis-Sabr",
		meanings: {
			en: "To Patience & Perseverance",
			hi: "सब्र और हौसले की",
			ur: "صبر اور استقامت کی",
			hinglish: "Sabr aur himmat (Patience) ki",
			ar: "بالصبر على الطاعة وعن المعصية وعلى الأقدار"
		},
		grammarHint: "Preposition + Definite Noun"
	}
};
var VOCAB_LOOKUP_INDEX = /* @__PURE__ */ new Map();
for (const item of TOP_QURAN_VOCAB) {
	const key = normalizeArabicWordForLookup(item.arabic);
	if (key && !VOCAB_LOOKUP_INDEX.has(key)) VOCAB_LOOKUP_INDEX.set(key, {
		transliteration: item.transliteration,
		meanings: {
			en: item.meaning,
			...item.localizedMeanings || {}
		},
		grammarHint: `Quranic Vocabulary (${item.category || "Core"} · ${item.occurrencesInQuran}+ occurrences · Root: ${item.rootLetters})`
	});
}
var WBW_CACHE_NAME = "ilmizo-wbw-dictionary-v1";
var surahWbwMemoryCache = /* @__PURE__ */ new Map();
var coreWbwBundlePromise = null;
async function loadCoreWbwBundle() {
	if (typeof window === "undefined" || typeof fetch !== "function") return null;
	if (!coreWbwBundlePromise) coreWbwBundlePromise = (async () => {
		try {
			const resp = await fetch("/data/quran-wbw-core.json");
			if (!resp.ok) return null;
			return await resp.json();
		} catch {
			return null;
		}
	})();
	const bundle = await coreWbwBundlePromise;
	if (!bundle) coreWbwBundlePromise = null;
	return bundle;
}
function resolveWbwWordAudioUrl(relativeAudioUrl) {
	if (!relativeAudioUrl) return void 0;
	if (relativeAudioUrl.startsWith("http://") || relativeAudioUrl.startsWith("https://")) return relativeAudioUrl;
	return `https://audio.qurancdn.com/${relativeAudioUrl.replace(/^\/+/, "")}`;
}
/**
* Loads exact Word-by-Word meanings, transliteration & human word audio URLs for any Surah (1..114).
* Resolution order:
* 1. In-memory cache
* 2. Bundled offline core WBW pack (/data/quran-wbw-core.json — Fatiha, Ya-Sin, Al-Mulk, all Juz Amma)
* 3. Persistent CacheStorage ('ilmizo-wbw-dictionary-v1')
* 4. Live Quran.com v4 API (words=true), cached into CacheStorage for future offline use
*/
async function fetchAndCacheSurahWbw(surahNumber) {
	if (surahWbwMemoryCache.has(surahNumber)) return surahWbwMemoryCache.get(surahNumber) || null;
	const coreBundle = await loadCoreWbwBundle();
	if (coreBundle && coreBundle[String(surahNumber)]) {
		const parsed = coreBundle[String(surahNumber)];
		surahWbwMemoryCache.set(surahNumber, parsed);
		return parsed;
	}
	const cacheKey = `/__ilmizo_wbw_surah_${surahNumber}.json`;
	if (typeof caches !== "undefined") try {
		const cachedResp = await (await caches.open(WBW_CACHE_NAME)).match(cacheKey);
		if (cachedResp) {
			const parsed = await cachedResp.json();
			surahWbwMemoryCache.set(surahNumber, parsed);
			return parsed;
		}
	} catch {}
	if (typeof navigator !== "undefined" && navigator.onLine && typeof fetch === "function") try {
		let page = 1;
		const verses = {};
		while (true) {
			const url = `https://api.quran.com/api/v4/verses/by_chapter/${surahNumber}?words=true&per_page=50&page=${page}&word_fields=text_uthmani,transliteration,translation`;
			const resp = await fetch(url);
			if (!resp.ok) break;
			const json = await resp.json();
			for (const v of json.verses || []) {
				const ayahNum = Number(String(v.verse_key).split(":")[1]);
				if (!ayahNum) continue;
				verses[ayahNum] = (v.words || []).filter((w) => w.char_type_name === "word").map((w) => [
					w.text_uthmani || w.text || "",
					w.transliteration?.text || "",
					w.translation?.text || "",
					w.audio_url || ""
				]);
			}
			if (!json.pagination?.next_page) break;
			page = json.pagination.next_page;
		}
		if (Object.keys(verses).length > 0) {
			surahWbwMemoryCache.set(surahNumber, verses);
			if (typeof caches !== "undefined" && typeof Response !== "undefined") try {
				await (await caches.open(WBW_CACHE_NAME)).put(cacheKey, new Response(JSON.stringify(verses), { headers: { "Content-Type": "application/json" } }));
			} catch {}
			return verses;
		}
	} catch {}
	return null;
}
/**
* Resolves meaning, transliteration, letter-cluster Tajweed, and optional WBW audio
* for a single Arabic word inside an Ayah.
* Zero guesswork / translation slicing: returns explicit `isExactDictionaryMatch: false`
* if neither WBW data nor verified dictionary has the word.
*/
function resolveArabicWordTooltip(params) {
	const { arabicWord, wordIndex, totalWords, ayahTransliteration, wbwWord, precomputedSegments } = params;
	const normalizedKey = normalizeArabicWordForLookup(arabicWord);
	const segments = precomputedSegments || segmentArabicWordsWithTajweed([arabicWord])[0] || [];
	const priorityOrder = [
		"ghunnah",
		"qalqalah",
		"madd",
		"idgham_ikhfa",
		"tafkheem_allah"
	];
	let tajweedRule = TAJWEED_RULES_META.normal;
	for (const rId of priorityOrder) if (segments.some((s) => s.ruleId === rId)) {
		tajweedRule = TAJWEED_RULES_META[rId];
		break;
	}
	const candidates = [
		normalizedKey,
		normalizedKey.replace(/^[وفبل]/, ""),
		normalizedKey.replace(/^ال/, ""),
		normalizedKey.replace(/^[وف]ال/, "ال")
	];
	let dictHit;
	for (const key of candidates) {
		if (CURATED_WORD_DICTIONARY[key]) {
			dictHit = CURATED_WORD_DICTIONARY[key];
			break;
		}
		const vocabHit = VOCAB_LOOKUP_INDEX.get(key);
		if (vocabHit) {
			dictHit = vocabHit;
			break;
		}
	}
	const wbwTranslit = wbwWord?.[1]?.trim();
	const wbwMeaningEn = wbwWord?.[2]?.trim();
	const wordAudioUrl = resolveWbwWordAudioUrl(wbwWord?.[3]);
	if (wbwWord && wbwMeaningEn) return {
		index: wordIndex,
		arabicWord,
		normalizedKey,
		transliteration: wbwTranslit || dictHit?.transliteration || arabicWord,
		meanings: {
			en: wbwMeaningEn,
			hi: dictHit?.meanings.hi || wbwMeaningEn,
			ur: dictHit?.meanings.ur || wbwMeaningEn,
			hinglish: dictHit?.meanings.hinglish || wbwMeaningEn,
			ar: arabicWord
		},
		tajweedRule,
		segments,
		grammarHint: dictHit?.grammarHint || `Verified Quran Word-by-Word Corpus (Word ${wordIndex + 1} of ${totalWords})`,
		wordAudioUrl,
		isExactDictionaryMatch: true
	};
	if (dictHit) return {
		index: wordIndex,
		arabicWord,
		normalizedKey,
		transliteration: dictHit.transliteration,
		meanings: dictHit.meanings,
		tajweedRule,
		segments,
		grammarHint: dictHit.grammarHint,
		wordAudioUrl,
		isExactDictionaryMatch: true
	};
	const translitTokens = (ayahTransliteration || "").split(/\s+/).map((t) => t.trim()).filter(Boolean);
	return {
		index: wordIndex,
		arabicWord,
		normalizedKey,
		transliteration: translitTokens[wordIndex] || (translitTokens.length > 0 && !ayahTransliteration?.startsWith("Surah ") ? translitTokens[Math.min(translitTokens.length - 1, Math.floor(wordIndex / Math.max(1, totalWords) * translitTokens.length))] : "") || arabicWord,
		meanings: {
			en: "Connect once to load exact Word-by-Word meaning for this word.",
			hi: "इस लफ़्ज़ का सटीक शब्द-दर-शब्द मतलब लोड करने के लिए एक बार इंटरनेट से जुड़ें।",
			ur: "اس لفظ کا درست لفظ بہ لفظ ترجمہ لوڈ کرنے کے لیے ایک بار انٹرنیٹ سے منسلک ہوں۔",
			hinglish: "Is lafz ka exact word-by-word meaning load karne ke liye ek baar online connect karein.",
			ar: arabicWord
		},
		tajweedRule,
		segments,
		grammarHint: `Uthmani Word ${wordIndex + 1} of ${totalWords} (Tap when online once to cache full Surah WBW dictionary)`,
		wordAudioUrl,
		isExactDictionaryMatch: false
	};
}
/**
* Tokenizes a complete Arabic Uthmani Ayah into interactive word tokens with
* letter-cluster Tajweed segments, cross-word rules, and authentic WBW meanings.
*/
function tokenizeAyahWithTajweedAndMeanings(params) {
	const { wbwAyahWords } = params;
	const rawTokens = params.arabicUthmani.split(/\s+/).map((w) => w.trim()).filter((w) => w.length > 0 && !/^[\u06DD\u06D6-\u06DC\u06DF-\u06E4\d٠-٩]+$/u.test(w));
	const wordsForRendering = wbwAyahWords && wbwAyahWords.length > 0 ? wbwAyahWords.map((tuple, idx) => tuple[0] || rawTokens[idx] || "").filter(Boolean) : rawTokens;
	const segmentedPerWord = segmentArabicWordsWithTajweed(wordsForRendering);
	return wordsForRendering.map((word, idx) => resolveArabicWordTooltip({
		arabicWord: word,
		wordIndex: idx,
		totalWords: wordsForRendering.length,
		ayahTransliteration: params.transliteration,
		ayahTranslations: params.translations,
		wbwWord: wbwAyahWords?.[idx],
		precomputedSegments: segmentedPerWord[idx]
	}));
}
/**
* Helper to resolve localized word meaning for the active user language.
*/
function getLocalizedWordMeaning(analysis, language) {
	return analysis.meanings[language] || analysis.meanings.en;
}
// src/components/adult/Phase7To11Widgets.tsx
var import_jsx_runtime = require_jsx_runtime();
var QuranAdvancedAudioPlayerBar = ({ surahPayload, activeAyahIdx, onSelectAyahIdx, onTriggerToast, floatingDock = false }) => {
	const { user, updateUser, setAdultRoute } = useIlmizo();
	const { audioState, isActiveThisSurah, progressPercent: liveRecitationProgress } = useQuranAudioSync({
		surahNumber: surahPayload.meta.number,
		ayahs: surahPayload.ayahs,
		activeAyahIdx,
		onAyahIndexChange: onSelectAyahIdx,
		enableHaptics: false,
		autoScroll: false
	});
	const currentAyah = surahPayload.ayahs[activeAyahIdx] || surahPayload.ayahs[0];
	const [selectedMode, setSelectedMode] = (0, import_react.useState)(audioState.quranSequence.mode || "full_surah");
	const [rangeStart, setRangeStart] = (0, import_react.useState)(1);
	const [rangeEnd, setRangeEnd] = (0, import_react.useState)(Math.min(surahPayload.meta.ayahCount, Math.max(1, surahPayload.ayahs.length)));
	const [repeatOpt, setRepeatOpt] = (0, import_react.useState)(audioState.quranSequence.repeatOption || 1);
	const [optionsSheetOpen, setOptionsSheetOpen] = (0, import_react.useState)(false);
	const handleStartPlayback = () => {
		if (!currentAyah) return;
		const rate = user.playbackRate || 1;
		const reciterName = user.reciterName;
		if (selectedMode === "single_ayah") {
			audioManager.playQariRecitationAyah({
				id: `quran_${surahPayload.meta.number}_${currentAyah.numberInSurah}`,
				surahNumber: surahPayload.meta.number,
				ayahNumberInSurah: currentAyah.numberInSurah,
				globalAyahNumber: currentAyah.globalNumber,
				reciterName,
				rate,
				repeatOption: repeatOpt,
				onError: (msg) => onTriggerToast(msg)
			});
			return;
		}
		if (selectedMode === "full_surah") {
			audioManager.playFullSurah({
				surahNumber: surahPayload.meta.number,
				startFromAyah: currentAyah.numberInSurah,
				reciterName,
				rate,
				repeatOption: repeatOpt,
				onAyahChange: (_surahNum, ayahNum) => {
					const idx = surahPayload.ayahs.findIndex((a) => a.numberInSurah === ayahNum);
					if (idx >= 0) onSelectAyahIdx(idx);
				},
				onError: (msg) => onTriggerToast(msg)
			});
			return;
		}
		const validation = validateSurahAyahRange(surahPayload.meta.number, rangeStart, rangeEnd);
		if (!validation.valid) {
			onTriggerToast(validation.error || "Invalid Ayah range");
			return;
		}
		audioManager.playAyahRange({
			surahNumber: surahPayload.meta.number,
			startAyah: rangeStart,
			endAyah: rangeEnd,
			reciterName,
			rate,
			repeatOption: repeatOpt,
			onAyahChange: (_surahNum, ayahNum) => {
				const idx = surahPayload.ayahs.findIndex((a) => a.numberInSurah === ayahNum);
				if (idx >= 0) onSelectAyahIdx(idx);
			},
			onError: (msg) => onTriggerToast(msg)
		});
	};
	const repeatOptions = [
		{
			value: 1,
			label: "1x"
		},
		{
			value: 2,
			label: "2x"
		},
		{
			value: 5,
			label: "5x"
		},
		{
			value: 10,
			label: "10x"
		},
		{
			value: "infinite",
			label: "∞ Loop"
		}
	];
	const modeSummaryLabel = selectedMode === "full_surah" ? "Full Surah" : selectedMode === "ayah_range" ? `Ayahs ${rangeStart}–${rangeEnd}` : `Ayah ${currentAyah?.numberInSurah || 1}`;
	const repeatLabel = repeatOpt === "infinite" ? "∞ Loop" : `${repeatOpt}x`;
	const activeDisplayAyahNum = isActiveThisSurah && audioState.quranSequence.currentAyah ? audioState.quranSequence.currentAyah : currentAyah?.numberInSurah || 1;
	const shortReciterLabel = (user.reciterName || VERIFIED_RECITER_EDITIONS[0]?.label || "Mishary Rashid Alafasy").split(" ").slice(0, 2).join(" ");
	const playbackRateVal = user.playbackRate || 1;
	const fallbackSurahProgress = (activeAyahIdx + 1) / Math.max(1, surahPayload.ayahs.length) * 100;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [floatingDock ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		role: "region",
		"aria-label": "Quran Audio Player",
		className: "fixed left-3 right-3 lg:left-[20.5rem] lg:right-6 bottom-[calc(74px+env(safe-area-inset-bottom,0px))] z-40 max-w-2xl mx-auto",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "rounded-2xl bg-[#0D2E1E]/95 dark:bg-[#081F15]/95 backdrop-blur-md text-white border border-amber-400/25 shadow-[0_12px_32px_rgba(4,24,15,0.42)] overflow-hidden",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "h-[3px] w-full bg-white/10 overflow-hidden",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-full bg-gradient-to-r from-[#22C55E] via-amber-300 to-[#F59E0B] transition-all duration-300",
					style: { width: `${Math.max(3, isActiveThisSurah ? liveRecitationProgress : fallbackSurahProgress)}%` }
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "px-3 py-2 flex items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => setOptionsSheetOpen(true),
					className: "min-w-0 flex-1 text-left py-0.5 rounded-xl hover:bg-white/5 transition",
					"aria-label": "Open Recitation Controls",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center gap-1.5 min-w-0",
						children: audioState.status === "error" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs font-extrabold text-rose-300 truncate",
							children: audioState.errorMessage || "Audio unavailable"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `w-2 h-2 rounded-full shrink-0 ${audioState.status === "playing" ? "bg-[#22C55E]" : audioState.status === "paused" ? "bg-amber-400" : "bg-emerald-300/45"}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-extrabold text-white truncate tabular-nums",
							children: audioState.status === "loading" ? `Loading ${surahPayload.meta.nameTranslit} · ${activeDisplayAyahNum}` : `${surahPayload.meta.nameTranslit} · ${activeDisplayAyahNum}/${surahPayload.meta.ayahCount}`
						})] })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-[11px] text-emerald-200/80 truncate tabular-nums mt-0.5",
						children: [
							shortReciterLabel,
							" · ",
							playbackRateVal,
							"x ·",
							" ",
							repeatOpt === "infinite" ? "∞" : `${repeatOpt}x`,
							audioState.status === "paused" ? " · Paused" : ""
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1 shrink-0",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								if (audioState.status !== "idle") audioManager.previousAyah();
								else if (activeAyahIdx > 0) onSelectAyahIdx(activeAyahIdx - 1);
							},
							disabled: audioState.status === "idle" && activeAyahIdx === 0,
							"aria-label": "Previous Ayah",
							className: "w-8 h-10 rounded-full text-emerald-100 hover:bg-white/10 disabled:opacity-30 flex items-center justify-center transition active:scale-95",
							title: "Previous Ayah",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SkipBack, { className: "w-4 h-4" })
						}),
						audioState.status === "playing" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => audioManager.pause(),
							"aria-label": "Pause Recitation",
							className: "w-11 h-11 rounded-full bg-amber-400 hover:bg-amber-300 text-[#0B2B1B] flex items-center justify-center shadow-md active:scale-95 transition",
							title: "Pause",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { className: "w-5 h-5 fill-current" })
						}) : audioState.status === "paused" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => audioManager.resume(),
							"aria-label": "Resume Recitation",
							className: "w-11 h-11 rounded-full bg-[#22C55E] hover:bg-emerald-400 text-[#072616] flex items-center justify-center shadow-md active:scale-95 transition",
							title: "Resume",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-5 h-5 fill-current ml-0.5" })
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: handleStartPlayback,
							"aria-label": "Play Recitation",
							className: "w-11 h-11 rounded-full bg-amber-400 hover:bg-amber-300 text-[#0B2B1B] flex items-center justify-center shadow-md active:scale-95 transition",
							title: `Play (${modeSummaryLabel})`,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-5 h-5 fill-current ml-0.5" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								if (audioState.status !== "idle") audioManager.nextAyah();
								else if (activeAyahIdx < surahPayload.ayahs.length - 1) onSelectAyahIdx(activeAyahIdx + 1);
							},
							disabled: audioState.status === "idle" && activeAyahIdx >= surahPayload.ayahs.length - 1,
							"aria-label": "Next Ayah",
							className: "w-8 h-10 rounded-full text-emerald-100 hover:bg-white/10 disabled:opacity-30 flex items-center justify-center transition active:scale-95",
							title: "Next Ayah",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SkipForward, { className: "w-4 h-4" })
						}),
						audioState.status !== "idle" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => audioManager.stopAll(),
							"aria-label": "Stop Recitation",
							className: "w-8 h-10 rounded-full text-rose-300 hover:bg-rose-500/20 flex items-center justify-center transition active:scale-95",
							title: "Stop Playback",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Square, { className: "w-3.5 h-3.5 fill-current" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setOptionsSheetOpen(true),
							"aria-label": "Audio Playback Options",
							className: "w-9 h-10 rounded-full bg-white/10 hover:bg-white/20 text-amber-300 flex items-center justify-center transition active:scale-95",
							title: "Playback Scope, Qari, Speed & Repeat",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersHorizontal, { className: "w-4 h-4" })
						})
					]
				})]
			})]
		})
	}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-2xl border px-3.5 py-2.5 bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-primary)] shadow-2xs space-y-2",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1.5 min-w-0",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => void audioManager.previousAyah(),
							disabled: audioState.status === "idle",
							"aria-label": "Previous Ayah in Queue",
							className: "w-9 h-9 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] disabled:opacity-35 flex items-center justify-center transition active:scale-95 shrink-0",
							title: "Previous Ayah",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SkipBack, { className: "w-4 h-4" })
						}),
						audioState.status === "playing" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => audioManager.pause(),
							className: "px-4 h-10 rounded-full bg-amber-400 text-emerald-950 font-extrabold text-xs inline-flex items-center gap-1.5 shadow-xs whitespace-nowrap shrink-0 active:scale-95 transition",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Pause" })]
						}) : audioState.status === "paused" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => audioManager.resume(),
							className: "px-4 h-10 rounded-full bg-[#22C55E] text-emerald-950 font-extrabold text-xs inline-flex items-center gap-1.5 shadow-xs whitespace-nowrap shrink-0 active:scale-95 transition",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Resume" })]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: handleStartPlayback,
							className: "px-4 h-10 rounded-full bg-[#14532D] text-white font-extrabold text-xs inline-flex items-center gap-1.5 shadow-xs hover:bg-emerald-800 whitespace-nowrap shrink-0 active:scale-95 transition",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: selectedMode === "full_surah" ? "Play Surah" : selectedMode === "ayah_range" ? `Play ${rangeStart}–${rangeEnd}` : "Play Ayah" })]
						}),
						audioState.status !== "idle" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => audioManager.stopAll(),
							"aria-label": "Stop Audio Playback",
							className: "w-9 h-9 rounded-full bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-700/40 flex items-center justify-center transition active:scale-95 shrink-0",
							title: "Stop Playback",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Square, { className: "w-3.5 h-3.5 fill-current" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => void audioManager.nextAyah(),
							disabled: audioState.status === "idle",
							"aria-label": "Next Ayah in Queue",
							className: "w-9 h-9 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] disabled:opacity-35 flex items-center justify-center transition active:scale-95 shrink-0",
							title: "Next Ayah",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SkipForward, { className: "w-4 h-4" })
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => setOptionsSheetOpen(true),
					"aria-label": "Audio Playback Options",
					className: "min-h-[38px] px-3 py-1.5 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--text-primary)] text-[11px] font-bold inline-flex items-center gap-1.5 hover:border-emerald-700/40 transition shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersHorizontal, { className: "w-3.5 h-3.5 text-[#14532D] dark:text-amber-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: repeatLabel })]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-2 text-[11px] text-[var(--text-secondary)] pt-0.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "truncate font-semibold flex items-center gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-3.5 h-3.5 text-[#14532D] dark:text-amber-300 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "truncate",
						children: user.reciterName || VERIFIED_RECITER_EDITIONS[0]?.label || "Mishary Rashid Alafasy"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "tabular-nums font-bold shrink-0 text-[#14532D] dark:text-amber-300",
					children: audioState.status !== "idle" ? `Ayah ${activeDisplayAyahNum} · Rep ${audioState.quranSequence.currentRepetition}/${audioState.quranSequence.repeatOption === "infinite" ? "∞" : audioState.quranSequence.repeatOption}` : modeSummaryLabel
				})]
			}),
			isActiveThisSurah && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "h-1.5 rounded-full bg-[var(--bg-elevated)] overflow-hidden",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-full rounded-full bg-gradient-to-r from-[#14532D] via-[#22C55E] to-[#F59E0B] transition-all duration-300",
					style: { width: `${Math.max(4, liveRecitationProgress)}%` }
				})
			})
		]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BottomSheet, {
		open: optionsSheetOpen,
		onClose: () => setOptionsSheetOpen(false),
		title: "Recitation Controls",
		subtitle: "Choose playback scope, reciter, and repeat count.",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-extrabold text-[var(--text-secondary)]",
						children: "Playback Scope"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-3 gap-1.5 bg-[var(--bg-elevated)] p-1 rounded-2xl border border-[var(--border-subtle)]",
						children: [
							{
								id: "single_ayah",
								label: "Single Ayah"
							},
							{
								id: "full_surah",
								label: "Full Surah"
							},
							{
								id: "ayah_range",
								label: "Ayah Range"
							}
						].map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setSelectedMode(m.id),
							className: `min-h-[40px] rounded-xl text-xs font-extrabold transition ${selectedMode === m.id ? "bg-[#14532D] text-white shadow-2xs" : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"}`,
							children: m.label
						}, m.id))
					})]
				}),
				selectedMode === "ayah_range" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-2 gap-2.5 bg-[var(--bg-elevated)] p-3 rounded-2xl border border-[var(--border-subtle)]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "text-xs font-bold text-[var(--text-secondary)] space-y-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Start Ayah" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "number",
							min: 1,
							max: surahPayload.meta.ayahCount,
							value: rangeStart,
							onChange: (e) => setRangeStart(Math.max(1, Number(e.target.value))),
							className: "ilmizo-input w-full min-h-[42px] rounded-xl px-3 py-1.5 text-sm font-extrabold tabular-nums"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "text-xs font-bold text-[var(--text-secondary)] space-y-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "End Ayah" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "number",
							min: rangeStart,
							max: surahPayload.meta.ayahCount,
							value: rangeEnd,
							onChange: (e) => setRangeEnd(Math.min(surahPayload.meta.ayahCount, Math.max(rangeStart, Number(e.target.value)))),
							className: "ilmizo-input w-full min-h-[42px] rounded-xl px-3 py-1.5 text-sm font-extrabold tabular-nums"
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-extrabold text-[var(--text-secondary)]",
						children: "Qari Reciter"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectSheetField, {
						title: "Choose Qari Reciter",
						subtitle: "Verified authentic human Quran recitations",
						ariaLabel: "Select Qari Reciter",
						variant: "default",
						leftIcon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-4 h-4 text-emerald-700 dark:text-amber-300" }),
						value: user.reciterName || VERIFIED_RECITER_EDITIONS[0]?.label || "Mishary Rashid Alafasy",
						onChange: (nextQari) => {
							updateUser({ reciterName: nextQari });
							audioManager.setReciter(nextQari);
							onTriggerToast(`Reciter set to ${nextQari}`);
						},
						options: VERIFIED_RECITER_EDITIONS.map((q) => ({
							value: q.label,
							label: q.label,
							subtitle: `${q.cdnBitrate}kbps authentic audio`
						}))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs font-extrabold text-[var(--text-secondary)] flex items-center gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Repeat, { className: "w-3.5 h-3.5 text-[#14532D] dark:text-amber-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Repeat Count" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-5 gap-1.5",
						children: repeatOptions.map((ro) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								setRepeatOpt(ro.value);
								audioManager.setRepeatOption(ro.value);
								onTriggerToast(`Repeat set to ${ro.label}`);
							},
							className: `min-h-[42px] rounded-xl text-xs font-extrabold border transition ${repeatOpt === ro.value ? "bg-[#14532D] text-white border-[#14532D]" : "bg-[var(--bg-elevated)] border-[var(--border-subtle)] text-[var(--text-primary)]"}`,
							children: ro.label
						}, String(ro.value)))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-extrabold text-[var(--text-secondary)]",
						children: "Playback Speed"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-4 gap-1.5",
						children: [
							.75,
							1,
							1.25,
							1.5
						].map((rate) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								updateUser({ playbackRate: rate });
								onTriggerToast(`Recitation speed set to ${rate}x`);
							},
							className: `min-h-[40px] rounded-xl text-xs font-extrabold tabular-nums border transition ${playbackRateVal === rate ? "bg-[#14532D] text-amber-300 border-[#14532D]" : "bg-[var(--bg-elevated)] border-[var(--border-subtle)] text-[var(--text-primary)]"}`,
							children: [rate, "x"]
						}, rate))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 pt-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => {
							setOptionsSheetOpen(false);
							handleStartPlayback();
						},
						className: "flex-1 min-h-[48px] rounded-2xl bg-[#14532D] hover:bg-emerald-800 text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-sm transition",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-4 h-4 fill-current" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"Play (",
							modeSummaryLabel,
							")"
						] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => {
							setOptionsSheetOpen(false);
							setAdultRoute("quran_journal");
						},
						"aria-label": "Open My Quran Journal",
						className: "min-h-[48px] px-3.5 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--text-primary)] font-extrabold text-xs inline-flex items-center gap-1.5 transition",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookMarked, { className: "w-4 h-4 text-[#14532D] dark:text-amber-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Journal" })]
					})]
				})
			]
		})
	})] });
};
var QuranJournalScreen = ({ onTriggerToast }) => {
	const { bookmarks, personalNotes, revisionItems, addPersonalNote, editPersonalNote, deletePersonalNote, toggleBookmark, openSurahForReading } = useIlmizo();
	const [filter, setFilter] = (0, import_react.useState)({
		searchQuery: "",
		kindFilter: "all",
		surahFilter: null,
		tagFilter: null,
		folderFilter: null,
		sortOrder: "newest"
	});
	const [showCreateForm, setShowCreateForm] = (0, import_react.useState)(false);
	const [noteSurahNum, setNoteSurahNum] = (0, import_react.useState)(1);
	const [noteAyahNum, setNoteAyahNum] = (0, import_react.useState)(1);
	const [noteType, setNoteType] = (0, import_react.useState)("tadabbur");
	const [selectedPromptId, setSelectedPromptId] = (0, import_react.useState)(TADABBUR_REFLECTION_PROMPTS[0].id);
	const [noteTitle, setNoteTitle] = (0, import_react.useState)("");
	const [noteBody, setNoteBody] = (0, import_react.useState)("");
	const [noteTagsInput, setNoteTagsInput] = (0, import_react.useState)("faith, gratitude");
	const [editingNoteId, setEditingNoteId] = (0, import_react.useState)(null);
	const [editBody, setEditBody] = (0, import_react.useState)("");
	const [editTags, setEditTags] = (0, import_react.useState)("");
	const [confirmDeleteId, setConfirmDeleteId] = (0, import_react.useState)(null);
	const allEntries = (0, import_react.useMemo)(() => buildUnifiedQuranJournalEntries({
		bookmarks,
		personalNotes,
		revisionItems
	}), [
		bookmarks,
		personalNotes,
		revisionItems
	]);
	const filteredEntries = (0, import_react.useMemo)(() => queryQuranJournalEntries(allEntries, filter), [allEntries, filter]);
	const allAvailableTags = (0, import_react.useMemo)(() => {
		const set = /* @__PURE__ */ new Set();
		allEntries.forEach((e) => e.tags.forEach((t) => set.add(t)));
		return Array.from(set);
	}, [allEntries]);
	const handleSaveNewNote = (e) => {
		e.preventDefault();
		if (!noteBody.trim()) return;
		const refLabel = `${ALL_114_SURAHS.find((s) => s.number === noteSurahNum)?.nameTranslit || `Surah ${noteSurahNum}`} ${noteSurahNum}:${noteAyahNum}`;
		const tags = noteTagsInput.split(",").map((s) => s.trim().toLowerCase()).filter(Boolean);
		const promptObj = TADABBUR_REFLECTION_PROMPTS.find((p) => p.id === selectedPromptId);
		addPersonalNote(noteTitle.trim() || refLabel, noteBody.trim(), refLabel, noteSurahNum, noteAyahNum, {
			tags,
			noteType: noteType === "personal" ? "note" : noteType,
			tadabburPrompt: noteType === "tadabbur" ? promptObj?.prompt : void 0
		});
		setNoteTitle("");
		setNoteBody("");
		setShowCreateForm(false);
		onTriggerToast(`Saved ${noteType.replace("_", " ")} for ${refLabel}`);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "pb-24 bg-[var(--bg-app)] text-[var(--text-primary)] min-h-full",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "bg-gradient-to-b from-[#0F3826] to-[#14532D] text-white rounded-b-[28px] pb-4 pt-3 px-4 shadow-md space-y-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScreenBackButton, { variant: "dark" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-lg font-extrabold",
							children: "My Quran Journal"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-emerald-200",
							children: "Bookmarks, Personal Notes, Tadabbur & Hifz Reflections"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setShowCreateForm(!showCreateForm),
						className: "min-w-[44px] min-h-[44px] px-3 rounded-full bg-amber-400 text-emerald-950 font-extrabold text-xs flex items-center gap-1 shadow-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "New" })]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-5 gap-1 bg-black/25 p-1 rounded-full text-[11px] font-extrabold",
				children: [
					{
						id: "all",
						label: `All (${allEntries.length})`
					},
					{
						id: "bookmark",
						label: "Bookmarks"
					},
					{
						id: "note",
						label: "Notes"
					},
					{
						id: "tadabbur",
						label: "Tadabbur"
					},
					{
						id: "hifz_note",
						label: "Hifz"
					}
				].map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setFilter((prev) => ({
						...prev,
						kindFilter: tab.id
					})),
					className: `py-1.5 rounded-full transition truncate px-1 ${filter.kindFilter === tab.id ? "bg-amber-400 text-emerald-950 shadow-2xs" : "text-emerald-100 hover:bg-white/10"}`,
					children: tab.label
				}, tab.id))
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "px-4 pt-4 space-y-4 max-w-3xl mx-auto",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl bg-amber-50 dark:bg-amber-950/35 border border-amber-200 dark:border-amber-500/30 px-3.5 py-2.5 text-[11px] text-amber-950 dark:text-amber-200 flex items-start gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: TADABBUR_DISCLAIMER.en })]
				}),
				showCreateForm && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleSaveNewNote,
					className: "rounded-3xl bg-[var(--bg-surface)] p-4 border border-[var(--border-subtle)] shadow-sm space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-sm font-extrabold text-[#14532D] dark:text-emerald-300",
								children: "Add Quran Note or Tadabbur Reflection"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setShowCreateForm(false),
								className: "text-xs font-bold text-[var(--text-secondary)] hover:text-[var(--text-primary)]",
								children: "Close"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 sm:grid-cols-3 gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-[11px] font-bold text-[var(--text-secondary)] mb-1",
									children: "Entry Type"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectSheetField, {
									title: "Journal Entry Type",
									ariaLabel: "Entry Type",
									variant: "compact",
									className: "w-full",
									value: noteType,
									onChange: (val) => setNoteType(val),
									options: [
										{
											value: "tadabbur",
											label: "Tadabbur Reflection",
											subtitle: "Guided verse reflection"
										},
										{
											value: "personal",
											label: "Personal Study Note",
											subtitle: "Your own study notes"
										},
										{
											value: "hifz_note",
											label: "Hifz Memorization Note",
											subtitle: "Memorization cues & reminders"
										}
									]
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-[11px] font-bold text-[var(--text-secondary)] mb-1",
									children: "Surah"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectSheetField, {
									title: "Select Surah",
									ariaLabel: "Journal Surah",
									variant: "compact",
									searchable: true,
									searchPlaceholder: "Search Surah…",
									className: "w-full",
									value: String(noteSurahNum),
									onChange: (val) => {
										setNoteSurahNum(Number(val));
										setNoteAyahNum(1);
									},
									options: ALL_114_SURAHS.map((s) => ({
										value: String(s.number),
										label: `${s.number}. ${s.nameTranslit}`,
										subtitle: s.nameEnglish,
										badge: `${s.ayahCount} ayahs`
									}))
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "text-[11px] font-bold text-[var(--text-secondary)]",
									children: ["Ayah Number", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "number",
										min: 1,
										max: ALL_114_SURAHS.find((s) => s.number === noteSurahNum)?.ayahCount || 286,
										value: noteAyahNum,
										onChange: (e) => setNoteAyahNum(Math.max(1, Number(e.target.value))),
										className: "ilmizo-input mt-1 w-full min-h-[42px] rounded-xl px-2.5 py-1.5 text-xs font-bold tabular-nums"
									})]
								})
							]
						}),
						noteType === "tadabbur" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block text-[11px] font-bold text-[var(--text-secondary)] mb-1",
							children: "Guided Tadabbur Reflection Prompt"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectSheetField, {
							title: "Tadabbur Reflection Prompt",
							ariaLabel: "Guided Tadabbur Reflection Prompt",
							variant: "compact",
							className: "w-full",
							value: selectedPromptId,
							onChange: (val) => setSelectedPromptId(val),
							options: TADABBUR_REFLECTION_PROMPTS.map((p) => ({
								value: p.id,
								label: p.prompt
							}))
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 sm:grid-cols-2 gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: noteTitle,
								onChange: (e) => setNoteTitle(e.target.value),
								placeholder: "Optional custom title...",
								className: "ilmizo-input rounded-xl px-3 py-1.5 text-xs font-semibold"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: noteTagsInput,
								onChange: (e) => setNoteTagsInput(e.target.value),
								placeholder: "Tags (comma-separated: patience, dua, hifz)",
								className: "ilmizo-input rounded-xl px-3 py-1.5 text-xs font-semibold"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							rows: 3,
							value: noteBody,
							onChange: (e) => setNoteBody(e.target.value),
							placeholder: "Write your reflection, action step, or memorization note...",
							className: "ilmizo-input w-full rounded-xl p-3 text-xs",
							required: true
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							className: "w-full py-2.5 rounded-xl bg-[#14532D] text-white font-extrabold text-xs hover:bg-emerald-800 transition",
							children: "Save to My Quran Journal"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl bg-[var(--bg-surface)] p-3 border border-[var(--border-subtle)] shadow-2xs space-y-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col sm:flex-row gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: filter.searchQuery || "",
									onChange: (e) => setFilter((prev) => ({
										...prev,
										searchQuery: e.target.value
									})),
									placeholder: "Search notes, bookmarks, tags, or Surah 2:255...",
									className: "ilmizo-input w-full rounded-full pl-10 pr-4 py-2 text-xs font-medium"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectSheetField, {
								title: "Filter by Surah",
								ariaLabel: "Filter by Surah",
								variant: "compact",
								searchable: true,
								searchPlaceholder: "Search Surah…",
								value: filter.surahFilter ? String(filter.surahFilter) : "",
								onChange: (val) => setFilter((prev) => ({
									...prev,
									surahFilter: val ? Number(val) : null
								})),
								options: [{
									value: "",
									label: "All Surahs"
								}, ...ALL_114_SURAHS.map((s) => ({
									value: String(s.number),
									label: `${s.number}. ${s.nameTranslit}`,
									subtitle: s.nameEnglish
								}))]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectSheetField, {
								title: "Sort Journal Entries",
								ariaLabel: "Sort Journal Entries",
								variant: "compact",
								value: filter.sortOrder || "newest",
								onChange: (val) => setFilter((prev) => ({
									...prev,
									sortOrder: val
								})),
								options: [
									{
										value: "newest",
										label: "Newest First"
									},
									{
										value: "oldest",
										label: "Oldest First"
									},
									{
										value: "surah_asc",
										label: "Surah Order (1 → 114)"
									},
									{
										value: "surah_desc",
										label: "Surah Order (114 → 1)"
									}
								]
							})
						]
					}), allAvailableTags.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1.5 overflow-x-auto pb-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, { className: "w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400 shrink-0" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setFilter((prev) => ({
									...prev,
									tagFilter: null
								})),
								className: `px-2.5 py-0.5 rounded-full text-[11px] font-extrabold ${filter.tagFilter === null ? "bg-[#14532D] text-white" : "bg-[var(--bg-subtle)] text-[var(--text-secondary)]"}`,
								children: "All Tags"
							}),
							allAvailableTags.map((tag) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setFilter((prev) => ({
									...prev,
									tagFilter: prev.tagFilter === tag ? null : tag
								})),
								className: `px-2.5 py-0.5 rounded-full text-[11px] font-extrabold whitespace-nowrap ${filter.tagFilter === tag ? "bg-amber-400 text-emerald-950" : "bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-200"}`,
								children: ["#", tag]
							}, tag))
						]
					})]
				}),
				filteredEntries.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-3xl bg-[var(--bg-surface)] p-8 text-center border border-[var(--border-subtle)] space-y-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookMarked, { className: "w-8 h-8 text-emerald-800 dark:text-emerald-400 mx-auto opacity-60" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-extrabold text-[var(--text-primary)]",
							children: "No matching Quran Journal entries"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-[var(--text-secondary)]",
							children: "Bookmark any Ayah while reading or tap “+ New” above to record a Tadabbur reflection."
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-3",
					children: filteredEntries.map((entry) => {
						const isBookmark = entry.kind === "bookmark";
						const rawId = entry.id.replace(/^(bm_|note_)/, "");
						const isEditing = editingNoteId === rawId;
						const isConfirmingDelete = confirmDeleteId === entry.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-3xl bg-[var(--bg-surface)] p-4 border border-[var(--border-subtle)] shadow-2xs space-y-2.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center gap-1.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: `text-[11px] font-extrabold uppercase px-2 py-0.5 rounded-full ${isBookmark ? "bg-amber-100 dark:bg-amber-400/20 text-amber-900 dark:text-amber-200" : entry.kind === "tadabbur" ? "bg-emerald-100 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-200" : entry.kind === "hifz_note" ? "bg-purple-100 dark:bg-purple-950/60 text-purple-900 dark:text-purple-200" : "bg-sky-100 dark:bg-sky-950/60 text-sky-900 dark:text-sky-200"}`,
												children: entry.kind.replace("_", " ")
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => openSurahForReading(entry.surahNumber, entry.ayahNumber),
												className: "text-sm font-extrabold text-[#14532D] dark:text-emerald-300 hover:underline",
												children: [
													entry.surahName,
													" · Ayah ",
													entry.ayahNumber
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-[11px] text-[var(--text-muted)]",
												children: ["· ", entry.createdAt]
											})
										]
									}), entry.tadabburPrompt && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[11px] font-semibold text-amber-800 dark:text-amber-300 mt-1",
										children: ["Prompt: ", entry.tadabburPrompt]
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1 shrink-0",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => openSurahForReading(entry.surahNumber, entry.ayahNumber),
												className: "px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/50 text-[#14532D] dark:text-emerald-200 text-[11px] font-extrabold hover:opacity-90",
												children: "Open Ayah"
											}),
											!isBookmark && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => {
													setEditingNoteId(rawId);
													setEditBody(entry.body);
													setEditTags(entry.tags.join(", "));
												},
												className: "p-1.5 rounded-full text-[var(--text-muted)] hover:text-emerald-700 dark:hover:text-emerald-300 hover:bg-[var(--bg-subtle)]",
												title: "Edit Note",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenLine, { className: "w-3.5 h-3.5" })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setConfirmDeleteId(entry.id),
												className: "p-1.5 rounded-full text-[var(--text-muted)] hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40",
												title: "Delete Entry",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" })
											})
										]
									})]
								}),
								entry.arabicSnippet && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-arabic text-xl text-[var(--text-primary)] text-right bg-[var(--bg-elevated)] p-2.5 rounded-2xl border border-[var(--border-subtle)]",
									dir: "rtl",
									children: entry.arabicSnippet
								}),
								isEditing ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2 pt-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
											rows: 3,
											value: editBody,
											onChange: (e) => setEditBody(e.target.value),
											className: "ilmizo-input w-full rounded-xl p-2.5 text-xs"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											value: editTags,
											onChange: (e) => setEditTags(e.target.value),
											placeholder: "Tags (comma-separated)",
											className: "ilmizo-input w-full rounded-xl px-2.5 py-1.5 text-xs"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => {
													editPersonalNote(rawId, {
														body: editBody.trim(),
														tags: editTags.split(",").map((s) => s.trim().toLowerCase()).filter(Boolean)
													});
													setEditingNoteId(null);
													onTriggerToast("Updated journal note");
												},
												className: "px-3 py-1.5 rounded-xl bg-[#14532D] text-white text-xs font-extrabold",
												children: "Save Changes"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setEditingNoteId(null),
												className: "px-3 py-1.5 rounded-xl bg-[var(--bg-subtle)] text-[var(--text-secondary)] text-xs font-bold",
												children: "Cancel"
											})]
										})
									]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-[var(--text-secondary)] leading-relaxed",
									children: entry.body
								}),
								entry.tags.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex flex-wrap gap-1 pt-0.5",
									children: entry.tags.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-200",
										children: ["#", t]
									}, t))
								}),
								isConfirmingDelete && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl bg-rose-50 dark:bg-rose-950/45 border border-rose-200 dark:border-rose-500/35 p-2.5 flex items-center justify-between text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-bold text-rose-900 dark:text-rose-200",
										children: "Confirm permanent deletion of this entry?"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => {
												if (isBookmark) toggleBookmark({
													surahNumber: entry.surahNumber,
													surahName: entry.surahName,
													ayahNumber: entry.ayahNumber,
													arabicSnippet: entry.arabicSnippet || ""
												});
												else deletePersonalNote(rawId);
												setConfirmDeleteId(null);
												onTriggerToast("Deleted entry from My Quran Journal");
											},
											className: "px-2.5 py-1 rounded-lg bg-rose-600 text-white font-extrabold text-[11px]",
											children: "Confirm Delete"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setConfirmDeleteId(null),
											className: "px-2.5 py-1 rounded-lg bg-[var(--bg-surface)] text-[var(--text-secondary)] font-bold text-[11px]",
											children: "Cancel"
										})]
									})]
								})
							]
						}, entry.id);
					})
				})
			]
		})]
	});
};
var WordByWordHifzRevealPanel = ({ surahPayload }) => {
	const sampleAyah = surahPayload?.ayahs[0] || {
		numberInSurah: 1,
		arabicUthmani: "بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ"
	};
	const [selectedAyahNum, setSelectedAyahNum] = (0, import_react.useState)(sampleAyah.numberInSurah);
	const activeAyahObj = surahPayload?.ayahs.find((a) => a.numberInSurah === selectedAyahNum) || sampleAyah;
	const [session, setSession] = (0, import_react.useState)(() => createWordByWordSession(surahPayload?.meta.number || 1, activeAyahObj.numberInSurah, activeAyahObj.arabicUthmani));
	const handleSwitchAyah = (ayahNum) => {
		setSelectedAyahNum(ayahNum);
		const found = surahPayload?.ayahs.find((a) => a.numberInSurah === ayahNum) || sampleAyah;
		setSession(createWordByWordSession(surahPayload?.meta.number || 1, found.numberInSurah, found.arabicUthmani));
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-3xl bg-[var(--bg-surface)] p-4 border border-[var(--border-subtle)] shadow-xs space-y-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-xs font-extrabold text-[#14532D] dark:text-emerald-300 uppercase tracking-wider",
					children: "Word-by-Word Hifz Active Recall"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[11px] text-[var(--text-secondary)]",
					children: "Recite each Arabic word from memory, then reveal one word at a time"
				})] }), surahPayload && surahPayload.ayahs.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectSheetField, {
					title: "Choose Ayah to Practice",
					subtitle: surahPayload.meta.nameTranslit,
					ariaLabel: "Select Ayah for Word-by-Word Hifz",
					variant: "inline",
					searchable: surahPayload.ayahs.length >= 10,
					searchPlaceholder: "Search Ayah number…",
					value: String(selectedAyahNum),
					onChange: (val) => handleSwitchAyah(Number(val)),
					options: surahPayload.ayahs.map((a) => ({
						value: String(a.numberInSurah),
						label: `${surahPayload.meta.nameTranslit} · Ayah ${a.numberInSurah}`
					}))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				dir: "rtl",
				className: "rounded-2xl bg-[#0F3826] text-white p-4 min-h-[96px] flex flex-wrap items-center justify-center gap-2.5",
				children: session.words.map((word, idx) => {
					const isRevealed = idx < session.revealedCount;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: `font-arabic text-2xl px-2.5 py-1 rounded-xl border transition ${isRevealed ? "bg-amber-400/20 border-amber-300 text-amber-200 font-bold" : "bg-white/10 border-white/15 text-transparent select-none blur-xs"}`,
						children: word
					}, `${idx}_${word}`);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "text-[11px] font-extrabold text-[var(--text-secondary)] tabular-nums",
					children: [
						"Revealed ",
						session.revealedCount,
						" / ",
						session.words.length,
						" words"
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-1.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setSession((s) => revealPreviousWord(s)),
							disabled: session.revealedCount === 0,
							className: "px-2.5 py-1.5 rounded-xl bg-[var(--bg-subtle)] text-[var(--text-primary)] disabled:opacity-40 text-xs font-bold",
							children: "Hide Last"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setSession((s) => revealNextWord(s)),
							disabled: session.isFullyRevealed,
							className: "px-3 py-1.5 rounded-xl bg-[#14532D] text-white disabled:opacity-40 text-xs font-extrabold",
							children: "Reveal Next Word"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setSession((s) => revealCompleteAyah(s)),
							disabled: session.isFullyRevealed,
							className: "px-2.5 py-1.5 rounded-xl bg-amber-100 dark:bg-amber-400/20 text-amber-950 dark:text-amber-200 disabled:opacity-40 text-xs font-extrabold",
							children: "Reveal Full Ayah"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setSession((s) => resetWordByWordSession(s)),
							className: "px-2.5 py-1.5 rounded-xl bg-rose-50 dark:bg-rose-950/45 text-rose-800 dark:text-rose-200 text-xs font-bold",
							children: "Reset"
						})
					]
				})]
			})
		]
	});
};
var SalahCompleteGuideAndExcusedPanel = ({ activeDateKey, onTriggerToast }) => {
	const { user, salahRecords, salahAnalytics, setUserMadhhab, toggleExcusedPrayerMode, toggleExcusedSalahDay } = useIlmizo();
	const [selectedGuidePrayer, setSelectedGuidePrayer] = (0, import_react.useState)("Fajr");
	const [showFullRecitations, setShowFullRecitations] = (0, import_react.useState)(false);
	const isDayExcused = Boolean(salahRecords[activeDateKey]?.isExcusedDay);
	const activeGuide = COMPLETE_PRAYER_GUIDES.find((g) => g.id === selectedGuidePrayer) || COMPLETE_PRAYER_GUIDES[0];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3 pt-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "rounded-3xl bg-[var(--bg-surface)] p-4 border border-[var(--border-subtle)] shadow-2xs space-y-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-xs font-extrabold text-[#14532D] dark:text-emerald-300",
					children: "Fiqh School (Madhhab) & Streak Protection"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-[11px] text-[var(--text-secondary)]",
					children: [
						"Active Streak: ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [salahAnalytics.consecutiveWorshipStreakDays, " days"] }),
						" (Excused days:",
						" ",
						salahAnalytics.excusedDaysCount,
						" · Never counted as missed/Qada)"
					]
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectSheetField, {
					title: "Select Fiqh School (Madhhab)",
					ariaLabel: "Select Fiqh Madhhab",
					variant: "compact",
					value: user.madhhab || "Hanafi",
					onChange: (val) => {
						const nextM = val;
						setUserMadhhab(nextM);
						onTriggerToast(`Fiqh Madhhab updated to ${nextM}`);
					},
					options: [
						"Hanafi",
						"Shafii",
						"Maliki",
						"Hanbali"
					].map((m) => ({
						value: m,
						label: `${m} School`
					}))
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-3 space-y-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-extrabold text-[var(--text-primary)]",
						children: "Women’s Excused Prayer Mode (Private & Local-Only)"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] text-[var(--text-secondary)]",
						children: "Exempt days preserve your worship streak and are never marked as missed or Qada."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => {
							toggleExcusedPrayerMode();
							onTriggerToast(!user.excusedPrayerModeEnabled ? "Enabled Women’s Excused Prayer Mode" : "Hidden Women’s Excused Prayer Mode");
						},
						className: `px-3 py-1.5 rounded-full text-[11px] font-extrabold transition ${user.excusedPrayerModeEnabled ? "bg-[#14532D] text-amber-300" : "bg-[var(--bg-subtle)] text-[var(--text-secondary)]"}`,
						children: user.excusedPrayerModeEnabled ? "Enabled" : "Enable"
					})]
				}), user.excusedPrayerModeEnabled && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "pt-2 border-t border-[var(--divider)] flex items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-xs font-bold text-[var(--text-primary)]",
						children: [
							"Status for ",
							activeDateKey,
							":",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
								className: isDayExcused ? "text-purple-700 dark:text-purple-300" : "text-[var(--text-secondary)]",
								children: isDayExcused ? "EXCUSED (Streak Protected)" : "Standard Prayer Day"
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => {
							toggleExcusedSalahDay(activeDateKey, !isDayExcused);
							onTriggerToast(!isDayExcused ? `Marked ${activeDateKey} as Excused — streak preserved` : `Restored ${activeDateKey} to standard tracking`);
						},
						className: `px-3 py-1.5 rounded-xl text-xs font-extrabold transition ${isDayExcused ? "bg-purple-100 dark:bg-purple-950/60 text-purple-900 dark:text-purple-200 border border-purple-300 dark:border-purple-500/40" : "bg-emerald-50 dark:bg-emerald-950/50 text-[#14532D] dark:text-emerald-200 border border-emerald-200 dark:border-emerald-500/35"}`,
						children: isDayExcused ? "Unmark Excused Day" : "Mark Day as Excused"
					})]
				})]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "rounded-3xl bg-[var(--bg-surface)] p-4 border border-[var(--border-subtle)] shadow-2xs space-y-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-xs font-extrabold text-[#14532D] dark:text-emerald-300",
					children: "Complete Prayer Rak’ah Guides & Full Recitations"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setShowFullRecitations(!showFullRecitations),
					className: "px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-400/20 text-amber-950 dark:text-amber-200 text-[11px] font-extrabold shrink-0",
					children: showFullRecitations ? "Show Rak’ah Breakdown" : "Full Arabic Recitations (9)"
				})]
			}), !showFullRecitations ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-2.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex gap-1.5 overflow-x-auto pb-1",
					children: COMPLETE_PRAYER_GUIDES.map((g) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setSelectedGuidePrayer(g.id),
						className: `px-3 py-1 rounded-full text-xs font-extrabold whitespace-nowrap ${selectedGuidePrayer === g.id ? "bg-[#14532D] text-white" : "bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-200"}`,
						children: [
							g.id,
							" (",
							g.fardRakahs,
							" Fard)"
						]
					}, g.id))
				}), activeGuide && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl bg-[var(--bg-elevated)] p-3 border border-[var(--border-subtle)] space-y-1.5 text-xs",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "font-extrabold text-[#14532D] dark:text-emerald-300",
							children: [
								activeGuide.name,
								" · ",
								activeGuide.timeWindowDesc
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-[var(--text-secondary)]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Fard:" }),
								" ",
								activeGuide.fardRakahs,
								" Rak’ahs ·",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Sunnah Mu’akkadah:" }),
								" ",
								activeGuide.sunnahMuakkadahBefore,
								" before,",
								" ",
								activeGuide.sunnahMuakkadahAfter,
								" after"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-1 text-[var(--text-primary)]",
							children: activeGuide.stepByStepSummary.map((line, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: line }, i))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-[11px] text-amber-900 dark:text-amber-200 bg-amber-50 dark:bg-amber-950/40 p-2 rounded-xl border border-amber-200 dark:border-amber-500/30",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [user.madhhab || "Hanafi", " Note:"] }),
								" ",
								activeGuide.madhhabSpecifics[user.madhhab || "Hanafi"]
							]
						})
					]
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-2.5 max-h-96 overflow-y-auto pr-1",
				children: COMPLETE_SALAH_RECITATIONS.map((rec) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl bg-[var(--bg-elevated)] p-3 border border-[var(--border-subtle)] space-y-1.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-xs font-extrabold text-[#14532D] dark:text-emerald-300",
								children: [
									rec.title,
									" (",
									rec.stage,
									")"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[11px] font-bold text-[var(--text-muted)]",
								children: rec.sourceReference
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-arabic text-xl text-[var(--text-primary)] text-right leading-loose",
							dir: "rtl",
							children: rec.arabic
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] font-semibold text-emerald-800 dark:text-emerald-300 italic",
							children: rec.transliteration
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-[var(--text-secondary)]",
							children: rec.translations.en
						})
					]
				}, rec.id))
			})]
		})]
	});
};
var InteractiveTajweedAyahView = ({ ayah, surahNumber, fontScaleClass = "text-3xl", darkMode = false, onPlayAyahAudio, compactHeader = false }) => {
	const { user } = useIlmizo();
	const [tajweedColorsEnabled, setTajweedColorsEnabled] = (0, import_react.useState)(true);
	const [showTajweedLegend, setShowTajweedLegend] = (0, import_react.useState)(false);
	const [displaySheetOpen, setDisplaySheetOpen] = (0, import_react.useState)(false);
	const [selectedWordIdx, setSelectedWordIdx] = (0, import_react.useState)(null);
	const [surahWbwDict, setSurahWbwDict] = (0, import_react.useState)(null);
	import_react.useEffect(() => {
		let active = true;
		setSurahWbwDict(null);
		fetchAndCacheSurahWbw(surahNumber).then((dict) => {
			if (active && dict) setSurahWbwDict(dict);
		});
		return () => {
			active = false;
		};
	}, [surahNumber]);
	const wbwAyahWords = surahWbwDict?.[ayah.numberInSurah];
	const wordTokens = (0, import_react.useMemo)(() => tokenizeAyahWithTajweedAndMeanings({
		arabicUthmani: ayah.arabicUthmani,
		transliteration: ayah.transliteration,
		translations: ayah.translations,
		wbwAyahWords
	}), [
		ayah.arabicUthmani,
		ayah.transliteration,
		ayah.translations,
		wbwAyahWords
	]);
	import_react.useEffect(() => {
		setSelectedWordIdx(null);
	}, [surahNumber, ayah.numberInSurah]);
	const [scriptStyle, setScriptStyle] = useQuranScriptStyle();
	const audioState = useAudioManager();
	const playbackClock = useAudioPlaybackClock();
	const isThisAyahReciting = (audioState.status === "playing" || audioState.status === "loading") && audioState.quranSequence.surahNumber === surahNumber && audioState.quranSequence.currentAyah === ayah.numberInSurah;
	const liveWordIdx = (0, import_react.useMemo)(() => {
		if (!isThisAyahReciting || wordTokens.length === 0) return -1;
		return getActiveWordIndexAtProgress(wordTokens.map((t) => t.arabicWord), playbackClock.ratio);
	}, [
		isThisAyahReciting,
		wordTokens,
		playbackClock.ratio
	]);
	const liveSpokenWord = liveWordIdx >= 0 && wordTokens[liveWordIdx] ? wordTokens[liveWordIdx] : null;
	const scriptFontClass = getArabicScriptFontClass(scriptStyle);
	const activeWord = selectedWordIdx !== null && wordTokens[selectedWordIdx] ? wordTokens[selectedWordIdx] : null;
	const legendRules = [
		"ghunnah",
		"qalqalah",
		"madd",
		"idgham_ikhfa",
		"tafkheem_allah"
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: compactHeader ? "space-y-2.5" : "space-y-3",
		children: [
			compactHeader ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-2 px-0.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "text-[11px] font-semibold text-[var(--text-secondary)] inline-flex items-center gap-1 min-w-0 truncate",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3 h-3 text-amber-500 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "truncate",
						children: isThisAyahReciting && liveSpokenWord ? `Live ${liveSpokenWord.index + 1}/${wordTokens.length}: ${liveSpokenWord.transliteration} — ${getLocalizedWordMeaning(liveSpokenWord, user.language)}` : "Tap any word for meaning & Tajweed"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => setDisplaySheetOpen(true),
					"aria-label": "Script and Tajweed Settings",
					className: "min-h-[32px] px-2.5 py-1 rounded-full text-[11px] font-extrabold border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] inline-flex items-center gap-1.5 shrink-0 hover:border-[#14532D]/40 transition",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersHorizontal, { className: "w-3 h-3 text-[#14532D] dark:text-amber-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [scriptStyle === "indopak" ? "IndoPak" : "Madani", tajweedColorsEnabled ? " · Tajweed" : ""] })]
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col items-center gap-2 px-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-center gap-1.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							role: "group",
							"aria-label": "Quran Script Font",
							className: "inline-flex items-center p-0.5 rounded-full bg-[var(--bg-subtle)] border border-[var(--border-subtle)]",
							children: [{
								id: "uthmani",
								label: "Madani"
							}, {
								id: "indopak",
								label: "IndoPak"
							}].map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-pressed": scriptStyle === opt.id,
								onClick: () => setScriptStyle(opt.id),
								className: `px-2.5 py-1 rounded-full text-[11px] font-extrabold whitespace-nowrap transition ${scriptStyle === opt.id ? "bg-[#14532D] text-amber-300 shadow-2xs" : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"}`,
								children: opt.label
							}, opt.id))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setTajweedColorsEnabled((v) => !v),
							className: `px-3 py-1.5 rounded-full text-[11px] font-extrabold border whitespace-nowrap inline-flex items-center gap-1 transition ${tajweedColorsEnabled ? "bg-[#14532D] text-amber-300 border-amber-400/50 shadow-2xs" : "bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)]"}`,
							children: [tajweedColorsEnabled ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3 h-3 shrink-0" }) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tajweedColorsEnabled ? "Tajweed: ON" : "Tajweed: OFF" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setShowTajweedLegend((v) => !v),
							className: `px-3 py-1.5 rounded-full text-[11px] font-extrabold border whitespace-nowrap transition ${showTajweedLegend ? "bg-amber-400 text-emerald-950 border-amber-500" : "bg-amber-50 dark:bg-amber-500/15 text-amber-900 dark:text-amber-200 border-amber-200 dark:border-amber-400/35"}`,
							children: showTajweedLegend ? "Hide Guide" : "Tajweed Guide"
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "text-[11px] font-semibold text-[var(--text-secondary)] inline-flex items-center gap-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3 h-3 text-amber-500 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isThisAyahReciting && liveSpokenWord ? `Live Word ${liveSpokenWord.index + 1}/${wordTokens.length}: ${liveSpokenWord.transliteration} — ${getLocalizedWordMeaning(liveSpokenWord, user.language)}` : "Tap any Arabic word for meaning & Tajweed rule" })]
				})]
			}), showTajweedLegend && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `rounded-2xl border p-3 text-left space-y-2 ${darkMode ? "bg-[#092318] border-amber-400/30 text-white" : "bg-white/95 border-amber-300 text-slate-900"}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[11px] font-extrabold uppercase tracking-wider text-amber-600 dark:text-amber-300",
					children: "Color-Coded Tajweed Guide"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-1 sm:grid-cols-2 gap-1.5",
					children: legendRules.map((ruleKey) => {
						const meta = TAJWEED_RULES_META[ruleKey];
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-2 rounded-xl p-2 bg-emerald-950/5 dark:bg-black/25",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "w-3.5 h-3.5 rounded-full shrink-0 mt-0.5 border border-black/15",
								style: { backgroundColor: meta.colorHex }
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-[11px] leading-snug",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-extrabold",
									children: meta.label
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: darkMode ? "text-emerald-100/80" : "text-slate-600",
									children: meta.description[user.language] || meta.description.en
								})]
							})]
						}, meta.id);
					})
				})]
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BottomSheet, {
				open: displaySheetOpen,
				onClose: () => setDisplaySheetOpen(false),
				title: "Script & Tajweed Guide",
				subtitle: "Switch Arabic Mushaf script, toggle Tajweed colors, and inspect pronunciation rules.",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-extrabold text-[var(--text-secondary)]",
								children: "Quran Script Style"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-2 gap-2",
								children: [{
									id: "uthmani",
									label: "Madani (Uthmani)",
									sub: "Standard Medina Mushaf"
								}, {
									id: "indopak",
									label: "IndoPak (15-Line)",
									sub: "South Asian Nastaliq style"
								}].map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									"aria-pressed": scriptStyle === opt.id,
									onClick: () => setScriptStyle(opt.id),
									className: `min-h-[52px] px-3 py-2 rounded-2xl border text-left transition ${scriptStyle === opt.id ? "bg-[#14532D] text-white border-[#D4AF37]" : "bg-[var(--bg-elevated)] text-[var(--text-primary)] border-[var(--border-subtle)]"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-extrabold",
										children: opt.label
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: `text-[11px] ${scriptStyle === opt.id ? "text-emerald-200" : "text-[var(--text-muted)]"}`,
										children: opt.sub
									})]
								}, opt.id))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2 pt-2 border-t border-[var(--divider)]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-extrabold text-[var(--text-primary)]",
								children: "Color-Coded Tajweed"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-[var(--text-muted)]",
								children: "Highlight Ghunnah, Qalqalah, Madd & Ikhfa rules"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setTajweedColorsEnabled((v) => !v),
								className: `min-h-[40px] px-3.5 rounded-xl text-xs font-extrabold border inline-flex items-center gap-1.5 transition ${tajweedColorsEnabled ? "bg-[#14532D] text-amber-300 border-[#14532D]" : "bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)]"}`,
								children: [tajweedColorsEnabled ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5" }) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tajweedColorsEnabled ? "ON" : "OFF" })]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2 pt-2 border-t border-[var(--divider)]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] font-extrabold uppercase tracking-wider text-amber-600 dark:text-amber-300",
								children: "Color-Coded Tajweed Guide"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 gap-1.5",
								children: legendRules.map((ruleKey) => {
									const meta = TAJWEED_RULES_META[ruleKey];
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-start gap-2 rounded-xl p-2.5 bg-[var(--bg-elevated)] border border-[var(--border-subtle)]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "w-3.5 h-3.5 rounded-full shrink-0 mt-0.5 border border-black/15",
											style: { backgroundColor: meta.colorHex }
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-[11px] leading-snug",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "font-extrabold text-[var(--text-primary)]",
												children: meta.label
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[var(--text-secondary)]",
												children: meta.description[user.language] || meta.description.en
											})]
										})]
									}, meta.id);
								})
							})]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				dir: "rtl",
				lang: "ar",
				className: `${scriptFontClass} ${fontScaleClass} font-bold tracking-normal text-center flex flex-wrap items-center justify-center ${compactHeader ? "gap-x-1.5 gap-y-1.5 px-0.5 py-1" : "gap-x-2 gap-y-2 px-1"}`,
				children: [wordTokens.map((token) => {
					const isSelected = selectedWordIdx === token.index;
					const isLiveWord = isThisAyahReciting && liveWordIdx === token.index;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"data-live-word": isLiveWord ? "true" : void 0,
						onClick: () => setSelectedWordIdx((prev) => prev === token.index ? null : token.index),
						className: `inline-block px-2 py-0.5 rounded-xl transition cursor-pointer select-none ${isLiveWord ? "ilmizo-word-live font-bold" : isSelected ? "ring-2 ring-[#D4AF37] bg-amber-400/25 scale-105 shadow-xs" : "hover:bg-amber-400/15"} ${darkMode ? "text-white" : "text-slate-900"}`,
						title: `${token.transliteration} — ${getLocalizedWordMeaning(token, user.language)} (${token.tajweedRule.shortLabel})`,
						children: tajweedColorsEnabled && token.segments?.length > 0 ? token.segments.map((seg, segIdx) => {
							const ruleMeta = TAJWEED_RULES_META[seg.ruleId];
							const segStyle = seg.ruleId !== "normal" ? { color: darkMode ? ruleMeta.darkColorHex : ruleMeta.colorHex } : void 0;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								style: segStyle,
								children: formatAyahTextForScript(seg.text, scriptStyle)
							}, segIdx);
						}) : formatAyahTextForScript(token.arabicWord, scriptStyle)
					}, `${ayah.numberInSurah}_${token.index}_${token.arabicWord}`);
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "inline-flex items-center justify-center w-7 h-7 rounded-full border border-[#D4AF37] bg-amber-50 dark:bg-amber-500/20 text-xs font-sans text-amber-950 dark:text-amber-200 tabular-nums mx-1 shadow-2xs align-middle",
					children: ayah.numberInSurah
				})]
			}),
			activeWord && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl border-2 border-[#D4AF37] p-3.5 text-left shadow-md space-y-2 transition-all bg-[var(--bg-surface)] text-[var(--text-primary)]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-1.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-400/20 text-amber-950 dark:text-amber-200 text-[11px] font-extrabold",
										children: [
											"Word ",
											activeWord.index + 1,
											" of ",
											wordTokens.length
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "px-2.5 py-0.5 rounded-full text-[11px] font-extrabold text-white",
										style: { backgroundColor: activeWord.tajweedRule.colorHex },
										children: ["Tajweed: ", activeWord.tajweedRule.shortLabel]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `px-2 py-0.5 rounded-full text-[11px] font-extrabold ${activeWord.isExactDictionaryMatch ? "bg-emerald-100 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-200" : "bg-[var(--bg-subtle)] text-[var(--text-secondary)]"}`,
										children: activeWord.isExactDictionaryMatch ? "✓ Exact WBW Dictionary" : "Offline WBW Pending"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm font-extrabold mt-1.5 text-[#14532D] dark:text-amber-300",
								children: [
									activeWord.transliteration,
									" —",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[var(--text-primary)]",
										children: getLocalizedWordMeaning(activeWord, user.language)
									})
								]
							}),
							user.language !== "hinglish" && activeWord.meanings.hinglish && activeWord.isExactDictionaryMatch && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[11px] text-[var(--text-secondary)]",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Hinglish:" }),
									" ",
									activeWord.meanings.hinglish
								]
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-center gap-2 shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-arabic text-3xl font-bold px-3 py-1 rounded-xl bg-amber-50 dark:bg-amber-950/40 text-emerald-950 dark:text-amber-200 border border-amber-200 dark:border-amber-500/35",
								children: activeWord.arabicWord
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl p-2.5 text-[11px] space-y-1 bg-[var(--bg-elevated)] text-[var(--text-secondary)]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
									style: { color: activeWord.tajweedRule.colorHex },
									children: [activeWord.tajweedRule.label, ":"]
								}),
								" ",
								activeWord.tajweedRule.description[user.language] || activeWord.tajweedRule.description.en
							] }),
							activeWord.segments?.some((s) => s.ruleNote) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[11px] text-amber-700 dark:text-amber-300 font-semibold",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Letter-Cluster Rules:" }),
									" ",
									activeWord.segments.filter((s) => s.ruleNote).map((s) => `${s.text} (${s.ruleNote})`).join(" · ")
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[11px] opacity-80",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Corpus / Grammar:" }),
									" ",
									activeWord.grammarHint
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2 pt-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-1.5",
							children: [activeWord.wordAudioUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									audioManager.playAudioUrl({
										id: `wbw_${surahNumber}_${ayah.numberInSurah}_${activeWord.index}`,
										url: activeWord.wordAudioUrl,
										fallbackText: activeWord.arabicWord,
										fallbackLang: "ar-SA",
										allowTtsFallback: true,
										rate: user.playbackRate || 1
									});
								},
								className: "px-3 py-1.5 rounded-xl bg-amber-400 text-emerald-950 text-[11px] font-extrabold inline-flex items-center gap-1.5 shadow-2xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Play Word Audio" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									if (onPlayAyahAudio) onPlayAyahAudio();
									else audioManager.playQariRecitationAyah({
										id: `word_ayah_${surahNumber}_${ayah.numberInSurah}`,
										surahNumber,
										ayahNumberInSurah: ayah.numberInSurah,
										globalAyahNumber: ayah.globalNumber,
										reciterName: user.reciterName,
										rate: user.playbackRate || 1
									});
								},
								className: "px-3 py-1.5 rounded-xl bg-[#14532D] text-white text-[11px] font-extrabold inline-flex items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-3.5 h-3.5 text-amber-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Listen to Qari Recite Ayah" })]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setSelectedWordIdx(null),
							className: "px-2.5 py-1 rounded-lg text-[11px] font-bold text-slate-500 hover:text-slate-800 dark:text-emerald-200",
							children: "Close Tooltip ✕"
						})]
					})
				]
			})
		]
	});
};
var NativeApkAndAzanNotificationStudio = ({ prayerTimes24h = {
	Fajr: "05:15",
	Dhuhr: "12:30",
	Asr: "15:45",
	Maghrib: "18:15",
	Isha: "19:45"
}, city = "Jamshedpur", hijriDate = "1448 AH", onTriggerToast }) => {
	const [prefs, setPrefs] = (0, import_react.useState)(() => loadAzanNotificationPrefs());
	const [widgetSize, setWidgetSize] = (0, import_react.useState)("medium");
	const [countdownBarOn, setCountdownBarOn] = (0, import_react.useState)(() => isPersistentPrayerCountdownEnabled());
	(0, import_react.useMemo)(() => getCapacitorRuntimeStatus(), []);
	const widgetCapability = (0, import_react.useMemo)(() => getPrayerWidgetPlatformCapability(), []);
	const nextPrayerPreview = (0, import_react.useMemo)(() => resolveNextPrayerForWidget(prayerTimes24h), [prayerTimes24h]);
	const handleUpdatePrefs = (next) => {
		setPrefs(next);
		saveAzanNotificationPrefs(next);
	};
	const handleTogglePrayerAlert = (prayer) => {
		const current = prefs.prayers[prayer];
		const next = {
			...prefs,
			prayers: {
				...prefs.prayers,
				[prayer]: {
					...current,
					enabled: !current.enabled
				}
			}
		};
		handleUpdatePrefs(next);
	};
	const handleChangeVoice = (voice) => {
		const next = {
			...prefs,
			defaultAdhanVoice: voice,
			prayers: {
				Fajr: {
					...prefs.prayers.Fajr,
					soundMode: voice === "makkah_haram" ? "madinah_fajr" : voice
				},
				Dhuhr: {
					...prefs.prayers.Dhuhr,
					soundMode: voice
				},
				Asr: {
					...prefs.prayers.Asr,
					soundMode: voice
				},
				Maghrib: {
					...prefs.prayers.Maghrib,
					soundMode: voice
				},
				Isha: {
					...prefs.prayers.Isha,
					soundMode: voice
				}
			}
		};
		handleUpdatePrefs(next);
		onTriggerToast(`Default Azan Voice set to ${voice}`);
	};
	const handleSaveAndScheduleAzan = async () => {
		const res = await scheduleDailyAzanNotifications({
			prayerTimes24h,
			prefs
		});
		await syncNativePrayerWidget({
			city,
			hijriDate,
			prayerTimes: prayerTimes24h,
			persistentCountdownEnabled: countdownBarOn
		});
		onTriggerToast(res.message);
	};
	const handlePinWidget = async () => {
		await syncNativePrayerWidget({
			city,
			hijriDate,
			prayerTimes: prayerTimes24h,
			persistentCountdownEnabled: countdownBarOn
		});
		onTriggerToast((await requestPinNativePrayerWidget(widgetSize)).message);
	};
	const handleTogglePersistentCountdown = async () => {
		const next = !countdownBarOn;
		setCountdownBarOn(next);
		await setPersistentPrayerCountdownEnabled(next);
		await syncNativePrayerWidget({
			city,
			hijriDate,
			prayerTimes: prayerTimes24h,
			persistentCountdownEnabled: next
		});
		onTriggerToast(next ? "Lock-screen & notification bar live Salah countdown enabled." : "Persistent Salah countdown notification turned off.");
	};
	const enabledAlertsCount = [
		"Fajr",
		"Dhuhr",
		"Asr",
		"Maghrib",
		"Isha"
	].filter((p) => prefs.prayers[p].enabled).length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-3xl bg-[var(--bg-surface)] p-4 border border-[var(--border-subtle)] shadow-2xs space-y-4 text-left",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2.5 min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-9 h-9 rounded-2xl bg-emerald-50 dark:bg-emerald-900/40 text-[#14532D] dark:text-amber-300 flex items-center justify-center shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "w-4 h-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-sm font-extrabold text-[var(--text-primary)] truncate",
							children: "Exact Adhan Alarms & Home-Screen Widget"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-[var(--text-secondary)]",
							children: "Doze-safe exact Salah alerts, live widget & lock-screen countdown"
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "text-xs font-extrabold text-[#14532D] dark:text-emerald-300 tabular-nums shrink-0",
					children: [enabledAlertsCount, "/5 On"]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-3 space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs font-bold text-[var(--text-secondary)]",
							children: "Adhan Sound"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectSheetField, {
							title: "Choose Adhan Sound",
							subtitle: "Used for daily exact background prayer alarms",
							ariaLabel: "Select Adhan Voice",
							variant: "compact",
							value: prefs.defaultAdhanVoice,
							onChange: (val) => handleChangeVoice(val),
							options: [
								{
									value: "makkah_haram",
									label: "Makkah Al-Haram Adhan",
									subtitle: "Authentic human recording"
								},
								{
									value: "alafasy_adhan",
									label: "Sheikh Mishary Alafasy",
									subtitle: "Authentic human recording"
								},
								{
									value: "madinah_fajr",
									label: "Madinah Fajr Style",
									subtitle: "Authentic human recording"
								},
								{
									value: "silent_visual",
									label: "Silent Visual Notification",
									subtitle: "No sound"
								}
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-5 gap-1.5",
						children: [
							"Fajr",
							"Dhuhr",
							"Asr",
							"Maghrib",
							"Isha"
						].map((pName) => {
							const pCfg = prefs.prayers[pName];
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								"aria-pressed": pCfg.enabled,
								onClick: () => handleTogglePrayerAlert(pName),
								className: `min-h-[60px] rounded-xl py-2 px-1 text-center border transition flex flex-col items-center justify-center gap-0.5 ${pCfg.enabled ? "bg-[#14532D] text-white border-[#14532D] dark:border-emerald-400 shadow-2xs" : "bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-subtle)]"}`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[11px] font-extrabold",
										children: pName
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[11px] opacity-85 tabular-nums",
										children: prayerTimes24h[pName] || "--:--"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `text-[11px] font-bold ${pCfg.enabled ? "text-amber-300" : "text-[var(--text-muted)]"}`,
										children: pCfg.enabled ? "On" : "Off"
									})
								]
							}, pName);
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2 pt-0.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => playHumanAdhanPreview(prefs.defaultAdhanVoice, (msg) => onTriggerToast(msg)),
							className: "flex-1 min-h-[44px] py-2 px-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-emerald-950 text-xs font-extrabold flex items-center justify-center gap-1.5 shadow-2xs transition",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Preview Adhan" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: handleSaveAndScheduleAzan,
							className: "flex-1 min-h-[44px] py-2 px-3 rounded-xl bg-[#14532D] hover:bg-emerald-800 text-white text-xs font-extrabold shadow-2xs transition",
							children: "Schedule Exact Alarms"
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-3.5 space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-extrabold text-[var(--text-primary)]",
							children: "Home-Screen Salah Widget"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-[11px] text-[var(--text-secondary)]",
							children: [
								"Live preview synced with ",
								city,
								" · ",
								hijriDate
							]
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "inline-flex items-center rounded-xl bg-[var(--bg-surface)] p-0.5 border border-[var(--border-subtle)]",
							children: [{
								id: "small",
								label: "2×1 Compact"
							}, {
								id: "medium",
								label: "4×2 Full"
							}].map((sz) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-pressed": widgetSize === sz.id,
								onClick: () => setWidgetSize(sz.id),
								className: `min-h-[34px] px-2.5 rounded-lg text-[11px] font-extrabold whitespace-nowrap transition ${widgetSize === sz.id ? "bg-[#14532D] text-amber-300" : "text-[var(--text-secondary)]"}`,
								children: sz.label
							}, sz.id))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						"aria-label": "Android Home-Screen Salah Widget Preview",
						className: "rounded-2xl bg-gradient-to-br from-[#0F3826] via-[#14532D] to-[#0B2A1C] text-white p-3.5 border border-amber-400/35 shadow-sm space-y-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] font-semibold text-emerald-200/85 truncate",
									children: ["Ilmizo · ", city]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-sm font-extrabold text-white",
									children: ["Next: ", nextPrayerPreview.name]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-right shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-lg font-extrabold text-amber-300 tabular-nums leading-tight",
									children: nextPrayerPreview.time
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-emerald-200/80",
									children: hijriDate
								})]
							})]
						}), widgetSize === "medium" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-5 gap-1 pt-2 border-t border-white/10 text-center",
							children: [
								"Fajr",
								"Dhuhr",
								"Asr",
								"Maghrib",
								"Isha"
							].map((p) => {
								const isNext = nextPrayerPreview.name === p;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: `rounded-lg py-1 px-0.5 ${isNext ? "bg-amber-400/20 text-amber-200" : "text-emerald-100/80"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] font-bold",
										children: p
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] font-extrabold tabular-nums",
										children: (prayerTimes24h[p] || "--:--").replace(/\s*(AM|PM)/i, "")
									})]
								}, p);
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: handlePinWidget,
							className: "flex-1 min-h-[44px] px-3 py-2 rounded-xl bg-[#14532D] hover:bg-emerald-800 text-white text-xs font-extrabold transition",
							children: "Add Widget to Home Screen"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							role: "switch",
							"aria-checked": countdownBarOn,
							onClick: handleTogglePersistentCountdown,
							className: `min-h-[44px] px-3 py-2 rounded-xl border text-xs font-extrabold transition whitespace-nowrap ${countdownBarOn ? "bg-amber-400 text-emerald-950 border-amber-500" : "bg-[var(--bg-surface)] text-[var(--text-primary)] border-[var(--border-subtle)]"}`,
							children: countdownBarOn ? "Countdown Bar: On" : "Countdown Bar: Off"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] text-[var(--text-muted)] leading-snug",
						children: widgetCapability.honestStatusNote
					})
				]
			})
		]
	});
};
// src/services/storyVoiceRecorder.ts
var DB_NAME = "ilmizo_story_voices_db";
var DB_VERSION = 1;
var STORE_NAME = "recordings";
function openVoiceDb() {
	return new Promise((resolve, reject) => {
		if (typeof indexedDB === "undefined") {
			reject(/* @__PURE__ */ new Error("IndexedDB unavailable"));
			return;
		}
		const req = indexedDB.open(DB_NAME, DB_VERSION);
		req.onupgradeneeded = () => {
			const db = req.result;
			if (!db.objectStoreNames.contains(STORE_NAME)) db.createObjectStore(STORE_NAME, { keyPath: "key" });
		};
		req.onsuccess = () => resolve(req.result);
		req.onerror = () => reject(req.error || /* @__PURE__ */ new Error("Failed to open voice database"));
	});
}
function buildStoryVoiceKey(storyId, pageIndex) {
	return `${storyId}:${pageIndex}`;
}
async function saveStoryVoiceRecording(record) {
	try {
		const db = await openVoiceDb();
		await new Promise((resolve, reject) => {
			const tx = db.transaction(STORE_NAME, "readwrite");
			tx.objectStore(STORE_NAME).put(record);
			tx.oncomplete = () => resolve();
			tx.onerror = () => reject(tx.error);
		});
		db.close();
		return { ok: true };
	} catch (err) {
		return {
			ok: false,
			error: err instanceof Error ? err.message : "Unable to save family voice recording."
		};
	}
}
async function getStoryVoiceRecording(storyId, pageIndex) {
	try {
		const db = await openVoiceDb();
		const key = buildStoryVoiceKey(storyId, pageIndex);
		const result = await new Promise((resolve, reject) => {
			const req = db.transaction(STORE_NAME, "readonly").objectStore(STORE_NAME).get(key);
			req.onsuccess = () => resolve(req.result || null);
			req.onerror = () => reject(req.error);
		});
		db.close();
		return result;
	} catch {
		return null;
	}
}
async function deleteStoryVoiceRecording(storyId, pageIndex) {
	try {
		const db = await openVoiceDb();
		const key = buildStoryVoiceKey(storyId, pageIndex);
		await new Promise((resolve, reject) => {
			const tx = db.transaction(STORE_NAME, "readwrite");
			tx.objectStore(STORE_NAME).delete(key);
			tx.oncomplete = () => resolve();
			tx.onerror = () => reject(tx.error);
		});
		db.close();
		return true;
	} catch {
		return false;
	}
}
function isVoiceRecorderSupported() {
	return typeof window !== "undefined" && typeof navigator !== "undefined" && Boolean(navigator.mediaDevices?.getUserMedia) && typeof MediaRecorder !== "undefined";
}
function pickSupportedAudioMimeType() {
	if (typeof MediaRecorder === "undefined") return "audio/webm";
	for (const type of [
		"audio/webm;codecs=opus",
		"audio/webm",
		"audio/mp4",
		"audio/ogg;codecs=opus"
	]) if (typeof MediaRecorder.isTypeSupported === "function" && MediaRecorder.isTypeSupported(type)) return type;
	return "";
}
// src/components/shared/AsmaCollectorCard.tsx
var AsmaCollectorCard = ({ card, variant, artStyle, localizedMeaning, isLearned, learnedCount, isTodaySpotlight = false, onPrev, onNext, onRandom, onJumpToToday, onPlayAudio, onMarkLearned, onToast }) => {
	const [isFlipped, setIsFlipped] = (0, import_react.useState)(false);
	const [imgFailed, setImgFailed] = (0, import_react.useState)(false);
	const [savingPng, setSavingPng] = (0, import_react.useState)(false);
	const swipeStartRef = (0, import_react.useRef)(null);
	const artworkSrc = artStyle === "kids" ? card.collector.kidsArt : card.collector.adultArt;
	const paddedNumber = String(card.number).padStart(2, "0");
	(0, import_react.useEffect)(() => {
		setIsFlipped(false);
		setImgFailed(false);
	}, [card.number, artStyle]);
	const handleToggleFlip = () => {
		triggerSelectionHaptic();
		setIsFlipped((prev) => !prev);
	};
	const handleCopyDua = async (e) => {
		e.stopPropagation();
		const text = `${card.transliteration} (${card.arabic}) — ${card.meaning}\nDua: ${card.collector.personalDua}\nReference: ${card.collector.quranRef}`;
		try {
			if (navigator.clipboard?.writeText) {
				await navigator.clipboard.writeText(text);
				triggerLightHaptic();
				onToast?.(`Copied ${card.transliteration} Dua`);
			}
		} catch {
			onToast?.("Unable to copy right now");
		}
	};
	const handleDownloadCardPng = async () => {
		if (savingPng) return;
		setSavingPng(true);
		try {
			const canvas = document.createElement("canvas");
			const W = 900;
			const H = 1260;
			canvas.width = W;
			canvas.height = H;
			const ctx = canvas.getContext("2d");
			if (!ctx) throw new Error("Canvas unavailable");
			ctx.fillStyle = "#FFFFFF";
			ctx.fillRect(0, 0, W, H);
			ctx.strokeStyle = "#14532D";
			ctx.lineWidth = 18;
			ctx.strokeRect(24, 24, 852, 1212);
			ctx.fillStyle = "#FAF6EC";
			ctx.fillRect(42, 42, 816, 1176);
			ctx.strokeStyle = "#C99B32";
			ctx.lineWidth = 4;
			ctx.strokeRect(54, 54, 792, 1152);
			ctx.beginPath();
			ctx.arc(W / 2, 112, 28, 0, Math.PI * 2);
			ctx.fillStyle = "#14532D";
			ctx.fill();
			ctx.fillStyle = "#FDE68A";
			ctx.font = "bold 24px sans-serif";
			ctx.textAlign = "center";
			ctx.textBaseline = "middle";
			ctx.fillText(paddedNumber, W / 2, 113);
			ctx.fillStyle = "#14532D";
			ctx.font = "bold 72px serif";
			ctx.fillText(card.arabic, W / 2, 204);
			ctx.fillStyle = "#14532D";
			ctx.font = "800 32px sans-serif";
			ctx.fillText(card.transliteration.toUpperCase(), W / 2, 274);
			ctx.fillStyle = "#B47B19";
			ctx.font = "bold 21px sans-serif";
			ctx.fillText(`✦  ${card.meaning.toUpperCase()}  ✦`, W / 2, 314);
			const img = new Image();
			img.crossOrigin = "anonymous";
			await new Promise((resolve, reject) => {
				img.onload = () => resolve();
				img.onerror = () => reject(/* @__PURE__ */ new Error("Image load failed"));
				img.src = artworkSrc;
			});
			const imgX = 78;
			const imgY = 348;
			const imgW = 744;
			const imgH = 540;
			ctx.save();
			ctx.beginPath();
			ctx.roundRect(imgX, imgY, imgW, imgH, 24);
			ctx.clip();
			const scale = Math.max(imgW / img.width, imgH / img.height);
			const drawW = img.width * scale;
			const drawH = img.height * scale;
			ctx.drawImage(img, imgX + (imgW - drawW) / 2, imgY + (imgH - drawH) / 2, drawW, drawH);
			ctx.restore();
			ctx.strokeStyle = "#14532D";
			ctx.lineWidth = 3;
			ctx.setLineDash([10, 7]);
			ctx.beginPath();
			ctx.roundRect(imgX, imgY, imgW, imgH, 24);
			ctx.stroke();
			ctx.setLineDash([]);
			const drawWrappedText = (text, x, y, maxW, lineHeight) => {
				const words = text.split(/\s+/);
				let line = "";
				let curY = y;
				for (const w of words) {
					const test = line ? `${line} ${w}` : w;
					if (ctx.measureText(test).width > maxW && line) {
						ctx.fillText(line, x, curY);
						line = w;
						curY += lineHeight;
					} else line = test;
				}
				if (line) ctx.fillText(line, x, curY);
			};
			const boxY = 918;
			const boxH = 200;
			const boxW = 363;
			ctx.fillStyle = "#FFFDF8";
			ctx.strokeStyle = "#D4AF37";
			ctx.lineWidth = 2.5;
			ctx.setLineDash([7, 6]);
			ctx.beginPath();
			ctx.roundRect(imgX, boxY, boxW, boxH, 18);
			ctx.fill();
			ctx.stroke();
			ctx.beginPath();
			ctx.roundRect(459, boxY, boxW, boxH, 18);
			ctx.fill();
			ctx.stroke();
			ctx.setLineDash([]);
			ctx.textAlign = "left";
			ctx.fillStyle = "#14532D";
			ctx.font = "800 18px sans-serif";
			ctx.fillText("LET'S THINK!", 98, 952);
			ctx.fillText("EXAMPLE", 479, 952);
			ctx.fillStyle = "#1F2937";
			ctx.font = "600 20px sans-serif";
			drawWrappedText(card.collector.letsThink, 98, 986, 323, 28);
			drawWrappedText(card.collector.example, 479, 986, 323, 28);
			ctx.fillStyle = "#14532D";
			ctx.fillRect(58, 1142, 784, 56);
			ctx.fillStyle = "#FDE68A";
			ctx.textAlign = "center";
			ctx.font = "bold 19px sans-serif";
			ctx.fillText("✦  1 NAME A DAY, A HEART FOR ALLAH EVERY DAY!  ✦", W / 2, 1171);
			const url = canvas.toDataURL("image/png");
			const link = document.createElement("a");
			link.download = `ilmizo-asma-${paddedNumber}-${card.transliteration.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.png`;
			link.href = url;
			link.click();
			triggerSuccessHaptic();
			onToast?.(`Saved ${card.transliteration} collector card!`);
		} catch {
			onToast?.("Could not export card image on this browser");
		} finally {
			setSavingPng(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3.5 max-w-xl mx-auto",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-2 px-1 text-xs",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "font-bold text-[var(--text-secondary)] tabular-nums",
					children: [
						"Name ",
						card.number,
						" of 99 ·",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-[#14532D] dark:text-amber-300",
							children: [
								learnedCount,
								" / 99 ",
								variant === "kids" ? "Learned" : "Studied"
							]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [!isTodaySpotlight && onJumpToToday && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => {
							triggerSelectionHaptic();
							onJumpToToday();
						},
						className: "text-xs font-extrabold text-[#14532D] dark:text-amber-300 hover:underline min-h-[32px] px-1",
						children: "Today’s Name"
					}), isTodaySpotlight && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs font-extrabold text-amber-700 dark:text-amber-300",
						children: "✦ Today’s Name"
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "relative w-full select-none",
				style: { perspective: "1400px" },
				onTouchStart: (e) => {
					const touch = e.touches[0];
					if (touch) swipeStartRef.current = {
						x: touch.clientX,
						y: touch.clientY
					};
				},
				onTouchEnd: (e) => {
					const start = swipeStartRef.current;
					swipeStartRef.current = null;
					const touch = e.changedTouches[0];
					if (!start || !touch) return;
					const dx = touch.clientX - start.x;
					const dy = touch.clientY - start.y;
					if (Math.abs(dx) >= 56 && Math.abs(dx) > Math.abs(dy) * 1.5) {
						triggerLightHaptic();
						if (dx < 0) onNext();
						else onPrev();
					}
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative w-full transition-transform duration-500 motion-reduce:duration-150",
					style: {
						transformStyle: "preserve-3d",
						transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)"
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						onClick: handleToggleFlip,
						role: "button",
						tabIndex: 0,
						"aria-label": `${card.transliteration} flashcard front. Tap to flip for Quranic verse and Dua.`,
						onKeyDown: (e) => {
							if (e.key === "Enter" || e.key === " ") {
								e.preventDefault();
								handleToggleFlip();
							}
						},
						className: "w-full rounded-[28px] bg-white dark:bg-[#071D13] p-2 shadow-[0_14px_34px_rgba(12,45,28,0.14)] dark:shadow-[0_14px_34px_rgba(0,0,0,0.45)] cursor-pointer",
						style: {
							backfaceVisibility: "hidden",
							WebkitBackfaceVisibility: "hidden"
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "rounded-[22px] border-[3px] border-[#14532D] dark:border-[#D4AF37]/65 bg-[#FAF6EC] dark:bg-[#0C291C] p-1.5",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-[17px] border border-[#D4AF37]/80 dark:border-amber-400/35 overflow-hidden flex flex-col",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "px-3.5 pt-4 pb-3 space-y-3 text-center",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-col items-center",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "w-8 h-8 rounded-full bg-[#14532D] dark:bg-[#D4AF37] text-[#FDE68A] dark:text-[#0B261A] flex items-center justify-center text-xs font-extrabold tabular-nums shadow-2xs mb-1.5",
													children: paddedNumber
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													dir: "rtl",
													className: "font-arabic text-4xl sm:text-5xl font-bold text-[#14532D] dark:text-[#FDE68A] leading-[1.4] tracking-normal",
													children: card.arabic
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
													className: "text-lg sm:text-xl font-extrabold uppercase tracking-wide text-[#14532D] dark:text-white mt-0.5",
													children: card.transliteration
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.09em] text-[#B47B19] dark:text-amber-300 mt-0.5",
													children: [
														"✦ ",
														card.meaning,
														" ✦"
													]
												}),
												localizedMeaning && localizedMeaning.toLowerCase() !== card.meaning.toLowerCase() && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs font-medium text-[#3F5D4E] dark:text-emerald-200/85 mt-0.5",
													children: localizedMeaning
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative aspect-[4/3] w-full rounded-2xl border border-dashed border-[#14532D]/50 dark:border-amber-400/40 overflow-hidden bg-gradient-to-br from-[#0F3D26] via-[#174F33] to-[#1E6340] shadow-xs",
											children: [
												!imgFailed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
													src: artworkSrc,
													alt: `${card.transliteration} — ${card.collector.sceneCaption}`,
													loading: "eager",
													decoding: "async",
													referrerPolicy: "no-referrer",
													onError: () => setImgFailed(true),
													className: "w-full h-full object-cover"
												}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "w-full h-full flex flex-col items-center justify-center p-4 text-center text-amber-100 space-y-1.5",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-8 h-8 text-amber-300" }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-sm font-extrabold",
															children: card.transliteration
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-xs opacity-85",
															children: card.collector.sceneCaption
														})
													]
												}),
												isLearned && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "absolute top-2.5 right-2.5 h-8 px-2.5 rounded-full bg-[#14532D]/90 border border-[#FDE68A]/70 text-[#FDE68A] inline-flex items-center gap-1 text-[11px] font-extrabold backdrop-blur-xs",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: variant === "kids" ? "Learned" : "Studied" })]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: (e) => {
														e.stopPropagation();
														triggerLightHaptic();
														onPlayAudio(card);
													},
													"aria-label": `Listen to pronunciation of ${card.transliteration}`,
													className: "absolute bottom-2.5 right-2.5 min-w-[44px] min-h-[44px] w-11 h-11 rounded-full bg-[#14532D]/90 hover:bg-[#14532D] border border-[#FDE68A]/75 text-[#FDE68A] flex items-center justify-center shadow-md backdrop-blur-xs active:scale-95 transition",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-5 h-5" })
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-2 gap-2 text-left",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "rounded-xl border border-dashed border-[#D4AF37]/85 dark:border-amber-400/35 bg-[#FFFDF8] dark:bg-[#081F15]/85 p-2.5 sm:p-3 space-y-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-[11px] font-extrabold uppercase tracking-wide text-[#14532D] dark:text-amber-300 flex items-center gap-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lightbulb, { className: "w-3.5 h-3.5 text-amber-500 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Let’s Think!" })]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs font-semibold text-[#1C2C24] dark:text-emerald-50/95 leading-snug",
													children: card.collector.letsThink
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "rounded-xl border border-dashed border-[#D4AF37]/85 dark:border-amber-400/35 bg-[#FFFDF8] dark:bg-[#081F15]/85 p-2.5 sm:p-3 space-y-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-[11px] font-extrabold uppercase tracking-wide text-[#14532D] dark:text-amber-300 flex items-center gap-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "w-3.5 h-3.5 text-amber-500 fill-amber-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Example" })]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs font-semibold text-[#1C2C24] dark:text-emerald-50/95 leading-snug",
													children: card.collector.example
												})]
											})]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative pt-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										"aria-hidden": "true",
										className: "absolute top-0 left-1/2 -translate-x-1/2 w-7 h-7 rounded-full bg-[#14532D] border-2 border-[#D4AF37] text-[#FDE68A] flex items-center justify-center text-[11px] font-extrabold shadow-xs z-10",
										children: "✦"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "bg-[#14532D] dark:bg-[#071E14] border-t border-dashed border-[#D4AF37]/75 px-3 py-2.5 text-center",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] font-extrabold tracking-[0.06em] uppercase text-[#FDE68A]",
											children: "✦ 1 Name a Day, a Heart for Allah Every Day! ✦"
										})
									})]
								})]
							})
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						onClick: handleToggleFlip,
						role: "button",
						tabIndex: 0,
						"aria-label": `${card.transliteration} flashcard back with Quranic verse and Dua. Tap to flip back.`,
						onKeyDown: (e) => {
							if (e.key === "Enter" || e.key === " ") {
								e.preventDefault();
								handleToggleFlip();
							}
						},
						className: "absolute inset-0 w-full rounded-[28px] bg-white dark:bg-[#071D13] p-2 shadow-[0_14px_34px_rgba(12,45,28,0.14)] dark:shadow-[0_14px_34px_rgba(0,0,0,0.45)] cursor-pointer",
						style: {
							backfaceVisibility: "hidden",
							WebkitBackfaceVisibility: "hidden",
							transform: "rotateY(180deg)"
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-full rounded-[22px] border-[3px] border-[#14532D] dark:border-[#D4AF37]/65 bg-[#FAF6EC] dark:bg-[#0C291C] p-1.5",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "h-full rounded-[17px] border border-[#D4AF37]/80 dark:border-amber-400/35 overflow-hidden flex flex-col justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "px-4 pt-4 pb-3 space-y-3 overflow-y-auto",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-2 pb-2.5 border-b border-[#D4AF37]/35",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2.5 min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "w-8 h-8 rounded-full bg-[#14532D] dark:bg-[#D4AF37] text-[#FDE68A] dark:text-[#0B261A] flex items-center justify-center text-xs font-extrabold tabular-nums shrink-0",
													children: paddedNumber
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "min-w-0",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-sm font-extrabold text-[#14532D] dark:text-white truncate",
														children: [
															card.transliteration,
															" ·",
															" ",
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "font-arabic text-base",
																children: card.arabic
															})
														]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-[11px] font-bold text-[#B47B19] dark:text-amber-300 truncate",
														children: card.meaning
													})]
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "inline-flex items-center gap-1 text-[11px] font-extrabold text-[#14532D] dark:text-emerald-200 shrink-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCw, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Front" })]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded-2xl border border-[#D4AF37]/50 dark:border-amber-400/25 bg-[#FFFDF8] dark:bg-[#081F15]/90 p-3.5 space-y-1.5 text-left",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-[11px] font-extrabold uppercase tracking-wider text-[#14532D] dark:text-amber-300 flex items-center gap-1.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Quran & Hadith Link · ", card.collector.quranRef] })]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs sm:text-sm font-medium text-[#1C2C24] dark:text-emerald-50 leading-relaxed",
												children: card.collector.quranSummary
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded-2xl border border-emerald-900/15 dark:border-emerald-700/40 bg-emerald-50/75 dark:bg-emerald-950/55 p-3.5 space-y-2 text-left",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-[11px] font-extrabold uppercase tracking-wider text-[#14532D] dark:text-amber-300 flex items-center gap-1.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "w-3.5 h-3.5 text-emerald-700 dark:text-amber-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Call Upon Allah" })]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: handleCopyDua,
													className: "min-h-[32px] px-2.5 rounded-lg bg-white/80 dark:bg-white/10 border border-emerald-900/15 dark:border-white/15 text-[11px] font-bold text-[#14532D] dark:text-amber-200 inline-flex items-center gap-1 active:scale-95 transition",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Copy Dua" })]
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-xs sm:text-sm font-bold italic text-[#123B24] dark:text-emerald-50 leading-relaxed",
												children: [
													"“",
													card.collector.personalDua,
													"”"
												]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded-2xl border border-dashed border-[#D4AF37]/75 dark:border-amber-400/35 bg-[#FFFDF8] dark:bg-[#081F15]/80 p-3.5 space-y-1 text-left",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] font-extrabold uppercase tracking-wider text-[#B47B19] dark:text-amber-300",
												children: variant === "kids" ? "Today’s Heart Mission" : "Deeper Tadabbur Reflection"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs sm:text-sm font-medium text-[#1C2C24] dark:text-emerald-50/90 leading-relaxed",
												children: variant === "kids" ? card.collector.kidsAction : card.reflection
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: (e) => {
												e.stopPropagation();
												triggerSuccessHaptic();
												onPlayAudio(card);
												onMarkLearned(card);
											},
											className: "w-full min-h-[48px] rounded-2xl bg-[#14532D] hover:bg-emerald-800 text-[#FDE68A] font-extrabold text-sm flex items-center justify-center gap-2 shadow-md active:scale-[0.98] transition",
											children: variant === "kids" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "w-4 h-4 fill-amber-300 text-amber-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isLearned ? "Learned! Listen Again" : "Listen & Earn +2 Stars" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isLearned ? "Studied · Listen Again" : "Listen & Mark Studied" })] })
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "bg-[#14532D] dark:bg-[#071E14] border-t border-dashed border-[#D4AF37]/75 px-3 py-2 text-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[11px] font-extrabold tracking-[0.06em] uppercase text-[#FDE68A]",
										children: [
											"✦ ",
											card.verification.reference,
											" · Authentic Registry ✦"
										]
									})
								})]
							})
						})
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-2 px-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: handleToggleFlip,
					className: "min-h-[40px] px-3 rounded-xl text-xs font-extrabold text-[#14532D] dark:text-amber-300 hover:bg-emerald-950/5 dark:hover:bg-white/5 inline-flex items-center gap-1.5 transition",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCw, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isFlipped ? "Flip to 3D Scene Front" : "Tap Card to Flip · Verse & Dua" })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => void handleDownloadCardPng(),
					disabled: savingPng,
					className: "min-h-[40px] px-3 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs font-bold text-[var(--text-primary)] hover:border-[#14532D]/40 inline-flex items-center gap-1.5 active:scale-95 transition disabled:opacity-60",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-3.5 h-3.5 text-[#14532D] dark:text-amber-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: savingPng ? "Saving…" : "Save Card" })]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-center gap-3 pt-0.5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => {
							triggerSelectionHaptic();
							onRandom();
						},
						className: "min-w-[44px] min-h-[44px] w-11 h-11 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] flex items-center justify-center active:scale-95 transition",
						title: "Random Name",
						"aria-label": "Jump to random Name of Allah",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shuffle, { className: "w-4 h-4" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => {
							triggerLightHaptic();
							onPrev();
						},
						className: "min-w-[48px] min-h-[48px] w-12 h-12 rounded-full bg-[#14532D] text-white flex items-center justify-center shadow-sm active:scale-95 transition",
						title: "Previous Name",
						"aria-label": "Previous Name",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "w-5 h-5" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => {
							triggerSuccessHaptic();
							onPlayAudio(card);
							onMarkLearned(card);
						},
						className: "min-h-[52px] px-5 rounded-full bg-gradient-to-b from-[#176136] to-[#14532D] text-[#FDE68A] border border-[#D4AF37]/60 flex items-center justify-center gap-2 text-xs font-extrabold shadow-md active:scale-95 transition",
						title: "Listen & Mark Learned",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: variant === "kids" && !isLearned ? "Listen (+2 ★)" : "Listen & Mark" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => {
							triggerLightHaptic();
							onNext();
						},
						className: "min-w-[48px] min-h-[48px] w-12 h-12 rounded-full bg-[#14532D] text-white flex items-center justify-center shadow-sm active:scale-95 transition",
						title: "Next Name",
						"aria-label": "Next Name",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-5 h-5" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: handleToggleFlip,
						className: "min-w-[44px] min-h-[44px] w-11 h-11 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[#14532D] dark:text-amber-300 flex items-center justify-center active:scale-95 transition",
						title: "Flip Card",
						"aria-label": "Flip flashcard",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCw, { className: "w-4 h-4" })
					})
				]
			})
		]
	});
};
// src/data/asmaUlHusna3DDeck.ts
var KIDS_ART = {
	mercyDua: "/assets/asma3d/asma_kids_mercy_dua.webp",
	charityCare: "/assets/asma3d/asma_kids_charity_care.webp",
	wonderCreation: "/assets/asma3d/asma_kids_wonder_creation.webp",
	duaGirl: "/assets/illustrations/kids_dua_ayla.webp",
	salahBoy: "/assets/illustrations/kids_salah_ayaan.webp",
	goodDeed: "/assets/illustrations/kids_good_deed.webp",
	questBoy: "/assets/illustrations/kids_quest_ayaan.webp",
	heroDuo: "/assets/illustrations/kids_hero_duo.webp",
	garden: "/assets/illustrations/story_garden_nature.webp",
	charity: "/assets/illustrations/story_sahaba_charity.webp",
	mosque: "/assets/illustrations/story_mosque_courtyard.webp",
	nightLantern: "/assets/illustrations/story_night_lantern.webp",
	oceanMercy: "/assets/illustrations/story_ocean_mercy.webp",
	oliveGrove: "/assets/illustrations/story_olive_grove.webp",
	desertOasis: "/assets/illustrations/story_desert_oasis.webp",
	arkHorizon: "/assets/illustrations/story_ark_horizon.webp",
	animals: "/assets/illustrations/story_animals.webp",
	helper: "/assets/illustrations/story_helper.webp",
	honest: "/assets/illustrations/story_honest.webp",
	ibrahim: "/assets/illustrations/story_ibrahim.webp",
	zamzam: "/assets/illustrations/story_ismail_zamzam.webp",
	makkahAmanah: "/assets/illustrations/story_makkah_amanah.webp",
	umarLantern: "/assets/illustrations/story_umar_lantern.webp",
	uthmanWell: "/assets/illustrations/story_uthman_well.webp",
	eidLanterns: "/assets/illustrations/story_eid_lanterns.webp",
	familyHome: "/assets/illustrations/story_family_home.webp",
	madrasahScroll: "/assets/illustrations/story_madrasah_scroll.webp",
	orchard: "/assets/illustrations/arabic_env_fruits_orchard.webp",
	natureMasjid: "/assets/illustrations/arabic_env_nature_masjid.webp",
	animalsPark: "/assets/illustrations/arabic_env_animals_park.webp"
};
var ADULT_ART = {
	mercySanctuary: "/assets/asma3d/asma_adult_mercy_sanctuary.webp",
	cosmosLight: "/assets/asma3d/asma_adult_cosmos_light.webp",
	sovereignJustice: "/assets/asma3d/asma_adult_sovereign_justice.webp",
	scenicGarden: "/assets/illustrations/adult_99names_scenic.webp",
	mosqueBanner: "/assets/illustrations/adult_mosque_banner.webp",
	calendarMosque: "/assets/illustrations/adult_calendar_mosque.webp",
	homeHero: "/assets/illustrations/adult_home_hero.webp",
	qiblaCompass: "/assets/illustrations/adult_qibla_compass.webp",
	oceanMercy: "/assets/illustrations/story_ocean_mercy.webp",
	oliveGrove: "/assets/illustrations/story_olive_grove.webp",
	desertOasis: "/assets/illustrations/story_desert_oasis.webp",
	arkHorizon: "/assets/illustrations/story_ark_horizon.webp",
	nightLantern: "/assets/illustrations/story_night_lantern.webp",
	mosqueCourtyard: "/assets/illustrations/story_mosque_courtyard.webp",
	gardenNature: "/assets/illustrations/story_garden_nature.webp",
	zamzam: "/assets/illustrations/story_ismail_zamzam.webp",
	uthmanWell: "/assets/illustrations/story_uthman_well.webp",
	eidLanterns: "/assets/illustrations/story_eid_lanterns.webp",
	madrasahScroll: "/assets/illustrations/story_madrasah_scroll.webp",
	makkahAmanah: "/assets/illustrations/story_makkah_amanah.webp",
	natureMasjid: "/assets/illustrations/arabic_env_nature_masjid.webp"
};
var COLLECTOR_CATALOG_RAW = [
	[
		1,
		KIDS_ART.mercyDua,
		ADULT_ART.mercySanctuary,
		"Sunlit garden brook and grateful hands raised in Dua",
		"How does Allah show His mercy to every creature each day?",
		"He gives us food, fresh water, air to breathe, and forgives our mistakes.",
		"Surah Al-Fatiha 1:1",
		"Every chapter begins by remembering Allah as Ar-Rahman, Whose mercy embraces all creation.",
		"Ya Rahman, fill our hearts, our home, and the whole world with Your boundless mercy.",
		"Say Bismillah with a grateful smile before starting something good today."
	],
	[
		2,
		KIDS_ART.duaGirl,
		ADULT_ART.scenicGarden,
		"Quiet prayer of love and special mercy",
		"What makes Ar-Rahim’s mercy so special for believers?",
		"It is His lasting guidance, care, and eternal reward reserved for hearts of faith.",
		"Surah Al-Ahzab 33:43",
		"Allah is ever-merciful to the believers, bringing them out of darkness into light.",
		"Ya Rahim, shower Your special mercy upon my parents, family, and all believers.",
		"Make a gentle Dua for your parents and someone who needs comfort today."
	],
	[
		3,
		KIDS_ART.mosque,
		ADULT_ART.sovereignJustice,
		"Majestic emerald domes reflecting supreme sovereignty",
		"How does knowing Allah is the True King help us feel brave?",
		"Knowing Al-Malik rules everything reminds us no problem is ever bigger than Him.",
		"Surah Al-Hashr 59:23",
		"He is Allah, besides Whom there is no deity—the Eternal Sovereign King.",
		"Ya Malik, rule over my heart so I obey You with love and humility.",
		"Remember Allah is the King of everything before you make any big choice."
	],
	[
		4,
		KIDS_ART.natureMasjid,
		ADULT_ART.mercySanctuary,
		"Pure luminous water and spotless sanctuary light",
		"Why do we keep our bodies, clothes, and words clean for Allah?",
		"Al-Quddus is pure from every flaw and loves purity in our hearts and actions.",
		"Surah Al-Jumuah 62:1",
		"Everything in the heavens and earth glorifies Allah, the Sovereign, the Pure.",
		"Ya Quddus, purify my heart from envy and fill my tongue with truthful words.",
		"Keep your room tidy and speak only clean, gentle words today."
	],
	[
		5,
		KIDS_ART.heroDuo,
		ADULT_ART.mercySanctuary,
		"Warm greeting of peace in a sunlit courtyard",
		"Where can we find true peace when our hearts feel worried?",
		"By remembering As-Salam and spreading kindness and Salam to everyone we meet.",
		"Surah Al-Hashr 59:23",
		"He is As-Salam, the Flawless Source of Peace and well-being.",
		"Ya Salam, grant deep serenity to my heart and peace to our family home.",
		"Be the first to greet someone cheerfully with \"Assalamu Alaikum\" today."
	],
	[
		6,
		KIDS_ART.familyHome,
		ADULT_ART.homeHero,
		"Safe, warm sanctuary protected by faith",
		"Who keeps us truly safe when we feel scared at night?",
		"Al-Mu’min grants security and fulfills every promise to those who trust Him.",
		"Surah Al-Hashr 59:23",
		"He is Al-Mu’min, the Granter of Faith, Peace, and Safety.",
		"Ya Mu’min, safeguard my family and strengthen our faith every single day.",
		"Recite Ayat al-Kursi and trust Allah’s protection before going to sleep."
	],
	[
		7,
		KIDS_ART.questBoy,
		ADULT_ART.cosmosLight,
		"Watchful care stretching over every horizon",
		"Who lovingly watches over everything we do day and night?",
		"Al-Muhaymin oversees all creation with care and keeps every trust secure.",
		"Surah Al-Hashr 59:23",
		"Allah is the Ever-Watchful Guardian over all deeds and creation.",
		"Ya Muhaymin, guard our intentions and keep us safe on Your straight path.",
		"Do one honest good deed today even when nobody else is looking."
	],
	[
		8,
		KIDS_ART.arkHorizon,
		ADULT_ART.sovereignJustice,
		"Unshakeable mountain grandeur bathed in morning rays",
		"Where does real honor and inner strength come from?",
		"True strength comes from staying close to Al-Aziz, Who can never be defeated.",
		"Surah Fatir 35:10",
		"Whoever seeks honor—all honor belongs completely to Allah.",
		"Ya Aziz, grant me dignity in obedience to You and courage to stand for truth.",
		"Stand up kindly for what is right, knowing Allah gives true honor."
	],
	[
		9,
		KIDS_ART.helper,
		ADULT_ART.mercySanctuary,
		"Gentle healing and mending of a hurting creature",
		"What should we do when our hearts feel sad or broken?",
		"Turn to Al-Jabbar, Who heals broken hearts, comforts the lonely, and mends troubles.",
		"Surah Al-Hashr 59:23",
		"He is the Restorer Who mends what is broken and uplifts the weak.",
		"Ya Jabbar, heal every ache in my heart and bring ease to those who are hurting.",
		"Cheer up a friend, sibling, or family member who looks tired or sad today."
	],
	[
		10,
		KIDS_ART.wonderCreation,
		ADULT_ART.cosmosLight,
		"Vast sky and towering peaks inspiring humble awe",
		"Why should people stay humble instead of bragging?",
		"Only Allah is Al-Mutakabbir in supreme greatness; humility makes a believer noble.",
		"Surah Al-Hashr 59:23",
		"All majesty and supreme greatness belong solely to Allah.",
		"Ya Mutakabbir, keep my heart humble and grateful for every blessing You give.",
		"Celebrate someone else’s success sincerely without boasting about yourself."
	],
	[
		11,
		KIDS_ART.wonderCreation,
		ADULT_ART.cosmosLight,
		"Blooming hills, rainbow light, and mountains in harmony",
		"Look at the stars, oceans, and trees—who created them all?",
		"Al-Khaliq designed and brought every atom of the universe into existence from nothing.",
		"Surah Al-Hashr 59:24",
		"He is Allah, the Creator, the Inventor, the Fashioner.",
		"Ya Khaliq, help me see Your signs in nature and thank You for every marvel.",
		"Look closely at a leaf, flower, or cloud today and say \"SubhanAllah!\""
	],
	[
		12,
		KIDS_ART.garden,
		ADULT_ART.gardenNature,
		"Vibrant life blossoming in effortless natural harmony",
		"How do birds, butterflies, and flowers all fit together so well?",
		"Al-Bari’ brings every living thing to life cleanly with zero flaws or confusion.",
		"Surah Al-Hashr 59:24",
		"He originates all creatures in perfect proportion and harmony.",
		"Ya Bari’, make my life balanced, purposeful, and pleasing to You.",
		"Care gently for a plant or pet today as a thank-you to its Maker."
	],
	[
		13,
		KIDS_ART.wonderCreation,
		ADULT_ART.scenicGarden,
		"Unique colors, petals, and sunlit landscapes",
		"Why are every person’s fingerprints and face completely unique?",
		"Al-Musawwir shapes every single creation with its own special and beautiful design.",
		"Surah Al-Hashr 59:24",
		"To Him belong the Most Beautiful Names; He fashions every form with beauty.",
		"Ya Musawwir, just as You shaped us beautifully, beautify our character too.",
		"Thank Allah for the unique way He made you and never tease anyone’s looks."
	],
	[
		14,
		KIDS_ART.mercyDua,
		ADULT_ART.nightLantern,
		"Warm lantern glow welcoming a returning heart",
		"What happens when we make a mistake and sincerely say sorry to Allah?",
		"Al-Ghaffar covers our faults and forgives us again and again when we repent.",
		"Surah Nuh 71:10",
		"Ask forgiveness of your Lord—indeed He is ever a Perpetual Forgiver.",
		"Ya Ghaffar, forgive my mistakes, conceal my shortcomings, and accept my Tawbah.",
		"Say \"Astaghfirullah\" sincerely and quickly forgive someone who says sorry to you."
	],
	[
		15,
		KIDS_ART.arkHorizon,
		ADULT_ART.sovereignJustice,
		"Mighty winds, seas, and mountains bowing to divine command",
		"Can any force in the universe ever overcome Allah’s will?",
		"No—Al-Qahhar holds complete mastery over every storm, star, and force in creation.",
		"Surah Ar-Ra’d 13:16",
		"Say: Allah is the Creator of all things, and He is the One, the Prevailing.",
		"Ya Qahhar, help me overcome bad habits and keep my heart obedient to You.",
		"Practice self-control today by choosing patience instead of anger."
	],
	[
		16,
		KIDS_ART.orchard,
		ADULT_ART.mercySanctuary,
		"Abundant fruit orchard overflowing with unearned gifts",
		"Can you count all the gifts Allah gave you before you even asked?",
		"Al-Wahhab showers us with family, eyesight, laughter, and faith purely out of grace.",
		"Surah Aal-Imran 3:8",
		"Grant us mercy from Yourself; indeed You are the Lavish Bestower.",
		"Ya Wahhab, bless us with steadfast faith, righteous family, and grateful hearts.",
		"Give a small surprise gift or kind note to someone without expecting anything back."
	],
	[
		17,
		KIDS_ART.charityCare,
		ADULT_ART.oliveGrove,
		"Kind hands feeding peaceful white doves in golden light",
		"Who provides food for the birds and ants every single morning?",
		"Ar-Razzaq ensures every living creature across land and sea receives its sustenance.",
		"Surah Adh-Dhariyat 51:58",
		"Indeed, it is Allah Who is the Total Provider, Possessor of Firm Strength.",
		"Ya Razzaq, bless us with pure halal sustenance and contentment in what we have.",
		"Do not waste food today, and feed a bird or share your snack kindly."
	],
	[
		18,
		KIDS_ART.mosque,
		ADULT_ART.sovereignJustice,
		"Sunlit open archway inviting ease and new beginnings",
		"Who opens a way forward when a task or problem feels totally stuck?",
		"Al-Fattah opens doors of understanding, relief, and goodness at the perfect time.",
		"Surah Saba 34:26",
		"Our Lord will bring us together and judge in truth—He is the All-Knowing Opener.",
		"Ya Fattah, open for us doors of beneficial knowledge, ease, and mercy.",
		"Before studying or trying something tricky, ask Allah to open your understanding."
	],
	[
		19,
		KIDS_ART.madrasahScroll,
		ADULT_ART.madrasahScroll,
		"Sacred scroll of knowledge glowing with quiet wisdom",
		"Does Allah know even a single tiny leaf falling in a deep forest?",
		"Yes—Al-Alim knows everything in the past, present, and future completely.",
		"Surah Al-An’am 6:59",
		"Not a leaf falls except that He knows it with complete precision.",
		"Ya Alim, increase me in useful knowledge and guide me to what is best.",
		"Learn one new Islamic fact or Quran word today and share it with family."
	],
	[
		20,
		KIDS_ART.desertOasis,
		ADULT_ART.desertOasis,
		"Measured stillness of the desert teaching patient trust",
		"Why does Allah sometimes hold back something we really want right now?",
		"Al-Qabid withholds with perfect wisdom so we learn patience and avoid hidden harm.",
		"Surah Al-Baqarah 2:245",
		"It is Allah Who withholds and expands, and to Him you shall return.",
		"Ya Qabid, grant me patience during lean times and keep my heart content.",
		"When you cannot get what you want right away, smile and say \"Alhamdulillah.\""
	],
	[
		21,
		KIDS_ART.mercyDua,
		ADULT_ART.scenicGarden,
		"Wide sunlit meadow expanding with joy and relief",
		"Who makes our tight, worried chests feel wide and peaceful again?",
		"Al-Basit expands provision, joy, and ease in our hearts whenever He wills.",
		"Surah Al-Baqarah 2:245",
		"Allah expands provision and mercy abundantly for whomever He wills.",
		"Ya Basit, expand my chest with tranquility and fill our livelihood with Barakah.",
		"Make space for a new friend to join your game or table today."
	],
	[
		22,
		KIDS_ART.honest,
		ADULT_ART.sovereignJustice,
		"Balanced path reminding hearts that pride fades away",
		"What happens when someone acts arrogant and looks down on others?",
		"Al-Khafid lowers pride and teaches us that true greatness belongs only to humility.",
		"Surah Al-Waqi’ah 56:3",
		"He brings down arrogance and uplifts truth according to perfect justice.",
		"Ya Khafid, protect my heart from pride and keep me gentle with everyone.",
		"Apologize first if you made a mistake—humility is real bravery."
	],
	[
		23,
		KIDS_ART.madrasahScroll,
		ADULT_ART.mosqueBanner,
		"Soaring minarets rising toward clear morning light",
		"How does Allah raise a person’s rank in this world and Paradise?",
		"Ar-Rafi’ elevates those who stay humble, learn sacred knowledge, and help others.",
		"Surah Al-Mujadila 58:11",
		"Allah raises those who believe and those given knowledge by many degrees.",
		"Ya Rafi’, elevate my parents and our family in faith, character, and Jannah.",
		"Respect your teachers and elders warmly today."
	],
	[
		24,
		KIDS_ART.salahBoy,
		ADULT_ART.sovereignJustice,
		"Dignified standing in prayer before Allah",
		"Can anyone take away the honor that Allah gives to a good person?",
		"Never—Al-Mu’izz grants lasting dignity through truthfulness and faith.",
		"Surah Aal-Imran 3:26",
		"You honor whom You will, and in Your hand is all good.",
		"Ya Mu’izz, honor us through Islam and never let us seek honor in what displeases You.",
		"Keep your promise today—honest people carry true dignity."
	],
	[
		25,
		KIDS_ART.makkahAmanah,
		ADULT_ART.makkahAmanah,
		"Steadfast honesty standing firm against falsehood",
		"Why should we never follow wrong crowd pressure to look cool?",
		"Al-Mudhill humbles falsehood; lasting respect comes only from obeying Allah.",
		"Surah Aal-Imran 3:26",
		"Authority and honor belong completely to Allah alone.",
		"Ya Mudhill, protect us from humiliation and guide us away from every wrong path.",
		"Choose kindness and honesty even if someone teases you for doing the right thing."
	],
	[
		26,
		KIDS_ART.mercyDua,
		ADULT_ART.nightLantern,
		"Quiet whispered prayer heard across the heavens",
		"Can Allah hear your quietest whisper even when millions pray at once?",
		"Yes! As-Sami’ hears every voice, every language, and every silent whisper effortlessly.",
		"Surah Al-Baqarah 2:186",
		"I am near; I respond to the call of every supplicant when they call upon Me.",
		"Ya Sami’, listen to the silent prayers in my heart and answer them with good.",
		"Whisper a secret Dua to Allah right now, knowing He hears every word."
	],
	[
		27,
		KIDS_ART.questBoy,
		ADULT_ART.cosmosLight,
		"Starlight illuminating even the smallest unseen deed",
		"Does Allah see a tiny kind act done in secret when no one claps?",
		"Al-Basir sees every sincere smile, hidden tear, and secret charity.",
		"Surah Al-Hujurat 49:18",
		"Allah is All-Seeing of whatever you do.",
		"Ya Basir, let me always remember You see me, so my private deeds stay pure.",
		"Do one quiet chore at home without announcing it to anyone."
	],
	[
		28,
		KIDS_ART.honest,
		ADULT_ART.sovereignJustice,
		"Symmetrical archway symbolizing clear, unbiased judgment",
		"Why is Allah’s judgment always better than any human argument?",
		"Al-Hakam knows the full truth of every heart and never makes an unfair ruling.",
		"Surah Al-An’am 6:114",
		"Shall I seek other than Allah as Judge when He sent down the Book clearly?",
		"Ya Hakam, guide my choices with truth and make me fair whenever I decide.",
		"Play fairly in every game today without bending the rules."
	],
	[
		29,
		KIDS_ART.goodDeed,
		ADULT_ART.sovereignJustice,
		"Balanced fountain waters reflecting perfect fairness",
		"Will any good deed—even the weight of a tiny ant—ever be forgotten?",
		"Never! Al-Adl is completely fair and rewards every ounce of good you do.",
		"Surah Az-Zalzalah 99:7",
		"Whoever does an atom’s weight of good will surely see it.",
		"Ya Adl, help me treat everyone with fairness, even when I feel upset.",
		"Share turns equally with siblings or friends today."
	],
	[
		30,
		KIDS_ART.garden,
		ADULT_ART.mercySanctuary,
		"Soft breeze and hidden sunlight nurturing quiet petals",
		"How does Allah help us in gentle ways we only notice later?",
		"Al-Latif arranges subtle blessings and hidden protection before we even realize.",
		"Surah Ash-Shura 42:19",
		"Allah is Most Subtle and Kind to His servants.",
		"Ya Latif, be gentle with us in every decree and bring unseen relief into our lives.",
		"Notice one small quiet blessing today and thank Allah for it."
	],
	[
		31,
		KIDS_ART.ibrahim,
		ADULT_ART.cosmosLight,
		"Deep starry awareness reaching every corner of creation",
		"Does Allah know how you feel inside even when you cannot explain it?",
		"Al-Khabir knows the hidden feelings, intentions, and needs inside every heart.",
		"Surah Al-Mulk 67:14",
		"Does He Who created not know, while He is the Subtle, the All-Aware?",
		"Ya Khabir, You know what my heart cannot put into words—guide me to peace.",
		"Check your intention before doing something nice: do it purely for Allah."
	],
	[
		32,
		KIDS_ART.oliveGrove,
		ADULT_ART.oliveGrove,
		"Ancient calm olive trees standing in patient warmth",
		"Why does Allah give us time to fix our mistakes instead of rushing punishment?",
		"Al-Halim is deeply forbearing and gives us gentle chances to grow and turn back.",
		"Surah Al-Baqarah 2:225",
		"Allah is Forgiving and Most Forbearing.",
		"Ya Halim, fill my heart with calmness so I respond gently instead of snapping.",
		"Take three calm breaths and speak softly when something annoys you today."
	],
	[
		33,
		KIDS_ART.wonderCreation,
		ADULT_ART.cosmosLight,
		"Vast glowing galaxies above silent mountain peaks",
		"What do we say in Ruku during Salah to praise Allah’s greatness?",
		"We say \"Subhana Rabbiyal-Azim\"—glory to Allah, Whose magnificence has no limit.",
		"Surah Al-Baqarah 2:255",
		"He is the Most High, the Magnificent.",
		"Ya Azim, fill my Salah with awe and help me never underestimate Your power.",
		"Say \"Subhana Rabbiyal-Azim\" slowly and thoughtfully during Ruku today."
	],
	[
		34,
		KIDS_ART.duaGirl,
		ADULT_ART.nightLantern,
		"Peaceful lantern glow illuminating a forgiving night",
		"Is any mistake ever too big for Allah to forgive when we sincerely repent?",
		"Never—Al-Ghafur’s mercy is wider than the oceans for every returning heart.",
		"Surah Az-Zumar 39:53",
		"Do not despair of Allah’s mercy; indeed Allah is the All-Forgiving, Most Merciful.",
		"Ya Ghafur, wash away my sins and grant me a clean, joyful new beginning.",
		"Ask Allah’s forgiveness before sleep and let go of any grudge in your heart."
	],
	[
		35,
		KIDS_ART.charityCare,
		ADULT_ART.scenicGarden,
		"Small act of kindness multiplied into abundant blooms",
		"Does Allah appreciate even a tiny smile or a glass of water given kindly?",
		"Yes! Ash-Shakur multiplies the reward of even our smallest sincere good deeds.",
		"Surah Fatir 35:30",
		"Indeed He is Forgiving and Most Appreciative of every good.",
		"Ya Shakur, accept our small efforts and make us deeply thankful servants.",
		"Say \"JazakAllahu Khayran\" to three people who help you today."
	],
	[
		36,
		KIDS_ART.wonderCreation,
		ADULT_ART.cosmosLight,
		"High sunlit peaks rising above silver clouds",
		"What do we whisper in Sujood when our forehead touches the ground?",
		"We say \"Subhana Rabbiyal-A’la\"—remembering Al-Aliyy is the Most High above all.",
		"Surah Al-Baqarah 2:255",
		"He is the Most High, exalted above all creation.",
		"Ya Aliyy, lift our spirits above worldly worries and keep our aims noble.",
		"Make a special heartfelt Dua during Sujood in your next prayer."
	],
	[
		37,
		KIDS_ART.salahBoy,
		ADULT_ART.mosqueBanner,
		"Hands raised in Takbir remembering Allah is Greater",
		"Why do we say \"Allahu Akbar\" to begin every Salah?",
		"To remind our hearts that Al-Kabir is greater than every fear, test, or distraction.",
		"Surah Ar-Ra’d 13:9",
		"He is the Knower of unseen and seen, the Most Great, the Exalted.",
		"Ya Kabir, make You greater in my heart than every worry or temptation.",
		"Say \"Allahu Akbar\" with focus when standing up for Salah today."
	],
	[
		38,
		KIDS_ART.arkHorizon,
		ADULT_ART.sovereignJustice,
		"Sheltered harbor watched over by serene light",
		"Who holds up the sky, stars, and keeps us safe on every journey?",
		"Al-Hafiz preserves the universe and protects those who remember Him.",
		"Surah Yusuf 12:64",
		"Allah is the best Guardian, and He is the Most Merciful of the merciful.",
		"Ya Hafiz, protect my family, our faith, and our health wherever we go.",
		"Recite your morning or bedtime protection Duas with full attention."
	],
	[
		39,
		KIDS_ART.orchard,
		ADULT_ART.oliveGrove,
		"Ripe orchard fruit nourished by sun and rain",
		"How does a tiny seed grow into a giant tree full of sweet fruit?",
		"Al-Muqit delivers the exact nourishment and strength needed by every living cell.",
		"Surah An-Nisa 4:85",
		"Allah is ever, over all things, the Keeper and Sustainer.",
		"Ya Muqit, nourish our bodies with wholesome food and our souls with the Quran.",
		"Eat healthy food gratefully and remember to say Alhamdulillah afterward."
	],
	[
		40,
		KIDS_ART.honest,
		ADULT_ART.qiblaCompass,
		"Golden compass aligning trust directly toward Allah",
		"When you have done your very best, who is completely enough to rely on?",
		"Al-Hasib is sufficient for every believer who puts their trust in Him.",
		"Surah At-Talaq 65:3",
		"Whoever relies upon Allah—then He is completely sufficient for them.",
		"Ya Hasib, be sufficient for me in every concern and make my reckoning easy.",
		"Do your best on your task today and say \"HasbunAllahu wa ni’mal-Wakil.\""
	],
	[
		41,
		KIDS_ART.mosque,
		ADULT_ART.mosqueBanner,
		"Luminous carved arches radiating timeless majesty",
		"What fills our hearts with awe when we gaze at towering mountains or night skies?",
		"They are tiny reflections of Al-Jalil’s breathtaking majesty and beauty.",
		"Surah Ar-Rahman 55:27",
		"There will remain the Face of your Lord, Owner of Majesty and Honor.",
		"Ya Jalil, fill my heart with reverence for You and gentleness toward others.",
		"Pause for ten quiet seconds to admire Allah’s creation with awe."
	],
	[
		42,
		KIDS_ART.charity,
		ADULT_ART.mercySanctuary,
		"Generous hands sharing warmth beneath glowing lanterns",
		"How generous is Allah when we raise our hands to ask Him?",
		"Al-Karim gives generously, forgives freely, and loves generous hearts.",
		"Surah Al-Infitar 82:6",
		"O mankind, what has deceived you concerning your Most Generous Lord?",
		"Ya Karim, honor us with Your generosity and make our hands generous too.",
		"Share something you truly like with a sibling, friend, or neighbor today."
	],
	[
		43,
		KIDS_ART.umarLantern,
		ADULT_ART.nightLantern,
		"Warm watchman’s lantern glowing in peaceful stillness",
		"How does remembering Allah is gently watching help us make good choices?",
		"Ar-Raqib’s watchful presence brings comfort and helps us stay truthful everywhere.",
		"Surah An-Nisa 4:1",
		"Indeed Allah is ever, over you, an Observer.",
		"Ya Raqib, help me live in beautiful awareness of You at every moment.",
		"Keep a friendly, honest attitude even when parents or teachers are in another room."
	],
	[
		44,
		KIDS_ART.mercyDua,
		ADULT_ART.mercySanctuary,
		"Joyful hands lifted in confident supplication",
		"Does Allah always answer our sincere prayers?",
		"Yes—Al-Mujib answers by giving what we asked, protecting us from harm, or saving something even better.",
		"Surah Hud 11:61",
		"Indeed my Lord is Near and Responsive to every call.",
		"Ya Mujib, answer our Duas with what is best for our Dunya and Akhirah.",
		"Make a special Dua today with full certainty that Allah is listening."
	],
	[
		45,
		KIDS_ART.oceanMercy,
		ADULT_ART.oceanMercy,
		"Boundless turquoise sea meeting golden horizons",
		"Can Allah’s mercy, treasures, or knowledge ever run out?",
		"Never—Al-Wasi’ is boundless; giving to everyone does not reduce His bounty at all.",
		"Surah Al-Baqarah 2:115",
		"Indeed Allah is All-Encompassing and All-Knowing.",
		"Ya Wasi’, embrace us in Your vast mercy and widen our understanding.",
		"Be big-hearted today by welcoming everyone kindly without leaving anyone out."
	],
	[
		46,
		KIDS_ART.madrasahScroll,
		ADULT_ART.madrasahScroll,
		"Illuminated calligraphy representing perfect divine wisdom",
		"Why do seasons change and everything in nature follow exact laws?",
		"Al-Hakim places every single event and creation in its wisest place and time.",
		"Surah Luqman 31:27",
		"Indeed Allah is Exalted in Might and Perfectly Wise.",
		"Ya Hakim, bless me with wisdom in my speech, choices, and friendships.",
		"Think carefully for five seconds before speaking when you feel excited or upset."
	],
	[
		47,
		KIDS_ART.familyHome,
		ADULT_ART.mercySanctuary,
		"Warm lantern-lit courtyard filled with family affection",
		"How do we know Allah truly loves His servants?",
		"Al-Wadud’s love is gentler than a mother’s love, welcoming every heart that turns to Him.",
		"Surah Al-Buruj 85:14",
		"And He is the Forgiving, the Most Loving.",
		"Ya Wadud, grant me Your love and the love of deeds that bring me close to You.",
		"Tell a family member you love them for the sake of Allah today."
	],
	[
		48,
		KIDS_ART.eidLanterns,
		ADULT_ART.eidLanterns,
		"Golden lanterns gleaming in celebration of noble beauty",
		"What makes someone truly noble in the sight of Allah?",
		"Al-Majid is full of glory and abundant kindness—and loves noble character in us.",
		"Surah Hud 11:73",
		"Indeed He is Praiseworthy and Glorious.",
		"Ya Majid, adorn our lives with noble manners and eternal goodness.",
		"Show extra politeness and warmth to guests or neighbors today."
	],
	[
		49,
		KIDS_ART.garden,
		ADULT_ART.gardenNature,
		"Fresh spring blossoms rising from quiet earth after rain",
		"Look how dry winter soil blooms again after rain—what does that teach us?",
		"Al-Ba’ith brings dead land back to life and awakens sleepy hearts with the Quran.",
		"Surah Al-Hajj 22:7",
		"Allah will surely resurrect all who are in the graves.",
		"Ya Ba’ith, revive my heart with love for the Quran and eager energy for good.",
		"Wake up with a cheerful \"Alhamdulillah\" for the gift of a brand-new day."
	],
	[
		50,
		KIDS_ART.makkahAmanah,
		ADULT_ART.cosmosLight,
		"Clear starry sky bearing witness over every valley",
		"What gives comfort to someone who tells the truth when others doubt them?",
		"Ash-Shahid witnesses every word and action directly—truth is never lost with Him.",
		"Surah Fussilat 41:53",
		"Is it not enough that your Lord is Witness over all things?",
		"Ya Shahid, let my words and actions always be things I am proud You witness.",
		"Always tell the whole truth, even when admitting a small mistake."
	],
	[
		51,
		KIDS_ART.honest,
		ADULT_ART.qiblaCompass,
		"Steady golden compass pointing unerringly to truth",
		"Why do people trust the promises in the Quran completely?",
		"Because Allah is Al-Haqq—the Ultimate Truth Whose word never changes or fails.",
		"Surah Al-Hajj 22:6",
		"That is because Allah is the Truth, and He gives life to the dead.",
		"Ya Haqq, show me truth clearly as truth and give me strength to follow it.",
		"Keep your word faithfully today—never say something untrue even as a joke."
	],
	[
		52,
		KIDS_ART.arkHorizon,
		ADULT_ART.arkHorizon,
		"Calm vessel gliding peacefully over vast waters",
		"What does Tawakkul (trusting Allah) look like in real life?",
		"You try your very best, then hand the outcome calmly to Al-Wakil, the Best Trustee.",
		"Surah Aal-Imran 3:173",
		"Sufficient for us is Allah, and He is the best Disposer of affairs.",
		"Ya Wakil, I entrust my plans, my family, and my future completely to Your care.",
		"Prepare carefully for your work, then say \"Tawakkaltu alAllah\" without worrying."
	],
	[
		53,
		KIDS_ART.ibrahim,
		ADULT_ART.sovereignJustice,
		"Steady stone arches standing unmoved through centuries",
		"Who gives us strength when our bodies or hearts feel weak?",
		"Al-Qawiyy possesses infinite strength that never tires and supports those who ask Him.",
		"Surah Al-Hajj 22:40",
		"Indeed Allah is All-Strong and Exalted in Might.",
		"Ya Qawiyy, lend Your strength to my weakness and keep me steady in good deeds.",
		"Use your strength only to help and protect others, never to hurt."
	],
	[
		54,
		KIDS_ART.desertOasis,
		ADULT_ART.sovereignJustice,
		"Deep-rooted oasis palms standing firm in desert winds",
		"How can we stay steady like a strong mountain when life gets bumpy?",
		"By anchoring our hearts to Al-Matin, Whose firmness and protection never shake.",
		"Surah Adh-Dhariyat 51:58",
		"He is the Provider, the Possessor of Firm, Unshakeable Strength.",
		"Ya Matin, make my faith rock-solid and my character steadfast.",
		"Finish a good habit you started today without giving up halfway."
	],
	[
		55,
		KIDS_ART.helper,
		ADULT_ART.mercySanctuary,
		"Warm companionship lighting the path from shadow to sun",
		"Who is the very best Friend a believer can ever have?",
		"Al-Waliyy is the Protecting Friend Who guides believers out of darkness into light.",
		"Surah Al-Baqarah 2:257",
		"Allah is the Protecting Friend of those who believe.",
		"Ya Waliyy, be my Guardian and Guide in this life and the next.",
		"Be a loyal, caring friend who helps others feel included and safe."
	],
	[
		56,
		KIDS_ART.mercyDua,
		ADULT_ART.scenicGarden,
		"Joyful praise rising amidst blooming sunlit gardens",
		"Why do we say \"Alhamdulillah\" in both happy days and hard days?",
		"Because Al-Hamid deserves all praise in every circumstance for His endless wisdom and care.",
		"Surah Al-Fatiha 1:2",
		"All praise and gratitude belong completely to Allah, Lord of all worlds.",
		"Ya Hamid, inspire my tongue with constant gratitude and praise for You.",
		"Name three specific things you are thankful for and say \"Alhamdulillah!\""
	],
	[
		57,
		KIDS_ART.animalsPark,
		ADULT_ART.cosmosLight,
		"Every star and creature counted in serene order",
		"Can anyone count every raindrop, star, and grain of sand on earth?",
		"Only Al-Muhsi knows the exact count of everything—including every tiny good deed you do.",
		"Surah Maryam 19:94",
		"He has enumerated them all and counted them with exact precision.",
		"Ya Muhsi, fill my record of deeds with sincere worship and kindness.",
		"Count 33 SubhanAllah on your fingers or Tasbih today."
	],
	[
		58,
		KIDS_ART.wonderCreation,
		ADULT_ART.gardenNature,
		"First golden dawn breaking over pristine valleys",
		"Did Allah need any blueprint or helper to start creating the universe?",
		"Al-Mubdi’ originated all of creation from nothing with effortless perfection.",
		"Surah Al-Buruj 85:13",
		"Indeed it is He Who originates creation and repeats it.",
		"Ya Mubdi’, bless every new chapter I begin with goodness and clarity.",
		"Start a brand-new positive habit today with Bismillah."
	],
	[
		59,
		KIDS_ART.oliveGrove,
		ADULT_ART.oliveGrove,
		"New green shoots returning faithfully every spring",
		"What does the return of sunrise every morning remind us about Allah?",
		"Al-Mu’id restores life, renews hope, and brings every good effort back in reward.",
		"Surah Yunus 10:4",
		"He originates creation and then brings it back to reward the righteous.",
		"Ya Mu’id, return peace to troubled hearts and gather our family in Jannah.",
		"If you missed a good routine yesterday, joyfully restart it today!"
	],
	[
		60,
		KIDS_ART.zamzam,
		ADULT_ART.zamzam,
		"Life-giving sparkling spring rising in warm sunlight",
		"What brings a tired heart back to fresh, joyful life?",
		"Al-Muhyi breathes life into every living being and revives hearts with His remembrance.",
		"Surah Ar-Rum 30:50",
		"Look at the effects of Allah’s mercy—how He gives life to the earth.",
		"Ya Muhyi, keep my heart alive with Iman, Dhikr, and love for good.",
		"Water a plant or offer cool water to someone thirsty today."
	],
	[
		61,
		KIDS_ART.nightLantern,
		ADULT_ART.nightLantern,
		"Peaceful twilight reminding us to treasure every moment",
		"Why does knowing life on earth is temporary help us live better?",
		"Al-Mumit reminds us that every single day is precious for planting lasting good deeds.",
		"Surah Al-Mulk 67:2",
		"He created death and life to test who is best in good deeds.",
		"Ya Mumit, grant us a long life filled with good deeds and a peaceful ending in faith.",
		"Use your free time wisely today—do something that makes Allah smile."
	],
	[
		62,
		KIDS_ART.natureMasjid,
		ADULT_ART.mercySanctuary,
		"Eternal sunlit sanctuary flowing with living water",
		"Does Allah ever get sleepy, tired, or need a break?",
		"Never! Al-Hayy is the Ever-Living, Whose care never pauses for even a blink.",
		"Surah Al-Baqarah 2:255",
		"Allah—there is no deity except Him, the Ever-Living, the Sustainer.",
		"Ya Hayy, Ya Qayyum, in Your mercy I seek relief—set right all my affairs.",
		"Recite Ayat al-Kursi and thank Allah that He is always awake watching over us."
	],
	[
		63,
		KIDS_ART.wonderCreation,
		ADULT_ART.cosmosLight,
		"Planets and skies held effortlessly in calm balance",
		"Who keeps every star in orbit and every heartbeat going every second?",
		"Al-Qayyum sustains all of creation effortlessly while needing nothing from anyone.",
		"Surah Al-Baqarah 2:255",
		"Neither drowsiness nor sleep overtakes the Self-Subsisting Sustainer.",
		"Ya Qayyum, uphold me in faith and never leave me to myself even for a blink.",
		"Say \"Ya Hayyu Ya Qayyum bi-rahmatika astaghith\" when something feels hard."
	],
	[
		64,
		KIDS_ART.uthmanWell,
		ADULT_ART.uthmanWell,
		"Abundant wellspring overflowing with timeless sufficiency",
		"Is there anything good that Allah could ever lack or lose?",
		"Al-Wajid possesses every treasure and fulfills every need effortlessly.",
		"Surah Ad-Duha 93:8",
		"And He found you in need and made you self-sufficient.",
		"Ya Wajid, grant us rich contentment in our hearts and bless our family.",
		"Help look for something a family member misplaced today."
	],
	[
		65,
		KIDS_ART.eidLanterns,
		ADULT_ART.mosqueBanner,
		"Radiant golden courtyard celebrating noble generosity",
		"Why do Muslims feel so hopeful when asking Allah for big blessings?",
		"Al-Majid is Illustrious in nobility and delights in treating His servants with grace.",
		"Surah Al-Buruj 85:15",
		"Honorable Owner of the Glorious Throne.",
		"Ya Majid, bless our home with honor, hospitality, and radiant character.",
		"Welcome someone warmly with your best manners today."
	],
	[
		66,
		KIDS_ART.wonderCreation,
		ADULT_ART.cosmosLight,
		"Single radiant crescent shining over serene peaks",
		"Why is the whole universe so orderly instead of chaotic?",
		"Because Al-Wahid is One—one Creator guiding the heavens and earth in harmony.",
		"Surah Al-Baqarah 2:163",
		"Your God is One God; there is no deity except Him, the Most Merciful.",
		"Ya Wahid, unite my heart in sincere devotion to You alone.",
		"Say \"La ilaha illallah\" with love and focus today."
	],
	[
		67,
		KIDS_ART.wonderCreation,
		ADULT_ART.cosmosLight,
		"Child pointing joyfully skyward honoring the One Unique Lord",
		"What does Surah Al-Ikhlas teach us about Allah?",
		"Allah is Al-Ahad—absolutely One, unique, and nothing in creation is like Him.",
		"Surah Al-Ikhlas 112:1",
		"Say: He is Allah, the Indivisible One.",
		"Ya Ahad, keep my worship purely for You without showing off.",
		"Recite Surah Al-Ikhlas three times with meaning today."
	],
	[
		68,
		KIDS_ART.mercyDua,
		ADULT_ART.mercySanctuary,
		"Peaceful shelter where every heart turns in need",
		"Who does everyone in heaven and earth turn to whenever they need help?",
		"As-Samad is the Eternal Refuge everyone depends on, while He depends on no one.",
		"Surah Al-Ikhlas 112:2",
		"Allah—the Eternal, Absolute Refuge.",
		"Ya Samad, I turn all my needs to You alone; grant us sufficiency and peace.",
		"Before asking anyone else for help today, ask Allah first in a quick Dua."
	],
	[
		69,
		KIDS_ART.questBoy,
		ADULT_ART.sovereignJustice,
		"Carefully balanced stones symbolizing limitless divine capability",
		"Can Allah fulfill our prayers even if they seem impossible to us?",
		"Yes! Al-Qadir has total power to make anything happen simply by saying \"Be!\"",
		"Surah Al-Baqarah 2:20",
		"Indeed Allah is over all things All-Capable.",
		"Ya Qadir, turn our hardest challenges into joyful ease by Your power.",
		"Dream of a big good goal and ask Allah to help you achieve it."
	],
	[
		70,
		KIDS_ART.oceanMercy,
		ADULT_ART.oceanMercy,
		"Vast ocean waves moving with effortless perfection",
		"How effortlessly does Allah run the sun, rain, and galaxies at once?",
		"Al-Muqtadir executes His will with complete mastery and zero effort.",
		"Surah Al-Qamar 54:55",
		"In a seat of honor near a Sovereign, Perfect in Ability.",
		"Ya Muqtadir, grant us strength to obey You and ease in every righteous step.",
		"Try a new good challenge today trusting Allah to help you grow."
	],
	[
		71,
		KIDS_ART.salahBoy,
		ADULT_ART.calendarMosque,
		"Eager footsteps hastening toward prayer and goodness",
		"Why do good deeds bring us forward in Allah’s sight?",
		"Al-Muqaddim brings forward in rank and timing whomever He wills with wisdom.",
		"Sahih al-Bukhari 6398",
		"The Prophet ﷺ praised Allah as Al-Muqaddim and Al-Mu’akhkhir in night prayer.",
		"Ya Muqaddim, put us first in every good deed, prayer, and act of mercy.",
		"Be the first to offer help at home without waiting to be asked."
	],
	[
		72,
		KIDS_ART.oliveGrove,
		ADULT_ART.calendarMosque,
		"Patient seasons ripening sweet fruit at the exact right hour",
		"Why is a delay sometimes Allah’s hidden gift of protection?",
		"Al-Mu’akhkhir delays things only out of wisdom so better timing and growth arrive.",
		"Surah Ibrahim 14:42",
		"Everything happens strictly according to Allah’s wise appointed measure.",
		"Ya Mu’akhkhir, bless my waiting with Sabr and protect me from rushing.",
		"Wait patiently for your turn today with a calm, cheerful heart."
	],
	[
		73,
		KIDS_ART.ibrahim,
		ADULT_ART.cosmosLight,
		"First luminous starlight over timeless mountains",
		"Who existed before the very first star, mountain, or clock began?",
		"Al-Awwal is the First—there was nothing before Him.",
		"Surah Al-Hadid 57:3",
		"He is the First and the Last, the Manifest and the Hidden.",
		"Ya Awwal, let remembering You always come first in my morning and my choices.",
		"Remember Allah first thing when you wake up before looking at any screen."
	],
	[
		74,
		KIDS_ART.nightLantern,
		ADULT_ART.cosmosLight,
		"Eternal calm horizon glowing after sunset fades",
		"What lasts forever when toys, buildings, and seasons eventually fade?",
		"Al-Akhir remains forever—and every good deed done for Him endures forever too.",
		"Surah Al-Hadid 57:3",
		"He is the Last—there is nothing after Him.",
		"Ya Akhir, make the best of my deeds those that remain for Your sake forever.",
		"End your day with a grateful Dua and Istighfar before sleep."
	],
	[
		75,
		KIDS_ART.garden,
		ADULT_ART.scenicGarden,
		"Radiant sunlight illuminating every flower and dome",
		"Where can we see clear clues of Allah’s beauty and greatness?",
		"Az-Zahir’s signs shine everywhere—in sunrises, rainbows, bird songs, and kind hearts.",
		"Surah Al-Hadid 57:3",
		"He is the Manifest, supreme above all creation.",
		"Ya Zahir, open my eyes to notice Your wondrous signs every day.",
		"Point out one amazing sign of Allah in nature to a family member today."
	],
	[
		76,
		KIDS_ART.duaGirl,
		ADULT_ART.nightLantern,
		"Quiet inward reflection in warm golden stillness",
		"Even though we cannot see Allah with our eyes yet, how close is He?",
		"Al-Batin is unseen in this world yet closer to our hearts in knowledge and care than anything.",
		"Surah Al-Hadid 57:3",
		"He is the Hidden and Near, Knowing of all secret thoughts.",
		"Ya Batin, fill my inner heart with sincerity, serenity, and closeness to You.",
		"Clean up your secret thoughts by replacing a worry with a quiet \"SubhanAllah.\""
	],
	[
		77,
		KIDS_ART.mosque,
		ADULT_ART.sovereignJustice,
		"Harmonious sunlit courtyard governed in peaceful order",
		"Who keeps the whole world running smoothly day after day?",
		"Al-Wali governs every detail of creation with perfect order and mercy.",
		"Surah Ar-Ra’d 13:11",
		"They have no protector or governor besides Allah.",
		"Ya Wali, take gentle charge of our family’s affairs and keep us in harmony.",
		"Help keep your home peaceful and orderly today."
	],
	[
		78,
		KIDS_ART.wonderCreation,
		ADULT_ART.cosmosLight,
		"Towering starry vault transcending every horizon",
		"Is Allah ever limited like humans or machines?",
		"Al-Muta’ali is supremely exalted far above every weakness or limitation.",
		"Surah Ar-Ra’d 13:9",
		"He is the Great, the Supremely Exalted.",
		"Ya Muta’ali, elevate our character and free our hearts from small worries.",
		"Lift your sights to high character—choose honesty and kindness all day."
	],
	[
		79,
		KIDS_ART.charityCare,
		ADULT_ART.mercySanctuary,
		"Warm-hearted generosity offered gently in a sunlit courtyard",
		"Where does all human kindness and goodness originate from?",
		"Al-Barr is the fountainhead of all virtue, gentle kindness, and grace.",
		"Surah At-Tur 52:28",
		"Indeed He is the Most Benign, the Source of All Goodness, the Merciful.",
		"Ya Barr, make me dutiful to my parents and a source of goodness to everyone.",
		"Do one extra-kind gesture for your mother, father, or an elder today."
	],
	[
		80,
		KIDS_ART.mercyDua,
		ADULT_ART.nightLantern,
		"Heart turning homeward under warm forgiving light",
		"How does Allah feel when a servant turns back to Him after a mistake?",
		"At-Tawwab loves repentance and joyfully welcomes every heart that turns back.",
		"Surah Al-Baqarah 2:128",
		"Accept our repentance—indeed You are the Ever-Acceptor of Repentance.",
		"Ya Tawwab, inspire me to repent quickly and keep my heart always returning to You.",
		"Fix a mistake right away with a sincere sorry—Allah loves returning hearts."
	],
	[
		81,
		KIDS_ART.makkahAmanah,
		ADULT_ART.sovereignJustice,
		"Firm marble pillars upholding justice for the wronged",
		"Does unfairness or bullying ever get the final word?",
		"No—Al-Muntaqim defends truth and ensures complete justice for the oppressed.",
		"Surah As-Sajdah 32:22",
		"Allah upholds complete justice against persistent wrongdoing.",
		"Ya Muntaqim, protect the oppressed and never let me wrong anyone.",
		"Never bully or tease anyone; always stand beside someone who feels left out."
	],
	[
		82,
		KIDS_ART.duaGirl,
		ADULT_ART.mercySanctuary,
		"Clean sunlit water erasing every trace on the sand",
		"What special Dua did the Prophet ﷺ teach us for Laylatul Qadr?",
		"\"Allahumma innaka Afuwwun tuhibbul-afwa fa’fu anni\"—Al-Afuww erases mistakes completely.",
		"Surah An-Nisa 4:149",
		"Indeed Allah is Ever-Pardoning and All-Capable.",
		"Allahumma innaka Afuwwun tuhibbul-afwa fa’fu anni—O Pardoner, pardon me completely.",
		"Pardon someone’s mistake completely today without bringing it up again."
	],
	[
		83,
		KIDS_ART.helper,
		ADULT_ART.scenicGarden,
		"Tender compassion sheltering gentle creatures",
		"Why does Islam teach us to be gentle even with tiny animals?",
		"Because Allah is Ar-Ra’uf—overflowing with tender pity and compassion for all.",
		"Surah Al-Baqarah 2:143",
		"Indeed Allah is to mankind Most Kind and Most Merciful.",
		"Ya Ra’uf, soften my heart with tenderness toward every creature You made.",
		"Speak with a soft, compassionate voice to younger kids and animals today."
	],
	[
		84,
		KIDS_ART.mosque,
		ADULT_ART.sovereignJustice,
		"Grand emerald-gold archway opening onto vast sunlit realms",
		"Who truly owns every kingdom, home, and blessing on earth?",
		"Malik-ul-Mulk owns all sovereignty and entrusts blessings to us as a trust.",
		"Surah Aal-Imran 3:26",
		"Say: O Allah, Owner of All Sovereignty, in Your hand is all good.",
		"Ya Malikal-Mulk, bless what You entrusted to us and use us for good.",
		"Take good care of your toys, books, and home as trusts from Allah."
	],
	[
		85,
		KIDS_ART.eidLanterns,
		ADULT_ART.mosqueBanner,
		"Golden arches glowing with both majesty and warm hospitality",
		"Which beautiful Name did the Prophet ﷺ tell us to repeat often in Dua?",
		"Ya Dhal-Jalali wal-Ikram—combining awe-inspiring Majesty with overflowing Bounty.",
		"Surah Ar-Rahman 55:78",
		"Blessed is the Name of your Lord, Owner of Majesty and Honor.",
		"Ya Dhal-Jalali wal-Ikram, grant us awe of You and abundant honorable blessings.",
		"Say \"Ya Dhal-Jalali wal-Ikram\" three times in your Dua today."
	],
	[
		86,
		KIDS_ART.honest,
		ADULT_ART.sovereignJustice,
		"Perfectly balanced marble fountain in crisp morning light",
		"Who does Allah love when people settle disagreements?",
		"Al-Muqsit loves those who act with fairness and equity toward everyone.",
		"Surah Al-Hujurat 49:9",
		"Act justly—indeed Allah loves those who act with equity.",
		"Ya Muqsit, make me fair in my family, friendships, and every promise.",
		"Help solve a small disagreement peacefully so everyone feels heard."
	],
	[
		87,
		KIDS_ART.familyHome,
		ADULT_ART.mosqueCourtyard,
		"Warm community gathering in unity and affection",
		"Who brings separated hearts together in love and peace?",
		"Al-Jami’ unites believers’ hearts in friendship and gathers all creation on the Final Day.",
		"Surah Aal-Imran 3:9",
		"Our Lord, surely You will gather all mankind for a Day about which there is no doubt.",
		"Ya Jami’, unite our family in love and gather us together in Al-Firdaws.",
		"Bring everyone together for a happy family meal or prayer today."
	],
	[
		88,
		KIDS_ART.orchard,
		ADULT_ART.mercySanctuary,
		"Overflowing garden needing nothing from outside",
		"Does Allah need our prayers, or do WE need our prayers?",
		"Al-Ghaniyy is completely free of need—our Salah and Dhikr nourish our own hearts!",
		"Surah Fatir 35:15",
		"O mankind, you are those in need of Allah, while Allah is the Free of Need.",
		"Ya Ghaniyy, enrich my heart with gratitude so I never feel greedy.",
		"Remember that praying Salah is Allah’s gift to give YOUR heart peace."
	],
	[
		89,
		KIDS_ART.charity,
		ADULT_ART.uthmanWell,
		"Abundant spring enriching every traveler who visits",
		"What is the richest kind of wealth a person can have?",
		"True richness is a content, grateful heart—a priceless gift from Al-Mughni.",
		"Surah An-Najm 53:48",
		"It is He Who enriches and grants sufficiency.",
		"Ya Mughni, enrich us with halal provision and a heart full of Qana’ah (contentment).",
		"Feel rich today by thanking Allah for what you already have instead of comparing."
	],
	[
		90,
		KIDS_ART.arkHorizon,
		ADULT_ART.sovereignJustice,
		"Protective stone walls shielding a quiet courtyard from storms",
		"Can something we missed actually be Allah protecting us?",
		"Yes! Al-Mani’ blocks unseen harm and keeps what is unsafe away from us.",
		"Sahih al-Bukhari 844",
		"No one can withhold what You give, and no one can give what You withhold.",
		"Ya Mani’, protect our family from every visible and hidden harm.",
		"When a plan gets canceled, trust that Allah may be protecting you."
	],
	[
		91,
		KIDS_ART.desertOasis,
		ADULT_ART.desertOasis,
		"Quiet strength blooming after a passing desert wind",
		"Can any hardship touch us without Allah’s permission and mercy?",
		"Nothing happens by random luck—Ad-Darr only permits trials that carry hidden wisdom and reward.",
		"Surah Yunus 10:107",
		"If Allah touches you with hardship, none can remove it except Him.",
		"Ya Allah, protect us from every harm and turn every test into closeness to You.",
		"When something feels tough, ask Allah for ease instead of losing hope."
	],
	[
		92,
		KIDS_ART.zamzam,
		ADULT_ART.gardenNature,
		"Healing rain and cool spring bringing benefit to every seed",
		"Where does the real healing in medicine and good advice come from?",
		"An-Nafi’ places all real benefit in food, medicine, learning, and effort.",
		"Surah Yunus 10:107",
		"If He intends good for you, none can repel His bounty.",
		"Ya Nafi’, make my knowledge, my words, and my life beneficial to others.",
		"Do something genuinely helpful for someone else today."
	],
	[
		93,
		KIDS_ART.nightLantern,
		ADULT_ART.cosmosLight,
		"Radiant golden lantern illuminating pathways under starry skies",
		"What fills a believer’s heart with clarity like a bright lamp in the dark?",
		"An-Nur is the Light of the heavens and earth, guiding hearts through the Quran.",
		"Surah An-Nur 24:35",
		"Allah is the Light of the heavens and the earth.",
		"Ya Nur, place light in my heart, light in my sight, and light on my path.",
		"Read or listen to a few verses of Quran today to fill your heart with light."
	],
	[
		94,
		KIDS_ART.questBoy,
		ADULT_ART.qiblaCompass,
		"Bright compass path leading gently toward the masjid",
		"What is the most important gift we ask for in every Rakaat of Salah?",
		"\"Ihdinas-Siratal-Mustaqim\"—asking Al-Hadi to guide us onto the Straight Path.",
		"Surah Al-Fatiha 1:6",
		"Guide us to the Straight Path—the path of those You have blessed.",
		"Ya Hadi, guide me, my family, and my friends to every choice that pleases You.",
		"Pay extra attention when reciting \"Ihdinas-Siratal-Mustaqim\" in Salah today."
	],
	[
		95,
		KIDS_ART.wonderCreation,
		ADULT_ART.cosmosLight,
		"Breathtaking rainbow skies and starry wonders beyond imagination",
		"Have you ever seen a sunset or peacock feather so amazing no artist could copy it?",
		"Al-Badi’ created the heavens and earth in unmatched, original beauty without any prior model.",
		"Surah Al-Baqarah 2:117",
		"Originator of the heavens and the earth—when He decrees a matter, He says \"Be,\" and it is.",
		"Ya Badi’, fill my life with beauty, creativity, and wonder at Your creation.",
		"Draw, write, or build something creative today and thank Allah for your imagination."
	],
	[
		96,
		KIDS_ART.oliveGrove,
		ADULT_ART.cosmosLight,
		"Timeless horizon enduring serenely beyond passing seasons",
		"What stays with us forever even after everything in this world changes?",
		"Al-Baqi is Everlasting, and every sincere deed done for His sake lasts forever in Jannah.",
		"Surah Ar-Rahman 55:27",
		"All upon the earth will pass away, and the Face of your Lord will remain forever.",
		"Ya Baqi, keep our faith steadfast and make our good deeds last forever.",
		"Plant a lasting good deed today—teach someone a Dua or share kindness."
	],
	[
		97,
		KIDS_ART.uthmanWell,
		ADULT_ART.mosqueCourtyard,
		"Timeless charity well serving generations after generations",
		"Who does everything in the world ultimately belong to?",
		"Al-Warith is the Ultimate Inheritor; giving charity turns temporary things into eternal reward.",
		"Surah Al-Hijr 15:23",
		"Indeed it is We Who give life and cause death, and We are the Inheritor.",
		"Ya Warith, leave behind righteous children and ongoing Sadaqah Jariyah for our family.",
		"Put a small coin in a charity jar or help someone with a joyful smile."
	],
	[
		98,
		KIDS_ART.madrasahScroll,
		ADULT_ART.qiblaCompass,
		"Clear wisdom illuminating the upright path ahead",
		"Who helps us tell the difference between a wise choice and a foolish one?",
		"Ar-Rashid directs all affairs with unerring wisdom and guides sincere hearts aright.",
		"Surah Al-Kahf 18:10",
		"Our Lord, grant us mercy from Yourself and prepare for us right guidance.",
		"Ya Rashid, inspire me with sound judgment and protect me from careless mistakes.",
		"Ask a parent or teacher for wise advice when you are unsure about a choice."
	],
	[
		99,
		KIDS_ART.oliveGrove,
		ADULT_ART.mercySanctuary,
		"Serene tranquil waters reflecting calm, enduring patience",
		"Why does Allah promise to be right beside those who practice patience (Sabr)?",
		"As-Sabur never rushes in anger and honors patient hearts with His special companionship.",
		"Surah Al-Baqarah 2:153",
		"Seek help through patience and prayer; indeed Allah is with the patient.",
		"Ya Sabur, fill my heart with beautiful patience and steady calm in every moment.",
		"Practice gentle patience today without complaining when waiting or learning."
	]
];
var COLLECTOR_MAP = new Map(COLLECTOR_CATALOG_RAW.map(([number, kidsArt, adultArt, sceneCaption, letsThink, example, quranRef, quranSummary, personalDua, kidsAction]) => [number, {
	number,
	kidsArt,
	adultArt,
	sceneCaption,
	letsThink,
	example,
	quranRef,
	quranSummary,
	personalDua,
	kidsAction
}]));
function getEnrichedAsmaCard(item) {
	const fallback = {
		number: item.number,
		kidsArt: KIDS_ART.mercyDua,
		adultArt: ADULT_ART.mercySanctuary,
		sceneCaption: "Luminous Islamic garden reflecting Allah’s beauty",
		letsThink: `How can we remember ${item.transliteration} in our everyday life?`,
		example: item.reflection,
		quranRef: "Al-Quran · Asma-ul-Husna",
		quranSummary: item.reflection,
		personalDua: `Ya ${item.transliteration}, fill my heart with love for You and guide me to every good.`,
		kidsAction: `Remember ${item.transliteration} today and share a kind deed with your family.`
	};
	return {
		...item,
		collector: COLLECTOR_MAP.get(item.number) || fallback
	};
}
var ENRICHED_ASMA_UL_HUSNA = ASMA_UL_HUSNA.map(getEnrichedAsmaCard);
/** Deterministic "1 Name a Day" index (1..99) based on local day of year */
function getDailyAsmaNumber(now = /* @__PURE__ */ new Date()) {
	const startOfYear = new Date(now.getFullYear(), 0, 0);
	const diffMs = now.getTime() - startOfYear.getTime();
	return (Math.max(1, Math.floor(diffMs / 864e5)) - 1) % 99 + 1;
}
var KIDS_LEARNED_NAMES_PREFIX = "ilmizo_kids_learned_names99_v1_";
function loadKidsLearnedNames99(childId) {
	if (typeof localStorage === "undefined") return [];
	try {
		const raw = localStorage.getItem(`${KIDS_LEARNED_NAMES_PREFIX}${childId}`);
		if (!raw) return [];
		const parsed = JSON.parse(raw);
		if (!Array.isArray(parsed)) return [];
		return parsed.map((n) => Number(n)).filter((n) => Number.isInteger(n) && n >= 1 && n <= 99);
	} catch {
		return [];
	}
}
function saveKidsLearnedName99(childId, nameNumber) {
	const existing = loadKidsLearnedNames99(childId);
	if (existing.includes(nameNumber)) return {
		learnedNumbers: existing,
		isNewlyLearned: false
	};
	const updated = [...existing, nameNumber].sort((a, b) => a - b);
	try {
		if (typeof localStorage !== "undefined") localStorage.setItem(`${KIDS_LEARNED_NAMES_PREFIX}${childId}`, JSON.stringify(updated));
	} catch {}
	return {
		learnedNumbers: updated,
		isNewlyLearned: true
	};
}
export { loadFamilyBarakahState as A, formatAyahTextForScript as B, PARENT_BLESSING_UPDATED_EVENT as C, getTodaysFamilyChallenge as D, getLocalDateKeyForBarakah as E, useQuranAudioSync as F, getArabicScriptFontClass as H, getPrayerWidgetPlatformCapability as I, isPersistentPrayerCountdownEnabled as L, markParentBlessingSeen as M, sendParentBlessingToChild as N, isAdultFamilyBarakahDone as O, toggleAdultFamilyBarakah as P, setPersistentPrayerCountdownEnabled as R, PARENT_BLESSING_PRESETS as S, getLatestParentBlessingForChild as T, useQuranScriptStyle as U, getActiveWordIndexAtProgress as V, WordByWordHifzRevealPanel as _, saveKidsLearnedName99 as a, useSwipeNavigation as b, getStoryVoiceRecording as c, saveStoryVoiceRecording as d, InteractiveTajweedAyahView as f, SalahCompleteGuideAndExcusedPanel as g, QuranJournalScreen as h, loadKidsLearnedNames99 as i, markChildFamilyBarakahDone as j, isChildFamilyBarakahDone as k, isVoiceRecorderSupported as l, QuranAdvancedAudioPlayerBar as m, getDailyAsmaNumber as n, AsmaCollectorCard as o, NativeApkAndAzanNotificationStudio as p, getEnrichedAsmaCard as r, deleteStoryVoiceRecording as s, ENRICHED_ASMA_UL_HUSNA as t, pickSupportedAudioMimeType as u, ADULT_ROUTE_ORDER as v, computeFamilyBarakahStreak as w, FAMILY_BARAKAH_UPDATED_EVENT as x, KIDS_ROUTE_ORDER as y, syncNativePrayerWidget as z };
