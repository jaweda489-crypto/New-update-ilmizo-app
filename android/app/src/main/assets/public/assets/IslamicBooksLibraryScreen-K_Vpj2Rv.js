import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { n as require_react_dom } from "./vendor-react-CypS38ZO.js";
import { A as Share2, Bt as ChevronRight, L as RefreshCw, Lt as CircleCheck, Mt as Clock, N as Search, Ut as Check, Vt as ChevronLeft, Xt as BookMarked, Yt as BookOpen, bt as FileText, et as LoaderCircle, mt as Globe, on as require_react, qt as Bookmark, t as X } from "./vendor-icons-DYPQno8Q.js";
import { a as require_jsx_runtime } from "./vendor-motion-DHL9Z7D6.js";
import { ut as SUPPORTED_LANGUAGES } from "./data-islamic-content-Ri1lmftv.js";
import { Bt as makeBookChapterKey, Gt as setLastReadBookChapter, Ht as saveBookReflectionNote, Jt as ISLAMIC_BOOKS_CATALOG, Kt as toggleBookChapterComplete, Lt as computeBookProgress, Rt as computeLibraryStats, Ut as setBookReaderLanguage, Vt as markBookChapterComplete, Wt as setBookReaderPreferences, Yt as ISLAMIC_BOOK_CATEGORIES, _t as triggerSuccessHaptic, gt as triggerSelectionHaptic, mt as triggerLightHaptic, qt as toggleSavedBook, zt as loadIslamicBooksState } from "./index-XQOItMCL.js";
import { D as FlagshipScreenHeader, T as playGentleCelebrationChime } from "./realHumanArabicAudioService-Br0PZSTj.js";
import { a as getBookUiLabels, c as translateBookChapter, i as getBookLanguageOption, l as translateBookOverview, o as getCachedBookChapter, s as getCachedBookOverview, t as StatusCardShareModal } from "./AdultModeView-OrQuNjht.js";
// src/components/adult/IslamicBooksLibraryScreen.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_react_dom = require_react_dom();
var import_jsx_runtime = require_jsx_runtime();
/**
* Embossed hardcover Islamic book cover with spine shading and restrained gold filigree frame.
*/
var IslamicBookCover = ({ book, displayTitle, compact = false }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
	className: `relative overflow-hidden rounded-2xl select-none shadow-[0_8px_18px_rgba(7,26,17,0.22)] ${compact ? "aspect-[3/4] w-20 sm:w-24 shrink-0" : "aspect-[3/4] w-full"}`,
	style: { background: `linear-gradient(155deg, ${book.palette.coverFrom} 0%, ${book.palette.coverTo} 100%)` },
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			"aria-hidden": "true",
			className: "absolute inset-y-0 left-0 w-3",
			style: { background: `linear-gradient(90deg, ${book.palette.spine} 0%, rgba(255,255,255,0.16) 72%, rgba(0,0,0,0.24) 100%)` }
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			"aria-hidden": "true",
			className: "absolute inset-2 left-4 rounded-lg border pointer-events-none",
			style: { borderColor: `${book.palette.accent}55` }
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			viewBox: "0 0 80 80",
			"aria-hidden": "true",
			className: "absolute -right-5 -bottom-5 w-24 h-24 opacity-15 pointer-events-none",
			fill: "none",
			stroke: book.palette.accent,
			strokeWidth: "1.6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", { points: "40,6 49,24 68,18 60,36 74,48 55,54 58,72 40,62 22,72 25,54 6,48 20,36 12,18 31,24" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "40",
				cy: "40",
				r: "14"
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: `relative z-10 h-full flex flex-col justify-between text-center ${compact ? "pl-4 pr-2 py-2.5" : "pl-5 pr-3 py-4"}`,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[11px] font-semibold tracking-wide truncate",
					style: { color: `${book.palette.accent}D9` },
					children: book.category
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1 my-auto",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						dir: "rtl",
						className: `font-arabic font-bold text-white leading-snug line-clamp-2 ${compact ? "text-sm" : "text-lg sm:text-xl"}`,
						children: book.arabicTitle
					}), !compact && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-extrabold leading-tight line-clamp-2",
						style: { color: book.palette.accent },
						children: displayTitle || book.title
					})]
				}),
				!compact && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[11px] font-medium text-white/75 truncate",
					children: book.author
				})
			]
		})
	]
});
/**
* Custom accessible 11-language selector sheet (replaces native dropdowns cleanly).
*/
var BookLanguagePickerModal = ({ open, activeLanguage, title, hint, onSelect, onClose }) => {
	if (!open) return null;
	const modalContent = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		role: "dialog",
		"aria-modal": "true",
		"aria-label": title,
		className: "fixed inset-0 z-[130] bg-black/55 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4",
		onClick: onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full sm:max-w-lg rounded-t-[28px] sm:rounded-[28px] bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-subtle)] shadow-2xl overflow-hidden max-h-[85vh] flex flex-col",
			onClick: (e) => e.stopPropagation(),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "px-5 pt-5 pb-3.5 border-b border-[var(--border-subtle)] flex items-start justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "inline-flex items-center gap-1.5 text-xs font-extrabold text-[#14532D] dark:text-[#FDE68A]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Globe, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [SUPPORTED_LANGUAGES.length, " Languages Available"] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-lg font-extrabold leading-tight",
							children: title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-[var(--text-secondary)] leading-relaxed",
							children: hint
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onClose,
					"aria-label": "Close language picker",
					className: "min-w-[44px] min-h-[44px] rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--text-primary)] inline-flex items-center justify-center shrink-0 active:scale-95 transition",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "p-4 overflow-y-auto grid grid-cols-2 gap-2.5 pb-[calc(1.25rem+env(safe-area-inset-bottom))]",
				children: SUPPORTED_LANGUAGES.map((lang) => {
					const isSelected = lang.code === activeLanguage;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => onSelect(lang.code),
						"aria-pressed": isSelected,
						className: `min-h-[56px] px-3.5 py-2.5 rounded-2xl border text-left flex items-center justify-between gap-2 transition active:scale-[0.98] ${isSelected ? "bg-[#14532D] text-white border-[#DFB958] shadow-sm" : "bg-[var(--bg-elevated)] text-[var(--text-primary)] border-[var(--border-subtle)] hover:border-[#14532D]/50"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								dir: lang.dir,
								className: `text-sm font-extrabold truncate ${lang.dir === "rtl" ? "font-arabic" : ""} ${isSelected ? "text-[#FDE68A]" : "text-[var(--text-primary)]"}`,
								children: lang.nativeLabel
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: `text-[11px] font-semibold truncate ${isSelected ? "text-emerald-100/85" : "text-[var(--text-secondary)]"}`,
								children: lang.label
							})]
						}), isSelected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "w-6 h-6 rounded-full bg-[#F5B935] text-[#112A1E] flex items-center justify-center shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5 stroke-[3]" })
						})]
					}, lang.code);
				})
			})]
		})
	});
	if (typeof document !== "undefined" && document.body) return (0, import_react_dom.createPortal)(modalContent, document.body);
	return modalContent;
};
var IslamicBooksLibraryScreen = ({ defaultLanguage = "en", onLanguageChange, onToast }) => {
	const [booksState, setBooksState] = (0, import_react.useState)(() => loadIslamicBooksState());
	const [activeCategory, setActiveCategory] = (0, import_react.useState)("All");
	const [searchQuery, setSearchQuery] = (0, import_react.useState)("");
	const [languagePickerOpen, setLanguagePickerOpen] = (0, import_react.useState)(false);
	const [selectedBookId, setSelectedBookId] = (0, import_react.useState)(null);
	const [activeChapterIdx, setActiveChapterIdx] = (0, import_react.useState)(null);
	const [sharePayload, setSharePayload] = (0, import_react.useState)(null);
	const [translatedOverview, setTranslatedOverview] = (0, import_react.useState)(null);
	const [overviewLoading, setOverviewLoading] = (0, import_react.useState)(false);
	const [overviewError, setOverviewError] = (0, import_react.useState)(null);
	const [translatedChapter, setTranslatedChapter] = (0, import_react.useState)(null);
	const [chapterLoading, setChapterLoading] = (0, import_react.useState)(false);
	const [chapterError, setChapterError] = (0, import_react.useState)(null);
	const [translationRetryNonce, setTranslationRetryNonce] = (0, import_react.useState)(0);
	const activeLanguage = booksState.readerLanguage || defaultLanguage || "en";
	const langOption = (0, import_react.useMemo)(() => getBookLanguageOption(activeLanguage), [activeLanguage]);
	const ui = (0, import_react.useMemo)(() => getBookUiLabels(activeLanguage), [activeLanguage]);
	const isReadingRtl = langOption.dir === "rtl";
	const stats = (0, import_react.useMemo)(() => computeLibraryStats(booksState), [booksState]);
	const continueBook = (0, import_react.useMemo)(() => {
		if (booksState.lastRead) {
			const found = ISLAMIC_BOOKS_CATALOG.find((b) => b.id === booksState.lastRead?.bookId);
			if (found) return {
				book: found,
				chapterIndex: Math.min(booksState.lastRead.chapterIndex, Math.max(0, found.chapters.length - 1)),
				isResuming: true
			};
		}
		return {
			book: ISLAMIC_BOOKS_CATALOG[0],
			chapterIndex: 0,
			isResuming: false
		};
	}, [booksState.lastRead]);
	const filteredBooks = (0, import_react.useMemo)(() => {
		const q = searchQuery.trim().toLowerCase();
		return ISLAMIC_BOOKS_CATALOG.filter((book) => {
			if (activeCategory === "Saved" && !booksState.savedBookIds.includes(book.id)) return false;
			if (activeCategory !== "All" && activeCategory !== "Saved" && book.category !== activeCategory) return false;
			if (!q) return true;
			const localized = getCachedBookOverview(book.id, activeLanguage);
			return book.title.toLowerCase().includes(q) || book.arabicTitle.toLowerCase().includes(q) || book.author.toLowerCase().includes(q) || book.category.toLowerCase().includes(q) || book.summary.toLowerCase().includes(q) || book.sourceLabel.toLowerCase().includes(q) || (book.searchKeywords || []).some((kw) => kw.toLowerCase().includes(q)) || (localized?.title.toLowerCase().includes(q) ?? false) || (localized?.summary.toLowerCase().includes(q) ?? false) || book.chapters.some((ch) => ch.title.toLowerCase().includes(q));
		});
	}, [
		activeCategory,
		searchQuery,
		booksState.savedBookIds,
		activeLanguage
	]);
	const selectedBook = (0, import_react.useMemo)(() => selectedBookId ? ISLAMIC_BOOKS_CATALOG.find((b) => b.id === selectedBookId) || null : null, [selectedBookId]);
	const activeChapter = selectedBook && activeChapterIdx !== null ? selectedBook.chapters[activeChapterIdx] || selectedBook.chapters[0] : null;
	(0, import_react.useEffect)(() => {
		if (!selectedBook) {
			setTranslatedOverview(null);
			setOverviewLoading(false);
			setOverviewError(null);
			return;
		}
		if (activeLanguage === "en") {
			setTranslatedOverview(null);
			setOverviewLoading(false);
			setOverviewError(null);
			return;
		}
		const cached = getCachedBookOverview(selectedBook.id, activeLanguage);
		if (cached) {
			setTranslatedOverview(cached);
			setOverviewLoading(false);
			setOverviewError(null);
			return;
		}
		let cancelled = false;
		setTranslatedOverview(null);
		setOverviewLoading(true);
		setOverviewError(null);
		translateBookOverview(selectedBook, activeLanguage).then((res) => {
			if (cancelled) return;
			setOverviewLoading(false);
			if (res.ok) setTranslatedOverview(res.data);
			else setOverviewError(res.error);
		});
		return () => {
			cancelled = true;
		};
	}, [
		selectedBook,
		activeLanguage,
		translationRetryNonce
	]);
	(0, import_react.useEffect)(() => {
		if (!selectedBook || !activeChapter) {
			setTranslatedChapter(null);
			setChapterLoading(false);
			setChapterError(null);
			return;
		}
		if (activeLanguage === "en") {
			setTranslatedChapter(null);
			setChapterLoading(false);
			setChapterError(null);
			return;
		}
		const cached = getCachedBookChapter(selectedBook.id, activeChapter.id, activeLanguage);
		if (cached) {
			setTranslatedChapter(cached);
			setChapterLoading(false);
			setChapterError(null);
			return;
		}
		let cancelled = false;
		setTranslatedChapter(null);
		setChapterLoading(true);
		setChapterError(null);
		translateBookChapter(selectedBook, activeChapter, activeLanguage).then((res) => {
			if (cancelled) return;
			setChapterLoading(false);
			if (res.ok) setTranslatedChapter(res.data);
			else setChapterError(res.error);
		});
		return () => {
			cancelled = true;
		};
	}, [
		selectedBook,
		activeChapter,
		activeLanguage,
		translationRetryNonce
	]);
	(0, import_react.useEffect)(() => {
		if (defaultLanguage && booksState.readerLanguage !== defaultLanguage) setBooksState(setBookReaderLanguage(defaultLanguage));
	}, [defaultLanguage]);
	const handleSelectReadingLanguage = (code) => {
		triggerSelectionHaptic();
		setBooksState(setBookReaderLanguage(code));
		onLanguageChange?.(code);
		setLanguagePickerOpen(false);
		const chosen = getBookLanguageOption(code);
		onToast?.(`Language switched to ${chosen.nativeLabel} (${chosen.label}).`);
	};
	const handleOpenBook = (book, jumpToChapterIdx) => {
		triggerSelectionHaptic();
		setSelectedBookId(book.id);
		if (typeof jumpToChapterIdx === "number") {
			const clamped = Math.max(0, Math.min(jumpToChapterIdx, book.chapters.length - 1));
			setActiveChapterIdx(clamped);
			setBooksState(setLastReadBookChapter(book.id, clamped));
		} else setActiveChapterIdx(null);
		if (typeof window !== "undefined") window.scrollTo({
			top: 0,
			behavior: "smooth"
		});
	};
	const handleOpenChapter = (book, chapterIdx) => {
		triggerSelectionHaptic();
		const clamped = Math.max(0, Math.min(chapterIdx, book.chapters.length - 1));
		setActiveChapterIdx(clamped);
		setBooksState(setLastReadBookChapter(book.id, clamped));
		if (typeof window !== "undefined") window.scrollTo({
			top: 0,
			behavior: "smooth"
		});
	};
	const handleToggleSave = (bookId, bookTitle) => {
		triggerLightHaptic();
		const next = toggleSavedBook(bookId);
		setBooksState(next);
		const saved = next.savedBookIds.includes(bookId);
		onToast?.(saved ? `Saved "${bookTitle}" to your bookshelf.` : `Removed "${bookTitle}" from Saved.`);
	};
	const handleToggleChapterComplete = (book, chapterId) => {
		const key = makeBookChapterKey(book.id, chapterId);
		const alreadyDone = booksState.completedChapterKeys.includes(key);
		const next = toggleBookChapterComplete(book.id, chapterId);
		setBooksState(next);
		if (!alreadyDone) {
			triggerSuccessHaptic();
			playGentleCelebrationChime("star");
			const progress = computeBookProgress(book, next.completedChapterKeys);
			onToast?.(progress.isFinished ? `MashaAllah! Completed "${book.title}"!` : `Chapter marked complete (${progress.completedCount}/${progress.totalCount}).`);
		} else triggerLightHaptic();
	};
	const handleCompleteAndNextChapter = (book, currentIdx) => {
		const chapter = book.chapters[currentIdx];
		if (!chapter) return;
		const nextState = markBookChapterComplete(book.id, chapter.id);
		setBooksState(nextState);
		triggerSuccessHaptic();
		playGentleCelebrationChime("star");
		if (currentIdx + 1 < book.chapters.length) {
			handleOpenChapter(book, currentIdx + 1);
			onToast?.(`Chapter ${chapter.number} completed! Moving to Chapter ${chapter.number + 1}.`);
		} else {
			setActiveChapterIdx(null);
			onToast?.(`MashaAllah! You completed "${book.title}".`);
		}
	};
	const readerSurfaceClasses = {
		ivory: "bg-[var(--bg-surface)] text-[var(--text-primary)] border-[var(--border-subtle)]",
		sepia: "bg-[#F7EFE0] text-[#2B2115] border-[#DFCFAF]",
		night: "bg-[#081F15] text-[#ECFDF5] border-[#1D5238]"
	};
	const readerParagraphSize = {
		sm: isReadingRtl ? "text-base leading-[2.05]" : "text-sm leading-relaxed",
		md: isReadingRtl ? "text-lg leading-[2.1]" : "text-base leading-[1.8]",
		lg: isReadingRtl ? "text-xl leading-[2.15]" : "text-lg leading-[1.85]"
	};
	const filterTabs = [
		"All",
		"Saved",
		...ISLAMIC_BOOK_CATEGORIES
	];
	const renderLanguageButton = (compactPill = false) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick: () => {
			triggerSelectionHaptic();
			setLanguagePickerOpen(true);
		},
		"aria-label": `${ui.chooseLanguageTitle}: ${langOption.nativeLabel}`,
		className: `min-h-[40px] rounded-full bg-white/14 border border-[#DFB958]/50 text-[#FDE68A] inline-flex items-center gap-1.5 font-extrabold active:scale-95 transition whitespace-nowrap ${compactPill ? "px-2.5 text-[11px]" : "px-3 text-xs"}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Globe, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "max-w-[92px] truncate",
			children: langOption.nativeLabel
		})]
	});
	if (selectedBook && activeChapter && activeChapterIdx !== null) {
		const isChapterDone = booksState.completedChapterKeys.includes(makeBookChapterKey(selectedBook.id, activeChapter.id));
		const bookProgress = computeBookProgress(selectedBook, booksState.completedChapterKeys);
		const hasPrev = activeChapterIdx > 0;
		const hasNext = activeChapterIdx < selectedBook.chapters.length - 1;
		const noteText = booksState.bookNotes[selectedBook.id] || "";
		const isNightReader = booksState.readerTheme === "night";
		const isSepiaReader = booksState.readerTheme === "sepia";
		const displayBookTitle = translatedChapter?.bookTitle || translatedOverview?.title || selectedBook.title;
		const displayChapterTitle = translatedChapter?.title || translatedOverview?.chapterTitles?.[activeChapterIdx] || activeChapter.title;
		const displayQuoteRef = translatedChapter?.quoteRef || activeChapter.quoteRef;
		const displayParagraphs = translatedChapter?.paragraphs || activeChapter.paragraphs;
		const displayTakeaway = translatedChapter?.keyTakeaway || activeChapter.keyTakeaway;
		const displaySourceLabel = translatedOverview?.sourceLabel || selectedBook.sourceLabel;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "pb-[calc(2rem+env(safe-area-inset-bottom))] bg-[var(--bg-app)] text-[var(--text-primary)] min-h-full",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlagshipScreenHeader, {
					title: displayBookTitle,
					subtitle: `Ch. ${activeChapter.number}/${selectedBook.chapters.length} · ${selectedBook.author}`,
					showBack: false,
					rightSlot: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => {
							triggerSelectionHaptic();
							setSharePayload({
								badge: `${selectedBook.category.toUpperCase()} · ISLAMIC BOOKS`,
								title: `${displayBookTitle} — Ch. ${activeChapter.number}`,
								arabic: activeChapter.arabicQuote,
								translit: displayChapterTitle,
								body: displayTakeaway,
								source: `${selectedBook.author} · ${displayQuoteRef}`,
								fileNameSlug: `book-${selectedBook.id}-${activeChapter.id}`
							});
						},
						"aria-label": "Share chapter quote as Status Card",
						className: "min-w-[44px] min-h-[44px] rounded-full bg-white/12 border border-[#DFB958]/40 text-[#FDE68A] inline-flex items-center justify-center active:scale-95 transition",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { className: "w-4 h-4" })
					}),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2 pt-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									triggerSelectionHaptic();
									setActiveChapterIdx(null);
								},
								className: "min-h-[40px] px-3 rounded-full bg-white/12 border border-white/20 text-xs font-extrabold text-white inline-flex items-center gap-1 active:scale-95 transition",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: ui.backToBook })]
							}), renderLanguageButton(true)]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								role: "group",
								"aria-label": "Reader paper theme",
								className: "inline-flex items-center bg-black/25 p-0.5 rounded-full border border-white/15",
								children: [
									{
										id: "ivory",
										label: "Day"
									},
									{
										id: "sepia",
										label: "Sepia"
									},
									{
										id: "night",
										label: "Night"
									}
								].map((themeOpt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										triggerLightHaptic();
										setBooksState(setBookReaderPreferences({ readerTheme: themeOpt.id }));
									},
									className: `min-h-[34px] px-2.5 rounded-full text-[11px] font-extrabold transition ${booksState.readerTheme === themeOpt.id ? "bg-[#F5B935] text-[#112A1E]" : "text-emerald-100/85"}`,
									children: themeOpt.label
								}, themeOpt.id))
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								role: "group",
								"aria-label": "Reader text size",
								className: "inline-flex items-center bg-black/25 p-0.5 rounded-full border border-white/15",
								children: [
									{
										id: "sm",
										label: "A-"
									},
									{
										id: "md",
										label: "A"
									},
									{
										id: "lg",
										label: "A+"
									}
								].map((sz) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										triggerLightHaptic();
										setBooksState(setBookReaderPreferences({ readerFontSize: sz.id }));
									},
									className: `min-h-[34px] min-w-[32px] px-2 rounded-full text-[11px] font-semibold transition ${booksState.readerFontSize === sz.id ? "bg-[#F5B935] text-[#112A1E]" : "text-emerald-100/85"}`,
									children: sz.label
								}, sz.id))
							})]
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
					className: "px-4 pt-4 max-w-3xl mx-auto space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-secondary)] tabular-nums",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								"Chapter ",
								activeChapter.number,
								" / ",
								selectedBook.chapters.length,
								" · ",
								langOption.nativeLabel
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [bookProgress.pct, "%"] })]
						}),
						chapterLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl bg-[var(--bg-surface)] border border-[#DFB958]/50 px-4 py-3 flex items-center gap-2.5 text-xs font-bold text-[#14532D] dark:text-[#FDE68A]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								ui.translatingLabel,
								" (",
								langOption.nativeLabel,
								")"
							] })]
						}),
						!chapterLoading && chapterError && activeLanguage !== "en" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl bg-[var(--bg-surface)] border border-amber-400/50 px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[var(--text-secondary)] font-semibold flex-1 min-w-[200px]",
								children: ui.translationFallbackNotice
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setTranslationRetryNonce((n) => n + 1),
								className: "min-h-[38px] px-3 rounded-full bg-[#14532D] text-[#FDE68A] font-extrabold inline-flex items-center gap-1.5 shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: ui.translationRetry })]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							dir: isReadingRtl && translatedChapter ? "rtl" : "ltr",
							className: `rounded-[24px] border p-5 sm:p-7 space-y-5 shadow-[0_6px_22px_rgba(18,52,32,0.07)] transition-colors ${readerSurfaceClasses[booksState.readerTheme]} ${isReadingRtl && translatedChapter ? "text-right font-arabic" : ""}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
									className: "space-y-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: `text-xs font-bold ${isNightReader ? "text-[#FDE68A]" : isSepiaReader ? "text-[#7C4A15]" : "text-[#14532D] dark:text-[#FDE68A]"}`,
										children: [
											selectedBook.category,
											" · ",
											displaySourceLabel
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "text-xl sm:text-2xl font-extrabold leading-snug",
										children: displayChapterTitle
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: `rounded-2xl border p-4 space-y-2 text-center ${isNightReader ? "bg-white/6 border-[#DFB958]/40" : isSepiaReader ? "bg-[#EFE3CA] border-[#D6BE93]" : "bg-[var(--bg-elevated)] border-[#DFB958]/45"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										dir: "rtl",
										className: "font-arabic text-2xl sm:text-[28px] font-bold leading-[1.9]",
										children: activeChapter.arabicQuote
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: `text-xs font-semibold ${isNightReader ? "text-emerald-200/85" : isSepiaReader ? "text-[#6B5032]" : "text-[var(--text-secondary)]"}`,
										children: displayQuoteRef
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: `space-y-4 ${readerParagraphSize[booksState.readerFontSize]}`,
									children: displayParagraphs.map((para, pIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "max-w-[68ch]",
										children: para
									}, pIdx))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: `rounded-2xl border p-4 space-y-1.5 ${isNightReader ? "bg-emerald-900/45 border-emerald-500/40" : isSepiaReader ? "bg-[#E9DBBF] border-[#C9AF7E]" : "bg-[#EAF5E4]/80 dark:bg-emerald-950/50 border-[#C3DFB2] dark:border-emerald-700/50"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: `text-xs font-extrabold ${isNightReader ? "text-[#FDE68A]" : isSepiaReader ? "text-[#4B361C]" : "text-[#14532D] dark:text-[#FDE68A]"}`,
										children: ui.keyReflection
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm font-semibold leading-relaxed",
										children: displayTakeaway
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "rounded-[24px] bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-4 space-y-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									htmlFor: "ilmizo-book-note",
									className: "text-xs font-extrabold text-[var(--text-primary)] inline-flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "w-4 h-4 text-[#14532D] dark:text-[#FDE68A]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: ui.personalNote })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] font-semibold text-[var(--text-muted)]",
									children: "Saved privately on device"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								id: "ilmizo-book-note",
								rows: 3,
								value: noteText,
								onChange: (e) => {
									setBooksState(saveBookReflectionNote(selectedBook.id, e.target.value));
								},
								placeholder: ui.notePlaceholder,
								className: "w-full rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[#14532D]/40"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2.5 pt-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => handleCompleteAndNextChapter(selectedBook, activeChapterIdx),
								className: "w-full min-h-[50px] px-4 rounded-2xl bg-gradient-to-b from-[#FDE073] via-[#F5B935] to-[#E5A31E] text-[#112A1E] text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-5 h-5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: hasNext ? isChapterDone ? `${ui.next} · Ch. ${activeChapter.number + 1}` : `${ui.completeAndNext} · Ch. ${activeChapter.number + 1}` : isChapterDone ? `${ui.completed} ✓ · ${ui.backToBook}` : `${ui.markComplete} ✓` })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									disabled: !hasPrev,
									onClick: () => handleOpenChapter(selectedBook, activeChapterIdx - 1),
									className: "min-h-[46px] px-3 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs font-extrabold text-[var(--text-primary)] inline-flex items-center justify-center gap-1.5 disabled:opacity-45 active:scale-95 transition",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: ui.previous })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => handleToggleChapterComplete(selectedBook, activeChapter.id),
									className: `min-h-[46px] px-3 rounded-2xl border text-xs font-extrabold inline-flex items-center justify-center gap-1.5 active:scale-95 transition ${isChapterDone ? "bg-[#EAF5E4] dark:bg-emerald-900/50 border-[#22C55E]/55 text-[#14532D] dark:text-[#FDE68A]" : "bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-primary)]"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isChapterDone ? `${ui.completed} ✓` : ui.markComplete })]
								})]
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusCardShareModal, {
					payload: sharePayload,
					onClose: () => setSharePayload(null),
					onToast
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookLanguagePickerModal, {
					open: languagePickerOpen,
					activeLanguage,
					title: ui.chooseLanguageTitle,
					hint: ui.chooseLanguageHint,
					onSelect: handleSelectReadingLanguage,
					onClose: () => setLanguagePickerOpen(false)
				})
			]
		});
	}
	if (selectedBook) {
		const progress = computeBookProgress(selectedBook, booksState.completedChapterKeys);
		const isSaved = booksState.savedBookIds.includes(selectedBook.id);
		const nextUnreadIdx = selectedBook.chapters.findIndex((ch) => !booksState.completedChapterKeys.includes(makeBookChapterKey(selectedBook.id, ch.id)));
		const resumeIdx = nextUnreadIdx >= 0 ? nextUnreadIdx : 0;
		const displayTitle = translatedOverview?.title || selectedBook.title;
		const displaySummary = translatedOverview?.summary || selectedBook.summary;
		const displaySource = translatedOverview?.sourceLabel || selectedBook.sourceLabel;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "pb-[calc(2rem+env(safe-area-inset-bottom))] bg-[var(--bg-app)] text-[var(--text-primary)] min-h-full",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlagshipScreenHeader, {
					title: displayTitle,
					subtitle: selectedBook.author,
					showBack: false,
					rightSlot: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => handleToggleSave(selectedBook.id, displayTitle),
						"aria-label": isSaved ? "Remove book from saved shelf" : "Save book to shelf",
						"aria-pressed": isSaved,
						className: "min-w-[44px] min-h-[44px] rounded-full bg-white/12 border border-[#DFB958]/40 text-[#FDE68A] inline-flex items-center justify-center active:scale-95 transition",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bookmark, { className: `w-4 h-4 ${isSaved ? "fill-current" : ""}` })
					}),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-2 pt-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								triggerSelectionHaptic();
								setSelectedBookId(null);
							},
							className: "min-h-[40px] px-3 rounded-full bg-white/12 border border-white/20 text-xs font-extrabold text-white inline-flex items-center gap-1 active:scale-95 transition",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: ui.backToBooks })]
						}), renderLanguageButton(false)]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
					className: "px-4 pt-4 max-w-4xl mx-auto space-y-5",
					children: [
						overviewLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl bg-[var(--bg-surface)] border border-[#DFB958]/50 px-4 py-3 flex items-center gap-2.5 text-xs font-bold text-[#14532D] dark:text-[#FDE68A]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								ui.translatingLabel,
								" (",
								langOption.nativeLabel,
								")"
							] })]
						}),
						!overviewLoading && overviewError && activeLanguage !== "en" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl bg-[var(--bg-surface)] border border-amber-400/50 px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[var(--text-secondary)] font-semibold flex-1 min-w-[200px]",
								children: ui.translationFallbackNotice
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setTranslationRetryNonce((n) => n + 1),
								className: "min-h-[38px] px-3 rounded-full bg-[#14532D] text-[#FDE68A] font-extrabold inline-flex items-center gap-1.5 shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: ui.translationRetry })]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							dir: isReadingRtl && translatedOverview ? "rtl" : "ltr",
							className: `rounded-[24px] bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-4 sm:p-5 shadow-[0_6px_20px_rgba(18,52,32,0.06)] flex flex-col sm:flex-row gap-4 ${isReadingRtl && translatedOverview ? "text-right" : ""}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IslamicBookCover, {
									book: selectedBook,
									displayTitle,
									compact: true
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 flex-1 space-y-1.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs font-semibold text-[var(--text-secondary)]",
											children: [
												selectedBook.category,
												" · ",
												selectedBook.level,
												" · ",
												selectedBook.readingTimeMin,
												" min"
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
											className: "text-lg sm:text-xl font-extrabold text-[var(--text-primary)] leading-tight",
											children: displayTitle
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											dir: "rtl",
											className: "font-arabic text-lg font-bold text-[#14532D] dark:text-[#FDE68A]",
											children: selectedBook.arabicTitle
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-medium text-[var(--text-secondary)]",
											children: displaySource
										})
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "sm:border-l sm:border-[var(--border-subtle)] sm:pl-4 flex-1 flex flex-col justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-[var(--text-secondary)] leading-relaxed",
									children: displaySummary
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between text-xs font-bold text-[var(--text-secondary)] tabular-nums",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
												progress.completedCount,
												" / ",
												progress.totalCount,
												" ",
												ui.chaptersHeading,
												" · ",
												langOption.nativeLabel
											] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [progress.pct, "%"] })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "h-2 rounded-full bg-[var(--bg-subtle)] overflow-hidden",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "h-full rounded-full bg-gradient-to-r from-[#14532D] via-[#22C55E] to-[#F59E0B] transition-all duration-300",
												style: { width: `${progress.pct}%` }
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => handleOpenChapter(selectedBook, resumeIdx),
											className: "w-full min-h-[48px] px-4 rounded-2xl bg-gradient-to-r from-[#0F3F24] via-[#14532D] to-[#1A6338] text-white border border-[#DFB958]/60 text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-4 h-4 text-[#FDE68A]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: progress.completedCount > 0 ? `${ui.continueReading} · Ch. ${resumeIdx + 1}` : `${ui.readChapter} 1 (${langOption.nativeLabel})` })]
										})
									]
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							"aria-label": "Book Chapters",
							className: "space-y-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: "text-sm font-extrabold text-[var(--text-primary)] px-1",
								children: [
									ui.chaptersHeading,
									" (",
									selectedBook.chapters.length,
									")"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "rounded-[24px] bg-[var(--bg-surface)] border border-[var(--border-subtle)] divide-y divide-[var(--border-subtle)] overflow-hidden",
								children: selectedBook.chapters.map((chapter, idx) => {
									const done = booksState.completedChapterKeys.includes(makeBookChapterKey(selectedBook.id, chapter.id));
									const localizedChapterTitle = translatedOverview?.chapterTitles?.[idx] || chapter.title;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => handleOpenChapter(selectedBook, idx),
										className: "w-full min-h-[68px] px-4 py-3.5 text-left flex items-center justify-between gap-3 hover:bg-[var(--bg-elevated)] active:scale-[0.99] transition",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-start gap-3 min-w-0 flex-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: `w-9 h-9 rounded-full text-xs font-extrabold flex items-center justify-center shrink-0 tabular-nums ${done ? "bg-[#22C55E] text-emerald-950" : "bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[#14532D] dark:text-[#FDE68A]"}`,
												children: done ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4" }) : String(chapter.number).padStart(2, "0")
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												dir: isReadingRtl && translatedOverview ? "rtl" : "ltr",
												className: `min-w-0 flex-1 ${isReadingRtl && translatedOverview ? "text-right" : ""}`,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-sm font-extrabold text-[var(--text-primary)] leading-snug",
													children: localizedChapterTitle
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs text-[var(--text-secondary)] truncate mt-0.5",
													children: chapter.quoteRef
												})]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4 text-[var(--text-muted)] shrink-0" })]
									}, chapter.id);
								})
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookLanguagePickerModal, {
					open: languagePickerOpen,
					activeLanguage,
					title: ui.chooseLanguageTitle,
					hint: ui.chooseLanguageHint,
					onSelect: handleSelectReadingLanguage,
					onClose: () => setLanguagePickerOpen(false)
				})
			]
		});
	}
	const continueProgress = computeBookProgress(continueBook.book, booksState.completedChapterKeys);
	const continueLocalized = getCachedBookOverview(continueBook.book.id, activeLanguage);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "pb-[calc(2rem+env(safe-area-inset-bottom))] bg-[var(--bg-app)] text-[var(--text-primary)] min-h-full",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlagshipScreenHeader, {
				title: ui.libraryTitle,
				subtitle: ui.librarySubtitle,
				extraBottomPadding: false,
				rightSlot: renderLanguageButton(false),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
							className: "w-4 h-4 text-emerald-200/80 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none",
							"aria-hidden": "true"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "search",
							value: searchQuery,
							onChange: (e) => setSearchQuery(e.target.value),
							placeholder: ui.searchPlaceholder,
							"aria-label": "Search Islamic Books",
							className: "w-full min-h-[44px] pl-10 pr-10 rounded-2xl bg-white/12 border border-white/20 text-sm text-white placeholder:text-emerald-100/70 focus:outline-none focus:ring-2 focus:ring-[#FDE68A]/70"
						}),
						searchQuery && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setSearchQuery(""),
							"aria-label": "Clear book search",
							className: "w-9 h-9 rounded-full text-emerald-100 hover:bg-white/10 inline-flex items-center justify-center absolute right-1 top-1/2 -translate-y-1/2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "px-4 pt-4 max-w-6xl mx-auto space-y-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						"aria-label": "Quick Book Reading Language Selector",
						className: "flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5",
						children: [[
							"en",
							"ur",
							"hi",
							"hinglish",
							"ar"
						].map((code) => {
							const opt = getBookLanguageOption(code);
							const active = activeLanguage === code;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => handleSelectReadingLanguage(code),
								"aria-pressed": active,
								className: `min-h-[38px] px-3 rounded-full text-xs font-extrabold whitespace-nowrap shrink-0 border transition active:scale-95 ${active ? "bg-[#14532D] text-[#FDE68A] border-[#DFB958]/80 shadow-2xs" : "bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:text-[var(--text-primary)]"}`,
								children: opt.nativeLabel
							}, code);
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								triggerSelectionHaptic();
								setLanguagePickerOpen(true);
							},
							className: "min-h-[38px] px-3 rounded-full text-xs font-extrabold whitespace-nowrap shrink-0 border border-[#DFB958]/60 bg-[#FEF9E7] dark:bg-emerald-950/60 text-[#14532D] dark:text-[#FDE68A] inline-flex items-center gap-1 active:scale-95 transition",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Globe, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "+6 Languages" })]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[var(--text-secondary)] tabular-nums px-0.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 flex-wrap",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-extrabold text-[var(--text-primary)]",
									children: [stats.totalBooks, " Books"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"aria-hidden": "true",
									children: "·"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [stats.chaptersCompleted, " Chapters Read"] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"aria-hidden": "true",
									children: "·"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									stats.savedCount,
									" ",
									ui.savedTab
								] })
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								triggerSelectionHaptic();
								setLanguagePickerOpen(true);
							},
							className: "inline-flex items-center gap-1.5 font-extrabold text-[#14532D] dark:text-[#FDE68A] hover:underline",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Globe, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								ui.readingLanguage,
								": ",
								langOption.nativeLabel
							] })]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						"aria-label": "Continue Reading",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-[24px] bg-gradient-to-br from-[#0F4A2C] via-[#0B3923] to-[#072416] text-white border border-[#DFB958]/60 p-4 sm:p-5 shadow-[0_8px_24px_rgba(7,34,21,0.18)] flex items-center gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IslamicBookCover, {
								book: continueBook.book,
								displayTitle: continueLocalized?.title || continueBook.book.title,
								compact: true
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1 space-y-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs font-bold text-[#FDE68A]",
										children: [
											continueBook.isResuming ? ui.continueReading : ui.recommendedStart,
											" ·",
											" ",
											continueBook.book.category
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										dir: isReadingRtl && continueLocalized ? "rtl" : "ltr",
										className: "text-base sm:text-lg font-extrabold leading-tight truncate",
										children: continueLocalized?.title || continueBook.book.title
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										dir: isReadingRtl && continueLocalized ? "rtl" : "ltr",
										className: "text-xs text-emerald-100/85 line-clamp-2 leading-snug",
										children: continueBook.isResuming ? `Ch. ${continueBook.chapterIndex + 1}: ${continueLocalized?.chapterTitles?.[continueBook.chapterIndex] || continueBook.book.chapters[continueBook.chapterIndex]?.title}` : continueLocalized?.summary || continueBook.book.summary
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-3 pt-0.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => handleOpenBook(continueBook.book, continueBook.chapterIndex),
											className: "min-h-[44px] px-4 rounded-full bg-gradient-to-b from-[#FDE073] via-[#F5B935] to-[#E5A31E] text-[#112A1E] text-xs font-extrabold inline-flex items-center gap-1.5 shadow-sm active:scale-95 transition whitespace-nowrap",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: continueBook.isResuming ? ui.continueReading : ui.openBook })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-xs font-bold text-emerald-100/85 tabular-nums whitespace-nowrap",
											children: [continueProgress.pct, "%"]
										})]
									})
								]
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						role: "tablist",
						"aria-label": "Filter Islamic Books by Category",
						className: "flex items-center gap-2 overflow-x-auto no-scrollbar pb-1",
						children: filterTabs.map((cat) => {
							const active = activeCategory === cat;
							const tabLabel = cat === "All" ? ui.allTab : cat === "Saved" ? `${ui.savedTab} (${booksState.savedBookIds.length})` : cat;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								role: "tab",
								"aria-selected": active,
								onClick: () => {
									triggerSelectionHaptic();
									setActiveCategory(cat);
								},
								className: `min-h-[40px] px-3.5 rounded-full text-xs font-extrabold whitespace-nowrap shrink-0 border transition active:scale-95 ${active ? "bg-[#14532D] text-[#FDE68A] border-[#DFB958]/70 shadow-2xs" : "bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:text-[var(--text-primary)]"}`,
								children: tabLabel
							}, cat);
						})
					}),
					filteredBooks.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-[24px] bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-8 text-center space-y-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookMarked, { className: "w-8 h-8 text-[var(--text-muted)] mx-auto" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-extrabold text-[var(--text-primary)]",
								children: "No books match your filter"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-[var(--text-secondary)]",
								children: [
									"Try another category or clear your search term to browse all ",
									ISLAMIC_BOOKS_CATALOG.length,
									" books."
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									setActiveCategory("All");
									setSearchQuery("");
								},
								className: "mt-2 min-h-[44px] px-4 rounded-full bg-[#14532D] text-[#FDE68A] text-xs font-extrabold",
								children: "Show All Books"
							})
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						"aria-label": "Islamic Bookshelf",
						className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5",
						children: filteredBooks.map((book) => {
							const progress = computeBookProgress(book, booksState.completedChapterKeys);
							const isSaved = booksState.savedBookIds.includes(book.id);
							const cachedOverview = getCachedBookOverview(book.id, activeLanguage);
							const cardTitle = cachedOverview?.title || book.title;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "rounded-[22px] bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-2.5 flex flex-col justify-between gap-2.5 shadow-[0_4px_14px_rgba(18,52,32,0.05)] dark:shadow-none hover:border-[#14532D]/45 dark:hover:border-[#DFB958]/45 transition",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "relative",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => handleOpenBook(book),
											"aria-label": `Open ${cardTitle} by ${book.author}`,
											className: "w-full text-left block active:scale-[0.98] transition",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IslamicBookCover, {
												book,
												displayTitle: cardTitle
											})
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => handleToggleSave(book.id, cardTitle),
											"aria-label": isSaved ? `Remove ${cardTitle} from Saved` : `Save ${cardTitle}`,
											"aria-pressed": isSaved,
											className: "absolute top-2 right-2 w-9 h-9 rounded-full bg-black/45 backdrop-blur-xs border border-white/25 text-[#FDE68A] flex items-center justify-center active:scale-90 transition",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bookmark, { className: `w-4 h-4 ${isSaved ? "fill-current" : ""}` })
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => handleOpenBook(book),
										dir: isReadingRtl && cachedOverview ? "rtl" : "ltr",
										className: `w-full space-y-1 px-0.5 ${isReadingRtl && cachedOverview ? "text-right" : "text-left"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "text-sm font-extrabold text-[var(--text-primary)] leading-snug line-clamp-2",
											children: cardTitle
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-[var(--text-secondary)] truncate",
											children: book.author
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "px-0.5 space-y-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between text-[11px] font-semibold text-[var(--text-muted)] tabular-nums",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {
												className: "w-3 h-3 shrink-0",
												"aria-hidden": "true"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [book.readingTimeMin, "m"] })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
											progress.completedCount,
											"/",
											progress.totalCount,
											" ch"
										] })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "h-1.5 rounded-full bg-[var(--bg-subtle)] overflow-hidden",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "h-full rounded-full bg-gradient-to-r from-[#14532D] to-[#22C55E] transition-all duration-300",
											style: { width: `${progress.pct}%` }
										})
									})]
								})]
							}, book.id);
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookLanguagePickerModal, {
				open: languagePickerOpen,
				activeLanguage,
				title: ui.chooseLanguageTitle,
				hint: ui.chooseLanguageHint,
				onSelect: handleSelectReadingLanguage,
				onClose: () => setLanguagePickerOpen(false)
			})
		]
	});
};
export { IslamicBooksLibraryScreen };
