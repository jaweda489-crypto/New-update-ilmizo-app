import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { O as ShieldCheck, Q as Lock, Ut as Check, in as ArrowLeft, kt as Crown, on as require_react, t as X, x as Sparkles } from "./vendor-icons-DYPQno8Q.js";
import { a as require_jsx_runtime, i as AnimatePresence, r as useReducedMotion, t as motion } from "./vendor-motion-DHL9Z7D6.js";
import { Ct as ScreenBackButton, Et as audioManager, F as detectBillingEnvironment, H as startLocalSevenDayTrialPatch, I as getEffectiveEntitlement, L as getTrialStatus, P as createParentGateChallenge, S as attemptPlayStoreRestore, U as verifyParentGateAnswer, V as resolvePlanText, b as ILMIZO_PLAN_CATALOG, jt as getGlobalAyahNumber, v as useIlmizo, x as attemptPlayStorePurchase, y as useTranslation } from "./index-XQOItMCL.js";
import { S as verifyAudioBlobIntegrity, a as fetchOrGetCachedQaidaSyllable, c as resolveWbwAudioUrlOrCached, o as fetchOrGetCachedStoryAudio } from "./studioAudioAndTajweedService-DTJ0cwpW.js";
// src/components/adult/FlagshipScreenHeader.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
/**
* Reusable Emerald Mosque Dawn Silhouette + Delicate Gold Pointed Arch backdrop
* so every inner screen, studio, modal, and hub matches the flagship Home/Quran/Salah aesthetic.
*/
var FlagshipHeaderBackdrop = ({ bannerOpacity = "subtle" }) => {
	const isVibrant = bannerOpacity === "vibrant";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: "/assets/illustrations/adult_mosque_banner.webp",
			alt: "",
			"aria-hidden": "true",
			loading: "eager",
			decoding: "async",
			referrerPolicy: "no-referrer",
			className: `absolute inset-0 w-full h-full object-cover object-[50%_38%] pointer-events-none select-none ${isVibrant ? "opacity-50 scale-[1.03] brightness-105" : "opacity-22"}`
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			"aria-hidden": "true",
			className: `absolute inset-0 pointer-events-none ${isVibrant ? "bg-gradient-to-b from-[#062517]/78 via-[#0B3B24]/48 to-[#07291A]/88" : "bg-gradient-to-b from-[#072719]/80 via-[#0B3923]/66 to-[#082A1A]/94"}`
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
		})
	] });
};
/**
* Shared flagship Emerald Mosque-Arch header matching the redesigned Home & Quran screens.
* Uses subtle dawn mosque artwork, restrained gold pointed arch line, and safe-area top padding.
*/
var FlagshipScreenHeader = ({ title, subtitle, rightSlot, showBack = true, onBack, bannerOpacity = "subtle", extraBottomPadding = false, children }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "relative overflow-hidden bg-gradient-to-b from-[#072B1B] via-[#0D3F26] to-[#0A321F] text-white rounded-b-[28px] shadow-[0_8px_24px_rgba(7,32,20,0.22)] border-b border-[#DFB958]/25",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlagshipHeaderBackdrop, { bannerOpacity }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: `relative z-10 px-4 pt-safe max-w-5xl mx-auto space-y-3 ${extraBottomPadding ? "pb-12" : "pb-4"}`,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-2 pt-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "min-w-[44px] flex items-center justify-start shrink-0",
						children: showBack && (onBack ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: onBack,
							"aria-label": "Go Back",
							title: "Go Back",
							className: "min-w-[44px] min-h-[44px] w-11 h-11 rounded-full bg-white/12 hover:bg-white/20 border border-[#DFB958]/40 text-[#FDE68A] flex items-center justify-center active:scale-95 transition",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-5 h-5" })
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScreenBackButton, { variant: "dark" }))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-center min-w-0 flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-[21px] font-extrabold tracking-tight text-white leading-tight truncate",
							children: title
						}), subtitle && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-medium text-emerald-100/85 tracking-wide mt-0.5 truncate",
							children: subtitle
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "min-w-[44px] flex items-center justify-end shrink-0",
						children: rightSlot
					})
				]
			}), children]
		})]
	});
};
// src/services/celebrationEffects.ts
var sharedChimeCtx = null;
function getChimeAudioContext() {
	if (typeof window === "undefined") return null;
	const Ctor = window.AudioContext || window.webkitAudioContext;
	if (!Ctor) return null;
	if (!sharedChimeCtx) try {
		sharedChimeCtx = new Ctor();
	} catch {
		return null;
	}
	if (sharedChimeCtx.state === "suspended") sharedChimeCtx.resume().catch(() => {});
	return sharedChimeCtx;
}
/**
* Plays a gentle synthesized harmonic chime strictly after an explicit user interaction,
* always respecting Ilmizo's global mute setting.
*/
function playGentleCelebrationChime(kind) {
	if (audioManager.getState().isMuted) return;
	const ctx = getChimeAudioContext();
	if (!ctx) return;
	const notes = kind === "lesson_complete" ? [
		523.25,
		659.25,
		783.99,
		1046.5
	] : kind === "star" ? [587.33, 880] : [523.25];
	const now = ctx.currentTime;
	notes.forEach((freq, idx) => {
		try {
			const osc = ctx.createOscillator();
			const gain = ctx.createGain();
			osc.type = "sine";
			osc.frequency.setValueAtTime(freq, now + idx * .085);
			gain.gain.setValueAtTime(1e-4, now + idx * .085);
			gain.gain.exponentialRampToValueAtTime(kind === "tap" ? .045 : .07, now + idx * .085 + .02);
			gain.gain.exponentialRampToValueAtTime(1e-4, now + idx * .085 + .24);
			osc.connect(gain);
			gain.connect(ctx.destination);
			osc.start(now + idx * .085);
			osc.stop(now + idx * .085 + .26);
		} catch {}
	});
}
// src/components/shared/FamilyPlusPaywallModal.tsx
var FamilyPlusPaywallModal = ({ open, onClose, triggerReason, skipParentGate = false, onUnlocked }) => {
	const { user, activeChild, updateUser, isParentPinConfigured, verifyEnteredParentPin } = useIlmizo();
	const { language } = useTranslation();
	const prefersReduced = useReducedMotion();
	const [gatePassed, setGatePassed] = (0, import_react.useState)(skipParentGate);
	const [challengeSeed, setChallengeSeed] = (0, import_react.useState)(() => Date.now());
	const [mathAnswer, setMathAnswer] = (0, import_react.useState)("");
	const [pinInput, setPinInput] = (0, import_react.useState)("");
	const [gateError, setGateError] = (0, import_react.useState)(null);
	const [selectedPlan, setSelectedPlan] = (0, import_react.useState)("family_199");
	const [billingStatus, setBillingStatus] = (0, import_react.useState)(null);
	const [actionStatus, setActionStatus] = (0, import_react.useState)(null);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const challenge = (0, import_react.useMemo)(() => createParentGateChallenge(challengeSeed), [challengeSeed]);
	const trialStatus = (0, import_react.useMemo)(() => getTrialStatus(user), [user]);
	const effectiveTier = (0, import_react.useMemo)(() => getEffectiveEntitlement(user), [user]);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		setGatePassed(skipParentGate);
		setChallengeSeed(Date.now());
		setMathAnswer("");
		setPinInput("");
		setGateError(null);
		setActionStatus(null);
		detectBillingEnvironment().then(setBillingStatus);
	}, [open, skipParentGate]);
	const handleParentGateSubmit = async (e) => {
		e.preventDefault();
		setGateError(null);
		if (isParentPinConfigured && pinInput.trim().length > 0) {
			if (await verifyEnteredParentPin(pinInput.trim())) {
				setGatePassed(true);
				return;
			}
			setGateError("Incorrect Parent PIN. Or solve the multiplication problem below.");
			return;
		}
		if (verifyParentGateAnswer(challenge, mathAnswer)) {
			setGatePassed(true);
			return;
		}
		setGateError("Please enter the correct answer so only a parent continues.");
	};
	const handleStartSevenDayTrial = () => {
		const patch = startLocalSevenDayTrialPatch();
		updateUser(patch);
		playGentleCelebrationChime("lesson_complete");
		const msg = language === "hinglish" || language === "hi" ? "MashaAllah! 7-Day Free Family Plus Trial shuru ho gaya!" : "MashaAllah! Your 7-Day Free Family Plus Trial is now active!";
		setActionStatus({
			ok: true,
			text: msg
		});
		onUnlocked?.(msg);
		window.setTimeout(() => {
			onClose();
		}, 900);
	};
	const handlePurchasePlan = async () => {
		setBusy(true);
		setActionStatus(null);
		const res = await attemptPlayStorePurchase(selectedPlan);
		setBusy(false);
		if (res.ok && res.patch) {
			updateUser(res.patch);
			playGentleCelebrationChime("lesson_complete");
			setActionStatus({
				ok: true,
				text: res.message
			});
			onUnlocked?.(res.message);
			window.setTimeout(() => onClose(), 900);
			return;
		}
		setActionStatus({
			ok: false,
			text: res.message
		});
	};
	const handleRestore = async () => {
		setBusy(true);
		const res = await attemptPlayStoreRestore(user);
		setBusy(false);
		if (res.patch) {
			updateUser(res.patch);
			if (res.ok) playGentleCelebrationChime("star");
		}
		setActionStatus({
			ok: res.ok,
			text: res.message
		});
	};
	const localizedPitch = (0, import_react.useMemo)(() => {
		if (language === "hi") return {
			eyebrow: "अभिभावकों के लिए सुरक्षित अनलॉक",
			title: "इल्मीज़ो फ़ैमिली प्लस — ₹16 / महीना",
			sub: "बिना किसी विज्ञापन के 5 बच्चों के लिए 17-सबक़ इंटरैक्टिव नूरानी क़ायदा, लेटर ट्रेसिंग और 49 मल्टी-सीन कहानियाँ।",
			trialBtn: "7 दिन मुफ़्त ट्रायल शुरू करें (₹0 अभी)"
		};
		if (language === "ur") return {
			eyebrow: "والدین کے لیے محفوظ ان لاک",
			title: "علمیزو فیملی پلس — صرف ₹16 / ماہ",
			sub: "بغیر اشتہارات کے 5 بچوں کے لیے 17 اسباق کا انٹرایکٹو نورانی قاعدہ، لیٹر ٹریسنگ اور 49 ملٹی سین کہانیاں۔",
			trialBtn: "7 دن کا مفت ٹرائل شروع کریں (₹0 ابھی)"
		};
		if (language === "hinglish") return {
			eyebrow: "Parent-Gated Family Unlock",
			title: "Ilmizo Family Plus — Sirf ₹16 / mahina",
			sub: "Zero Ads · 5 Kids Profiles · Interactive 17-Lesson Noorani Qaida + Tracing + 49 Multi-Scene Storybooks.",
			trialBtn: "Start 7-Day Free Family Trial (₹0 Now)"
		};
		if (language === "ar") return {
			eyebrow: "بوابة الوالدين الآمنة",
			title: "علميزو للعائلة بلس",
			sub: "دون إعلانات · حتى ٥ أطفال · القاعدة النورانية ١٧ درساً وتتبع الحروف و٤٩ قصة تفاعلية.",
			trialBtn: "ابدأ تجربة مجانية لمدة ٧ أيام"
		};
		return {
			eyebrow: "Parent-Verified Family Plan",
			title: "Ilmizo Family Plus — ~₹16 / month",
			sub: "Zero Ads · Up to 5 Kids Profiles · Interactive 17-Lesson Noorani Qaida + Letter Tracing + 49 Multi-Scene Storybooks.",
			trialBtn: "Start 7-Day Free Family Trial (₹0 Now)"
		};
	}, [language]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: open && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		role: "dialog",
		"aria-modal": "true",
		"aria-label": "Ilmizo Family Plus",
		initial: { opacity: 0 },
		animate: { opacity: 1 },
		exit: { opacity: 0 },
		transition: { duration: prefersReduced ? .05 : .2 },
		className: "fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4 overflow-y-auto",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
			initial: prefersReduced ? { opacity: 0 } : {
				opacity: 0,
				y: 28,
				scale: .97
			},
			animate: {
				opacity: 1,
				y: 0,
				scale: 1
			},
			exit: prefersReduced ? { opacity: 0 } : {
				opacity: 0,
				y: 20,
				scale: .97
			},
			transition: {
				duration: prefersReduced ? .05 : .26,
				ease: [
					.16,
					1,
					.3,
					1
				]
			},
			className: "w-full max-w-lg rounded-t-[28px] sm:rounded-[28px] bg-[var(--bg-sheet)] text-[var(--text-primary)] shadow-2xl border border-amber-400/35 overflow-hidden max-h-[92vh] flex flex-col",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative overflow-hidden bg-gradient-to-br from-[#0A291B] via-[#14532D] to-[#082216] text-white p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						"aria-hidden": "true",
						className: "absolute -right-8 -top-8 w-36 h-36 rounded-full bg-amber-400/15 blur-2xl pointer-events-none"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						"aria-label": "Close Family Plus dialog",
						className: "absolute top-4 right-4 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition z-10",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative z-10",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "inline-flex items-center gap-2 mb-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "w-8 h-8 rounded-xl bg-gradient-to-br from-[#FDE68A] to-[#D97706] text-emerald-950 flex items-center justify-center shadow-sm",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "w-4 h-4" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] font-extrabold uppercase tracking-wider text-amber-300",
									children: localizedPitch.eyebrow
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-xl font-extrabold pr-10 leading-snug",
								children: localizedPitch.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-emerald-100/90 mt-1.5 leading-relaxed",
								children: triggerReason || localizedPitch.sub
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap items-center gap-2 mt-3",
								children: [
									"114 Surahs Free",
									"100% Offline",
									"Zero Ads"
								].map((badge) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "px-2.5 py-1 rounded-full bg-white/10 border border-amber-300/25 text-[11px] font-bold text-amber-200",
									children: badge
								}, badge))
							})
						]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "p-5 overflow-y-auto space-y-4",
				children: !gatePassed ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleParentGateSubmit,
					className: "space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl bg-amber-50 dark:bg-amber-950/35 border border-amber-200 dark:border-amber-500/30 p-4 space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 text-amber-950 dark:text-amber-200",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-5 h-5 text-amber-700 dark:text-amber-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-sm font-extrabold",
									children: "Ask a Parent to Continue"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-[var(--text-secondary)] leading-relaxed",
								children: "To protect children from accidental purchases (Google Play Families Policy), please verify you are a parent before viewing plans or activating the free trial."
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-4 space-y-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-extrabold text-[var(--text-secondary)]",
										children: "Quick Parent Check: What is"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-lg font-extrabold text-[#14532D] dark:text-emerald-300 tabular-nums",
										children: [challenge.question, " = ?"]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "number",
									inputMode: "numeric",
									value: mathAnswer,
									onChange: (e) => setMathAnswer(e.target.value),
									placeholder: "Enter answer...",
									"aria-label": "Parent math verification answer",
									className: "ilmizo-input w-full rounded-xl px-3.5 py-2.5 text-sm font-bold"
								}),
								isParentPinConfigured && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "pt-2 border-t border-[var(--divider)] space-y-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-[11px] font-bold text-[var(--text-secondary)]",
										children: "Or enter your 4-digit Parent PIN"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "password",
										inputMode: "numeric",
										maxLength: 4,
										value: pinInput,
										onChange: (e) => setPinInput(e.target.value.replace(/\D/g, "").slice(0, 4)),
										placeholder: "••••",
										"aria-label": "4-digit Parent PIN",
										className: "ilmizo-input w-full rounded-xl px-3.5 py-2.5 text-sm font-bold tracking-widest"
									})]
								})
							]
						}),
						gateError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-bold text-rose-700 dark:text-rose-200 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-500/30 rounded-xl px-3 py-2",
							children: gateError
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: onClose,
								className: "px-4 py-3 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-xs font-bold text-[var(--text-primary)] min-h-[44px]",
								children: "Cancel"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "submit",
								className: "flex-1 py-3 rounded-xl bg-[#14532D] hover:bg-emerald-800 text-white text-xs font-extrabold min-h-[44px] transition",
								children: "Verify Parent & Continue →"
							})]
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4",
					children: [
						activeChild && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-3.5 space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[11px] font-extrabold text-[#14532D] dark:text-emerald-300 tabular-nums",
								children: [
									activeChild.name,
									"’s Verified Local Progress · ",
									(activeChild.completedQaidaLessonIds || []).length,
									"/17 Qaida · ",
									(activeChild.completedStoryIds || []).length,
									"/49 Stories · ",
									activeChild.stars || 0,
									" ★"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-[var(--text-secondary)] leading-relaxed",
								children: trialStatus.isTrialActive ? `Keep ${activeChild.name}’s ${activeChild.streakDays || 1}-day learning habit going after your trial ends — zero ads, 100% offline.` : `Unlock Lessons 4–17 of Noorani Qaida, all 49 multi-scene storybooks, and up to 5 child profiles with zero ads.`
							})]
						}),
						!trialStatus.isTrialActive && effectiveTier === "free" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl bg-gradient-to-r from-amber-50 to-emerald-50 dark:from-amber-950/40 dark:to-emerald-950/40 border border-[#D4AF37]/70 p-4 space-y-2.5 shadow-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex items-start justify-between gap-2",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs font-extrabold text-[#14532D] dark:text-amber-300 flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Try Everything Free for 7 Days — No Card Required" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-[var(--text-secondary)] mt-1",
									children: "Unlock all 17 Noorani Qaida lessons with Letter Tracing & 5Q Audio Quizzes, all 49 multi-scene stories, and 5 child slots immediately."
								})] })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: handleStartSevenDayTrial,
								className: "w-full py-3 rounded-xl bg-gradient-to-r from-[#FDE68A] via-[#F59E0B] to-[#D97706] hover:brightness-105 text-emerald-950 font-extrabold text-xs shadow-sm min-h-[44px] transition",
								children: localizedPitch.trialBtn
							})]
						}),
						trialStatus.isTrialActive && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-500/35 p-3 flex items-center justify-between text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-extrabold text-emerald-950 dark:text-emerald-200",
								children: "7-Day Free Family Trial Active"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-bold text-emerald-800 dark:text-emerald-300 tabular-nums",
								children: [trialStatus.daysRemaining, " day(s) left"]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-2.5",
							children: ILMIZO_PLAN_CATALOG.filter((p) => p.id !== "free").map((plan) => {
								const isSelected = selectedPlan === plan.id;
								const isPopular = plan.id === "family_199";
								const planTitle = resolvePlanText(plan.title, language);
								const planTagline = resolvePlanText(plan.tagline, language);
								const features = resolvePlanText(plan.features, language);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setSelectedPlan(plan.id),
									className: `w-full text-left rounded-2xl p-4 border transition space-y-2 ${isSelected ? "border-[#14532D] dark:border-emerald-400 ring-2 ring-[#14532D]/20 dark:ring-emerald-400/25 bg-[var(--bg-surface)] shadow-sm" : isPopular ? "border-amber-400/70 dark:border-amber-500/45 bg-[var(--bg-surface)] hover:border-amber-400" : "border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-start justify-between gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] font-extrabold text-amber-800 dark:text-amber-300 uppercase tracking-wide",
												children: plan.id === "family_199" ? "Most Popular · Best Value" : plan.id === "lifetime_499" ? "One-Time Forever" : "Adult Focus"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
												className: "text-sm font-extrabold text-[var(--text-primary)] mt-0.5 flex items-center gap-1.5",
												children: [isPopular && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "w-4 h-4 text-amber-500 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: planTitle })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] text-[var(--text-secondary)] mt-0.5",
												children: planTagline
											})
										] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-right shrink-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-base font-extrabold text-[#14532D] dark:text-emerald-300 tabular-nums",
												children: plan.priceInrLabel
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] font-semibold text-[var(--text-muted)] tabular-nums",
												children: plan.monthlyEquivalentLabel
											})]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
										className: "space-y-1 pt-1 border-t border-[var(--divider)] text-[11px] text-[var(--text-secondary)]",
										children: features.map((feat) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "flex items-center gap-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: feat })]
										}, feat))
									})]
								}, plan.id);
							})
						}),
						actionStatus && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: `rounded-xl p-3 text-xs font-bold border ${actionStatus.ok ? "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-500/35 text-emerald-950 dark:text-emerald-200" : "bg-amber-50 dark:bg-amber-950/40 border-amber-300 dark:border-amber-500/35 text-amber-950 dark:text-amber-200"}`,
							children: actionStatus.text
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2 pt-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: busy,
								onClick: () => void handlePurchasePlan(),
								className: "w-full py-3.5 rounded-xl bg-gradient-to-r from-[#14532D] to-[#16A34A] hover:brightness-105 disabled:opacity-60 text-white font-extrabold text-xs shadow-md min-h-[48px] flex items-center justify-center gap-2 transition",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: busy ? "Connecting to Google Play..." : billingStatus?.canLaunchRealCheckout ? `Subscribe via Google Play (${ILMIZO_PLAN_CATALOG.find((p) => p.id === selectedPlan)?.priceInrLabel})` : `Continue with ${ILMIZO_PLAN_CATALOG.find((p) => p.id === selectedPlan)?.title.en} (Play Store / Preview)` })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2 text-[11px] text-[var(--text-secondary)] pt-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => void handleRestore(),
									className: "font-bold text-emerald-800 dark:text-emerald-300 hover:underline py-1.5",
									children: "Restore Purchases"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "truncate max-w-[260px]",
									children: billingStatus?.status === "android_play_billing_ready" ? "Google Play Billing Verified" : "Web/Offline Preview · No Card Charged"
								})]
							})]
						})
					]
				})
			})]
		})
	}) });
};
// src/services/parentRewardsEngine.ts
var PARENT_REWARDS_STORAGE_KEY = "ilmizo_parent_rewards_v1";
var MAX_REWARDS_STORED = 60;
var PARENT_REWARD_PRESETS = [
	{
		title: "Ice Cream Treat",
		iconKey: "ice_cream",
		starCost: 40
	},
	{
		title: "Choose Family Dinner",
		iconKey: "dinner",
		starCost: 50
	},
	{
		title: "Extra Park Outing",
		iconKey: "park",
		starCost: 60
	},
	{
		title: "New Islamic Storybook",
		iconKey: "book",
		starCost: 100
	}
];
var VALID_ICON_KEYS = /* @__PURE__ */ new Set([
	"ice_cream",
	"park",
	"book",
	"dinner",
	"gift",
	"outing"
]);
function getStorageSafe() {
	try {
		if (typeof globalThis !== "undefined" && "localStorage" in globalThis && globalThis.localStorage) return globalThis.localStorage;
	} catch {}
	return null;
}
function saveAllRewards(records) {
	const trimmed = records.slice(0, MAX_REWARDS_STORED);
	const storage = getStorageSafe();
	if (storage) try {
		storage.setItem(PARENT_REWARDS_STORAGE_KEY, JSON.stringify(trimmed));
	} catch {}
	return trimmed;
}
function loadAllParentRewards() {
	const storage = getStorageSafe();
	if (!storage) return [];
	try {
		const raw = storage.getItem(PARENT_REWARDS_STORAGE_KEY);
		if (!raw) return [];
		const parsed = JSON.parse(raw);
		if (!Array.isArray(parsed)) return [];
		const valid = [];
		for (const item of parsed) {
			if (!item || typeof item !== "object") continue;
			const r = item;
			if (typeof r.id === "string" && typeof r.childId === "string" && typeof r.title === "string" && r.title.trim().length > 0 && typeof r.starCost === "number" && Number.isFinite(r.starCost)) {
				const iconKey = typeof r.iconKey === "string" && VALID_ICON_KEYS.has(r.iconKey) ? r.iconKey : "gift";
				const status = r.status === "requested" || r.status === "fulfilled" ? r.status : "active";
				valid.push({
					id: r.id,
					childId: r.childId,
					title: r.title.trim().slice(0, 60),
					iconKey,
					starCost: Math.max(10, Math.min(500, Math.round(r.starCost))),
					status,
					requestedAtIso: typeof r.requestedAtIso === "string" ? r.requestedAtIso : void 0,
					fulfilledAtIso: typeof r.fulfilledAtIso === "string" ? r.fulfilledAtIso : void 0,
					createdAtIso: typeof r.createdAtIso === "string" ? r.createdAtIso : (/* @__PURE__ */ new Date()).toISOString()
				});
			}
		}
		return valid;
	} catch {
		return [];
	}
}
function loadParentRewardsForChild(childId) {
	return loadAllParentRewards().filter((r) => r.childId === childId);
}
function createParentReward(params) {
	const all = loadAllParentRewards();
	const title = params.title.trim().slice(0, 60);
	if (title.length < 2) return {
		ok: false,
		rewards: all.filter((r) => r.childId === params.childId),
		error: "Please enter a reward name (at least 2 characters)."
	};
	const parsedCost = Math.round(Number(params.starCost));
	if (!Number.isFinite(parsedCost) || parsedCost < 10 || parsedCost > 500) return {
		ok: false,
		rewards: all.filter((r) => r.childId === params.childId),
		error: `Star goal must be between 10 and 500 stars.`
	};
	const iconKey = params.iconKey && VALID_ICON_KEYS.has(params.iconKey) ? params.iconKey : "gift";
	const reward = {
		id: `rew_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
		childId: params.childId,
		title,
		iconKey,
		starCost: parsedCost,
		status: "active",
		createdAtIso: (/* @__PURE__ */ new Date()).toISOString()
	};
	return {
		ok: true,
		reward,
		rewards: saveAllRewards([reward, ...all]).filter((r) => r.childId === params.childId)
	};
}
function requestRewardRedemption(params) {
	const all = loadAllParentRewards();
	const idx = all.findIndex((r) => r.id === params.rewardId && r.childId === params.childId);
	if (idx < 0) return {
		ok: false,
		rewards: all.filter((r) => r.childId === params.childId),
		error: "Reward not found."
	};
	const target = all[idx];
	if (target.status !== "active") return {
		ok: false,
		rewards: all.filter((r) => r.childId === params.childId),
		error: "This reward has already been requested or given."
	};
	if (params.childStars < target.starCost) return {
		ok: false,
		rewards: all.filter((r) => r.childId === params.childId),
		error: `Need ${target.starCost - params.childStars} more stars to claim "${target.title}".`
	};
	all[idx] = {
		...target,
		status: "requested",
		requestedAtIso: (/* @__PURE__ */ new Date()).toISOString()
	};
	return {
		ok: true,
		rewards: saveAllRewards(all).filter((r) => r.childId === params.childId)
	};
}
function fulfillParentReward(params) {
	const all = loadAllParentRewards();
	const idx = all.findIndex((r) => r.id === params.rewardId && r.childId === params.childId);
	if (idx < 0) return {
		ok: false,
		rewards: all.filter((r) => r.childId === params.childId)
	};
	const updated = {
		...all[idx],
		status: "fulfilled",
		fulfilledAtIso: (/* @__PURE__ */ new Date()).toISOString()
	};
	all[idx] = updated;
	return {
		ok: true,
		reward: updated,
		rewards: saveAllRewards(all).filter((r) => r.childId === params.childId)
	};
}
function declineRewardRequest(params) {
	const all = loadAllParentRewards();
	const idx = all.findIndex((r) => r.id === params.rewardId && r.childId === params.childId);
	if (idx >= 0 && all[idx].status === "requested") all[idx] = {
		...all[idx],
		status: "active",
		requestedAtIso: void 0
	};
	return saveAllRewards(all).filter((r) => r.childId === params.childId);
}
function deleteParentReward(rewardId, childId) {
	return saveAllRewards(loadAllParentRewards().filter((r) => r.id !== rewardId)).filter((r) => r.childId === childId);
}
function getNextTargetRewardForChild(childId, currentStars) {
	const childRewards = loadParentRewardsForChild(childId);
	const pendingClaim = childRewards.find((r) => r.status === "requested");
	if (pendingClaim) return {
		reward: pendingClaim,
		starsRemaining: 0,
		progressPct: 100,
		isReadyToClaim: false
	};
	const active = childRewards.filter((r) => r.status === "active").sort((a, b) => a.starCost - b.starCost);
	if (active.length === 0) return null;
	const target = active[0];
	const starsRemaining = Math.max(0, target.starCost - currentStars);
	return {
		reward: target,
		starsRemaining,
		progressPct: Math.min(100, Math.max(0, Math.round(currentStars / target.starCost * 100))),
		isReadyToClaim: starsRemaining === 0
	};
}
function drawRoundedRect(ctx, x, y, w, h, r) {
	ctx.beginPath();
	ctx.moveTo(x + r, y);
	ctx.arcTo(x + w, y, x + w, y + h, r);
	ctx.arcTo(x + w, y + h, x, y + h, r);
	ctx.arcTo(x, y + h, x, y, r);
	ctx.arcTo(x, y, x + w, y, r);
	ctx.closePath();
}
/**
* Renders a crisp 1200x760 high-DPI PNG Weekly Tarbiyah Report Card completely offline
* via HTML5 Canvas so parents can save to gallery or share directly on WhatsApp.
*/
async function renderWeeklyReportCardPngBlob(report, nextReward) {
	if (typeof document === "undefined") return null;
	const width = 1200;
	const height = 760;
	const canvas = document.createElement("canvas");
	canvas.width = width;
	canvas.height = height;
	const ctx = canvas.getContext("2d");
	if (!ctx) return null;
	const bg = ctx.createLinearGradient(0, 0, width, height);
	bg.addColorStop(0, "#072B1B");
	bg.addColorStop(.55, "#114A2B");
	bg.addColorStop(1, "#092F1D");
	ctx.fillStyle = bg;
	drawRoundedRect(ctx, 0, 0, width, height, 42);
	ctx.fill();
	ctx.strokeStyle = "rgba(245, 185, 53, 0.55)";
	ctx.lineWidth = 3;
	drawRoundedRect(ctx, 28, 28, 1144, 704, 30);
	ctx.stroke();
	ctx.save();
	ctx.fillStyle = "rgba(253, 224, 115, 0.14)";
	ctx.beginPath();
	ctx.arc(1055, 130, 62, 0, Math.PI * 2);
	ctx.fill();
	ctx.fillStyle = "#0D3E24";
	ctx.beginPath();
	ctx.arc(1078, 118, 52, 0, Math.PI * 2);
	ctx.fill();
	ctx.restore();
	ctx.fillStyle = "#FCD34D";
	ctx.font = "800 20px system-ui, -apple-system, sans-serif";
	ctx.fillText("ILMIZO FAMILY TARBIYAH  ·  WEEKLY PROGRESS REPORT", 68, 92);
	ctx.fillStyle = "#FFFFFF";
	ctx.font = "800 52px system-ui, -apple-system, sans-serif";
	ctx.fillText(`MashaAllah, ${report.childName}!`, 68, 162);
	ctx.fillStyle = "#D1FAE5";
	ctx.font = "600 23px system-ui, -apple-system, sans-serif";
	const subText = report.hasActivityThisWeek ? `${report.streakDays} active day(s)  ·  ~${report.weeklyMinutesEstimate} minutes of calm Islamic learning` : "Ready to begin this week’s 10-minute daily Islamic Tarbiyah journey";
	ctx.fillText(subText, 68, 206);
	const tiles = [
		{
			value: `${report.qaidaCompletedCount}/${report.qaidaTotalCount}`,
			title: "Noorani Qaida",
			sub: "Lessons Mastered"
		},
		{
			value: `${report.storiesCompletedCount}/${report.storiesTotalCount}`,
			title: "Storybooks",
			sub: "Stories Finished"
		},
		{
			value: `${report.duasMasteredCount}`,
			title: "Sunnah Duas",
			sub: `& ${report.goodDeedsCount} Good Deeds`
		},
		{
			value: `${report.starsEarned} ★`,
			title: "Total Stars",
			sub: `${report.streakDays}-Day Streak`
		}
	];
	const cardW = 248;
	const cardH = 186;
	const startX = 68;
	const startY = 256;
	tiles.forEach((tile, idx) => {
		const x = startX + idx * 272;
		ctx.fillStyle = "rgba(255, 255, 255, 0.1)";
		drawRoundedRect(ctx, x, startY, cardW, cardH, 24);
		ctx.fill();
		ctx.strokeStyle = "rgba(253, 230, 138, 0.22)";
		ctx.lineWidth = 1.5;
		ctx.stroke();
		ctx.fillStyle = "#FCD34D";
		ctx.font = "800 46px system-ui, -apple-system, sans-serif";
		ctx.fillText(tile.value, x + 24, 328);
		ctx.fillStyle = "#FFFFFF";
		ctx.font = "700 22px system-ui, -apple-system, sans-serif";
		ctx.fillText(tile.title, x + 24, 374);
		ctx.fillStyle = "#A7F3D0";
		ctx.font = "600 18px system-ui, -apple-system, sans-serif";
		ctx.fillText(tile.sub, x + 24, 406);
	});
	if (nextReward) {
		ctx.fillStyle = "rgba(245, 185, 53, 0.16)";
		drawRoundedRect(ctx, 68, 474, 1064, 86, 22);
		ctx.fill();
		ctx.strokeStyle = "rgba(253, 224, 115, 0.45)";
		ctx.lineWidth = 1.5;
		ctx.stroke();
		ctx.fillStyle = "#FDE68A";
		ctx.font = "800 20px system-ui, -apple-system, sans-serif";
		ctx.fillText("NEXT FAMILY REWARD GOAL", 98, 510);
		ctx.fillStyle = "#FFFFFF";
		ctx.font = "700 24px system-ui, -apple-system, sans-serif";
		const progressLabel = `${nextReward.title}  (${Math.min(report.starsEarned, nextReward.starCost)} / ${nextReward.starCost} ★)`;
		ctx.fillText(progressLabel, 98, 544);
	}
	const footerY = nextReward ? 592 : 536;
	ctx.fillStyle = "#FAF6EC";
	drawRoundedRect(ctx, 68, footerY, 1064, 108, 24);
	ctx.fill();
	ctx.fillStyle = "#14532D";
	ctx.font = "800 24px system-ui, -apple-system, sans-serif";
	ctx.fillText("Ilmizo — Ad-Free, Offline-First Islamic Learning for Muslim Families", 98, footerY + 46);
	ctx.fillStyle = "#475569";
	ctx.font = "600 19px system-ui, -apple-system, sans-serif";
	ctx.fillText("Generated privately on-device · First name only · Zero child tracking · Zero ads", 98, footerY + 82);
	return new Promise((resolve) => {
		canvas.toBlob((blob) => resolve(blob), "image/png", .96);
	});
}
// src/services/humanDuaAndQaidaAudio.ts
var HUMAN_DUA_QAIDA_CACHE_NAME = "ilmizo-human-dua-qaida-audio-v1";
var hisnChapterUrl = (chapterNum) => `https://www.hisnmuslim.com/audio/ar/ar_7esn_AlMoslem_by_Doors_${String(chapterNum).padStart(3, "0")}.mp3`;
/**
* Authentic human MP3 recordings:
* - Quranic Duas use Sheikh Mishary Rashid Alafasy's exact Ayah MP3 matching that verse.
* - Prophetic / Masnoon Hadith Duas use authentic Hisn al-Muslim chapter human Arabic MP3s.
*/
var HUMAN_DUA_AUDIO_MAP = {
	dua_waking: {
		id: "dua_waking",
		reciterName: "Hisn al-Muslim Human Audio",
		mp3Url: hisnChapterUrl(2),
		quranReference: "Hisn al-Muslim Ch. 1 (Waking Up)",
		isHumanRecording: true
	},
	dua_waking_health_dhikr: {
		id: "dua_waking_health_dhikr",
		reciterName: "Hisn al-Muslim Human Audio",
		mp3Url: hisnChapterUrl(2),
		quranReference: "Hisn al-Muslim Ch. 1 (Health & Spirit Restored)",
		isHumanRecording: true
	},
	dua_before_eating: {
		id: "dua_before_eating",
		reciterName: "Hisn al-Muslim Human Audio",
		mp3Url: hisnChapterUrl(69),
		quranReference: "Hisn al-Muslim Ch. 69 (Before Eating)",
		isHumanRecording: true
	},
	dua_Before_eating: {
		id: "dua_Before_eating",
		reciterName: "Hisn al-Muslim Human Audio",
		mp3Url: hisnChapterUrl(69),
		quranReference: "Hisn al-Muslim Ch. 69 (Before Eating)",
		isHumanRecording: true
	},
	dua_forgot_bismillah: {
		id: "dua_forgot_bismillah",
		reciterName: "Hisn al-Muslim Human Audio",
		mp3Url: hisnChapterUrl(69),
		quranReference: "Hisn al-Muslim Ch. 69 (If Bismillah Was Forgotten)",
		isHumanRecording: true
	},
	dua_after_eating: {
		id: "dua_after_eating",
		reciterName: "Hisn al-Muslim Human Audio",
		mp3Url: hisnChapterUrl(70),
		quranReference: "Hisn al-Muslim Ch. 70 (After Eating)",
		isHumanRecording: true
	},
	dua_drinking_milk: {
		id: "dua_drinking_milk",
		reciterName: "Hisn al-Muslim Human Audio",
		mp3Url: hisnChapterUrl(72),
		quranReference: "Hisn al-Muslim Ch. 72 (Drinking / Offered Drink)",
		isHumanRecording: true
	},
	dua_host_meal_blessing: {
		id: "dua_host_meal_blessing",
		reciterName: "Hisn al-Muslim Human Audio",
		mp3Url: hisnChapterUrl(71),
		quranReference: "Hisn al-Muslim Ch. 71 (Dua for the Host)",
		isHumanRecording: true
	},
	dua_breaking_fast_iftar: {
		id: "dua_breaking_fast_iftar",
		reciterName: "Hisn al-Muslim Human Audio",
		mp3Url: hisnChapterUrl(68),
		quranReference: "Hisn al-Muslim Ch. 68 (Breaking Fast / Iftar)",
		isHumanRecording: true
	},
	dua_sleep: {
		id: "dua_sleep",
		reciterName: "Hisn al-Muslim Human Audio",
		mp3Url: hisnChapterUrl(29),
		quranReference: "Hisn al-Muslim Ch. 28 (Before Sleeping)",
		isHumanRecording: true
	},
	dua_sleep_tasbih_fatimah: {
		id: "dua_sleep_tasbih_fatimah",
		reciterName: "Hisn al-Muslim Human Audio",
		mp3Url: hisnChapterUrl(29),
		quranReference: "Hisn al-Muslim Ch. 28 (Before Sleeping — Tasbih Fatimah)",
		isHumanRecording: true
	},
	dua_sleep_side_trust: {
		id: "dua_sleep_side_trust",
		reciterName: "Hisn al-Muslim Human Audio",
		mp3Url: hisnChapterUrl(29),
		quranReference: "Hisn al-Muslim Ch. 28 (Sleeping on Right Side)",
		isHumanRecording: true
	},
	dua_sleep_last_two_ayat_baqarah: {
		id: "dua_sleep_last_two_ayat_baqarah",
		reciterName: "Sheikh Mishary Rashid Alafasy",
		mp3Url: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/292.mp3",
		quranReference: "Quran 2:285 (Last Two Ayat of Al-Baqarah)",
		isHumanRecording: true
	},
	dua_morning_ayatul_kursi: {
		id: "dua_morning_ayatul_kursi",
		reciterName: "Sheikh Mishary Rashid Alafasy",
		mp3Url: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/262.mp3",
		quranReference: "Quran 2:255 (Ayat al-Kursi)",
		isHumanRecording: true
	},
	dua_knowledge: {
		id: "dua_knowledge",
		reciterName: "Sheikh Mishary Rashid Alafasy",
		mp3Url: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/2462.mp3",
		quranReference: "Quran 20:114 (Rabbi Zidni Ilma)",
		isHumanRecording: true
	},
	dua_parents: {
		id: "dua_parents",
		reciterName: "Sheikh Mishary Rashid Alafasy",
		mp3Url: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/2053.mp3",
		quranReference: "Quran 17:24 (Rabbirhamhuma kama rabbayani saghira)",
		isHumanRecording: true
	},
	dua_parents_ibrahim_forgiveness: {
		id: "dua_parents_ibrahim_forgiveness",
		reciterName: "Sheikh Mishary Rashid Alafasy",
		mp3Url: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/1791.mp3",
		quranReference: "Quran 14:41 (Rabbana-ghfir li wa li-walidayya)",
		isHumanRecording: true
	},
	dua_family_coolness: {
		id: "dua_family_coolness",
		reciterName: "Sheikh Mishary Rashid Alafasy",
		mp3Url: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/2929.mp3",
		quranReference: "Quran 25:74 (Rabbana hab lana min azwajina)",
		isHumanRecording: true
	},
	dua_rabbana_atina: {
		id: "dua_rabbana_atina",
		reciterName: "Sheikh Mishary Rashid Alafasy",
		mp3Url: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/208.mp3",
		quranReference: "Quran 2:201 (Rabbana atina fid-dunya hasanah)",
		isHumanRecording: true
	},
	dua_daily_rabbana_atina: {
		id: "dua_daily_rabbana_atina",
		reciterName: "Sheikh Mishary Rashid Alafasy",
		mp3Url: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/208.mp3",
		quranReference: "Quran 2:201 (Rabbana atina fid-dunya hasanah)",
		isHumanRecording: true
	},
	dua_daily_steadfast_heart: {
		id: "dua_daily_steadfast_heart",
		reciterName: "Sheikh Mishary Rashid Alafasy",
		mp3Url: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/301.mp3",
		quranReference: "Quran 3:8 (Rabbana la tuzigh qulubana)",
		isHumanRecording: true
	},
	dua_gratitude_sulayman_inspire: {
		id: "dua_gratitude_sulayman_inspire",
		reciterName: "Sheikh Mishary Rashid Alafasy",
		mp3Url: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/3178.mp3",
		quranReference: "Quran 27:19 (Rabbi awzi‘ni an ashkura ni‘matak)",
		isHumanRecording: true
	},
	dua_travel: {
		id: "dua_travel",
		reciterName: "Sheikh Mishary Rashid Alafasy",
		mp3Url: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/4338.mp3",
		quranReference: "Quran 43:13 (Subhanalladhi sakhkhara lana hadha)",
		isHumanRecording: true
	},
	dua_travel_journey: {
		id: "dua_travel_journey",
		reciterName: "Hisn al-Muslim Human Audio",
		mp3Url: hisnChapterUrl(95),
		quranReference: "Hisn al-Muslim Ch. 95 (Riding & Travel)",
		isHumanRecording: true
	},
	dua_travel_return: {
		id: "dua_travel_return",
		reciterName: "Hisn al-Muslim Human Audio",
		mp3Url: hisnChapterUrl(105),
		quranReference: "Hisn al-Muslim Ch. 105 (Returning from Journey)",
		isHumanRecording: true
	},
	dua_travel_entering_town: {
		id: "dua_travel_entering_town",
		reciterName: "Hisn al-Muslim Human Audio",
		mp3Url: hisnChapterUrl(97),
		quranReference: "Hisn al-Muslim Ch. 97 (Entering a Town)",
		isHumanRecording: true
	},
	dua_leaving_home: {
		id: "dua_leaving_home",
		reciterName: "Hisn al-Muslim Human Audio",
		mp3Url: hisnChapterUrl(11),
		quranReference: "Hisn al-Muslim Ch. 10 (Leaving Home)",
		isHumanRecording: true
	},
	dua_entering_home: {
		id: "dua_entering_home",
		reciterName: "Hisn al-Muslim Human Audio",
		mp3Url: hisnChapterUrl(12),
		quranReference: "Hisn al-Muslim Ch. 11 (Entering Home)",
		isHumanRecording: true
	},
	dua_entering_mosque: {
		id: "dua_entering_mosque",
		reciterName: "Hisn al-Muslim Human Audio",
		mp3Url: hisnChapterUrl(14),
		quranReference: "Hisn al-Muslim Ch. 13 (Entering the Mosque)",
		isHumanRecording: true
	},
	dua_leaving_mosque: {
		id: "dua_leaving_mosque",
		reciterName: "Hisn al-Muslim Human Audio",
		mp3Url: hisnChapterUrl(15),
		quranReference: "Hisn al-Muslim Ch. 14 (Leaving the Mosque)",
		isHumanRecording: true
	},
	dua_mosque_sitting_waiting_prayer: {
		id: "dua_mosque_sitting_waiting_prayer",
		reciterName: "Hisn al-Muslim Human Audio",
		mp3Url: hisnChapterUrl(13),
		quranReference: "Hisn al-Muslim Ch. 12 (Going to the Mosque)",
		isHumanRecording: true
	},
	dua_daily_entering_washroom: {
		id: "dua_daily_entering_washroom",
		reciterName: "Hisn al-Muslim Human Audio",
		mp3Url: hisnChapterUrl(7),
		quranReference: "Hisn al-Muslim Ch. 6 (Entering Restroom)",
		isHumanRecording: true
	},
	dua_daily_leaving_washroom: {
		id: "dua_daily_leaving_washroom",
		reciterName: "Hisn al-Muslim Human Audio",
		mp3Url: hisnChapterUrl(8),
		quranReference: "Hisn al-Muslim Ch. 7 (Leaving Restroom — Ghufranaka)",
		isHumanRecording: true
	},
	dua_daily_after_wudu: {
		id: "dua_daily_after_wudu",
		reciterName: "Hisn al-Muslim Human Audio",
		mp3Url: hisnChapterUrl(10),
		quranReference: "Hisn al-Muslim Ch. 9 (After Completing Wudu)",
		isHumanRecording: true
	},
	dua_daily_wearing_garment: {
		id: "dua_daily_wearing_garment",
		reciterName: "Hisn al-Muslim Human Audio",
		mp3Url: hisnChapterUrl(3),
		quranReference: "Hisn al-Muslim Ch. 2 (Getting Dressed)",
		isHumanRecording: true
	},
	dua_daily_sneezing_alhamdulillah: {
		id: "dua_daily_sneezing_alhamdulillah",
		reciterName: "Hisn al-Muslim Human Audio",
		mp3Url: hisnChapterUrl(77),
		quranReference: "Hisn al-Muslim Ch. 77 (Sneezing Etiquette)",
		isHumanRecording: true
	},
	dua_daily_kaffaratul_majlis: {
		id: "dua_daily_kaffaratul_majlis",
		reciterName: "Hisn al-Muslim Human Audio",
		mp3Url: hisnChapterUrl(85),
		quranReference: "Hisn al-Muslim Ch. 85 (Kaffaratul-Majlis)",
		isHumanRecording: true
	},
	dua_daily_rain_beneficial: {
		id: "dua_daily_rain_beneficial",
		reciterName: "Hisn al-Muslim Human Audio",
		mp3Url: hisnChapterUrl(64),
		quranReference: "Hisn al-Muslim Ch. 64 (When It Rains)",
		isHumanRecording: true
	},
	dua_daily_visiting_sick: {
		id: "dua_daily_visiting_sick",
		reciterName: "Hisn al-Muslim Human Audio",
		mp3Url: hisnChapterUrl(49),
		quranReference: "Hisn al-Muslim Ch. 49 (Visiting the Sick)",
		isHumanRecording: true
	},
	dua_health_knowledge: {
		id: "dua_health_knowledge",
		reciterName: "Hisn al-Muslim Human Audio",
		mp3Url: hisnChapterUrl(28),
		quranReference: "Hisn al-Muslim Ch. 27 (Beneficial Knowledge & Provision)",
		isHumanRecording: true
	},
	dua_healing_shifa: {
		id: "dua_healing_shifa",
		reciterName: "Hisn al-Muslim Human Audio",
		mp3Url: hisnChapterUrl(124),
		quranReference: "Hisn al-Muslim Ch. 124 (Pain & Healing)",
		isHumanRecording: true
	},
	dua_morning_protection: {
		id: "dua_morning_protection",
		reciterName: "Hisn al-Muslim Human Audio",
		mp3Url: hisnChapterUrl(28),
		quranReference: "Hisn al-Muslim Ch. 27 (Morning & Evening Remembrance)",
		isHumanRecording: true
	},
	dua_morning_gratitude: {
		id: "dua_morning_gratitude",
		reciterName: "Hisn al-Muslim Human Audio",
		mp3Url: hisnChapterUrl(28),
		quranReference: "Hisn al-Muslim Ch. 27 (Morning Gratitude)",
		isHumanRecording: true
	},
	dua_forgiveness_sayyid: {
		id: "dua_forgiveness_sayyid",
		reciterName: "Hisn al-Muslim Human Audio",
		mp3Url: hisnChapterUrl(28),
		quranReference: "Hisn al-Muslim Ch. 27 (Sayyidul-Istighfar)",
		isHumanRecording: true
	},
	dua_morning_entering_day: {
		id: "dua_morning_entering_day",
		reciterName: "Hisn al-Muslim Human Audio",
		mp3Url: hisnChapterUrl(28),
		quranReference: "Hisn al-Muslim Ch. 27 (Asbahna wa Asbahal-Mulk)",
		isHumanRecording: true
	},
	dua_morning_wellbeing_afiyah: {
		id: "dua_morning_wellbeing_afiyah",
		reciterName: "Hisn al-Muslim Human Audio",
		mp3Url: hisnChapterUrl(28),
		quranReference: "Hisn al-Muslim Ch. 27 (Asking Allah for Afiyah)",
		isHumanRecording: true
	},
	dua_morning_pleased_with_allah: {
		id: "dua_morning_pleased_with_allah",
		reciterName: "Hisn al-Muslim Human Audio",
		mp3Url: hisnChapterUrl(28),
		quranReference: "Hisn al-Muslim Ch. 27 (Raditu Billahi Rabba)",
		isHumanRecording: true
	},
	dua_morning_beneficial_knowledge_rizq: {
		id: "dua_morning_beneficial_knowledge_rizq",
		reciterName: "Hisn al-Muslim Human Audio",
		mp3Url: hisnChapterUrl(28),
		quranReference: "Hisn al-Muslim Ch. 27 (After Fajr — Ilman Nafi‘an)",
		isHumanRecording: true
	},
	dua_morning_subhanallahi_wa_bihamdihi_100: {
		id: "dua_morning_subhanallahi_wa_bihamdihi_100",
		reciterName: "Hisn al-Muslim Human Audio",
		mp3Url: hisnChapterUrl(130),
		quranReference: "Hisn al-Muslim Ch. 130 (Excellence of Dhikr)",
		isHumanRecording: true
	},
	dua_evening_entering_night: {
		id: "dua_evening_entering_night",
		reciterName: "Hisn al-Muslim Human Audio",
		mp3Url: hisnChapterUrl(28),
		quranReference: "Hisn al-Muslim Ch. 27 (Evening Remembrance)",
		isHumanRecording: true
	},
	dua_evening_perfect_words: {
		id: "dua_evening_perfect_words",
		reciterName: "Hisn al-Muslim Human Audio",
		mp3Url: hisnChapterUrl(28),
		quranReference: "Hisn al-Muslim Ch. 27 (A‘udhu bi-Kalimatillahit-Tammat)",
		isHumanRecording: true
	},
	dua_evening_hasbiyallah: {
		id: "dua_evening_hasbiyallah",
		reciterName: "Hisn al-Muslim Human Audio",
		mp3Url: hisnChapterUrl(28),
		quranReference: "Hisn al-Muslim Ch. 27 (Hasbiyallahu La Ilaha Illa Huwa)",
		isHumanRecording: true
	},
	dua_evening_peace: {
		id: "dua_evening_peace",
		reciterName: "Sheikh Mishary Rashid Alafasy",
		mp3Url: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/6231.mp3",
		quranReference: "Surah An-Nas 114:1",
		isHumanRecording: true
	},
	dua_protection_falaq_nas_ikhlas: {
		id: "dua_protection_falaq_nas_ikhlas",
		reciterName: "Sheikh Mishary Rashid Alafasy",
		mp3Url: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/6222.mp3",
		quranReference: "Surah Al-Ikhlas 112:1 (Mu‘awwidhat)",
		isHumanRecording: true
	},
	dua_protection_children_hasan_husayn: {
		id: "dua_protection_children_hasan_husayn",
		reciterName: "Hisn al-Muslim Human Audio",
		mp3Url: hisnChapterUrl(48),
		quranReference: "Hisn al-Muslim Ch. 48 (Protection for Children)",
		isHumanRecording: true
	},
	dua_protection_evil_manners: {
		id: "dua_protection_evil_manners",
		reciterName: "Hisn al-Muslim Human Audio",
		mp3Url: hisnChapterUrl(35),
		quranReference: "Hisn al-Muslim Ch. 34 (Refuge from Hardship & Evil)",
		isHumanRecording: true
	},
	dua_protection_anxiety_debt: {
		id: "dua_protection_anxiety_debt",
		reciterName: "Hisn al-Muslim Human Audio",
		mp3Url: hisnChapterUrl(35),
		quranReference: "Hisn al-Muslim Ch. 34 (Refuge from Anxiety & Debt)",
		isHumanRecording: true
	},
	dua_distress_yunus: {
		id: "dua_distress_yunus",
		reciterName: "Sheikh Mishary Rashid Alafasy",
		mp3Url: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/2570.mp3",
		quranReference: "Quran 21:87 (Supplication of Prophet Yunus)",
		isHumanRecording: true
	},
	dua_distress_kurb_relief: {
		id: "dua_distress_kurb_relief",
		reciterName: "Hisn al-Muslim Human Audio",
		mp3Url: hisnChapterUrl(36),
		quranReference: "Hisn al-Muslim Ch. 35 (Invocation for Anguish)",
		isHumanRecording: true
	},
	dua_distress_ya_hayyu_ya_qayyum: {
		id: "dua_distress_ya_hayyu_ya_qayyum",
		reciterName: "Hisn al-Muslim Human Audio",
		mp3Url: hisnChapterUrl(35),
		quranReference: "Hisn al-Muslim Ch. 34 (Ya Hayyu Ya Qayyum)",
		isHumanRecording: true
	},
	dua_distress_easy_task: {
		id: "dua_distress_easy_task",
		reciterName: "Hisn al-Muslim Human Audio",
		mp3Url: hisnChapterUrl(43),
		quranReference: "Hisn al-Muslim Ch. 43 (When a Task Is Difficult)",
		isHumanRecording: true
	},
	dua_distress_istirja_calamity: {
		id: "dua_distress_istirja_calamity",
		reciterName: "Hisn al-Muslim Human Audio",
		mp3Url: hisnChapterUrl(53),
		quranReference: "Hisn al-Muslim Ch. 53 (When Tragedy Strikes)",
		isHumanRecording: true
	},
	dua_gratitude_muadh_worship: {
		id: "dua_gratitude_muadh_worship",
		reciterName: "Hisn al-Muslim Human Audio",
		mp3Url: hisnChapterUrl(25),
		quranReference: "Hisn al-Muslim Ch. 24 (Allahumma A‘inni ‘ala Dhikrika)",
		isHumanRecording: true
	},
	dua_gratitude_seeing_blessing: {
		id: "dua_gratitude_seeing_blessing",
		reciterName: "Hisn al-Muslim Human Audio",
		mp3Url: hisnChapterUrl(123),
		quranReference: "Hisn al-Muslim Ch. 123 (When Pleased with a Blessing)",
		isHumanRecording: true
	},
	dua_daily_guidance_taqwa_contentment: {
		id: "dua_daily_guidance_taqwa_contentment",
		reciterName: "Hisn al-Muslim Human Audio",
		mp3Url: hisnChapterUrl(129),
		quranReference: "Hisn al-Muslim Ch. 129 (Seeking Guidance, Taqwa & Forgiveness)",
		isHumanRecording: true
	},
	dua_forgiveness: {
		id: "dua_forgiveness",
		reciterName: "Sheikh Mishary Rashid Alafasy",
		mp3Url: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/293.mp3",
		quranReference: "Quran 2:286 (Rabbana waghfir lana warhamna)",
		isHumanRecording: true
	},
	dua_health_healing: {
		id: "dua_health_healing",
		reciterName: "Sheikh Mishary Rashid Alafasy",
		mp3Url: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/2566.mp3",
		quranReference: "Quran 21:83 (Prophet Ayyub’s Supplication for Healing)",
		isHumanRecording: true
	}
};
/**
* Resolves the best authentic human MP3 recording for any DuaItem in the library.
* Uses exact Dua ID match first, then Quranic verse text patterns, then matching
* Hisn al-Muslim chapter MP3s — never substituting unrelated Surah Al-Fatiha for Hadith Duas.
*/
function resolveDuaHumanAudio(dua) {
	if (dua.audioUrl) return {
		id: dua.id,
		reciterName: "Verified Human Recording",
		mp3Url: dua.audioUrl,
		isHumanRecording: true
	};
	if (HUMAN_DUA_AUDIO_MAP[dua.id]) return HUMAN_DUA_AUDIO_MAP[dua.id];
	const ar = dua.arabic || "";
	if (ar.includes("زِدْنِى عِلْمًا") || ar.includes("زِدْنِي عِلْمًا")) return HUMAN_DUA_AUDIO_MAP.dua_knowledge;
	if (ar.includes("ٱرْحَمْهُمَا") || ar.includes("ارْحَمْهُمَا")) return HUMAN_DUA_AUDIO_MAP.dua_parents;
	if (ar.includes("ءَاتِنَا فِى ٱلدُّنْيَا") || ar.includes("آتِنَا فِي الدُّنْيَا")) return HUMAN_DUA_AUDIO_MAP.dua_rabbana_atina;
	if (ar.includes("سَخَّرَ لَنَا")) return HUMAN_DUA_AUDIO_MAP.dua_travel;
	if (ar.includes("أَنْتَ سُبْحَـٰنَكَ") || ar.includes("سُبْحَانَكَ إِنِّي كُنْتُ")) return HUMAN_DUA_AUDIO_MAP.dua_distress_yunus;
	if (ar.includes("ٱشْرَحْ لِى صَدْرِى") || ar.includes("اشْرَحْ لِي صَدْرِي")) return {
		id: dua.id,
		reciterName: "Sheikh Mishary Rashid Alafasy",
		mp3Url: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/2373.mp3",
		quranReference: "Quran 20:25 (Supplication of Prophet Musa)",
		isHumanRecording: true
	};
	if (ar.includes("لَا تُزِغْ قُلُوبَنَا")) return HUMAN_DUA_AUDIO_MAP.dua_daily_steadfast_heart;
	if (ar.includes("هَبْ لَنَا مِنْ أَزْوَٰجِنَا") || ar.includes("مِنْ أَزْوَاجِنَا")) return HUMAN_DUA_AUDIO_MAP.dua_family_coolness;
	if (ar.includes("حَسْبُنَا ٱللَّهُ") || ar.includes("حَسْبِيَ اللَّهُ")) return {
		id: dua.id,
		reciterName: "Sheikh Mishary Rashid Alafasy",
		mp3Url: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/466.mp3",
		quranReference: "Quran 3:173 (Hasbunallahu Wa Ni’mal Wakeel)",
		isHumanRecording: true
	};
	switch (dua.category) {
		case "eating": return HUMAN_DUA_AUDIO_MAP.dua_before_eating;
		case "travel": return HUMAN_DUA_AUDIO_MAP.dua_travel_journey;
		case "sleep": return HUMAN_DUA_AUDIO_MAP.dua_sleep;
		case "waking": return HUMAN_DUA_AUDIO_MAP.dua_waking;
		case "family": return HUMAN_DUA_AUDIO_MAP.dua_parents;
		case "health": return HUMAN_DUA_AUDIO_MAP.dua_healing_shifa;
		case "mosque": return HUMAN_DUA_AUDIO_MAP.dua_entering_mosque;
		case "protection": return HUMAN_DUA_AUDIO_MAP.dua_protection_children_hasan_husayn;
		case "distress": return HUMAN_DUA_AUDIO_MAP.dua_distress_kurb_relief;
		case "gratitude": return HUMAN_DUA_AUDIO_MAP.dua_gratitude_muadh_worship;
		case "forgiveness": return HUMAN_DUA_AUDIO_MAP.dua_forgiveness_sayyid;
		case "morning_evening": return HUMAN_DUA_AUDIO_MAP.dua_morning_protection;
		default: return HUMAN_DUA_AUDIO_MAP.dua_daily_guidance_taqwa_contentment;
	}
}
async function getOfflineDuaAudioStatus(duas) {
	const uniqueUrls = Array.from(new Set(duas.map((d) => resolveDuaHumanAudio(d).mp3Url).filter(Boolean)));
	if (typeof caches === "undefined") return {
		uniqueTrackCount: uniqueUrls.length,
		cachedTrackCount: 0,
		totalBytes: 0
	};
	try {
		const cache = await caches.open(HUMAN_DUA_QAIDA_CACHE_NAME);
		let cachedTrackCount = 0;
		let totalBytes = 0;
		for (const url of uniqueUrls) {
			const match = await cache.match(url);
			if (match) {
				const blob = await match.blob();
				if (blob.size >= 44) {
					cachedTrackCount += 1;
					totalBytes += blob.size;
				}
			}
		}
		return {
			uniqueTrackCount: uniqueUrls.length,
			cachedTrackCount,
			totalBytes
		};
	} catch {
		return {
			uniqueTrackCount: uniqueUrls.length,
			cachedTrackCount: 0,
			totalBytes: 0
		};
	}
}
async function downloadDuaOfflineAudioPack(params) {
	if (typeof caches === "undefined") return {
		ok: false,
		completed: 0,
		total: 0,
		error: "Cache Storage unavailable on this browser."
	};
	if (typeof navigator !== "undefined" && navigator.onLine === false) return {
		ok: false,
		completed: 0,
		total: 0,
		error: "Connect to the internet once to download the offline Duas Audio Pack."
	};
	const uniqueUrls = Array.from(new Set(params.duas.map((d) => resolveDuaHumanAudio(d).mp3Url).filter(Boolean)));
	const cache = await caches.open(HUMAN_DUA_QAIDA_CACHE_NAME);
	let completed = 0;
	const total = uniqueUrls.length;
	for (const mp3Url of uniqueUrls) {
		if (params.signal?.aborted) return {
			ok: false,
			completed,
			total,
			error: "Download cancelled."
		};
		const existing = await cache.match(mp3Url);
		if (existing) {
			const existingBlob = await existing.blob();
			if ((await verifyAudioBlobIntegrity(existingBlob)).valid) {
				completed += 1;
				params.onProgress?.({
					completed,
					total
				});
				continue;
			}
			await cache.delete(mp3Url);
		}
		try {
			const response = await fetch(mp3Url, { signal: params.signal });
			if (!response.ok) return {
				ok: false,
				completed,
				total,
				error: `Could not download verified Dua audio (${response.status}).`
			};
			const blob = await response.blob();
			const integrity = await verifyAudioBlobIntegrity(blob);
			if (!integrity.valid) return {
				ok: false,
				completed,
				total,
				error: integrity.reason || "Downloaded Dua audio failed integrity verification."
			};
			await cache.put(mp3Url, new Response(blob, { headers: {
				"Content-Type": blob.type || "audio/mpeg",
				"X-Ilmizo-Audio-Version": "v1"
			} }));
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
				error: "Network interrupted while downloading Duas Audio Pack. Tap Download again to resume."
			};
		}
	}
	return {
		ok: true,
		completed,
		total
	};
}
async function clearOfflineDuaAudioPack() {
	if (typeof caches === "undefined") return;
	try {
		await caches.delete(HUMAN_DUA_QAIDA_CACHE_NAME);
	} catch {}
}
/**
* Plays a Dua with authentic human Qari / Hisn al-Muslim MP3 audio (Cache Storage first).
* Never substitutes robotic TTS when offline & uncached — surfaces honest offline unavailable guidance instead.
*/
async function playHumanDuaAudio(params) {
	const descriptor = resolveDuaHumanAudio(params.dua);
	let resolvedUrl = descriptor.mp3Url;
	let fromOfflineCache = false;
	if (typeof caches !== "undefined") try {
		const cache = await caches.open(HUMAN_DUA_QAIDA_CACHE_NAME);
		const cachedResp = await cache.match(descriptor.mp3Url);
		if (cachedResp) {
			const blob = await cachedResp.blob();
			const integrity = await verifyAudioBlobIntegrity(blob);
			if (integrity.valid && typeof URL !== "undefined" && URL.createObjectURL) {
				resolvedUrl = URL.createObjectURL(blob);
				fromOfflineCache = true;
			} else if (!integrity.valid) await cache.delete(descriptor.mp3Url);
		}
	} catch {}
	const isOffline = typeof navigator !== "undefined" && navigator.onLine === false;
	if (!fromOfflineCache && isOffline) resolvedUrl = void 0;
	audioManager.playAudioUrl({
		id: `human_dua_${params.dua.id}`,
		url: resolvedUrl,
		allowTtsFallback: false,
		offlineUnavailableMessage: "This Dua audio is not downloaded yet. Connect once or download the Duas Audio Pack in Storage Hub.",
		rate: params.rate || 1,
		onError: (err) => {
			if (params.onStatus) params.onStatus(err);
		}
	});
	if (params.onStatus && (fromOfflineCache || !isOffline)) params.onStatus(fromOfflineCache ? `Playing Offline Dua Audio (${descriptor.reciterName})` : `Playing Human Qari Audio (${descriptor.reciterName})`);
	return descriptor;
}
/**
* Complete 28-Letter Noorani Qaida & Arabic Alphabet with Harakat, Makharij tips,
* and Real Human Qari MP3 Audio (Sheikh Mishary Rashid Alafasy).
*/
var RAW_NOORANI_QAIDA_28_LETTERS = [
	{
		number: 1,
		id: "qaida_01_alif",
		letterArabic: "أ / ا",
		nameEn: "Alif",
		nameAr: "أَلِف",
		harakatForms: {
			fatha: "أَ (A)",
			kasra: "إِ (I)",
			damma: "أُ (U)",
			phonetic: "a / i / u"
		},
		makhrajTip: {
			en: "Pronounced clearly from the lower throat (Hamzah) or open mouth cavity (Alif Madd).",
			hi: "गले के निचले हिस्से से साफ़ अदा करें (अलिफ़ / हम्ज़ा)।",
			ur: "حلق کے نچلے حصے سے صاف ادا کریں (الف / ہمزہ)۔",
			hinglish: "Throat ke lower part se clear aawaz mein padhein (Alif / Hamzah).",
			ar: "مخرج الهمزة من أقصى الحلق والألف المدية من الجوف."
		},
		quranExampleWord: "ٱللَّهُ أَحَدٌ",
		quranExampleTranslit: "Allahu Ahad",
		quranExampleMeaning: {
			en: "Allah, the One (Surah Al-Ikhlas 112:1)",
			hi: "अल्लाह एक है (सूरह अल-इख़लास 112:1)",
			ur: "اللّٰہ ایک ہے (سورۃ الاخلاص 112:1)",
			hinglish: "Allah Ek hai (Surah Al-Ikhlas 112:1)",
			ar: "اللَّهُ أَحَدٌ"
		},
		quranAyahRef: "112:1",
		humanAudioMp3Url: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/6222.mp3",
		reciterName: "Sheikh Mishary Rashid Alafasy"
	},
	{
		number: 2,
		id: "qaida_02_baa",
		letterArabic: "ب",
		nameEn: "Baa",
		nameAr: "بَاء",
		harakatForms: {
			fatha: "بَ (Ba)",
			kasra: "بِ (Bi)",
			damma: "بُ (Bu)",
			phonetic: "ba / bi / bu"
		},
		makhrajTip: {
			en: "Press both lips together gently; has a Qalqalah bounce when silent (بْ).",
			hi: "दोनों होंठों को मिलाकर अदा करें; साकिन होने पर क़लक़ला (गूंज) होता है।",
			ur: "دونوں ہونٹوں کے تر حصے کو ملا کر ادا کریں۔",
			hinglish: "Dono lips ko mila kar padhein; sukoon par Qalqalah bounce hota hai.",
			ar: "من انطباق الشفتين مع القلقلة عند السكون."
		},
		quranExampleWord: "بِسْمِ ٱللَّهِ",
		quranExampleTranslit: "Bismillahi",
		quranExampleMeaning: {
			en: "In the Name of Allah (1:1)",
			hi: "अल्लाह के नाम से (1:1)",
			ur: "اللّٰہ کے نام سے (1:1)",
			hinglish: "Allah ke naam se (1:1)",
			ar: "بِسْمِ اللَّهِ"
		},
		quranAyahRef: "1:1",
		humanAudioMp3Url: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/1.mp3",
		reciterName: "Sheikh Mishary Rashid Alafasy"
	},
	{
		number: 3,
		id: "qaida_03_taa",
		letterArabic: "ت",
		nameEn: "Taa",
		nameAr: "تَاء",
		harakatForms: {
			fatha: "تَ (Ta)",
			kasra: "تِ (Ti)",
			damma: "تُ (Tu)",
			phonetic: "ta / ti / tu"
		},
		makhrajTip: {
			en: "Touch the tip of the tongue softly to the base of the upper front teeth.",
			hi: "ज़ुबान की नोक को ऊपर के सामने वाले दांतों की जड़ से लगाएं।",
			ur: "زبان کی نوک کو اوپر کے سامنے والے دانتوں کی جڑ سے لگائیں۔",
			hinglish: "Tongue ki tip ko upper front teeth ke base se softly touch karein.",
			ar: "من طرف اللسان مع أصول الثنايا العليا."
		},
		quranExampleWord: "تَبَّتْ يَدَا",
		quranExampleTranslit: "Tabbat Yadaa",
		quranExampleMeaning: {
			en: "Perished are the hands (111:1)",
			hi: "टूट गए दोनों हाथ (111:1)",
			ur: "ٹوٹ گئے دونوں ہاتھ (111:1)",
			hinglish: "Tabah ho gaye dono haath (111:1)",
			ar: "تَبَّتْ يَدَا"
		},
		quranAyahRef: "111:1",
		humanAudioMp3Url: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/6217.mp3",
		reciterName: "Sheikh Mishary Rashid Alafasy"
	},
	{
		number: 4,
		id: "qaida_04_thaa",
		letterArabic: "ث",
		nameEn: "Thaa",
		nameAr: "ثَاء",
		harakatForms: {
			fatha: "ثَ (Tha)",
			kasra: "ثِ (Thi)",
			damma: "ثُ (Thu)",
			phonetic: "tha / thi / thu"
		},
		makhrajTip: {
			en: "Touch the tip of the tongue gently to the edges of the upper front teeth (soft \"th\" as in \"think\").",
			hi: "ज़ुबान की नोक को ऊपर के दांतों के किनारे से नरमी के साथ लगाएं (सीटी न बजे)।",
			ur: "زبان کی نوک کو اوپر کے دانتوں کے کنارے سے نرمی سے لگائیں۔",
			hinglish: "Tongue ki tip ko upper teeth ke edge par rakhein (soft \"th\" jaise \"thank\").",
			ar: "من طرف اللسان مع أطراف الثنايا العليا برفق."
		},
		quranExampleWord: "ٱلْكَوْثَرَ",
		quranExampleTranslit: "Al-Kawthar",
		quranExampleMeaning: {
			en: "Abundant Good / River of Al-Kawthar (108:1)",
			hi: "हौज़-ए-कौसर और ढेर सारी भलाई (108:1)",
			ur: "حوضِ کوثر اور خیرِ کثیر (108:1)",
			hinglish: "Al-Kawthar (Abundant Good - 108:1)",
			ar: "الْكَوْثَرَ"
		},
		quranAyahRef: "108:1",
		humanAudioMp3Url: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/6205.mp3",
		reciterName: "Sheikh Mishary Rashid Alafasy"
	},
	{
		number: 5,
		id: "qaida_05_jeem",
		letterArabic: "ج",
		nameEn: "Jeem",
		nameAr: "جِيم",
		harakatForms: {
			fatha: "جَ (Ja)",
			kasra: "جِ (Ji)",
			damma: "جُ (Ju)",
			phonetic: "ja / ji / ju"
		},
		makhrajTip: {
			en: "Middle of the tongue rises to the roof of the palate; Qalqalah letter when silent.",
			hi: "ज़ुबान के बीच के हिस्से को तालू से मिलाकर मज़बूती से अदा करें।",
			ur: "زبان کے درمیان کو تالو سے ملا کر ادا کریں۔",
			hinglish: "Middle of tongue ko roof of mouth se touch karein.",
			ar: "من وسط اللسان مع ما يحاذيه من الحنك الأعلى."
		},
		quranExampleWord: "إِذَا جَآءَ نَصْرُ ٱللَّهِ",
		quranExampleTranslit: "Idha Jaa-a Nasrullahi",
		quranExampleMeaning: {
			en: "When the victory of Allah comes (110:1)",
			hi: "जब अल्लाह की मदद आ जाए (110:1)",
			ur: "جب اللّٰہ کی مدد آ جائے (110:1)",
			hinglish: "Jab Allah ki madad aa jaye (110:1)",
			ar: "إِذَا جَاءَ نَصْرُ اللَّهِ"
		},
		quranAyahRef: "110:1",
		humanAudioMp3Url: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/6214.mp3",
		reciterName: "Sheikh Mishary Rashid Alafasy"
	},
	{
		number: 6,
		id: "qaida_06_haa_sharp",
		letterArabic: "ح",
		nameEn: "Haa (Sharp Throat)",
		nameAr: "حَاء",
		harakatForms: {
			fatha: "حَ (Ha)",
			kasra: "حِ (Hi)",
			damma: "حُ (Hu)",
			phonetic: "ha / hi / hu"
		},
		makhrajTip: {
			en: "Smooth, airy whisper from the middle of the throat.",
			hi: "गले के बीच के हिस्से से साफ़ और नरम आवाज़ निकालें (बड़ा हा)।",
			ur: "حلق کے درمیانی حصے سے صاف آواز نکالیں (حائے حطی)۔",
			hinglish: "Middle throat se smooth breathy sound nikalein.",
			ar: "من وسط الحلق بصوت صافٍ غير مخدوش."
		},
		quranExampleWord: "ٱلْحَمْدُ لِلَّهِ",
		quranExampleTranslit: "Al-Hamdu Lillahi",
		quranExampleMeaning: {
			en: "All praise belongs to Allah (1:2)",
			hi: "तमाम तारीफ़ अल्लाह के लिए है (1:2)",
			ur: "تمام تعریف اللّٰہ کے لیے ہے (1:2)",
			hinglish: "Sab tareef Allah ke liye hai (1:2)",
			ar: "الْحَمْدُ لِلَّهِ"
		},
		quranAyahRef: "1:2",
		humanAudioMp3Url: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/2.mp3",
		reciterName: "Sheikh Mishary Rashid Alafasy"
	},
	{
		number: 7,
		id: "qaida_07_khaa",
		letterArabic: "خ",
		nameEn: "Khaa",
		nameAr: "خَاء",
		harakatForms: {
			fatha: "خَ (Kha)",
			kasra: "خِ (Khi)",
			damma: "خُ (Khu)",
			phonetic: "kha / khi / khu"
		},
		makhrajTip: {
			en: "Upper throat with heavy Tafkheem resonance.",
			hi: "गले के ऊपरी हिस्से से मोटी आवाज़ में अदा करें।",
			ur: "حلق کے اوپری حصے سے پر (موٹا) کر کے ادا کریں۔",
			hinglish: "Upper throat se heavy sound ke saath padhein.",
			ar: "من أدنى الحلق مع التفخيم."
		},
		quranExampleWord: "مِن شَرِّ مَا خَلَقَ",
		quranExampleTranslit: "Min sharri maa khalaq",
		quranExampleMeaning: {
			en: "From the evil of what He created (113:2)",
			hi: "हर उस चीज़ की बुराई से जो उसने पैदा की (113:2)",
			ur: "ہر اس چیز کے شر سے جو اس نے پیدا کی (113:2)",
			hinglish: "Har us cheez ke shar se jo Usne paida ki (113:2)",
			ar: "مِنْ شَرِّ مَا خَلَقَ"
		},
		quranAyahRef: "113:2",
		humanAudioMp3Url: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/6227.mp3",
		reciterName: "Sheikh Mishary Rashid Alafasy"
	},
	{
		number: 8,
		id: "qaida_08_daal",
		letterArabic: "د",
		nameEn: "Daal",
		nameAr: "دَال",
		harakatForms: {
			fatha: "دَ (Da)",
			kasra: "دِ (Di)",
			damma: "دُ (Du)",
			phonetic: "da / di / du"
		},
		makhrajTip: {
			en: "Tip of the tongue against the base of the upper front teeth; Qalqalah letter.",
			hi: "ज़ुबान की नोक को ऊपर के दांतों की जड़ से लगाएं; साकिन होने पर क़लक़ला करें।",
			ur: "زبان کی نوک کو اوپر کے دانتوں کی جڑ سے لگائیں۔",
			hinglish: "Tongue tip at upper teeth base; Qalqalah bounce when silent.",
			ar: "من طرف اللسان مع أصول الثنايا العليا."
		},
		quranExampleWord: "مَـٰلِكِ يَوْمِ ٱلدِّينِ",
		quranExampleTranslit: "Maliki Yawmid-Deen",
		quranExampleMeaning: {
			en: "Master of the Day of Judgment (1:4)",
			hi: "बदले के दिन का मालिक (1:4)",
			ur: "روزِ جزا کا مالک (1:4)",
			hinglish: "Roz-e-Jaza ka Maalik (1:4)",
			ar: "مَالِكِ يَوْمِ الدِّينِ"
		},
		quranAyahRef: "1:4",
		humanAudioMp3Url: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/4.mp3",
		reciterName: "Sheikh Mishary Rashid Alafasy"
	},
	{
		number: 9,
		id: "qaida_09_dhaal",
		letterArabic: "ذ",
		nameEn: "Dhaal",
		nameAr: "ذَال",
		harakatForms: {
			fatha: "ذَ (Dha)",
			kasra: "ذِ (Dhi)",
			damma: "ذُ (Dhu)",
			phonetic: "dha / dhi / dhu"
		},
		makhrajTip: {
			en: "Tip of the tongue gently touching the edge of upper front teeth (like \"this\" in English).",
			hi: "ज़ुबान की नोक को ऊपर के दांतों के किनारे से नरमी से लगाएं (ज़ की तरह सीटी न बजे)।",
			ur: "زبان کی نوک کو اوپر کے دانتوں کے کنارے سے نرمی سے لگائیں۔",
			hinglish: "Tongue tip ko upper teeth edge se softly touch karein (jaise English \"this\").",
			ar: "من طرف اللسان مع أطراف الثنايا العليا بدون صفير."
		},
		quranExampleWord: "قُلْ أَعُوذُ بِرَبِّ ٱلْفَلَقِ",
		quranExampleTranslit: "Qul A'oodhu Bi-Rabbil-Falaq",
		quranExampleMeaning: {
			en: "Say: I seek refuge in the Lord of Daybreak (113:1)",
			hi: "कहिए: मैं सुबह के रब की पनाह मांगता हूँ (113:1)",
			ur: "کہیے: میں صبح کے رب کی پناہ مانگتا ہوں (113:1)",
			hinglish: "Kahiye: Main subah ke Rabb ki panaah maangta hoon (113:1)",
			ar: "قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ"
		},
		quranAyahRef: "113:1",
		humanAudioMp3Url: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/6226.mp3",
		reciterName: "Sheikh Mishary Rashid Alafasy"
	},
	{
		number: 10,
		id: "qaida_10_raa",
		letterArabic: "ر",
		nameEn: "Raa",
		nameAr: "رَاء",
		harakatForms: {
			fatha: "رَ (Ra)",
			kasra: "رِ (Ri)",
			damma: "رُ (Ru)",
			phonetic: "ra / ri / ru"
		},
		makhrajTip: {
			en: "Tip of the tongue against the front gums; heavy with Fatha/Damma, light with Kasra.",
			hi: "ज़ुबान की नोक को मसूड़ों से लगाएं; ज़बर/पेश पर मोटा और ज़ेर पर बारीक पढ़ें।",
			ur: "زبان کی نوک کو مسوڑھوں سے لگائیں؛ زبر/پیش پر موٹا اور زیر پر باریک پڑھیں۔",
			hinglish: "Fatha/Damma par heavy (pur) aur Kasra par light (bareek) padhein.",
			ar: "من طرف اللسان مع لثة الثنايا العليا."
		},
		quranExampleWord: "ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ",
		quranExampleTranslit: "Ar-Rahmanir-Raheem",
		quranExampleMeaning: {
			en: "The Most Gracious, the Most Merciful (1:3)",
			hi: "बेहद रहम करने वाला, निहायत मेहरबान (1:3)",
			ur: "بڑا مہربان، نہایت رحم والا (1:3)",
			hinglish: "Bada Meherbaan, Nihayat Reham Wala (1:3)",
			ar: "الرَّحْمَٰنِ الرَّحِيمِ"
		},
		quranAyahRef: "1:3",
		humanAudioMp3Url: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/3.mp3",
		reciterName: "Sheikh Mishary Rashid Alafasy"
	},
	{
		number: 11,
		id: "qaida_11_zaay",
		letterArabic: "ز",
		nameEn: "Zaay",
		nameAr: "زَاي",
		harakatForms: {
			fatha: "زَ (Za)",
			kasra: "زِ (Zi)",
			damma: "زُ (Zu)",
			phonetic: "za / zi / zu"
		},
		makhrajTip: {
			en: "Crisp buzzing sound with the tip of the tongue near the lower front teeth.",
			hi: "ज़ुबान की नोक को दांतों के क़रीब रखकर साफ़ भनभनाहट (सफ़ीर) के साथ अदा करें।",
			ur: "زبان کی نوک سے صاف سیٹی دار آواز (صفیر) کے ساتھ ادا کریں۔",
			hinglish: "Crisp buzzing \"Z\" sound ke saath padhein.",
			ar: "من طرف اللسان مع الصفير الواضح."
		},
		quranExampleWord: "إِذَا زُلْزِلَتِ ٱلْأَرْضُ",
		quranExampleTranslit: "Idha Zulzilatil-Ardu",
		quranExampleMeaning: {
			en: "When the earth is shaken with its earthquake (99:1)",
			hi: "जब ज़मीन अपने ज़लज़ले से हिला दी जाएगी (99:1)",
			ur: "جب زمین اپنے زلزلے سے ہلا دی جائے گی (99:1)",
			hinglish: "Jab zameen apne zalzale se hila di jayegi (99:1)",
			ar: "إِذَا زُلْزِلَتِ الْأَرْضُ"
		},
		quranAyahRef: "99:1",
		humanAudioMp3Url: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/6139.mp3",
		reciterName: "Sheikh Mishary Rashid Alafasy"
	},
	{
		number: 12,
		id: "qaida_12_seen",
		letterArabic: "س",
		nameEn: "Seen",
		nameAr: "سِين",
		harakatForms: {
			fatha: "سَ (Sa)",
			kasra: "سِ (Si)",
			damma: "سُ (Su)",
			phonetic: "sa / si / su"
		},
		makhrajTip: {
			en: "Light, clear whistling \"s\" sound from the tip of the tongue.",
			hi: "ज़ुबान की नोक से बारीक और साफ़ \"स\" की आवाज़ निकालें।",
			ur: "زبان کی نوک سے باریک اور صاف سین ادا کریں۔",
			hinglish: "Light aur clear \"S\" sound ke saath padhein.",
			ar: "من طرف اللسان مع الترقيق والصفير."
		},
		quranExampleWord: "بِرَبِّ ٱلنَّاسِ",
		quranExampleTranslit: "Bi-Rabbin-Naas",
		quranExampleMeaning: {
			en: "In the Lord of Mankind (114:1)",
			hi: "इंसानों के रब की पनाह में (114:1)",
			ur: "انسانوں کے رب کی پناہ میں (114:1)",
			hinglish: "Insanon ke Rabb ki panaah mein (114:1)",
			ar: "بِرَبِّ النَّاسِ"
		},
		quranAyahRef: "114:1",
		humanAudioMp3Url: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/6231.mp3",
		reciterName: "Sheikh Mishary Rashid Alafasy"
	},
	{
		number: 13,
		id: "qaida_13_sheen",
		letterArabic: "ش",
		nameEn: "Sheen",
		nameAr: "شِين",
		harakatForms: {
			fatha: "شَ (Sha)",
			kasra: "شِ (Shi)",
			damma: "شُ (Shu)",
			phonetic: "sha / shi / shu"
		},
		makhrajTip: {
			en: "Middle of the tongue with a soft spreading breath (Tafasshi - \"sh\").",
			hi: "ज़ुबान के बीच से हवा फैलने की नरम आवाज़ (\"श\") के साथ पढ़ें।",
			ur: "زبان کے درمیان سے ہوا پھیلنے کی صفت (تفشی) کے ساتھ ادا کریں۔",
			hinglish: "Middle tongue se soft spreading \"Sh\" sound nikalein.",
			ar: "من وسط اللسان مع صفة التفشي."
		},
		quranExampleWord: "وَٱلشَّمْسِ وَضُحَىٰهَا",
		quranExampleTranslit: "Wash-shamsi wa duhaaha",
		quranExampleMeaning: {
			en: "By the sun and its brightness (91:1)",
			hi: "सूरज और उसकी धूप की क़सम (91:1)",
			ur: "سورج اور اس کی دھوپ کی قسم (91:1)",
			hinglish: "Suraj aur uski roshni ki qasam (91:1)",
			ar: "وَالشَّمْسِ وَضُحَاهَا"
		},
		quranAyahRef: "91:1",
		humanAudioMp3Url: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/6044.mp3",
		reciterName: "Sheikh Mishary Rashid Alafasy"
	},
	{
		number: 14,
		id: "qaida_14_saad",
		letterArabic: "ص",
		nameEn: "Saad",
		nameAr: "صَاد",
		harakatForms: {
			fatha: "صَ (Saa)",
			kasra: "صِ (Sii)",
			damma: "صُ (Suu)",
			phonetic: "heavy s"
		},
		makhrajTip: {
			en: "Heavy, full-mouth \"S\" sound with raised back of the tongue (Tafkheem).",
			hi: "मुंह भर कर मोटी आवाज़ में \"स़ाद\" अदा करें (सीन से अलग)।",
			ur: "منہ بھر کر پر (موٹی) آواز میں صاد ادا کریں۔",
			hinglish: "Full-mouth heavy \"Saad\" sound ke saath padhein.",
			ar: "من طرف اللسان مع الاستعلاء والإطباق والصفير."
		},
		quranExampleWord: "ٱللَّهُ ٱلصَّمَدُ",
		quranExampleTranslit: "Allahus-Samad",
		quranExampleMeaning: {
			en: "Allah, the Eternal Refuge (112:2)",
			hi: "अल्लाह बेनियाज़ है (112:2)",
			ur: "اللّٰہ بے نیاز ہے (112:2)",
			hinglish: "Allah Be-niyaz Maalik hai (112:2)",
			ar: "اللَّهُ الصَّمَدُ"
		},
		quranAyahRef: "112:2",
		humanAudioMp3Url: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/6223.mp3",
		reciterName: "Sheikh Mishary Rashid Alafasy"
	},
	{
		number: 15,
		id: "qaida_15_daad",
		letterArabic: "ض",
		nameEn: "Daad",
		nameAr: "ضَاد",
		harakatForms: {
			fatha: "ضَ (Daa)",
			kasra: "ضِ (Dii)",
			damma: "ضُ (Duu)",
			phonetic: "heavy d"
		},
		makhrajTip: {
			en: "Side of the tongue pressing against the upper molars with heavy resonance.",
			hi: "ज़ुबान की करवट (किनारे) को ऊपर की दाढ़ों से लगाकर मोटा पढ़ें।",
			ur: "زبان کی کروٹ کو اوپر کی داڑھوں سے لگا کر پر پڑھیں۔",
			hinglish: "Side of tongue ko upper molars se touch karke heavy sound nikalein.",
			ar: "من حافة اللسان مع ما يحاذيها من الأضراس العليا."
		},
		quranExampleWord: "وَلَا ٱلضَّآلِّينَ",
		quranExampleTranslit: "Wa-lad-Daalleen",
		quranExampleMeaning: {
			en: "Nor of those who went astray (1:7)",
			hi: "और न ही गुमराह होने वालों का (1:7)",
			ur: "اور نہ ہی گمراہ ہونے والوں کا (1:7)",
			hinglish: "Aur na hi bhatakne walon ka (1:7)",
			ar: "وَلَا الضَّالِّينَ"
		},
		quranAyahRef: "1:7",
		humanAudioMp3Url: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/7.mp3",
		reciterName: "Sheikh Mishary Rashid Alafasy"
	},
	{
		number: 16,
		id: "qaida_16_taa_heavy",
		letterArabic: "ط",
		nameEn: "Taa (Heavy)",
		nameAr: "طَاء",
		harakatForms: {
			fatha: "طَ (Taa)",
			kasra: "طِ (Tii)",
			damma: "طُ (Tuu)",
			phonetic: "heavy t"
		},
		makhrajTip: {
			en: "Strongest heavy letter (Tafkheem) with Qalqalah when silent.",
			hi: "ज़ुबान की नोक और ऊपर के दांतों की जड़ से बहुत मोटी आवाज़ में अदा करें।",
			ur: "سب سے قوی تفخیم والا حرف؛ ساکن ہونے پر قلقلہ کریں۔",
			hinglish: "Full-mouth heavy \"T\" sound; sukoon par Qalqalah karein.",
			ar: "أقوى الحروف تفخيماً وإطباقاً مع القلقلة عند السكون."
		},
		quranExampleWord: "ٱلصِّرَٰطَ ٱلْمُسْتَقِيمَ",
		quranExampleTranslit: "As-Siraatal-Mustaqeem",
		quranExampleMeaning: {
			en: "The Straight Path (1:6)",
			hi: "सीधा और सच्चा रास्ता (1:6)",
			ur: "سیدھا اور سچا راستہ (1:6)",
			hinglish: "Seedha aur sacha raasta (1:6)",
			ar: "الصِّرَاطَ الْمُسْتَقِيمَ"
		},
		quranAyahRef: "1:6",
		humanAudioMp3Url: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/6.mp3",
		reciterName: "Sheikh Mishary Rashid Alafasy"
	},
	{
		number: 17,
		id: "qaida_17_zaa_heavy",
		letterArabic: "ظ",
		nameEn: "Zaa (Heavy)",
		nameAr: "ظَاء",
		harakatForms: {
			fatha: "ظَ (Zaa)",
			kasra: "ظِ (Zii)",
			damma: "ظُ (Zuu)",
			phonetic: "heavy dh"
		},
		makhrajTip: {
			en: "Tip of the tongue at upper teeth edge like Dhaal, but pronounced heavy and full-mouth.",
			hi: "ज़ुबान की नोक को दांतों के किनारे से लगाकर मोटी आवाज़ में अदा करें।",
			ur: "زبان کی نوک کو دانتوں کے کنارے سے لگا کر پر (موٹا) پڑھیں۔",
			hinglish: "Tongue tip at upper teeth edge with full-mouth heavy tone.",
			ar: "من طرف اللسان مع أطراف الثنايا العليا مع التفخيم والإطباق."
		},
		quranExampleWord: "أَنقَضَ ظَهْرَكَ",
		quranExampleTranslit: "Anqada Zahrak",
		quranExampleMeaning: {
			en: "Which weighed heavily on your back (94:3)",
			hi: "जिसने आपकी कमर पर बोझ डाल रखा था (94:3)",
			ur: "جس نے آپ کی کمر پر بوجھ ڈال رکھا تھا (94:3)",
			hinglish: "Jisne aapki kamar par bojh daal rakha tha (94:3)",
			ar: "أَنْقَضَ ظَهْرَكَ"
		},
		quranAyahRef: "94:3",
		humanAudioMp3Url: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/6093.mp3",
		reciterName: "Sheikh Mishary Rashid Alafasy"
	},
	{
		number: 18,
		id: "qaida_18_ayn",
		letterArabic: "ع",
		nameEn: "Ayn",
		nameAr: "عَيْن",
		harakatForms: {
			fatha: "عَ ('A)",
			kasra: "عِ ('I)",
			damma: "عُ ('U)",
			phonetic: "'a / 'i / 'u"
		},
		makhrajTip: {
			en: "Deep, resonant sound from the middle of the throat.",
			hi: "गले के बीच के हिस्से को हल्का दबाकर साफ़ \"ऐन\" अदा करें।",
			ur: "حلق کے درمیانی حصے سے واضح عین ادا کریں۔",
			hinglish: "Middle throat se deep clear \"Ayn\" sound nikalein.",
			ar: "من وسط الحلق مع التوسط والبيان."
		},
		quranExampleWord: "إِيَّاكَ نَعْبُدُ",
		quranExampleTranslit: "Iyyaka Na'budu",
		quranExampleMeaning: {
			en: "You alone we worship (1:5)",
			hi: "हम सिर्फ़ तेरी ही इबादत करते हैं (1:5)",
			ur: "ہم صرف تیری ہی عبادت کرتے ہیں (1:5)",
			hinglish: "Hum sirf Teri hi ibadat karte hain (1:5)",
			ar: "إِيَّاكَ نَعْبُدُ"
		},
		quranAyahRef: "1:5",
		humanAudioMp3Url: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/5.mp3",
		reciterName: "Sheikh Mishary Rashid Alafasy"
	},
	{
		number: 19,
		id: "qaida_19_ghayn",
		letterArabic: "غ",
		nameEn: "Ghayn",
		nameAr: "غَيْن",
		harakatForms: {
			fatha: "غَ (Gha)",
			kasra: "غِ (Ghi)",
			damma: "غُ (Ghu)",
			phonetic: "gha / ghi / ghu"
		},
		makhrajTip: {
			en: "Smooth, heavy sound from the upper throat.",
			hi: "गले के ऊपरी हिस्से से मोटी और नरम आवाज़ में \"ग़ैन\" अदा करें।",
			ur: "حلق کے اوپری حصے سے پر (موٹا) کر کے غین ادا کریں۔",
			hinglish: "Upper throat se smooth heavy \"Gh\" sound nikalein.",
			ar: "من أدنى الحلق مع الرخاوة والتفخيم."
		},
		quranExampleWord: "غَيْرِ ٱلْمَغْضُوبِ",
		quranExampleTranslit: "Ghayril-Maghdoobi",
		quranExampleMeaning: {
			en: "Not of those who earned wrath (1:7)",
			hi: "न कि उन लोगों का जिन पर ग़ज़ब हुआ (1:7)",
			ur: "نہ کہ ان لوگوں کا جن پر غضب ہوا (1:7)",
			hinglish: "Na ki un logon ka jin par naraazgi hui (1:7)",
			ar: "غَيْرِ الْمَغْضُوبِ"
		},
		quranAyahRef: "1:7",
		humanAudioMp3Url: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/7.mp3",
		reciterName: "Sheikh Mishary Rashid Alafasy"
	},
	{
		number: 20,
		id: "qaida_20_faa",
		letterArabic: "ف",
		nameEn: "Faa",
		nameAr: "فَاء",
		harakatForms: {
			fatha: "فَ (Fa)",
			kasra: "فِ (Fi)",
			damma: "فُ (Fu)",
			phonetic: "fa / fi / fu"
		},
		makhrajTip: {
			en: "Edges of upper front teeth lightly touching the inside of the lower lip.",
			hi: "ऊपर के दांतों के किनारे को नीचे के होंठ के अंदरूनी हिस्से से लगाएं।",
			ur: "اوپر کے دانتوں کے کنارے کو نیچے کے ہونٹ کے اندرونی حصے سے لگائیں۔",
			hinglish: "Upper teeth edge ko lower lip ke andar touch karein.",
			ar: "من أطراف الثنايا العليا مع بطن الشفة السفلى."
		},
		quranExampleWord: "فَصَلِّ لِرَبِّكَ",
		quranExampleTranslit: "Fa-salli Li-Rabbika",
		quranExampleMeaning: {
			en: "So pray to your Lord (108:2)",
			hi: "तो अपने रब के लिए नमाज़ पढ़िए (108:2)",
			ur: "پس اپنے رب کے لیے نماز پڑھیے (108:2)",
			hinglish: "Toh apne Rabb ke liye Namaz padhiye (108:2)",
			ar: "فَصَلِّ لِرَبِّكَ"
		},
		quranAyahRef: "108:2",
		humanAudioMp3Url: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/6206.mp3",
		reciterName: "Sheikh Mishary Rashid Alafasy"
	},
	{
		number: 21,
		id: "qaida_21_qaaf",
		letterArabic: "ق",
		nameEn: "Qaaf",
		nameAr: "قَاف",
		harakatForms: {
			fatha: "قَ (Qa)",
			kasra: "قِ (Qi)",
			damma: "قُ (Qu)",
			phonetic: "deep q"
		},
		makhrajTip: {
			en: "Deepest back of the tongue touching the soft palate; heavy with Qalqalah when silent.",
			hi: "ज़ुबान की जड़ को नरम तालू से लगाकर मोटा \"क़ाफ़\" पढ़ें (क़लक़ला के साथ)।",
			ur: "زبان کی جڑ کو نرم تالو سے لگا کر موٹا قاف ادا کریں۔",
			hinglish: "Back of tongue se deep heavy \"Qaaf\" padhein; Qalqalah letter.",
			ar: "من أقصى اللسان مع الحنك اللحمي مع التفخيم والقلقلة."
		},
		quranExampleWord: "قُلْ هُوَ ٱللَّهُ أَحَدٌ",
		quranExampleTranslit: "Qul Huwallahu Ahad",
		quranExampleMeaning: {
			en: "Say: He is Allah, the One (112:1)",
			hi: "कहिए: वह अल्लाह एक है (112:1)",
			ur: "کہیے: وہ اللّٰہ ایک ہے (112:1)",
			hinglish: "Kahiye: Woh Allah Ek hai (112:1)",
			ar: "قُلْ هُوَ اللَّهُ أَحَدٌ"
		},
		quranAyahRef: "112:1",
		humanAudioMp3Url: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/6222.mp3",
		reciterName: "Sheikh Mishary Rashid Alafasy"
	},
	{
		number: 22,
		id: "qaida_22_kaaf",
		letterArabic: "ك",
		nameEn: "Kaaf",
		nameAr: "كَاف",
		harakatForms: {
			fatha: "كَ (Ka)",
			kasra: "كِ (Ki)",
			damma: "كُ (Ku)",
			phonetic: "ka / ki / ku"
		},
		makhrajTip: {
			en: "Light \"k\" sound slightly forward from Qaaf, with a gentle breath release (Hams).",
			hi: "क़ाफ़ से थोड़ा आगे तालू से बारीक और साफ़ \"काफ़\" अदा करें।",
			ur: "قاف سے ذرا آگے تالو سے باریک کاف ادا کریں۔",
			hinglish: "Light \"K\" sound (Qaaf se halka aur aage).",
			ar: "من أقصى اللسان أسفل مخرج القاف قليلاً مع الترقيق والهمس."
		},
		quranExampleWord: "وَلَمْ يَكُن لَّهُۥ كُفُوًا أَحَدٌ",
		quranExampleTranslit: "Wa-lam yakul-lahu kufuwan ahad",
		quranExampleMeaning: {
			en: "And there is none comparable to Him (112:4)",
			hi: "और कोई उसके बराबर नहीं है (112:4)",
			ur: "اور کوئی اس کے برابر نہیں ہے (112:4)",
			hinglish: "Aur koi Uske barabar nahi hai (112:4)",
			ar: "وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ"
		},
		quranAyahRef: "112:4",
		humanAudioMp3Url: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/6225.mp3",
		reciterName: "Sheikh Mishary Rashid Alafasy"
	},
	{
		number: 23,
		id: "qaida_23_laam",
		letterArabic: "ل",
		nameEn: "Laam",
		nameAr: "لَام",
		harakatForms: {
			fatha: "لَ (La)",
			kasra: "لِ (Li)",
			damma: "لُ (Lu)",
			phonetic: "la / li / lu"
		},
		makhrajTip: {
			en: "Front edge of the tongue touching the upper gums.",
			hi: "ज़ुबान के अगले किनारे को ऊपर के मसूड़ों से लगाकर अदा करें।",
			ur: "زبان کے اگلے کنارے کو اوپر کے مسوڑھوں سے لگائیں۔",
			hinglish: "Front edge of tongue touching upper gums.",
			ar: "من أدنى حافتي اللسان إلى منتهى طرفه مع اللثة العليا."
		},
		quranExampleWord: "لَمْ يَلِدْ وَلَمْ يُولَدْ",
		quranExampleTranslit: "Lam yalid wa-lam yoolad",
		quranExampleMeaning: {
			en: "He neither begets nor is born (112:3)",
			hi: "न उसने किसी को जना और न वह जना गया (112:3)",
			ur: "نہ اس نے کسی کو جنا اور نہ وہ جنا گیا (112:3)",
			hinglish: "Na Usne kisi ko jana aur na Woh paida hua (112:3)",
			ar: "لَمْ يَلِدْ وَلَمْ يُولَدْ"
		},
		quranAyahRef: "112:3",
		humanAudioMp3Url: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/6224.mp3",
		reciterName: "Sheikh Mishary Rashid Alafasy"
	},
	{
		number: 24,
		id: "qaida_24_meem",
		letterArabic: "م",
		nameEn: "Meem",
		nameAr: "مِيم",
		harakatForms: {
			fatha: "مَ (Ma)",
			kasra: "مِ (Mi)",
			damma: "مُ (Mu)",
			phonetic: "ma / mi / mu"
		},
		makhrajTip: {
			en: "Close both lips gently; hold nasal Ghunnah for 2 beats when Meem has Shaddah (مّ).",
			hi: "दोनों होंठ मिलाकर पढ़ें; तश्दीद (مّ) होने पर 2 हरकत ग़ुन्ना करें।",
			ur: "دونوں ہونٹ ملا کر پڑھیں؛ تشدید (مّ) پر دو حرکت غنہ کریں۔",
			hinglish: "Both lips close karein; Meem Mushaddadah (مّ) par 2 beats Ghunnah karein.",
			ar: "من انطباق الشفتين مع الغنة في الخيشوم."
		},
		quranExampleWord: "مَلِكِ ٱلنَّاسِ",
		quranExampleTranslit: "Malikin-Naas",
		quranExampleMeaning: {
			en: "The Sovereign King of Mankind (114:2)",
			hi: "इंसानों का बादशाह (114:2)",
			ur: "انسانوں کا بادشاہ (114:2)",
			hinglish: "Insanon ka Badshah (114:2)",
			ar: "مَلِكِ النَّاسِ"
		},
		quranAyahRef: "114:2",
		humanAudioMp3Url: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/6232.mp3",
		reciterName: "Sheikh Mishary Rashid Alafasy"
	},
	{
		number: 25,
		id: "qaida_25_noon",
		letterArabic: "ن",
		nameEn: "Noon",
		nameAr: "نُون",
		harakatForms: {
			fatha: "نَ (Na)",
			kasra: "نِ (Ni)",
			damma: "نُ (Nu)",
			phonetic: "na / ni / nu"
		},
		makhrajTip: {
			en: "Tip of the tongue against upper gums with natural nasal resonance; 2 beats Ghunnah on نّ.",
			hi: "ज़ुबान की नोक को मसूड़ों से लगाएं; नून मुशद्दद (نّ) पर 2 हरकत ग़ुन्ना करें।",
			ur: "زبان کی نوک کو مسوڑھوں سے لگائیں؛ نون مشدد (نّ) پر دو حرکت غنہ کریں۔",
			hinglish: "Tongue tip at upper gums; Noon Mushaddadah (نّ) par 2 beats Ghunnah karein.",
			ar: "من طرف اللسان مع اللثة العليا ومصاحبة الغنة من الخيشوم."
		},
		quranExampleWord: "إِنَّآ أَعْطَيْنَـٰكَ ٱلْكَوْثَرَ",
		quranExampleTranslit: "Innaa A'taynaakal-Kawthar",
		quranExampleMeaning: {
			en: "Indeed, We have granted you Al-Kawthar (108:1)",
			hi: "बेशक हमने आपको कौसर अता किया (108:1)",
			ur: "بے شک ہم نے آپ کو کوثر عطا کیا (108:1)",
			hinglish: "Beshak Humne aapko Al-Kawthar ata kiya (108:1)",
			ar: "إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ"
		},
		quranAyahRef: "108:1",
		humanAudioMp3Url: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/6205.mp3",
		reciterName: "Sheikh Mishary Rashid Alafasy"
	},
	{
		number: 26,
		id: "qaida_26_haa_soft",
		letterArabic: "ه",
		nameEn: "Haa (Deep Chest)",
		nameAr: "هَاء",
		harakatForms: {
			fatha: "هَ (Ha)",
			kasra: "هِ (Hi)",
			damma: "هُ (Hu)",
			phonetic: "soft ha"
		},
		makhrajTip: {
			en: "Gentle breath from the lowest part of the throat near the chest.",
			hi: "सीने की तरफ़ गले के सबसे निचले हिस्से से नरम \"हा\" अदा करें।",
			ur: "حلق کے سب سے نچلے حصے (سینے کی طرف) سے ہاء ادا کریں۔",
			hinglish: "Lowest throat (chest ke paas) se soft \"H\" sound nikalein.",
			ar: "من أقصى الحلق مما يلي الصدر."
		},
		quranExampleWord: "إِلَـٰهِ ٱلنَّاسِ",
		quranExampleTranslit: "Ilaahin-Naas",
		quranExampleMeaning: {
			en: "The God of Mankind (114:3)",
			hi: "इंसानों का माबूद (114:3)",
			ur: "انسانوں کا معبود (114:3)",
			hinglish: "Insanon ka سچا Ma’bood (114:3)",
			ar: "إِلَٰهِ النَّاسِ"
		},
		quranAyahRef: "114:3",
		humanAudioMp3Url: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/6233.mp3",
		reciterName: "Sheikh Mishary Rashid Alafasy"
	},
	{
		number: 27,
		id: "qaida_27_waaw",
		letterArabic: "و",
		nameEn: "Waaw",
		nameAr: "وَاو",
		harakatForms: {
			fatha: "وَ (Wa)",
			kasra: "وِ (Wi)",
			damma: "وُ (Wu)",
			phonetic: "wa / wi / wu"
		},
		makhrajTip: {
			en: "Round both lips into a circle without biting the lower lip.",
			hi: "दोनों होंठों को गोल करके \"वाव\" अदा करें (दांत होंठ पर न लगें)।",
			ur: "دونوں ہونٹوں کو گول کر کے واو ادا کریں۔",
			hinglish: "Dono lips ko round circle bana kar \"Waaw\" padhein.",
			ar: "بانضمام الشفتين إلى الأمام مع بقاء فرجة يمر منها الصوت."
		},
		quranExampleWord: "وَٱلْعَصْرِ",
		quranExampleTranslit: "Wal-'Asr",
		quranExampleMeaning: {
			en: "By Time (Surah Al-Asr 103:1)",
			hi: "ज़माने (वक्त) की क़सम (103:1)",
			ur: "زمانے (وقت) کی قسم (103:1)",
			hinglish: "Waqt (Time) ki qasam (103:1)",
			ar: "وَالْعَصْرِ"
		},
		quranAyahRef: "103:1",
		humanAudioMp3Url: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/6177.mp3",
		reciterName: "Sheikh Mishary Rashid Alafasy"
	},
	{
		number: 28,
		id: "qaida_28_yaa",
		letterArabic: "ي",
		nameEn: "Yaa",
		nameAr: "يَاء",
		harakatForms: {
			fatha: "يَ (Ya)",
			kasra: "يِ (Yi)",
			damma: "يُ (Yu)",
			phonetic: "ya / yi / yu"
		},
		makhrajTip: {
			en: "Middle of the tongue gently raised toward the roof of the mouth.",
			hi: "ज़ुबान के बीच के हिस्से को तालू की तरफ़ उठाकर नरमी से \"या\" पढ़ें।",
			ur: "زبان کے درمیانی حصے سے نرمی کے ساتھ یاء ادا کریں۔",
			hinglish: "Middle of tongue ko roof of mouth ke paas raise karke padhein.",
			ar: "من وسط اللسان مع ما يحاذيه من الحنك الأعلى."
		},
		quranExampleWord: "يَوْمَئِذٍ تُحَدِّثُ أَخْبَارَهَا",
		quranExampleTranslit: "Yawma-idhin tuhaddithu akhbaarahaa",
		quranExampleMeaning: {
			en: "That Day it will report its news (99:4)",
			hi: "उस दिन ज़मीन अपनी सारी ख़बरें बयान कर देगी (99:4)",
			ur: "اس دن زمین اپنی ساری خبریں بیان کر دے گی (99:4)",
			hinglish: "Us din zameen apni saari khabrein bayan kar degi (99:4)",
			ar: "يَوْمَئِذٍ تُحَدِّثُ أَخْبَارَهَا"
		},
		quranAyahRef: "99:4",
		humanAudioMp3Url: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/6142.mp3",
		reciterName: "Sheikh Mishary Rashid Alafasy"
	}
];
/**
* Map of isolated offline letter pronunciation MP3 paths bundled under /public/assets/audio/qaida/
*/
var QAIDA_ISOLATED_LETTER_AUDIO_SLUG = {
	qaida_01_alif: "alif",
	qaida_02_baa: "ba",
	qaida_03_taa: "ta",
	qaida_04_thaa: "tha",
	qaida_05_jeem: "jeem",
	qaida_06_haa_sharp: "haa",
	qaida_07_khaa: "kha",
	qaida_08_daal: "dal",
	qaida_09_dhaal: "dhal",
	qaida_10_raa: "ra",
	qaida_11_zaay: "zay",
	qaida_12_seen: "seen",
	qaida_13_sheen: "sheen",
	qaida_14_saad: "sad",
	qaida_15_daad: "dad",
	qaida_16_taa_heavy: "tah",
	qaida_17_zaa_heavy: "zah",
	qaida_18_ayn: "ayn",
	qaida_19_ghayn: "ghayn",
	qaida_20_faa: "fa",
	qaida_21_qaaf: "qaf",
	qaida_22_kaaf: "kaf",
	qaida_23_laam: "lam",
	qaida_24_meem: "meem",
	qaida_25_noon: "noon",
	qaida_26_haa_soft: "ha",
	qaida_27_waaw: "waw",
	qaida_28_yaa: "ya"
};
var NOORANI_QAIDA_28_LETTERS = RAW_NOORANI_QAIDA_28_LETTERS.map((item) => {
	const slug = QAIDA_ISOLATED_LETTER_AUDIO_SLUG[item.id] || "alif";
	return {
		...item,
		letterAudioMp3Url: `/assets/audio/qaida/${slug}.mp3`
	};
});
/**
* Plays a Noorani Qaida letter using either:
* - 'letter' (default): The genuine isolated Arabic letter pronunciation MP3 (/assets/audio/qaida/<letter>.mp3)
* - 'quran_example': Sheikh Mishary Rashid Alafasy reciting the Quranic example Ayah
*/
function playQaidaLetterHumanAudio(params) {
	const mode = params.mode || "letter";
	const isOffline = typeof navigator !== "undefined" && navigator.onLine === false;
	const targetUrl = mode === "quran_example" ? isOffline ? void 0 : params.letter.humanAudioMp3Url : params.letter.letterAudioMp3Url;
	audioManager.playAudioUrl({
		id: `qaida_human_${mode}_${params.letter.id}`,
		url: targetUrl,
		allowTtsFallback: false,
		offlineUnavailableMessage: mode === "quran_example" ? "Quran example audio requires internet or downloading the Surah in Storage Hub." : "Offline letter audio asset unavailable.",
		rate: params.rate || 1,
		onError: (msg) => {
			if (params.onStatus) params.onStatus(msg);
		}
	});
	if (params.onStatus && (mode === "letter" || !isOffline)) params.onStatus(mode === "quran_example" ? `Playing Quran Word Example (${params.letter.quranAyahRef}) — ${params.letter.reciterName}` : `Playing Arabic Letter Pronunciation: ${params.letter.nameEn} (${params.letter.nameAr})`);
}
// src/services/realHumanArabicAudioService.ts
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
var hisnChapterMp3 = (chapterNum) => `https://www.hisnmuslim.com/audio/ar/ar_7esn_AlMoslem_by_Doors_${String(chapterNum).padStart(3, "0")}.mp3`;
var alafasyAyahMp3 = (surahNumber, ayahNumber) => `https://cdn.islamic.network/quran/audio/128/ar.alafasy/${getGlobalAyahNumber(surahNumber, ayahNumber)}.mp3`;
/** Authentic human full-recitation recordings for all 6 Salah Khushu sections. */
var SALAH_KHUSHU_HUMAN_AUDIO_MAP = {
	fatiha: {
		kind: "qari_range",
		reciterLabel: "Sheikh Mishary Rashid Alafasy",
		surahNumber: 1,
		startAyah: 2,
		endAyah: 6
	},
	sana: {
		kind: "hisn_mp3",
		reciterLabel: "Hisn al-Muslim Human Reciter (Ch. 16)",
		mp3Url: hisnChapterMp3(16)
	},
	ruku: {
		kind: "hisn_mp3",
		reciterLabel: "Hisn al-Muslim Human Reciter (Ch. 17)",
		mp3Url: hisnChapterMp3(17)
	},
	sujud: {
		kind: "hisn_mp3",
		reciterLabel: "Hisn al-Muslim Human Reciter (Ch. 19)",
		mp3Url: hisnChapterMp3(19)
	},
	tashahhud: {
		kind: "hisn_mp3",
		reciterLabel: "Hisn al-Muslim Human Reciter (Ch. 22)",
		mp3Url: hisnChapterMp3(22)
	},
	durood: {
		kind: "hisn_mp3",
		reciterLabel: "Hisn al-Muslim Human Reciter (Ch. 23)",
		mp3Url: hisnChapterMp3(23)
	}
};
/** Authentic human MP3 recordings for all 6 Heart Rescue Masnoon / Quranic Duas. */
var HEART_RESCUE_DUA_HUMAN_AUDIO_MAP = {
	anxious: {
		reciterLabel: "Hisn al-Muslim Human Audio",
		mp3Url: hisnChapterMp3(35),
		sourceKind: "hisn_human_mp3"
	},
	rizq: {
		reciterLabel: "Hisn al-Muslim Human Audio",
		mp3Url: hisnChapterMp3(39),
		sourceKind: "hisn_human_mp3"
	},
	sad: {
		reciterLabel: "Sheikh Mishary Rashid Alafasy (21:87)",
		mp3Url: alafasyAyahMp3(21, 87),
		sourceKind: "qari_ayah_mp3"
	},
	angry: {
		reciterLabel: "Hisn al-Muslim Human Audio",
		mp3Url: hisnChapterMp3(42),
		sourceKind: "hisn_human_mp3"
	},
	guidance: {
		reciterLabel: "Sheikh Mishary Rashid Alafasy (18:10)",
		mp3Url: alafasyAyahMp3(18, 10),
		sourceKind: "qari_ayah_mp3"
	},
	grateful: {
		reciterLabel: "Hisn al-Muslim Human Audio",
		mp3Url: hisnChapterMp3(25),
		sourceKind: "hisn_human_mp3"
	}
};
/** Authentic human Qari / Hisn al-Muslim MP3s for all 6 Kids Salah Steps. */
var KIDS_SALAH_STEP_HUMAN_AUDIO_MAP = {
	1: {
		reciterLabel: "Sheikh Mishary Alafasy (Bismillah)",
		mp3Url: alafasyAyahMp3(1, 1),
		sourceKind: "qari_ayah_mp3"
	},
	2: {
		reciterLabel: "Hisn al-Muslim Human Reciter (Takbir & Sana)",
		mp3Url: hisnChapterMp3(16),
		sourceKind: "hisn_human_mp3"
	},
	3: {
		reciterLabel: "Sheikh Mishary Alafasy (Al-Fatiha)",
		mp3Url: alafasyAyahMp3(1, 2),
		sourceKind: "qari_ayah_mp3"
	},
	4: {
		reciterLabel: "Hisn al-Muslim Human Reciter (Ruku)",
		mp3Url: hisnChapterMp3(17),
		sourceKind: "hisn_human_mp3"
	},
	5: {
		reciterLabel: "Hisn al-Muslim Human Reciter (Sujud)",
		mp3Url: hisnChapterMp3(19),
		sourceKind: "hisn_human_mp3"
	},
	6: {
		reciterLabel: "Hisn al-Muslim Human Reciter (Tashahhud)",
		mp3Url: hisnChapterMp3(22),
		sourceKind: "hisn_human_mp3"
	}
};
async function resolveCachedMp3Url(remoteUrl) {
	if (typeof caches !== "undefined") try {
		const cache = await caches.open(HUMAN_DUA_QAIDA_CACHE_NAME);
		const cachedResp = await cache.match(remoteUrl);
		if (cachedResp) {
			const blob = await cachedResp.blob();
			const integrity = await verifyAudioBlobIntegrity(blob);
			if (integrity.valid && typeof URL !== "undefined" && URL.createObjectURL) return {
				playableUrl: URL.createObjectURL(blob),
				fromCache: true
			};
			if (!integrity.valid) await cache.delete(remoteUrl);
		}
	} catch {}
	if (typeof navigator !== "undefined" && navigator.onLine === false) return {
		playableUrl: void 0,
		fromCache: false
	};
	return {
		playableUrl: remoteUrl,
		fromCache: false
	};
}
/**
* Plays a single Arabic word in Salah Khushu Mode using:
*  1) Official Quran.com Real Qari Word-by-Word MP3 (when word.wbwWordPath is mapped)
*  2) Studio Neural Classical Arabic Ustad WAV (/api/ai/qaida-syllable, cached in IndexedDB)
* Never calls robotic browser speechSynthesis.
*/
async function playSalahKhushuWordRealAudio(params) {
	const rate = params.slowMode ? .75 : 1;
	const trackId = `salah-khushu-word-${params.sectionId}-${params.wordIndex}`;
	audioManager.setPlaybackRate(rate);
	if (params.word.wbwWordPath) {
		const resolved = await resolveWbwAudioUrlOrCached(params.word.wbwWordPath);
		if (resolved.url) {
			audioManager.playAudioUrl({
				id: trackId,
				url: resolved.url,
				allowTtsFallback: false,
				rate,
				offlineUnavailableMessage: "Connect once to stream or cache Real Qari word audio.",
				onError: (err) => params.onStatus?.(err)
			});
			return {
				ok: true,
				sourceKind: "qari_wbw_mp3",
				reciterLabel: params.slowMode ? "Real Qari Word Audio (0.75x Slow)" : "Real Qari Word Audio",
				fromOfflineCache: resolved.isOfflineCached
			};
		}
	}
	const studio = await fetchOrGetCachedQaidaSyllable({
		arabicText: params.word.arabic,
		label: params.word.translit
	});
	if (studio.ok && studio.blobUrl) {
		audioManager.playAudioUrl({
			id: trackId,
			url: studio.blobUrl,
			allowTtsFallback: false,
			rate,
			onError: (err) => params.onStatus?.(err)
		});
		return {
			ok: true,
			sourceKind: "studio_ustad_wav",
			reciterLabel: params.slowMode ? "Studio Arabic Ustad (0.75x Slow)" : "Studio Arabic Ustad",
			fromOfflineCache: studio.fromCache
		};
	}
	const sectionAudio = SALAH_KHUSHU_HUMAN_AUDIO_MAP[params.sectionId];
	if (sectionAudio?.kind === "hisn_mp3" && sectionAudio.mp3Url) {
		const cachedSection = await resolveCachedMp3Url(sectionAudio.mp3Url);
		if (cachedSection.playableUrl) {
			audioManager.playAudioUrl({
				id: trackId,
				url: cachedSection.playableUrl,
				allowTtsFallback: false,
				rate,
				onError: (err) => params.onStatus?.(err)
			});
			return {
				ok: true,
				sourceKind: "hisn_human_mp3",
				reciterLabel: sectionAudio.reciterLabel,
				fromOfflineCache: cachedSection.fromCache
			};
		}
	}
	const msg = studio.error || "Connect to the internet once to load Real Human Arabic audio for this word.";
	params.onStatus?.(msg);
	return {
		ok: false,
		sourceKind: "unavailable_offline",
		reciterLabel: "Offline",
		error: msg
	};
}
/**
* Plays the full Salah Khushu Surah/Dua recitation using real Qari / Hisn al-Muslim human MP3.
*/
async function playSalahKhushuSectionRealAudio(params) {
	const rate = params.slowMode ? .78 : 1;
	const entry = SALAH_KHUSHU_HUMAN_AUDIO_MAP[params.section.id];
	audioManager.setPlaybackRate(rate);
	if (entry?.kind === "qari_range" && entry.surahNumber && entry.startAyah && entry.endAyah) {
		const chosenReciter = params.reciterName || entry.reciterLabel;
		audioManager.playAyahRange({
			surahNumber: entry.surahNumber,
			startAyah: entry.startAyah,
			endAyah: entry.endAyah,
			repeatOption: 1,
			reciterName: chosenReciter,
			rate,
			isOnline: typeof navigator === "undefined" ? true : navigator.onLine,
			onError: (err) => params.onStatus?.(err)
		});
		params.onStatus?.(`Playing ${params.section.shortLabel} (${chosenReciter} · ${params.slowMode ? "Slow" : "Normal"})`);
		return {
			ok: true,
			sourceKind: "qari_ayah_mp3",
			reciterLabel: chosenReciter
		};
	}
	if (entry?.kind === "hisn_mp3" && entry.mp3Url) {
		const resolved = await resolveCachedMp3Url(entry.mp3Url);
		if (!resolved.playableUrl) {
			const offlineMsg = "Connect once to stream or save authentic human Salah audio for offline use.";
			params.onStatus?.(offlineMsg);
			return {
				ok: false,
				sourceKind: "unavailable_offline",
				reciterLabel: entry.reciterLabel,
				error: offlineMsg
			};
		}
		audioManager.playAudioUrl({
			id: `salah-khushu-full-${params.section.id}`,
			url: resolved.playableUrl,
			allowTtsFallback: false,
			rate,
			offlineUnavailableMessage: "Connect once to stream authentic human Salah audio.",
			onError: (err) => params.onStatus?.(err)
		});
		params.onStatus?.(`Playing ${params.section.shortLabel} (${entry.reciterLabel}${params.slowMode ? " · 0.78x Slow" : ""})`);
		return {
			ok: true,
			sourceKind: "hisn_human_mp3",
			reciterLabel: entry.reciterLabel,
			fromOfflineCache: resolved.fromCache
		};
	}
	return {
		ok: false,
		sourceKind: "unavailable_offline",
		reciterLabel: "Unavailable",
		error: "No verified human recording mapped for this Salah section."
	};
}
/**
* Plays a Heart Rescue Masnoon/Quranic Dua with authentic human Qari / Hisn al-Muslim MP3.
*/
async function playHeartRescueHumanDuaAudio(params) {
	const entry = HEART_RESCUE_DUA_HUMAN_AUDIO_MAP[params.mood.id];
	const rate = params.rate ?? .92;
	const resolved = await resolveCachedMp3Url(entry.mp3Url);
	if (!resolved.playableUrl) {
		const offlineMsg = "Offline — connect once to stream or download authentic human Dua audio.";
		params.onStatus?.(offlineMsg);
		return {
			ok: false,
			sourceKind: "unavailable_offline",
			reciterLabel: entry.reciterLabel,
			error: offlineMsg
		};
	}
	audioManager.setPlaybackRate(rate);
	audioManager.playAudioUrl({
		id: `heart-rescue-human-dua-${params.mood.id}`,
		url: resolved.playableUrl,
		allowTtsFallback: false,
		rate,
		offlineUnavailableMessage: offlineMsgPlaceholder(),
		onError: (err) => params.onStatus?.(err)
	});
	params.onStatus?.(`Playing ${params.mood.dua.title} (${entry.reciterLabel})`);
	return {
		ok: true,
		sourceKind: entry.sourceKind,
		reciterLabel: entry.reciterLabel,
		fromOfflineCache: resolved.fromCache
	};
}
function offlineMsgPlaceholder() {
	return "Connect once to play authentic human Qari / Hisn al-Muslim audio.";
}
/**
* Plays a Kids Salah Step with authentic human Qari / Hisn al-Muslim MP3 (with 0.75x Slow Kids Mode).
*/
async function playKidsSalahStepHumanAudio(params) {
	const rate = params.slowMode ? .75 : 1;
	const entry = KIDS_SALAH_STEP_HUMAN_AUDIO_MAP[params.stepNumber];
	audioManager.setPlaybackRate(rate);
	if (entry) {
		const resolved = await resolveCachedMp3Url(entry.mp3Url);
		if (resolved.playableUrl) {
			audioManager.playAudioUrl({
				id: `kids-salah-human-step-${params.stepNumber}-${params.slowMode ? "slow" : "normal"}`,
				url: resolved.playableUrl,
				allowTtsFallback: false,
				rate,
				offlineUnavailableMessage: offlineMsgPlaceholder(),
				onError: (err) => params.onStatus?.(err)
			});
			return {
				ok: true,
				sourceKind: entry.sourceKind,
				reciterLabel: entry.reciterLabel,
				fromOfflineCache: resolved.fromCache
			};
		}
	}
	const studio = await fetchOrGetCachedQaidaSyllable({
		arabicText: params.arabicText,
		label: `Kids Salah Step ${params.stepNumber}`
	});
	if (studio.ok && studio.blobUrl) {
		audioManager.playAudioUrl({
			id: `kids-salah-studio-step-${params.stepNumber}`,
			url: studio.blobUrl,
			allowTtsFallback: false,
			rate,
			onError: (err) => params.onStatus?.(err)
		});
		return {
			ok: true,
			sourceKind: "studio_ustad_wav",
			reciterLabel: "Studio Arabic Ustad",
			fromOfflineCache: studio.fromCache
		};
	}
	const msg = "Connect once to play real Qari audio for this Salah step.";
	params.onStatus?.(msg);
	return {
		ok: false,
		sourceKind: "unavailable_offline",
		reciterLabel: "Offline",
		error: msg
	};
}
/**
* Plays any short Arabic word/phrase in Kids mode using Studio Neural Classical Arabic Ustad
* (cached in IndexedDB) with allowTtsFallback: false — never robotic browser TTS.
*/
async function playStudioArabicPhraseWithoutRobotTts(params) {
	const rate = params.rate ?? .9;
	const studio = await fetchOrGetCachedQaidaSyllable({
		arabicText: params.arabicText,
		label: params.label
	});
	if (studio.ok && studio.blobUrl) {
		audioManager.setPlaybackRate(rate);
		audioManager.playAudioUrl({
			id: params.trackId,
			url: studio.blobUrl,
			allowTtsFallback: false,
			rate,
			onError: (err) => params.onStatus?.(err)
		});
		return {
			ok: true,
			sourceKind: "studio_ustad_wav",
			reciterLabel: "Studio Arabic Ustad",
			fromOfflineCache: studio.fromCache
		};
	}
	const msg = studio.error || "Connect once to load Studio Arabic audio for this phrase.";
	params.onStatus?.(msg);
	return {
		ok: false,
		sourceKind: "unavailable_offline",
		reciterLabel: "Offline",
		error: msg
	};
}
/**
* Plays warm Studio Storyteller / Islamic Teacher human narration (cached in IndexedDB & server disk)
* for Kids Ask About Islam answers, Personalized Hero Stories, and helper cheers.
* Strictly sets allowTtsFallback: false so robotic window.speechSynthesis is NEVER used.
*/
async function playKidsStudioHumanNarration(params) {
	const voiceStyle = params.voiceStyle || "storyteller";
	const rate = params.rate ?? 1;
	const res = await fetchOrGetCachedStoryAudio({
		storyId: params.storyId,
		pageIndex: params.pageIndex,
		text: params.text,
		language: params.language || "en",
		voiceStyle
	});
	if (res.ok && res.blobUrl) {
		audioManager.setPlaybackRate(rate);
		audioManager.playAudioUrl({
			id: params.trackId,
			url: res.blobUrl,
			allowTtsFallback: false,
			rate,
			onError: (err) => params.onStatus?.(err)
		});
		return {
			ok: true,
			sourceKind: "studio_ustad_wav",
			reciterLabel: voiceStyle === "teacher" ? "Warm Studio Islamic Teacher" : "Warm Studio Storyteller",
			fromOfflineCache: res.fromCache
		};
	}
	const msg = res.error || "Connect once to load warm Studio narration audio (cached offline after first play).";
	params.onStatus?.(msg);
	return {
		ok: false,
		sourceKind: "unavailable_offline",
		reciterLabel: "Offline",
		error: msg
	};
}
export { requestRewardRedemption as C, FlagshipScreenHeader as D, FlagshipHeaderBackdrop as E, renderWeeklyReportCardPngBlob as S, playGentleCelebrationChime as T, deleteParentReward as _, playSalahKhushuWordRealAudio as a, loadAllParentRewards as b, clearOfflineDuaAudioPack as c, playHumanDuaAudio as d, playQaidaLetterHumanAudio as f, declineRewardRequest as g, createParentReward as h, playSalahKhushuSectionRealAudio as i, downloadDuaOfflineAudioPack as l, PARENT_REWARD_PRESETS as m, playKidsSalahStepHumanAudio as n, playStudioArabicPhraseWithoutRobotTts as o, resolveDuaHumanAudio as p, playKidsStudioHumanNarration as r, NOORANI_QAIDA_28_LETTERS as s, playHeartRescueHumanDuaAudio as t, getOfflineDuaAudioStatus as u, fulfillParentReward as v, FamilyPlusPaywallModal as w, loadParentRewardsForChild as x, getNextTargetRewardForChild as y };
