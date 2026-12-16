import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { n as require_react_dom } from "./vendor-react-CypS38ZO.js";
import { Lt as CircleCheck, W as Moon, Yt as BookOpen, a as VolumeX, d as Trophy, et as LoaderCircle, in as ArrowLeft, kt as Crown, o as Volume2, on as require_react, rn as ArrowRight, t as X, ut as Heart, x as Sparkles, y as Star } from "./vendor-icons-DYPQno8Q.js";
import { a as require_jsx_runtime, i as AnimatePresence, r as useReducedMotion, t as motion } from "./vendor-motion-DHL9Z7D6.js";
import { p as EXPANDED_KIDS_STORIES } from "./data-islamic-content-Ri1lmftv.js";
import { Dt as useAudioManager, Et as audioManager, g as loadLocalOnboardingProfile, gt as triggerSelectionHaptic, h as inferAgeBandFromAge, m as evaluateMissedDayKindness, mt as triggerLightHaptic, pt as triggerAdventureMilestoneHaptic } from "./index-XQOItMCL.js";
import { E as FlagshipHeaderBackdrop, T as playGentleCelebrationChime, r as playKidsStudioHumanNarration } from "./realHumanArabicAudioService-Br0PZSTj.js";
import { n as NOORANI_QAIDA_COURSE_LESSONS } from "./nooraniQaidaCourse-DdAqOF7e.js";
// src/services/qaidaTracingStore.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_react_dom = require_react_dom();
var import_jsx_runtime = require_jsx_runtime();
var QAIDA_MASTERY_STORE_KEY = "ilmizo_qaida_local_mastery_v1";
function readAllMasteryMap() {
	if (typeof localStorage === "undefined") return {};
	try {
		const raw = localStorage.getItem(QAIDA_MASTERY_STORE_KEY);
		if (!raw) return {};
		const parsed = JSON.parse(raw);
		return parsed && typeof parsed === "object" ? parsed : {};
	} catch {
		return {};
	}
}
function writeAllMasteryMap(map) {
	if (typeof localStorage === "undefined") return;
	try {
		localStorage.setItem(QAIDA_MASTERY_STORE_KEY, JSON.stringify(map));
	} catch {}
}
function loadChildQaidaMastery(childId) {
	const entry = readAllMasteryMap()[childId];
	if (!entry) return {
		tracingByLetterId: {},
		mistakes: []
	};
	return {
		tracingByLetterId: entry.tracingByLetterId || {},
		mistakes: Array.isArray(entry.mistakes) ? entry.mistakes : []
	};
}
function saveChildLetterTracingProgress(params) {
	const all = readAllMasteryMap();
	const current = all[params.childId] || {
		tracingByLetterId: {},
		mistakes: []
	};
	const existing = current.tracingByLetterId[params.letterId];
	current.tracingByLetterId[params.letterId] = {
		letterId: params.letterId,
		letterArabic: params.letterArabic,
		letterName: params.letterName,
		tracedCount: (existing?.tracedCount || 0) + 1,
		bestCoveragePercent: Math.max(existing?.bestCoveragePercent || 0, params.coveragePercent),
		lastTracedIso: (/* @__PURE__ */ new Date()).toISOString()
	};
	all[params.childId] = current;
	writeAllMasteryMap(all);
	return current;
}
function recordChildQaidaMistake(params) {
	const all = readAllMasteryMap();
	const current = all[params.childId] || {
		tracingByLetterId: {},
		mistakes: []
	};
	const mistakeId = `${params.lessonId}::${params.arabicText}`;
	const existingIdx = current.mistakes.findIndex((m) => m.id === mistakeId);
	if (existingIdx >= 0) {
		const prev = current.mistakes[existingIdx];
		current.mistakes[existingIdx] = {
			...prev,
			missCount: prev.missCount + 1,
			lastMissedIso: (/* @__PURE__ */ new Date()).toISOString(),
			resolved: false
		};
	} else current.mistakes.unshift({
		id: mistakeId,
		lessonId: params.lessonId,
		lessonNumber: params.lessonNumber,
		arabicText: params.arabicText,
		label: params.label,
		missCount: 1,
		lastMissedIso: (/* @__PURE__ */ new Date()).toISOString(),
		resolved: false
	});
	current.mistakes = current.mistakes.slice(0, 24);
	all[params.childId] = current;
	writeAllMasteryMap(all);
	return current;
}
function markChildQaidaMistakeResolved(childId, mistakeId) {
	const all = readAllMasteryMap();
	const current = all[childId] || {
		tracingByLetterId: {},
		mistakes: []
	};
	current.mistakes = current.mistakes.map((m) => m.id === mistakeId ? {
		...m,
		resolved: true
	} : m);
	all[childId] = current;
	writeAllMasteryMap(all);
	return current;
}
function getActiveQaidaRevisionRecommendations(childId, limit = 4) {
	return loadChildQaidaMastery(childId).mistakes.filter((m) => !m.resolved).sort((a, b) => b.missCount - a.missCount).slice(0, limit);
}
/**
* Provides clear RTL calligraphy start & end anchor guidance for Arabic letters
* so young learners learn proper top-to-bottom / right-to-left writing direction.
*/
function getArabicLetterStrokeGuide(letterArabic) {
	const verticalTopDown = /* @__PURE__ */ new Set([
		"ا",
		"ل",
		"ط",
		"ظ",
		"ك"
	]);
	const rightBowls = /* @__PURE__ */ new Set([
		"ب",
		"ت",
		"ث",
		"ن",
		"ف",
		"ق",
		"س",
		"ش",
		"ص",
		"ض",
		"ي"
	]);
	const archRightToLeft = /* @__PURE__ */ new Set([
		"ج",
		"ح",
		"خ",
		"ع",
		"غ"
	]);
	const curvedDescenders = /* @__PURE__ */ new Set([
		"د",
		"ذ",
		"ر",
		"ز",
		"و",
		"م",
		"ه"
	]);
	if (verticalTopDown.has(letterArabic)) return {
		startX: .52,
		startY: .24,
		endX: .48,
		endY: .72,
		directionHint: "Start at the top dot and glide straight down"
	};
	if (rightBowls.has(letterArabic)) return {
		startX: .66,
		startY: .46,
		endX: .34,
		endY: .52,
		directionHint: "Start on the right dot and sweep smoothly to the left"
	};
	if (archRightToLeft.has(letterArabic)) return {
		startX: .58,
		startY: .34,
		endX: .44,
		endY: .72,
		directionHint: "Trace the top crest right-to-left, then curve gently down"
	};
	if (curvedDescenders.has(letterArabic)) return {
		startX: .58,
		startY: .38,
		endX: .38,
		endY: .68,
		directionHint: "Start upper-right and curve smoothly down toward the left"
	};
	return {
		startX: .62,
		startY: .4,
		endX: .38,
		endY: .62,
		directionHint: "Start at the emerald dot (1) and trace smoothly right to left"
	};
}
// src/components/kids/QuestStarsShowerCelebration.tsx
var CELEBRATION_PALETTE = [
	"#F59E0B",
	"#FDE047",
	"#22C55E",
	"#34D399",
	"#14532D",
	"#38BDF8",
	"#FB7185",
	"#FEF08A"
];
var STAR_PALETTE = [
	"#F59E0B",
	"#FDE047",
	"#FBBF24",
	"#FEF08A",
	"#34D399"
];
function seededUnit(seed) {
	const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
	return x - Math.floor(x);
}
/**
* Deterministically builds a playful multi-layer mix of falling golden stars,
* Islamic 8-point geometric stars, crescents, and twin confetti cannons.
*/
function generateCelebrationParticles(burstId, intensity = "step") {
	const showerCount = intensity === "grand" ? 28 : 16;
	const cannonPerSide = intensity === "grand" ? 14 : 8;
	const particles = [];
	for (let i = 0; i < showerCount; i++) {
		const baseSeed = burstId * 97 + i * 13 + 7;
		const u1 = seededUnit(baseSeed);
		const u2 = seededUnit(baseSeed + 1);
		const u3 = seededUnit(baseSeed + 2);
		const u4 = seededUnit(baseSeed + 3);
		const shape = (i % 5 === 0 ? ["rub_star"] : i % 7 === 0 ? ["crescent"] : i % 3 === 0 ? ["confetti"] : ["star"])[0];
		const isStarLike = shape === "star" || shape === "rub_star" || shape === "crescent";
		const spreadSlot = (i + .5) / showerCount * 92 + 4;
		const jitter = (u1 - .5) * 6;
		const startXPercent = Math.max(3, Math.min(97, spreadSlot + jitter));
		particles.push({
			id: `shower-${burstId}-${i}`,
			layer: "shower",
			shape,
			color: isStarLike ? STAR_PALETTE[i % STAR_PALETTE.length] : CELEBRATION_PALETTE[i % CELEBRATION_PALETTE.length],
			size: isStarLike ? 16 + Math.round(u2 * 14) : 10 + Math.round(u2 * 8),
			startXPercent,
			driftX: Math.round((u3 - .5) * 70),
			swayX: Math.round(18 + u4 * 26) * (i % 2 === 0 ? 1 : -1),
			peakYOffset: 0,
			endYVh: 108 + Math.round(u2 * 12),
			rotateStart: Math.round((u1 - .5) * 60),
			rotateEnd: Math.round((u3 > .5 ? 1 : -1) * (240 + u4 * 280)),
			delay: Number((u1 * (intensity === "grand" ? .65 : .42)).toFixed(2)),
			duration: Number((1.95 + u2 * 1.15).toFixed(2))
		});
	}
	const cannonShapes = [
		"ribbon",
		"confetti",
		"star",
		"diamond",
		"crescent"
	];
	["cannon_left", "cannon_right"].forEach((side, sideIdx) => {
		const dir = side === "cannon_left" ? 1 : -1;
		for (let i = 0; i < cannonPerSide; i++) {
			const baseSeed = burstId * 131 + sideIdx * 53 + i * 19 + 3;
			const u1 = seededUnit(baseSeed);
			const u2 = seededUnit(baseSeed + 1);
			const u3 = seededUnit(baseSeed + 2);
			const u4 = seededUnit(baseSeed + 3);
			const shape = cannonShapes[(i + sideIdx) % cannonShapes.length];
			particles.push({
				id: `${side}-${burstId}-${i}`,
				layer: side,
				shape,
				color: CELEBRATION_PALETTE[(i + sideIdx * 3) % CELEBRATION_PALETTE.length],
				size: shape === "star" || shape === "crescent" ? 15 + Math.round(u1 * 10) : 10 + Math.round(u1 * 7),
				startXPercent: side === "cannon_left" ? 8 + u2 * 12 : 80 + u2 * 12,
				driftX: Math.round(dir * (90 + u1 * 190)),
				swayX: Math.round(dir * (14 + u3 * 22)),
				peakYOffset: -Math.round(240 + u2 * 220),
				endYVh: 36,
				rotateStart: Math.round((u4 - .5) * 90),
				rotateEnd: Math.round(dir * (300 + u3 * 360)),
				delay: Number((.03 + u4 * .24).toFixed(2)),
				duration: Number((1.65 + u2 * .85).toFixed(2))
			});
		}
	});
	return particles;
}
var ParticleGlyph = ({ shape, color, size }) => {
	if (shape === "star") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
		width: size,
		height: size,
		viewBox: "0 0 24 24",
		"aria-hidden": "true",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M12 2.2l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17l-5.9 3.2 1.2-6.5L2.5 9.1l6.6-.9L12 2.2z",
			fill: color,
			stroke: "#FFFFFF",
			strokeWidth: "0.9",
			strokeLinejoin: "round"
		})
	});
	if (shape === "rub_star") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		width: size,
		height: size,
		viewBox: "0 0 24 24",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "5",
				y: "5",
				width: "14",
				height: "14",
				rx: "1.5",
				fill: color,
				opacity: "0.95"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "5",
				y: "5",
				width: "14",
				height: "14",
				rx: "1.5",
				transform: "rotate(45 12 12)",
				fill: color,
				stroke: "#FFFFFF",
				strokeWidth: "0.8"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "12",
				cy: "12",
				r: "2.4",
				fill: "#FFFFFF",
				opacity: "0.9"
			})
		]
	});
	if (shape === "crescent") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
		width: size,
		height: size,
		viewBox: "0 0 24 24",
		"aria-hidden": "true",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M16.8 14.9A7.2 7.2 0 0 1 9.1 7.2c0-1.4.4-2.7 1.1-3.8A8.2 8.2 0 1 0 20.6 13.8c-1.1.7-2.4 1.1-3.8 1.1z",
			fill: color
		})
	});
	if (shape === "ribbon") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		"aria-hidden": "true",
		className: "block rounded-full shadow-2xs",
		style: {
			width: Math.max(6, Math.round(size * .45)),
			height: Math.max(14, Math.round(size * 1.45)),
			backgroundColor: color
		}
	});
	if (shape === "diamond") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		"aria-hidden": "true",
		className: "block rounded-[2px]",
		style: {
			width: Math.max(8, Math.round(size * .72)),
			height: Math.max(8, Math.round(size * .72)),
			backgroundColor: color,
			transform: "rotate(45deg)"
		}
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		"aria-hidden": "true",
		className: "block rounded-[3px]",
		style: {
			width: Math.max(8, Math.round(size * .85)),
			height: Math.max(5, Math.round(size * .55)),
			backgroundColor: color
		}
	});
};
var QuestStarsShowerCelebration = ({ visible, burstId, intensity = "step", overlayOnly = false, title = "MashaAllah!", subtitle, starsEarned, autoDismissMs, onDismiss }) => {
	const prefersReducedMotion = useReducedMotion();
	const particles = (0, import_react.useMemo)(() => prefersReducedMotion ? [] : generateCelebrationParticles(burstId, intensity), [
		burstId,
		intensity,
		prefersReducedMotion
	]);
	(0, import_react.useEffect)(() => {
		if (!visible || !onDismiss) return;
		const ms = autoDismissMs ?? (intensity === "grand" ? 3800 : 2800);
		if (ms <= 0) return;
		const timer = window.setTimeout(() => {
			onDismiss();
		}, ms);
		return () => window.clearTimeout(timer);
	}, [
		visible,
		burstId,
		autoDismissMs,
		intensity,
		onDismiss
	]);
	(0, import_react.useEffect)(() => {
		if (!visible || overlayOnly || !onDismiss) return;
		const onKey = (e) => {
			if (e.key === "Escape") onDismiss();
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [
		visible,
		overlayOnly,
		onDismiss
	]);
	if (typeof document === "undefined") return null;
	return (0, import_react_dom.createPortal)(/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: visible && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
		role: "status",
		"aria-live": "polite",
		initial: { opacity: 0 },
		animate: { opacity: 1 },
		exit: { opacity: 0 },
		transition: { duration: .25 },
		className: `fixed inset-0 z-[120] overflow-hidden ${overlayOnly ? "pointer-events-none" : "pointer-events-auto flex items-center justify-center p-5"}`,
		children: [
			!overlayOnly && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				"aria-hidden": "true",
				onClick: onDismiss,
				initial: { opacity: 0 },
				animate: { opacity: 1 },
				exit: { opacity: 0 },
				className: "absolute inset-0 bg-[#072617]/45 backdrop-blur-[2px]"
			}),
			!prefersReducedMotion && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"aria-hidden": "true",
				className: "pointer-events-none absolute inset-0 overflow-hidden",
				children: particles.map((p) => {
					if (p.layer === "shower") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
						initial: {
							opacity: 0,
							x: 0,
							y: "-8vh",
							scale: .45,
							rotate: p.rotateStart
						},
						animate: {
							opacity: [
								0,
								1,
								1,
								.9,
								0
							],
							x: [
								0,
								p.swayX,
								-p.swayX * .65,
								p.driftX
							],
							y: [
								"-8vh",
								"30vh",
								"72vh",
								`${p.endYVh}vh`
							],
							scale: [
								.45,
								1.15,
								1,
								.85
							],
							rotate: [p.rotateStart, p.rotateEnd]
						},
						transition: {
							duration: p.duration,
							delay: p.delay,
							ease: [
								.22,
								.61,
								.36,
								1
							]
						},
						className: "absolute top-0 will-change-transform",
						style: { left: `${p.startXPercent}%` },
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ParticleGlyph, {
							shape: p.shape,
							color: p.color,
							size: p.size
						})
					}, p.id);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
						initial: {
							opacity: 0,
							x: 0,
							y: 0,
							scale: .35,
							rotate: p.rotateStart
						},
						animate: {
							opacity: [
								0,
								1,
								1,
								0
							],
							x: [
								0,
								p.driftX * .62,
								p.driftX + p.swayX
							],
							y: [
								0,
								p.peakYOffset,
								p.peakYOffset * .45 + 160
							],
							scale: [
								.35,
								1.2,
								1,
								.72
							],
							rotate: [p.rotateStart, p.rotateEnd]
						},
						transition: {
							duration: p.duration,
							delay: p.delay,
							ease: [
								.16,
								1,
								.3,
								1
							]
						},
						className: "absolute bottom-4 will-change-transform",
						style: { left: `${p.startXPercent}%` },
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ParticleGlyph, {
							shape: p.shape,
							color: p.color,
							size: p.size
						})
					}, p.id);
				})
			}),
			!overlayOnly && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
				initial: prefersReducedMotion ? { opacity: 0 } : {
					opacity: 0,
					scale: .78,
					y: 24
				},
				animate: prefersReducedMotion ? { opacity: 1 } : {
					opacity: 1,
					scale: 1,
					y: 0
				},
				exit: prefersReducedMotion ? { opacity: 0 } : {
					opacity: 0,
					scale: .9,
					y: 12
				},
				transition: prefersReducedMotion ? { duration: .16 } : {
					type: "spring",
					stiffness: 360,
					damping: 22
				},
				className: "relative z-10 w-full max-w-[330px] rounded-[28px] bg-gradient-to-b from-[#0E3F24] via-[#14532D] to-[#0B331E] border-2 border-[#DFB958] px-6 py-6 text-center text-white shadow-[0_24px_60px_rgba(6,36,20,0.55)]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative mx-auto mb-3 flex h-16 w-40 items-center justify-center",
						children: [
							!prefersReducedMotion && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
								"aria-hidden": "true",
								animate: { rotate: 360 },
								transition: {
									duration: 14,
									repeat: Infinity,
									ease: "linear"
								},
								className: "absolute h-20 w-20 rounded-full border-2 border-dashed border-[#FDE047]/40"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
								initial: prefersReducedMotion ? { opacity: 1 } : {
									scale: 0,
									rotate: -25
								},
								animate: {
									scale: 1,
									rotate: -14
								},
								transition: {
									delay: .08,
									type: "spring",
									stiffness: 420,
									damping: 16
								},
								className: "mr-1.5 text-[#FDE047] drop-shadow-sm",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "h-7 w-7 fill-current" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
								initial: prefersReducedMotion ? { opacity: 1 } : {
									scale: 0,
									y: 12
								},
								animate: {
									scale: 1,
									y: -4
								},
								transition: {
									delay: .14,
									type: "spring",
									stiffness: 380,
									damping: 14
								},
								className: "flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-b from-[#FDE073] via-[#F5B935] to-[#E5A31E] text-[#112A1E] shadow-lg ring-4 ring-[#FDE073]/30",
								children: intensity === "grand" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, { className: "h-7 w-7" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "h-8 w-8 fill-current" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
								initial: prefersReducedMotion ? { opacity: 1 } : {
									scale: 0,
									rotate: 25
								},
								animate: {
									scale: 1,
									rotate: 14
								},
								transition: {
									delay: .2,
									type: "spring",
									stiffness: 420,
									damping: 16
								},
								className: "ml-1.5 text-[#FDE047] drop-shadow-sm",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "h-7 w-7 fill-current" })
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-xl font-extrabold tracking-tight text-[#FEF08A]",
						children: title
					}),
					subtitle && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1.5 text-sm font-bold text-emerald-50/95 leading-snug",
						children: subtitle
					}),
					typeof starsEarned === "number" && starsEarned > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
						initial: prefersReducedMotion ? { opacity: 1 } : {
							scale: .7,
							opacity: 0
						},
						animate: {
							scale: 1,
							opacity: 1
						},
						transition: {
							delay: .22,
							type: "spring",
							stiffness: 400,
							damping: 18
						},
						className: "mt-3.5 inline-flex items-center gap-1.5 rounded-full bg-white/12 border border-[#FDE073]/55 px-4 py-1.5 text-sm font-extrabold text-[#FDE68A] tabular-nums",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-4 w-4 text-[#FDE047]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"+",
							starsEarned,
							" Stars Earned!"
						] })]
					}),
					onDismiss && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onDismiss,
						className: "mt-5 w-full min-h-[48px] rounded-2xl bg-gradient-to-b from-[#FDE073] via-[#F5B935] to-[#E5A31E] text-[#112A1E] font-extrabold text-sm shadow-md active:scale-[0.97] transition whitespace-nowrap",
						children: "Yay! Keep Going"
					})
				]
			})
		]
	}, `quest-stars-shower-${burstId}`) }), document.body);
};
var HERO_STORY_THEMES = [
	{
		id: "fear_of_dark",
		label: "Brave in the Dark",
		shortPrompt: "When nighttime shadows feel scary at bedtime",
		category: "Bedtime Peace",
		arabicAyah: "أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ",
		transliteration: "Ala bi-dhikrillahi tatma’innul-qulub",
		ayahRef: "Surah Ar-Ra’d 13:28",
		ayahMeaning: "Surely, in the remembrance of Allah do hearts find peace.",
		sunnahAction: "Cup your hands, recite Surah Al-Ikhlas, Al-Falaq & An-Nas, and blow gently before sleep.",
		parentWhisper: "Remind your child tonight: Allah never sleeps, and His mercy wraps our whole room like a warm blanket."
	},
	{
		id: "sharing_kindness",
		label: "Joy of Sharing Toys",
		shortPrompt: "When sharing with a sibling or friend feels hard",
		category: "Akhlaq",
		arabicAyah: "وَيُؤْثِرُونَ عَلَىٰ أَنفُسِهِمْ",
		transliteration: "Wa yu’thiruna ‘ala anfusihim",
		ayahRef: "Surah Al-Hashr 59:9",
		ayahMeaning: "They happily give preference to others over themselves.",
		sunnahAction: "Share one favorite toy or snack with a smile tomorrow and say Bismillah together.",
		parentWhisper: "Praise the effort, not perfection: \"I noticed how brave your heart was when you took turns today.\""
	},
	{
		id: "truthfulness",
		label: "Courage to Tell the Truth",
		shortPrompt: "Choosing honesty even after making a mistake",
		category: "Akhlaq",
		arabicAyah: "يَا أَيُّهَا الَّذِينَ آمَنُوا اتَّقُوا اللَّهَ وَكُونُوا مَعَ الصَّادِقِينَ",
		transliteration: "Ya ayyuhal-ladhina amanut-taqullaha wa kunu ma’as-sadiqin",
		ayahRef: "Surah At-Tawbah 9:119",
		ayahMeaning: "Be mindful of Allah and always stand with the truthful.",
		sunnahAction: "Say \"I will tell the truth even when it feels tiny-bit scary\" — just like Prophet Muhammad ﷺ, Al-Amin.",
		parentWhisper: "When your child admits a mistake honestly, hug them first so honesty always feels safe in your home."
	},
	{
		id: "first_fasting",
		label: "My Special Ramadan Fast",
		shortPrompt: "Feeling proud & patient during a child’s first fast",
		category: "Worship",
		arabicAyah: "يَا أَيُّهَا الَّذِينَ آمَنُوا كُتِبَ عَلَيْكُمُ الصِّيَامُ",
		transliteration: "Ya ayyuhal-ladhina amanu kutiba ‘alaykumus-siyam",
		ayahRef: "Surah Al-Baqarah 2:183",
		ayahMeaning: "Fasting was gifted to you so your hearts grow strong and close to Allah.",
		sunnahAction: "Make a sweet Dua right before breaking the fast with a date and water.",
		parentWhisper: "Celebrate half-day \"birdie fasts\" for younger children so Ramadan feels filled with love, never pressure."
	},
	{
		id: "anger_patience",
		label: "Cooling Down Angry Sparks",
		shortPrompt: "Calming big feelings using the Prophet’s ﷺ Sunnah",
		category: "Akhlaq",
		arabicAyah: "وَالْكَاظِمِينَ الْغَيْظَ وَالْعَافِينَ عَنِ النَّاسِ",
		transliteration: "Wal-kaziminal-ghayza wal-‘afina ‘anin-nas",
		ayahRef: "Surah Ali ‘Imran 3:134",
		ayahMeaning: "Allah loves those who hold back anger and forgive people kindly.",
		sunnahAction: "Say \"A’udhu billahi minash-shaytanir-rajim\", sit down, take 3 deep breaths, and sip cool water.",
		parentWhisper: "Model the Sunnah pause out loud when you feel frustrated — kids learn calm by watching Mom & Dad."
	},
	{
		id: "loving_parents",
		label: "Helping Mom & Dad with Love",
		shortPrompt: "Spreading Barakah at home with kind words & helping hands",
		category: "Akhlaq",
		arabicAyah: "رَّبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا",
		transliteration: "Rabbir-hamhuma kama rabbayani saghira",
		ayahRef: "Surah Al-Isra 17:24",
		ayahMeaning: "My Lord, shower mercy on my parents just as they cared for me when I was small.",
		sunnahAction: "Whisper this Dua for Mom and Dad after Salah and help tidy one corner of the house.",
		parentWhisper: "Tell your child one specific thing you love about their helpful heart before turning off the light."
	},
	{
		id: "waking_fajr",
		label: "Early Bird of Fajr Light",
		shortPrompt: "Loving early mornings and praying beside family",
		category: "Worship",
		arabicAyah: "إِنَّ قُرْآنَ الْفَجْرِ كَانَ مَشْهُودًا",
		transliteration: "Inna Qur’anal-Fajri kana mashhuda",
		ayahRef: "Surah Al-Isra 17:78",
		ayahMeaning: "Truly, the recitation of Fajr is witnessed by the angels of dawn.",
		sunnahAction: "Lay out your tiny prayer mat at night and say Alhamdulillah as soon as you open your eyes.",
		parentWhisper: "Keep Fajr cozy on weekends with warm milk or dates afterward so early mornings become a cherished memory."
	},
	{
		id: "school_identity",
		label: "Proud Young Muslim at School",
		shortPrompt: "Answering friends’ questions about Islam with kindness",
		category: "Confidence",
		arabicAyah: "وَمَنْ أَحْسَنُ قَوْلًا مِّمَّن دَعَا إِلَى اللَّهِ وَعَمِلَ صَالِحًا",
		transliteration: "Wa man ahsanu qawlan mimman da’a ilallahi wa ‘amila saliha",
		ayahRef: "Surah Fussilat 41:33",
		ayahMeaning: "Who speaks more beautifully than one who shares goodness and acts with kindness?",
		sunnahAction: "Greet classmates with a warm smile and feel proud saying Bismillah before your lunchbox.",
		parentWhisper: "Role-play friendly answers with your child at home so curiosity from friends feels exciting, never awkward."
	}
];
var HERO_STORIES_KEY = "ilmizo_hero_stories_v1";
function buildPersonalizedHeroStory(params) {
	const safeName = params.childName.trim() || "Ayaan";
	const theme = HERO_STORY_THEMES.find((t) => t.id === params.themeId) || HERO_STORY_THEMES[0];
	const helper = params.favoriteHelper?.trim() || "Mizo the Lantern Owl";
	const tpl = {
		fear_of_dark: {
			title: `${safeName} and the Lantern of Peace`,
			subtitle: `A cozy bedtime story for ${safeName}`,
			chapters: [
				{
					heading: "1. The Quiet Evening Window",
					text: `The golden sun tucked itself behind the hills, and silver stars blinked awake above ${safeName}’s bedroom window. As the hallway lamp dimmed, the shadow of the bookshelf looked tall like a giant giraffe, and ${safeName} pulled the quilt up to their chin.`
				},
				{
					heading: "2. A Gentle Reminder from the Heart",
					text: `Just then, ${safeName} remembered what Mom and Dad taught alongside ${helper}: darkness is never empty or scary—Allah created the soft night as a peaceful blanket so birds, trees, and children like ${safeName} can rest safely.`
				},
				{
					heading: "3. The Three Shield Surahs",
					text: `${safeName} sat up with a brave smile, cupped both little hands together, and softly recited Surah Al-Ikhlas, Surah Al-Falaq, and Surah An-Nas. With every gentle whisper of Allah’s name, the room felt brighter, warmer, and calmer.`
				},
				{
					heading: "4. Peaceful Dreams Under Allah’s Care",
					text: `Lying back on the pillow, ${safeName} whispered, "Bismika Allahumma amutu wa ahya." The shadows simply looked like cozy toys again, and ${safeName} drifted into sweet dreams knowing Allah’s angels watch over trusting hearts.`
				}
			]
		},
		sharing_kindness: {
			title: `${safeName}’s Golden Toy Chest`,
			subtitle: `How ${safeName} discovered the secret of Barakah`,
			chapters: [
				{
					heading: "1. The Shiny New Builder Set",
					text: `${safeName} was building the tallest masjid tower ever made with bright green and gold blocks. Right when the dome was almost ready, a little guest peeked in and asked, "Can I help build too?"`
				},
				{
					heading: "2. The Tiny Tug Inside",
					text: `At first, ${safeName} held the extra blocks tightly. "What if my tower gets bumped?" ${safeName} thought. Then ${safeName} remembered ${helper}’s secret: when you share for Allah’s sake, joy doesn’t shrink—it doubles!`
				},
				{
					heading: "3. Two Builders, One Bright Smile",
					text: `${safeName} took a deep breath, handed over the shining golden dome block, and said, "Bismillah! Let’s place the top together!" Both of them laughed as the masjid tower stood even steadier than before.`
				},
				{
					heading: "4. A Heart Full of Barakah",
					text: `That night, ${safeName} felt a warm sparkle inside that no toy alone could ever give. Allah loves generous hearts, and ${safeName} had become a true Sunnah sharing champion.`
				}
			]
		},
		truthfulness: {
			title: `${safeName} and the Brave Truth`,
			subtitle: `Walking in the footsteps of Al-Amin ﷺ`,
			chapters: [
				{
					heading: "1. The Tipped Teacup Surprise",
					text: `While reaching for a storybook on the living room table, ${safeName}’s elbow accidentally nudged a small cup of water—splash! A shiny puddle spread right across the table mat.`
				},
				{
					heading: "2. The Crossroads of Courage",
					text: `For one quick second, ${safeName} thought about walking quietly to another room. Then ${safeName} remembered Prophet Muhammad ﷺ, whom everyone called Al-Amin—the Trustworthy One—because he always spoke the truth.`
				},
				{
					heading: "3. Honest Words Shine Bright",
					text: `${safeName} grabbed a towel, walked straight to Mom and Dad, and said gently, "I accidentally spilled the cup while getting my book. I’m sorry—can I help wipe it up?"`
				},
				{
					heading: "4. The Proudest Hug of the Day",
					text: `Instead of being upset, Mom and Dad gave ${safeName} the biggest hug. "Thank you for being brave and truthful, ${safeName}!" That night, ${safeName}’s heart felt light as a cloud.`
				}
			]
		},
		first_fasting: {
			title: `${safeName}’s Shining Ramadan Star`,
			subtitle: `Patience, mercy, and the sweetest Iftar`,
			chapters: [
				{
					heading: "1. Lanterns Before Dawn",
					text: `The kitchen glowed softly before sunrise as ${safeName} joined the family for Suhoor. Eating warm toast and drinking cool water while the stars were still outside felt like a magical family adventure!`
				},
				{
					heading: "2. When Tummy Rumbles Whisper",
					text: `By afternoon, ${safeName}’s tummy gave a little rumble. Instead of grumbling, ${safeName} remembered how fasting teaches us to feel kindness for anyone who is hungry—and ${safeName} helped set out dates and water cups for everyone.`
				},
				{
					heading: "3. Listening for the Maghrib Call",
					text: `As the sky painted itself warm peach and gold, ${safeName} raised both hands and made a special Dua for Mom, Dad, grandparents, and children all around the world.`
				},
				{
					heading: "4. The Sweetest Date Ever",
					text: `When the Maghrib Adhan echoed, ${safeName} whispered "Bismillah" and tasted the sweetest date ever! Allah rewards every patient moment, and ${safeName} beamed like a bright Ramadan crescent.`
				}
			]
		},
		anger_patience: {
			title: `${safeName} Tames the Grumpy Cloud`,
			subtitle: `The Prophet’s ﷺ cool-down superpower`,
			chapters: [
				{
					heading: "1. When Things Didn’t Go as Planned",
					text: `${safeName}’s carefully painted crescent moon smudged right across the paper! Hot, prickly frustration bubbled up like a stormy cloud inside ${safeName}’s chest.`
				},
				{
					heading: "2. The Sunnah Pause Button",
					text: `Before shouting or crumpling the page, ${safeName} remembered the Prophet’s ﷺ superpower for strong heroes: real strength isn’t being the loudest—it’s staying calm when upset!`
				},
				{
					heading: "3. Sit, Breathe, and Sip Cool Water",
					text: `${safeName} whispered, "A’udhu billahi minash-shaytanir-rajim," sat down gently on the rug, took three slow breaths, and took a cool sip of water. Right away, the stormy cloud shrank into a tiny puff.`
				},
				{
					heading: "4. Turning a Smudge into a Starry Sky",
					text: `With calm eyes, ${safeName} turned the smudge into a glowing night sky full of twinkling stars! Allah loves gentle, patient hearts—and ${safeName} had mastered the coolest superpower of all.`
				}
			]
		},
		loving_parents: {
			title: `${safeName}’s Secret Barakah Mission`,
			subtitle: `Spreading sunshine for Mom and Dad`,
			chapters: [
				{
					heading: "1. Noticing Tired Smiles",
					text: `After a busy day of cooking, working, and caring for everyone, ${safeName} noticed Mom and Dad sitting down for a quiet breath. ${safeName} wondered, "How can I earn huge rewards from Allah right now?"`
				},
				{
					heading: "2. The Quiet Helping Hands",
					text: `Without even being asked, ${safeName} neatly lined up the shoes by the doorway, stacked the storybooks on the shelf, and brought two cool glasses of water with a cheerful "Assalamu Alaikum!"`
				},
				{
					heading: "3. A Whispered Dua",
					text: `Then ${safeName} hugged Mom and Dad and recited the Quran’s beautiful prayer: "Rabbir-hamhuma kama rabbayani saghira."`
				},
				{
					heading: "4. Jannah’s Sweetest Door",
					text: `Mom and Dad’s eyes sparkled with happiness. ${safeName} learned that serving parents with love and gentle words fills the whole house with Allah’s Barakah.`
				}
			]
		},
		waking_fajr: {
			title: `${safeName} and the Dawn Angels`,
			subtitle: `Discovering the peaceful magic of Fajr`,
			chapters: [
				{
					heading: "1. Preparing Before Sleep",
					text: `Before climbing into bed, ${safeName} neatly folded a small emerald prayer mat beside the chair and made a happy intention: "Ya Allah, help me wake up fresh and cheerful!"`
				},
				{
					heading: "2. The Soft Blue Morning Sky",
					text: `When morning arrived, the world outside was hush-quiet, and little sparrows began singing SubhanAllah on the windowsill. ${safeName} stretched wide and said, "Alhamdulillah!"`
				},
				{
					heading: "3. Standing Shoulder to Shoulder",
					text: `Cool wudu droplets woke up ${safeName}’s sleepy cheeks. Standing beside Mom and Dad on the prayer mat felt peaceful and strong, knowing the dawn angels witness every sweet verse recited.`
				},
				{
					heading: "4. Ready for a Blessed Day",
					text: `Starting the day by thanking Allah filled ${safeName}’s whole morning with energy, kindness, and bright focus.`
				}
			]
		},
		school_identity: {
			title: `${safeName}’s Bright Salam at School`,
			subtitle: `Sharing Islam with confidence and warmth`,
			chapters: [
				{
					heading: "1. Lunchbox Curiosity",
					text: `At lunchtime, ${safeName} opened a lunchbox packed with dates and warm flatbread, whispered "Bismillah," and smiled. A classmate sitting nearby asked curiously, "Hey ${safeName}, what did you just say?"`
				},
				{
					heading: "2. A Proud, Friendly Heart",
					text: `${safeName} felt a tiny flutter at first, then smiled warmly: "I said Bismillah! It means I thank Allah and start in His name before eating."`
				},
				{
					heading: "3. Kindness Speaks Loudest",
					text: `The friend grinned and said, "Whoa, that’s really nice!" ${safeName} even shared an extra sweet date, showing the gentle Akhlaq of Prophet Muhammad ﷺ without needing big speeches.`
				},
				{
					heading: "4. Shining Like a Lantern",
					text: `Walking home that afternoon, ${safeName} felt proud to be a young Muslim—knowing that kindness, honesty, and a warm smile are the brightest light anyone can carry.`
				}
			]
		}
	}[theme.id];
	return {
		id: `hero_story_${Date.now()}_${Math.floor(Math.random() * 1e3)}`,
		childId: params.childId,
		childName: safeName,
		themeId: theme.id,
		title: tpl.title,
		subtitle: tpl.subtitle,
		createdAtIso: (/* @__PURE__ */ new Date()).toISOString(),
		chapters: tpl.chapters,
		arabicAyah: theme.arabicAyah,
		transliteration: theme.transliteration,
		ayahRef: theme.ayahRef,
		ayahMeaning: theme.ayahMeaning,
		sunnahAction: theme.sunnahAction,
		parentWhisper: theme.parentWhisper
	};
}
function loadSavedHeroStories(childId) {
	if (typeof localStorage === "undefined") return [];
	try {
		const raw = localStorage.getItem(HERO_STORIES_KEY);
		if (!raw) return [];
		const parsed = JSON.parse(raw);
		if (!Array.isArray(parsed)) return [];
		return childId ? parsed.filter((s) => s.childId === childId) : parsed;
	} catch {
		return [];
	}
}
function saveHeroStory(story) {
	const next = [story, ...loadSavedHeroStories().filter((s) => s.id !== story.id)].slice(0, 30);
	if (typeof localStorage !== "undefined") try {
		localStorage.setItem(HERO_STORIES_KEY, JSON.stringify(next));
	} catch {}
	return next;
}
function canCreateFreeHeroStory(hasFamilyPlus) {
	const usedCount = loadSavedHeroStories().length;
	if (hasFamilyPlus) return {
		allowed: true,
		usedCount,
		remainingFree: Infinity
	};
	const remainingFree = Math.max(0, 2 - usedCount);
	return {
		allowed: remainingFree > 0,
		usedCount,
		remainingFree
	};
}
var SAFE_KIDS_ISLAMIC_QA = [
	{
		id: "qa_see_allah",
		category: "Allah & Faith",
		question: "Why can’t we see Allah right now?",
		keywords: [
			"see",
			"allah",
			"eyes",
			"look",
			"invisible",
			"where"
		],
		answersByAge: {
			"3-5": "Just like we can’t see the breeze or Mom’s love, we can feel them! Allah is even greater—our eyes right now are too tiny to see His bright beauty, but in Jannah believers will see Him and be so happy!",
			"6-8": "Allah is greater and brighter than anything in this world—even looking at the sun hurts our eyes! In this life, we recognize Allah through His amazing creations like stars, oceans, and our hearts. The best prize of Jannah is seeing Allah!",
			"9-12": "Allah is Al-Batin and Al-Azim—beyond human sight in this worldly life so faith comes from sincere reflection and love. Even Prophet Musa (AS) couldn’t endure seeing Allah’s unveiled majesty on Earth, yet Allah promised believers the greatest joy of Jannah: looking upon His Noble Face."
		},
		quranOrHadithRef: "Surah Al-An’am 6:103 & Sahih Muslim (Seeing Allah in Jannah)",
		sunnahTakeaway: "Look at one beautiful thing Allah made today (a cloud, flower, or bird) and say SubhanAllah!",
		parentDinnerTip: "Try a 1-minute game at dinner: name 3 real things we can’t see with our eyes (air, love, kindness) and talk about how we feel Allah’s mercy every day."
	},
	{
		id: "qa_animals_jannah",
		category: "Jannah & Angels",
		question: "Will there be animals and pets in Jannah?",
		keywords: [
			"animal",
			"animals",
			"cat",
			"dog",
			"pet",
			"birds",
			"jannah",
			"heaven"
		],
		answersByAge: {
			"3-5": "YES! Jannah has anything that makes your heart smile—colorful birds, gentle horses with wings, and lovely animals! Allah loves when we are gentle to animals here too.",
			"6-8": "Yes! The Quran tells us Jannah has whatever our hearts wish for, including beautiful birds and creatures. Being kind to a thirsty cat or tiny bird here on Earth earns huge rewards from Allah!",
			"9-12": "In Jannah, Allah grants believers whatever delights their hearts (Surah Az-Zukhruf 43:71), and authentic narrations mention birds and winged steeds in Paradise. Showing mercy to animals in this world is itself a path to Allah’s forgiveness."
		},
		quranOrHadithRef: "Surah Az-Zukhruf 43:71 & Sahih al-Bukhari (Kindness to Animals)",
		sunnahTakeaway: "Put out a tiny bowl of clean water for birds or be extra gentle with a pet today.",
		parentDinnerTip: "Ask your child what animal they’d love to visit in Jannah, and share the Prophetic story of the person forgiven for giving water to a thirsty animal."
	},
	{
		id: "qa_pray_five_times",
		category: "Salah & Worship",
		question: "Why do Muslims pray 5 times every day?",
		keywords: [
			"pray",
			"salah",
			"namaz",
			"five",
			"5",
			"times",
			"why"
		],
		answersByAge: {
			"3-5": "Just like our tummy needs breakfast, lunch, and dinner, our heart loves saying hello to Allah 5 times a day so it stays shiny and happy!",
			"6-8": "Salah is our 5 daily VIP meetings with Allah! It’s like recharging your heart’s battery from sunrise to bedtime so we never forget how much Allah loves and helps us.",
			"9-12": "The five daily prayers were gifted directly to Prophet Muhammad ﷺ during Al-Isra wal-Mi’raj. They anchor our whole day—pausing stress, renewing gratitude, and keeping our character aligned with Allah’s guidance."
		},
		quranOrHadithRef: "Surah Ta-Ha 20:14 — \"Establish Salah for My remembrance\"",
		sunnahTakeaway: "Before your next Salah, whisper: \"Yay, it’s time to talk to Allah!\"",
		parentDinnerTip: "Use the \"Heart Battery\" analogy at dinner—ask your child which of the 5 prayers feels coziest to them and pray one Sunnah/Fard prayer side-by-side tonight."
	},
	{
		id: "qa_allah_hear_everyone",
		category: "Allah & Faith",
		question: "How can Allah hear millions of people’s Duas at the same time?",
		keywords: [
			"hear",
			"dua",
			"everyone",
			"same time",
			"listen",
			"whisper"
		],
		answersByAge: {
			"3-5": "Allah is As-Sami’—the All-Hearing! He can even hear a tiny ant walking on a rock at night, and He hears your smallest whisper right away!",
			"6-8": "Human ears get confused when too many people talk at once, but Allah isn’t like humans! One of Allah’s 99 Names is As-Sami’ (The All-Hearing)—He listens to every heart in every language at the exact same moment without ever getting tired.",
			"9-12": "Allah’s hearing has no biological limits. As-Sami’ hears every spoken prayer and even the silent thoughts inside our chests simultaneously (Surah Qaf 50:16), answering each person with perfect wisdom."
		},
		quranOrHadithRef: "Surah Al-Baqarah 2:186 — \"Indeed, I am near; I respond to the call of the caller\"",
		sunnahTakeaway: "Make a tiny secret whisper Dua in your heart right now—Allah already heard it!",
		parentDinnerTip: "Share a real personal story from your own life where Allah answered a Dua in an unexpected, loving way."
	},
	{
		id: "qa_who_are_angels",
		category: "Jannah & Angels",
		question: "Who are the Angels and what do they do?",
		keywords: [
			"angel",
			"angels",
			"jibril",
			"malaikah",
			"wings",
			"write"
		],
		answersByAge: {
			"3-5": "Angels are special helpers made of bright light! They never get grumpy, they love obeying Allah, and two kind angels stay with you to write down your smiles and good deeds!",
			"6-8": "Allah created Angels (Mala’ikah) from light (Nur). Angel Jibril (AS) brought the Quran to Prophet Muhammad ﷺ, Angel Mika’il brings rain and provision, and two noble angels record our good deeds!",
			"9-12": "Angels are honored creations made of light who obey Allah flawlessly. Beyond Jibril (revelation) and Mika’il (sustenance), the Kiraman Katibin record our deeds—and the angel on our right happily writes each good deed multiplied 10 times or more!"
		},
		quranOrHadithRef: "Surah Al-Infitar 82:10–11 & Sahih Muslim (Angels created from Light)",
		sunnahTakeaway: "Give the angel on your right shoulder a happy task today—say SubhanAllah 3 times!",
		parentDinnerTip: "Make it joyful, never fearful: emphasize that the right-side angel eagerly writes good deeds x10, while the left-side angel waits hopefully for us to say Astaghfirullah."
	},
	{
		id: "qa_forget_bismillah",
		category: "Daily Akhlaq",
		question: "What if I forget to say Bismillah before eating?",
		keywords: [
			"bismillah",
			"forget",
			"eat",
			"food",
			"eating",
			"forgot"
		],
		answersByAge: {
			"3-5": "No worries! As soon as you remember, just say \"Bismillahi awwalahu wa akhirahu\" (In Allah’s name at the start and the end!) and keep smiling!",
			"6-8": "Prophet Muhammad ﷺ gave us a clever rescue Dua! Whenever you remember mid-meal, simply say: \"Bismillahi fi awwalihi wa akhirihi\" — In the name of Allah at its beginning and its end.",
			"9-12": "Islam is full of mercy! The Sunnah teaches that if we forget Bismillah at the start of a meal, saying \"Bismillahi fi awwalihi wa akhirihi\" restores the Barakah of the entire meal."
		},
		quranOrHadithRef: "Sunan Abi Dawud 3767 — Authentic Sunnah of Prophet Muhammad ﷺ",
		sunnahTakeaway: "Practice saying \"Bismillahi fi awwalihi wa akhirihi\" twice so it’s ready anytime!",
		parentDinnerTip: "Practice the \"rescue Bismillah\" playfully together at your next meal—even let your child gently remind Mom or Dad if they forget!"
	},
	{
		id: "qa_why_quran_arabic",
		category: "Quran & Prophets",
		question: "Why is the Quran in Arabic if we speak other languages?",
		keywords: [
			"arabic",
			"quran",
			"language",
			"english",
			"urdu",
			"hindi",
			"understand"
		],
		answersByAge: {
			"3-5": "Allah chose beautiful Arabic so Muslims in every country—India, Egypt, America, or Japan—can recite the exact same sweet words together like one big family!",
			"6-8": "Keeping the Quran in its original Arabic protects every single letter from ever changing over 1,400 years, AND it lets Muslims across the whole world pray together in one shared language! We also read translations to understand its meaning.",
			"9-12": "Arabic is extraordinarily rich and preserved letter-for-letter since revelation. Reading translations helps us reflect on guidance, while preserving the original Arabic unites the entire global Ummah in one unchanged Book."
		},
		quranOrHadithRef: "Surah Yusuf 12:2 & Surah Al-Hijr 15:9 (Preservation of the Quran)",
		sunnahTakeaway: "Learn the meaning of 1 Arabic word from Surah Al-Fatihah today!",
		parentDinnerTip: "Celebrate your child’s Arabic progress even if they only know a few letters—remind them Prophet Muhammad ﷺ said someone who tries hard while learning gets DOUBLE the reward!"
	},
	{
		id: "qa_fasting_ramadan",
		category: "Salah & Worship",
		question: "Why do Muslims fast during Ramadan?",
		keywords: [
			"fast",
			"fasting",
			"ramadan",
			"roza",
			"hungry",
			"water"
		],
		answersByAge: {
			"3-5": "Ramadan is Allah’s special kindness month! Grown-ups fast to thank Allah for yummy food, remember to share with hungry people, and fill the house with Quran and lantern joy!",
			"6-8": "Fasting builds a strong, patient heart (Taqwa). It reminds us how lucky we are to have clean food and water, inspires us to give charity (Sadaqah), and brings the whole family together for Suhoor and Iftar.",
			"9-12": "Fasting trains self-control over body and tongue—helping us guard our words, increase empathy for those in need, and devote extra time to Quran and Dua during the blessed nights of Ramadan."
		},
		quranOrHadithRef: "Surah Al-Baqarah 2:183–185",
		sunnahTakeaway: "Pick one small charity deed (like putting coins in a Sadaqah jar) to help someone in need.",
		parentDinnerTip: "Talk about how Ramadan isn’t just about skipping food—it’s a \"Kindness & Quran Bootcamp\" for our words, eyes, and hands too."
	},
	{
		id: "qa_makes_allah_happy",
		category: "Daily Akhlaq",
		question: "What small things make Allah super happy with kids?",
		keywords: [
			"happy",
			"love",
			"allah",
			"good deed",
			"smile",
			"reward"
		],
		answersByAge: {
			"3-5": "Giving a big smile, listening to Mom and Dad, saying Bismillah, sharing a toy, and saying sorry gently—all of these make Allah super happy!",
			"6-8": "Prophet Muhammad ﷺ taught us that even smiling at someone is Sadaqah (charity)! Telling the truth, loving parents, praying on time, and picking up litter from a path all bring Allah’s love.",
			"9-12": "Allah loves consistent small deeds done sincerely—honoring parents, speaking truthfully, helping someone quietly, guarding Salah, and seeking beneficial knowledge."
		},
		quranOrHadithRef: "Jami’ at-Tirmidhi 1956 — \"Your smile for your brother is charity\"",
		sunnahTakeaway: "Give 3 genuine smiles to family members today for free Sadaqah rewards!",
		parentDinnerTip: "Start a quick \"Good Deed Highlight\" at dinner where everyone—parents included—shares one small deed they did today for Allah’s sake."
	},
	{
		id: "qa_prophets_favorite_story",
		category: "Quran & Prophets",
		question: "Who was Prophet Muhammad ﷺ as a child?",
		keywords: [
			"prophet",
			"muhammad",
			"child",
			"boy",
			"story",
			"kind"
		],
		answersByAge: {
			"3-5": "Prophet Muhammad ﷺ was the kindest, gentlest boy ever! Even when he was small, he never told a lie, loved helping his grandfather and uncle, and was always sweet to animals and friends.",
			"6-8": "Prophet Muhammad ﷺ grew up as an orphan cared for with great love by his grandfather Abdul-Muttalib and uncle Abu Talib. Everyone in Makkah trusted him so much they nicknamed him As-Sadiq (The Truthful) and Al-Amin (The Trustworthy)!",
			"9-12": "Growing up an orphan shaped Prophet Muhammad’s ﷺ extraordinary empathy. As a youth he shepherded sheep with patience, rejected idols, stood up for fairness in the Hilf al-Fudul pact, and earned the city’s universal trust as Al-Amin."
		},
		quranOrHadithRef: "Surah Al-Qalam 68:4 — \"Indeed, you are of a great moral character\"",
		sunnahTakeaway: "Send Salawat right now: \"Allahumma salli ‘ala Muhammad!\"",
		parentDinnerTip: "Ask your child: \"If Prophet Muhammad ﷺ visited our house for dinner tonight, what would you show him first?\" Kids give the sweetest answers!"
	},
	{
		id: "qa_bad_dream",
		category: "Allah & Faith",
		question: "What should I do if I have a scary dream at night?",
		keywords: [
			"dream",
			"nightmare",
			"scary",
			"scared",
			"sleep",
			"monster"
		],
		answersByAge: {
			"3-5": "Say \"A’udhu billahi minash-shaytanir-rajim,\" gently puff to your left side 3 times, roll over to your other side, and ask Allah to protect you—bad dreams can NEVER hurt you!",
			"6-8": "Prophet Muhammad ﷺ taught us a 3-step bedtime shield: seek refuge in Allah (\"A’udhu billah...\"), puff lightly to your left 3 times, turn over to your other side, and don’t retell the scary dream—Allah immediately protects you!",
			"9-12": "In Sahih Muslim, Prophet Muhammad ﷺ reassured us that bad dreams have zero power to harm anyone. Seek refuge in Allah from Shaytan, lightly blow left three times, change sleeping sides, and remember Ayat al-Kursi."
		},
		quranOrHadithRef: "Sahih Muslim 2261 — Sunnah Protection After a Bad Dream",
		sunnahTakeaway: "Recite Ayat al-Kursi (or Al-Ikhlas, Al-Falaq & An-Nas) tonight for an angel guard until morning!",
		parentDinnerTip: "Teach the 3-step Sunnah response during daytime when your child is relaxed, so they feel empowered if they ever wake up at night."
	},
	{
		id: "qa_halal_food",
		category: "Daily Akhlaq",
		question: "Why do Muslims eat Halal food?",
		keywords: [
			"halal",
			"haram",
			"pork",
			"food",
			"meat",
			"eat"
		],
		answersByAge: {
			"3-5": "Halal means clean, good, and blessed by Allah! Allah loves our tummies and hearts so much that He chose pure, healthy foods for us and asked us to say Bismillah.",
			"6-8": "Halal means pure, kind, and allowed by Allah. Eating Halal shows gratitude to Allah, ensures animals are treated with mercy, and keeps our body and heart healthy and blessed!",
			"9-12": "Halal & Tayyib (lawful and wholesome) is about spiritual mindfulness, compassion toward animals, and obeying Allah’s wisdom in what nourishes our body and soul."
		},
		quranOrHadithRef: "Surah Al-Baqarah 2:168 — \"Eat of what is lawful (Halal) and good (Tayyib)\"",
		sunnahTakeaway: "Next time you enjoy a snack, thank Allah with Alhamdulillah for pure, wholesome food!",
		parentDinnerTip: "Frame Halal around abundance and gratitude (\"Look at all the delicious Halal foods Allah blessed us with!\") rather than just a list of \"no’s.\""
	}
];
var ASK_LOG_KEY = "ilmizo_kids_ask_log_v1";
function getAgeTierFromAge(age) {
	if (age <= 5) return "3-5";
	if (age <= 8) return "6-8";
	return "9-12";
}
function searchSafeKidsQA(query, category) {
	const clean = query.trim().toLowerCase();
	const base = category && category !== "All" ? SAFE_KIDS_ISLAMIC_QA.filter((item) => item.category === category) : SAFE_KIDS_ISLAMIC_QA;
	if (!clean) return base;
	const words = clean.split(/\s+/).filter((w) => w.length >= 2);
	return base.map((item) => {
		const hay = `${item.question} ${item.keywords.join(" ")} ${item.category}`.toLowerCase();
		let score = 0;
		if (hay.includes(clean)) score += 10;
		for (const w of words) {
			if (item.keywords.some((k) => k.includes(w) || w.includes(k))) score += 4;
			if (item.question.toLowerCase().includes(w)) score += 3;
		}
		return {
			item,
			score
		};
	}).filter((entry) => entry.score > 0).sort((a, b) => b.score - a.score).map((s) => s.item);
}
function loadChildAskedQuestionsLog(childId) {
	if (typeof localStorage === "undefined") return [];
	try {
		const raw = localStorage.getItem(ASK_LOG_KEY);
		if (!raw) return [];
		const parsed = JSON.parse(raw);
		if (!Array.isArray(parsed)) return [];
		return childId ? parsed.filter((entry) => entry.childId === childId) : parsed;
	} catch {
		return [];
	}
}
function recordChildAskedQuestion(params) {
	const existing = loadChildAskedQuestionsLog();
	const next = [{
		id: `ask_${Date.now()}_${Math.floor(Math.random() * 1e3)}`,
		childId: params.childId,
		childName: params.childName,
		qaId: params.qa.id,
		questionText: params.customPrompt?.trim() || params.qa.question,
		category: params.qa.category,
		parentDinnerTip: params.qa.parentDinnerTip,
		askedAtIso: (/* @__PURE__ */ new Date()).toISOString(),
		discussedByParent: false
	}, ...existing.filter((e, idx) => !(idx === 0 && e.childId === params.childId && e.qaId === params.qa.id))].slice(0, 40);
	if (typeof localStorage !== "undefined") try {
		localStorage.setItem(ASK_LOG_KEY, JSON.stringify(next));
	} catch {}
	return next;
}
function toggleAskedQuestionDiscussed(logId) {
	const next = loadChildAskedQuestionsLog().map((e) => e.id === logId ? {
		...e,
		discussedByParent: !e.discussedByParent
	} : e);
	if (typeof localStorage !== "undefined") try {
		localStorage.setItem(ASK_LOG_KEY, JSON.stringify(next));
	} catch {}
	return next;
}
var MADRASAH_HIFZ_KEY = "ilmizo_madrasah_hifz_v1";
var MADRASAH_JUZ_AMMA_PRESETS = [
	{
		surahNumber: 1,
		surahName: "Surah Al-Fatihah",
		totalAyahs: 7
	},
	{
		surahNumber: 112,
		surahName: "Surah Al-Ikhlas",
		totalAyahs: 4
	},
	{
		surahNumber: 113,
		surahName: "Surah Al-Falaq",
		totalAyahs: 5
	},
	{
		surahNumber: 114,
		surahName: "Surah An-Nas",
		totalAyahs: 6
	},
	{
		surahNumber: 108,
		surahName: "Surah Al-Kawthar",
		totalAyahs: 3
	},
	{
		surahNumber: 110,
		surahName: "Surah An-Nasr",
		totalAyahs: 3
	},
	{
		surahNumber: 103,
		surahName: "Surah Al-Asr",
		totalAyahs: 3
	},
	{
		surahNumber: 107,
		surahName: "Surah Al-Ma’un",
		totalAyahs: 7
	},
	{
		surahNumber: 106,
		surahName: "Surah Quraysh",
		totalAyahs: 4
	},
	{
		surahNumber: 105,
		surahName: "Surah Al-Fil",
		totalAyahs: 5
	},
	{
		surahNumber: 97,
		surahName: "Surah Al-Qadr",
		totalAyahs: 5
	},
	{
		surahNumber: 94,
		surahName: "Surah Ash-Sharh",
		totalAyahs: 8
	},
	{
		surahNumber: 93,
		surahName: "Surah Ad-Duha",
		totalAyahs: 11
	}
];
function loadAllMadrasahAssignments() {
	if (typeof localStorage === "undefined") return [];
	try {
		const raw = localStorage.getItem(MADRASAH_HIFZ_KEY);
		if (!raw) return [];
		const parsed = JSON.parse(raw);
		return Array.isArray(parsed) ? parsed : [];
	} catch {
		return [];
	}
}
function persistMadrasahAssignments(list) {
	if (typeof localStorage === "undefined") return;
	try {
		localStorage.setItem(MADRASAH_HIFZ_KEY, JSON.stringify(list));
	} catch {
		const trimmed = list.map((item, idx) => idx > 2 && item.submission?.audioDataUrl ? {
			...item,
			submission: {
				...item.submission,
				audioDataUrl: void 0
			}
		} : item);
		try {
			localStorage.setItem(MADRASAH_HIFZ_KEY, JSON.stringify(trimmed));
		} catch {}
	}
}
function getActiveMadrasahAssignmentForChild(childId) {
	const all = loadAllMadrasahAssignments().filter((a) => a.childId === childId);
	const pending = all.find((a) => a.status !== "approved");
	if (pending) return pending;
	if (all.length > 0) return all[0];
	return {
		id: `hifz_default_${childId}`,
		childId,
		surahNumber: 112,
		surahName: "Surah Al-Ikhlas",
		startAyah: 1,
		endAyah: 4,
		dueLabel: "This Friday",
		bonusStars: 15,
		parentNote: "Listen with Qari Alafasy 3 times, then record your sweet voice for Mom & Dad!",
		status: "assigned",
		assignedAtIso: (/* @__PURE__ */ new Date()).toISOString()
	};
}
function assignMadrasahHomework(params) {
	const safeStart = Math.max(1, Math.floor(params.startAyah));
	const safeEnd = Math.max(safeStart, Math.floor(params.endAyah));
	const assignment = {
		id: `hifz_${Date.now()}_${Math.floor(Math.random() * 1e3)}`,
		childId: params.childId,
		surahNumber: params.surahNumber,
		surahName: params.surahName,
		startAyah: safeStart,
		endAyah: safeEnd,
		dueLabel: params.dueLabel.trim() || "This Friday",
		bonusStars: Math.max(5, Math.min(50, Math.round(params.bonusStars || 15))),
		parentNote: params.parentNote.trim() || "Recite clearly with Tajweed and send your recording to Mom & Dad!",
		status: "assigned",
		assignedAtIso: (/* @__PURE__ */ new Date()).toISOString()
	};
	persistMadrasahAssignments([assignment, ...loadAllMadrasahAssignments().filter((a) => !(a.childId === params.childId && a.status === "assigned"))].slice(0, 20));
	return assignment;
}
function submitMadrasahVoiceCheckin(params) {
	const updated = {
		...params.assignment,
		status: "submitted",
		submission: {
			submittedAtIso: (/* @__PURE__ */ new Date()).toISOString(),
			durationSec: Math.max(1, Math.round(params.durationSec)),
			audioDataUrl: params.audioDataUrl,
			selfRating: params.selfRating,
			childNote: params.childNote?.trim() || void 0
		}
	};
	persistMadrasahAssignments([updated, ...loadAllMadrasahAssignments().filter((a) => a.id !== updated.id)].slice(0, 20));
	return updated;
}
function approveMadrasahCheckin(assignmentId) {
	const all = loadAllMadrasahAssignments();
	let approvedItem = null;
	const next = all.map((item) => {
		if (item.id !== assignmentId) return item;
		approvedItem = {
			...item,
			status: "approved",
			approvedAtIso: (/* @__PURE__ */ new Date()).toISOString()
		};
		return approvedItem;
	});
	if (approvedItem) persistMadrasahAssignments(next);
	return approvedItem;
}
var PRINTABLE_KITS_CATALOG = [
	{
		id: "salah_30_day",
		title: "30-Day Salah Sticker Chart",
		subtitle: "5 daily prayer bubbles × 30 days + star tally box",
		freeTier: true,
		pageNote: "Print A4 · Put on bedroom wall or fridge"
	},
	{
		id: "arabic_tracing",
		title: "Noorani Qaida Tracing Sheet",
		subtitle: "Large dotted Arabic letters (Alif to Ya) + pronunciation guide",
		freeTier: false,
		pageNote: "Print A4 · Pencil & crayon tracing practice"
	},
	{
		id: "good_deeds_poster",
		title: "21-Day Sunnah Kindness Poster",
		subtitle: "21 screen-free daily Sunnah deeds + family reward goal",
		freeTier: false,
		pageNote: "Print A4 · Color each badge after completing"
	}
];
var ARABIC_TRACING_LETTERS = [
	{
		ar: "ا",
		name: "Alif"
	},
	{
		ar: "ب",
		name: "Ba"
	},
	{
		ar: "ت",
		name: "Ta"
	},
	{
		ar: "ث",
		name: "Tha"
	},
	{
		ar: "ج",
		name: "Jeem"
	},
	{
		ar: "ح",
		name: "Ha"
	},
	{
		ar: "خ",
		name: "Kha"
	},
	{
		ar: "د",
		name: "Dal"
	},
	{
		ar: "ذ",
		name: "Dhal"
	},
	{
		ar: "ر",
		name: "Ra"
	},
	{
		ar: "ز",
		name: "Zay"
	},
	{
		ar: "س",
		name: "Seen"
	},
	{
		ar: "ش",
		name: "Sheen"
	},
	{
		ar: "ص",
		name: "Sad"
	},
	{
		ar: "ض",
		name: "Dad"
	},
	{
		ar: "ط",
		name: "Ta"
	},
	{
		ar: "ظ",
		name: "Za"
	},
	{
		ar: "ع",
		name: "Ayn"
	},
	{
		ar: "غ",
		name: "Ghayn"
	},
	{
		ar: "ف",
		name: "Fa"
	},
	{
		ar: "ق",
		name: "Qaf"
	},
	{
		ar: "ك",
		name: "Kaf"
	},
	{
		ar: "ل",
		name: "Lam"
	},
	{
		ar: "م",
		name: "Meem"
	},
	{
		ar: "ن",
		name: "Noon"
	},
	{
		ar: "ه",
		name: "Ha"
	},
	{
		ar: "و",
		name: "Waw"
	},
	{
		ar: "ي",
		name: "Ya"
	}
];
var SUNNAH_21_DEEDS = [
	"Say Bismillah",
	"Smile at Family",
	"Help Tidy Toys",
	"Pray on Time",
	"Dua for Parents",
	"Share a Snack",
	"Speak Truthfully",
	"Read 3 Ayahs",
	"Say Salam First",
	"Give Sadaqah",
	"Feed a Bird",
	"Drink Sitting",
	"Say Alhamdulillah",
	"Hug Mom & Dad",
	"Be Patient",
	"Clean Wudu",
	"Sleep on Right",
	"Learn 1 Dua",
	"Kind to Sibling",
	"Say JazakAllah",
	"Jumuah Sunnah"
];
function drawRoundedRect(ctx, x, y, w, h, r) {
	ctx.beginPath();
	ctx.moveTo(x + r, y);
	ctx.lineTo(x + w - r, y);
	ctx.quadraticCurveTo(x + w, y, x + w, y + r);
	ctx.lineTo(x + w, y + h - r);
	ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
	ctx.lineTo(x + r, y + h);
	ctx.quadraticCurveTo(x, y + h, x, y + h - r);
	ctx.lineTo(x, y + r);
	ctx.quadraticCurveTo(x, y, x + r, y);
	ctx.closePath();
}
/**
* Renders a crisp high-resolution A4-proportioned printable PNG Data URL
* personalized with the child's name, ready for direct download or home printing.
*/
function renderPersonalizedPrintableKitDataUrl(params) {
	if (typeof document === "undefined") return null;
	const canvas = document.createElement("canvas");
	const W = 1200;
	const H = 1680;
	canvas.width = W;
	canvas.height = H;
	const ctx = canvas.getContext("2d");
	if (!ctx) return null;
	const safeName = params.childName.trim() || "Ayaan";
	ctx.fillStyle = "#FFFDF8";
	ctx.fillRect(0, 0, W, H);
	ctx.strokeStyle = "#14532D";
	ctx.lineWidth = 10;
	drawRoundedRect(ctx, 32, 32, 1136, 1616, 34);
	ctx.stroke();
	ctx.strokeStyle = "#D97706";
	ctx.lineWidth = 3;
	drawRoundedRect(ctx, 48, 48, 1104, 1584, 26);
	ctx.stroke();
	const grad = ctx.createLinearGradient(72, 72, 1128, 240);
	grad.addColorStop(0, "#0E3F24");
	grad.addColorStop(1, "#166534");
	ctx.fillStyle = grad;
	drawRoundedRect(ctx, 72, 72, 1056, 175, 24);
	ctx.fill();
	ctx.fillStyle = "#FDE68A";
	ctx.font = "bold 24px sans-serif";
	ctx.textAlign = "center";
	ctx.fillText("ILMIZO KIDS TARBIYAH · SCREEN-FREE PRINTABLE KIT", W / 2, 118);
	ctx.fillStyle = "#FFFFFF";
	ctx.font = "bold 46px sans-serif";
	const mainTitle = params.kitType === "salah_30_day" ? `${safeName}’s 30-Day Salah Sticker Chart` : params.kitType === "arabic_tracing" ? `${safeName}’s Arabic Letter Tracing Sheet` : `${safeName}’s 21-Day Sunnah Kindness Poster`;
	ctx.fillText(mainTitle, W / 2, 176);
	ctx.fillStyle = "#DCFCE7";
	ctx.font = "600 22px sans-serif";
	const sub = params.kitType === "salah_30_day" ? "Color a circle or place a star sticker after every prayer!" : params.kitType === "arabic_tracing" ? "Trace each Arabic letter carefully from right to left and say its name aloud!" : "Color each golden medal when you complete a real-world Sunnah deed!";
	ctx.fillText(sub, W / 2, 218);
	if (params.kitType === "salah_30_day") {
		const prayers = [
			"Fajr",
			"Dhuhr",
			"Asr",
			"Maghrib",
			"Isha"
		];
		const renderColumn = (startDay, offsetX) => {
			ctx.fillStyle = "#14532D";
			ctx.font = "bold 20px sans-serif";
			ctx.textAlign = "left";
			ctx.fillText("Day", offsetX + 8, 298);
			ctx.textAlign = "center";
			prayers.forEach((p, idx) => {
				ctx.fillText(p, offsetX + 110 + idx * 80, 298);
			});
			for (let row = 0; row < 15; row++) {
				const day = startDay + row;
				const y = 324 + row * 78;
				ctx.fillStyle = row % 2 === 0 ? "#F4FAF5" : "#FFFFFF";
				drawRoundedRect(ctx, offsetX, y, 496, 64, 14);
				ctx.fill();
				ctx.strokeStyle = "#D1FAE5";
				ctx.lineWidth = 2;
				ctx.stroke();
				ctx.fillStyle = "#14532D";
				ctx.font = "bold 22px sans-serif";
				ctx.textAlign = "left";
				ctx.fillText(`Day ${day}`, offsetX + 14, y + 40);
				for (let c = 0; c < 5; c++) {
					ctx.beginPath();
					ctx.arc(offsetX + 110 + c * 80, y + 32, 20, 0, Math.PI * 2);
					ctx.fillStyle = "#FFFFFF";
					ctx.fill();
					ctx.strokeStyle = "#16A34A";
					ctx.lineWidth = 2.5;
					ctx.stroke();
				}
			}
		};
		renderColumn(1, 82);
		renderColumn(16, 622);
	} else if (params.kitType === "arabic_tracing") {
		const cols = 4;
		const cellW = 248;
		const cellH = 166;
		const startX = 84;
		const startY = 278;
		ARABIC_TRACING_LETTERS.forEach((item, idx) => {
			const col = 3 - idx % cols;
			const row = Math.floor(idx / cols);
			const x = startX + col * 262;
			const y = startY + row * 180;
			ctx.fillStyle = "#FFFFFF";
			drawRoundedRect(ctx, x, y, cellW, cellH, 18);
			ctx.fill();
			ctx.strokeStyle = "#A7F3D0";
			ctx.lineWidth = 2.5;
			ctx.stroke();
			ctx.save();
			ctx.setLineDash([7, 7]);
			ctx.strokeStyle = "#CBD5E1";
			ctx.lineWidth = 2;
			ctx.beginPath();
			ctx.moveTo(x + 18, y + 116);
			ctx.lineTo(x + cellW - 18, y + 116);
			ctx.stroke();
			ctx.restore();
			ctx.textAlign = "center";
			ctx.fillStyle = "#14532D";
			ctx.font = "bold 64px serif";
			ctx.fillText(item.ar, x + cellW - 58, y + 96);
			ctx.fillStyle = "#CBD5E1";
			ctx.font = "bold 64px serif";
			ctx.fillText(item.ar, x + 64, y + 96);
			ctx.fillStyle = "#B45309";
			ctx.font = "bold 20px sans-serif";
			ctx.fillText(item.name, x + cellW / 2, y + 148);
		});
	} else {
		const cols = 3;
		const cellW = 330;
		const cellH = 162;
		const startX = 84;
		const startY = 282;
		SUNNAH_21_DEEDS.forEach((deed, idx) => {
			const col = idx % cols;
			const row = Math.floor(idx / cols);
			const x = startX + col * 351;
			const y = startY + row * 178;
			ctx.fillStyle = row % 2 === 0 ? "#FEFCE8" : "#F0FDF4";
			drawRoundedRect(ctx, x, y, cellW, cellH, 22);
			ctx.fill();
			ctx.strokeStyle = "#F59E0B";
			ctx.lineWidth = 2.5;
			ctx.stroke();
			ctx.beginPath();
			ctx.arc(x + 56, y + cellH / 2, 34, 0, Math.PI * 2);
			ctx.fillStyle = "#FFFFFF";
			ctx.fill();
			ctx.strokeStyle = "#14532D";
			ctx.lineWidth = 3;
			ctx.stroke();
			ctx.fillStyle = "#14532D";
			ctx.font = "bold 24px sans-serif";
			ctx.textAlign = "center";
			ctx.fillText(`${idx + 1}`, x + 56, y + cellH / 2 + 8);
			ctx.textAlign = "left";
			ctx.fillStyle = "#0F172A";
			ctx.font = "bold 24px sans-serif";
			ctx.fillText(deed, x + 106, y + cellH / 2 - 4);
			ctx.fillStyle = "#64748B";
			ctx.font = "600 17px sans-serif";
			ctx.fillText("Color badge when done ★", x + 106, y + cellH / 2 + 26);
		});
	}
	ctx.fillStyle = "#FEF3C7";
	drawRoundedRect(ctx, 82, 1526, 1036, 78, 18);
	ctx.fill();
	ctx.strokeStyle = "#F59E0B";
	ctx.lineWidth = 2.5;
	ctx.stroke();
	ctx.textAlign = "left";
	ctx.fillStyle = "#92400E";
	ctx.font = "bold 24px sans-serif";
	const rewardText = params.rewardGoal?.trim() ? `Family Celebration Reward: ${params.rewardGoal.trim()}` : `Family Reward Goal: ____________________________`;
	ctx.fillText(rewardText, 112, 1573);
	ctx.textAlign = "right";
	ctx.fillStyle = "#14532D";
	ctx.font = "bold 22px sans-serif";
	ctx.fillText("Mom / Dad Sign: ____________", 1088, 1573);
	return canvas.toDataURL("image/png");
}
// src/components/kids/PersonalizedHeroStoryModal.tsx
var PersonalizedHeroStoryModal = ({ open, onClose, child, hasFamilyPlus, onRequestUpgrade, onStoryFinished }) => {
	const prefersReducedMotion = useReducedMotion();
	const audioState = useAudioManager();
	const [selectedTheme, setSelectedTheme] = (0, import_react.useState)("fear_of_dark");
	const [savedStories, setSavedStories] = (0, import_react.useState)([]);
	const [activeStory, setActiveStory] = (0, import_react.useState)(null);
	const [chapterIdx, setChapterIdx] = (0, import_react.useState)(0);
	const [finishedAwarded, setFinishedAwarded] = (0, import_react.useState)(false);
	const [showerBurst, setShowerBurst] = (0, import_react.useState)({
		visible: false,
		id: 0
	});
	const [isLoadingStoryVoice, setIsLoadingStoryVoice] = (0, import_react.useState)(false);
	const [storyVoiceNotice, setStoryVoiceNotice] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		setSavedStories(loadSavedHeroStories(child.id));
		setActiveStory(null);
		setChapterIdx(0);
		setFinishedAwarded(false);
	}, [open, child.id]);
	(0, import_react.useEffect)(() => {
		if (!open || typeof document === "undefined") return;
		const prev = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		const onKey = (e) => {
			if (e.key === "Escape") {
				audioManager.stopAll();
				onClose();
			}
		};
		window.addEventListener("keydown", onKey);
		return () => {
			document.body.style.overflow = prev;
			window.removeEventListener("keydown", onKey);
			audioManager.stopAll();
		};
	}, [open, onClose]);
	if (typeof document === "undefined") return null;
	const quota = canCreateFreeHeroStory(hasFamilyPlus);
	const isSpeaking = Boolean(audioState.activeTrackId?.startsWith("hero-story-")) && (audioState.status === "playing" || audioState.status === "loading");
	const handleGenerateStory = () => {
		if (!quota.allowed) {
			if (onRequestUpgrade) onRequestUpgrade(`Unlock unlimited personalized "${child.name}-as-Hero" bedtime stories with Family+!`);
			return;
		}
		triggerSelectionHaptic();
		playGentleCelebrationChime("star");
		const story = buildPersonalizedHeroStory({
			childId: child.id,
			childName: child.name,
			themeId: selectedTheme
		});
		saveHeroStory(story);
		setSavedStories(loadSavedHeroStories(child.id));
		setActiveStory(story);
		setChapterIdx(0);
		setFinishedAwarded(false);
	};
	const handleSpeakChapter = async () => {
		if (!activeStory || isLoadingStoryVoice) return;
		if (isSpeaking) {
			audioManager.stopAll();
			return;
		}
		const ch = activeStory.chapters[chapterIdx];
		if (!ch) return;
		triggerLightHaptic();
		setStoryVoiceNotice(null);
		setIsLoadingStoryVoice(true);
		try {
			if ((await playKidsStudioHumanNarration({
				trackId: `hero-story-${activeStory.id}-ch-${chapterIdx}`,
				storyId: `hero-story-${activeStory.id}`,
				pageIndex: chapterIdx,
				text: `${ch.heading}. ${ch.text}`,
				language: "en",
				voiceStyle: "storyteller",
				rate: .96,
				onStatus: (msg) => setStoryVoiceNotice(msg)
			})).ok) setStoryVoiceNotice(null);
		} finally {
			setIsLoadingStoryVoice(false);
		}
	};
	const handleFinishStory = () => {
		if (!activeStory) return;
		audioManager.stopAll();
		if (!finishedAwarded) {
			setFinishedAwarded(true);
			playGentleCelebrationChime("lesson_complete");
			triggerAdventureMilestoneHaptic();
			setShowerBurst((prev) => ({
				visible: true,
				id: prev.id + 1
			}));
			onStoryFinished?.(activeStory);
		}
	};
	return (0, import_react_dom.createPortal)(/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: open && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
		role: "dialog",
		"aria-modal": "true",
		"aria-label": `Personalized Bedtime Stories starring ${child.name}`,
		initial: prefersReducedMotion ? { opacity: 0 } : {
			opacity: 0,
			y: 18
		},
		animate: {
			opacity: 1,
			y: 0
		},
		exit: prefersReducedMotion ? { opacity: 0 } : {
			opacity: 0,
			y: 14
		},
		transition: {
			duration: prefersReducedMotion ? .12 : .2,
			ease: [
				.16,
				1,
				.3,
				1
			]
		},
		className: "fixed inset-0 z-[96] w-screen h-dvh max-h-dvh bg-[var(--bg-app)] text-[var(--text-primary)] flex flex-col overflow-hidden",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "shrink-0 relative overflow-hidden bg-gradient-to-b from-[#072B1B] via-[#0D3F26] to-[#0A321F] text-white rounded-b-[24px] px-4 pt-safe pb-3.5 border-b border-[#DFB958]/40 shadow-[0_8px_22px_rgba(7,32,20,0.22)]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlagshipHeaderBackdrop, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative z-10 max-w-2xl mx-auto pt-2 flex items-center justify-between gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								audioManager.stopAll();
								if (activeStory) {
									setActiveStory(null);
									setChapterIdx(0);
								} else onClose();
							},
							"aria-label": activeStory ? "Back to Story Themes" : "Close Hero Story Studio",
							className: "w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 border border-[#DFB958]/40 text-[#FDE68A] flex items-center justify-center active:scale-95 transition shrink-0",
							children: activeStory ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-5 h-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-center min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs font-bold text-[#FDE68A] truncate",
								children: ["100% Music-Free · Starring ", child.name]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "text-base font-extrabold text-white truncate",
								children: activeStory ? activeStory.title : "Child-as-Hero Bedtime Stories"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-11 h-11 rounded-full bg-[#F5B935]/20 border border-[#FDE68A]/45 flex items-center justify-center text-[#FDE68A] shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "w-5 h-5" })
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				className: "flex-1 overflow-y-auto px-4 py-5 pb-[calc(2.5rem+env(safe-area-inset-bottom))]",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "max-w-2xl mx-auto space-y-5",
					children: !activeStory ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-3xl bg-gradient-to-br from-[#0F3D24] via-[#14532D] to-[#1A6338] text-white p-5 border border-[#DFB958]/50 shadow-md space-y-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-extrabold text-[#FDE68A]",
											children: "Personalized Islamic Bedtime Studio"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
											className: "text-lg font-extrabold leading-snug",
											children: [
												"Make ",
												child.name,
												" the Hero of Tonight’s Story"
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs text-emerald-100/90 leading-relaxed",
											children: [
												"Pick a real-life moment from today. Ilmizo weaves ",
												child.name,
												"’s name into a cozy 4-chapter bedtime story with a Quran Ayah & Sunnah takeaway."
											]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-12 h-12 rounded-2xl bg-[#FDE073]/20 border border-[#FDE073]/40 flex items-center justify-center text-[#FDE073] shrink-0",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-6 h-6" })
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2 pt-1 text-xs font-bold text-emerald-100",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: hasFamilyPlus ? "Family+ Active · Unlimited Hero Stories" : `${quota.remainingFree} of 2 free personalized stories left` }), !hasFamilyPlus && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-1 text-[#FDE68A]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Family+" })]
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-sm font-extrabold text-[var(--text-primary)]",
								children: "Choose Today’s Real-Life Theme"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5",
								children: HERO_STORY_THEMES.map((theme) => {
									const selected = selectedTheme === theme.id;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											triggerSelectionHaptic();
											setSelectedTheme(theme.id);
										},
										className: `min-h-[72px] rounded-2xl p-3.5 text-left border-2 transition active:scale-[0.99] ${selected ? "bg-emerald-50 dark:bg-emerald-950/50 border-[#14532D] dark:border-[#F5B935]" : "bg-[var(--bg-surface)] border-[var(--border-subtle)] hover:border-emerald-400/60"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-sm font-extrabold text-[var(--text-primary)]",
												children: theme.label
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[11px] font-bold text-amber-700 dark:text-amber-300 shrink-0",
												children: theme.category
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-[var(--text-secondary)] mt-1 leading-snug",
											children: theme.shortPrompt
										})]
									}, theme.id);
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: handleGenerateStory,
							className: "w-full min-h-[52px] rounded-2xl bg-gradient-to-r from-[#14532D] to-[#16A34A] text-white font-extrabold text-sm shadow-md inline-flex items-center justify-center gap-2 active:scale-[0.98] transition",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4 text-[#FDE047]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: quota.allowed ? `Create Story Starring ${child.name}` : `Unlock Unlimited Stories for ${child.name} (Family+)` })]
						}),
						savedStories.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2.5 pt-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: "text-sm font-extrabold text-[var(--text-primary)]",
								children: [
									child.name,
									"’s Saved Hero Bookshelf (",
									savedStories.length,
									")"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-2",
								children: savedStories.slice(0, 6).map((story) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										triggerSelectionHaptic();
										setActiveStory(story);
										setChapterIdx(0);
										setFinishedAwarded(false);
									},
									className: "w-full min-h-[60px] rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] px-4 py-3 flex items-center justify-between gap-3 text-left hover:border-emerald-500/50 transition",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-3 min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-300 flex items-center justify-center shrink-0",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-5 h-5" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm font-extrabold text-[var(--text-primary)] truncate",
												children: story.title
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-xs text-[var(--text-secondary)] truncate",
												children: [story.ayahRef, " · 4 Chapters"]
											})]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "w-4 h-4 text-[var(--text-muted)] shrink-0" })]
								}, story.id))
							})]
						})
					] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex items-center gap-1.5 flex-1",
									children: activeStory.chapters.map((ch, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => {
											audioManager.stopAll();
											setChapterIdx(idx);
										},
										"aria-label": `Chapter ${idx + 1}`,
										className: `h-2.5 flex-1 rounded-full transition-colors ${idx === chapterIdx ? "bg-[#14532D] dark:bg-[#F5B935]" : idx < chapterIdx ? "bg-[#22C55E]" : "bg-[var(--border-subtle)]"}`
									}, ch.heading))
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-xs font-extrabold text-[var(--text-secondary)] tabular-nums shrink-0",
									children: [
										"Page ",
										chapterIdx + 1,
										" / ",
										activeStory.chapters.length
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
								initial: prefersReducedMotion ? { opacity: 0 } : {
									opacity: 0,
									x: 14
								},
								animate: {
									opacity: 1,
									x: 0
								},
								transition: { duration: .22 },
								className: "rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-5 sm:p-6 shadow-sm space-y-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-extrabold text-amber-700 dark:text-amber-300",
											children: activeStory.chapters[chapterIdx].heading
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											disabled: isLoadingStoryVoice,
											onClick: () => void handleSpeakChapter(),
											className: "min-h-[44px] px-3.5 rounded-2xl bg-[#14532D] text-white text-xs font-extrabold inline-flex items-center gap-1.5 active:scale-95 transition shrink-0 disabled:opacity-70",
											children: [isLoadingStoryVoice ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin text-[#FDE047]" }) : isSpeaking ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, { className: "w-4 h-4 text-[#FDE047]" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-4 h-4 text-[#FDE047]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isLoadingStoryVoice ? "Loading..." : isSpeaking ? "Stop Voice" : "Studio Storyteller" })]
										})]
									}),
									storyVoiceNotice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-semibold text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/35 border border-amber-200 dark:border-amber-700/40 rounded-xl px-3 py-2",
										children: storyVoiceNotice
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-base sm:text-lg font-semibold leading-relaxed text-[var(--text-primary)]",
										children: activeStory.chapters[chapterIdx].text
									})
								]
							}, `${activeStory.id}-${chapterIdx}`),
							chapterIdx === activeStory.chapters.length - 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-3xl bg-gradient-to-br from-[#0F3D24] to-[#165A33] text-white p-5 border border-[#DFB958]/50 space-y-2.5 text-center",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-xs font-extrabold text-[#FDE68A]",
												children: ["Quran Light · ", activeStory.ayahRef]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												dir: "rtl",
												className: "font-arabic text-2xl sm:text-3xl font-bold text-white leading-loose",
												children: activeStory.arabicAyah
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs font-bold text-emerald-100",
												children: activeStory.transliteration
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-xs text-emerald-50/90",
												children: [
													"“",
													activeStory.ayahMeaning,
													"”"
												]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/50 p-4 space-y-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs font-extrabold text-[#14532D] dark:text-emerald-300",
											children: ["Tonight’s Sunnah Action for ", activeStory.childName]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm font-semibold text-[var(--text-primary)] leading-snug",
											children: activeStory.sunnahAction
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-700/40 p-4 space-y-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs font-extrabold text-amber-800 dark:text-amber-300 inline-flex items-center gap-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Mom & Dad Bedtime Whisper" })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-semibold text-[var(--text-secondary)] leading-relaxed",
											children: activeStory.parentWhisper
										})]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3 pt-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									disabled: chapterIdx === 0,
									onClick: () => {
										audioManager.stopAll();
										triggerSelectionHaptic();
										setChapterIdx((i) => Math.max(0, i - 1));
									},
									className: "min-h-[48px] px-4 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-primary)] font-extrabold text-xs disabled:opacity-40 inline-flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Previous" })]
								}), chapterIdx < activeStory.chapters.length - 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										audioManager.stopAll();
										triggerSelectionHaptic();
										setChapterIdx((i) => Math.min(activeStory.chapters.length - 1, i + 1));
									},
									className: "flex-1 min-h-[48px] rounded-2xl bg-gradient-to-r from-[#14532D] to-[#16A34A] text-white font-extrabold text-sm shadow-sm inline-flex items-center justify-center gap-1.5 active:scale-[0.98] transition",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Next Page" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "w-4 h-4" })]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: handleFinishStory,
									className: "flex-1 min-h-[48px] rounded-2xl bg-gradient-to-b from-[#FDE073] via-[#F5B935] to-[#E5A31E] text-[#112A1E] font-extrabold text-sm shadow-md inline-flex items-center justify-center gap-1.5 active:scale-[0.98] transition",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: finishedAwarded ? "Story Complete! MashaAllah ★" : "Finish Story & Earn +5 ★" })]
								})]
							})
						]
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuestStarsShowerCelebration, {
				visible: showerBurst.visible,
				burstId: showerBurst.id,
				intensity: "grand",
				overlayOnly: true,
				autoDismissMs: 3400,
				onDismiss: () => setShowerBurst((prev) => ({
					...prev,
					visible: false
				}))
			})
		]
	}, "personalized-hero-story-modal") }), document.body);
};
// src/services/dailyTarbiyahPlanEngine.ts
/**
* Adaptive Daily 10-Minute Guided Tarbiyah Plan (3 focused blocks):
* - Adapts minutes & pacing to Child age band (4-6: 8m, 7-9: 10m, 10-12: 12m)
* - Surfaces mistake-driven Qaida revision automatically when quiz misses exist
* - Respects Pause/Resume and Missed-Day Kindness (zero harsh streak punishment)
*/
function buildDailyTarbiyahPlan(params) {
	const { child, language, dateKey, hasFamilyPlus } = params;
	const isHinglish = language === "hinglish" || language === "hi";
	const onboarding = loadLocalOnboardingProfile();
	const ageBand = inferAgeBandFromAge(child.age || 8);
	const focus = onboarding.childFocus || "balanced";
	const mistakeRevisions = getActiveQaidaRevisionRecommendations(child.id, 3);
	const kindnessState = evaluateMissedDayKindness({
		lastActiveDateKey: onboarding.lastActiveDateKey,
		todayDateKey: dateKey,
		planPaused: onboarding.planPaused,
		child
	});
	const completedQaidaIds = new Set(child.completedQaidaLessonIds || []);
	const nextQaidaLesson = NOORANI_QAIDA_COURSE_LESSONS.find((l) => !completedQaidaIds.has(l.id)) || NOORANI_QAIDA_COURSE_LESSONS[0];
	const completedStoryIds = new Set(child.completedStoryIds || []);
	const unlockedStories = EXPANDED_KIDS_STORIES.filter((_, idx) => hasFamilyPlus ? true : idx < 6);
	const nextStory = unlockedStories.find((s) => !completedStoryIds.has(s.id)) || unlockedStories[0];
	const qaidaDone = Boolean(child.questStepsCompleted?.quran);
	const storyOrDuaDone = Boolean(child.questStepsCompleted?.dua) || Boolean(nextStory && completedStoryIds.has(nextStory.id) && completedStoryIds.size > 0);
	const quizDeedDone = Boolean(child.questStepsCompleted?.quiz) || Boolean(child.questStepsCompleted?.family);
	const qaidaMin = ageBand === "4-6" ? 2 : ageBand === "10-12" ? 4 : 3;
	const storyMin = ageBand === "4-6" ? 4 : ageBand === "10-12" ? 4 : 4;
	const quizMin = ageBand === "4-6" ? 2 : ageBand === "10-12" ? 4 : 3;
	const qaidaSubtitle = mistakeRevisions.length > 0 ? `Review ${mistakeRevisions.map((m) => m.arabicText).join(" · ")} + ${nextQaidaLesson.title.en}` : nextQaidaLesson.title.en;
	const steps = [
		{
			id: "qaida",
			stepNumber: 1,
			minutes: qaidaMin,
			title: mistakeRevisions.length > 0 ? isHinglish ? `Qaida Revision (${mistakeRevisions.length} harf)` : `Qaida Gentle Review (${mistakeRevisions.length} to practice)` : isHinglish ? `Qaida Lesson ${nextQaidaLesson.lessonNumber} · Trace & Suno` : `Qaida Lesson ${nextQaidaLesson.lessonNumber} · Trace & Listen`,
			subtitle: qaidaSubtitle,
			completed: qaidaDone,
			targetRoute: "quran_learning",
			recommendedItemId: nextQaidaLesson.id
		},
		{
			id: "story",
			stepNumber: 2,
			minutes: storyMin,
			title: focus === "daily_duas" ? "Sunnah Story & Dua Time" : isHinglish ? "Interactive Storybook" : "Interactive Storybook",
			subtitle: nextStory?.localizedTitles?.[language] || nextStory?.title || "Prophet Nuh (AS)",
			completed: storyOrDuaDone,
			targetRoute: "stories",
			recommendedItemId: nextStory?.id
		},
		{
			id: "quiz_deed",
			stepNumber: 3,
			minutes: quizMin,
			title: isHinglish ? "Quick Quiz + Aaj Ka Nek Amal" : "Quick Quiz & Good Deed",
			subtitle: isHinglish ? "2-min Deen quiz aur 1 Sunnah good deed log karo" : "Answer today’s mini quiz or log 1 Sunnah good deed",
			completed: quizDeedDone,
			targetRoute: child.questStepsCompleted?.quiz ? "good_deed" : "daily_quiz"
		}
	];
	const completedCount = steps.filter((s) => s.completed).length;
	const totalMinutes = steps.reduce((sum, s) => sum + s.minutes, 0);
	const remainingMinutes = steps.filter((s) => !s.completed).reduce((sum, s) => sum + s.minutes, 0);
	return {
		childName: child.name,
		ageBand,
		focus,
		dateKey,
		totalMinutes,
		completedCount,
		remainingMinutes,
		isComplete: completedCount === steps.length,
		isPaused: onboarding.planPaused,
		kindnessState,
		mistakeRevisions,
		steps
	};
}
function buildWeeklyTarbiyahReport(child) {
	const qaidaCompletedCount = (child.completedQaidaLessonIds || []).length;
	const qaidaTotalCount = NOORANI_QAIDA_COURSE_LESSONS.length;
	const storiesCompletedCount = (child.completedStoryIds || []).length;
	const storiesTotalCount = EXPANDED_KIDS_STORIES.length;
	const duasMasteredCount = Math.max(0, child.pillarProgress?.duasPracticed || 0);
	const goodDeedsCount = (child.goodDeeds || []).length;
	const streakDays = Math.max(0, child.streakDays || 0);
	const starsEarned = Math.max(0, child.stars || 0);
	const hasActivityThisWeek = qaidaCompletedCount > 0 || storiesCompletedCount > 0 || duasMasteredCount > 0 || goodDeedsCount > 0 || starsEarned > 0;
	const weeklyMinutesEstimate = hasActivityThisWeek ? Math.max(10, Math.min(7, Math.max(1, streakDays)) * 10 + qaidaCompletedCount * 5) : 0;
	const headline = hasActivityThisWeek ? `MashaAllah! ${child.name} completed ${qaidaCompletedCount}/${qaidaTotalCount} Qaida lessons & ${storiesCompletedCount} stories` : `${child.name} hasn’t logged learning activity yet — complete 1 lesson to unlock your shareable card`;
	const whatsappShareText = [
		`🌙 *Ilmizo Weekly Tarbiyah Summary — ${child.name}*`,
		`━━━━━━━━━━━━━━━━━━`,
		`📖 Noorani Qaida: ${qaidaCompletedCount} / ${qaidaTotalCount} lessons`,
		`📚 Interactive Stories: ${storiesCompletedCount} / ${storiesTotalCount} read`,
		`🤲 Duas Practiced: ${duasMasteredCount}`,
		`💛 Sunnah Good Deeds: ${goodDeedsCount}`,
		`⭐ Stars Earned: ${starsEarned} · ${streakDays} active day(s)`,
		`━━━━━━━━━━━━━━━━━━`,
		`Shared voluntarily by parents from Ilmizo — Ad-Free, Offline-First Islamic Learning.`
	].join("\n");
	return {
		childName: child.name,
		streakDays,
		starsEarned,
		qaidaCompletedCount,
		qaidaTotalCount,
		storiesCompletedCount,
		storiesTotalCount,
		duasMasteredCount,
		goodDeedsCount,
		weeklyMinutesEstimate,
		hasActivityThisWeek,
		headline,
		whatsappShareText
	};
}
function escapeXml(raw) {
	return raw.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}
/**
* Generates a clean, privacy-safe self-contained SVG Weekly Progress Card
* (first name / nickname only, zero location/email/device IDs, 100% offline).
*/
function generateWeeklyProgressCardSvg(report) {
	return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="900" height="540" viewBox="0 0 900 540">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0F3826"/>
      <stop offset="100%" stop-color="#14532D"/>
    </linearGradient>
  </defs>
  <rect width="900" height="540" rx="32" fill="url(#bg)"/>
  <rect x="24" y="24" width="852" height="492" rx="24" fill="none" stroke="#F59E0B" stroke-opacity="0.45" stroke-width="2"/>
  <text x="56" y="78" fill="#FCD34D" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="800" letter-spacing="2">ILMIZO FAMILY TARBIYAH · WEEKLY SUMMARY</text>
  <text x="56" y="132" fill="#FFFFFF" font-family="system-ui, -apple-system, sans-serif" font-size="38" font-weight="800">MashaAllah, ${escapeXml(report.childName)}!</text>
  <text x="56" y="168" fill="#D1FAE5" font-family="system-ui, -apple-system, sans-serif" font-size="17" font-weight="600">${escapeXml(report.headline)}</text>

  <g transform="translate(56, 210)">
    <rect width="184" height="136" rx="20" fill="#FFFFFF" fill-opacity="0.1"/>
    <text x="20" y="54" fill="#FCD34D" font-family="system-ui, sans-serif" font-size="36" font-weight="800">${report.qaidaCompletedCount}/${report.qaidaTotalCount}</text>
    <text x="20" y="90" fill="#FFFFFF" font-family="system-ui, sans-serif" font-size="15" font-weight="700">Noorani Qaida</text>
    <text x="20" y="114" fill="#A7F3D0" font-family="system-ui, sans-serif" font-size="13">Lessons Mastered</text>
  </g>

  <g transform="translate(258, 210)">
    <rect width="184" height="136" rx="20" fill="#FFFFFF" fill-opacity="0.1"/>
    <text x="20" y="54" fill="#FCD34D" font-family="system-ui, sans-serif" font-size="36" font-weight="800">${report.storiesCompletedCount}/${report.storiesTotalCount}</text>
    <text x="20" y="90" fill="#FFFFFF" font-family="system-ui, sans-serif" font-size="15" font-weight="700">Storybooks</text>
    <text x="20" y="114" fill="#A7F3D0" font-family="system-ui, sans-serif" font-size="13">Stories Finished</text>
  </g>

  <g transform="translate(460, 210)">
    <rect width="184" height="136" rx="20" fill="#FFFFFF" fill-opacity="0.1"/>
    <text x="20" y="54" fill="#FCD34D" font-family="system-ui, sans-serif" font-size="36" font-weight="800">${report.duasMasteredCount}</text>
    <text x="20" y="90" fill="#FFFFFF" font-family="system-ui, sans-serif" font-size="15" font-weight="700">Sunnah Duas</text>
    <text x="20" y="114" fill="#A7F3D0" font-family="system-ui, sans-serif" font-size="13">&amp; ${report.goodDeedsCount} Good Deeds</text>
  </g>

  <g transform="translate(662, 210)">
    <rect width="182" height="136" rx="20" fill="#FFFFFF" fill-opacity="0.1"/>
    <text x="20" y="54" fill="#FCD34D" font-family="system-ui, sans-serif" font-size="36" font-weight="800">${report.starsEarned} ★</text>
    <text x="20" y="90" fill="#FFFFFF" font-family="system-ui, sans-serif" font-size="15" font-weight="700">${report.streakDays} Active Day(s)</text>
    <text x="20" y="114" fill="#A7F3D0" font-family="system-ui, sans-serif" font-size="13">~${report.weeklyMinutesEstimate} min learned</text>
  </g>

  <rect x="56" y="392" width="788" height="84" rx="20" fill="#FDFBF7"/>
  <text x="84" y="429" fill="#14532D" font-family="system-ui, sans-serif" font-size="18" font-weight="800">Ad-Free, Offline-First Islamic Learning for the Whole Family</text>
  <text x="84" y="456" fill="#475569" font-family="system-ui, sans-serif" font-size="14" font-weight="600">Generated privately on-device · No child tracking · No ads</text>
</svg>`;
}
export { recordChildQaidaMistake as C, markChildQaidaMistakeResolved as S, toggleAskedQuestionDiscussed as _, MADRASAH_JUZ_AMMA_PRESETS as a, getArabicLetterStrokeGuide as b, assignMadrasahHomework as c, loadChildAskedQuestionsLog as d, loadSavedHeroStories as f, submitMadrasahVoiceCheckin as g, searchSafeKidsQA as h, PersonalizedHeroStoryModal as i, getActiveMadrasahAssignmentForChild as l, renderPersonalizedPrintableKitDataUrl as m, buildWeeklyTarbiyahReport as n, PRINTABLE_KITS_CATALOG as o, recordChildAskedQuestion as p, generateWeeklyProgressCardSvg as r, approveMadrasahCheckin as s, buildDailyTarbiyahPlan as t, getAgeTierFromAge as u, QuestStarsShowerCelebration as v, saveChildLetterTracingProgress as w, loadChildQaidaMastery as x, getActiveQaidaRevisionRecommendations as y };
