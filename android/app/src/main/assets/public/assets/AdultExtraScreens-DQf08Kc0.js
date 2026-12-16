const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/LocalDataManagerCard-Bgay6b3Q.js","assets/rolldown-runtime-DQp2zzRu.js","assets/vendor-icons-DYPQno8Q.js","assets/vendor-motion-DHL9Z7D6.js","assets/data-islamic-content-Ri1lmftv.js","assets/index-XQOItMCL.js","assets/vendor-react-CypS38ZO.js","assets/vendor-capacitor-BtYYifC8.js","assets/index-CBAIX9IC.css","assets/realHumanArabicAudioService-Br0PZSTj.js","assets/studioAudioAndTajweedService-DTJ0cwpW.js","assets/nooraniQaidaCourse-DdAqOF7e.js"])))=>i.map(i=>d[i]);
import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { n as require_react_dom } from "./vendor-react-CypS38ZO.js";
import { $ as LocateFixed, B as Play, Bt as ChevronRight, Ct as EyeOff, Dt as Download, F as RotateCcw, Ft as CircleQuestionMark, Gt as Calendar, Ht as ChevronDown, Lt as CircleCheck, Mt as Clock, N as Search, O as ShieldCheck, P as RotateCw, Q as Lock, Rt as CircleAlert, St as Eye, Ut as Check, Vt as ChevronLeft, Xt as BookMarked, Yt as BookOpen, Zt as Bell, b as Square, bt as FileText, f as TrendingUp, ht as GraduationCap, i as Wallet, j as Settings, l as User, m as Trash2, mt as Globe, o as Volume2, on as require_react, qt as Bookmark, rn as ArrowRight, t as X, tn as Award, ut as Heart, x as Sparkles, y as Star, z as Plus, zt as ChevronUp } from "./vendor-icons-DYPQno8Q.js";
import { a as require_jsx_runtime, r as useReducedMotion, t as motion } from "./vendor-motion-DHL9Z7D6.js";
import { X as computeLearningStreak, Y as computeHijriDate, Z as computeQiblaFromCoords, a as QUIZ_PACKS, c as TOP_QURAN_VOCAB, d as TOP_600_TARGET_COVERAGE_PCT, f as computeVocabCoverageStats, g as ALL_114_SURAHS, i as KIDS_STORIES, n as ISLAMIC_LESSONS, nt as getLocalDateKeyWithOffset, q as aggregateAdultProgressByPeriod, st as scoreQuizSubmission, x as getSurahPayload } from "./data-islamic-content-Ri1lmftv.js";
import { r as __vitePreload } from "./vendor-capacitor-BtYYifC8.js";
import { Dt as useAudioManager, E as canAccessVocabIndex, Et as audioManager, R as isAdultPlusActive, Tt as VerifiedSourceFooter, _t as triggerSuccessHaptic, a as PrimaryButton, bt as CharacterAvatar, c as SettingsRow, d as ThemeModeSegmentedControl, dt as isHapticsEnabled, f as useSeniorMinimalMode, ft as setHapticsEnabled, gt as triggerSelectionHaptic, i as InfoDisclosure, lt as SelectSheetField, mt as triggerLightHaptic, r as EmptyState, s as SettingsGroup, st as getDeepUiCopy, ut as BottomSheet, v as useIlmizo, wt as SyncStatusBadge, y as useTranslation, yt as triggerWarningHaptic } from "./index-XQOItMCL.js";
import { i as getStoryCoverArtwork } from "./storyArtworkAndAudio-RuYqS-us.js";
import { D as FlagshipScreenHeader, E as FlagshipHeaderBackdrop, T as playGentleCelebrationChime, w as FamilyPlusPaywallModal } from "./realHumanArabicAudioService-Br0PZSTj.js";
import { B as formatAyahTextForScript, I as getPrayerWidgetPlatformCapability, L as isPersistentPrayerCountdownEnabled, R as setPersistentPrayerCountdownEnabled, U as useQuranScriptStyle } from "./asmaUlHusna3DDeck-Cxfv_QI3.js";
import { d as WorshipHubTabs, f as RecitationPracticeModal, m as tokenizeArabicAyahWords, n as TasbihTapRing, p as normalizeArabicForRecitation, r as getAppShellLocaleLabels, u as OemBatteryGuardSheet } from "./AdultModeView-OrQuNjht.js";
// src/components/adult/QuranVocabMasteryView.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var QuranVocabMasteryView = ({ words, masteredVocabIds, onToggleMastered, freeVocabLimit, adultPlusUnlocked, onOpenPaywall }) => {
	const [search, setSearch] = (0, import_react.useState)("");
	const [tierFilter, setTierFilter] = (0, import_react.useState)("all");
	const [grammarFilter, setGrammarFilter] = (0, import_react.useState)("All");
	const [expandedWordId, setExpandedWordId] = (0, import_react.useState)(words[0]?.id ?? null);
	const [visibleCount, setVisibleCount] = (0, import_react.useState)(40);
	const stats = (0, import_react.useMemo)(() => computeVocabCoverageStats(words, masteredVocabIds), [words, masteredVocabIds]);
	const masteredSet = (0, import_react.useMemo)(() => new Set(masteredVocabIds), [masteredVocabIds]);
	const filteredEntries = (0, import_react.useMemo)(() => {
		const q = search.trim().toLowerCase();
		return words.map((word, index) => ({
			word,
			index
		})).filter(({ word, index }) => {
			const rank = word.frequencyRank ?? index + 1;
			if (tierFilter === "top100" && rank > 100) return false;
			if (tierFilter === "mid200" && (rank < 101 || rank > 300)) return false;
			if (tierFilter === "high300" && (rank < 301 || rank > 600)) return false;
			if (tierFilter === "mastered" && !masteredSet.has(word.id)) return false;
			if (grammarFilter !== "All" && (word.grammarType || "Noun") !== grammarFilter) return false;
			if (!q) return true;
			return word.arabic.includes(q) || word.transliteration.toLowerCase().includes(q) || word.meaning.toLowerCase().includes(q) || (word.romanUrduMeaning || "").toLowerCase().includes(q) || word.rootLetters.toLowerCase().includes(q) || String(rank) === q;
		});
	}, [
		words,
		search,
		tierFilter,
		grammarFilter,
		masteredSet
	]);
	const unlockedEntries = (0, import_react.useMemo)(() => filteredEntries.filter(({ index }) => adultPlusUnlocked || index < freeVocabLimit), [
		filteredEntries,
		adultPlusUnlocked,
		freeVocabLimit
	]);
	const lockedCount = filteredEntries.length - unlockedEntries.length;
	const displayedEntries = unlockedEntries.slice(0, visibleCount);
	const meterRatio = Math.min(100, stats.coveragePct / TOP_600_TARGET_COVERAGE_PCT * 100);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3.5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-[24px] bg-gradient-to-br from-[#0F3826] via-[#14532D] to-[#0B2A19] text-white p-5 shadow-md border border-amber-400/35 space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-[11px] font-extrabold uppercase tracking-wider text-amber-300 flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Ilmizo Top 600 Quran Curriculum" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-lg font-extrabold mt-0.5 leading-snug",
							children: "Quran You Understand"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-right shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-3xl font-black text-amber-300 tabular-nums leading-none",
								children: [stats.coveragePct.toFixed(2), "%"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[11px] text-emerald-200 tabular-nums mt-1",
								children: [
									"of ",
									TOP_600_TARGET_COVERAGE_PCT,
									"% Top-600 Goal"
								]
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-3 rounded-full bg-black/30 border border-white/10 overflow-hidden",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-full rounded-full bg-gradient-to-r from-[#22C55E] via-amber-300 to-[#F59E0B] transition-all duration-500",
								style: { width: `${Math.max(stats.masteredCount > 0 ? 3 : 0, meterRatio)}%` }
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between text-[11px] font-bold text-emerald-100/90 tabular-nums",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								stats.masteredCount,
								" / ",
								words.length,
								" Words Mastered"
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [stats.occurrencesRecognized.toLocaleString(), " Quran occurrences"] })]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-emerald-100/95 leading-relaxed bg-white/10 border border-white/15 rounded-2xl px-3.5 py-2.5",
						children: stats.milestoneLabel
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex gap-1.5 overflow-x-auto pb-0.5 no-scrollbar",
				children: [
					{
						id: "all",
						label: `All (${words.length})`
					},
					{
						id: "top100",
						label: "Top #1–100"
					},
					{
						id: "mid200",
						label: "#101–300"
					},
					{
						id: "high300",
						label: "#301–600"
					},
					{
						id: "mastered",
						label: `Mastered (${stats.masteredCount})`
					}
				].map((tier) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => {
						triggerSelectionHaptic();
						setTierFilter(tier.id);
						setVisibleCount(40);
					},
					className: `min-h-[40px] px-3.5 rounded-2xl text-xs font-extrabold whitespace-nowrap shrink-0 border transition ${tierFilter === tier.id ? "bg-[#14532D] text-amber-300 border-[#14532D]" : "bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-subtle)]"}`,
					children: tier.label
				}, tier.id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex gap-1.5 overflow-x-auto pb-0.5 no-scrollbar",
					children: [
						"All",
						"Verb",
						"Noun",
						"Preposition",
						"Particle",
						"Pronoun"
					].map((g) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => {
							triggerLightHaptic();
							setGrammarFilter(g);
							setVisibleCount(40);
						},
						className: `min-h-[34px] px-3 rounded-xl text-[11px] font-bold whitespace-nowrap shrink-0 border transition ${grammarFilter === g ? "bg-amber-400/25 text-amber-900 dark:text-amber-200 border-amber-400/60" : "bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)]"}`,
						children: g === "All" ? "All Grammar" : g
					}, g))
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "text",
						value: search,
						onChange: (e) => {
							setSearch(e.target.value);
							setVisibleCount(40);
						},
						placeholder: "Search Arabic, English, Roman Urdu, root, or #rank...",
						className: "w-full rounded-full ilmizo-input pl-10 pr-4 py-2.5 text-xs font-medium shadow-2xs"
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-2.5",
				children: [
					displayedEntries.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-6 text-center space-y-1.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-6 h-6 text-emerald-700 dark:text-emerald-300 mx-auto opacity-75" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-extrabold text-[var(--text-primary)]",
								children: "No matching words in this filter"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-[var(--text-secondary)]",
								children: "Try clearing your search or switching back to All Words."
							})
						]
					}) : displayedEntries.map(({ word, index }) => {
						const rank = word.frequencyRank ?? index + 1;
						const isMastered = masteredSet.has(word.id);
						const isExpanded = expandedWordId === word.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `rounded-[20px] bg-[var(--bg-surface)] border shadow-2xs transition ${isMastered ? "border-emerald-400/70 dark:border-emerald-500/50" : "border-[var(--border-subtle)]"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-3.5 flex items-start justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										triggerLightHaptic();
										setExpandedWordId(isExpanded ? null : word.id);
									},
									className: "flex-1 min-w-0 text-left space-y-1.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center gap-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "px-2 py-0.5 rounded-lg bg-[#14532D] text-amber-300 text-[11px] font-black tabular-nums",
													children: ["#", rank]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													dir: "rtl",
													className: "font-arabic-uthmani text-2xl text-[var(--text-primary)] font-bold leading-none",
													children: word.arabic
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-sm font-extrabold text-[var(--text-primary)]",
													children: word.transliteration
												}),
												word.grammarType && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "px-2 py-0.5 rounded-lg bg-amber-100 dark:bg-amber-500/20 text-amber-900 dark:text-amber-200 text-[11px] font-extrabold",
													children: word.grammarType
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-0.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs font-extrabold text-[#14532D] dark:text-emerald-300",
												children: word.meaning
											}), word.romanUrduMeaning && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-xs font-semibold text-amber-800 dark:text-amber-300/90",
												children: ["Roman Urdu: ", word.romanUrduMeaning]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] text-[var(--text-muted)] tabular-nums",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
													"Repeats ",
													word.occurrencesInQuran.toLocaleString(),
													"x"
												] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "·" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Root: ", word.rootLetters] }),
												typeof word.cumulativeCoveragePct === "number" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "·" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "font-bold text-emerald-700 dark:text-emerald-300",
													children: [
														"Cumulative ",
														word.cumulativeCoveragePct.toFixed(2),
														"%"
													]
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "inline-flex items-center gap-0.5 text-[#14532D] dark:text-amber-300 font-bold",
													children: isExpanded ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["Hide Ayah ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "w-3.5 h-3.5" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
														"Ayah ",
														word.exampleRef,
														" ",
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "w-3.5 h-3.5" })
													] })
												})
											]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										triggerSelectionHaptic();
										onToggleMastered(word.id);
									},
									"aria-pressed": isMastered,
									className: `min-h-[42px] px-3.5 py-2 rounded-2xl text-xs font-extrabold shrink-0 inline-flex items-center gap-1 transition active:scale-95 ${isMastered ? "bg-[#22C55E] text-emerald-950 shadow-2xs" : "bg-[var(--bg-elevated)] text-[var(--text-primary)] border border-[var(--border-subtle)] hover:border-[#14532D]/50"}`,
									children: [isMastered && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMastered ? "Mastered" : "Learn" })]
								})]
							}), isExpanded && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "px-3.5 pb-3.5 pt-2.5 border-t border-[var(--border-subtle)]",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-2xl bg-[#FDFBF7] dark:bg-emerald-950/60 border border-amber-200/80 dark:border-emerald-700/40 p-3.5 space-y-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-2 text-[11px] font-extrabold text-amber-800 dark:text-amber-300",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Qur'an Example Verse" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "tabular-nums",
												children: ["Surah ", word.exampleRef]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											dir: "rtl",
											className: "font-arabic-uthmani text-xl sm:text-2xl text-[#14532D] dark:text-amber-100 leading-loose text-right",
											children: word.exampleAyah
										}),
										word.exampleTranslationEn && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs font-semibold text-slate-800 dark:text-emerald-50 leading-relaxed",
											children: [
												"“",
												word.exampleTranslationEn,
												"”"
											]
										}),
										word.exampleTranslationRomanUrdu && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs italic text-emerald-900/90 dark:text-amber-200/90 leading-relaxed",
											children: [
												"Roman Urdu: “",
												word.exampleTranslationRomanUrdu,
												"”"
											]
										})
									]
								})
							})]
						}, word.id);
					}),
					unlockedEntries.length > visibleCount && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setVisibleCount((c) => c + 40),
						className: "w-full min-h-[46px] rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs font-extrabold text-[#14532D] dark:text-emerald-200 hover:border-[#14532D]/50 transition",
						children: [
							"Load More Words (",
							unlockedEntries.length - visibleCount,
							" remaining)"
						]
					}),
					!adultPlusUnlocked && lockedCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-3xl bg-gradient-to-br from-[#0F3826] to-[#14532D] text-white p-4 shadow-md border border-amber-400/40 space-y-2.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-10 h-10 rounded-2xl bg-amber-400/20 text-amber-300 flex items-center justify-center shrink-0",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-4 h-4" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] font-extrabold uppercase tracking-wider text-amber-300",
									children: "Adult Quran Plus · ₹99/yr (~₹8/mo)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
									className: "text-sm font-extrabold",
									children: [
										"Unlock All ",
										words.length,
										" Words (Reach ",
										81.64,
										"% Qur'an Coverage)"
									]
								})] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-emerald-100 leading-relaxed",
								children: [
									"Top ",
									freeVocabLimit,
									" high-frequency words are Free Forever. Unlock the remaining",
									" ",
									lockedCount,
									" words with Roman Urdu Ayah context, Word-by-Word Hifz Studio & retention analytics with a 7-Day Free Trial."
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: onOpenPaywall,
								className: "w-full min-h-[46px] rounded-2xl bg-amber-400 hover:bg-amber-300 text-emerald-950 font-extrabold text-xs transition active:scale-95",
								children: "Start 7-Day Free Trial · Unlock Full 600-Word Curriculum"
							})
						]
					})
				]
			})
		]
	});
};
// src/components/adult/LearnHubOverview.tsx
/**
* Rich multi-tone Emerald & Gold 3D-style SVG emblems matching the flagship Learn visual hierarchy.
*/
var LearnTileEmblem = ({ id }) => {
	switch (id) {
		case "hifz_studio": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			viewBox: "0 0 64 64",
			className: "w-11 h-11 drop-shadow-[0_3px_5px_rgba(14,67,40,0.18)]",
			"aria-hidden": "true",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("defs", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
					id: "lhOpenCover",
					x1: "0",
					y1: "0",
					x2: "1",
					y2: "1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "0%",
						stopColor: "#1E7A46"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "100%",
						stopColor: "#0C3B22"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
					id: "lhPages",
					x1: "0",
					y1: "0",
					x2: "0",
					y2: "1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "0%",
						stopColor: "#FFFDF5"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "100%",
						stopColor: "#EFE4C4"
					})]
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M8 22 C16 17 26 19 32 24 C38 19 48 17 56 22 L59 47 C49 43 38 45 32 50 C26 45 15 43 5 47 Z",
					fill: "url(#lhOpenCover)",
					stroke: "#DFB958",
					strokeWidth: "1.6"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M11 18 C18 14 26 16 32 21 C38 16 46 14 53 18 L55 43 C47 40 38 41 32 46 C26 41 17 40 9 43 Z",
					fill: "url(#lhPages)",
					stroke: "#D4C295",
					strokeWidth: "1"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M32 21 L32 46",
					stroke: "#B69243",
					strokeWidth: "1.6"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M16 25 H27 M16 30 H26 M16 35 H25 M37 25 H48 M38 30 H48 M39 35 H47",
					stroke: "#9C8451",
					strokeWidth: "1.6",
					strokeLinecap: "round",
					opacity: "0.7"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "32",
					cy: "48",
					r: "2.6",
					fill: "#F5B935"
				})
			]
		});
		case "surah_memorization": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			viewBox: "0 0 64 64",
			className: "w-11 h-11 drop-shadow-[0_3px_5px_rgba(180,120,18,0.22)]",
			"aria-hidden": "true",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("defs", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
					id: "lhMedalGold",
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
							offset: "50%",
							stopColor: "#F5B935"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
							offset: "100%",
							stopColor: "#B45309"
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
					id: "lhRibbon",
					x1: "0",
					y1: "0",
					x2: "0",
					y2: "1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "0%",
						stopColor: "#E5A31E"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "100%",
						stopColor: "#92400E"
					})]
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M23 39 L19 57 L28 52 L32 57 L32 41 Z",
					fill: "url(#lhRibbon)"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M41 39 L45 57 L36 52 L32 57 L32 41 Z",
					fill: "#C47D12"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "32",
					cy: "27",
					r: "16",
					fill: "url(#lhMedalGold)",
					stroke: "#FEF9C3",
					strokeWidth: "1.8"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "32",
					cy: "27",
					r: "12",
					fill: "none",
					stroke: "#92400E",
					strokeWidth: "1.1",
					opacity: "0.35"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M32 17 L34.9 23.2 L41.6 24 L36.6 28.6 L38 35.2 L32 31.8 L26 35.2 L27.4 28.6 L22.4 24 L29.1 23.2 Z",
					fill: "#FFFBEB",
					stroke: "#B45309",
					strokeWidth: "0.9"
				})
			]
		});
		case "quran_vocabulary": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			viewBox: "0 0 64 64",
			className: "w-11 h-11 drop-shadow-[0_3px_5px_rgba(14,67,40,0.2)]",
			"aria-hidden": "true",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
					id: "lhBookEm",
					x1: "0",
					y1: "0",
					x2: "1",
					y2: "1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "0%",
						stopColor: "#1B6E41"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "100%",
						stopColor: "#092E1B"
					})]
				}) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "14",
					y: "10",
					width: "36",
					height: "44",
					rx: "5.5",
					fill: "url(#lhBookEm)",
					stroke: "#DFB958",
					strokeWidth: "1.6"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "18",
					y: "14",
					width: "28",
					height: "36",
					rx: "3",
					fill: "none",
					stroke: "#DFB958",
					strokeWidth: "1.1",
					opacity: "0.7"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M18 48 H48 V52 C48 53 47 54 46 54 H18 C16 54 14 52.5 14 51 C14 49.5 16 48 18 48 Z",
					fill: "#F6ECD0"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
					x: "32",
					y: "36",
					textAnchor: "middle",
					fill: "#FDE68A",
					fontSize: "14",
					fontWeight: "800",
					fontFamily: "serif",
					children: "قرآن"
				})
			]
		});
		case "recitation_practice": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			viewBox: "0 0 64 64",
			className: "w-11 h-11 drop-shadow-[0_3px_5px_rgba(14,67,40,0.18)]",
			"aria-hidden": "true",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
					id: "lhMic",
					x1: "0",
					y1: "0",
					x2: "1",
					y2: "1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "0%",
						stopColor: "#228B4E"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "100%",
						stopColor: "#0C3B22"
					})]
				}) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "23",
					y: "10",
					width: "18",
					height: "27",
					rx: "9",
					fill: "url(#lhMic)",
					stroke: "#DFB958",
					strokeWidth: "1.3"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M26 18 H38 M26 23 H38 M26 28 H38",
					stroke: "#A7F3D0",
					strokeWidth: "1.4",
					strokeLinecap: "round",
					opacity: "0.65"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M17 30 C17 39 23.7 45 32 45 C40.3 45 47 39 47 30",
					fill: "none",
					stroke: "#14532D",
					strokeWidth: "3.4",
					strokeLinecap: "round"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M32 45 V53 M23 53 H41",
					stroke: "#14532D",
					strokeWidth: "3.4",
					strokeLinecap: "round"
				})
			]
		});
		case "islamic_lessons": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			viewBox: "0 0 64 64",
			className: "w-11 h-11 drop-shadow-[0_3px_5px_rgba(14,67,40,0.18)]",
			"aria-hidden": "true",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("defs", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
					id: "lhBookTop",
					x1: "0",
					y1: "0",
					x2: "1",
					y2: "1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "0%",
						stopColor: "#1E7A46"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "100%",
						stopColor: "#0B3B21"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
					id: "lhBookBot",
					x1: "0",
					y1: "0",
					x2: "1",
					y2: "1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "0%",
						stopColor: "#D97706"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "100%",
						stopColor: "#92400E"
					})]
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M11 36 L34 27 L54 36 L31 46 Z",
					fill: "url(#lhBookBot)",
					stroke: "#FDE68A",
					strokeWidth: "1.1"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M11 36 L31 46 V53 L11 43 Z",
					fill: "#78350F"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M31 46 L54 36 V43 L31 53 Z",
					fill: "#FDF6E2"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M10 24 L33 14 L53 23 L30 33 Z",
					fill: "url(#lhBookTop)",
					stroke: "#DFB958",
					strokeWidth: "1.2"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M10 24 L30 33 V39 L10 30 Z",
					fill: "#082A1A"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M30 33 L53 23 V29 L30 39 Z",
					fill: "#FFFBEB"
				})
			]
		});
		case "quizzes": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			viewBox: "0 0 64 64",
			className: "w-11 h-11 drop-shadow-[0_3px_5px_rgba(14,67,40,0.18)]",
			"aria-hidden": "true",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "15",
					y: "13",
					width: "34",
					height: "41",
					rx: "6",
					fill: "#14532D"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "19",
					y: "18",
					width: "26",
					height: "32",
					rx: "3",
					fill: "#FFFDF6"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "24",
					y: "9",
					width: "16",
					height: "8",
					rx: "3.5",
					fill: "#F5B935",
					stroke: "#92400E",
					strokeWidth: "1.2"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "32",
					cy: "12.8",
					r: "1.6",
					fill: "#14532D"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M23 26 L25.2 28.2 L29 24",
					fill: "none",
					stroke: "#16A34A",
					strokeWidth: "2.2",
					strokeLinecap: "round",
					strokeLinejoin: "round"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M32 26 H41",
					stroke: "#475569",
					strokeWidth: "2",
					strokeLinecap: "round"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M23 34 L25.2 36.2 L29 32",
					fill: "none",
					stroke: "#F59E0B",
					strokeWidth: "2.2",
					strokeLinecap: "round",
					strokeLinejoin: "round"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M32 34 H41",
					stroke: "#475569",
					strokeWidth: "2",
					strokeLinecap: "round"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M23 42 L25.2 44.2 L29 40",
					fill: "none",
					stroke: "#16A34A",
					strokeWidth: "2.2",
					strokeLinecap: "round",
					strokeLinejoin: "round"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M32 42 H39",
					stroke: "#475569",
					strokeWidth: "2",
					strokeLinecap: "round"
				})
			]
		});
		case "seerah": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			viewBox: "0 0 64 64",
			className: "w-11 h-11 drop-shadow-[0_3px_5px_rgba(14,67,40,0.18)]",
			"aria-hidden": "true",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
					id: "lhDome",
					x1: "0",
					y1: "0",
					x2: "0",
					y2: "1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "0%",
						stopColor: "#228B4E"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "100%",
						stopColor: "#0C3B22"
					})]
				}) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "11",
					y: "25",
					width: "6",
					height: "27",
					rx: "1.5",
					fill: "#EFE4C2",
					stroke: "#B69243",
					strokeWidth: "1"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M11 25 L14 17 L17 25 Z",
					fill: "#1B6E41"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "47",
					y: "25",
					width: "6",
					height: "27",
					rx: "1.5",
					fill: "#EFE4C2",
					stroke: "#B69243",
					strokeWidth: "1"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M47 25 L50 17 L53 25 Z",
					fill: "#1B6E41"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M19 36 C19 24 25 18 32 14 C39 18 45 24 45 36 Z",
					fill: "url(#lhDome)",
					stroke: "#DFB958",
					strokeWidth: "1.2"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "32",
					cy: "11.5",
					r: "2.2",
					fill: "#F5B935"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "16",
					y: "36",
					width: "32",
					height: "16",
					rx: "2",
					fill: "#FBF5E4",
					stroke: "#C9A85B",
					strokeWidth: "1.2"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M27 52 V43 C27 40 30 39 32 39 C34 39 37 40 37 43 V52 Z",
					fill: "#14532D"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "20",
					y: "42",
					width: "4",
					height: "5",
					rx: "2",
					fill: "#1B6E41"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "40",
					y: "42",
					width: "4",
					height: "5",
					rx: "2",
					fill: "#1B6E41"
				})
			]
		});
		case "names99": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			viewBox: "0 0 64 64",
			className: "w-11 h-11 drop-shadow-[0_3px_6px_rgba(180,110,15,0.28)]",
			"aria-hidden": "true",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("defs", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
					id: "lh99Coin",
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
							offset: "48%",
							stopColor: "#F5B935"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
							offset: "100%",
							stopColor: "#B45309"
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
					id: "lh99Inner",
					x1: "0",
					y1: "0",
					x2: "0",
					y2: "1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "0%",
						stopColor: "#FFFBEB"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "100%",
						stopColor: "#FDE047"
					})]
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "32",
					cy: "32",
					r: "22",
					fill: "url(#lh99Coin)",
					stroke: "#FEF9C3",
					strokeWidth: "1.8"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "32",
					cy: "32",
					r: "17.5",
					fill: "none",
					stroke: "#92400E",
					strokeWidth: "1.2",
					opacity: "0.4"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
					x: "32",
					y: "40.5",
					textAnchor: "middle",
					fill: "#5C2D05",
					fontSize: "23",
					fontWeight: "900",
					fontFamily: "Georgia, serif",
					children: "99"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "15",
					cy: "14",
					r: "2",
					fill: "#FDE047"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "51",
					cy: "16",
					r: "1.7",
					fill: "#F59E0B"
				})
			]
		});
		case "new_muslim": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			viewBox: "0 0 64 64",
			className: "w-11 h-11 drop-shadow-[0_3px_5px_rgba(14,67,40,0.18)]",
			"aria-hidden": "true",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
					id: "lhPeople",
					x1: "0",
					y1: "0",
					x2: "0",
					y2: "1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "0%",
						stopColor: "#1F7A46"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "100%",
						stopColor: "#0C3B22"
					})]
				}) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "17",
					cy: "24",
					r: "5.5",
					fill: "#2A7C4F"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M8 48 C8 38 12 34 17 34 C22 34 26 38 26 48 Z",
					fill: "#1B663D"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "47",
					cy: "24",
					r: "5.5",
					fill: "#2A7C4F"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M38 48 C38 38 42 34 47 34 C52 34 56 38 56 48 Z",
					fill: "#1B663D"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "32",
					cy: "21",
					r: "7",
					fill: "url(#lhPeople)",
					stroke: "#FEF3C7",
					strokeWidth: "1.2"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M20 51 C20 39 25 34 32 34 C39 34 44 39 44 51 Z",
					fill: "url(#lhPeople)",
					stroke: "#FEF3C7",
					strokeWidth: "1.2"
				})
			]
		});
		case "friday_hub": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			viewBox: "0 0 64 64",
			className: "w-11 h-11 drop-shadow-[0_3px_5px_rgba(14,67,40,0.18)]",
			"aria-hidden": "true",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "11",
					y: "15",
					width: "42",
					height: "38",
					rx: "7",
					fill: "#FFFDF5",
					stroke: "#14532D",
					strokeWidth: "2.2"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M11 22 C11 18 14 15 18 15 H46 C50 15 53 18 53 22 V25 H11 Z",
					fill: "#14532D"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "20",
					y: "10",
					width: "4.5",
					height: "9",
					rx: "2.2",
					fill: "#F5B935",
					stroke: "#14532D",
					strokeWidth: "1"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "39.5",
					y: "10",
					width: "4.5",
					height: "9",
					rx: "2.2",
					fill: "#F5B935",
					stroke: "#14532D",
					strokeWidth: "1"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "17",
					y: "30",
					width: "7",
					height: "6",
					rx: "1.5",
					fill: "#D5C8A3"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "28.5",
					y: "30",
					width: "7",
					height: "6",
					rx: "1.5",
					fill: "#D5C8A3"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "40",
					y: "30",
					width: "7",
					height: "6",
					rx: "1.5",
					fill: "#F5B935"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "17",
					y: "40",
					width: "7",
					height: "6",
					rx: "1.5",
					fill: "#D5C8A3"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "28.5",
					y: "40",
					width: "7",
					height: "6",
					rx: "1.5",
					fill: "#1B6E41"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "40",
					y: "40",
					width: "7",
					height: "6",
					rx: "1.5",
					fill: "#D5C8A3"
				})
			]
		});
		case "islamic_stories": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			viewBox: "0 0 64 64",
			className: "w-11 h-11 drop-shadow-[0_3px_5px_rgba(14,67,40,0.2)]",
			"aria-hidden": "true",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
					id: "lhStory",
					x1: "0",
					y1: "0",
					x2: "1",
					y2: "1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "0%",
						stopColor: "#1B6E41"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "100%",
						stopColor: "#0A331E"
					})]
				}) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "12",
					y: "11",
					width: "40",
					height: "42",
					rx: "6",
					fill: "url(#lhStory)",
					stroke: "#DFB958",
					strokeWidth: "2"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "16.5",
					y: "15.5",
					width: "31",
					height: "33",
					rx: "3.5",
					fill: "none",
					stroke: "#FDE68A",
					strokeWidth: "1.2",
					opacity: "0.85"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M21 26 C25 24 29 25 32 28 C35 25 39 24 43 26 V39 C39 37 35 38 32 40 C29 38 25 37 21 39 Z",
					fill: "#FFFDF5"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M32 28 V40",
					stroke: "#B69243",
					strokeWidth: "1.4"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "32",
					cy: "21",
					r: "2.2",
					fill: "#F5B935"
				})
			]
		});
		case "prophets_tree": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			viewBox: "0 0 64 64",
			className: "w-11 h-11 drop-shadow-[0_3px_5px_rgba(14,67,40,0.2)]",
			"aria-hidden": "true",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
					id: "lhCanopy",
					x1: "0",
					y1: "0",
					x2: "0",
					y2: "1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
							offset: "0%",
							stopColor: "#4ADE80"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
							offset: "45%",
							stopColor: "#16A34A"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
							offset: "100%",
							stopColor: "#14532D"
						})
					]
				}) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M28 36 L26 53 C26 54 22 55 21 55 H43 C42 55 38 54 38 53 L36 36 Z",
					fill: "#92400E"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M32 36 V53",
					stroke: "#78350F",
					strokeWidth: "2"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "22",
					cy: "30",
					r: "11",
					fill: "#15803D"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "42",
					cy: "30",
					r: "11",
					fill: "#15803D"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "32",
					cy: "20",
					r: "12",
					fill: "url(#lhCanopy)"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "27",
					cy: "25",
					r: "9",
					fill: "url(#lhCanopy)"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "37",
					cy: "25",
					r: "9",
					fill: "url(#lhCanopy)"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "26",
					cy: "21",
					r: "1.8",
					fill: "#FDE047"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "37",
					cy: "18",
					r: "1.8",
					fill: "#FDE047"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "33",
					cy: "28",
					r: "1.8",
					fill: "#FDE047"
				})
			]
		});
	}
};
/**
* Glowing Islamic Golden Lantern SVG for the bottom "Continue Your Learning Journey" banner.
*/
var JourneyLanternEmblem = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
	viewBox: "0 0 64 72",
	className: "w-14 h-14 shrink-0 drop-shadow-[0_4px_12px_rgba(245,185,53,0.45)]",
	"aria-hidden": "true",
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("defs", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("radialGradient", {
			id: "lanternGlow",
			cx: "50%",
			cy: "55%",
			r: "50%",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
					offset: "0%",
					stopColor: "#FEF08A",
					stopOpacity: "0.95"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
					offset: "55%",
					stopColor: "#F59E0B",
					stopOpacity: "0.45"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
					offset: "100%",
					stopColor: "#F59E0B",
					stopOpacity: "0"
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
			id: "lanternFrame",
			x1: "0",
			y1: "0",
			x2: "1",
			y2: "1",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
				offset: "0%",
				stopColor: "#1B6E41"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
				offset: "100%",
				stopColor: "#072718"
			})]
		})] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "32",
			cy: "41",
			r: "24",
			fill: "url(#lanternGlow)"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "32",
			cy: "8",
			r: "3.5",
			fill: "none",
			stroke: "#FDE047",
			strokeWidth: "2.2"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M22 22 C24 14 28 12 32 11 C36 12 40 14 42 22 Z",
			fill: "url(#lanternFrame)",
			stroke: "#DFB958",
			strokeWidth: "1.5"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M19 22 H45 L42 54 H22 Z",
			fill: "#FEF3C7",
			stroke: "#DFB958",
			strokeWidth: "2"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M32 30 C36 35 37 42 32 48 C27 42 28 35 32 30 Z",
			fill: "#F59E0B"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M32 35 C34.5 38 34.5 43 32 46 C29.5 43 29.5 38 32 35 Z",
			fill: "#FFFBEB"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M27 22 L28 54 M37 22 L36 54",
			stroke: "#0F3E24",
			strokeWidth: "1.6"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "18",
			y: "54",
			width: "28",
			height: "5",
			rx: "2.5",
			fill: "url(#lanternFrame)",
			stroke: "#DFB958",
			strokeWidth: "1.3"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "22",
			y: "59",
			width: "20",
			height: "4",
			rx: "2",
			fill: "#0B331F",
			stroke: "#DFB958",
			strokeWidth: "1.1"
		})
	]
});
var LearnHubOverview = ({ words, masteredVocabIds, completedLessonIds, hifzPlans, revisionItems, bookmarksCount, notesCount, studiedNames99Count, seerahMilestoneCount, streakDays, onOpenTop600, onOpenLessonsList, onOpenStories, onOpenHifzStudio, onOpenQuranVocabulary, onOpenRecitationPractice, onOpenSurahMemorization, onContinueJourney, onSelectRoute, onOpenSpecialModule, overlapHeader = true }) => {
	const { language } = useTranslation();
	const ui = (0, import_react.useMemo)(() => getDeepUiCopy(language), [language]);
	const [seeAllSheet, setSeeAllSheet] = (0, import_react.useState)(null);
	const localizedTileLabelMap = {
		hifz_studio: ui.tileHifzStudio,
		surah_memorization: ui.tileSurahMemo,
		quran_vocabulary: ui.tileQuranVocab,
		recitation_practice: ui.tileRecitationPractice,
		islamic_lessons: ui.tileIslamicLessons,
		quizzes: ui.tileQuizzes,
		seerah: ui.tileSeerah,
		names99: ui.tileNames99,
		new_muslim: ui.tileNewMuslim,
		friday_hub: ui.tileFridayHub,
		islamic_stories: ui.tileIslamicStories,
		prophets_tree: ui.tileProphetsTree
	};
	const vocabStats = (0, import_react.useMemo)(() => computeVocabCoverageStats(words, masteredVocabIds), [words, masteredVocabIds]);
	const masteredPctOfDeck = Math.round(vocabStats.masteredCount / Math.max(1, vocabStats.totalWords) * 100);
	const totalMemorizedAyahs = (0, import_react.useMemo)(() => hifzPlans.reduce((sum, p) => sum + (p.memorizedAyahs || 0), 0), [hifzPlans]);
	const dueRevisionCount = (0, import_react.useMemo)(() => revisionItems.filter((r) => r.dueStatus !== "upcoming").length, [revisionItems]);
	const quranLearningTiles = [
		{
			id: "hifz_studio",
			label: "Hifz Studio",
			detail: `Shadow-Blur Recall · ${totalMemorizedAyahs} ayahs memorized`,
			onClick: onOpenHifzStudio
		},
		{
			id: "surah_memorization",
			label: "Surah Memorization",
			detail: dueRevisionCount > 0 ? `3-Step Trainer · ${dueRevisionCount} due` : "3-Step Repeat, Fill-Blanks & Chain",
			onClick: onOpenSurahMemorization
		},
		{
			id: "quran_vocabulary",
			label: "Quran Vocabulary",
			detail: `Flip Deck & Sprint · ${vocabStats.masteredCount}/${vocabStats.totalWords} words`,
			onClick: onOpenQuranVocabulary
		},
		{
			id: "recitation_practice",
			label: "Recitation Practice",
			detail: "100% Free AI Voice Coach · Hidden Surah",
			onClick: onOpenRecitationPractice
		}
	];
	const islamicKnowledgeTiles = [
		{
			id: "islamic_lessons",
			label: "Islamic Lessons",
			detail: `${completedLessonIds.length}/${ISLAMIC_LESSONS.length} verified lessons`,
			onClick: onOpenLessonsList
		},
		{
			id: "quizzes",
			label: "Quizzes",
			detail: "Aqidah, Seerah & Quran checks",
			onClick: () => onSelectRoute("quizzes")
		},
		{
			id: "seerah",
			label: "Seerah",
			detail: `${seerahMilestoneCount} milestones studied`,
			onClick: () => onSelectRoute("seerah")
		},
		{
			id: "names99",
			label: "99 Names of Allah",
			detail: `${studiedNames99Count}/99 Asma ul-Husna`,
			onClick: () => onSelectRoute("names99")
		}
	];
	const specialLearningTiles = [
		{
			id: "new_muslim",
			label: "New Muslim Pathway",
			detail: "7 gentle foundational stages",
			onClick: () => onOpenSpecialModule("new_muslim")
		},
		{
			id: "friday_hub",
			label: "Friday Hub",
			detail: "Surah Al-Kahf, Salawat & Sunnahs",
			onClick: () => onOpenSpecialModule("friday_hub")
		},
		{
			id: "islamic_stories",
			label: "Islamic Stories",
			detail: `${KIDS_STORIES.length} offline verified stories`,
			onClick: onOpenStories
		},
		{
			id: "prophets_tree",
			label: "Prophets Family Tree",
			detail: "25 Quranic Prophets lineage",
			onClick: () => onOpenSpecialModule("prophets_tree")
		}
	];
	const renderSection = (ariaLabel, title, iconNode, tiles, onSeeAll) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		"aria-label": ariaLabel,
		className: "space-y-2.5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center justify-between gap-2 px-0.5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2 min-w-0",
				children: [iconNode, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-[16px] font-extrabold text-[var(--text-primary)] tracking-tight truncate",
					children: title
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => {
					triggerLightHaptic();
					onSeeAll();
				},
				className: "min-h-[36px] px-1.5 text-xs font-extrabold text-[#14532D] dark:text-[#FDE68A] inline-flex items-center gap-1 hover:opacity-80 active:scale-95 transition shrink-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: ui.seeAllBtn }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "w-3.5 h-3.5" })]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid grid-cols-4 gap-1.5 sm:gap-3",
			children: tiles.map((tile) => {
				const displayLabel = localizedTileLabelMap[tile.id] || tile.label;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => {
						triggerSelectionHaptic();
						tile.onClick();
					},
					"aria-label": `${displayLabel} — ${tile.detail}`,
					className: "min-h-[104px] sm:min-h-[116px] rounded-[18px] bg-[var(--bg-surface)] border border-[#EAE0CA] dark:border-[var(--border-subtle)] hover:border-[#DFB958] dark:hover:border-amber-400/50 px-1 py-2.5 shadow-[0_3px_10px_rgba(20,55,35,0.06)] dark:shadow-none flex flex-col items-center justify-between gap-1.5 text-center active:scale-[0.96] transition",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-11 h-11 sm:w-12 sm:h-12 flex items-center justify-center shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LearnTileEmblem, { id: tile.id })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[11px] sm:text-xs font-extrabold tracking-[-0.02em] text-[var(--text-primary)] leading-[1.18] line-clamp-2 w-full",
						children: displayLabel
					})]
				}, tile.id);
			})
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4 max-w-4xl mx-auto",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				"aria-label": "Featured Top 600 Quran Words",
				className: `${overlapHeader ? "-mt-9" : "mt-0"} relative z-20`,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-[24px] bg-gradient-to-br from-[#FFFDF7] via-[#FAF3E1] to-[#F2E9CF] dark:from-[#0C2B1C] dark:via-[#103824] dark:to-[#0A2518] border border-[#DFB958]/75 dark:border-[#DFB958]/45 shadow-[0_10px_28px_rgba(14,48,30,0.15)] dark:shadow-[0_10px_28px_rgba(0,0,0,0.4)] relative overflow-hidden",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						"aria-hidden": "true",
						className: "absolute inset-y-0 right-0 w-[56%] pointer-events-none select-none overflow-hidden",
						style: {
							WebkitMaskImage: "linear-gradient(to left, rgba(0,0,0,1) 52%, rgba(0,0,0,0.65) 74%, rgba(0,0,0,0) 100%)",
							maskImage: "linear-gradient(to left, rgba(0,0,0,1) 52%, rgba(0,0,0,0.65) 74%, rgba(0,0,0,0) 100%)"
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: "/assets/illustrations/adult_mosque_banner.webp",
							alt: "",
							referrerPolicy: "no-referrer",
							className: "absolute inset-0 w-full h-full object-cover object-center opacity-15"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: "/assets/illustrations/tile_kids_quran.webp",
							alt: "",
							referrerPolicy: "no-referrer",
							className: "absolute inset-0 w-full h-full object-cover object-[62%_45%] scale-[1.06] brightness-105"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative z-10 p-4 sm:p-5 max-w-[66%] sm:max-w-[62%] space-y-2.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-gradient-to-b from-[#FDE073] via-[#F5B935] to-[#E5A31E] text-[#112A1E] text-[11px] font-extrabold shadow-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "w-3 h-3 fill-[#5C3405] text-[#5C3405] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: ui.featuredLearningBadge })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-[19px] sm:text-[21px] font-extrabold tracking-tight text-[#112A1E] dark:text-white leading-tight",
								children: language === "en" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: "Top 600 Qur'an Words" }) : ui.top600Title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs font-bold text-[#364D40] dark:text-emerald-100/90 mt-1 tabular-nums",
								children: [
									ui.learnedLabel,
									": ",
									vocabStats.masteredCount,
									" / ",
									vocabStats.totalWords,
									" •",
									" ",
									vocabStats.coveragePct.toFixed(2),
									"%"
								]
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-2.5 w-full rounded-full bg-[#E2D8BE] dark:bg-black/35 overflow-hidden border border-[#D4C7A6]/60 dark:border-white/10",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-full rounded-full bg-gradient-to-r from-[#14532D] via-[#1B7A43] to-[#22C55E] transition-all duration-500",
									style: { width: `${Math.max(vocabStats.masteredCount > 0 ? 4 : 0, masteredPctOfDeck)}%` }
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "pt-0.5",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										triggerSelectionHaptic();
										onOpenTop600();
									},
									className: "min-h-[42px] px-4 rounded-full bg-gradient-to-b from-[#FDE073] via-[#F5B935] to-[#E5A31E] text-[#112A1E] font-extrabold text-xs inline-flex items-center gap-1.5 shadow-[0_4px_14px_rgba(229,163,30,0.38)] active:scale-95 transition whitespace-nowrap",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: vocabStats.masteredCount > 0 ? ui.continueLearningBtn : ui.startLearningBtn }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-3.5 h-3.5 fill-[#112A1E] text-[#112A1E]" })]
								})
							})
						]
					})]
				})
			}),
			renderSection("Quran Learning", ui.sectionQuranLearning, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "w-6 h-6 rounded-lg bg-[#E4F2E8] dark:bg-emerald-900/50 border border-[#C6E2CF] dark:border-emerald-700/40 flex items-center justify-center shrink-0",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-3.5 h-3.5 text-[#14532D] dark:text-emerald-300" })
			}), quranLearningTiles, () => setSeeAllSheet("quran")),
			renderSection("Islamic Knowledge", ui.sectionIslamicKnowledge, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "w-6 h-6 rounded-lg bg-[#E4F2E8] dark:bg-emerald-900/50 border border-[#C6E2CF] dark:border-emerald-700/40 flex items-center justify-center shrink-0",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, { className: "w-3.5 h-3.5 text-[#14532D] dark:text-emerald-300" })
			}), islamicKnowledgeTiles, onOpenLessonsList),
			renderSection("Special Learning", ui.sectionSpecialLearning, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "w-6 h-6 rounded-lg bg-[#FEF3C7] dark:bg-amber-500/20 border border-[#F5D47A] dark:border-amber-400/30 flex items-center justify-center shrink-0",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "w-3.5 h-3.5 fill-[#F59E0B] text-[#14532D] dark:text-amber-300" })
			}), specialLearningTiles, () => setSeeAllSheet("special")),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				"aria-label": "Continue Your Learning Journey",
				className: "pt-0.5",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => {
						triggerSelectionHaptic();
						onContinueJourney();
					},
					className: "w-full rounded-[22px] bg-gradient-to-r from-[#072B1B] via-[#0F4529] to-[#082B1B] text-white border border-[#DFB958]/50 px-3.5 py-2.5 shadow-[0_8px_22px_rgba(7,35,21,0.24)] flex items-center justify-between gap-3 text-left active:scale-[0.98] transition relative overflow-hidden",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							"aria-hidden": "true",
							className: "absolute -left-6 top-1/2 -translate-y-1/2 w-28 h-28 rounded-full bg-[#F5B935]/15 blur-xl pointer-events-none"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative z-10 flex items-center gap-3 min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(JourneyLanternEmblem, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[15px] font-extrabold text-white tracking-tight leading-snug truncate",
									children: ui.journeyBannerTitle
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-emerald-100/85 mt-0.5 truncate",
									children: ui.journeyBannerSub
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "relative z-10 w-10 h-10 rounded-full bg-gradient-to-b from-[#FDE073] via-[#F5B935] to-[#E5A31E] text-[#112A1E] flex items-center justify-center shrink-0 shadow-[0_3px_10px_rgba(245,185,53,0.4)]",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-5 h-5" })
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BottomSheet, {
				open: seeAllSheet !== null,
				onClose: () => setSeeAllSheet(null),
				title: seeAllSheet === "quran" ? ui.allQuranToolsTitle : ui.allSpecialToolsTitle,
				subtitle: seeAllSheet === "quran" ? ui.allQuranToolsSub : ui.allSpecialToolsSub,
				children: seeAllSheet === "quran" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-2 pb-2",
					children: [...quranLearningTiles, {
						id: "hifz_studio",
						label: "Quran Journal & Bookmarks",
						detail: `${bookmarksCount} bookmarks · ${notesCount} reflections`,
						onClick: () => onSelectRoute("quran_journal")
					}].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => {
							triggerSelectionHaptic();
							setSeeAllSheet(null);
							item.onClick();
						},
						className: "w-full min-h-[60px] rounded-2xl bg-[var(--bg-surface)] border border-[#EAE0CA] dark:border-[var(--border-subtle)] px-3.5 py-2.5 flex items-center justify-between gap-3 text-left active:scale-[0.99] transition",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3 min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-10 h-10 rounded-xl bg-[#EDF5E4] dark:bg-emerald-900/45 flex items-center justify-center shrink-0",
								children: item.label.includes("Journal") ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookMarked, { className: "w-5 h-5 text-[#14532D] dark:text-emerald-300" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LearnTileEmblem, { id: item.id })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-extrabold text-[var(--text-primary)] truncate",
									children: item.label.includes("Journal") ? ui.sidebarQuranJournal : localizedTileLabelMap[item.id] || item.label
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-[var(--text-secondary)] truncate",
									children: item.detail
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "w-4 h-4 text-[#14532D] dark:text-emerald-300 shrink-0" })]
					}, item.label))
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2 pb-2",
					children: [specialLearningTiles.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => {
							triggerSelectionHaptic();
							setSeeAllSheet(null);
							item.onClick();
						},
						className: "w-full min-h-[60px] rounded-2xl bg-[var(--bg-surface)] border border-[#EAE0CA] dark:border-[var(--border-subtle)] px-3.5 py-2.5 flex items-center justify-between gap-3 text-left active:scale-[0.99] transition",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3 min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-10 h-10 rounded-xl bg-[#EDF5E4] dark:bg-emerald-900/45 flex items-center justify-center shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LearnTileEmblem, { id: item.id })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-extrabold text-[var(--text-primary)] truncate",
									children: item.id === "friday_hub" && language === "en" ? "Friday (Jummah) Hub" : localizedTileLabelMap[item.id] || item.label
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-[var(--text-secondary)] truncate",
									children: item.detail
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "w-4 h-4 text-[#14532D] dark:text-emerald-300 shrink-0" })]
					}, item.id)), [
						{
							label: "Car Drive Audio Mode",
							detail: "Hands-free Surah & Dhikr listening presets",
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-5 h-5 text-[#14532D] dark:text-emerald-300" }),
							onClick: () => onOpenSpecialModule("car_drive")
						},
						{
							label: "Islamic Reminder Cards",
							detail: "Shareable Ayah & Hadith reflection cards",
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "w-5 h-5 text-amber-600 dark:text-amber-300" }),
							onClick: () => onOpenSpecialModule("reminder_cards")
						},
						{
							label: "Duas & Adhkar",
							detail: "Morning, Evening & Prophetic supplications",
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "w-5 h-5 text-amber-700 dark:text-amber-300" }),
							onClick: () => onSelectRoute("duas")
						},
						{
							label: "Zakat, Sadaqah & Good Deeds",
							detail: "Nisab calculator, Sadaqah log & Islamic tasks",
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallet, { className: "w-5 h-5 text-[#14532D] dark:text-emerald-300" }),
							onClick: () => onSelectRoute("tasks_expenses")
						},
						{
							label: "My Learning Progress",
							detail: `${streakDays}-day streak · Mastery ring & weekly stats`,
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { className: "w-5 h-5 text-[#14532D] dark:text-emerald-300" }),
							onClick: () => onSelectRoute("progress")
						}
					].map((extra) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => {
							triggerSelectionHaptic();
							setSeeAllSheet(null);
							extra.onClick();
						},
						className: "w-full min-h-[60px] rounded-2xl bg-[var(--bg-surface)] border border-[#EAE0CA] dark:border-[var(--border-subtle)] px-3.5 py-2.5 flex items-center justify-between gap-3 text-left active:scale-[0.99] transition",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3 min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-10 h-10 rounded-xl bg-[#EDF5E4] dark:bg-emerald-900/45 flex items-center justify-center shrink-0",
								children: extra.icon
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-extrabold text-[var(--text-primary)] truncate",
									children: extra.label
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-[var(--text-secondary)] truncate",
									children: extra.detail
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "w-4 h-4 text-[#14532D] dark:text-emerald-300 shrink-0" })]
					}, extra.label))]
				})
			})
		]
	});
};
// src/components/adult/HifzStudioModal.tsx
var import_react_dom = require_react_dom();
var SHADOW_LEVELS = [
	{
		level: 0,
		label: "Full Text",
		hint: "Read clearly & loop Qari audio to absorb rhythm."
	},
	{
		level: 1,
		label: "1st Word",
		hint: "Only the opening word shows. Tap any Ayah to peek."
	},
	{
		level: 2,
		label: "50% Mask",
		hint: "Alternating words hidden to test active bridge recall."
	},
	{
		level: 3,
		label: "Blind Page",
		hint: "Full shadow recall. Tap any Ayah card to verify."
	}
];
var QUICK_HIFZ_SURAHS = [
	67,
	78,
	36,
	1,
	112,
	113,
	114,
	108,
	103
];
/**
* Dedicated Full-Screen Hifz Studio Window
* Features 4-Stage Progressive Shadow-Blur Mushaf Recall, Qari Loop (1x/2x/3x),
* tap-to-peek Ayah verification, and direct live Hifz plan & revision logging.
*/
var HifzStudioModal = ({ open, onClose, user, hifzPlans, revisionItems, onUpdateHifzProgress, onAddHifzPlan, onRecordRevisionAttempt, onOpenFullHifzRoute }) => {
	const defaultSurah = hifzPlans[0]?.surahNumber || 67;
	const [surahNumber, setSurahNumber] = (0, import_react.useState)(defaultSurah);
	const [surahPayload, setSurahPayload] = (0, import_react.useState)(null);
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [pickerOpen, setPickerOpen] = (0, import_react.useState)(false);
	const [surahQuery, setSurahQuery] = (0, import_react.useState)("");
	const [blurLevel, setBlurLevel] = (0, import_react.useState)(1);
	const [repeatLoop, setRepeatLoop] = (0, import_react.useState)(2);
	const [revealedAyahs, setRevealedAyahs] = (0, import_react.useState)([]);
	const [showTranslation, setShowTranslation] = (0, import_react.useState)(false);
	const [studioTab, setStudioTab] = (0, import_react.useState)("recall");
	const [statusFeedback, setStatusFeedback] = (0, import_react.useState)(null);
	const [scriptStyle] = useQuranScriptStyle();
	const audioState = useAudioManager();
	const surahMeta = (0, import_react.useMemo)(() => ALL_114_SURAHS.find((s) => s.number === surahNumber) || ALL_114_SURAHS[0], [surahNumber]);
	const activePlan = (0, import_react.useMemo)(() => hifzPlans.find((p) => p.surahNumber === surahNumber) || null, [hifzPlans, surahNumber]);
	const dueRevisions = (0, import_react.useMemo)(() => revisionItems.filter((r) => r.dueStatus !== "upcoming"), [revisionItems]);
	(0, import_react.useEffect)(() => {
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
		};
	}, [open, onClose]);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		let cancelled = false;
		setLoading(true);
		setRevealedAyahs([]);
		setStatusFeedback(null);
		getSurahPayload(surahNumber, user.language, user.reciterName || "Mishary Rashid Alafasy").then((payload) => {
			if (!cancelled) setSurahPayload(payload);
		}).finally(() => {
			if (!cancelled) setLoading(false);
		});
		return () => {
			cancelled = true;
		};
	}, [
		open,
		surahNumber,
		user.language,
		user.reciterName
	]);
	const filteredSurahs = (0, import_react.useMemo)(() => {
		const q = surahQuery.trim().toLowerCase();
		if (!q) return ALL_114_SURAHS;
		return ALL_114_SURAHS.filter((s) => s.nameTranslit.toLowerCase().includes(q) || s.nameEnglish.toLowerCase().includes(q) || s.nameArabic.includes(surahQuery.trim()) || String(s.number) === q);
	}, [surahQuery]);
	const displayedAyahs = (0, import_react.useMemo)(() => {
		if (!surahPayload) return [];
		const memorized = activePlan?.memorizedAyahs || 0;
		const startIdx = Math.max(0, Math.min(memorized, Math.max(0, surahPayload.ayahs.length - 8)));
		return surahPayload.ayahs.slice(startIdx, startIdx + 10);
	}, [surahPayload, activePlan?.memorizedAyahs]);
	if (!open) return null;
	const totalAyahs = surahPayload?.ayahs.length || surahMeta.ayahCount;
	const memorizedCount = Math.min(totalAyahs, activePlan?.memorizedAyahs || 0);
	const progressPct = totalAyahs > 0 ? Math.round(memorizedCount / totalAyahs * 100) : 0;
	const activeLevelInfo = SHADOW_LEVELS.find((l) => l.level === blurLevel) || SHADOW_LEVELS[0];
	const handleTogglePlayAyah = (ayahNum) => {
		triggerLightHaptic();
		if (audioState.status === "playing" && audioState.quranSequence.surahNumber === surahNumber && audioState.quranSequence.currentAyah === ayahNum) {
			audioManager.stopAll();
			return;
		}
		audioManager.playAyahRange({
			surahNumber,
			startAyah: ayahNum,
			endAyah: ayahNum,
			repeatOption: repeatLoop,
			reciterName: user.reciterName || "Mishary Rashid Alafasy",
			isOnline: navigator.onLine
		});
	};
	const handleToggleAyahReveal = (ayahNum) => {
		triggerSelectionHaptic();
		setRevealedAyahs((prev) => prev.includes(ayahNum) ? prev.filter((n) => n !== ayahNum) : [...prev, ayahNum]);
	};
	const handleLogSessionGrade = (quality) => {
		if (!activePlan) onAddHifzPlan(surahNumber, 5);
		if (quality === "Fluent") {
			const nextCount = Math.min(totalAyahs, memorizedCount + 3);
			onUpdateHifzProgress(surahNumber, nextCount);
			triggerSuccessHaptic();
			setStatusFeedback(`MashaAllah! Logged +3 fluent Ayahs (${nextCount}/${totalAyahs}) for ${surahMeta.nameTranslit}.`);
		} else if (quality === "Good") {
			const nextCount = Math.min(totalAyahs, memorizedCount + 1);
			onUpdateHifzProgress(surahNumber, nextCount);
			triggerLightHaptic();
			setStatusFeedback(`Logged +1 Ayah (${nextCount}/${totalAyahs}). Repeat once more at Level 3 to lock it.`);
		} else {
			triggerWarningHaptic();
			setBlurLevel((prev) => prev > 0 ? prev - 1 : 0);
			setStatusFeedback("Stepped down one blur level so you can reinforce this passage calmly.");
		}
	};
	const modalNode = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		role: "dialog",
		"aria-modal": "true",
		"aria-label": "Hifz Studio Shadow Recall Window",
		className: "fixed inset-0 z-[85] w-screen h-dvh max-h-dvh bg-[var(--bg-app)] text-[var(--text-primary)] flex flex-col overflow-hidden",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "shrink-0 relative overflow-hidden bg-gradient-to-b from-[#072B1B] via-[#0D3F26] to-[#0A321F] text-white rounded-b-[24px] px-4 pt-safe pb-3.5 border-b border-[#DFB958]/30 shadow-[0_8px_22px_rgba(7,32,20,0.22)]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlagshipHeaderBackdrop, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative z-10",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-2 pt-2 max-w-3xl mx-auto",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									audioManager.stopAll();
									onClose();
								},
								"aria-label": "Close Hifz Studio",
								className: "w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 border border-[#DFB958]/45 text-[#FDE68A] flex items-center justify-center active:scale-95 transition shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setPickerOpen((v) => !v),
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
								onClick: () => {
									audioManager.stopAll();
									onClose();
									onOpenFullHifzRoute();
								},
								className: "min-h-[40px] px-3 rounded-full bg-white/10 hover:bg-white/20 border border-[#DFB958]/45 text-[#FDE68A] text-xs font-semibold whitespace-nowrap active:scale-95 transition shrink-0",
								children: "All Plans"
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "max-w-3xl mx-auto mt-2.5 flex items-center justify-between gap-2",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex-1 grid grid-cols-2 gap-1 bg-[#051E13]/80 p-1 rounded-full border border-[#DFB958]/25",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									triggerSelectionHaptic();
									setStudioTab("recall");
								},
								className: `min-h-[36px] px-3 rounded-full text-xs font-extrabold transition whitespace-nowrap ${studioTab === "recall" ? "bg-gradient-to-b from-[#FDE073] via-[#F5B935] to-[#E5A31E] text-[#112A1E]" : "text-emerald-100/85 hover:text-white"}`,
								children: "Shadow Recall"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									triggerSelectionHaptic();
									setStudioTab("revisions");
								},
								className: `min-h-[36px] px-3 rounded-full text-xs font-extrabold transition whitespace-nowrap tabular-nums ${studioTab === "revisions" ? "bg-gradient-to-b from-[#FDE073] via-[#F5B935] to-[#E5A31E] text-[#112A1E]" : "text-emerald-100/85 hover:text-white"}`,
								children: [
									"Due Revisions (",
									dueRevisions.length,
									")"
								]
							})]
						})
					})]
				})]
			}),
			pickerOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "shrink-0 bg-[var(--bg-surface)] border-b border-[#EAE0CA] dark:border-[var(--border-subtle)] px-4 py-3 max-h-[45vh] overflow-y-auto space-y-2.5 shadow-sm",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-3xl mx-auto space-y-2.5",
					children: [
						hifzPlans.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-center gap-1.5 overflow-x-auto no-scrollbar",
							children: hifzPlans.map((plan) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									setSurahNumber(plan.surahNumber);
									setPickerOpen(false);
								},
								className: `min-h-[36px] px-3 rounded-full text-xs font-extrabold whitespace-nowrap transition ${surahNumber === plan.surahNumber ? "bg-[#14532D] text-white" : "bg-[#EDF5E4] dark:bg-emerald-900/40 text-[#14532D] dark:text-[#FDE68A]"}`,
								children: [
									plan.surahName,
									" (",
									plan.memorizedAyahs,
									"/",
									plan.totalAyahs,
									")"
								]
							}, plan.surahNumber))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-center gap-1.5 overflow-x-auto no-scrollbar",
							children: QUICK_HIFZ_SURAHS.map((num) => {
								const meta = ALL_114_SURAHS.find((s) => s.number === num);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										setSurahNumber(num);
										setPickerOpen(false);
									},
									className: `min-h-[34px] px-3 rounded-full text-xs font-bold whitespace-nowrap border transition ${surahNumber === num ? "bg-[#14532D] border-[#14532D] text-white" : "bg-[var(--bg-elevated)] border-[var(--border-subtle)] text-[var(--text-primary)]"}`,
									children: [
										meta.number,
										". ",
										meta.nameTranslit
									]
								}, num);
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							value: surahQuery,
							onChange: (e) => setSurahQuery(e.target.value),
							placeholder: "Search any of 114 Surahs for Hifz...",
							className: "w-full min-h-[42px] rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] px-3.5 text-xs font-medium text-[var(--text-primary)]"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-2 sm:grid-cols-3 gap-1.5 max-h-36 overflow-y-auto",
							children: filteredSurahs.slice(0, 24).map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									setSurahNumber(s.number);
									setPickerOpen(false);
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
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "max-w-3xl mx-auto space-y-4",
					children: studioTab === "recall" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-[22px] bg-[var(--bg-surface)] border border-[#EAE0CA] dark:border-[var(--border-subtle)] p-4 space-y-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs font-bold text-[var(--text-secondary)]",
											children: [
												activePlan ? "Active Hifz Plan" : "Previewing Surah",
												" · ",
												surahMeta.nameArabic
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-base font-extrabold text-[var(--text-primary)] tabular-nums mt-0.5",
											children: [
												memorizedCount,
												" / ",
												totalAyahs,
												" Ayahs memorized (",
												progressPct,
												"%)"
											]
										})]
									}), !activePlan && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											triggerLightHaptic();
											onAddHifzPlan(surahNumber, 5);
											setStatusFeedback(`Added ${surahMeta.nameTranslit} to your active Hifz plans.`);
										},
										className: "min-h-[40px] px-3.5 rounded-full bg-[#14532D] text-white text-xs font-extrabold inline-flex items-center gap-1 shrink-0 active:scale-95 transition",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Start Plan" })]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-2 rounded-full bg-[#E5DEC9] dark:bg-white/10 overflow-hidden",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "h-full rounded-full bg-gradient-to-r from-[#14532D] via-[#1B7A43] to-[#F5B935] transition-all duration-300",
										style: { width: `${Math.max(memorizedCount > 0 ? 4 : 0, progressPct)}%` }
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2 pt-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-4 gap-1.5",
										children: SHADOW_LEVELS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => {
												triggerSelectionHaptic();
												setBlurLevel(item.level);
												setRevealedAyahs([]);
											},
											className: `min-h-[38px] px-1.5 rounded-xl text-[11px] font-extrabold border transition whitespace-nowrap ${blurLevel === item.level ? "bg-[#14532D] border-[#14532D] text-white" : "bg-[var(--bg-elevated)] border-[var(--border-subtle)] text-[var(--text-primary)]"}`,
											children: item.label
										}, item.level))
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2 text-xs text-[var(--text-secondary)]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "truncate",
											children: activeLevelInfo.hint
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1.5 shrink-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => setRepeatLoop((r) => r === 1 ? 2 : r === 2 ? 5 : 1),
												className: "min-h-[32px] px-2.5 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[11px] font-extrabold text-[var(--text-primary)] tabular-nums",
												children: [
													"Loop ",
													repeatLoop,
													"×"
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setShowTranslation((v) => !v),
												className: "min-h-[32px] px-2.5 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[11px] font-extrabold text-[var(--text-primary)]",
												children: showTranslation ? "Hide Meaning" : "Meaning"
											})]
										})]
									})]
								})
							]
						}),
						statusFeedback && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl bg-[#EDF5E4] dark:bg-emerald-950/60 border border-[#B8D7B2] dark:border-emerald-800/60 px-3.5 py-2.5 text-xs font-bold text-[#14532D] dark:text-emerald-200 flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: statusFeedback }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setStatusFeedback(null),
								className: "text-xs underline shrink-0",
								children: "Dismiss"
							})]
						}),
						loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-[22px] bg-[var(--bg-surface)] border border-[#EAE0CA] p-6 text-center text-xs font-bold text-[var(--text-secondary)]",
							children: [
								"Loading ",
								surahMeta.nameTranslit,
								" for Hifz Studio..."
							]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-2.5",
							children: displayedAyahs.map((ayah) => {
								const isRevealed = blurLevel === 0 || revealedAyahs.includes(ayah.numberInSurah);
								const formatted = formatAyahTextForScript(ayah.arabicUthmani, scriptStyle);
								const words = tokenizeArabicAyahWords(formatted);
								const isPlayingThis = audioState.status === "playing" && audioState.quranSequence.surahNumber === surahNumber && audioState.quranSequence.currentAyah === ayah.numberInSurah;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-[22px] bg-[var(--bg-surface)] border border-[#EAE0CA] dark:border-[var(--border-subtle)] p-4 space-y-2.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-xs font-extrabold text-[#14532D] dark:text-[#FDE68A] tabular-nums",
												children: [
													"Ayah ",
													ayah.numberInSurah,
													ayah.numberInSurah <= memorizedCount ? " · Memorized" : " · Focus"
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-1.5",
												children: [blurLevel > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => handleToggleAyahReveal(ayah.numberInSurah),
													className: "min-h-[34px] px-2.5 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[11px] font-extrabold text-[var(--text-primary)] inline-flex items-center gap-1 active:scale-95 transition",
													children: [isRevealed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isRevealed ? "Re-Mask" : "Peek" })]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => handleTogglePlayAyah(ayah.numberInSurah),
													className: `min-h-[34px] px-3 rounded-full text-[11px] font-extrabold inline-flex items-center gap-1 active:scale-95 transition ${isPlayingThis ? "bg-[#F5B935] text-[#112A1E]" : "bg-[#14532D] text-white"}`,
													children: [isPlayingThis ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Square, { className: "w-3 h-3 fill-current" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-3 h-3 fill-current" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isPlayingThis ? "Stop" : `Play ${repeatLoop}×` })]
												})]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => blurLevel > 0 && handleToggleAyahReveal(ayah.numberInSurah),
											dir: "rtl",
											className: "w-full text-right flex flex-wrap gap-1.5 leading-loose pt-1",
											children: words.map((word, wIdx) => {
												const hidden = !isRevealed && (blurLevel === 3 || blurLevel === 1 && wIdx > 0 || blurLevel === 2 && wIdx % 2 === 1);
												return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: `font-arabic text-[24px] sm:text-[27px] px-1.5 rounded-lg transition ${hidden ? "bg-[#EFE8D6] dark:bg-white/10 text-transparent select-none blur-[5px]" : "text-[var(--text-primary)]"}`,
													children: word
												}, wIdx);
											})
										}),
										showTranslation && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-[var(--text-secondary)] border-t border-[var(--divider)] pt-2 leading-relaxed",
											children: ayah.translations.en
										})
									]
								}, ayah.numberInSurah);
							})
						})
					] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-[22px] bg-[var(--bg-surface)] border border-[#EAE0CA] dark:border-[var(--border-subtle)] p-4 flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-sm font-extrabold text-[var(--text-primary)]",
								children: "Spaced Revision Queue"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-[var(--text-secondary)] mt-0.5",
								children: "Grade each memorized passage honestly to keep retention strong."
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-5 h-5 text-[#14532D] dark:text-[#FDE68A] shrink-0" })]
						}), revisionItems.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "rounded-[22px] bg-[var(--bg-surface)] border border-[#EAE0CA] dark:border-[var(--border-subtle)] p-6 text-center text-xs text-[var(--text-secondary)]",
							children: "No revision items yet. Memorize your first Ayahs in Shadow Recall to build your queue."
						}) : revisionItems.map((rev) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-[22px] bg-[var(--bg-surface)] border border-[#EAE0CA] dark:border-[var(--border-subtle)] p-4 space-y-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-sm font-extrabold text-[var(--text-primary)]",
									children: [
										rev.surahName,
										" · Ayahs ",
										rev.ayahRange
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-[var(--text-secondary)] mt-0.5",
									children: [
										"Status: ",
										rev.dueStatus === "overdue" ? "Overdue" : rev.dueStatus === "due_today" ? "Due Today" : "Upcoming",
										" · Every ",
										rev.intervalDays,
										"d",
										rev.lastSelfReport ? ` · Last: ${rev.lastSelfReport}` : ""
									]
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										setSurahNumber(rev.surahNumber);
										setBlurLevel(2);
										setStudioTab("recall");
									},
									className: "min-h-[36px] px-3 rounded-full bg-[#EDF5E4] dark:bg-emerald-900/50 text-[#14532D] dark:text-[#FDE68A] text-xs font-extrabold shrink-0",
									children: "Test"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-3 gap-2",
								children: [
									"Fluent",
									"Good",
									"Needs Work"
								].map((q) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										if (q === "Fluent") triggerSuccessHaptic();
										else if (q === "Good") triggerLightHaptic();
										else triggerWarningHaptic();
										onRecordRevisionAttempt(rev.id, q);
										setStatusFeedback(`Saved "${q}" revision for ${rev.surahName}.`);
									},
									className: `min-h-[40px] rounded-xl text-xs font-extrabold border transition active:scale-95 ${q === "Fluent" ? "bg-[#14532D] border-[#14532D] text-white" : q === "Good" ? "bg-[#FAF3E1] dark:bg-amber-500/20 border-[#DFB958] text-[#112A1E] dark:text-[#FDE68A]" : "bg-rose-50 dark:bg-rose-950/40 border-rose-300 dark:border-rose-700/50 text-rose-800 dark:text-rose-200"}`,
									children: q
								}, q))
							})]
						}, rev.id))]
					})
				})
			}),
			studioTab === "recall" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
				className: "shrink-0 bg-[var(--bg-surface)] border-t border-[#EAE0CA] dark:border-[var(--border-subtle)] px-4 pt-3 pb-[calc(0.85rem+env(safe-area-inset-bottom))] shadow-[0_-6px_20px_rgba(10,38,23,0.08)]",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-3xl mx-auto grid grid-cols-3 gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => handleLogSessionGrade("Needs Work"),
							className: "min-h-[48px] rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-xs font-extrabold text-[var(--text-primary)] inline-flex items-center justify-center gap-1.5 active:scale-95 transition",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "w-3.5 h-3.5 text-amber-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Needs Work" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => handleLogSessionGrade("Good"),
							className: "min-h-[48px] rounded-2xl bg-gradient-to-b from-[#FDE073] via-[#F5B935] to-[#E5A31E] text-[#112A1E] text-xs font-extrabold inline-flex items-center justify-center gap-1.5 shadow-xs active:scale-95 transition",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Good (+1)" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => handleLogSessionGrade("Fluent"),
							className: "min-h-[48px] rounded-2xl bg-gradient-to-b from-[#14532D] to-[#09321F] text-white border border-[#DFB958]/60 text-xs font-extrabold inline-flex items-center justify-center gap-1.5 shadow-md active:scale-95 transition",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 text-[#FDE68A]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Fluent (+3)" })]
						})
					]
				})
			})
		]
	});
	return (0, import_react_dom.createPortal)(modalNode, document.body);
};
// src/components/adult/QuranVocabularyModal.tsx
/**
* Dedicated Full-Screen Quran Vocabulary Studio Window
* 3 Interactive Modes:
*  1. Flip Deck: Tap-to-flip active recall Arabic cards with root, occurrences & Quranic Ayah example
*  2. Meaning Sprint: Interactive 4-choice quiz with streak counter & instant mastery option
*  3. Word Explorer: Instant search & mastery filter across all unlocked Top 600 words
*/
var QuranVocabularyModal = ({ open, onClose, words, masteredVocabIds, onToggleMastered, freeVocabLimit, adultPlusUnlocked, onOpenPaywall }) => {
	const [mode, setMode] = (0, import_react.useState)("flashcards");
	const [cardIdx, setCardIdx] = (0, import_react.useState)(0);
	const [flipped, setFlipped] = (0, import_react.useState)(false);
	const [sprintIdx, setSprintIdx] = (0, import_react.useState)(0);
	const [sprintPickedId, setSprintPickedId] = (0, import_react.useState)(null);
	const [sprintStreak, setSprintStreak] = (0, import_react.useState)(0);
	const [sprintCorrectCount, setSprintCorrectCount] = (0, import_react.useState)(0);
	const [searchQuery, setSearchQuery] = (0, import_react.useState)("");
	const [explorerFilter, setExplorerFilter] = (0, import_react.useState)("all");
	const unlockedWords = (0, import_react.useMemo)(() => adultPlusUnlocked ? words : words.slice(0, freeVocabLimit), [
		words,
		adultPlusUnlocked,
		freeVocabLimit
	]);
	const stats = (0, import_react.useMemo)(() => computeVocabCoverageStats(words, masteredVocabIds), [words, masteredVocabIds]);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		const firstUnmastered = unlockedWords.findIndex((w) => !masteredVocabIds.includes(w.id));
		setCardIdx(firstUnmastered >= 0 ? firstUnmastered : 0);
		setFlipped(false);
		setSprintPickedId(null);
	}, [open]);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		const prevOverflow = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		const onKey = (e) => {
			if (e.key === "Escape") onClose();
		};
		window.addEventListener("keydown", onKey);
		return () => {
			document.body.style.overflow = prevOverflow;
			window.removeEventListener("keydown", onKey);
		};
	}, [open, onClose]);
	const currentCard = unlockedWords[cardIdx] || unlockedWords[0] || null;
	const currentSprintWord = unlockedWords[sprintIdx % Math.max(1, unlockedWords.length)] || null;
	const sprintOptions = (0, import_react.useMemo)(() => {
		if (!currentSprintWord || unlockedWords.length === 0) return [];
		const distractors = [];
		const seenMeanings = /* @__PURE__ */ new Set([currentSprintWord.meaning.toLowerCase()]);
		for (let step = 1; step < unlockedWords.length && distractors.length < 3; step++) {
			const candidate = unlockedWords[(sprintIdx + step * 7 + 3) % unlockedWords.length];
			if (candidate && !seenMeanings.has(candidate.meaning.toLowerCase())) {
				seenMeanings.add(candidate.meaning.toLowerCase());
				distractors.push(candidate);
			}
		}
		return [currentSprintWord, ...distractors].sort((a, b) => {
			return (a.id.charCodeAt(a.id.length - 1) * 29 + sprintIdx * 13) % 89 - (b.id.charCodeAt(b.id.length - 1) * 29 + sprintIdx * 13) % 89;
		});
	}, [
		currentSprintWord,
		unlockedWords,
		sprintIdx
	]);
	const filteredExplorerWords = (0, import_react.useMemo)(() => {
		const q = searchQuery.trim().toLowerCase();
		return unlockedWords.filter((w) => {
			const isMastered = masteredVocabIds.includes(w.id);
			if (explorerFilter === "to_learn" && isMastered) return false;
			if (explorerFilter === "mastered" && !isMastered) return false;
			if (!q) return true;
			return w.meaning.toLowerCase().includes(q) || w.transliteration.toLowerCase().includes(q) || w.arabic.includes(searchQuery.trim()) || w.romanUrduMeaning && w.romanUrduMeaning.toLowerCase().includes(q);
		});
	}, [
		unlockedWords,
		masteredVocabIds,
		explorerFilter,
		searchQuery
	]);
	if (!open) return null;
	const goNextCard = () => {
		triggerSelectionHaptic();
		setFlipped(false);
		setCardIdx((idx) => (idx + 1) % Math.max(1, unlockedWords.length));
	};
	const goPrevCard = () => {
		triggerSelectionHaptic();
		setFlipped(false);
		setCardIdx((idx) => (idx - 1 + unlockedWords.length) % Math.max(1, unlockedWords.length));
	};
	const handleMasterCurrentCard = () => {
		if (!currentCard) return;
		const already = masteredVocabIds.includes(currentCard.id);
		if (!already) triggerSuccessHaptic();
		else triggerLightHaptic();
		onToggleMastered(currentCard.id);
		if (!already) {
			setFlipped(false);
			setCardIdx((idx) => (idx + 1) % Math.max(1, unlockedWords.length));
		}
	};
	const handleSprintPick = (picked) => {
		if (!currentSprintWord || sprintPickedId !== null) return;
		setSprintPickedId(picked.id);
		if (picked.id === currentSprintWord.id) {
			triggerLightHaptic();
			setSprintStreak((s) => s + 1);
			setSprintCorrectCount((c) => c + 1);
		} else {
			triggerWarningHaptic();
			setSprintStreak(0);
		}
	};
	const modalNode = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		role: "dialog",
		"aria-modal": "true",
		"aria-label": "Quran Vocabulary Studio Window",
		className: "fixed inset-0 z-[85] w-screen h-dvh max-h-dvh bg-[var(--bg-app)] text-[var(--text-primary)] flex flex-col overflow-hidden",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "shrink-0 relative overflow-hidden bg-gradient-to-b from-[#072B1B] via-[#0D3F26] to-[#0A321F] text-white rounded-b-[24px] px-4 pt-safe pb-3.5 border-b border-[#DFB958]/30 shadow-[0_8px_22px_rgba(7,32,20,0.22)]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlagshipHeaderBackdrop, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative z-10",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-2 pt-2 max-w-3xl mx-auto",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: onClose,
							"aria-label": "Close Quran Vocabulary",
							className: "w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 border border-[#DFB958]/45 text-[#FDE68A] flex items-center justify-center active:scale-95 transition shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-center min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "text-[17px] font-extrabold tracking-tight text-white truncate",
								children: "Quran Vocabulary Studio"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs font-medium text-[#FDE68A]/90 tabular-nums",
								children: [
									stats.masteredCount,
									"/",
									stats.totalWords,
									" mastered · ",
									stats.coveragePct.toFixed(1),
									"% Quran coverage"
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "w-11 h-11 rounded-full bg-white/10 border border-[#DFB958]/40 text-[#FDE68A] flex items-center justify-center text-xs font-bold tabular-nums shrink-0",
							children: [Math.round(stats.masteredCount / Math.max(1, stats.totalWords) * 100), "%"]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "max-w-3xl mx-auto mt-2.5 grid grid-cols-3 gap-1 bg-black/25 p-1 rounded-full border border-[#DFB958]/25",
					children: [
						{
							id: "flashcards",
							label: "Flip Deck"
						},
						{
							id: "sprint",
							label: "Meaning Sprint"
						},
						{
							id: "explorer",
							label: "Word List"
						}
					].map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => {
							triggerSelectionHaptic();
							setMode(tab.id);
						},
						className: `min-h-[36px] px-2 rounded-full text-xs font-semibold transition whitespace-nowrap ${mode === tab.id ? "bg-gradient-to-b from-[#FDE073] via-[#F5B935] to-[#E5A31E] text-[#112A1E] font-bold" : "text-emerald-100/85 hover:text-white"}`,
						children: tab.label
					}, tab.id))
				})]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
			className: "flex-1 overflow-y-auto px-4 py-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "max-w-3xl mx-auto space-y-4",
				children: mode === "flashcards" && currentCard ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between text-xs font-bold text-[var(--text-secondary)] tabular-nums",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								"Card ",
								cardIdx + 1,
								" of ",
								unlockedWords.length
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								currentCard.category || "Quranic Core",
								" · Appears ",
								currentCard.occurrencesInQuran,
								"× in Quran"
							] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								triggerSelectionHaptic();
								setFlipped((f) => !f);
							},
							"aria-label": flipped ? "Show Arabic front" : "Flip card to reveal meaning",
							className: "w-full min-h-[320px] rounded-[28px] bg-gradient-to-b from-[var(--bg-surface)] to-[#FAF5E8] dark:from-[#0E2F1F] dark:to-[#092116] border border-[#DFB958]/75 shadow-[0_12px_30px_rgba(14,48,30,0.12)] p-6 flex flex-col items-center justify-between text-center active:scale-[0.99] transition",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "w-full flex items-center justify-between text-xs font-bold text-[var(--text-muted)]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: masteredVocabIds.includes(currentCard.id) ? "Mastered ✓" : "Learning" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-1 text-[#14532D] dark:text-[#FDE68A]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCw, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: flipped ? "Tap for Arabic" : "Tap to Flip" })]
									})]
								}),
								!flipped ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "py-8 space-y-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											dir: "rtl",
											className: "font-arabic text-[56px] sm:text-[64px] leading-snug text-[#14532D] dark:text-[#FEF3C7]",
											children: currentCard.arabic
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-base font-extrabold text-[var(--text-primary)]",
											children: currentCard.transliteration
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs font-semibold text-[var(--text-secondary)]",
											children: [
												"Root: ",
												currentCard.rootLetters,
												" · ",
												currentCard.grammarType || "Word"
											]
										})
									]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "py-4 space-y-3.5 w-full",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											dir: "rtl",
											className: "font-arabic text-[34px] text-[#14532D] dark:text-[#FDE68A]",
											children: currentCard.arabic
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-2xl font-extrabold text-[var(--text-primary)]",
											children: currentCard.meaning
										}), currentCard.romanUrduMeaning && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs font-bold text-[#14532D] dark:text-emerald-300 mt-1",
											children: ["Urdu: ", currentCard.romanUrduMeaning]
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded-2xl bg-[var(--bg-surface)]/90 dark:bg-black/25 border border-[#EAE0CA] dark:border-white/10 p-3.5 text-center space-y-1",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													dir: "rtl",
													className: "font-arabic text-xl text-[var(--text-primary)] leading-loose",
													children: currentCard.exampleAyah
												}),
												currentCard.exampleTranslationEn && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs text-[var(--text-secondary)]",
													children: currentCard.exampleTranslationEn
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[11px] font-extrabold text-[#14532D] dark:text-[#FDE68A]",
													children: currentCard.exampleRef
												})
											]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-[var(--text-muted)]",
									children: flipped ? "Mark mastered once you recall it effortlessly" : "Say the meaning aloud before flipping"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: goPrevCard,
									className: "min-h-[48px] px-4 rounded-2xl bg-[var(--bg-surface)] border border-[#EAE0CA] dark:border-[var(--border-subtle)] text-xs font-extrabold text-[var(--text-primary)] inline-flex items-center gap-1 active:scale-95 transition",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Prev" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: handleMasterCurrentCard,
									className: "flex-1 min-h-[48px] px-4 rounded-2xl bg-gradient-to-b from-[#14532D] to-[#09321F] text-white border border-[#DFB958]/60 text-xs font-extrabold inline-flex items-center justify-center gap-1.5 shadow-md active:scale-95 transition",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 text-[#FDE68A]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: masteredVocabIds.includes(currentCard.id) ? "Mastered (Tap to Undo)" : "Mark Mastered & Next" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: goNextCard,
									className: "min-h-[48px] px-4 rounded-2xl bg-[var(--bg-surface)] border border-[#EAE0CA] dark:border-[var(--border-subtle)] text-xs font-extrabold text-[var(--text-primary)] inline-flex items-center gap-1 active:scale-95 transition",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Next" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4" })]
								})
							]
						})
					]
				}) : mode === "sprint" && currentSprintWord ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between text-xs font-extrabold tabular-nums",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-[#14532D] dark:text-[#FDE68A]",
								children: [
									"Streak: ",
									sprintStreak,
									" · Correct: ",
									sprintCorrectCount
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-[var(--text-secondary)]",
								children: [
									"Word ",
									sprintIdx % unlockedWords.length + 1,
									"/",
									unlockedWords.length
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-[26px] bg-[var(--bg-surface)] border border-[#DFB958]/70 p-6 text-center space-y-2 shadow-xs",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-bold text-[var(--text-secondary)]",
									children: "Choose the exact meaning of this Quranic word"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									dir: "rtl",
									className: "font-arabic text-[54px] text-[#14532D] dark:text-[#FEF3C7] leading-snug py-1",
									children: currentSprintWord.arabic
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-sm font-extrabold text-[var(--text-primary)]",
									children: [
										currentSprintWord.transliteration,
										" · ",
										currentSprintWord.occurrencesInQuran,
										"× in Quran"
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5",
							children: sprintOptions.map((opt) => {
								const isCorrect = opt.id === currentSprintWord.id;
								const isPicked = sprintPickedId === opt.id;
								const answered = sprintPickedId !== null;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									disabled: answered,
									onClick: () => handleSprintPick(opt),
									className: `min-h-[56px] px-4 py-3 rounded-2xl border text-left font-extrabold text-sm flex items-center justify-between gap-2 transition active:scale-[0.98] ${answered ? isCorrect ? "bg-[#DCFCE7] dark:bg-emerald-900/60 border-[#22C55E] text-emerald-950 dark:text-emerald-100" : isPicked ? "bg-rose-50 dark:bg-rose-950/50 border-rose-400 text-rose-900 dark:text-rose-200" : "bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-muted)]" : "bg-[var(--bg-surface)] border-[#EAE0CA] dark:border-[var(--border-subtle)] hover:border-[#DFB958] text-[var(--text-primary)]"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: opt.meaning }), answered && isCorrect && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4 text-[#16A34A] dark:text-emerald-300 shrink-0" })]
								}, opt.id);
							})
						}),
						sprintPickedId !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl bg-[var(--bg-surface)] border border-[#EAE0CA] dark:border-[var(--border-subtle)] p-4 space-y-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-xs text-[var(--text-secondary)] space-y-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-extrabold text-[var(--text-primary)]",
										children: sprintPickedId === currentSprintWord.id ? "Correct! MashaAllah." : `Correct meaning: "${currentSprintWord.meaning}"`
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										dir: "rtl",
										className: "font-arabic text-lg text-[#14532D] dark:text-[#FDE68A]",
										children: currentSprintWord.exampleAyah
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px]",
										children: currentSprintWord.exampleRef
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [!masteredVocabIds.includes(currentSprintWord.id) && sprintPickedId === currentSprintWord.id && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										triggerSuccessHaptic();
										onToggleMastered(currentSprintWord.id);
									},
									className: "min-h-[46px] px-3.5 rounded-full bg-[#EDF5E4] dark:bg-emerald-900/50 text-[#14532D] dark:text-[#FDE68A] text-xs font-extrabold inline-flex items-center gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Save Mastered" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										triggerSelectionHaptic();
										setSprintPickedId(null);
										setSprintIdx((i) => i + 1);
									},
									className: "flex-1 min-h-[46px] rounded-full bg-gradient-to-b from-[#FDE073] via-[#F5B935] to-[#E5A31E] text-[#112A1E] text-xs font-extrabold shadow-xs active:scale-95 transition",
									children: "Next Word →"
								})]
							})]
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: searchQuery,
								onChange: (e) => setSearchQuery(e.target.value),
								placeholder: "Search Arabic, transliteration, or English meaning...",
								className: "w-full min-h-[44px] rounded-full bg-[var(--bg-surface)] border border-[#EAE0CA] dark:border-[var(--border-subtle)] pl-10 pr-4 text-xs font-medium text-[var(--text-primary)]"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-3 gap-1.5",
							children: [
								{
									id: "all",
									label: `All (${unlockedWords.length})`
								},
								{
									id: "to_learn",
									label: `To Learn (${unlockedWords.filter((w) => !masteredVocabIds.includes(w.id)).length})`
								},
								{
									id: "mastered",
									label: `Mastered (${unlockedWords.filter((w) => masteredVocabIds.includes(w.id)).length})`
								}
							].map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setExplorerFilter(f.id),
								className: `min-h-[38px] px-2 rounded-xl text-xs font-extrabold border transition tabular-nums ${explorerFilter === f.id ? "bg-[#14532D] border-[#14532D] text-white" : "bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-primary)]"}`,
								children: f.label
							}, f.id))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-2",
							children: filteredExplorerWords.slice(0, 80).map((word) => {
								const isMastered = masteredVocabIds.includes(word.id);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-2xl bg-[var(--bg-surface)] border border-[#EAE0CA] dark:border-[var(--border-subtle)] px-3.5 py-3 flex items-center justify-between gap-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0 flex-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-sm font-extrabold text-[var(--text-primary)] truncate",
													children: word.meaning
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-[11px] font-bold text-[var(--text-muted)] shrink-0 tabular-nums",
													children: [
														"· ",
														word.occurrencesInQuran,
														"×"
													]
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-xs text-[var(--text-secondary)] truncate mt-0.5",
												children: [
													word.transliteration,
													" · Root ",
													word.rootLetters
												]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											dir: "rtl",
											className: "font-arabic text-2xl text-[#14532D] dark:text-[#FDE68A] shrink-0",
											children: word.arabic
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => {
												if (!isMastered) triggerSuccessHaptic();
												else triggerSelectionHaptic();
												onToggleMastered(word.id);
											},
											"aria-label": isMastered ? `Unmark ${word.transliteration}` : `Master ${word.transliteration}`,
											className: `w-10 h-10 rounded-full border flex items-center justify-center shrink-0 active:scale-95 transition ${isMastered ? "bg-[#14532D] border-[#14532D] text-[#FDE68A]" : "bg-[var(--bg-elevated)] border-[var(--border-subtle)] text-[var(--text-muted)]"}`,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4" })
										})
									]
								}, word.id);
							})
						}),
						!adultPlusUnlocked && words.length > freeVocabLimit && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: onOpenPaywall,
							className: "w-full min-h-[52px] rounded-2xl bg-gradient-to-r from-[#072B1B] to-[#0F4529] text-white border border-[#DFB958]/60 px-4 py-3 flex items-center justify-between gap-3 text-left",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2.5 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-4 h-4 text-[#FDE68A] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-xs font-extrabold truncate",
									children: [
										"Unlock ",
										words.length - freeVocabLimit,
										" more high-frequency Quran words"
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4 text-[#FDE68A] shrink-0" })]
						})
					]
				})
			})
		})]
	});
	return (0, import_react_dom.createPortal)(modalNode, document.body);
};
// src/components/adult/SurahMemorizationModal.tsx
var POPULAR_MEMORIZATION_SURAHS = [
	1,
	112,
	113,
	114,
	108,
	103,
	110,
	67,
	36
];
/**
* Dedicated 3-Step Scientific Surah Memorization Trainer Window
* Step 1: Listen & Repeat (3x) with real Qari audio
* Step 2: Fill-in-the-Blank Arabic Recall (blocks until exact missing words are placed)
* Step 3: Chain & Lock with previous Ayah to cement verse transitions
*/
var SurahMemorizationModal = ({ open, onClose, user, onOpenFullHifzStudio }) => {
	const [surahNumber, setSurahNumber] = (0, import_react.useState)(112);
	const [surahPayload, setSurahPayload] = (0, import_react.useState)(null);
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [pickerOpen, setPickerOpen] = (0, import_react.useState)(false);
	const [ayahIndex, setAyahIndex] = (0, import_react.useState)(0);
	const [stage, setStage] = (0, import_react.useState)("listen_repeat");
	const [repeatCount, setRepeatCount] = (0, import_react.useState)(0);
	const [placedBlankIndices, setPlacedBlankIndices] = (0, import_react.useState)([]);
	const [wrongBlankFlash, setWrongBlankFlash] = (0, import_react.useState)(null);
	const [lockedAyahNumbers, setLockedAyahNumbers] = (0, import_react.useState)([]);
	const [scriptStyle] = useQuranScriptStyle();
	const audioState = useAudioManager();
	const surahMeta = (0, import_react.useMemo)(() => ALL_114_SURAHS.find((s) => s.number === surahNumber) || ALL_114_SURAHS[0], [surahNumber]);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		const prevOverflow = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		const onKey = (e) => {
			if (e.key === "Escape") onClose();
		};
		window.addEventListener("keydown", onKey);
		return () => {
			document.body.style.overflow = prevOverflow;
			window.removeEventListener("keydown", onKey);
		};
	}, [open, onClose]);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		let cancelled = false;
		setLoading(true);
		setAyahIndex(0);
		setStage("listen_repeat");
		setRepeatCount(0);
		setPlacedBlankIndices([]);
		setWrongBlankFlash(null);
		setLockedAyahNumbers([]);
		getSurahPayload(surahNumber, user.language, user.reciterName || "Mishary Rashid Alafasy").then((payload) => {
			if (!cancelled) setSurahPayload(payload);
		}).finally(() => {
			if (!cancelled) setLoading(false);
		});
		return () => {
			cancelled = true;
		};
	}, [
		open,
		surahNumber,
		user.language,
		user.reciterName
	]);
	const currentAyah = surahPayload?.ayahs[ayahIndex] || null;
	const previousAyah = ayahIndex > 0 && surahPayload ? surahPayload.ayahs[ayahIndex - 1] : null;
	const currentWords = (0, import_react.useMemo)(() => {
		if (!currentAyah) return [];
		const formatted = formatAyahTextForScript(currentAyah.arabicUthmani, scriptStyle);
		return tokenizeArabicAyahWords(formatted);
	}, [currentAyah, scriptStyle]);
	const blankTargetIndices = (0, import_react.useMemo)(() => {
		if (currentWords.length <= 2) return currentWords.length > 0 ? [currentWords.length - 1] : [];
		if (currentWords.length <= 5) return [1, currentWords.length - 1];
		return [
			1,
			Math.floor(currentWords.length / 2),
			currentWords.length - 1
		];
	}, [currentWords]);
	const nextNeededBlankIdx = blankTargetIndices[placedBlankIndices.length] ?? null;
	const blankChoices = (0, import_react.useMemo)(() => {
		const neededWords = blankTargetIndices.map((idx) => ({
			wordIdx: idx,
			text: currentWords[idx]
		})).filter((x) => Boolean(x.text));
		const seen = new Set(neededWords.map((w) => normalizeArabicForRecitation(w.text)));
		const extras = [];
		for (let i = 0; i < currentWords.length && extras.length < 2; i++) {
			const norm = normalizeArabicForRecitation(currentWords[i]);
			if (!seen.has(norm)) {
				seen.add(norm);
				extras.push({
					wordIdx: -1 - i,
					text: currentWords[i]
				});
			}
		}
		return [...neededWords, ...extras].sort((a, b) => {
			return (a.text.charCodeAt(0) * 19 + ayahIndex * 7) % 53 - (b.text.charCodeAt(0) * 19 + ayahIndex * 7) % 53;
		});
	}, [
		blankTargetIndices,
		currentWords,
		ayahIndex
	]);
	const isPlayingCurrentAyah = audioState.status === "playing" && audioState.quranSequence.surahNumber === surahNumber && audioState.quranSequence.currentAyah === currentAyah?.numberInSurah;
	const togglePlayCurrentAyah = () => {
		if (!currentAyah) return;
		triggerLightHaptic();
		if (isPlayingCurrentAyah) {
			audioManager.stopAll();
			return;
		}
		audioManager.playAyahRange({
			surahNumber,
			startAyah: currentAyah.numberInSurah,
			endAyah: currentAyah.numberInSurah,
			repeatOption: 2,
			reciterName: user.reciterName || "Mishary Rashid Alafasy",
			isOnline: navigator.onLine
		});
	};
	const handlePickBlankWord = (wordText) => {
		if (nextNeededBlankIdx === null) return;
		const expectedText = currentWords[nextNeededBlankIdx];
		if (normalizeArabicForRecitation(wordText) === normalizeArabicForRecitation(expectedText)) {
			triggerLightHaptic();
			const updated = [...placedBlankIndices, nextNeededBlankIdx];
			setPlacedBlankIndices(updated);
			setWrongBlankFlash(null);
			if (updated.length >= blankTargetIndices.length) setStage("chain_lock");
		} else {
			triggerWarningHaptic();
			setWrongBlankFlash(`"${wordText}" is not the next missing word — try again.`);
		}
	};
	const handleLockAndAdvance = () => {
		if (!currentAyah || !surahPayload) return;
		triggerSuccessHaptic();
		audioManager.stopAll();
		setLockedAyahNumbers((prev) => prev.includes(currentAyah.numberInSurah) ? prev : [...prev, currentAyah.numberInSurah]);
		if (ayahIndex + 1 < surahPayload.ayahs.length) {
			setAyahIndex((idx) => idx + 1);
			setStage("listen_repeat");
			setRepeatCount(0);
			setPlacedBlankIndices([]);
			setWrongBlankFlash(null);
		}
	};
	if (!open) return null;
	const totalAyahs = surahPayload?.ayahs.length || surahMeta.ayahCount;
	const surahDone = lockedAyahNumbers.length >= totalAyahs && totalAyahs > 0;
	const modalNode = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		role: "dialog",
		"aria-modal": "true",
		"aria-label": "Surah Memorization Challenge",
		className: "fixed inset-0 z-[85] w-screen h-dvh max-h-dvh bg-[var(--bg-app)] text-[var(--text-primary)] flex flex-col overflow-hidden",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "shrink-0 relative overflow-hidden bg-gradient-to-b from-[#072B1B] via-[#0D3F26] to-[#0A321F] text-white rounded-b-[24px] px-4 pt-safe pb-3.5 border-b border-[#DFB958]/30 shadow-[0_8px_22px_rgba(7,32,20,0.22)]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlagshipHeaderBackdrop, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative z-10",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-2 pt-2 max-w-3xl mx-auto",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									audioManager.stopAll();
									onClose();
								},
								"aria-label": "Close Surah Memorization",
								className: "w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 border border-[#DFB958]/45 text-[#FDE68A] flex items-center justify-center active:scale-95 transition shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setPickerOpen((v) => !v),
								className: "min-h-[42px] px-4 py-1.5 rounded-full bg-black/25 border border-[#DFB958]/45 flex items-center gap-2 active:scale-95 transition min-w-0",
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
								onClick: () => {
									audioManager.stopAll();
									onClose();
									onOpenFullHifzStudio();
								},
								className: "min-h-[40px] px-3 rounded-full bg-white/10 hover:bg-white/20 border border-[#DFB958]/45 text-[#FDE68A] text-xs font-semibold whitespace-nowrap active:scale-95 transition shrink-0",
								children: "Hifz Plans"
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "max-w-3xl mx-auto mt-3 grid grid-cols-3 gap-1.5 bg-black/25 p-1 rounded-full border border-[#DFB958]/25",
						children: [
							{
								id: "listen_repeat",
								label: "1. Repeat 3×"
							},
							{
								id: "fill_blanks",
								label: "2. Fill Blanks"
							},
							{
								id: "chain_lock",
								label: "3. Chain & Lock"
							}
						].map((step) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setStage(step.id),
							className: `min-h-[34px] px-2 rounded-full text-xs font-semibold transition whitespace-nowrap ${stage === step.id ? "bg-gradient-to-b from-[#FDE073] via-[#F5B935] to-[#E5A31E] text-[#112A1E] font-bold" : "text-emerald-100/85 hover:text-white"}`,
							children: step.label
						}, step.id))
					})]
				})]
			}),
			pickerOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "shrink-0 bg-[var(--bg-surface)] border-b border-[#EAE0CA] dark:border-[var(--border-subtle)] px-4 py-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "max-w-3xl mx-auto flex items-center gap-1.5 overflow-x-auto no-scrollbar",
					children: POPULAR_MEMORIZATION_SURAHS.map((num) => {
						const meta = ALL_114_SURAHS.find((s) => s.number === num);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								setSurahNumber(num);
								setPickerOpen(false);
							},
							className: `min-h-[36px] px-3 rounded-full text-xs font-extrabold whitespace-nowrap transition ${surahNumber === num ? "bg-[#14532D] text-white" : "bg-[var(--bg-elevated)] text-[var(--text-primary)] border border-[var(--border-subtle)]"}`,
							children: [
								meta.number,
								". ",
								meta.nameTranslit
							]
						}, num);
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				className: "flex-1 overflow-y-auto px-4 py-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-3xl mx-auto space-y-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between text-xs font-extrabold",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-[#14532D] dark:text-[#FDE68A] tabular-nums",
							children: [
								"Ayah ",
								ayahIndex + 1,
								" of ",
								totalAyahs
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-[var(--text-secondary)] tabular-nums",
							children: [
								lockedAyahNumbers.length,
								"/",
								totalAyahs,
								" locked in memory"
							]
						})]
					}), loading || !currentAyah ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-[24px] bg-[var(--bg-surface)] border border-[#EAE0CA] p-6 text-center text-xs font-bold text-[var(--text-secondary)]",
						children: [
							"Loading Surah ",
							surahMeta.nameTranslit,
							"..."
						]
					}) : surahDone ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-[24px] bg-gradient-to-br from-[#072B1B] via-[#0F4529] to-[#082B1B] text-white border border-[#DFB958]/60 p-6 text-center space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { className: "w-12 h-12 text-[#F5B935] mx-auto" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "text-xl font-extrabold",
								children: [
									"Surah ",
									surahMeta.nameTranslit,
									" Memorized!"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-emerald-100/90",
								children: [
									"All ",
									totalAyahs,
									" Ayahs completed through Repeat, Fill-Blanks, and Chaining."
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									setAyahIndex(0);
									setStage("listen_repeat");
									setRepeatCount(0);
									setLockedAyahNumbers([]);
									setPlacedBlankIndices([]);
								},
								className: "min-h-[44px] px-5 rounded-full bg-gradient-to-b from-[#FDE073] to-[#E5A31E] text-[#112A1E] text-xs font-extrabold inline-flex items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Practice Again" })]
							})
						]
					}) : stage === "listen_repeat" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-[24px] bg-[var(--bg-surface)] border border-[#DFB958]/65 p-5 shadow-xs space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "px-2.5 py-1 rounded-full bg-[#EDF5E4] dark:bg-emerald-900/50 text-[#14532D] dark:text-[#FDE68A] text-xs font-extrabold",
									children: "Step 1 · Listen & Repeat 3×"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: togglePlayCurrentAyah,
									className: "min-h-[38px] px-3.5 rounded-full bg-[#14532D] text-white text-xs font-extrabold inline-flex items-center gap-1.5 active:scale-95 transition",
									children: [isPlayingCurrentAyah ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Square, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-3.5 h-3.5 fill-current" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isPlayingCurrentAyah ? "Stop Qari" : "Play 3× Loop" })]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								dir: "rtl",
								className: "font-arabic text-[30px] sm:text-[36px] leading-[2.1] text-center text-[var(--text-primary)] py-2",
								children: formatAyahTextForScript(currentAyah.arabicUthmani, scriptStyle)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-[var(--text-secondary)] text-center leading-relaxed border-t border-[var(--divider)] pt-3",
								children: currentAyah.translations.en
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2 pt-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs font-extrabold text-center text-[var(--text-primary)]",
									children: [
										"Tap after each clear recitation (",
										repeatCount,
										"/3)"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-3 gap-2",
									children: [
										1,
										2,
										3
									].map((n) => {
										const done = repeatCount >= n;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => {
												triggerLightHaptic();
												setRepeatCount(n);
											},
											className: `min-h-[46px] rounded-2xl border text-xs font-extrabold flex items-center justify-center gap-1.5 transition active:scale-95 ${done ? "bg-[#14532D] border-[#14532D] text-white" : "bg-[var(--bg-elevated)] border-[#EAE0CA] dark:border-[var(--border-subtle)] text-[var(--text-primary)]"}`,
											children: [done && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 text-[#FDE68A]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
												"Recited ",
												n,
												"×"
											] })]
										}, n);
									})
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									triggerSelectionHaptic();
									setPlacedBlankIndices([]);
									setWrongBlankFlash(null);
									setStage("fill_blanks");
								},
								className: "w-full min-h-[48px] rounded-full bg-gradient-to-b from-[#FDE073] via-[#F5B935] to-[#E5A31E] text-[#112A1E] font-extrabold text-xs inline-flex items-center justify-center gap-1.5 shadow-sm active:scale-95 transition",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Test Memory (Fill Blanks)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4" })]
							})
						]
					}) : stage === "fill_blanks" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-[24px] bg-[var(--bg-surface)] border border-[#DFB958]/65 p-5 shadow-xs space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "px-2.5 py-1 rounded-full bg-amber-100 dark:bg-amber-500/20 text-amber-900 dark:text-[#FDE68A] text-xs font-extrabold",
									children: [
										"Step 2 · Fill Missing Words (",
										placedBlankIndices.length,
										"/",
										blankTargetIndices.length,
										")"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: togglePlayCurrentAyah,
									className: "min-h-[34px] px-3 rounded-full bg-[#EDF5E4] dark:bg-emerald-900/50 text-[#14532D] dark:text-[#FDE68A] text-xs font-extrabold inline-flex items-center gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Hint" })]
								})]
							}),
							wrongBlankFlash && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-300 dark:border-rose-700/50 px-3 py-2 flex items-center gap-2 text-xs font-bold text-rose-800 dark:text-rose-200",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: wrongBlankFlash })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								dir: "rtl",
								className: "flex flex-wrap justify-center gap-2 py-2",
								children: currentWords.map((w, idx) => {
									const isBlank = blankTargetIndices.includes(idx);
									const isFilled = placedBlankIndices.includes(idx);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `px-3 py-1.5 rounded-xl font-arabic text-[26px] transition ${!isBlank ? "text-[var(--text-primary)]" : isFilled ? "bg-[#E6F4EA] dark:bg-emerald-900/60 text-[#0B3B21] dark:text-[#FDE68A] font-bold border border-[#22C55E]" : idx === nextNeededBlankIdx ? "bg-[#FEF9E7] dark:bg-amber-500/20 border-2 border-dashed border-[#DFB958] text-transparent min-w-[72px]" : "bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-transparent min-w-[64px]"}`,
										children: !isBlank || isFilled ? w : "____"
									}, idx);
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2 border-t border-[var(--divider)] pt-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-bold text-[var(--text-secondary)] text-center",
									children: "Tap the exact missing word for the highlighted gold box:"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									dir: "rtl",
									className: "flex flex-wrap justify-center gap-2",
									children: blankChoices.map((choice, cIdx) => {
										const alreadyUsed = choice.wordIdx >= 0 && placedBlankIndices.includes(choice.wordIdx);
										return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											disabled: alreadyUsed,
											onClick: () => handlePickBlankWord(choice.text),
											className: "min-h-[48px] px-4 py-2 rounded-2xl bg-[#FAF6EC] dark:bg-emerald-950/60 border border-[#DFB958]/70 hover:border-[#14532D] font-arabic text-2xl font-bold text-[var(--text-primary)] disabled:opacity-35 active:scale-95 transition",
											children: choice.text
										}, `${choice.text}-${cIdx}`);
									})
								})]
							})
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-[24px] bg-[var(--bg-surface)] border border-[#22C55E]/60 p-5 shadow-xs space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex items-center justify-between gap-2",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "px-2.5 py-1 rounded-full bg-[#E6F4EA] dark:bg-emerald-900/50 text-[#14532D] dark:text-[#FDE68A] text-xs font-extrabold inline-flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Step 3 · Chain & Lock Ayah ", currentAyah.numberInSurah] })]
								})
							}),
							previousAyah && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-3.5 space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] font-extrabold text-[var(--text-muted)]",
									children: [
										"Connect from Previous Ayah (",
										previousAyah.numberInSurah,
										")"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									dir: "rtl",
									className: "font-arabic text-2xl leading-loose text-[var(--text-secondary)]",
									children: formatAyahTextForScript(previousAyah.arabicUthmani, scriptStyle)
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl bg-[#F5FBF2] dark:bg-emerald-950/50 border border-[#9CD0A8] dark:border-emerald-700/60 p-4 space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] font-extrabold text-[#14532D] dark:text-[#FDE68A]",
									children: [
										"New Locked Ayah (",
										currentAyah.numberInSurah,
										")"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									dir: "rtl",
									className: "font-arabic text-[28px] leading-loose text-[var(--text-primary)]",
									children: formatAyahTextForScript(currentAyah.arabicUthmani, scriptStyle)
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: handleLockAndAdvance,
								className: "w-full min-h-[48px] rounded-full bg-gradient-to-b from-[#14532D] to-[#09321F] text-white border border-[#DFB958]/60 font-extrabold text-xs inline-flex items-center justify-center gap-1.5 shadow-md active:scale-95 transition",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 text-[#FDE68A]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: ayahIndex + 1 < totalAyahs ? `Lock Ayah ${currentAyah.numberInSurah} & Continue to Ayah ${currentAyah.numberInSurah + 1}` : `Complete Surah ${surahMeta.nameTranslit}` })]
							})
						]
					})]
				})
			})
		]
	});
	return (0, import_react_dom.createPortal)(modalNode, document.body);
};
// src/components/adult/AdultExtraScreens.tsx
var LocalDataManagerCard = (0, import_react.lazy)(() => __vitePreload(() => import("./LocalDataManagerCard-Bgay6b3Q.js").then((m) => ({ default: m.LocalDataManagerCard })), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11])));
var AdultLessonsScreen = ({ initialTab = "Hub", tabRequestNonce = 0, onOpenSpecialModule }) => {
	const { user, setAdultRoute, completedLessonIds, markLessonCompleted, masteredVocabIds, toggleVocabMastered, hifzPlans, updateHifzProgress, addHifzPlan, revisionItems, recordRevisionAttempt, bookmarks, personalNotes, studiedNames99Numbers, seerahMilestoneIds, registerSubScreenBackHandler } = useIlmizo();
	const { t, language } = useTranslation();
	const learnUi = getDeepUiCopy(language);
	const prefersReducedMotion = useReducedMotion();
	const audioState = useAudioManager();
	const [tab, setTab] = (0, import_react.useState)(initialTab);
	const [activeLessonId, setActiveLessonId] = (0, import_react.useState)(null);
	const [activeStoryId, setActiveStoryId] = (0, import_react.useState)(null);
	const [storyFilter, setStoryFilter] = (0, import_react.useState)("All");
	const [storySearch, setStorySearch] = (0, import_react.useState)("");
	const [hubSearchOpen, setHubSearchOpen] = (0, import_react.useState)(false);
	const [hubSearchQuery, setHubSearchQuery] = (0, import_react.useState)("");
	const [lessonSearch, setLessonSearch] = (0, import_react.useState)("");
	const [vocabSearch, setVocabSearch] = (0, import_react.useState)("");
	const [checkSelected, setCheckSelected] = (0, import_react.useState)(null);
	const [vocabPaywallOpen, setVocabPaywallOpen] = (0, import_react.useState)(false);
	const [hifzStudioModalOpen, setHifzStudioModalOpen] = (0, import_react.useState)(false);
	const [quranVocabModalOpen, setQuranVocabModalOpen] = (0, import_react.useState)(false);
	const [recitationModalOpen, setRecitationModalOpen] = (0, import_react.useState)(false);
	const [memorizationModalOpen, setMemorizationModalOpen] = (0, import_react.useState)(false);
	const triggerSpecialModule = (moduleId) => {
		if (onOpenSpecialModule) onOpenSpecialModule(moduleId);
		else window.dispatchEvent(new CustomEvent("ilmizo:open-special-module", { detail: moduleId }));
	};
	(0, import_react.useEffect)(() => {
		if (tabRequestNonce > 0) {
			setTab(initialTab);
			setActiveLessonId(null);
			setActiveStoryId(null);
			setCheckSelected(null);
		}
	}, [initialTab, tabRequestNonce]);
	(0, import_react.useEffect)(() => {
		if (activeLessonId) {
			registerSubScreenBackHandler(() => {
				setActiveLessonId(null);
				setCheckSelected(null);
				return true;
			});
			return () => registerSubScreenBackHandler(null);
		}
		if (activeStoryId) {
			registerSubScreenBackHandler(() => {
				setActiveStoryId(null);
				return true;
			});
			return () => registerSubScreenBackHandler(null);
		}
		if (tab !== "Hub") {
			registerSubScreenBackHandler(() => {
				setTab("Hub");
				setCheckSelected(null);
				setActiveStoryId(null);
				return true;
			});
			return () => registerSubScreenBackHandler(null);
		}
		registerSubScreenBackHandler(null);
		return () => registerSubScreenBackHandler(null);
	}, [
		activeLessonId,
		activeStoryId,
		tab,
		registerSubScreenBackHandler
	]);
	const filteredLessons = ISLAMIC_LESSONS.filter((l) => {
		if (tab !== "All" && tab !== "Hub" && tab !== "Vocab600" && tab !== "Stories" && l.category !== tab) return false;
		if (lessonSearch.trim()) {
			const q = lessonSearch.toLowerCase();
			return l.title.toLowerCase().includes(q) || l.subtitle.toLowerCase().includes(q) || l.keyTakeaway.toLowerCase().includes(q);
		}
		return true;
	});
	const activeLesson = ISLAMIC_LESSONS.find((l) => l.id === activeLessonId);
	const filteredVocab = TOP_QURAN_VOCAB.map((word, originalIdx) => ({
		word,
		originalIdx
	})).filter(({ word }) => word.transliteration.toLowerCase().includes(vocabSearch.toLowerCase()) || word.meaning.toLowerCase().includes(vocabSearch.toLowerCase()) || word.arabic.includes(vocabSearch));
	const adultPlusUnlocked = isAdultPlusActive(user);
	filteredVocab.filter(({ originalIdx }) => canAccessVocabIndex(user, originalIdx));
	Math.max(0, TOP_QURAN_VOCAB.length - 30);
	const iconStyles = [
		"bg-amber-100 dark:bg-amber-500/20 text-amber-800 dark:text-amber-300 border-amber-300 dark:border-amber-400/30",
		"bg-teal-100 dark:bg-teal-500/20 text-teal-800 dark:text-teal-300 border-teal-300 dark:border-teal-400/30",
		"bg-orange-100 dark:bg-orange-500/20 text-orange-800 dark:text-orange-300 border-orange-300 dark:border-orange-400/30",
		"bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 border-emerald-300 dark:border-emerald-400/30",
		"bg-sky-100 dark:bg-sky-500/20 text-sky-800 dark:text-sky-300 border-sky-300 dark:border-sky-400/30"
	];
	const isLessonsMode = tab === "All" || tab === "Aqidah" || tab === "Akhlaq" || tab === "Fiqh";
	const isStoriesMode = tab === "Stories";
	const activeStory = KIDS_STORIES.find((s) => s.id === activeStoryId);
	const filteredStories = KIDS_STORIES.filter((s) => {
		if (storyFilter === "Prophets" && s.category !== "Prophets") return false;
		if (storyFilter === "Companions" && s.category !== "Companions") return false;
		if (storyFilter === "Character" && (s.category === "Prophets" || s.category === "Companions")) return false;
		if (storySearch.trim()) {
			const q = storySearch.toLowerCase();
			return s.title.toLowerCase().includes(q) || s.summary.toLowerCase().includes(q) || s.category.toLowerCase().includes(q);
		}
		return true;
	});
	const handleContinueJourney = () => {
		const nextUnfinishedLesson = ISLAMIC_LESSONS.find((lesson) => !completedLessonIds.includes(lesson.id));
		if (nextUnfinishedLesson) {
			setTab("All");
			setActiveLessonId(nextUnfinishedLesson.id);
			setCheckSelected(null);
		} else setTab("Vocab600");
	};
	const quickSearchModules = [
		{
			label: "Hifz Studio",
			kind: "Quran Learning",
			action: () => {
				window.dispatchEvent(new CustomEvent("ilmizo:open-hifz-tab", { detail: "My Hifz" }));
				setAdultRoute("hifz");
			}
		},
		{
			label: "Surah Memorization",
			kind: "Quran Learning",
			action: () => setMemorizationModalOpen(true)
		},
		{
			label: "Top 600 Quran Words & Vocabulary",
			kind: "Quran Learning",
			action: () => setTab("Vocab600")
		},
		{
			label: "Recitation Practice (Hidden Surah)",
			kind: "Quran Learning",
			action: () => setRecitationModalOpen(true)
		},
		{
			label: "Islamic Lessons",
			kind: "Islamic Knowledge",
			action: () => setTab("All")
		},
		{
			label: "Quizzes",
			kind: "Islamic Knowledge",
			action: () => setAdultRoute("quizzes")
		},
		{
			label: "Seerah Timeline",
			kind: "Islamic Knowledge",
			action: () => setAdultRoute("seerah")
		},
		{
			label: "99 Names of Allah",
			kind: "Islamic Knowledge",
			action: () => setAdultRoute("names99")
		},
		{
			label: "New Muslim Pathway",
			kind: "Special Learning",
			action: () => triggerSpecialModule("new_muslim")
		},
		{
			label: "Friday Hub",
			kind: "Special Learning",
			action: () => triggerSpecialModule("friday_hub")
		},
		{
			label: "Islamic Stories",
			kind: "Special Learning",
			action: () => {
				setTab("Stories");
				setActiveStoryId(null);
			}
		},
		{
			label: "Prophets Family Tree",
			kind: "Special Learning",
			action: () => triggerSpecialModule("prophets_tree")
		}
	];
	const normalizedHubQuery = hubSearchQuery.trim().toLowerCase();
	const matchedHubModules = normalizedHubQuery ? quickSearchModules.filter((m) => m.label.toLowerCase().includes(normalizedHubQuery) || m.kind.toLowerCase().includes(normalizedHubQuery)) : [];
	const matchedHubLessons = normalizedHubQuery ? ISLAMIC_LESSONS.filter((l) => l.title.toLowerCase().includes(normalizedHubQuery) || l.subtitle.toLowerCase().includes(normalizedHubQuery) || l.category.toLowerCase().includes(normalizedHubQuery)).slice(0, 5) : [];
	const matchedHubStories = normalizedHubQuery ? KIDS_STORIES.filter((s) => s.title.toLowerCase().includes(normalizedHubQuery) || s.category.toLowerCase().includes(normalizedHubQuery)).slice(0, 4) : [];
	const matchedHubWords = normalizedHubQuery ? TOP_QURAN_VOCAB.filter((w) => w.transliteration.toLowerCase().includes(normalizedHubQuery) || w.meaning.toLowerCase().includes(normalizedHubQuery) || w.arabic.includes(hubSearchQuery.trim())).slice(0, 4) : [];
	const headerTitle = tab === "Hub" ? learnUi.learnHubTitle : tab === "Vocab600" ? learnUi.top600Title : isStoriesMode ? learnUi.tileIslamicStories : t("islamic_lessons");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "pb-[calc(5.25rem+env(safe-area-inset-bottom))] lg:pb-12 bg-[var(--bg-app)] text-[var(--text-primary)] min-h-full transition-colors",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(FlagshipScreenHeader, {
				title: headerTitle,
				subtitle: tab === "Hub" ? learnUi.learnHubSubtitle : isStoriesMode ? `${KIDS_STORIES.length} · ${learnUi.tileIslamicStories}` : learnUi.learnHubSubtitle,
				bannerOpacity: tab === "Hub" ? "vibrant" : "subtle",
				extraBottomPadding: tab === "Hub" && !hubSearchOpen,
				rightSlot: tab === "Hub" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => {
						triggerLightHaptic();
						setHubSearchOpen((prev) => {
							const next = !prev;
							if (!next) setHubSearchQuery("");
							return next;
						});
					},
					"aria-label": hubSearchOpen ? "Close Learn search" : "Search Learn",
					"aria-expanded": hubSearchOpen,
					className: "w-11 h-11 rounded-full bg-[#082B1B]/75 border border-[#DFB958]/70 text-[#FDE68A] flex items-center justify-center shadow-xs hover:bg-[#0C3B24] active:scale-95 transition",
					children: hubSearchOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-5 h-5" })
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "min-w-[44px] h-10 px-3 rounded-full bg-[#082B1B]/75 border border-[#DFB958]/60 flex items-center justify-center text-[#FDE68A] text-xs font-extrabold tabular-nums",
					children: tab === "Vocab600" ? `${masteredVocabIds.length}/${TOP_QURAN_VOCAB.length}` : isStoriesMode ? `${KIDS_STORIES.length}` : `${completedLessonIds.length}/${ISLAMIC_LESSONS.length}`
				}),
				children: [
					tab === "Hub" && hubSearchOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "pt-0.5 pb-1",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-4 h-4 text-[#FDE68A]/80 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									autoFocus: true,
									value: hubSearchQuery,
									onChange: (e) => setHubSearchQuery(e.target.value),
									placeholder: "Search Hifz, lessons, stories, Quran words...",
									className: "w-full min-h-[44px] rounded-full bg-[#051E13]/85 border border-[#DFB958]/45 text-white placeholder:text-emerald-100/65 pl-10 pr-10 py-2 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#F5B935]/60"
								}),
								hubSearchQuery && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setHubSearchQuery(""),
									"aria-label": "Clear Learn search",
									className: "w-8 h-8 rounded-full flex items-center justify-center text-emerald-100/80 hover:text-white absolute right-1.5 top-1/2 -translate-y-1/2",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
								})
							]
						})
					}),
					tab !== "Hub" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-3 gap-1 bg-[#051E13]/80 border border-[#DFB958]/25 p-1 rounded-full shadow-inner",
						children: [
							{
								id: "Hub",
								label: "Learn Hub",
								active: false
							},
							{
								id: "All",
								label: "Lessons",
								active: isLessonsMode
							},
							{
								id: "Vocab600",
								label: "Top 600",
								active: tab === "Vocab600"
							}
						].map((seg) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								triggerLightHaptic();
								setTab(seg.id);
								setActiveLessonId(null);
								setActiveStoryId(null);
								setCheckSelected(null);
							},
							className: `min-h-[40px] px-2.5 py-1.5 rounded-full text-xs font-extrabold transition whitespace-nowrap active:scale-95 ${seg.active ? "bg-gradient-to-b from-[#FDE073] via-[#F5B935] to-[#E5A31E] text-[#112A1E] shadow-[0_3px_10px_rgba(245,185,53,0.35)]" : "text-emerald-100/90 hover:text-white hover:bg-white/10"}`,
							children: seg.label
						}, seg.id))
					}),
					isLessonsMode && !activeLesson && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center gap-1.5 overflow-x-auto no-scrollbar pt-0.5",
						children: [
							"All",
							"Aqidah",
							"Akhlaq",
							"Fiqh"
						].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								setTab(item);
								setActiveLessonId(null);
								setCheckSelected(null);
							},
							className: `min-h-[36px] px-3.5 py-1 rounded-full text-xs font-extrabold transition whitespace-nowrap flex-1 ${tab === item ? "bg-white/20 text-[#FDE68A] border border-[#DFB958]/50" : "bg-white/8 text-emerald-100/85 hover:bg-white/15 border border-transparent"}`,
							children: item
						}, item))
					})
				]
			}),
			isLessonsMode && (() => {
				const curriculumPct = Math.round(completedLessonIds.length / Math.max(1, ISLAMIC_LESSONS.length) * 100);
				const hasLiveAudio = audioState.status !== "idle" && Boolean(audioState.quranSequence.surahName);
				const liveAudioPct = Math.max(4, audioState.quranSequence.progressPercent || 0);
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"aria-label": "Persistent Learning Progress",
					className: "sticky top-0 z-20 bg-[var(--bg-app)]/92 backdrop-blur-md border-b border-[var(--border-subtle)] px-4 py-2 transition-colors",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-2 text-[11px] font-extrabold",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-[#14532D] dark:text-emerald-300 tabular-nums",
							children: [
								"Curriculum: ",
								completedLessonIds.length,
								"/",
								ISLAMIC_LESSONS.length,
								" (",
								curriculumPct,
								"%)"
							]
						}), hasLiveAudio ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1.5 text-amber-800 dark:text-amber-300 tabular-nums truncate max-w-[55%]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "truncate",
								children: [
									audioState.quranSequence.surahName,
									" · Ayah",
									" ",
									audioState.quranSequence.currentAyah || 1,
									" (",
									liveAudioPct,
									"%)"
								]
							})]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-[var(--text-muted)] tabular-nums",
							children: [masteredVocabIds.length, " words mastered"]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-1.5 h-1.5 rounded-full bg-[var(--bg-elevated)] overflow-hidden",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-full rounded-full bg-gradient-to-r from-[#14532D] via-[#22C55E] to-[#F59E0B] transition-all duration-300",
							style: { width: `${Math.max(3, curriculumPct)}%` }
						})
					})]
				});
			})(),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "px-4 pt-4",
				children: activeLesson ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-3xl bg-[var(--bg-surface)] p-5 shadow-xs border border-[var(--border-subtle)] space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between text-xs text-emerald-800 dark:text-emerald-300 font-bold",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									activeLesson.category,
									" · ",
									activeLesson.durationMin,
									" min read"
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-900/40 text-[#14532D] dark:text-emerald-200 border border-emerald-200 dark:border-emerald-700/40",
									children: activeLesson.verification.status === "Verified" ? "✓ Verified" : "Under Review"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									setActiveLessonId(null);
									setCheckSelected(null);
								},
								className: "underline",
								children: "← Back"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-xl font-extrabold text-[var(--text-primary)]",
							children: activeLesson.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-[var(--text-secondary)]",
							children: activeLesson.subtitle
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-3.5 space-y-2.5 text-sm text-[var(--text-primary)] leading-relaxed",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] font-extrabold uppercase tracking-wider text-[#14532D] dark:text-emerald-300",
								children: "Verified Textual Summary"
							}), activeLesson.content.map((para, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: para }, i))]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl bg-amber-50 dark:bg-amber-500/15 border border-amber-300 dark:border-amber-400/30 p-3.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-extrabold text-amber-900 dark:text-amber-300",
								children: "Educational Takeaway & Personal Reflection"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-amber-950 dark:text-amber-100 mt-1",
								children: activeLesson.keyTakeaway
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-3.5 space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs font-extrabold text-[var(--text-primary)]",
								children: [
									"Quick Reflection Check: What is the primary focus of \"",
									activeLesson.title,
									"\"?"
								]
							}), [activeLesson.keyTakeaway, "Skipping daily reflection and rushing through worship without presence of heart."].map((opt, idx) => {
								const isPicked = checkSelected === idx;
								const isCorrect = idx === 0;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setCheckSelected(idx),
									className: `w-full text-left p-2.5 rounded-xl border text-xs font-semibold transition flex items-center justify-between gap-2 ${isPicked ? isCorrect ? "bg-emerald-50 dark:bg-emerald-900/40 border-emerald-600 text-emerald-950 dark:text-emerald-100 font-bold" : "bg-rose-50 dark:bg-rose-950/40 border-rose-500 text-rose-900 dark:text-rose-200" : "bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-primary)]"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "line-clamp-2",
										children: opt
									}), isPicked && isCorrect && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" })]
								}, idx);
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VerifiedSourceFooter, {
							source: activeLesson.verification.source,
							reference: activeLesson.verification.reference
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								markLessonCompleted(activeLesson.id);
								setActiveLessonId(null);
								setCheckSelected(null);
							},
							className: "w-full min-h-[46px] rounded-2xl bg-[#14532D] text-white font-extrabold text-xs hover:bg-emerald-800 transition flex items-center justify-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: completedLessonIds.includes(activeLesson.id) ? "Completed ✓ (Tap to Return)" : "Mark Lesson Complete" })]
						})
					]
				}) : tab === "Hub" ? hubSearchOpen && normalizedHubQuery ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-4 max-w-4xl mx-auto",
					children: matchedHubModules.length === 0 && matchedHubLessons.length === 0 && matchedHubStories.length === 0 && matchedHubWords.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-[22px] bg-[var(--bg-surface)] border border-[#EAE0CA] dark:border-[var(--border-subtle)] p-6 text-center space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm font-extrabold text-[var(--text-primary)]",
							children: [
								"No Learn results for “",
								hubSearchQuery,
								"”"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-[var(--text-secondary)]",
							children: "Try searching Hifz, Seerah, Wudu, Prophet Yusuf, or a Quran word."
						})]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						matchedHubModules.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs font-extrabold uppercase tracking-wider text-[var(--text-muted)] px-1",
								children: [
									"Learning Tools (",
									matchedHubModules.length,
									")"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "rounded-[20px] bg-[var(--bg-surface)] border border-[#EAE0CA] dark:border-[var(--border-subtle)] divide-y divide-[var(--divider)] overflow-hidden",
								children: matchedHubModules.map((mod) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										setHubSearchOpen(false);
										setHubSearchQuery("");
										mod.action();
									},
									className: "w-full min-h-[52px] px-4 py-3 flex items-center justify-between gap-2 text-left hover:bg-[#FAF6EC]/80 dark:hover:bg-white/5 transition",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm font-extrabold text-[var(--text-primary)]",
										children: mod.label
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-[var(--text-secondary)]",
										children: mod.kind
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4 text-[#14532D] dark:text-emerald-300 shrink-0" })]
								}, mod.label))
							})]
						}),
						matchedHubLessons.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs font-extrabold uppercase tracking-wider text-[var(--text-muted)] px-1",
								children: [
									"Islamic Lessons (",
									matchedHubLessons.length,
									")"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "rounded-[20px] bg-[var(--bg-surface)] border border-[#EAE0CA] dark:border-[var(--border-subtle)] divide-y divide-[var(--divider)] overflow-hidden",
								children: matchedHubLessons.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										setHubSearchOpen(false);
										setHubSearchQuery("");
										setTab("All");
										setActiveLessonId(l.id);
									},
									className: "w-full min-h-[52px] px-4 py-3 flex items-center justify-between gap-2 text-left hover:bg-[#FAF6EC]/80 dark:hover:bg-white/5 transition",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm font-extrabold text-[var(--text-primary)] truncate",
											children: l.title
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs text-[var(--text-secondary)] truncate",
											children: [
												l.category,
												" · ",
												l.durationMin,
												" min"
											]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4 text-[#14532D] dark:text-emerald-300 shrink-0" })]
								}, l.id))
							})]
						}),
						matchedHubStories.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs font-extrabold uppercase tracking-wider text-[var(--text-muted)] px-1",
								children: [
									"Islamic Stories (",
									matchedHubStories.length,
									")"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "rounded-[20px] bg-[var(--bg-surface)] border border-[#EAE0CA] dark:border-[var(--border-subtle)] divide-y divide-[var(--divider)] overflow-hidden",
								children: matchedHubStories.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										setHubSearchOpen(false);
										setHubSearchQuery("");
										setTab("Stories");
										setActiveStoryId(s.id);
									},
									className: "w-full min-h-[52px] px-4 py-3 flex items-center justify-between gap-2 text-left hover:bg-[#FAF6EC]/80 dark:hover:bg-white/5 transition",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm font-extrabold text-[var(--text-primary)] truncate",
											children: s.title
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs text-[var(--text-secondary)] truncate",
											children: [
												s.category,
												" · ",
												s.duration
											]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4 text-[#14532D] dark:text-emerald-300 shrink-0" })]
								}, s.id))
							})]
						}),
						matchedHubWords.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs font-extrabold uppercase tracking-wider text-[var(--text-muted)] px-1",
								children: [
									"Top 600 Quran Words (",
									matchedHubWords.length,
									")"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "rounded-[20px] bg-[var(--bg-surface)] border border-[#EAE0CA] dark:border-[var(--border-subtle)] divide-y divide-[var(--divider)] overflow-hidden",
								children: matchedHubWords.map((w) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										setHubSearchOpen(false);
										setHubSearchQuery("");
										setTab("Vocab600");
									},
									className: "w-full min-h-[52px] px-4 py-3 flex items-center justify-between gap-2 text-left hover:bg-[#FAF6EC]/80 dark:hover:bg-white/5 transition",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "min-w-0",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-sm font-extrabold text-[var(--text-primary)] truncate",
											children: [
												w.transliteration,
												" — ",
												w.meaning
											]
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-arabic text-lg font-bold text-[#14532D] dark:text-[#FDE68A] shrink-0",
										children: w.arabic
									})]
								}, w.id))
							})]
						})
					] })
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LearnHubOverview, {
					words: TOP_QURAN_VOCAB,
					masteredVocabIds,
					completedLessonIds,
					hifzPlans,
					revisionItems,
					bookmarksCount: bookmarks.length,
					notesCount: personalNotes.length,
					studiedNames99Count: studiedNames99Numbers.length,
					seerahMilestoneCount: seerahMilestoneIds.length,
					streakDays: user.streakDays,
					onOpenTop600: () => setTab("Vocab600"),
					onOpenLessonsList: () => setTab("All"),
					onOpenStories: () => {
						setTab("Stories");
						setActiveStoryId(null);
					},
					onOpenHifzStudio: () => setHifzStudioModalOpen(true),
					onOpenQuranVocabulary: () => setQuranVocabModalOpen(true),
					onOpenRecitationPractice: () => setRecitationModalOpen(true),
					onOpenSurahMemorization: () => setMemorizationModalOpen(true),
					onContinueJourney: handleContinueJourney,
					onSelectRoute: setAdultRoute,
					onOpenSpecialModule: triggerSpecialModule,
					overlapHeader: !hubSearchOpen
				}) : isStoriesMode ? activeStory ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-3xl mx-auto rounded-[24px] bg-[var(--bg-surface)] border border-[#EAE0CA] dark:border-[var(--border-subtle)] overflow-hidden shadow-xs",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative h-48 sm:h-56 overflow-hidden bg-[#0B3320]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: getStoryCoverArtwork(activeStory),
								alt: activeStory.title,
								referrerPolicy: "no-referrer",
								className: "w-full h-full object-cover"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-[#062216]/90 via-[#062216]/30 to-transparent" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "absolute bottom-3.5 left-4 right-4 text-white",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-block px-2.5 py-0.5 rounded-full bg-[#F5B935] text-[#112A1E] text-[11px] font-extrabold mb-1.5",
									children: [
										activeStory.category,
										" · ",
										activeStory.duration
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-xl font-extrabold leading-snug",
									children: activeStory.title
								})]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-5 space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2 text-xs font-bold text-[#14532D] dark:text-emerald-300",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: activeStory.authenticityLabel }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setActiveStoryId(null),
									className: "underline min-h-[36px] px-1",
									children: "← All Stories"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-3 text-sm text-[var(--text-primary)] leading-relaxed",
								children: activeStory.pages.map((para, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-3.5",
									children: para
								}, i))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl bg-amber-50 dark:bg-amber-500/15 border border-amber-300 dark:border-amber-400/30 p-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-extrabold text-amber-900 dark:text-amber-300",
									children: "Moral & Reflection"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-amber-950 dark:text-amber-100 mt-1 leading-relaxed",
									children: activeStory.moral
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VerifiedSourceFooter, {
								source: activeStory.authenticityLabel || "Verified Islamic Heritage",
								reference: activeStory.sourceReference || "Quran & Classical Seerah Sources"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setActiveStoryId(null),
								className: "w-full min-h-[46px] rounded-full bg-[#14532D] text-white font-extrabold text-xs hover:bg-emerald-800 transition",
								children: "Back to Islamic Stories Library"
							})
						]
					})]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-4xl mx-auto space-y-3.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-center gap-1.5 overflow-x-auto no-scrollbar",
							children: [
								"All",
								"Prophets",
								"Companions",
								"Character"
							].map((cat) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setStoryFilter(cat),
								className: `min-h-[38px] px-3.5 rounded-full text-xs font-extrabold transition whitespace-nowrap ${storyFilter === cat ? "bg-[#14532D] text-white shadow-xs" : "bg-[var(--bg-surface)] border border-[#EAE0CA] dark:border-[var(--border-subtle)] text-[var(--text-secondary)]"}`,
								children: cat
							}, cat))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: storySearch,
								onChange: (e) => setStorySearch(e.target.value),
								placeholder: "Search stories of Prophets, Sahaba & character...",
								className: "w-full min-h-[44px] rounded-full bg-[var(--bg-surface)] border border-[#EAE0CA] dark:border-[var(--border-subtle)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] pl-10 pr-4 py-2 text-xs font-medium"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
							children: filteredStories.map((story) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									triggerLightHaptic();
									setActiveStoryId(story.id);
								},
								className: "rounded-[20px] bg-[var(--bg-surface)] border border-[#EAE0CA] dark:border-[var(--border-subtle)] hover:border-[#DFB958] p-3 flex items-center gap-3 text-left shadow-[0_3px_10px_rgba(20,55,35,0.05)] dark:shadow-none active:scale-[0.98] transition",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: getStoryCoverArtwork(story),
										alt: "",
										"aria-hidden": "true",
										loading: "lazy",
										referrerPolicy: "no-referrer",
										className: "w-16 h-16 rounded-2xl object-cover shrink-0 border border-[#EAE0CA] dark:border-[var(--border-subtle)]"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0 flex-1",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-[11px] font-extrabold text-[#14532D] dark:text-[#FDE68A]",
												children: [
													story.category,
													" · ",
													story.duration
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm font-extrabold text-[var(--text-primary)] leading-snug line-clamp-1 mt-0.5",
												children: story.title
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-[var(--text-secondary)] line-clamp-2 mt-0.5",
												children: story.summary
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4 text-[#14532D]/60 dark:text-emerald-200/60 shrink-0" })
								]
							}, story.id))
						})
					]
				}) : tab === "Vocab600" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuranVocabMasteryView, {
					words: TOP_QURAN_VOCAB,
					masteredVocabIds,
					onToggleMastered: toggleVocabMastered,
					freeVocabLimit: 30,
					adultPlusUnlocked,
					onOpenPaywall: () => setVocabPaywallOpen(true)
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3",
					children: [
						(() => {
							const nextIncomplete = ISLAMIC_LESSONS.find((l) => !completedLessonIds.includes(l.id)) || ISLAMIC_LESSONS[0];
							const pct = Math.round(completedLessonIds.length / Math.max(1, ISLAMIC_LESSONS.length) * 100);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-3xl bg-gradient-to-br from-[#0F3826] via-[#14532D] to-[#0B2D1E] text-white p-4 shadow-md border border-amber-400/25 space-y-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] font-extrabold uppercase tracking-wider text-amber-300",
												children: "Structured Islamic Curriculum"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
												className: "text-base font-extrabold leading-snug mt-0.5 truncate",
												children: nextIncomplete ? nextIncomplete.title : "All Lessons Completed"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-xs text-emerald-100/80 mt-0.5",
												children: [
													completedLessonIds.length,
													" of ",
													ISLAMIC_LESSONS.length,
													" lessons completed · ",
													pct,
													"% mastery"
												]
											})
										]
									}), nextIncomplete && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => {
											setActiveLessonId(nextIncomplete.id);
											setCheckSelected(null);
										},
										className: "min-h-[40px] px-3.5 py-2 rounded-full bg-gradient-to-r from-[#FDE68A] to-[#F59E0B] text-emerald-950 font-extrabold text-xs shrink-0 shadow-sm active:scale-95 transition",
										children: completedLessonIds.length > 0 ? "Continue" : "Start"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-2 rounded-full bg-black/30 overflow-hidden",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "h-full rounded-full bg-gradient-to-r from-[#4ADE80] via-[#FDE68A] to-[#F59E0B] transition-all duration-300",
										style: { width: `${Math.max(4, pct)}%` }
									})
								})]
							});
						})(),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: lessonSearch,
								onChange: (e) => setLessonSearch(e.target.value),
								placeholder: "Search lessons by title, topic or takeaway...",
								className: "w-full rounded-full ilmizo-input pl-10 pr-4 py-2.5 text-xs font-medium shadow-2xs"
							})]
						}),
						filteredLessons.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl bg-[var(--bg-surface)] p-6 text-center border border-[var(--border-subtle)] text-xs text-[var(--text-secondary)]",
							children: [
								"No lessons match \"",
								lessonSearch,
								"\". Try clearing your search filter."
							]
						}) : filteredLessons.map((lesson, idx) => {
							const done = completedLessonIds.includes(lesson.id);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.button, {
								type: "button",
								initial: prefersReducedMotion ? { opacity: 0 } : {
									opacity: 0,
									y: 12
								},
								animate: prefersReducedMotion ? { opacity: 1 } : {
									opacity: 1,
									y: 0
								},
								transition: {
									duration: prefersReducedMotion ? .01 : .22,
									delay: prefersReducedMotion ? 0 : Math.min(idx * .03, .24),
									ease: "easeOut"
								},
								onClick: () => {
									setActiveLessonId(lesson.id);
									setCheckSelected(null);
								},
								className: "w-full text-left rounded-2xl bg-[var(--bg-surface)] p-3.5 shadow-2xs border border-[var(--border-subtle)] hover:border-emerald-700/40 active:scale-[0.99] transition flex items-center justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: `w-12 h-12 rounded-2xl border flex items-center justify-center shrink-0 ${iconStyles[idx % iconStyles.length]}`,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-5 h-5" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5 flex-wrap",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "text-sm font-extrabold text-[var(--text-primary)]",
											children: lesson.title
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-[11px] font-bold text-[var(--text-muted)]",
											children: [
												"· ",
												lesson.durationMin,
												"m"
											]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-[var(--text-secondary)] mt-0.5",
										children: lesson.subtitle
									})] })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5 shrink-0",
									children: [done && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 text-emerald-600 dark:text-emerald-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4 text-[var(--text-muted)]" })]
								})]
							}, lesson.id);
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FamilyPlusPaywallModal, {
				open: vocabPaywallOpen,
				onClose: () => setVocabPaywallOpen(false),
				skipParentGate: true,
				triggerReason: "Unlock all High-Frequency Quranic Words, Word-by-Word Hifz Studio, and Retention Analytics with Adult Quran Plus (₹99/yr) or Family Plus (₹199/yr)."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HifzStudioModal, {
				open: hifzStudioModalOpen,
				onClose: () => setHifzStudioModalOpen(false),
				user,
				hifzPlans,
				revisionItems,
				onUpdateHifzProgress: updateHifzProgress,
				onAddHifzPlan: addHifzPlan,
				onRecordRevisionAttempt: recordRevisionAttempt,
				onOpenFullHifzRoute: () => {
					window.dispatchEvent(new CustomEvent("ilmizo:open-hifz-tab", { detail: "My Hifz" }));
					setAdultRoute("hifz");
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuranVocabularyModal, {
				open: quranVocabModalOpen,
				onClose: () => setQuranVocabModalOpen(false),
				words: TOP_QURAN_VOCAB,
				masteredVocabIds,
				onToggleMastered: toggleVocabMastered,
				freeVocabLimit: 30,
				adultPlusUnlocked,
				onOpenPaywall: () => {
					setQuranVocabModalOpen(false);
					setVocabPaywallOpen(true);
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RecitationPracticeModal, {
				open: recitationModalOpen,
				onClose: () => setRecitationModalOpen(false),
				user,
				initialSurahNumber: user.lastRead.surahNumber || 1
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SurahMemorizationModal, {
				open: memorizationModalOpen,
				onClose: () => setMemorizationModalOpen(false),
				user,
				onOpenFullHifzStudio: () => {
					window.dispatchEvent(new CustomEvent("ilmizo:open-hifz-tab", { detail: "My Hifz" }));
					setAdultRoute("hifz");
				}
			})
		]
	});
};
var ADULT_QUIZ_CARDS = [
	{
		id: "quiz_quran_knowledge",
		title: "Quran Knowledge",
		count: "10 Questions",
		level: "Beginner",
		tint: "bg-sky-100 dark:bg-sky-500/20 text-sky-800 dark:text-sky-300"
	},
	{
		id: "quiz_seerah_history",
		title: "Islamic History",
		count: "10 Questions",
		level: "Intermediate",
		tint: "bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300"
	},
	{
		id: "quiz_daily_duas",
		title: "Daily Duas",
		count: "10 Questions",
		level: "Beginner",
		tint: "bg-amber-100 dark:bg-amber-500/20 text-amber-800 dark:text-amber-300"
	},
	{
		id: "quiz_salah_wudu",
		title: "Salah & Wudu",
		count: "10 Questions",
		level: "Beginner",
		tint: "bg-indigo-100 dark:bg-indigo-500/20 text-indigo-800 dark:text-indigo-300"
	},
	{
		id: "quiz_names_99",
		title: "99 Names of Allah",
		count: "10 Questions",
		level: "Intermediate",
		tint: "bg-rose-100 dark:bg-rose-500/20 text-rose-800 dark:text-rose-300"
	}
];
var AdultQuizzesScreen = () => {
	const { quizAttempts, recordQuizAttempt, registerSubScreenBackHandler } = useIlmizo();
	const { t, language } = useTranslation();
	const quizUi = getDeepUiCopy(language);
	const [filter, setFilter] = (0, import_react.useState)("All");
	const [activePackId, setActivePackId] = (0, import_react.useState)(null);
	const [qIndex, setQIndex] = (0, import_react.useState)(0);
	const [selectedOpt, setSelectedOpt] = (0, import_react.useState)(null);
	const [selectedByQuestionId, setSelectedByQuestionId] = (0, import_react.useState)({});
	const [score, setScore] = (0, import_react.useState)(0);
	const [finished, setFinished] = (0, import_react.useState)(false);
	const [hasSubmittedAttempt, setHasSubmittedAttempt] = (0, import_react.useState)(false);
	const [missedQuestionIndices, setMissedQuestionIndices] = (0, import_react.useState)([]);
	const [retryOnlyMissed, setRetryOnlyMissed] = (0, import_react.useState)(false);
	const activePack = QUIZ_PACKS.find((p) => p.id === activePackId);
	(0, import_react.useEffect)(() => {
		if (activePackId) {
			registerSubScreenBackHandler(() => {
				setActivePackId(null);
				return true;
			});
			return () => registerSubScreenBackHandler(null);
		}
		registerSubScreenBackHandler(null);
		return () => registerSubScreenBackHandler(null);
	}, [activePackId, registerSubScreenBackHandler]);
	const activeQuestions = activePack && retryOnlyMissed && missedQuestionIndices.length > 0 ? activePack.questions.filter((_, i) => missedQuestionIndices.includes(i)) : activePack?.questions || [];
	const startQuiz = (id) => {
		setActivePackId(id);
		setQIndex(0);
		setSelectedOpt(null);
		setSelectedByQuestionId({});
		setScore(0);
		setFinished(false);
		setHasSubmittedAttempt(false);
		setMissedQuestionIndices([]);
		setRetryOnlyMissed(false);
	};
	const extraQuizCards = ADULT_QUIZ_CARDS.filter((c) => filter === "All" ? true : c.level === filter);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "pb-[calc(6.75rem+env(safe-area-inset-bottom))] lg:pb-12 bg-[var(--bg-app)] text-[var(--text-primary)] min-h-full overflow-x-clip transition-colors",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlagshipScreenHeader, {
			bannerOpacity: "vibrant",
			title: t("quizzes"),
			subtitle: quizUi.quizzesSubtitle,
			rightSlot: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "min-w-[44px] min-h-[36px] px-2.5 rounded-full bg-[#082B1B]/75 border border-[#DFB958]/70 flex items-center justify-center text-xs font-extrabold text-[#FDE68A] tabular-nums",
				children: quizAttempts.length
			}),
			children: !activePack && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-3 gap-1.5 bg-[#051E13]/80 border border-[#DFB958]/25 p-1 rounded-full",
				children: [
					"All",
					"Beginner",
					"Intermediate"
				].map((lvl) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => {
						triggerSelectionHaptic();
						setFilter(lvl);
					},
					className: `min-h-[38px] py-1.5 rounded-full text-xs font-extrabold transition active:scale-95 ${filter === lvl ? "bg-gradient-to-b from-[#FDE073] via-[#F5B935] to-[#E5A31E] text-[#112A1E] shadow-[0_3px_10px_rgba(245,185,53,0.35)]" : "text-emerald-100/90 hover:bg-white/10"}`,
					children: lvl
				}, lvl))
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "px-4 pt-4 space-y-4 max-w-4xl mx-auto",
			children: activePack && activeQuestions.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-3xl bg-[var(--bg-surface)] p-6 shadow-xs border border-[var(--border-subtle)] text-center space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-extrabold text-[var(--text-primary)]",
					children: "No questions available in this quiz pack."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setActivePackId(null),
					className: "px-4 py-2 rounded-xl bg-[#14532D] text-white text-xs font-extrabold",
					children: "Back to All Quizzes"
				})]
			}) : activePack && activeQuestions.length > 0 ? finished ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-3xl bg-[var(--bg-surface)] p-6 shadow-xs border border-[var(--border-subtle)] text-center space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-16 h-16 rounded-full bg-amber-100 dark:bg-amber-500/20 text-amber-600 dark:text-amber-300 flex items-center justify-center mx-auto",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { className: "w-8 h-8" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-xl font-extrabold text-[var(--text-primary)]",
						children: "MashaAllah! Quiz Completed"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-[var(--text-secondary)]",
						children: [
							"You scored",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
								className: "text-emerald-700 dark:text-emerald-300 tabular-nums",
								children: [
									score,
									" / ",
									activeQuestions.length
								]
							}),
							" ",
							"in ",
							activePack.title,
							"."
						]
					}),
					missedQuestionIndices.length > 0 && !retryOnlyMissed && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => {
							setRetryOnlyMissed(true);
							setQIndex(0);
							setSelectedOpt(null);
							setSelectedByQuestionId({});
							setScore(0);
							setFinished(false);
							setHasSubmittedAttempt(false);
						},
						className: "w-full min-h-[44px] rounded-2xl bg-amber-100 dark:bg-amber-500/20 text-amber-950 dark:text-amber-200 border border-amber-300 dark:border-amber-400/30 font-extrabold text-xs",
						children: [
							"Retry ",
							missedQuestionIndices.length,
							" Missed Question(s)"
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setActivePackId(null),
						className: "w-full min-h-[46px] rounded-2xl bg-[#14532D] text-white font-extrabold text-xs",
						children: "Back to All Quizzes"
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-3xl bg-[var(--bg-surface)] p-5 shadow-xs border border-[var(--border-subtle)] space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between text-xs font-bold text-[var(--text-secondary)]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							activePack.title,
							" ",
							retryOnlyMissed ? "(Retry Missed)" : ""
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "tabular-nums",
							children: [
								qIndex + 1,
								"/",
								activeQuestions.length
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-full h-2 rounded-full bg-emerald-100 dark:bg-emerald-950 overflow-hidden",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-full bg-[#14532D] dark:bg-emerald-400 transition-all",
							style: { width: `${(qIndex + 1) / activeQuestions.length * 100}%` }
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-base font-extrabold text-[var(--text-primary)]",
						children: activeQuestions[qIndex].prompt
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-2",
						children: activeQuestions[qIndex].options.map((opt, idx) => {
							const isSelected = selectedOpt === idx;
							const isCorrect = idx === activeQuestions[qIndex].correctIndex;
							let style = "bg-[var(--bg-elevated)] border-[var(--border-subtle)] text-[var(--text-primary)]";
							if (selectedOpt !== null) {
								if (isCorrect) style = "bg-emerald-50 dark:bg-emerald-900/40 border-emerald-600 text-emerald-950 dark:text-emerald-100 font-bold";
								else if (isSelected) style = "bg-rose-50 dark:bg-rose-950/40 border-rose-500 text-rose-900 dark:text-rose-200";
							}
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: selectedOpt !== null,
								onClick: () => {
									const currentQ = activeQuestions[qIndex];
									setSelectedOpt(idx);
									const nextMap = {
										...selectedByQuestionId,
										[currentQ.id]: idx
									};
									setSelectedByQuestionId(nextMap);
									if (isCorrect) setScore((s) => s + 1);
									else setMissedQuestionIndices((prev) => prev.includes(qIndex) ? prev : [...prev, qIndex]);
								},
								className: `w-full text-left p-3.5 rounded-2xl border text-xs font-semibold transition flex items-center justify-between ${style}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: opt }), selectedOpt !== null && isCorrect && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" })]
							}, idx);
						})
					}),
					selectedOpt !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-3 text-xs text-[var(--text-secondary)] space-y-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-bold text-[var(--text-primary)]",
							children: activeQuestions[qIndex].explanation
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-[11px] text-[var(--text-muted)]",
							children: ["Ref: ", activeQuestions[qIndex].reference]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						disabled: selectedOpt === null || hasSubmittedAttempt,
						onClick: () => {
							if (qIndex + 1 < activeQuestions.length) {
								setQIndex((i) => i + 1);
								setSelectedOpt(null);
							} else if (!hasSubmittedAttempt) {
								setHasSubmittedAttempt(true);
								const scored = scoreQuizSubmission(activeQuestions, selectedByQuestionId);
								setScore(scored.score);
								recordQuizAttempt({
									quizId: activePack.id,
									quizTitle: activePack.title,
									score: scored.score,
									total: scored.total,
									mode: "adult"
								});
								setFinished(true);
							}
						},
						className: "w-full min-h-[46px] rounded-2xl bg-[#14532D] disabled:opacity-40 text-white font-extrabold text-xs",
						children: qIndex + 1 < activeQuestions.length ? "Next Question" : "Complete Quiz"
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-2.5",
				children: extraQuizCards.map((card) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => startQuiz(card.targetId || card.id),
					className: "w-full text-left rounded-2xl bg-[var(--bg-surface)] p-3.5 shadow-2xs border border-[var(--border-subtle)] hover:border-emerald-700/40 transition flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: `w-11 h-11 rounded-2xl ${card.tint} flex items-center justify-center shrink-0`,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-5 h-5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-sm font-extrabold text-[var(--text-primary)]",
							children: card.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-[var(--text-secondary)] mt-0.5",
							children: [
								card.count,
								" · ",
								card.level
							]
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "w-5 h-5 text-amber-400 fill-current shrink-0" })]
				}, card.id))
			}), quizAttempts.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-3xl bg-[var(--bg-surface)] p-4 border border-[var(--border-subtle)] shadow-2xs space-y-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-xs font-extrabold text-[var(--text-primary)]",
					children: "Recent Recorded Quiz Attempts"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "divide-y divide-[var(--divider)]",
					children: quizAttempts.slice(0, 5).map((att) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "py-2 flex items-center justify-between text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-bold text-[var(--text-primary)]",
							children: att.quizTitle
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-[var(--text-muted)]",
							children: att.completedAt
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-900/40 text-[#14532D] dark:text-emerald-200 font-extrabold tabular-nums",
							children: [
								att.score,
								"/",
								att.total
							]
						})]
					}, att.id))
				})]
			})] })
		})]
	});
};
var AdultProgressScreen = () => {
	const { hifzPlans, favoriteDuaIds, quizAttempts, completedLessonIds, masteredVocabIds, recentlyOpenedSurahs, salahRecords, bookmarks, learningEvents, dailyVerseActivity } = useIlmizo();
	const { language } = useTranslation();
	const progressUi = getDeepUiCopy(language);
	const [tab, setTab] = (0, import_react.useState)("Overview");
	const [period, setPeriod] = (0, import_react.useState)("weekly");
	const completedSurahsCount = hifzPlans.filter((p) => p.status === "completed").length;
	const realLessonsCount = completedLessonIds.length;
	const realDuasSavedCount = favoriteDuaIds.length;
	const realQuizzesCount = quizAttempts.length;
	const periodStats = aggregateAdultProgressByPeriod({
		period,
		learningEvents,
		salahRecords,
		dailyVerseActivity,
		quizAttempts,
		baseDate: /* @__PURE__ */ new Date()
	});
	const streakDetails = computeLearningStreak({
		learningEvents,
		salahRecords,
		dailyVerseActivity,
		baseDate: /* @__PURE__ */ new Date()
	});
	const weeklyBars = Array.from({ length: 7 }, (_, idx) => {
		const offset = idx - 6;
		const key = getLocalDateKeyWithOffset(offset, /* @__PURE__ */ new Date());
		const d = /* @__PURE__ */ new Date();
		d.setDate(d.getDate() + offset);
		const dayLabel = d.toLocaleDateString("en-US", { weekday: "short" });
		const prayers = salahRecords[key]?.prayers;
		const prayedCount = prayers ? Object.values(prayers).filter((s) => s === "prayed_on_time" || s === "prayed").length : 0;
		const eventsOnDay = learningEvents.filter((e) => e.dateKey === key).length;
		const totalActivityUnits = prayedCount + eventsOnDay;
		return {
			key,
			day: dayLabel,
			h: totalActivityUnits > 0 ? Math.min(60, 12 + totalActivityUnits * 8) : 6,
			prayedCount,
			eventsOnDay
		};
	});
	const adultAchievements = [
		{
			id: "ach_quran_reader",
			title: "Consistent Quran Reader",
			desc: `Read ${periodStats.versesReadCount} verses (${period}) & saved ${bookmarks.length} bookmarks`,
			unlocked: periodStats.versesReadCount >= 1 || bookmarks.length >= 1
		},
		{
			id: "ach_hifz_guardian",
			title: "Hifz Guardian (Juz Amma)",
			desc: `${completedSurahsCount} Surahs completed in Hifz Tracker`,
			unlocked: completedSurahsCount >= 5
		},
		{
			id: "ach_seeker_ilm",
			title: "Seeker of Sacred Knowledge",
			desc: `Completed ${realLessonsCount} Islamic lessons & ${masteredVocabIds.length} Quranic words`,
			unlocked: realLessonsCount >= 1 || masteredVocabIds.length >= 3
		},
		{
			id: "ach_dua_memorizer",
			title: "Hisn al-Muslim Companion",
			desc: `${realDuasSavedCount} verified Duas saved to favorites`,
			unlocked: realDuasSavedCount >= 3
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "pb-[calc(6.75rem+env(safe-area-inset-bottom))] lg:pb-12 bg-[var(--bg-app)] text-[var(--text-primary)] min-h-full overflow-x-clip transition-colors",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlagshipScreenHeader, {
			bannerOpacity: "vibrant",
			title: progressUi.myProgressTitle,
			subtitle: progressUi.myProgressSubtitle,
			rightSlot: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SyncStatusBadge, { compact: true }),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-3 gap-1.5 bg-[#051E13]/80 border border-[#DFB958]/25 p-1 rounded-full",
				children: [
					"Overview",
					"Streak",
					"Achievements"
				].map((tName) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => {
						triggerSelectionHaptic();
						setTab(tName);
					},
					className: `min-h-[38px] py-1.5 rounded-full text-xs font-extrabold transition active:scale-95 ${tab === tName ? "bg-gradient-to-b from-[#FDE073] via-[#F5B935] to-[#E5A31E] text-[#112A1E] shadow-[0_3px_10px_rgba(245,185,53,0.35)]" : "text-emerald-100/90 hover:bg-white/10"}`,
					children: tName
				}, tName))
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "px-4 pt-4 space-y-3.5 max-w-4xl mx-auto",
			children: [
				tab === "Overview" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-4 gap-1 bg-[var(--bg-surface)] p-1 rounded-full border border-[var(--border-subtle)] shadow-2xs",
						children: [
							{
								id: "daily",
								label: "Daily"
							},
							{
								id: "weekly",
								label: "Weekly"
							},
							{
								id: "monthly",
								label: "Monthly"
							},
							{
								id: "all_time",
								label: "All-Time"
							}
						].map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setPeriod(p.id),
							className: `py-1.5 rounded-full text-[11px] font-extrabold transition ${period === p.id ? "bg-[#14532D] text-white shadow-2xs" : "text-[var(--text-secondary)]"}`,
							children: p.label
						}, p.id))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-3xl bg-[var(--bg-surface)] p-5 shadow-xs border border-[var(--border-subtle)] space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-sm font-extrabold text-[var(--text-primary)]",
									children: "Your Learning Journey"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[11px] font-bold text-emerald-800 dark:text-emerald-200 bg-emerald-50 dark:bg-emerald-900/40 px-2.5 py-0.5 rounded-full",
									children: [streakDetails.activeDateKeys.length, " Active Day(s)"]
								})]
							}),
							(() => {
								const pct = Math.min(100, Math.round(realLessonsCount / Math.max(1, ISLAMIC_LESSONS.length) * 100));
								const radius = 56;
								const circumference = 2 * Math.PI * radius;
								const dashOffset = circumference - circumference * Math.max(pct, 3) / 100;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-col sm:flex-row items-center justify-center gap-5 py-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "relative w-36 h-36 flex items-center justify-center shrink-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
											className: "w-36 h-36 -rotate-90",
											viewBox: "0 0 132 132",
											"aria-hidden": "true",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
													id: "ilmizoProgressGrad",
													x1: "0%",
													y1: "0%",
													x2: "100%",
													y2: "100%",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
															offset: "0%",
															stopColor: "#14532D"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
															offset: "55%",
															stopColor: "#22C55E"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
															offset: "100%",
															stopColor: "#F59E0B"
														})
													]
												}) }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
													cx: "66",
													cy: "66",
													r: radius,
													fill: "none",
													stroke: "currentColor",
													strokeWidth: "11",
													className: "text-emerald-950/10 dark:text-white/10"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
													cx: "66",
													cy: "66",
													r: radius,
													fill: "none",
													stroke: "url(#ilmizoProgressGrad)",
													strokeWidth: "11",
													strokeLinecap: "round",
													strokeDasharray: circumference,
													strokeDashoffset: dashOffset,
													className: "transition-all duration-500"
												})
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "absolute inset-0 flex flex-col items-center justify-center text-center",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-2xl font-extrabold text-[var(--text-primary)] tabular-nums leading-none",
												children: [pct, "%"]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[11px] font-bold text-[var(--text-secondary)] mt-1",
												children: "Overall"
											})]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-center sm:text-left space-y-1.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs font-extrabold text-[#14532D] dark:text-amber-300 uppercase tracking-wider",
												children: "Curriculum Progress"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-base font-extrabold text-[var(--text-primary)] tabular-nums",
												children: [
													realLessonsCount,
													" of ",
													ISLAMIC_LESSONS.length,
													" Lessons Completed"
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-xs text-[var(--text-secondary)]",
												children: [
													streakDetails.currentStreakDays,
													"-day active streak · ",
													masteredVocabIds.length,
													" Quranic words mastered"
												]
											})
										]
									})]
								});
							})(),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-3 gap-2 text-center bg-[var(--bg-elevated)] rounded-2xl p-2.5 border border-[var(--border-subtle)]",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-base font-extrabold text-[#14532D] dark:text-emerald-300 tabular-nums",
										children: periodStats.versesReadCount
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] font-bold text-[var(--text-secondary)]",
										children: "Verses Read"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-base font-extrabold text-[#14532D] dark:text-emerald-300 tabular-nums",
										children: periodStats.hifzRevisionsCount
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] font-bold text-[var(--text-secondary)]",
										children: "Hifz Reviews"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-base font-extrabold text-[#14532D] dark:text-emerald-300 tabular-nums",
										children: periodStats.prayersCompletedCount
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] font-bold text-[var(--text-secondary)]",
										children: "Prayers Logged"
									})] })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between mb-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-bold text-[var(--text-primary)]",
									children: "Last 7 Days (Recorded Activity)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] text-[var(--text-muted)]",
									children: ["Quran words mastered: ", masteredVocabIds.length]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-7 gap-2 items-end h-24 pt-2 px-2",
								children: weeklyBars.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-col items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: `w-4 rounded-md transition-all ${b.prayedCount + b.eventsOnDay > 0 ? "bg-[#14532D] dark:bg-emerald-400" : "bg-slate-200 dark:bg-emerald-950"}`,
										style: { height: `${b.h}px` },
										title: `${b.day}: ${b.prayedCount} prayers, ${b.eventsOnDay} learning events`
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[11px] font-semibold text-[var(--text-muted)]",
										children: b.day
									})]
								}, b.key))
							})] })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-3 gap-2.5 text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl bg-[var(--bg-surface)] p-3.5 shadow-2xs border border-[var(--border-subtle)]",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-2xl font-extrabold text-[var(--text-primary)] tabular-nums",
										children: completedSurahsCount
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-bold text-[var(--text-secondary)] mt-0.5",
										children: "Surahs"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[11px] text-[var(--text-muted)]",
										children: [
											"Memorized (",
											recentlyOpenedSurahs.length,
											" opened)"
										]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl bg-[var(--bg-surface)] p-3.5 shadow-2xs border border-[var(--border-subtle)]",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-2xl font-extrabold text-[var(--text-primary)] tabular-nums",
										children: realDuasSavedCount
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-bold text-[var(--text-secondary)] mt-0.5",
										children: "Duas"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-[var(--text-muted)]",
										children: "Saved"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl bg-[var(--bg-surface)] p-3.5 shadow-2xs border border-[var(--border-subtle)]",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-2xl font-extrabold text-[var(--text-primary)] tabular-nums",
										children: realQuizzesCount
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-bold text-[var(--text-secondary)] mt-0.5",
										children: "Quizzes"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-[var(--text-muted)]",
										children: "Completed"
									})
								]
							})
						]
					})
				] }),
				tab === "Streak" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-3xl bg-[var(--bg-surface)] p-5 shadow-xs border border-[var(--border-subtle)] space-y-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-bold text-[var(--text-secondary)]",
								children: "Current Learning Streak"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-3xl font-extrabold text-[var(--text-primary)] tabular-nums mt-0.5",
								children: [
									streakDetails.currentStreakDays,
									" Day",
									streakDetails.currentStreakDays === 1 ? "" : "s"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-[var(--text-secondary)] mt-0.5",
								children: [
									"Longest Streak: ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
										className: "text-[var(--text-primary)]",
										children: [streakDetails.longestStreakDays, "d"]
									}),
									" · Today:",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "text-emerald-700 dark:text-emerald-300",
										children: streakDetails.isTodayActive ? "Active ✓" : "Not yet logged"
									})
								]
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(InfoDisclosure, {
								label: "Streak Rule",
								sheetTitle: "Streak & Local Timezone Rule",
								sheetSubtitle: "How Ilmizo records your daily consistency",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
									"A calendar day (",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "YYYY-MM-DD" }),
									" in your local device timezone) counts as active when you read a Quran verse, complete a Hifz revision, log a Salah prayer, finish a lesson, or submit a quiz."
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Merely opening a Surah list or browsing without reading does not count. Missing a full local calendar day resets the current streak to 0." })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-11 h-11 rounded-2xl bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300 flex items-center justify-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-5 h-5" })
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-7 gap-1.5 pt-1",
						children: weeklyBars.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-2 text-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] font-bold text-[var(--text-muted)]",
								children: b.day
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs font-extrabold text-[#14532D] dark:text-emerald-300 mt-1 tabular-nums",
								children: [b.prayedCount, "/5"]
							})]
						}, b.key))
					})]
				}),
				tab === "Achievements" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-2.5",
					children: adultAchievements.map((ach) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `rounded-2xl p-4 border flex items-center justify-between gap-3 ${ach.unlocked ? "bg-[var(--bg-surface)] border-[var(--border-subtle)] shadow-2xs" : "bg-[var(--bg-elevated)] border-[var(--border-subtle)] opacity-75"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: `w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 ${ach.unlocked ? "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300" : "bg-slate-200 dark:bg-emerald-950 text-[var(--text-muted)]"}`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { className: "w-5 h-5" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-sm font-extrabold text-[var(--text-primary)]",
								children: ach.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-[var(--text-secondary)] mt-0.5",
								children: ach.desc
							})] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: `text-[11px] font-extrabold px-2.5 py-1 rounded-full shrink-0 ${ach.unlocked ? "bg-emerald-100 dark:bg-emerald-900/50 text-[#14532D] dark:text-emerald-200" : "bg-[var(--bg-surface)] text-[var(--text-muted)] border border-[var(--border-subtle)]"}`,
							children: ach.unlocked ? "Earned" : "In Progress"
						})]
					}, ach.id))
				})
			]
		})]
	});
};
var AdultQiblaScreen = () => {
	const { setAdultRoute, user, updateUser } = useIlmizo();
	const { language } = useTranslation();
	const qiblaUi = getDeepUiCopy(language);
	const [selectedCity, setSelectedCity] = (0, import_react.useState)(user.city || "Jamshedpur");
	const [gpsStatus, setGpsStatus] = (0, import_react.useState)(null);
	const [liveBearing, setLiveBearing] = (0, import_react.useState)(null);
	const [deviceHeading, setDeviceHeading] = (0, import_react.useState)(0);
	const [sensorActive, setSensorActive] = (0, import_react.useState)(false);
	const [showAlignmentDetails, setShowAlignmentDetails] = (0, import_react.useState)(false);
	const cityBearings = {
		Jamshedpur: {
			bearing: 278,
			dir: "278° WNW",
			distKm: 4720,
			lat: 22.8046,
			lon: 86.2029
		},
		"New Delhi": {
			bearing: 266,
			dir: "266° W",
			distKm: 3815,
			lat: 28.6139,
			lon: 77.209
		},
		Mumbai: {
			bearing: 280,
			dir: "280° WNW",
			distKm: 3520,
			lat: 19.076,
			lon: 72.8777
		},
		London: {
			bearing: 119,
			dir: "119° ESE",
			distKm: 4790,
			lat: 51.5072,
			lon: -.1276
		},
		Istanbul: {
			bearing: 151,
			dir: "151° SSE",
			distKm: 2400,
			lat: 41.0082,
			lon: 28.9784
		}
	};
	(0, import_react.useEffect)(() => {
		const handleOrientation = (e) => {
			const webkitCompass = e.webkitCompassHeading;
			if (typeof webkitCompass === "number") {
				setDeviceHeading(Math.round(webkitCompass));
				setSensorActive(true);
			} else if (typeof e.alpha === "number") {
				setDeviceHeading(Math.round((360 - e.alpha) % 360));
				setSensorActive(true);
			}
		};
		window.addEventListener("deviceorientation", handleOrientation, true);
		return () => {
			window.removeEventListener("deviceorientation", handleOrientation, true);
		};
	}, []);
	const requestCompassSensor = async () => {
		const DOEvent = window.DeviceOrientationEvent;
		if (DOEvent && typeof DOEvent.requestPermission === "function") try {
			if (await DOEvent.requestPermission() === "granted") setGpsStatus("Compass permission granted. Rotate your device to receive live heading events.");
			else setGpsStatus("Compass permission denied; use interactive dial slider below.");
		} catch {
			setGpsStatus("Compass sensor permission denied; use interactive dial slider below.");
		}
		else setGpsStatus("Rotate your phone (if equipped with a magnetometer) or drag the compass heading slider below.");
	};
	const handleUseLiveGps = () => {
		if (!("geolocation" in navigator)) {
			setGpsStatus("Geolocation is not supported by this browser. Using selected city preset.");
			return;
		}
		setGpsStatus("Requesting GPS coordinates...");
		navigator.geolocation.getCurrentPosition((pos) => {
			const res = computeQiblaFromCoords(pos.coords.latitude, pos.coords.longitude);
			setLiveBearing(res);
			setSelectedCity("Live GPS");
			setGpsStatus(`Calibrated from live GPS (${pos.coords.latitude.toFixed(2)}°, ${pos.coords.longitude.toFixed(2)}°)`);
		}, () => {
			setGpsStatus("Location permission declined or unavailable. Using selected city preset.");
		}, { timeout: 6e3 });
	};
	const info = liveBearing || cityBearings[selectedCity] || {
		bearing: 142,
		dir: "142° SE",
		distKm: 4720
	};
	const relativeNeedleRotation = (info.bearing - deviceHeading + 360) % 360;
	const isAlignedWithQibla = Math.min(Math.abs(info.bearing - deviceHeading), 360 - Math.abs(info.bearing - deviceHeading)) <= 6;
	const prevQiblaAlignedRef = (0, import_react.useRef)(false);
	(0, import_react.useEffect)(() => {
		if (isAlignedWithQibla && !prevQiblaAlignedRef.current) {
			triggerSuccessHaptic();
			playGentleCelebrationChime("star");
		}
		prevQiblaAlignedRef.current = isAlignedWithQibla;
	}, [isAlignedWithQibla]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "pb-[calc(6.75rem+env(safe-area-inset-bottom))] lg:pb-12 bg-[var(--bg-app)] text-[var(--text-primary)] min-h-full overflow-x-clip transition-colors",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlagshipScreenHeader, {
			bannerOpacity: "vibrant",
			title: qiblaUi.qiblaTitle,
			subtitle: qiblaUi.qiblaSubtitle,
			rightSlot: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => {
					triggerSelectionHaptic();
					handleUseLiveGps();
				},
				className: "min-w-[44px] min-h-[44px] w-11 h-11 rounded-full bg-[#082B1B]/75 border border-[#DFB958]/70 hover:bg-white/10 text-[#FDE68A] flex items-center justify-center active:scale-95 transition",
				title: "Calibrate from Live GPS",
				"aria-label": "Calibrate Qibla from Live GPS",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocateFixed, { className: "w-4 h-4" })
			}),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WorshipHubTabs, {
				activeRoute: "qibla",
				onSelectRoute: setAdultRoute,
				variant: "dark"
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "px-4 pt-4 space-y-3.5 max-w-4xl mx-auto",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					"aria-label": "Qibla Compass Dial",
					className: "rounded-[24px] bg-[var(--bg-surface)] border border-[#E5E5D8] dark:border-[var(--border-subtle)] p-3.5 shadow-[0_6px_22px_rgba(18,52,32,0.08)] dark:shadow-none space-y-3.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative overflow-hidden rounded-[20px] bg-[#0B2E1E] border border-[#C6DFB8]/50 dark:border-emerald-800/60 h-[268px] sm:h-[300px]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: "/assets/illustrations/adult_qibla_compass.webp",
								alt: "3D Kaaba Qibla Compass",
								loading: "lazy",
								decoding: "async",
								className: "absolute inset-0 w-full h-full object-cover object-center"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-b from-[#072215]/35 via-transparent to-[#072215]/55 pointer-events-none" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "absolute inset-0 flex items-center justify-center pointer-events-none",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: `w-48 h-48 sm:w-52 sm:h-52 rounded-full border-2 transition-all duration-300 flex items-center justify-center relative ${isAlignedWithQibla ? "border-emerald-400 shadow-[0_0_32px_rgba(52,211,153,0.75)]" : "border-amber-300/60"}`,
									style: { transform: `rotate(${relativeNeedleRotation}deg)` },
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "absolute -top-3.5 left-1/2 -translate-x-1/2 flex flex-col items-center",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: `px-2.5 py-0.5 rounded-full text-[11px] font-extrabold uppercase tracking-wider shadow-md border ${isAlignedWithQibla ? "bg-emerald-400 text-emerald-950 border-white" : "bg-gradient-to-b from-[#FDE073] to-[#F5B935] text-[#112A1E] border-amber-100"}`,
											children: isAlignedWithQibla ? "Aligned" : "Qibla"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `w-0 h-0 border-l-[7px] border-l-transparent border-r-[7px] border-r-transparent border-b-[11px] ${isAlignedWithQibla ? "border-b-emerald-400" : "border-b-amber-400"}` })]
									})
								})
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-center space-y-1.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-center gap-2 flex-wrap",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "inline-flex items-center justify-center rounded-[14px] bg-[#D6E9C9] dark:bg-emerald-900/60 border border-[#C3DFB2] dark:border-emerald-700/50 px-4 py-1.5 text-[22px] font-extrabold tracking-tight text-[#112A1E] dark:text-[#FDE68A] tabular-nums",
									children: info.dir
								}), isAlignedWithQibla && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "px-3 py-1 rounded-full bg-gradient-to-r from-[#14532D] to-[#166534] border border-[#F5B921]/70 text-[#FDE68A] text-xs font-extrabold shadow-sm",
									children: "Locked on Qibla ✓"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs font-semibold text-[#3B5446] dark:text-emerald-100/85 leading-snug",
								children: [
									"From ",
									selectedCity,
									" · ",
									info.distKm.toLocaleString(),
									" km to Makkah"
								]
							}),
							gpsStatus && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-bold text-[#14532D] dark:text-emerald-200 bg-[#EAF4E2] dark:bg-emerald-900/40 border border-[#C6DFB8] dark:border-emerald-700/40 rounded-2xl px-3.5 py-2 text-left leading-snug",
								children: gpsStatus
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-[22px] bg-[var(--bg-surface)] px-4 py-3.5 border border-[#E5E5D8] dark:border-[var(--border-subtle)] shadow-[0_4px_14px_rgba(18,52,32,0.05)] dark:shadow-none space-y-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-2 text-xs font-bold text-[var(--text-secondary)]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"Phone Heading:",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
								className: "text-[var(--text-primary)] tabular-nums",
								children: [deviceHeading, "°"]
							}),
							sensorActive ? " (Sensor Live)" : ""
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								triggerSuccessHaptic();
								setDeviceHeading(info.bearing);
							},
							className: "min-h-[36px] px-3 rounded-full bg-[#EAF4E2] dark:bg-emerald-900/50 border border-[#C3DFB2] dark:border-emerald-700/50 text-xs font-extrabold text-[#14532D] dark:text-[#FDE68A] whitespace-nowrap active:scale-95 transition",
							children: [
								"Snap to ",
								info.bearing,
								"°"
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "range",
						min: 0,
						max: 359,
						value: deviceHeading,
						onChange: (e) => setDeviceHeading(Number(e.target.value)),
						"aria-label": "Rotate Compass Heading",
						className: "w-full accent-[#14532D] dark:accent-amber-400 cursor-pointer h-2"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap justify-center gap-2",
					children: Object.keys(cityBearings).map((city) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => {
							triggerSelectionHaptic();
							setLiveBearing(null);
							setSelectedCity(city);
							updateUser({ city });
							setGpsStatus(null);
						},
						className: `min-h-[40px] px-3.5 py-1.5 rounded-full text-xs font-extrabold transition active:scale-95 ${selectedCity === city ? "bg-[#14532D] text-white shadow-xs" : "bg-[var(--bg-surface)] border border-[#E5E5D8] dark:border-[var(--border-subtle)] text-[#2B4536] dark:text-emerald-100/85"}`,
						children: city
					}, city))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-1 min-[350px]:grid-cols-2 gap-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => {
							triggerSelectionHaptic();
							handleUseLiveGps();
							requestCompassSensor();
						},
						className: "min-h-[46px] px-4 py-2.5 rounded-full bg-[var(--bg-surface)] border border-[#BFD8B6] dark:border-[var(--border-subtle)] text-[#14532D] dark:text-emerald-200 font-extrabold text-xs shadow-xs inline-flex items-center justify-center gap-1.5 active:scale-95 transition",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocateFixed, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Use GPS & Compass" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => {
							triggerSelectionHaptic();
							setShowAlignmentDetails(!showAlignmentDetails);
						},
						className: "min-h-[46px] px-4 py-2.5 rounded-full bg-gradient-to-b from-[#175B32] to-[#0D3D20] text-white font-extrabold text-xs shadow-[0_3px_10px_rgba(20,83,45,0.28)] inline-flex items-center justify-center gap-1.5 active:scale-95 transition",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: showAlignmentDetails ? "Hide Map Info" : "View Map Details" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "w-4 h-4 shrink-0" })]
					})]
				}),
				showAlignmentDetails && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-[22px] bg-[var(--bg-surface)] p-4 border border-[#E5E5D8] dark:border-[var(--border-subtle)] text-left text-xs space-y-2 shadow-[0_4px_14px_rgba(18,52,32,0.05)] dark:shadow-none",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-extrabold text-[var(--text-primary)]",
							children: "Great-Circle Qibla Vector to Al-Masjid al-Haram"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-[var(--text-secondary)] leading-relaxed",
							children: [
								"Target: Holy Kaaba (21.4225° N, 39.8262° E) · Bearing:",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
									className: "tabular-nums text-[var(--text-primary)]",
									children: [info.bearing, "°"]
								}),
								" clockwise from True North."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-[var(--text-muted)]",
							children: [
								"Sensor Mode:",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "text-[var(--text-primary)]",
									children: sensorActive ? "Live Hardware Magnetometer Active" : "Manual Heading Dial / Static Bearing"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: "https://www.google.com/maps/dir/?api=1&destination=21.4225,39.8262",
							target: "_blank",
							rel: "noopener noreferrer",
							className: "inline-flex items-center gap-1.5 text-xs font-extrabold text-[#14532D] dark:text-[#FDE68A] underline pt-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Open Holy Kaaba in External Google Maps" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "w-3.5 h-3.5" })]
						})
					]
				})
			]
		})]
	});
};
var AdultTasbihScreen = () => {
	const { setAdultRoute, user, updateUser, incrementTasbih, resetTasbih, setActiveDhikr } = useIlmizo();
	const { language } = useTranslation();
	const tasbihUi = getDeepUiCopy(language);
	const [tab, setTab] = (0, import_react.useState)("Counter");
	const [targetGoal, setTargetGoal] = (0, import_react.useState)(33);
	const [confirmReset, setConfirmReset] = (0, import_react.useState)(false);
	const [milestoneNotice, setMilestoneNotice] = (0, import_react.useState)(null);
	const milestoneTimerRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		return () => {
			if (milestoneTimerRef.current) window.clearTimeout(milestoneTimerRef.current);
		};
	}, []);
	const showMilestone = (msg) => {
		setMilestoneNotice(msg);
		if (milestoneTimerRef.current) window.clearTimeout(milestoneTimerRef.current);
		milestoneTimerRef.current = window.setTimeout(() => setMilestoneNotice(null), 3200);
	};
	const dhikrList = [
		{
			arabic: "سُبْحَانَ اللَّهِ",
			translit: "SubhanAllah",
			meaning: "Glory be to Allah",
			target: 33
		},
		{
			arabic: "الْحَمْدُ لِلَّهِ",
			translit: "Alhamdulillah",
			meaning: "All praise is due to Allah",
			target: 33
		},
		{
			arabic: "اللَّهُ أَكْبَرُ",
			translit: "Allahu Akbar",
			meaning: "Allah is the Greatest",
			target: 34
		},
		{
			arabic: "أَسْتَغْفِرُ اللَّهَ",
			translit: "Astaghfirullah",
			meaning: "I seek forgiveness from Allah",
			target: 100
		},
		{
			arabic: "اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ",
			translit: "Salawat",
			meaning: "O Allah, send blessings upon Muhammad ﷺ",
			target: 100
		},
		{
			arabic: "لَا إِلَٰهَ إِلَّا اللَّهُ",
			translit: "La ilaha illallah",
			meaning: "There is no deity worthy of worship except Allah",
			target: 100
		}
	];
	const activeIndex = user.activeDhikrIndex < dhikrList.length ? user.activeDhikrIndex : 0;
	const activeDhikr = dhikrList[activeIndex] || dhikrList[0];
	const handleTapCounter = () => {
		setConfirmReset(false);
		const activeTarget = tab === "Guided" ? activeDhikr.target : targetGoal;
		const nextVal = user.tasbihCount + 1;
		if (nextVal >= activeTarget) triggerSuccessHaptic();
		else triggerLightHaptic();
		if ("vibrate" in navigator) try {
			navigator.vibrate(nextVal >= activeTarget ? [
				20,
				40,
				20
			] : 18);
		} catch {}
		incrementTasbih();
		if (tab === "Guided" && nextVal >= activeDhikr.target) {
			const guidedIdx = activeIndex < 3 ? activeIndex : 0;
			const nextIdx = (guidedIdx + 1) % 3;
			showMilestone(guidedIdx === 2 ? "MashaAllah! Completed full Tasbihat Fatima (33 · 33 · 34)." : `${activeDhikr.translit} (${activeDhikr.target}) complete · Next: ${dhikrList[nextIdx].translit}`);
			setActiveDhikr(nextIdx);
			resetTasbih();
		} else if (nextVal === activeTarget) showMilestone(`Alhamdulillah! Completed ${activeTarget}x ${activeDhikr.translit}.`);
	};
	const handleUndoTap = () => {
		if (user.tasbihCount <= 0) return;
		triggerLightHaptic();
		setConfirmReset(false);
		updateUser({
			tasbihCount: Math.max(0, user.tasbihCount - 1),
			tasbihTotal: Math.max(0, user.tasbihTotal - 1)
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "pb-[calc(6.75rem+env(safe-area-inset-bottom))] lg:pb-12 bg-[var(--bg-app)] text-[var(--text-primary)] min-h-full overflow-x-clip transition-colors",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(FlagshipScreenHeader, {
			bannerOpacity: "vibrant",
			title: tasbihUi.tasbihTitle,
			subtitle: tasbihUi.tasbihSubtitle,
			rightSlot: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "min-h-[36px] px-2.5 rounded-full bg-[#082B1B]/75 border border-[#DFB958]/70 flex items-center justify-center text-[11px] font-extrabold text-[#FDE68A] tabular-nums whitespace-nowrap",
				children: user.tasbihTotal
			}),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WorshipHubTabs, {
				activeRoute: "tasbih",
				onSelectRoute: setAdultRoute,
				variant: "dark"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-3 gap-1.5 bg-[#051E13]/80 border border-[#DFB958]/25 p-1 rounded-full",
				children: [
					"Counter",
					"Guided",
					"Benefits"
				].map((tName) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => {
						triggerSelectionHaptic();
						setTab(tName);
						if (tName === "Guided" && activeIndex >= 3) setActiveDhikr(0);
					},
					className: `min-h-[36px] py-1.5 rounded-full text-xs font-extrabold transition active:scale-95 ${tab === tName ? "bg-gradient-to-b from-[#FDE073] via-[#F5B935] to-[#E5A31E] text-[#112A1E] shadow-[0_3px_10px_rgba(245,185,53,0.35)]" : "text-emerald-100/90 hover:bg-white/10"}`,
					children: tName
				}, tName))
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "px-4 pt-4 text-center space-y-3.5 max-w-4xl mx-auto",
			children: tab === "Benefits" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-[24px] bg-[var(--bg-surface)] p-5 shadow-[0_4px_14px_rgba(18,52,32,0.06)] dark:shadow-none border border-[#E5E5D8] dark:border-[var(--border-subtle)] text-left space-y-2.5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-base font-extrabold text-[var(--text-primary)]",
						children: "Virtues of Tasbihat Fatima"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-[var(--text-secondary)] leading-relaxed",
						children: "Glorifying Allah 33 times (SubhanAllah), praising Him 33 times (Alhamdulillah), and magnifying Him 34 times (Allahu Akbar) after every obligatory prayer brings forgiveness of sins even if they are like the foam of the sea."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VerifiedSourceFooter, {
						source: "Sahih Muslim 597",
						reference: "Book of Prayer"
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				milestoneNotice && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					role: "status",
					"aria-live": "polite",
					className: "rounded-2xl bg-[#14532D] text-white border border-[#DFB958]/60 px-4 py-2.5 text-xs font-extrabold flex items-center justify-center gap-2 shadow-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 text-[#FDE68A] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: milestoneNotice })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative overflow-hidden rounded-[24px] bg-gradient-to-br from-[#0B2E1F] via-[#14532D] to-[#0F3826] border border-[#D4AF37]/45 px-5 py-4 text-white shadow-[0_6px_22px_rgba(11,46,31,0.2)] space-y-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							"aria-hidden": "true",
							className: "pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 w-40 h-40 rounded-full bg-amber-400/15 blur-2xl"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-arabic text-3xl text-[#FDE68A] font-bold drop-shadow-xs relative",
							children: activeDhikr.arabic
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-extrabold text-white relative",
							children: activeDhikr.translit
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-emerald-100/85 relative",
							children: activeDhikr.meaning
						})
					]
				}),
				tab === "Guided" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-center gap-2 text-xs font-bold text-[var(--text-secondary)] tabular-nums",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: activeIndex === 0 ? "text-[#14532D] dark:text-amber-300 font-extrabold" : "",
							children: "1. SubhanAllah 33"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"aria-hidden": "true",
							children: "·"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: activeIndex === 1 ? "text-[#14532D] dark:text-amber-300 font-extrabold" : "",
							children: "2. Alhamdulillah 33"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"aria-hidden": "true",
							children: "·"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: activeIndex === 2 ? "text-[#14532D] dark:text-amber-300 font-extrabold" : "",
							children: "3. Allahu Akbar 34"
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex items-center justify-center gap-1.5 flex-wrap",
					children: [
						33,
						99,
						100,
						1e3
					].map((goal) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => {
							triggerSelectionHaptic();
							setTargetGoal(goal);
						},
						className: `min-h-[38px] px-3.5 py-1 rounded-full text-xs font-extrabold tabular-nums transition active:scale-95 ${targetGoal === goal ? "bg-[#14532D] text-white shadow-xs" : "bg-[var(--bg-surface)] border border-[#E5E5D8] dark:border-[var(--border-subtle)] text-[#2B4536] dark:text-emerald-100/85"}`,
						children: ["Target: ", goal]
					}, goal))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					onClick: handleTapCounter,
					role: "button",
					tabIndex: 0,
					onKeyDown: (e) => {
						if (e.key === " " || e.key === "Enter") {
							e.preventDefault();
							handleTapCounter();
						}
					},
					"aria-label": `Tap anywhere to count ${activeDhikr.translit}`,
					className: "rounded-[28px] bg-[var(--bg-surface)] border border-[#E5E5D8] dark:border-[var(--border-subtle)] py-4 px-4 shadow-2xs flex flex-col items-center justify-center gap-2 cursor-pointer select-none active:scale-[0.99] transition",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						onClick: (e) => {
							e.stopPropagation();
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TasbihTapRing, {
							count: user.tasbihCount,
							target: tab === "Guided" ? activeDhikr.target : targetGoal,
							onTap: handleTapCounter
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs font-semibold text-[var(--text-muted)]",
						children: ["Tap anywhere on this pad to count · Total today: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "tabular-nums font-extrabold text-[var(--text-primary)]",
							children: user.tasbihTotal
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex items-center justify-center gap-2 flex-wrap",
					children: confirmReset ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => {
							triggerLightHaptic();
							resetTasbih();
							setConfirmReset(false);
						},
						className: "min-h-[44px] px-5 py-2 rounded-full bg-rose-600 text-white font-extrabold text-xs shadow-xs active:scale-95 transition",
						children: "Confirm Reset to 0"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setConfirmReset(false),
						className: "min-h-[44px] px-4 py-2 rounded-full bg-[var(--bg-surface)] border border-[#E5E5D8] dark:border-[var(--border-subtle)] text-[var(--text-secondary)] font-extrabold text-xs active:scale-95 transition",
						children: "Cancel"
					})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						disabled: user.tasbihCount <= 0,
						onClick: handleUndoTap,
						className: "min-h-[44px] px-4 py-2 rounded-full bg-[var(--bg-surface)] border border-[#E5E5D8] dark:border-[var(--border-subtle)] text-[var(--text-primary)] disabled:opacity-35 font-extrabold text-xs inline-flex items-center gap-1.5 active:scale-95 transition tabular-nums",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Undo -1" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => {
							triggerSelectionHaptic();
							setConfirmReset(true);
						},
						className: "min-h-[44px] px-6 py-2 rounded-full bg-[#F3F8EE] dark:bg-amber-500/20 border border-[#B5D6A8] dark:border-amber-400/50 text-[#14532D] dark:text-[#FDE68A] font-extrabold text-xs shadow-xs inline-flex items-center gap-1.5 active:scale-95 transition",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Reset Counter" })]
					})] })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2 pt-1 text-left",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-extrabold text-[var(--text-secondary)] px-1",
						children: "Sunnah Dhikr Presets"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-3 gap-2 sm:gap-2.5",
						children: dhikrList.map((d, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								triggerSelectionHaptic();
								setActiveDhikr(idx);
								setTargetGoal(d.target);
								if (idx >= 3 && tab === "Guided") setTab("Counter");
							},
							className: `min-h-[72px] rounded-[20px] px-1.5 py-3 border text-center transition active:scale-[0.97] ${activeIndex === idx ? "bg-gradient-to-b from-[#E1F3D4] to-[#D6ECC5] dark:from-[#123B26] dark:to-[#0C2919] border-[#96CB88] dark:border-emerald-500/60 shadow-xs" : "bg-[var(--bg-surface)] border-[#E5E5D8] dark:border-[var(--border-subtle)]"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-lg font-extrabold text-[#112A1E] dark:text-white tabular-nums leading-none",
								children: d.target
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] min-[390px]:text-xs font-extrabold tracking-[-0.015em] text-[#284234] dark:text-emerald-100/90 mt-1.5 leading-tight truncate px-0.5",
								children: d.translit
							})]
						}, d.translit))
					})]
				})
			] })
		})]
	});
};
var AdultCalendarScreen = () => {
	const { setAdultRoute, user, updateUser } = useIlmizo();
	const { language } = useTranslation();
	const calendarUi = getDeepUiCopy(language);
	const [selectedSection, setSelectedSection] = (0, import_react.useState)("events");
	const hijriToday = computeHijriDate(/* @__PURE__ */ new Date(), user.hijriAdjustmentDays || 0);
	const [monthIdx, setMonthIdx] = (0, import_react.useState)(() => Math.max(0, Math.min(11, hijriToday.monthNumber - 1)));
	const [selectedHijriDay, setSelectedHijriDay] = (0, import_react.useState)(hijriToday.day);
	const hijriMonths = [
		{
			name: `Muharram ${hijriToday.year} AH`,
			greg: "Month 1 · Sacred Month",
			event: "1st Muharram (Islamic New Year) & 10th Muharram (Day of Ashura)"
		},
		{
			name: `Safar ${hijriToday.year} AH`,
			greg: "Month 2",
			event: "Ayyam al-Beed (13th, 14th, 15th White Days Fasting)"
		},
		{
			name: `Rabi’ al-Awwal ${hijriToday.year} AH`,
			greg: "Month 3",
			event: "Prophetic Seerah Reflections & Hijrah Arrival in Madinah"
		},
		{
			name: `Rabi’ al-Thani ${hijriToday.year} AH`,
			greg: "Month 4",
			event: "Ayyam al-Beed Sunnah Fasting (13th–15th Rabi’ al-Thani)"
		},
		{
			name: `Jumada al-Ula ${hijriToday.year} AH`,
			greg: "Month 5",
			event: "White Days & Monday/Thursday Sunnah Fasts"
		},
		{
			name: `Jumada al-Akhirah ${hijriToday.year} AH`,
			greg: "Month 6",
			event: "Mid-Year Hijri Reflection & Hifz Review"
		},
		{
			name: `Rajab ${hijriToday.year} AH`,
			greg: "Month 7 · Sacred Month",
			event: "Sacred Month of Allah · Preparation for Ramadan"
		},
		{
			name: `Sha’ban ${hijriToday.year} AH`,
			greg: "Month 8",
			event: "Increased Sunnah Fasting ahead of Blessed Ramadan"
		},
		{
			name: `Ramadan ${hijriToday.year} AH`,
			greg: "Month 9 · Fasting",
			event: "Month of Obligatory Fasting, Quran Revelation & Laylat al-Qadr"
		},
		{
			name: `Shawwal ${hijriToday.year} AH`,
			greg: "Month 10",
			event: "1st Shawwal: Eid al-Fitr & 6 Days of Shawwal Fasting"
		},
		{
			name: `Dhu al-Qa’dah ${hijriToday.year} AH`,
			greg: "Month 11 · Sacred Month",
			event: "Sacred Month · Preparation for Hajj"
		},
		{
			name: `Dhu al-Hijjah ${hijriToday.year} AH`,
			greg: "Month 12 · Sacred Month",
			event: "9th Day of Arafah & 10th Eid al-Adha"
		}
	];
	const activeMonth = hijriMonths[monthIdx] || hijriMonths[0];
	const reminders = user.calendarReminders || {
		whiteDays: true,
		mondayThursday: false,
		ashura: true,
		ramadan: true,
		arafah: true
	};
	const rows = [
		{
			id: "events",
			label: "Islamic Events",
			sub: `${activeMonth.name}: ${activeMonth.event}`
		},
		{
			id: "dates",
			label: "Important Dates (Estimated vs Confirmed)",
			sub: "10th Muharram (Ashura), 1st–30th Ramadan, 1st Shawwal (Eid al-Fitr), 9th Dhu al-Hijjah (Arafah), 10th Dhu al-Hijjah (Eid al-Adha). All future Islamic dates are astronomical/tabular estimates until confirmed by local crescent sighting."
		},
		{
			id: "months",
			label: "Learn about Months",
			sub: "The 4 Sacred Months (Al-Ashhur al-Hurum) are Muharram, Rajab, Dhu al-Qa’dah, and Dhu al-Hijjah (Quran 9:36)."
		},
		{
			id: "reminders",
			label: "In-App Observing Preferences",
			sub: "Toggle your personal observance reminders below (persisted locally on this device; does not schedule background OS push notifications)."
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "pb-[calc(6.75rem+env(safe-area-inset-bottom))] lg:pb-12 bg-[var(--bg-app)] text-[var(--text-primary)] min-h-full overflow-x-clip transition-colors",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlagshipScreenHeader, {
			bannerOpacity: "vibrant",
			title: calendarUi.calendarTitle,
			subtitle: calendarUi.calendarSubtitle,
			rightSlot: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(InfoDisclosure, {
				variant: "dark",
				label: "Note",
				sheetTitle: "Hijri Lunar Date Convention",
				sheetSubtitle: "Umm al-Qura / Tabular Islamic Estimate",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Hijri lunar dates are calculated using the Umm al-Qura / Tabular Islamic convention and may vary by ±1–2 days depending on local crescent moon sighting." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Use the Moon-Sighting Offset controls (-2d to +2d) to match your local Islamic authority." })]
			}),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WorshipHubTabs, {
				activeRoute: "calendar",
				onSelectRoute: setAdultRoute,
				variant: "dark"
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "px-4 pt-4 text-center space-y-3.5 max-w-4xl mx-auto",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-[24px] bg-[var(--bg-surface)] p-3.5 border border-[#E5E5D8] dark:border-[var(--border-subtle)] shadow-[0_6px_22px_rgba(18,52,32,0.08)] dark:shadow-none space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative h-28 sm:h-32 w-full rounded-[18px] overflow-hidden border border-[#D8E5CF] dark:border-emerald-900/60",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: "/assets/illustrations/adult_calendar_mosque.webp",
								alt: "Hijri Mosque",
								loading: "lazy",
								decoding: "async",
								className: "w-full h-full object-cover"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "absolute inset-0 bg-gradient-to-t from-[#072215]/75 via-[#072215]/20 to-transparent flex items-end justify-center pb-2.5 px-3",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-lg sm:text-xl font-extrabold text-white drop-shadow-xs",
									children: hijriToday.formatted
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs font-semibold text-[#3B5446] dark:text-emerald-100/85",
							children: [
								"Gregorian:",
								" ",
								(/* @__PURE__ */ new Date()).toLocaleDateString("en-US", {
									weekday: "short",
									day: "numeric",
									month: "short",
									year: "numeric"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-center gap-1.5 flex-wrap",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-bold text-[var(--text-secondary)]",
								children: "Moon Offset:"
							}), [
								-2,
								-1,
								0,
								1,
								2
							].map((adj) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									triggerSelectionHaptic();
									updateUser({ hijriAdjustmentDays: adj });
								},
								className: `min-h-[36px] min-w-[40px] px-2.5 py-1 rounded-full text-xs font-extrabold tabular-nums transition active:scale-95 ${(user.hijriAdjustmentDays || 0) === adj ? "bg-[#14532D] text-white shadow-xs" : "bg-[var(--bg-elevated)] text-[var(--text-secondary)] border border-[#E5E5D8] dark:border-[var(--border-subtle)]"}`,
								children: adj > 0 ? `+${adj}d` : `${adj}d`
							}, adj))]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-[24px] bg-[var(--bg-surface)] border border-[#E5E5D8] dark:border-[var(--border-subtle)] shadow-[0_4px_14px_rgba(18,52,32,0.06)] dark:shadow-none p-4 space-y-3.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									triggerSelectionHaptic();
									setMonthIdx((i) => i > 0 ? i - 1 : hijriMonths.length - 1);
									setSelectedHijriDay(1);
								},
								className: "min-w-[44px] min-h-[44px] w-11 h-11 rounded-full bg-[#EAF4E2] dark:bg-emerald-900/40 border border-[#D4E6C8] dark:border-emerald-700/40 text-[#14532D] dark:text-[#FDE68A] flex items-center justify-center active:scale-95 transition shrink-0",
								"aria-label": "Previous Hijri Month",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "w-4 h-4" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-base font-extrabold text-[#112A1E] dark:text-white leading-snug",
									children: activeMonth.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-semibold text-[#3B5446] dark:text-emerald-100/80 mt-0.5",
									children: activeMonth.greg
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									triggerSelectionHaptic();
									setMonthIdx((i) => (i + 1) % hijriMonths.length);
									setSelectedHijriDay(1);
								},
								className: "min-w-[44px] min-h-[44px] w-11 h-11 rounded-full bg-[#EAF4E2] dark:bg-emerald-900/40 border border-[#D4E6C8] dark:border-emerald-700/40 text-[#14532D] dark:text-[#FDE68A] flex items-center justify-center active:scale-95 transition shrink-0",
								"aria-label": "Next Hijri Month",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4" })
							})
						]
					}), (() => {
						const viewedMonthNumber = monthIdx + 1;
						const daysInMonth = viewedMonthNumber % 2 === 1 ? 30 : 29;
						const todayWeekday = (/* @__PURE__ */ new Date()).getDay();
						const isCurrentHijriMonth = viewedMonthNumber === hijriToday.monthNumber;
						const firstDayOffset = isCurrentHijriMonth ? ((todayWeekday - (hijriToday.day - 1) % 7) % 7 + 7) % 7 : (monthIdx * 2 + 1) % 7;
						const specialDayLabels = {
							13: "Ayyam al-Beed (White Day Fast)",
							14: "Ayyam al-Beed (White Day Fast)",
							15: "Ayyam al-Beed (White Day Fast)"
						};
						if (viewedMonthNumber === 1) {
							specialDayLabels[1] = "Islamic New Year (1st Muharram)";
							specialDayLabels[10] = "Day of Ashura (10th Muharram)";
						} else if (viewedMonthNumber === 9) {
							specialDayLabels[1] = "Beginning of Blessed Ramadan";
							specialDayLabels[27] = "27th Night of Ramadan (Seek Laylat al-Qadr)";
						} else if (viewedMonthNumber === 10) specialDayLabels[1] = "Eid al-Fitr (1st Shawwal)";
						else if (viewedMonthNumber === 12) {
							specialDayLabels[9] = "Day of Arafah (9th Dhu al-Hijjah)";
							specialDayLabels[10] = "Eid al-Adha (10th Dhu al-Hijjah)";
						}
						const cells = [...Array.from({ length: firstDayOffset }, () => null), ...Array.from({ length: daysInMonth }, (_, i) => i + 1)];
						const activeDayNote = specialDayLabels[selectedHijriDay];
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-7 gap-1 text-[11px] font-bold text-[var(--text-muted)]",
									children: [
										"Sun",
										"Mon",
										"Tue",
										"Wed",
										"Thu",
										"Fri",
										"Sat"
									].map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: `py-1 ${d === "Fri" ? "text-[#14532D] dark:text-[#FDE68A]" : ""}`,
										children: d
									}, d))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-7 gap-1",
									children: cells.map((dayNum, idx) => {
										if (dayNum === null) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-10" }, `empty-${idx}`);
										const isTodayCell = isCurrentHijriMonth && dayNum === hijriToday.day;
										const isSelectedCell = dayNum === selectedHijriDay;
										const hasSpecialEvent = Boolean(specialDayLabels[dayNum]);
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => {
												triggerLightHaptic();
												setSelectedHijriDay(dayNum);
											},
											className: `h-10 rounded-xl flex flex-col items-center justify-center relative text-xs font-extrabold tabular-nums transition ${isTodayCell ? "bg-gradient-to-br from-[#14532D] to-[#16A34A] text-white ring-2 ring-amber-400 shadow-xs" : isSelectedCell ? "bg-[#DDF0CE] dark:bg-emerald-900/60 text-[#112A1E] dark:text-[#FDE68A] border border-[#96CB88] dark:border-emerald-500/60" : "text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]"}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: dayNum }), hasSpecialEvent && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `w-1.5 h-1.5 rounded-full mt-0.5 ${isTodayCell ? "bg-amber-300" : "bg-[#F59E0B]"}` })]
										}, dayNum);
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-2xl bg-[#F3F8EE] dark:bg-[var(--bg-elevated)] border border-[#D4E6C8] dark:border-[var(--border-subtle)] px-3.5 py-2.5 text-left flex items-start justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0 flex-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs font-extrabold text-[#112A1E] dark:text-white tabular-nums",
											children: [
												selectedHijriDay,
												" ",
												activeMonth.name
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11.5px] text-[#3B5446] dark:text-emerald-100/80 leading-snug mt-0.5",
											children: activeDayNote || "Lunar calendar estimate · Confirm with local crescent sighting"
										})]
									}), activeDayNote && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "px-2.5 py-0.5 rounded-full bg-[#14532D] text-[#FDE68A] text-[11px] font-extrabold shrink-0",
										children: "Notable"
									})]
								})
							]
						});
					})()]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-2.5 text-left",
					children: rows.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-[22px] bg-[var(--bg-surface)] border border-[#E5E5D8] dark:border-[var(--border-subtle)] shadow-[0_4px_14px_rgba(18,52,32,0.05)] dark:shadow-none overflow-hidden",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								triggerSelectionHaptic();
								setSelectedSection(selectedSection === r.id ? null : r.id);
							},
							className: "w-full min-h-[58px] px-4 py-3.5 flex items-center justify-between gap-3 text-left",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3 min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-10 h-10 rounded-full bg-[#EAF4E2] dark:bg-emerald-900/40 border border-[#D4E6C8] dark:border-emerald-700/40 text-[#14532D] dark:text-[#FDE68A] flex items-center justify-center shrink-0",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "w-4 h-4" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-sm font-extrabold text-[#112A1E] dark:text-white leading-snug",
									children: r.label
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: `w-4 h-4 text-[#14532D]/70 dark:text-emerald-200/70 shrink-0 transition-transform ${selectedSection === r.id ? "rotate-90" : ""}` })]
						}), selectedSection === r.id && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "px-4 pb-3.5 text-xs text-[var(--text-secondary)] border-t border-[var(--divider)] pt-2.5 leading-relaxed space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: r.sub }), r.id === "reminders" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-1 min-[350px]:grid-cols-2 gap-2 pt-1",
								children: [
									{
										key: "ashura",
										label: "10th Muharram (Ashura)"
									},
									{
										key: "whiteDays",
										label: "Ayyam al-Beed (13-15th)"
									},
									{
										key: "ramadan",
										label: "Ramadan Moon Sighting"
									},
									{
										key: "arafah",
										label: "9th Dhu al-Hijjah (Arafah)"
									}
								].map((item) => {
									const enabled = reminders[item.key];
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											triggerSelectionHaptic();
											updateUser({ calendarReminders: {
												...reminders,
												[item.key]: !enabled
											} });
										},
										className: `min-h-[44px] p-2.5 rounded-2xl border text-left text-xs font-bold flex items-center justify-between gap-2 transition active:scale-[0.98] ${enabled ? "bg-[#EAF4E2] dark:bg-emerald-900/40 border-[#96CB88] dark:border-emerald-700/50 text-[#14532D] dark:text-[#FDE68A]" : "bg-[var(--bg-elevated)] border-[var(--border-subtle)] text-[var(--text-muted)]"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "leading-snug",
											children: item.label
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "shrink-0 font-extrabold",
											children: enabled ? "ON" : "OFF"
										})]
									}, item.key);
								})
							})]
						})]
					}, r.id))
				})
			]
		})]
	});
};
var AdultTasksAndExpensesScreen = () => {
	const { tasks, addTask, toggleTask, deleteTask, expenses, addExpense, deleteExpense } = useIlmizo();
	const [tab, setTab] = (0, import_react.useState)("tasks");
	const [addTaskSheetOpen, setAddTaskSheetOpen] = (0, import_react.useState)(false);
	const [addEntrySheetOpen, setAddEntrySheetOpen] = (0, import_react.useState)(false);
	const [pendingDelete, setPendingDelete] = (0, import_react.useState)(null);
	const [newTaskTitle, setNewTaskTitle] = (0, import_react.useState)("");
	const [newTaskCategory, setNewTaskCategory] = (0, import_react.useState)("Deen");
	const [newTaskPrayer, setNewTaskPrayer] = (0, import_react.useState)("Fajr");
	const [expTitle, setExpTitle] = (0, import_react.useState)("");
	const [expAmount, setExpAmount] = (0, import_react.useState)("");
	const [expType, setExpType] = (0, import_react.useState)("sadaqah");
	const [expCategory, setExpCategory] = (0, import_react.useState)("Sadaqah");
	const [zakatableSavings, setZakatableSavings] = (0, import_react.useState)(25e4);
	const openTasksCount = tasks.filter((t) => !t.completed).length;
	const completedTasksCount = tasks.filter((t) => t.completed).length;
	const totalIncome = expenses.filter((e) => e.type === "income").reduce((acc, e) => acc + e.amount, 0);
	const totalOutflow = expenses.filter((e) => e.type === "expense").reduce((acc, e) => acc + e.amount, 0);
	const totalCharity = expenses.filter((e) => e.type === "sadaqah" || e.type === "zakat").reduce((acc, e) => acc + e.amount, 0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "pb-28 bg-[var(--bg-app)] text-[var(--text-primary)] min-h-full transition-colors",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlagshipScreenHeader, {
				title: "Tasks & Sadaqah",
				subtitle: `${completedTasksCount} of ${tasks.length} tasks done · ₹${totalCharity.toLocaleString()} charity`,
				rightSlot: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => {
						triggerLightHaptic();
						if (tab === "expenses") setAddEntrySheetOpen(true);
						else setAddTaskSheetOpen(true);
					},
					"aria-label": tab === "expenses" ? "Log Sadaqah or Expense" : "Add New Task",
					className: "min-w-[44px] min-h-[44px] rounded-full bg-gradient-to-b from-[#FCE18A] to-[#EAB308] text-[#0F291E] flex items-center justify-center shadow-xs active:scale-95 transition",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-5 h-5" })
				}),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-3 gap-1 bg-black/25 p-1 rounded-full border border-[#DFB958]/25",
					children: [
						{
							id: "tasks",
							label: `Tasks (${openTasksCount})`
						},
						{
							id: "expenses",
							label: "Sadaqah & Log"
						},
						{
							id: "zakat",
							label: "Zakat 2.5%"
						}
					].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setTab(item.id),
						className: `min-h-[38px] py-1.5 rounded-full text-xs transition ${tab === item.id ? "bg-gradient-to-b from-[#FDE073] via-[#F5B935] to-[#E5A31E] text-[#112A1E] font-bold shadow-xs" : "text-emerald-100/85 hover:text-white font-semibold"}`,
						children: item.label
					}, item.id))
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "px-4 pt-4 space-y-4 max-w-2xl mx-auto",
				children: [
					tab === "tasks" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between px-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-sm font-extrabold text-[var(--text-primary)]",
								children: "Today’s Deeds & Tasks"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-[var(--text-secondary)]",
								children: "Anchored around your five daily prayers"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PrimaryButton, {
								onClick: () => setAddTaskSheetOpen(true),
								className: "min-h-[40px] px-4 py-2 text-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Add Task" })]
							})]
						}), tasks.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-6 h-6" }),
							title: "No tasks scheduled yet",
							description: "Add a simple daily goal like reading Surah Al-Mulk after Isha or calling your parents.",
							action: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PrimaryButton, {
								onClick: () => setAddTaskSheetOpen(true),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Add Your First Task" })]
							})
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] divide-y divide-[var(--divider)] overflow-hidden shadow-2xs",
							children: tasks.map((task) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "px-4 py-3.5 flex items-center justify-between gap-3 hover:bg-[var(--bg-elevated)]/50 transition",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										triggerLightHaptic();
										toggleTask(task.id);
									},
									className: "flex items-center gap-3.5 text-left flex-1 min-h-[44px]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: `w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 transition ${task.completed ? "bg-[#14532D] border-[#14532D] text-white" : "border-[var(--border-strong)] bg-[var(--bg-elevated)]"}`,
										children: task.completed && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5 stroke-[2.5]" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: `text-sm font-bold leading-snug ${task.completed ? "line-through text-[var(--text-muted)]" : "text-[var(--text-primary)]"}`,
											children: task.title
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs text-[var(--text-secondary)] mt-0.5",
											children: [
												task.category,
												" · ",
												task.prayerAnchor === "Anytime" ? "Anytime" : `After ${task.prayerAnchor}`
											]
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setPendingDelete({
										kind: "task",
										id: task.id,
										title: task.title
									}),
									className: "min-w-[40px] min-h-[40px] rounded-xl text-[var(--text-muted)] hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 flex items-center justify-center transition",
									"aria-label": `Delete task ${task.title}`,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-4 h-4" })
								})]
							}, task.id))
						})]
					}),
					tab === "expenses" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-3 gap-2.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-2xl bg-[var(--bg-surface)] p-3.5 border border-[var(--border-subtle)] shadow-2xs",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-[var(--text-secondary)] font-semibold",
											children: "Income"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-base font-extrabold text-emerald-700 dark:text-emerald-300 tabular-nums mt-0.5",
											children: ["₹", totalIncome.toLocaleString()]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-2xl bg-[var(--bg-surface)] p-3.5 border border-[var(--border-subtle)] shadow-2xs",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-[var(--text-secondary)] font-semibold",
											children: "Expenses"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-base font-extrabold text-[var(--text-primary)] tabular-nums mt-0.5",
											children: ["₹", totalOutflow.toLocaleString()]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-2xl bg-amber-50 dark:bg-amber-500/15 p-3.5 border border-amber-300/80 dark:border-amber-400/35 shadow-2xs",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-amber-900 dark:text-amber-300 font-bold",
											children: "Sadaqah"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-base font-extrabold text-amber-950 dark:text-amber-100 tabular-nums mt-0.5",
											children: ["₹", totalCharity.toLocaleString()]
										})]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between px-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-sm font-extrabold text-[var(--text-primary)]",
									children: "Charity & Expense History"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PrimaryButton, {
									onClick: () => setAddEntrySheetOpen(true),
									className: "min-h-[40px] px-4 py-2 text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Log Entry" })]
								})]
							}),
							expenses.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
								icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallet, { className: "w-6 h-6" }),
								title: "No entries logged yet",
								description: "Track your Sadaqah, Zakat, and household spending privately on this device.",
								action: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PrimaryButton, {
									onClick: () => setAddEntrySheetOpen(true),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Log First Entry" })]
								})
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] divide-y divide-[var(--divider)] overflow-hidden shadow-2xs",
								children: expenses.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "px-4 py-3.5 flex items-center justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm font-bold text-[var(--text-primary)] truncate",
											children: item.title
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs text-[var(--text-secondary)] mt-0.5",
											children: [
												item.category,
												" · ",
												item.type.charAt(0).toUpperCase() + item.type.slice(1),
												" · ",
												item.date
											]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 shrink-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: `text-sm font-extrabold tabular-nums ${item.type === "income" ? "text-emerald-700 dark:text-emerald-300" : item.type === "sadaqah" || item.type === "zakat" ? "text-amber-700 dark:text-amber-300" : "text-[var(--text-primary)]"}`,
											children: [
												item.type === "income" ? "+" : "-",
												"₹",
												item.amount.toLocaleString()
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setPendingDelete({
												kind: "expense",
												id: item.id,
												title: item.title
											}),
											className: "min-w-[40px] min-h-[40px] rounded-xl text-[var(--text-muted)] hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 flex items-center justify-center transition",
											"aria-label": `Delete entry ${item.title}`,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-4 h-4" })
										})]
									})]
								}, item.id))
							})
						]
					}),
					tab === "zakat" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-3xl bg-[var(--bg-surface)] p-5 shadow-2xs border border-[var(--border-subtle)] space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-base font-extrabold text-[var(--text-primary)]",
								children: "Annual Zakat (2.5%) Calculator"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-[var(--text-secondary)] mt-0.5",
								children: "Enter your net Zakatable savings held for one lunar year above Nisab."
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "zakat-savings-input",
									className: "text-xs font-bold text-[var(--text-secondary)] block",
									children: "Zakatable Savings (₹)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									id: "zakat-savings-input",
									type: "number",
									value: zakatableSavings,
									onChange: (e) => setZakatableSavings(Math.max(0, Number(e.target.value))),
									className: "w-full min-h-[48px] rounded-2xl ilmizo-input px-4 py-3 text-base font-extrabold tabular-nums"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl bg-[#0F3826] text-white p-4 flex items-center justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-emerald-200",
									children: "Obligatory Zakat (2.5%)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-2xl font-extrabold text-amber-300 tabular-nums mt-0.5",
									children: ["₹", Math.round(zakatableSavings * .025).toLocaleString()]
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										addExpense({
											title: "Zakat Payment Logged",
											amount: Math.round(zakatableSavings * .025),
											type: "zakat",
											category: "Zakat",
											date: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10)
										});
										setTab("expenses");
									},
									className: "min-h-[44px] px-4 py-2 rounded-xl bg-amber-400 text-emerald-950 font-extrabold text-xs shrink-0 active:scale-95 transition",
									children: "Log Zakat"
								})]
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BottomSheet, {
				open: addTaskSheetOpen,
				onClose: () => setAddTaskSheetOpen(false),
				title: "Add Daily Task",
				subtitle: "Anchor a beneficial deed or reminder to a daily prayer",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: (e) => {
						e.preventDefault();
						if (!newTaskTitle.trim()) return;
						addTask({
							title: newTaskTitle.trim(),
							category: newTaskCategory,
							prayerAnchor: newTaskPrayer,
							priority: "high",
							dueDate: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10)
						});
						setNewTaskTitle("");
						setAddTaskSheetOpen(false);
					},
					className: "space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-xs font-bold text-[var(--text-secondary)] block",
								children: "Task Description"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: newTaskTitle,
								onChange: (e) => setNewTaskTitle(e.target.value),
								placeholder: "e.g., Read Surah Al-Mulk after Isha",
								className: "w-full min-h-[46px] rounded-2xl ilmizo-input px-4 py-2.5 text-sm",
								autoFocus: true
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-bold text-[var(--text-secondary)] block",
									children: "Category"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectSheetField, {
									value: newTaskCategory,
									onChange: (val) => setNewTaskCategory(val),
									title: "Task Category",
									options: [
										{
											value: "Deen",
											label: "Deen"
										},
										{
											value: "Family",
											label: "Family"
										},
										{
											value: "Work",
											label: "Work"
										},
										{
											value: "Personal",
											label: "Personal"
										}
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-bold text-[var(--text-secondary)] block",
									children: "Prayer Anchor"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectSheetField, {
									value: newTaskPrayer,
									onChange: (val) => setNewTaskPrayer(val),
									title: "Prayer Anchor",
									options: [
										{
											value: "Fajr",
											label: "After Fajr"
										},
										{
											value: "Dhuhr",
											label: "After Dhuhr"
										},
										{
											value: "Asr",
											label: "After Asr"
										},
										{
											value: "Maghrib",
											label: "After Maghrib"
										},
										{
											value: "Isha",
											label: "After Isha"
										},
										{
											value: "Anytime",
											label: "Anytime"
										}
									]
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PrimaryButton, {
							type: "submit",
							fullWidth: true,
							disabled: !newTaskTitle.trim(),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Save Task" })]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BottomSheet, {
				open: addEntrySheetOpen,
				onClose: () => setAddEntrySheetOpen(false),
				title: "Log Sadaqah or Expense",
				subtitle: "Saved privately on this device",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: (e) => {
						e.preventDefault();
						const num = Number(expAmount);
						if (!expTitle.trim() || !num || num <= 0) return;
						addExpense({
							title: expTitle.trim(),
							amount: num,
							type: expType,
							category: expCategory,
							date: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10)
						});
						setExpTitle("");
						setExpAmount("");
						setAddEntrySheetOpen(false);
					},
					className: "space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-xs font-bold text-[var(--text-secondary)] block",
								children: "Description"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: expTitle,
								onChange: (e) => setExpTitle(e.target.value),
								placeholder: "e.g., Friday Masjid Sadaqah",
								className: "w-full min-h-[46px] rounded-2xl ilmizo-input px-4 py-2.5 text-sm",
								autoFocus: true
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-xs font-bold text-[var(--text-secondary)] block",
									children: "Amount (₹)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "number",
									value: expAmount,
									onChange: (e) => setExpAmount(e.target.value),
									placeholder: "500",
									className: "w-full min-h-[46px] rounded-2xl ilmizo-input px-4 py-2.5 text-sm font-bold tabular-nums"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-bold text-[var(--text-secondary)] block",
									children: "Entry Type"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectSheetField, {
									value: expType,
									onChange: (val) => {
										const next = val;
										setExpType(next);
										if (next === "sadaqah") setExpCategory("Sadaqah");
										else if (next === "zakat") setExpCategory("Zakat");
										else if (next === "income") setExpCategory("Salary");
										else setExpCategory("Household");
									},
									title: "Entry Type",
									options: [
										{
											value: "sadaqah",
											label: "Sadaqah"
										},
										{
											value: "zakat",
											label: "Zakat"
										},
										{
											value: "expense",
											label: "Expense"
										},
										{
											value: "income",
											label: "Income"
										}
									]
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-bold text-[var(--text-secondary)] block",
								children: "Category"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectSheetField, {
								value: expCategory,
								onChange: (val) => setExpCategory(val),
								title: "Expense Category",
								options: [
									{
										value: "Sadaqah",
										label: "Sadaqah"
									},
									{
										value: "Zakat",
										label: "Zakat"
									},
									{
										value: "Household",
										label: "Household"
									},
									{
										value: "Food",
										label: "Food"
									},
									{
										value: "Education",
										label: "Education"
									},
									{
										value: "Salary",
										label: "Salary"
									},
									{
										value: "Other",
										label: "Other"
									}
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PrimaryButton, {
							type: "submit",
							fullWidth: true,
							disabled: !expTitle.trim() || !Number(expAmount) || Number(expAmount) <= 0,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Save Entry" })]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BottomSheet, {
				open: pendingDelete !== null,
				onClose: () => setPendingDelete(null),
				title: "Confirm Removal",
				subtitle: pendingDelete?.title,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-[var(--text-secondary)]",
					children: [
						"Remove this ",
						pendingDelete?.kind === "task" ? "task" : "entry",
						" from your device?"
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-2 gap-2.5 pt-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setPendingDelete(null),
						className: "min-h-[46px] rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-sm font-bold text-[var(--text-primary)]",
						children: "Cancel"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => {
							if (pendingDelete) {
								if (pendingDelete.kind === "task") deleteTask(pendingDelete.id);
								else deleteExpense(pendingDelete.id);
							}
							setPendingDelete(null);
						},
						className: "min-h-[46px] rounded-2xl bg-rose-600 text-white text-sm font-extrabold",
						children: "Remove"
					})]
				})]
			})
		]
	});
};
var AdultMoreSettingsScreen = () => {
	const { user, updateUser, setAdultRoute, setMode, isAudioMuted, toggleAudioMute, themeMode, setThemeMode } = useIlmizo();
	const { language, setLanguage, supportedLanguages } = useTranslation();
	const [activeSheetRow, setActiveSheetRow] = (0, import_react.useState)(null);
	const [hapticsOn, setHapticsOn] = (0, import_react.useState)(() => isHapticsEnabled());
	const [persistentCountdownOn, setPersistentCountdownOn] = (0, import_react.useState)(() => isPersistentPrayerCountdownEnabled());
	const [seniorModeOn, setSeniorModeOn] = useSeniorMinimalMode();
	const [scriptStyle, setScriptStyle] = useQuranScriptStyle();
	const [batteryGuardOpen, setBatteryGuardOpen] = (0, import_react.useState)(false);
	const [langFeedback, setLangFeedback] = (0, import_react.useState)(null);
	const widgetCapability = getPrayerWidgetPlatformCapability();
	(0, import_react.useEffect)(() => {
		if (!langFeedback) return;
		const timer = window.setTimeout(() => setLangFeedback(null), 3200);
		return () => window.clearTimeout(timer);
	}, [langFeedback]);
	const shell = getAppShellLocaleLabels(language);
	const ui = getDeepUiCopy(language);
	const currentLangOption = supportedLanguages.find((l) => l.code === language);
	const currentLangLabel = currentLangOption ? currentLangOption.nativeLabel === currentLangOption.label ? currentLangOption.label : `${currentLangOption.nativeLabel} · ${currentLangOption.label}` : language.toUpperCase();
	const scriptLabel = scriptStyle === "indopak" ? "IndoPak (15-Line)" : "Madani Uthmani";
	const sheetMetaMap = {
		quran_settings: {
			label: shell.scriptFontTitle,
			sub: `${scriptLabel} · ${user.arabicFontScale}x`
		},
		language: {
			label: shell.languageSheetTitle,
			sub: currentLangLabel
		},
		audio: {
			label: ui.reciterSoundTitle,
			sub: isAudioMuted ? ui.badgeMuted : user.reciterName || "Alafasy"
		},
		offline: {
			label: ui.offlineBackupTitle,
			sub: ui.offlineBackupSub
		},
		notifications: {
			label: ui.prayerRemindersTitle,
			sub: persistentCountdownOn ? ui.badgeOn : ui.badgeOptIn
		},
		appearance: {
			label: shell.appearanceGroup,
			sub: `${themeMode}`
		},
		help: {
			label: ui.privacyAboutTitle,
			sub: ui.privacyAboutSub
		}
	};
	const activeRowMeta = activeSheetRow ? sheetMetaMap[activeSheetRow] : null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "pb-[calc(5.75rem+env(safe-area-inset-bottom))] lg:pb-12 bg-[var(--bg-app)] text-[var(--text-primary)] min-h-full transition-colors",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlagshipScreenHeader, {
				title: shell.settingsTitle,
				subtitle: shell.settingsSubtitle,
				rightSlot: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => {
						triggerLightHaptic();
						setAdultRoute("profile");
					},
					"aria-label": "Open Profile",
					className: "min-w-[44px] min-h-[44px] w-11 h-11 rounded-full bg-[#082B1B]/75 border border-[#DFB958]/70 hover:bg-white/10 text-[#FDE68A] flex items-center justify-center active:scale-95 transition",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { className: "w-4 h-4" })
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "px-4 pt-4 space-y-5 max-w-2xl mx-auto",
				children: [
					langFeedback && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						role: "status",
						"aria-live": "polite",
						className: "rounded-2xl bg-[#14532D] text-white border border-[#DFB958]/60 px-4 py-3 text-xs font-bold flex items-center gap-2.5 shadow-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 text-[#FDE68A] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "truncate",
							children: langFeedback
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-[24px] bg-gradient-to-r from-[#09321F] via-[#0F462A] to-[#082A1A] text-white border border-[#DFB958]/45 px-4 py-3.5 shadow-[0_8px_22px_rgba(7,32,20,0.2)] flex items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								triggerLightHaptic();
								setAdultRoute("profile");
							},
							className: "flex items-center gap-3 min-w-0 flex-1 text-left group",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-12 h-12 rounded-full bg-gradient-to-b from-[#FDE073] to-[#E5A31E] text-[#112A1E] font-extrabold text-lg flex items-center justify-center shrink-0 ring-2 ring-[#FEF3C7]/60",
								children: (user.name || "A").trim().charAt(0).toUpperCase()
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-base font-extrabold text-white leading-tight truncate group-hover:text-[#FDE68A] transition",
									children: user.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-emerald-100/85 mt-0.5 truncate tabular-nums",
									children: [
										user.city,
										" · ",
										user.streakDays,
										ui.dayStreakSuffix
									]
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								triggerLightHaptic();
								setMode("kids");
							},
							className: "min-h-[40px] px-3.5 rounded-full bg-gradient-to-b from-[#FDE073] via-[#F5B935] to-[#E5A31E] text-[#112A1E] text-xs font-extrabold shrink-0 active:scale-95 transition shadow-xs whitespace-nowrap",
							children: ui.kidsWorldPill
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SettingsGroup, {
						title: shell.accountGroup,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsRow, {
								icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { className: "w-4 h-4" }),
								title: shell.editProfileTitle,
								subtitle: shell.editProfileSub,
								onClick: () => setAdultRoute("profile")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsRow, {
								icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { className: "w-4 h-4" }),
								title: shell.myProgressTitle,
								subtitle: shell.myProgressSub,
								onClick: () => setAdultRoute("progress")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsRow, {
								icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4" }),
								title: shell.personalizePlanTitle,
								subtitle: shell.personalizePlanSub,
								onClick: () => window.dispatchEvent(new Event("ilmizo:open-onboarding"))
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SettingsGroup, {
						title: shell.appearanceGroup,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-4 space-y-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm font-bold text-[var(--text-primary)]",
										children: shell.themeLabel
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-[var(--text-secondary)]",
										children: ui.themeSub
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SyncStatusBadge, {
										compact: true,
										tone: "surface"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemeModeSegmentedControl, {
									value: themeMode,
									onChange: setThemeMode
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsRow, {
								icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Globe, { className: "w-4 h-4" }),
								title: shell.languageTitle,
								subtitle: shell.languageSub,
								value: currentLangLabel,
								onClick: () => setActiveSheetRow("language")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsRow, {
								icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-4 h-4" }),
								title: shell.scriptFontTitle,
								subtitle: `${scriptLabel} · ${user.showTranslation ? ui.scriptTranslationVisible : ui.scriptTranslationHidden}`,
								value: `${user.arabicFontScale}x`,
								onClick: () => setActiveSheetRow("quran_settings")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsRow, {
								icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4" }),
								title: shell.hapticsTitle,
								subtitle: ui.hapticsSub,
								value: hapticsOn ? ui.badgeOn : ui.badgeOff,
								onClick: () => setActiveSheetRow("appearance")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsRow, {
								icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { className: "w-4 h-4" }),
								title: shell.seniorModeTitle,
								subtitle: ui.seniorModeSub,
								value: seniorModeOn ? ui.badgeOn : ui.badgeOff,
								onClick: () => {
									triggerLightHaptic();
									setSeniorModeOn(!seniorModeOn);
								}
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SettingsGroup, {
						title: shell.familyGroup,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsRow, {
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-4 h-4" }),
							title: ui.parentHubLabel,
							subtitle: ui.parentHubRowSub,
							value: ui.badgeOpen,
							onClick: () => {
								triggerLightHaptic();
								setMode("parent");
							}
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsRow, {
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4" }),
							title: ui.kidsWorldPill,
							subtitle: ui.kidsWorldRowSub,
							value: ui.badgeSwitch,
							onClick: () => {
								triggerLightHaptic();
								setMode("kids");
							}
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SettingsGroup, {
						title: shell.offlineGroup,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsRow, {
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-4 h-4" }),
							title: ui.reciterSoundTitle,
							subtitle: user.reciterName || "Mishary Rashid Alafasy",
							value: isAudioMuted ? ui.badgeMuted : ui.badgeOn,
							onClick: () => setActiveSheetRow("audio")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsRow, {
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-4 h-4" }),
							title: ui.offlineBackupTitle,
							subtitle: ui.offlineBackupSub,
							value: ui.badgeOnDevice,
							onClick: () => setActiveSheetRow("offline")
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SettingsGroup, {
						title: shell.notificationsGroup,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsRow, {
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "w-4 h-4" }),
							title: ui.prayerRemindersTitle,
							subtitle: ui.prayerRemindersSub,
							value: persistentCountdownOn ? ui.badgeOn : ui.badgeOptIn,
							onClick: () => setActiveSheetRow("notifications")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsRow, {
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-4 h-4" }),
							title: ui.batteryGuardTitle,
							subtitle: ui.batteryGuardSub,
							value: ui.badgeSetup,
							onClick: () => {
								triggerLightHaptic();
								setBatteryGuardOpen(true);
							}
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsGroup, {
						title: shell.privacyGroup,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsRow, {
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleQuestionMark, { className: "w-4 h-4" }),
							title: ui.privacyAboutTitle,
							subtitle: ui.privacyAboutSub,
							onClick: () => setActiveSheetRow("help")
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BottomSheet, {
				open: activeSheetRow !== null,
				onClose: () => setActiveSheetRow(null),
				title: activeRowMeta?.label || "Settings",
				subtitle: activeRowMeta?.sub,
				children: [
					activeSheetRow === "language" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-2 gap-2.5",
						children: supportedLanguages.map((lang) => {
							const isSelected = language === lang.code;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									triggerSelectionHaptic();
									setLanguage(lang.code);
									setActiveSheetRow(null);
									const nextShell = getAppShellLocaleLabels(lang.code);
									setLangFeedback(`${nextShell.languageChangedToast} ${lang.nativeLabel} (${lang.label})`);
								},
								className: `min-h-[56px] p-3 rounded-2xl border text-left text-xs transition active:scale-[0.98] flex items-center justify-between gap-2 ${isSelected ? "bg-[#14532D] text-white border-[#D4AF37] font-bold shadow-sm" : "bg-[var(--bg-elevated)] text-[var(--text-primary)] border-[var(--border-subtle)] hover:border-[#14532D]/40"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-bold text-sm truncate",
										children: lang.nativeLabel
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: `text-xs truncate ${isSelected ? "text-emerald-100" : "opacity-75"}`,
										children: lang.label
									})]
								}), isSelected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4 text-[#FDE68A] shrink-0" })]
							}, lang.code);
						})
					}),
					activeSheetRow === "quran_settings" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-sm font-bold text-[var(--text-primary)] block",
									children: "Qur'an Arabic Script"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-2 gap-2",
									children: [{
										id: "uthmani",
										label: "Madani Uthmani",
										sub: "King Fahd standard"
									}, {
										id: "indopak",
										label: "IndoPak 15-Line",
										sub: "South Asian Naskh"
									}].map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											triggerLightHaptic();
											setScriptStyle(opt.id);
										},
										className: `min-h-[54px] p-3 rounded-2xl border text-left transition ${scriptStyle === opt.id ? "bg-[#14532D] text-white border-[#D4AF37]" : "bg-[var(--bg-elevated)] text-[var(--text-primary)] border-[var(--border-subtle)]"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-extrabold",
											children: opt.label
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: `text-[11px] mt-0.5 ${scriptStyle === opt.id ? "text-emerald-100" : "text-[var(--text-secondary)]"}`,
											children: opt.sub
										})]
									}, opt.id))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between pt-3 border-t border-[var(--divider)]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-sm font-bold text-[var(--text-primary)]",
									children: "Arabic Font Scale"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex gap-1.5",
									children: [
										1,
										2,
										3,
										4
									].map((scale) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => updateUser({ arabicFontScale: scale }),
										className: `min-w-[44px] min-h-[44px] rounded-xl text-xs font-bold transition ${user.arabicFontScale === scale ? "bg-[#14532D] text-white" : "bg-[var(--bg-elevated)] text-[var(--text-primary)] border border-[var(--border-subtle)]"}`,
										children: [scale, "x"]
									}, scale))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between pt-3 border-t border-[var(--divider)]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-sm font-bold text-[var(--text-primary)]",
									children: "Show Translation in Reader"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => updateUser({ showTranslation: !user.showTranslation }),
									className: `min-h-[42px] px-4 rounded-xl text-xs font-extrabold ${user.showTranslation ? "bg-[#14532D] text-white" : "bg-[var(--bg-elevated)] text-[var(--text-secondary)] border border-[var(--border-subtle)]"}`,
									children: user.showTranslation ? "Visible" : "Hidden"
								})]
							})
						]
					}),
					activeSheetRow === "audio" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm font-bold text-[var(--text-primary)] block",
								children: "App Audio & Voice"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs text-[var(--text-secondary)]",
								children: "Plays only when you tap Play or Read Aloud"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: toggleAudioMute,
								className: `min-h-[44px] px-4 py-1.5 rounded-xl text-xs font-extrabold shrink-0 ${!isAudioMuted ? "bg-[#14532D] text-white" : "bg-rose-100 dark:bg-rose-950/50 text-rose-800 dark:text-rose-200 border border-rose-300 dark:border-rose-700/50"}`,
								children: !isAudioMuted ? "Sound On" : "Muted"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2 pt-3 border-t border-[var(--divider)]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm font-bold text-[var(--text-primary)] block",
								children: "Preferred Reciter"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectSheetField, {
								value: user.reciterName || "Mishary Rashid Alafasy",
								onChange: (val) => updateUser({ reciterName: val }),
								title: "Choose Preferred Reciter",
								subtitle: "Used across Quran Reader and Hifz Studio",
								options: [
									{
										value: "Mishary Rashid Alafasy",
										label: "Mishary Rashid Alafasy"
									},
									{
										value: "Abdul Basit Abdus Samad",
										label: "Abdul Basit Abdus Samad"
									},
									{
										value: "Abdur-Rahman as-Sudais",
										label: "Abdur-Rahman as-Sudais"
									},
									{
										value: "Mahmoud Khalil Al-Husary",
										label: "Mahmoud Khalil Al-Husary"
									}
								]
							})]
						})]
					}),
					activeSheetRow === "appearance" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm font-bold text-[var(--text-primary)] block",
								children: "Theme Mode"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemeModeSegmentedControl, {
								value: themeMode,
								onChange: setThemeMode
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between border-t border-[var(--divider)] pt-3 gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm font-bold text-[var(--text-primary)] block",
								children: "Subtle Haptics"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs text-[var(--text-secondary)]",
								children: "Gentle tactile feedback on Tasbih, Salah & tabs"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								role: "switch",
								"aria-checked": hapticsOn,
								onClick: () => {
									const next = !hapticsOn;
									setHapticsOn(next);
									setHapticsEnabled(next);
									if (next) triggerLightHaptic();
								},
								className: `min-h-[44px] px-4 py-1.5 rounded-xl text-xs font-extrabold shrink-0 ${hapticsOn ? "bg-[#14532D] text-white" : "bg-[var(--bg-elevated)] text-[var(--text-secondary)] border border-[var(--border-subtle)]"}`,
								children: hapticsOn ? "Haptics On" : "Off"
							})]
						})]
					}),
					activeSheetRow === "offline" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
						fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "p-3 text-xs text-[var(--text-secondary)]",
							children: "Loading offline tools…"
						}),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocalDataManagerCard, { compact: true })
					}),
					activeSheetRow === "help" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2.5 text-xs text-[var(--text-secondary)] leading-relaxed",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-extrabold text-[var(--text-primary)]",
								children: "Ilmizo Verified Content & Privacy"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "• Quran Arabic: Tanzil / King Fahd Glorious Quran Printing Complex Uthmani Script." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "• Duas & Adhkar: Hisn al-Muslim, Sahih al-Bukhari, Sahih Muslim, Sunan Abi Dawud & Jami` at-Tirmidhi." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "• Seerah: Ar-Raheeq Al-Makhtum & Sahih Hadith Compendiums." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "pt-3 flex items-center justify-between border-t border-[var(--divider)]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-bold text-emerald-800 dark:text-emerald-300",
									children: "Saved on this device · Zero ads"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "/privacy-policy.html",
									target: "_blank",
									rel: "noopener noreferrer",
									className: "min-h-[40px] px-4 inline-flex items-center rounded-full bg-[#14532D] text-white text-xs font-extrabold hover:brightness-110",
									children: "Privacy Policy"
								})]
							})
						]
					}),
					activeSheetRow === "notifications" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-3 text-xs text-[var(--text-secondary)]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "leading-relaxed",
							children: [
								"Daily Salah & Hifz reminders configured for",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "text-[var(--text-primary)]",
									children: user.name
								}),
								" (",
								user.city,
								")."
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-4 space-y-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-bold text-[var(--text-primary)]",
									children: "Persistent Next-Prayer Bar"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-[var(--text-secondary)]",
									children: "Silent ongoing status notification showing your next Salah time on Android."
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: async () => {
										const next = !persistentCountdownOn;
										setPersistentCountdownOn(next);
										triggerLightHaptic();
										await setPersistentPrayerCountdownEnabled(next);
									},
									className: `min-h-[42px] px-3.5 rounded-xl text-xs font-extrabold border shrink-0 transition ${persistentCountdownOn ? "bg-[#14532D] text-white border-[#14532D]" : "bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-subtle)]"}`,
									children: persistentCountdownOn ? "Enabled" : "Off"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl bg-emerald-50/70 dark:bg-emerald-900/30 border border-emerald-900/15 dark:border-emerald-500/20 p-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs font-extrabold text-[#14532D] dark:text-emerald-300",
									children: [
										"Home-Screen Prayer Widgets (",
										widgetCapability.platform.toUpperCase(),
										")"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-[var(--text-secondary)] mt-0.5 leading-relaxed",
									children: widgetCapability.honestStatusNote
								})]
							})]
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OemBatteryGuardSheet, {
				open: batteryGuardOpen,
				onClose: () => setBatteryGuardOpen(false)
			})
		]
	});
};
var AdultProfileScreen = () => {
	const { user, updateUser, bookmarks, openSurahForReading, personalNotes, addPersonalNote, deletePersonalNote, recentlyOpenedSurahs, quizAttempts, completedLessonIds, hifzPlans } = useIlmizo();
	const { language } = useTranslation();
	const profileUi = getDeepUiCopy(language);
	const [activeSheet, setActiveSheet] = (0, import_react.useState)(null);
	const [noteTitle, setNoteTitle] = (0, import_react.useState)("");
	const [noteBody, setNoteBody] = (0, import_react.useState)("");
	const [noteRef, setNoteRef] = (0, import_react.useState)("");
	const [editName, setEditName] = (0, import_react.useState)(user.name);
	const [editCity, setEditCity] = (0, import_react.useState)(user.city);
	const profileRows = [
		{
			id: "bookmarks",
			label: `My Bookmarks (${bookmarks.length})`,
			icon: Bookmark
		},
		{
			id: "notes",
			label: `My Notes (${personalNotes.length})`,
			icon: FileText
		},
		{
			id: "achievements",
			label: "My Achievements",
			icon: Award
		},
		{
			id: "history",
			label: "Learning History",
			icon: Clock
		},
		{
			id: "account",
			label: "Account Settings & Backup",
			icon: Settings
		}
	];
	const activeRowMeta = profileRows.find((r) => r.id === activeSheet);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "pb-[calc(6.75rem+env(safe-area-inset-bottom))] lg:pb-12 bg-[var(--bg-app)] text-[var(--text-primary)] min-h-full overflow-x-clip transition-colors",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlagshipScreenHeader, {
				bannerOpacity: "vibrant",
				title: profileUi.myProfileTitle,
				subtitle: `${user.city}, ${user.country} · ${user.streakDays}${profileUi.dayStreakSuffix}`,
				rightSlot: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SyncStatusBadge, { compact: true })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "px-4 pt-5 space-y-4 max-w-2xl mx-auto",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col items-center text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CharacterAvatar, {
								character: "Aqib",
								size: "xl"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-xl font-extrabold text-[var(--text-primary)] mt-2.5",
								children: user.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-[var(--text-secondary)]",
								children: [
									user.city,
									", ",
									user.country,
									" · Streak: ",
									user.streakDays,
									" days"
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl bg-amber-50 dark:bg-amber-500/15 border border-amber-300 dark:border-amber-400/35 p-4 flex flex-wrap items-center justify-between gap-3 shadow-2xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3.5 min-w-0 flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-11 h-11 rounded-2xl bg-amber-400/30 flex items-center justify-center text-amber-900 dark:text-amber-300 shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-6 h-6" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-sm font-extrabold text-[var(--text-primary)]",
								children: "Your Calm Daily Routine"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-[var(--text-secondary)] leading-relaxed mt-0.5",
								children: "Adjust your personal goals, child age band, or 7-day plan anytime — stored locally."
							})] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => window.dispatchEvent(new Event("ilmizo:open-onboarding")),
							className: "min-h-[44px] px-4 rounded-xl bg-[#14532D] text-white text-xs font-extrabold shrink-0",
							children: "Edit 7-Day Plan"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "rounded-3xl bg-[var(--bg-surface)] divide-y divide-[var(--divider)] shadow-xs border border-[var(--border-subtle)] overflow-hidden",
						children: profileRows.map((row) => {
							const Icon = row.icon;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									triggerLightHaptic();
									setActiveSheet(row.id);
								},
								className: "w-full min-h-[54px] px-4 py-3.5 flex items-center justify-between hover:bg-[var(--bg-elevated)] transition text-left",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-9 h-9 rounded-xl bg-emerald-50 dark:bg-emerald-900/40 text-[#14532D] dark:text-emerald-300 flex items-center justify-center",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "w-4 h-4" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-sm font-bold text-[var(--text-primary)]",
										children: row.label
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4 text-[var(--text-muted)]" })]
							}, row.id);
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BottomSheet, {
				open: activeSheet !== null,
				onClose: () => setActiveSheet(null),
				title: activeRowMeta?.label || "Profile",
				children: [
					activeSheet === "bookmarks" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-2",
						children: bookmarks.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-[var(--text-secondary)] py-4 text-center",
							children: "No bookmarks saved yet. Tap the bookmark icon on any Quran verse to save it here."
						}) : bookmarks.map((bm) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								setActiveSheet(null);
								openSurahForReading(bm.surahNumber, bm.ayahNumber);
							},
							className: "w-full text-left rounded-2xl bg-[var(--bg-elevated)] p-3 border border-[var(--border-subtle)] text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
								className: "text-[var(--text-primary)]",
								children: [
									bm.surahName,
									" · Ayah ",
									bm.ayahNumber
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-arabic text-lg text-[var(--text-primary)] mt-1",
								children: bm.arabicSnippet
							})]
						}, bm.id))
					}),
					activeSheet === "notes" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: (e) => {
								e.preventDefault();
								if (!noteTitle.trim() || !noteBody.trim()) return;
								addPersonalNote(noteTitle.trim(), noteBody.trim(), noteRef.trim() || void 0);
								setNoteTitle("");
								setNoteBody("");
								setNoteRef("");
							},
							className: "space-y-2 rounded-2xl bg-[var(--bg-elevated)] p-3.5 border border-[var(--border-subtle)]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-extrabold text-[var(--text-primary)]",
									children: "Add Reflection Note"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: noteTitle,
									onChange: (e) => setNoteTitle(e.target.value),
									placeholder: "Note title (e.g., Ayat al-Kursi reflection)...",
									className: "w-full rounded-xl ilmizo-input px-3 py-2 text-xs"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: noteRef,
									onChange: (e) => setNoteRef(e.target.value),
									placeholder: "Reference (optional, e.g. Al-Baqarah 2:255)...",
									className: "w-full rounded-xl ilmizo-input px-3 py-2 text-xs"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
									rows: 2,
									value: noteBody,
									onChange: (e) => setNoteBody(e.target.value),
									placeholder: "Write your reflection...",
									className: "w-full rounded-xl ilmizo-input px-3 py-2 text-xs"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "submit",
									className: "w-full min-h-[42px] py-2 rounded-xl bg-[#14532D] text-white text-xs font-extrabold",
									children: "Save Note"
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-2",
							children: personalNotes.map((note) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl bg-[var(--bg-elevated)] p-3 border border-[var(--border-subtle)] text-xs flex items-start justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-extrabold text-[var(--text-primary)]",
										children: note.title
									}),
									note.surahReference && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[11px] font-bold text-emerald-700 dark:text-emerald-300",
										children: [
											note.surahReference,
											" · ",
											note.createdAt
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[var(--text-secondary)] mt-1",
										children: note.body
									})
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => deletePersonalNote(note.id),
									className: "text-[var(--text-muted)] hover:text-rose-500 p-1",
									"aria-label": "Delete note",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" })
								})]
							}, note.id))
						})]
					}),
					activeSheet === "achievements" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2 text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl bg-[var(--bg-elevated)] p-3 border border-[var(--border-subtle)] flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-bold text-[var(--text-primary)]",
								children: "Hifz Surahs Completed"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-extrabold text-[#14532D] dark:text-emerald-300 tabular-nums",
								children: [hifzPlans.filter((p) => p.status === "completed").length, " / 114"]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl bg-[var(--bg-elevated)] p-3 border border-[var(--border-subtle)] flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-bold text-[var(--text-primary)]",
								children: "Lessons Completed"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-extrabold text-[#14532D] dark:text-emerald-300 tabular-nums",
								children: [
									completedLessonIds.length,
									" / ",
									ISLAMIC_LESSONS.length
								]
							})]
						})]
					}),
					activeSheet === "history" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2.5 text-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-bold text-[var(--text-primary)]",
								children: "Recently Opened Surahs"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap gap-1.5",
								children: recentlyOpenedSurahs.map((sNum) => {
									const sMeta = ALL_114_SURAHS.find((s) => s.number === sNum);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											setActiveSheet(null);
											openSurahForReading(sNum, 1);
										},
										className: "px-3 py-1.5 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-xs font-bold text-[#14532D] dark:text-emerald-300",
										children: [
											sNum,
											". ",
											sMeta?.nameTranslit
										]
									}, sNum);
								})
							}),
							quizAttempts.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-[var(--text-secondary)] pt-1",
								children: [
									"Last Quiz: ",
									quizAttempts[0].quizTitle,
									" (",
									quizAttempts[0].score,
									"/",
									quizAttempts[0].total,
									")"
								]
							})
						]
					}),
					activeSheet === "account" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: editName,
									onChange: (e) => setEditName(e.target.value),
									placeholder: "Your Name",
									className: "rounded-xl ilmizo-input px-3 py-2 text-xs font-bold"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: editCity,
									onChange: (e) => setEditCity(e.target.value),
									placeholder: "Your City",
									className: "rounded-xl ilmizo-input px-3 py-2 text-xs font-bold"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									updateUser({
										name: editName.trim() || user.name,
										city: editCity.trim() || user.city
									});
									setActiveSheet(null);
								},
								className: "w-full min-h-[42px] py-2 rounded-xl bg-amber-400 text-emerald-950 text-xs font-extrabold",
								children: "Save Profile Details"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
								fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "p-3 text-xs text-[var(--text-secondary)]",
									children: "Loading backup tools..."
								}),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocalDataManagerCard, { compact: true })
							})
						]
					})
				]
			})
		]
	});
};
export { AdultCalendarScreen, AdultLessonsScreen, AdultMoreSettingsScreen, AdultProfileScreen, AdultProgressScreen, AdultQiblaScreen, AdultQuizzesScreen, AdultTasbihScreen, AdultTasksAndExpensesScreen };
