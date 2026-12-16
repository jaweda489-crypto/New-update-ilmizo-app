import React, { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Headphones,
  Loader2,
  Share2,
  Sparkles,
  Volume2,
} from 'lucide-react';
import {
  loadSalahKhushuMasteredIds,
  SALAH_KHUSHU_SECTIONS,
  SalahKhushuSection,
  toggleSalahKhushuMastered,
} from '../../services/adultProblemSolversEngine';
import {
  playSalahKhushuSectionRealAudio,
  playSalahKhushuWordRealAudio,
} from '../../services/realHumanArabicAudioService';
import {
  triggerLightHaptic,
  triggerSelectionHaptic,
  triggerSuccessHaptic,
} from '../../services/hapticsService';
import { IslamicStatusCardPayload } from '../../services/statusCardShareService';
import { StatusCardShareModal } from '../shared/StatusCardShareModal';
import { LanguageCode } from '../../types/ilmizo';

interface SalahKhushuExplorerCardProps {
  language: LanguageCode;
  reciterName?: string;
  initialSectionId?: string | null;
  onMasteryChange?: (masteredIds: string[]) => void;
  onToast?: (msg: string) => void;
}

export const SalahKhushuExplorerCard: React.FC<SalahKhushuExplorerCardProps> = ({
  language,
  reciterName,
  initialSectionId = null,
  onMasteryChange,
  onToast,
}) => {
  // Null = Surah/Dua picker view; non-null = Interactive Salah Khushu Mode active!
  const [selectedSectionId, setSelectedSectionId] = useState<string | null>(initialSectionId);
  const [selectedWordIdx, setSelectedWordIdx] = useState<number>(0);
  const [slowMode, setSlowMode] = useState<boolean>(true);
  const [isLoadingAudio, setIsLoadingAudio] = useState<boolean>(false);
  const [activeAudioBadge, setActiveAudioBadge] = useState<string>('Real Qari & Studio Audio');
  const [masteredIds, setMasteredIds] = useState<string[]>(() => loadSalahKhushuMasteredIds());
  const [sharePayload, setSharePayload] = useState<IslamicStatusCardPayload | null>(null);

  const activeSection: SalahKhushuSection | null = selectedSectionId
    ? SALAH_KHUSHU_SECTIONS.find((s) => s.id === selectedSectionId) || SALAH_KHUSHU_SECTIONS[0]
    : null;
  const activeWord = activeSection
    ? activeSection.words[selectedWordIdx] || activeSection.words[0]
    : null;
  const isMastered = activeSection ? masteredIds.includes(activeSection.id) : false;

  const handleOpenKhushuSection = (sectionId: string) => {
    void triggerSelectionHaptic();
    setSelectedSectionId(sectionId);
    setSelectedWordIdx(0);
    setActiveAudioBadge('Real Qari & Studio Audio');
  };

  const handlePlayWordSegment = async (section: SalahKhushuSection, wordIdx: number) => {
    const word = section.words[wordIdx];
    if (!word) return;
    void triggerLightHaptic();
    setSelectedWordIdx(wordIdx);
    setIsLoadingAudio(true);
    try {
      const res = await playSalahKhushuWordRealAudio({
        sectionId: section.id,
        wordIndex: wordIdx,
        word,
        slowMode,
        onStatus: onToast,
      });
      if (res.ok) {
        setActiveAudioBadge(res.reciterLabel);
      }
    } finally {
      setIsLoadingAudio(false);
    }
  };

  const handlePlayFullRecitation = async (section: SalahKhushuSection) => {
    void triggerLightHaptic();
    setIsLoadingAudio(true);
    try {
      const res = await playSalahKhushuSectionRealAudio({
        section,
        slowMode,
        reciterName,
        onStatus: onToast,
      });
      if (res.ok) {
        setActiveAudioBadge(res.reciterLabel);
      }
    } finally {
      setIsLoadingAudio(false);
    }
  };

  const localizedPrimaryMeaning = activeWord
    ? language === 'ur'
      ? activeWord.ur
      : language === 'hi'
      ? activeWord.hi
      : activeWord.en
    : '';

  return (
    <section
      aria-label="Salah Khushu Mode — Word-by-Word Namaz Meaning"
      className="rounded-[24px] bg-[var(--bg-surface)] border border-[#E5E5D8] dark:border-[var(--border-subtle)] p-4 shadow-[0_6px_22px_rgba(18,52,32,0.08)] dark:shadow-none space-y-3.5"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-2.5">
        <div className="min-w-0">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold text-[#14532D] dark:text-[#FDE68A]">
            <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0" />
            <span>Salah Khushu Mode · Real Qari &amp; Human Audio</span>
          </div>
          <h3 className="text-base font-extrabold text-[var(--text-primary)] leading-tight mt-0.5">
            {activeSection ? activeSection.title : 'Understand Every Word of Your Salah'}
          </h3>
          <p className="text-xs text-[var(--text-secondary)] mt-0.5 leading-snug">
            {activeSection
              ? 'Tap any Arabic word below to reveal its meaning and hear slow human recitation.'
              : 'Select a Salah Surah or Dua to launch interactive word-by-word Khushu Mode.'}
          </p>
        </div>

        <span className="px-2.5 py-1 rounded-full bg-[#EAF5E4] dark:bg-emerald-900/60 border border-[#C3DFB2] dark:border-emerald-700/50 text-[#14532D] dark:text-[#FDE68A] text-[11px] font-extrabold tabular-nums shrink-0">
          {masteredIds.length}/{SALAH_KHUSHU_SECTIONS.length} Clear
        </span>
      </div>

      {/* Mode 1: Surah / Salah Dua Selector Cards (triggers interactive Khushu Mode on tap) */}
      {!activeSection ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5" role="list" aria-label="Select a Salah Surah or Dua">
          {SALAH_KHUSHU_SECTIONS.map((sec) => {
            const done = masteredIds.includes(sec.id);
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => handleOpenKhushuSection(sec.id)}
                className={`min-h-[82px] rounded-2xl p-3 text-left border transition active:scale-[0.98] flex flex-col justify-between gap-1.5 ${
                  done
                    ? 'bg-[#EAF5E4]/80 dark:bg-emerald-950/45 border-[#22C55E]/55'
                    : 'bg-[var(--bg-elevated)] border-[var(--border-subtle)] hover:border-[#14532D]/45 dark:hover:border-[#DFB958]/50'
                }`}
              >
                <div className="flex items-start justify-between gap-1.5 w-full">
                  <span className="text-xs font-extrabold text-[#14532D] dark:text-[#FDE68A] leading-tight">
                    {sec.shortLabel}
                  </span>
                  {done ? (
                    <CheckCircle2 className="w-4 h-4 text-[#16A34A] dark:text-emerald-400 shrink-0" />
                  ) : (
                    <ChevronRight className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
                  )}
                </div>
                <p
                  dir="rtl"
                  className="font-arabic text-base font-bold text-[var(--text-primary)] truncate w-full text-right"
                >
                  {sec.words.slice(0, 2).map((w) => w.arabic).join(' ')}
                </p>
                <p className="text-[11px] font-semibold text-[var(--text-secondary)]">
                  {sec.words.length} words · Tap for Khushu
                </p>
              </button>
            );
          })}
        </div>
      ) : (
        /* Mode 2: Active Interactive Salah Khushu Mode Workspace */
        <div className="space-y-3.5" aria-live="polite">
          {/* Top Bar: Change Surah/Dua + Quick Section Switcher */}
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <button
              type="button"
              onClick={() => {
                void triggerSelectionHaptic();
                setSelectedSectionId(null);
              }}
              className="min-h-[40px] px-3 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-xs font-extrabold text-[#14532D] dark:text-[#FDE68A] inline-flex items-center gap-1 active:scale-95 transition"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>All Salah Surahs</span>
            </button>

            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#14532D]/10 dark:bg-emerald-900/50 text-[11px] font-bold text-[#14532D] dark:text-[#FDE68A]">
              {isLoadingAudio ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />
              ) : (
                <Headphones className="w-3.5 h-3.5 shrink-0" />
              )}
              <span className="truncate max-w-[190px]">{activeAudioBadge}</span>
            </span>
          </div>

          {/* Quick Section Tabs inside Khushu Mode */}
          <div
            role="tablist"
            aria-label="Switch Salah Recitation"
            className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5"
          >
            {SALAH_KHUSHU_SECTIONS.map((sec) => {
              const selected = sec.id === activeSection.id;
              const done = masteredIds.includes(sec.id);
              return (
                <button
                  key={sec.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => handleOpenKhushuSection(sec.id)}
                  className={`min-h-[38px] px-3 rounded-full text-xs font-extrabold whitespace-nowrap border inline-flex items-center gap-1.5 transition active:scale-95 ${
                    selected
                      ? 'bg-[#14532D] text-[#FDE68A] border-[#DFB958]/70 shadow-xs'
                      : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
                  }`}
                >
                  <span>{sec.shortLabel}</span>
                  {done && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />}
                </button>
              );
            })}
          </div>

          {/* Interactive Word-by-Word Canvas */}
          <div className="rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-3.5 space-y-3">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="min-w-0">
                <p className="text-xs font-extrabold text-[var(--text-primary)]">
                  {activeSection.whereUsed}
                </p>
                <p className="text-[11px] text-[var(--text-secondary)]">
                  Word {selectedWordIdx + 1} of {activeSection.words.length} · Tap any word for slow real audio
                </p>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    void triggerSelectionHaptic();
                    setSlowMode((v) => !v);
                  }}
                  aria-pressed={slowMode}
                  className={`min-h-[40px] px-3 rounded-full border text-[11px] font-extrabold tabular-nums transition ${
                    slowMode
                      ? 'bg-[#FEF3C7] dark:bg-amber-500/20 border-[#F59E0B]/60 text-[#92400E] dark:text-[#FDE68A]'
                      : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-primary)]'
                  }`}
                >
                  {slowMode ? '0.75x Slow Audio' : '1x Normal'}
                </button>
                <button
                  type="button"
                  onClick={() => void handlePlayFullRecitation(activeSection)}
                  className="min-h-[40px] px-3.5 rounded-full bg-[#14532D] text-white text-[11px] font-extrabold inline-flex items-center gap-1.5 active:scale-95 transition"
                >
                  <Volume2 className="w-3.5 h-3.5 text-[#FDE68A]" />
                  <span>Full Qari</span>
                </button>
              </div>
            </div>

            {/* Tappable Arabic Words */}
            <div dir="rtl" className="flex flex-wrap gap-2">
              {activeSection.words.map((word, idx) => {
                const isPicked = idx === selectedWordIdx;
                return (
                  <button
                    key={`${activeSection.id}-w-${idx}`}
                    type="button"
                    onClick={() => void handlePlayWordSegment(activeSection, idx)}
                    aria-pressed={isPicked}
                    className={`min-h-[48px] px-3 py-1.5 rounded-2xl border text-right transition active:scale-95 ${
                      isPicked
                        ? 'bg-[#14532D] text-[#FDE68A] border-[#F5B921] shadow-sm'
                        : 'bg-[var(--bg-surface)] text-[var(--text-primary)] border-[var(--border-subtle)] hover:border-emerald-500/40'
                    }`}
                  >
                    <span className="font-arabic text-xl font-bold block leading-snug">
                      {word.arabic}
                    </span>
                    <span
                      dir="ltr"
                      className={`text-[11px] font-bold block ${
                        isPicked ? 'text-emerald-100' : 'text-[var(--text-muted)]'
                      }`}
                    >
                      {word.translit}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Selected Word Meaning & Slow Real Audio Spotlight */}
            {activeWord && (
              <div className="rounded-2xl bg-[var(--bg-surface)] border border-[#DFB958]/55 p-3.5 space-y-2.5 shadow-2xs">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="font-arabic text-2xl font-bold text-[#14532D] dark:text-[#FDE68A] leading-tight">
                      {activeWord.arabic}
                    </p>
                    <p className="text-xs font-extrabold text-[var(--text-secondary)]">
                      {activeWord.translit}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => void handlePlayWordSegment(activeSection, selectedWordIdx)}
                    aria-label={`Play slow real audio for ${activeWord.translit}`}
                    className="min-h-[48px] px-3.5 rounded-full bg-[#EAF5E4] dark:bg-emerald-900/60 border border-[#C3DFB2] dark:border-emerald-700/50 text-[#14532D] dark:text-[#FDE68A] text-xs font-extrabold inline-flex items-center gap-1.5 active:scale-95 transition"
                  >
                    {isLoadingAudio ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Volume2 className="w-4 h-4" />
                    )}
                    <span>{slowMode ? 'Play Slow' : 'Play Word'}</span>
                  </button>
                </div>

                <p className="text-sm font-extrabold text-[var(--text-primary)]">
                  {localizedPrimaryMeaning}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5 pt-1 text-xs">
                  <div className="rounded-xl bg-[var(--bg-subtle)] px-2.5 py-1.5">
                    <span className="text-[11px] font-bold text-[var(--text-muted)] block">
                      English
                    </span>
                    <span className="font-bold text-[var(--text-primary)]">{activeWord.en}</span>
                  </div>
                  <div className="rounded-xl bg-[var(--bg-subtle)] px-2.5 py-1.5">
                    <span className="text-[11px] font-bold text-[var(--text-muted)] block">
                      Hindi
                    </span>
                    <span className="font-bold text-[var(--text-primary)]">{activeWord.hi}</span>
                  </div>
                  <div className="rounded-xl bg-[var(--bg-subtle)] px-2.5 py-1.5" dir="rtl">
                    <span
                      dir="ltr"
                      className="text-[11px] font-bold text-[var(--text-muted)] block text-left"
                    >
                      Urdu
                    </span>
                    <span className="font-arabic text-base font-bold text-[var(--text-primary)]">
                      {activeWord.ur}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* One-Line Spiritual Khushu Tip + Mastery Toggle */}
          <div className="rounded-2xl bg-[#EAF5E4]/85 dark:bg-emerald-950/45 border border-[#C3DFB2] dark:border-emerald-700/45 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <div className="flex items-start gap-2 min-w-0">
              <BookOpen className="w-4 h-4 text-[#14532D] dark:text-[#FDE68A] shrink-0 mt-0.5" />
              <div className="min-w-0">
                <p className="text-xs font-extrabold text-[#14532D] dark:text-[#FDE68A]">
                  One-Line Spiritual Khushu Tip
                </p>
                <p className="text-xs text-[var(--text-primary)] leading-snug mt-0.5">
                  {activeSection.khushuTip}
                </p>
                <p className="text-[11px] text-[var(--text-muted)] mt-0.5">{activeSection.source}</p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0 flex-wrap">
              <button
                type="button"
                onClick={() => {
                  void triggerSelectionHaptic();
                  setSharePayload({
                    badge: 'SALAH KHUSHU · WORD MEANING',
                    title: `${activeSection.shortLabel} — Meaning in Salah`,
                    arabic: activeWord ? activeWord.arabic : activeSection.words.map((w) => w.arabic).join(' '),
                    translit: activeWord ? `${activeWord.translit} — “${localizedPrimaryMeaning}”` : activeSection.whereUsed,
                    body: activeSection.khushuTip,
                    source: activeSection.source,
                    fileNameSlug: `salah-khushu-${activeSection.id}`,
                  });
                }}
                aria-label="Share Salah Khushu Tip as Status Card"
                className="min-h-[48px] px-3.5 rounded-full bg-[#FEF3C7] dark:bg-amber-500/20 border border-[#F59E0B]/55 text-[#92400E] dark:text-[#FDE68A] text-xs font-extrabold inline-flex items-center justify-center gap-1.5 active:scale-95 transition"
              >
                <Share2 className="w-4 h-4" />
                <span>Status Card</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  const next = toggleSalahKhushuMastered(activeSection.id);
                  setMasteredIds(next);
                  onMasteryChange?.(next);
                  if (next.includes(activeSection.id)) {
                    void triggerSuccessHaptic();
                    onToast?.(`MashaAllah! "${activeSection.shortLabel}" Khushu mastered.`);
                  } else {
                    void triggerLightHaptic();
                  }
                }}
                className={`min-h-[48px] px-4 rounded-full text-xs font-extrabold inline-flex items-center justify-center gap-1.5 shrink-0 active:scale-95 transition ${
                  isMastered
                    ? 'bg-[#22C55E] text-emerald-950 shadow-xs'
                    : 'bg-[#14532D] text-[#FDE68A] shadow-xs'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{isMastered ? 'Understood ✓' : 'Mark Understood'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      <StatusCardShareModal
        payload={sharePayload}
        onClose={() => setSharePayload(null)}
        onToast={onToast}
      />
    </section>
  );
};
