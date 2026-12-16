// src/services/storyAudioPrefetchService.ts
var STUDIO_AUDIO_DB_NAME = "ilmizo_studio_audio_db";
var STORE_STORY_AUDIO = "story_audio";
var STORE_QAIDA_AUDIO = "qaida_audio";
var STORE_WBW_AUDIO = "wbw_audio";
function resolveApiEndpoint(apiPath) {
	return apiPath.startsWith("/") ? apiPath : `/${apiPath}`;
}
function buildStoryAudioCacheKey(storyId, pageIndex, language, voiceStyle) {
	return `story:${storyId}:p${pageIndex}:${language}:${voiceStyle}`;
}
function parseStoryAudioCacheKey(key) {
	const match = /^story:([^:]+):p(\d+):([^:]+):(storyteller|teacher)$/.exec(key);
	if (!match) return null;
	return {
		storyId: match[1],
		pageIndex: Number(match[2]),
		language: match[3],
		voiceStyle: match[4]
	};
}
function base64ToAudioBlob(base64, mimeType = "audio/wav") {
	const clean = base64.includes(",") ? base64.split(",")[1] : base64;
	const binary = atob(clean);
	const len = binary.length;
	const bytes = new Uint8Array(len);
	for (let i = 0; i < len; i++) bytes[i] = binary.charCodeAt(i);
	return new Blob([bytes], { type: mimeType });
}
function formatAudioCacheSizeMb(bytes) {
	if (!Number.isFinite(bytes) || bytes <= 0) return "0.0 MB";
	const mb = bytes / 1048576;
	if (mb < .1) return "<0.1 MB";
	return `${mb.toFixed(1)} MB`;
}
async function computeBytesSha256Hex(bytes) {
	try {
		if (typeof crypto !== "undefined" && crypto.subtle?.digest) {
			const digest = await crypto.subtle.digest("SHA-256", bytes.buffer);
			return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, "0")).join("");
		}
	} catch {}
	let h1 = 2166136261 ^ bytes.length;
	for (let i = 0; i < bytes.length; i++) h1 = Math.imul(h1 ^ bytes[i], 16777619);
	return `fnv_${(h1 >>> 0).toString(16).padStart(8, "0")}`;
}
/**
* Verifies downloaded or cached audio blobs are real non-empty audio containers (WAV/MP3/OGG/WebM/AAC)
* rather than truncated fragments, empty payloads, or disguised HTML/JSON error pages.
*/
async function verifyAudioBlobIntegrity(blob, expectedChecksum) {
	if (!blob || blob.size < 44) return {
		valid: false,
		reason: `Audio file is empty or truncated (${blob?.size ?? 0} bytes).`
	};
	let bytes;
	try {
		const ab = await blob.arrayBuffer();
		bytes = new Uint8Array(ab);
	} catch {
		return {
			valid: false,
			reason: "Unable to read audio bytes from storage."
		};
	}
	if (bytes.length < 44) return {
		valid: false,
		reason: "Audio payload shorter than valid media header."
	};
	const asciiHead = String.fromCharCode(...Array.from(bytes.slice(0, 32))).trimStart().toLowerCase();
	if (asciiHead.startsWith("<!doctype") || asciiHead.startsWith("<html") || asciiHead.startsWith("{\"ok\":false") || asciiHead.startsWith("{\"error\"")) return {
		valid: false,
		reason: "Corrupted payload: server HTML/JSON error saved instead of audio."
	};
	const isRiffWave = bytes[0] === 82 && bytes[1] === 73 && bytes[2] === 70 && bytes[3] === 70 && bytes[8] === 87 && bytes[9] === 65 && bytes[10] === 86 && bytes[11] === 69;
	const isId3 = bytes[0] === 73 && bytes[1] === 68 && bytes[2] === 51;
	const isMp3Sync = bytes[0] === 255 && (bytes[1] & 224) === 224;
	const isOgg = bytes[0] === 79 && bytes[1] === 103 && bytes[2] === 103 && bytes[3] === 83;
	const isFlac = bytes[0] === 102 && bytes[1] === 76 && bytes[2] === 97 && bytes[3] === 67;
	const isWebm = bytes[0] === 26 && bytes[1] === 69 && bytes[2] === 223 && bytes[3] === 163;
	const isMp4Audio = bytes[4] === 102 && bytes[5] === 116 && bytes[6] === 121 && bytes[7] === 112;
	if (!isRiffWave && !isId3 && !isMp3Sync && !isOgg && !isFlac && !isWebm && !isMp4Audio) return {
		valid: false,
		reason: "Unrecognized or corrupted audio container signature."
	};
	const checksumSha256 = await computeBytesSha256Hex(bytes);
	if (expectedChecksum && expectedChecksum !== checksumSha256) return {
		valid: false,
		reason: "Audio SHA-256 checksum mismatch (file corrupted on disk)."
	};
	return {
		valid: true,
		checksumSha256
	};
}
var persistentRequested = false;
async function requestPersistentAudioStorage() {
	if (persistentRequested) return true;
	persistentRequested = true;
	try {
		if (typeof navigator !== "undefined" && navigator.storage?.persist) return await navigator.storage.persist();
	} catch {}
	return false;
}
function openStudioAudioDatabase() {
	return new Promise((resolve, reject) => {
		if (typeof indexedDB === "undefined") {
			reject(/* @__PURE__ */ new Error("IndexedDB unavailable"));
			return;
		}
		const req = indexedDB.open(STUDIO_AUDIO_DB_NAME, 1);
		req.onupgradeneeded = () => {
			const db = req.result;
			if (!db.objectStoreNames.contains("story_audio")) db.createObjectStore(STORE_STORY_AUDIO, { keyPath: "key" });
			if (!db.objectStoreNames.contains("qaida_audio")) db.createObjectStore(STORE_QAIDA_AUDIO, { keyPath: "key" });
			if (!db.objectStoreNames.contains("wbw_audio")) db.createObjectStore(STORE_WBW_AUDIO, { keyPath: "key" });
		};
		req.onsuccess = () => resolve(req.result);
		req.onerror = () => reject(req.error || /* @__PURE__ */ new Error("Failed to open studio audio DB"));
	});
}
async function getCachedStoryAudioRecord(key) {
	try {
		const db = await openStudioAudioDatabase();
		const rec = await new Promise((resolve, reject) => {
			const req = db.transaction(STORE_STORY_AUDIO, "readonly").objectStore(STORE_STORY_AUDIO).get(key);
			req.onsuccess = () => resolve(req.result || null);
			req.onerror = () => reject(req.error);
		});
		db.close();
		if (!rec?.blob) return null;
		if (!(await verifyAudioBlobIntegrity(rec.blob, rec.checksumSha256)).valid) {
			await deleteStoryAudioFromCache(key);
			return null;
		}
		return rec;
	} catch {
		return null;
	}
}
async function putCachedStoryAudioRecord(key, blob) {
	try {
		const integrity = await verifyAudioBlobIntegrity(blob);
		if (!integrity.valid) return false;
		const db = await openStudioAudioDatabase();
		const record = {
			key,
			mimeType: blob.type || "audio/wav",
			blob,
			savedAtIso: (/* @__PURE__ */ new Date()).toISOString(),
			bytes: blob.size,
			checksumSha256: integrity.checksumSha256,
			contentVersion: "v1"
		};
		await new Promise((resolve, reject) => {
			const tx = db.transaction(STORE_STORY_AUDIO, "readwrite");
			tx.objectStore(STORE_STORY_AUDIO).put(record);
			tx.oncomplete = () => resolve();
			tx.onerror = () => reject(tx.error);
			tx.onabort = () => reject(tx.error || /* @__PURE__ */ new Error("Audio cache write aborted"));
		});
		db.close();
		return true;
	} catch {
		return false;
	}
}
async function deleteStoryAudioFromCache(key) {
	try {
		const db = await openStudioAudioDatabase();
		await new Promise((resolve, reject) => {
			const tx = db.transaction(STORE_STORY_AUDIO, "readwrite");
			tx.objectStore(STORE_STORY_AUDIO).delete(key);
			tx.oncomplete = () => resolve();
			tx.onerror = () => reject(tx.error);
		});
		db.close();
	} catch {}
}
async function clearAllCachedStoryAudio() {
	try {
		const db = await openStudioAudioDatabase();
		await new Promise((resolve, reject) => {
			const tx = db.transaction(STORE_STORY_AUDIO, "readwrite");
			tx.objectStore(STORE_STORY_AUDIO).clear();
			tx.oncomplete = () => resolve();
			tx.onerror = () => reject(tx.error);
		});
		db.close();
	} catch {}
}
async function listAllCachedStoryAudioMetadata() {
	try {
		const db = await openStudioAudioDatabase();
		const items = await new Promise((resolve, reject) => {
			const result = [];
			const req = db.transaction(STORE_STORY_AUDIO, "readonly").objectStore(STORE_STORY_AUDIO).openCursor();
			req.onsuccess = () => {
				const cursor = req.result;
				if (!cursor) {
					resolve(result);
					return;
				}
				const rec = cursor.value;
				const parsed = parseStoryAudioCacheKey(String(rec?.key || ""));
				if (parsed && rec?.blob && rec.blob.size >= 44) result.push({
					key: rec.key,
					storyId: parsed.storyId,
					pageIndex: parsed.pageIndex,
					language: parsed.language,
					voiceStyle: parsed.voiceStyle,
					bytes: Number(rec.bytes) || rec.blob.size,
					savedAtIso: rec.savedAtIso || "",
					checksumSha256: rec.checksumSha256,
					contentVersion: rec.contentVersion || "v1"
				});
				cursor.continue();
			};
			req.onerror = () => reject(req.error);
		});
		db.close();
		return items;
	} catch {
		return [];
	}
}
async function getStoryLibraryCacheSummary(params) {
	const metadata = await listAllCachedStoryAudioMetadata();
	const cachedByExactKey = /* @__PURE__ */ new Map();
	let totalBytes = 0;
	for (const item of metadata) {
		totalBytes += item.bytes;
		if (item.language === params.language && item.voiceStyle === params.voiceStyle) cachedByExactKey.set(item.key, item.bytes);
	}
	let totalPages = 0;
	let cachedPagesCount = 0;
	let cachedStoriesCount = 0;
	let partiallyCachedStoriesCount = 0;
	const storyStatusMap = {};
	for (const story of params.stories) {
		const pageCount = (story.localizedPages?.[params.language] || story.pages).length;
		let storyCachedPages = 0;
		for (let idx = 0; idx < pageCount; idx++) {
			totalPages += 1;
			const key = buildStoryAudioCacheKey(story.id, idx, params.language, params.voiceStyle);
			if (cachedByExactKey.has(key)) {
				cachedPagesCount += 1;
				storyCachedPages += 1;
			}
		}
		const isFullyCached = pageCount > 0 && storyCachedPages >= pageCount;
		if (isFullyCached) cachedStoriesCount += 1;
		else if (storyCachedPages > 0) partiallyCachedStoriesCount += 1;
		storyStatusMap[story.id] = {
			cachedPages: storyCachedPages,
			totalPages: pageCount,
			isFullyCached
		};
	}
	return {
		totalStories: params.stories.length,
		totalPages,
		cachedStoriesCount,
		partiallyCachedStoriesCount,
		cachedPagesCount,
		totalBytes,
		storyStatusMap
	};
}
function sleepWithAbort(ms, signal) {
	return new Promise((resolve, reject) => {
		if (signal?.aborted) {
			reject(Object.assign(/* @__PURE__ */ new Error("Aborted"), { name: "AbortError" }));
			return;
		}
		const timer = setTimeout(() => {
			signal?.removeEventListener("abort", onAbort);
			resolve();
		}, ms);
		const onAbort = () => {
			clearTimeout(timer);
			reject(Object.assign(/* @__PURE__ */ new Error("Aborted"), { name: "AbortError" }));
		};
		signal?.addEventListener("abort", onAbort, { once: true });
	});
}
/**
* Resolves human-voice WAV audio for a story page strictly via IndexedDB + /api/ai/story-audio.
* NEVER triggers or falls back to window.speechSynthesis TTS.
*/
async function resolveStoryPageHumanAudio(params) {
	const primaryKey = buildStoryAudioCacheKey(params.storyId, params.pageIndex, params.language, params.voiceStyle);
	const cachedPrimary = await getCachedStoryAudioRecord(primaryKey);
	if (cachedPrimary?.blob && cachedPrimary.blob.size > 0) return {
		ok: true,
		blobUrl: params.skipBlobUrl ? void 0 : URL.createObjectURL(cachedPrimary.blob),
		fromCache: true,
		voiceStyleUsed: params.voiceStyle
	};
	const alternatePersona = params.voiceStyle === "storyteller" ? "teacher" : "storyteller";
	const cachedAlternate = await getCachedStoryAudioRecord(buildStoryAudioCacheKey(params.storyId, params.pageIndex, params.language, alternatePersona));
	if (cachedAlternate?.blob && cachedAlternate.blob.size > 0) return {
		ok: true,
		blobUrl: params.skipBlobUrl ? void 0 : URL.createObjectURL(cachedAlternate.blob),
		fromCache: true,
		voiceStyleUsed: alternatePersona
	};
	if (typeof navigator !== "undefined" && navigator.onLine === false) return {
		ok: false,
		offlineUncached: true,
		error: "You are offline and this story page has not been saved yet. Connect once and tap \"Save Offline\" to hear the human storyteller offline."
	};
	const endpoint = resolveApiEndpoint("/api/ai/story-audio");
	const maxAttempts = 3;
	let lastError = "Studio Storyteller audio is temporarily unavailable.";
	for (let attempt = 0; attempt < maxAttempts; attempt++) {
		if (params.signal?.aborted) return {
			ok: false,
			error: "Cancelled"
		};
		try {
			const res = await fetch(endpoint, {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				signal: params.signal,
				body: JSON.stringify({
					storyId: params.storyId,
					pageIndex: params.pageIndex,
					text: params.text,
					language: params.language,
					voiceStyle: params.voiceStyle
				})
			});
			const data = await res.json().catch(() => ({}));
			if (res.ok && data.ok && data.base64Audio) {
				const wavBlob = base64ToAudioBlob(data.base64Audio, data.mimeType || "audio/wav");
				const check = await verifyAudioBlobIntegrity(wavBlob);
				if (check.valid) {
					await requestPersistentAudioStorage();
					await putCachedStoryAudioRecord(primaryKey, wavBlob);
					return {
						ok: true,
						blobUrl: params.skipBlobUrl ? void 0 : URL.createObjectURL(wavBlob),
						fromCache: false,
						voiceStyleUsed: params.voiceStyle
					};
				}
				return {
					ok: false,
					offlineUncached: false,
					error: check.reason || "Downloaded story audio failed integrity verification."
				};
			}
			lastError = data.error || `Story audio server returned ${res.status}.`;
			if (!(res.status === 429 || res.status >= 500) || attempt === 2) return {
				ok: false,
				offlineUncached: false,
				error: lastError
			};
			await sleepWithAbort(attempt === 0 ? 550 : 1400, params.signal);
		} catch (err) {
			if (err instanceof Error && err.name === "AbortError") return {
				ok: false,
				error: "Cancelled"
			};
			lastError = "Unable to reach Studio voice service. Connect to internet once to save this story offline.";
			if (attempt === 2) return {
				ok: false,
				offlineUncached: true,
				error: lastError
			};
			try {
				await sleepWithAbort(attempt === 0 ? 550 : 1400, params.signal);
			} catch {
				return {
					ok: false,
					error: "Cancelled"
				};
			}
		}
	}
	return {
		ok: false,
		offlineUncached: true,
		error: lastError
	};
}
function buildStoryPrefetchTasks(params) {
	const tasks = [];
	for (const story of params.stories) {
		const pages = story.localizedPages?.[params.language] || story.pages;
		const title = story.localizedTitles?.[params.language] || story.title;
		pages.forEach((text, pageIndex) => {
			tasks.push({
				storyId: story.id,
				storyTitle: title,
				pageIndex,
				text,
				language: params.language,
				voiceStyle: params.voiceStyle,
				cacheKey: buildStoryAudioCacheKey(story.id, pageIndex, params.language, params.voiceStyle)
			});
		});
	}
	return tasks;
}
var PREFETCH_CONCURRENCY = 2;
var StoryAudioPrefetchManager = class {
	constructor() {
		this.state = {
			status: "idle",
			scope: null,
			language: null,
			voiceStyle: null,
			totalTasks: 0,
			completedTasks: 0,
			skippedCachedTasks: 0,
			failedTasks: 0,
			currentStoryTitle: "",
			currentPageIndex: 0,
			lastError: null
		};
		this.listeners = /* @__PURE__ */ new Set();
		this.abortController = null;
		this.isPaused = false;
		this.pauseWaiters = [];
		this.activeRunId = 0;
	}
	getState() {
		return { ...this.state };
	}
	subscribe(listener) {
		this.listeners.add(listener);
		listener(this.getState());
		return () => {
			this.listeners.delete(listener);
		};
	}
	emit(patch) {
		this.state = {
			...this.state,
			...patch
		};
		const snapshot = this.getState();
		this.listeners.forEach((fn) => fn(snapshot));
	}
	pausePrefetch() {
		if (this.state.status !== "running") return;
		this.isPaused = true;
		this.emit({ status: "paused" });
	}
	resumePrefetch() {
		if (this.state.status !== "paused") return;
		this.isPaused = false;
		this.emit({
			status: "running",
			lastError: null
		});
		this.pauseWaiters.splice(0).forEach((wake) => wake());
	}
	cancelPrefetch() {
		this.activeRunId += 1;
		this.isPaused = false;
		this.abortController?.abort();
		this.abortController = null;
		this.pauseWaiters.splice(0).forEach((wake) => wake());
		this.emit({ status: "cancelled" });
	}
	async waitIfPaused(runId) {
		while (this.isPaused && runId === this.activeRunId) await new Promise((resolve) => {
			this.pauseWaiters.push(resolve);
		});
		return runId === this.activeRunId;
	}
	async startPrefetch(params) {
		this.cancelPrefetch();
		const runId = ++this.activeRunId;
		this.isPaused = false;
		const controller = new AbortController();
		this.abortController = controller;
		await requestPersistentAudioStorage();
		const allTasks = buildStoryPrefetchTasks({
			stories: params.stories,
			language: params.language,
			voiceStyle: params.voiceStyle
		});
		const cachedRecords = await listAllCachedStoryAudioMetadata();
		const existingKeys = new Set(cachedRecords.map((r) => r.key));
		const pendingTasks = [];
		let skippedCachedTasks = 0;
		for (const task of allTasks) if (existingKeys.has(task.cacheKey)) skippedCachedTasks += 1;
		else pendingTasks.push(task);
		this.emit({
			status: pendingTasks.length === 0 ? "completed" : "running",
			scope: params.scope,
			language: params.language,
			voiceStyle: params.voiceStyle,
			totalTasks: allTasks.length,
			completedTasks: skippedCachedTasks,
			skippedCachedTasks,
			failedTasks: 0,
			currentStoryTitle: pendingTasks[0]?.storyTitle || allTasks[0]?.storyTitle || "",
			currentPageIndex: pendingTasks[0]?.pageIndex || 0,
			lastError: null
		});
		if (pendingTasks.length === 0) return this.getState();
		if (typeof navigator !== "undefined" && navigator.onLine === false) {
			this.emit({
				status: "error",
				lastError: "You are offline. Connect to Wi-Fi or mobile data once to save remaining stories."
			});
			return this.getState();
		}
		let cursor = 0;
		const worker = async () => {
			while (runId === this.activeRunId && !controller.signal.aborted) {
				if (!await this.waitIfPaused(runId) || controller.signal.aborted) return;
				const nextIdx = cursor++;
				if (nextIdx >= pendingTasks.length) return;
				const task = pendingTasks[nextIdx];
				this.emit({
					currentStoryTitle: task.storyTitle,
					currentPageIndex: task.pageIndex
				});
				const res = await resolveStoryPageHumanAudio({
					storyId: task.storyId,
					pageIndex: task.pageIndex,
					text: task.text,
					language: task.language,
					voiceStyle: task.voiceStyle,
					signal: controller.signal,
					skipBlobUrl: true
				});
				if (runId !== this.activeRunId || controller.signal.aborted) return;
				if (res.ok) this.emit({ completedTasks: this.state.completedTasks + 1 });
				else {
					this.emit({
						failedTasks: this.state.failedTasks + 1,
						lastError: res.error || "Some pages could not be saved right now."
					});
					if (res.offlineUncached && typeof navigator !== "undefined" && navigator.onLine === false) {
						this.isPaused = true;
						this.emit({
							status: "paused",
							lastError: "Connection lost. Paused automatically — resume when online."
						});
					}
				}
				try {
					await sleepWithAbort(120, controller.signal);
				} catch {
					return;
				}
			}
		};
		const workers = Array.from({ length: Math.min(PREFETCH_CONCURRENCY, pendingTasks.length) }, () => worker());
		await Promise.all(workers);
		if (runId !== this.activeRunId) return this.getState();
		if (controller.signal.aborted) this.emit({ status: "cancelled" });
		else if (this.state.failedTasks > 0 && this.state.completedTasks < this.state.totalTasks) this.emit({ status: "error" });
		else this.emit({
			status: "completed",
			lastError: null
		});
		this.abortController = null;
		return this.getState();
	}
};
var storyAudioPrefetchManager = new StoryAudioPrefetchManager();
var inFlightLookaheadKeys = /* @__PURE__ */ new Set();
function isLookaheadPermitted() {
	if (typeof navigator === "undefined") return false;
	if (navigator.onLine === false) return false;
	if (navigator.connection?.saveData === true) return false;
	return true;
}
async function warmStoryPageSilently(params) {
	if (!isLookaheadPermitted()) return;
	const text = (params.story.localizedPages?.[params.language] || params.story.pages)[params.pageIndex];
	if (!text?.trim()) return;
	const key = buildStoryAudioCacheKey(params.story.id, params.pageIndex, params.language, params.voiceStyle);
	if (inFlightLookaheadKeys.has(key)) return;
	const existing = await getCachedStoryAudioRecord(key);
	if (existing?.blob && existing.blob.size > 0) return;
	inFlightLookaheadKeys.add(key);
	try {
		await resolveStoryPageHumanAudio({
			storyId: params.story.id,
			pageIndex: params.pageIndex,
			text,
			language: params.language,
			voiceStyle: params.voiceStyle,
			skipBlobUrl: true
		});
	} finally {
		inFlightLookaheadKeys.delete(key);
	}
}
function scheduleStoryReaderLookahead(params) {
	if (!isLookaheadPermitted()) return () => {};
	let cancelled = false;
	const storyIdx = params.stories.findIndex((s) => s.id === params.currentStoryId);
	if (storyIdx < 0) return () => {};
	const currentStory = params.stories[storyIdx];
	const currentPages = currentStory.localizedPages?.[params.language] || currentStory.pages;
	const queue = [];
	if (params.currentPageIndex + 1 < currentPages.length) queue.push({
		story: currentStory,
		pageIndex: params.currentPageIndex + 1
	});
	if (params.currentPageIndex + 2 < currentPages.length) queue.push({
		story: currentStory,
		pageIndex: params.currentPageIndex + 2
	});
	const nextStory = params.stories[storyIdx + 1];
	if (nextStory) queue.push({
		story: nextStory,
		pageIndex: 0
	});
	const timer = setTimeout(() => {
		(async () => {
			for (const item of queue) {
				if (cancelled || !isLookaheadPermitted()) return;
				await warmStoryPageSilently({
					story: item.story,
					pageIndex: item.pageIndex,
					language: params.language,
					voiceStyle: params.voiceStyle
				});
				if (!cancelled) params.onCachedUpdated?.();
			}
		})();
	}, 450);
	return () => {
		cancelled = true;
		clearTimeout(timer);
	};
}
function scheduleStarterStoriesWarmup(params) {
	if (!isLookaheadPermitted()) return () => {};
	let cancelled = false;
	const starterCount = Math.min(params.count ?? 2, params.stories.length);
	const targets = params.stories.slice(0, starterCount);
	const timer = setTimeout(() => {
		(async () => {
			for (const story of targets) {
				if (cancelled || !isLookaheadPermitted()) return;
				await warmStoryPageSilently({
					story,
					pageIndex: 0,
					language: params.language,
					voiceStyle: params.voiceStyle
				});
				if (!cancelled) params.onCachedUpdated?.();
			}
		})();
	}, 600);
	return () => {
		cancelled = true;
		clearTimeout(timer);
	};
}
// src/services/studioAudioAndTajweedService.ts
function buildQaidaSyllableCacheKey(arabicText) {
	return `qaida_syl:${arabicText.trim()}`;
}
function buildWbwAudioCacheKey(wbwWordPath) {
	return `wbw:${wbwWordPath.trim()}`;
}
function collectAllQaidaWbwPaths(lessons) {
	const seen = /* @__PURE__ */ new Set();
	const paths = [];
	for (const lesson of lessons) for (const tile of lesson.tiles) if (tile.wbwWordPath && !seen.has(tile.wbwWordPath)) {
		seen.add(tile.wbwWordPath);
		paths.push(tile.wbwWordPath);
	}
	return paths;
}
function base64ToBlob(base64, mimeType = "audio/wav") {
	return base64ToAudioBlob(base64, mimeType);
}
function blobToBase64(blob) {
	return new Promise((resolve, reject) => {
		const reader = new FileReader();
		reader.onloadend = () => {
			const result = typeof reader.result === "string" ? reader.result : "";
			const commaIdx = result.indexOf(",");
			resolve(commaIdx >= 0 ? result.slice(commaIdx + 1) : result);
		};
		reader.onerror = () => reject(reader.error || /* @__PURE__ */ new Error("Failed to encode audio blob"));
		reader.readAsDataURL(blob);
	});
}
async function deleteRecordFromStore(storeName, key) {
	try {
		const db = await openStudioAudioDatabase();
		await new Promise((resolve, reject) => {
			const tx = db.transaction(storeName, "readwrite");
			tx.objectStore(storeName).delete(key);
			tx.oncomplete = () => resolve();
			tx.onerror = () => reject(tx.error);
		});
		db.close();
	} catch {}
}
async function getRecordFromStore(storeName, key) {
	try {
		const db = await openStudioAudioDatabase();
		const record = await new Promise((resolve, reject) => {
			const req = db.transaction(storeName, "readonly").objectStore(storeName).get(key);
			req.onsuccess = () => resolve(req.result || null);
			req.onerror = () => reject(req.error);
		});
		db.close();
		if (!record?.blob) return null;
		if (!(await verifyAudioBlobIntegrity(record.blob, record.checksumSha256)).valid) {
			await deleteRecordFromStore(storeName, key);
			return null;
		}
		return record;
	} catch {
		return null;
	}
}
async function putRecordInStore(storeName, key, blob) {
	try {
		const integrity = await verifyAudioBlobIntegrity(blob);
		if (!integrity.valid) return false;
		const db = await openStudioAudioDatabase();
		const record = {
			key,
			mimeType: blob.type || "audio/wav",
			blob,
			savedAtIso: (/* @__PURE__ */ new Date()).toISOString(),
			bytes: blob.size,
			checksumSha256: integrity.checksumSha256,
			contentVersion: "v1"
		};
		await new Promise((resolve, reject) => {
			const tx = db.transaction(storeName, "readwrite");
			tx.objectStore(storeName).put(record);
			tx.oncomplete = () => resolve();
			tx.onerror = () => reject(tx.error);
			tx.onabort = () => reject(tx.error || /* @__PURE__ */ new Error("Audio write aborted"));
		});
		db.close();
		return true;
	} catch {
		return false;
	}
}
async function listKeysInStore(storeName) {
	try {
		const db = await openStudioAudioDatabase();
		const keys = await new Promise((resolve, reject) => {
			const req = db.transaction(storeName, "readonly").objectStore(storeName).getAllKeys();
			req.onsuccess = () => resolve(Array.isArray(req.result) ? req.result.map((k) => String(k)) : []);
			req.onerror = () => reject(req.error);
		});
		db.close();
		return keys;
	} catch {
		return [];
	}
}
async function fetchOrGetCachedStoryAudio(params) {
	return resolveStoryPageHumanAudio(params);
}
async function fetchOrGetCachedQaidaSyllable(params) {
	const key = buildQaidaSyllableCacheKey(params.arabicText);
	const cached = await getRecordFromStore(STORE_QAIDA_AUDIO, key);
	if (cached?.blob && cached.blob.size > 0) return {
		ok: true,
		blobUrl: URL.createObjectURL(cached.blob),
		fromCache: true
	};
	if (typeof navigator !== "undefined" && navigator.onLine === false) return {
		ok: false,
		error: "Offline — connect to the internet once to save Ustad Qaida syllable audio."
	};
	try {
		const res = await fetch(resolveApiEndpoint("/api/ai/qaida-syllable"), {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				arabicText: params.arabicText,
				label: params.label || ""
			})
		});
		const data = await res.json().catch(() => ({}));
		if (!res.ok || !data.ok || !data.base64Audio) return {
			ok: false,
			error: data.error || "Qaida Studio syllable audio unavailable."
		};
		const wavBlob = base64ToBlob(data.base64Audio, data.mimeType || "audio/wav");
		if (!await putRecordInStore("qaida_audio", key, wavBlob)) return {
			ok: false,
			error: "Downloaded Qaida audio failed integrity check."
		};
		return {
			ok: true,
			blobUrl: URL.createObjectURL(wavBlob),
			fromCache: false
		};
	} catch {
		return {
			ok: false,
			error: "Offline — Qaida syllable not cached yet."
		};
	}
}
async function getOfflineQaidaWbwStatus(wbwPaths) {
	const existingKeys = new Set(await listKeysInStore(STORE_WBW_AUDIO));
	let cachedCount = 0;
	for (const path of wbwPaths) if (existingKeys.has(buildWbwAudioCacheKey(path))) cachedCount += 1;
	return {
		cachedCount,
		totalCount: wbwPaths.length
	};
}
async function resolveWbwAudioUrlOrCached(wbwWordPath) {
	const cached = await getRecordFromStore(STORE_WBW_AUDIO, buildWbwAudioCacheKey(wbwWordPath));
	if (cached?.blob && cached.blob.size > 0) return {
		url: URL.createObjectURL(cached.blob),
		isOfflineCached: true
	};
	if (typeof navigator !== "undefined" && navigator.onLine === false) return {
		url: "",
		isOfflineCached: false,
		offlineUncached: true,
		error: "Offline — download the Qaida Word-by-Word Audio Pack to listen without internet."
	};
	return {
		url: `https://audio.qurancdn.com/${wbwWordPath}`,
		isOfflineCached: false
	};
}
async function downloadQaidaOfflineWbwPack(params) {
	const existingKeys = new Set(await listKeysInStore(STORE_WBW_AUDIO));
	let completed = 0;
	const total = params.wbwPaths.length;
	for (const wbwPath of params.wbwPaths) {
		if (params.signal?.aborted) return {
			ok: false,
			completed,
			total,
			error: "Download cancelled."
		};
		const key = buildWbwAudioCacheKey(wbwPath);
		if (existingKeys.has(key)) {
			completed += 1;
			params.onProgress?.({
				completed,
				total
			});
			continue;
		}
		try {
			const response = await fetch(`https://audio.qurancdn.com/${wbwPath}`, { signal: params.signal });
			if (!response.ok) return {
				ok: false,
				completed,
				total,
				error: `Could not fetch Qari word clip (${response.status}).`
			};
			if (!await putRecordInStore("wbw_audio", key, await response.blob())) return {
				ok: false,
				completed,
				total,
				error: `Downloaded Qari word clip failed integrity check (${wbwPath}).`
			};
			completed += 1;
			params.onProgress?.({
				completed,
				total
			});
		} catch {
			return {
				ok: false,
				completed,
				total,
				error: "Network error while saving offline Qaida Qari word audio."
			};
		}
	}
	return {
		ok: true,
		completed,
		total
	};
}
async function analyzeRecitationWithAiTajweed(params) {
	if (typeof navigator !== "undefined" && navigator.onLine === false) return {
		ok: false,
		error: "You appear to be offline. Live AI Tajweed & Harakat analysis requires an internet connection."
	};
	if (!params.audioBlob || params.audioBlob.size < 256) return {
		ok: false,
		error: "Recording is too short. Please hold/record your recitation clearly for at least 1 second."
	};
	try {
		const audioBase64 = await blobToBase64(params.audioBlob);
		const res = await fetch(resolveApiEndpoint("/api/ai/tajweed-check"), {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				audioBase64,
				mimeType: params.audioBlob.type || "audio/webm",
				targetArabic: params.targetArabic,
				targetTransliteration: params.targetTransliteration || "",
				uiLanguage: params.uiLanguage,
				mode: params.mode
			})
		});
		const data = await res.json().catch(() => ({}));
		if (!res.ok || !data.ok || !data.result) return {
			ok: false,
			error: data.error || "AI Tajweed Coach is unavailable right now. Check your internet connection."
		};
		const r = data.result;
		return {
			ok: true,
			result: {
				overallScore: Math.max(0, Math.min(100, Math.round(Number(r.overallScore) || 0))),
				accuracyLabel: String(r.accuracyLabel || "Reviewed"),
				transcriptArabic: String(r.transcriptArabic || ""),
				feedbackSummary: String(r.feedbackSummary || ""),
				makhrajTip: String(r.makhrajTip || ""),
				wordFeedback: Array.isArray(r.wordFeedback) ? r.wordFeedback.map((w) => ({
					word: String(w.word || ""),
					status: w.status === "correct" || w.status === "harakat_issue" || w.status === "makhraj_issue" || w.status === "missed" ? w.status : "correct",
					note: String(w.note || "")
				})) : []
			}
		};
	} catch {
		return {
			ok: false,
			error: "You appear to be offline. Live AI Tajweed & Harakat analysis requires internet."
		};
	}
}
export { verifyAudioBlobIntegrity as S, resolveApiEndpoint as _, fetchOrGetCachedQaidaSyllable as a, scheduleStoryReaderLookahead as b, resolveWbwAudioUrlOrCached as c, buildStoryAudioCacheKey as d, clearAllCachedStoryAudio as f, openStudioAudioDatabase as g, listAllCachedStoryAudioMetadata as h, downloadQaidaOfflineWbwPack as i, STORE_QAIDA_AUDIO as l, getStoryLibraryCacheSummary as m, blobToBase64 as n, fetchOrGetCachedStoryAudio as o, formatAudioCacheSizeMb as p, collectAllQaidaWbwPaths as r, getOfflineQaidaWbwStatus as s, analyzeRecitationWithAiTajweed as t, STORE_WBW_AUDIO as u, resolveStoryPageHumanAudio as v, storyAudioPrefetchManager as x, scheduleStarterStoriesWarmup as y };
