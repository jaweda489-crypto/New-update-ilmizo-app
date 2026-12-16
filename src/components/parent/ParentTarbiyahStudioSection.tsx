import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Crown,
  Download,
  Heart,
  MessageCircleQuestion,
  Mic,
  Moon,
  Play,
  Printer,
  Sparkles,
  Star,
  Volume2,
} from 'lucide-react';
import { ChildProfile } from '../../types/ilmizo';
import { audioManager } from '../../services/audioManager';
import { playGentleCelebrationChime } from '../../services/celebrationEffects';
import {
  approveMadrasahCheckin,
  assignMadrasahHomework,
  ChildAskedQuestionLog,
  getActiveMadrasahAssignmentForChild,
  loadChildAskedQuestionsLog,
  loadSavedHeroStories,
  MADRASAH_JUZ_AMMA_PRESETS,
  MadrasahHifzAssignment,
  PersonalizedHeroStory,
  PRINTABLE_KITS_CATALOG,
  PrintableKitType,
  renderPersonalizedPrintableKitDataUrl,
  toggleAskedQuestionDiscussed,
} from '../../services/tarbiyahPlusEngine';
import { getNextTargetRewardForChild } from '../../services/parentRewardsEngine';
import { PersonalizedHeroStoryModal } from '../kids/PersonalizedHeroStoryModal';
import { SelectSheetField } from '../sheets/SelectSheet';

export interface ParentTarbiyahStudioSectionProps {
  child: ChildProfile;
  hasFamilyPlus: boolean;
  reciterName?: string;
  onApproveHifz: (assignment: MadrasahHifzAssignment) => void;
  onRequestUpgrade: (reason: string) => void;
  onStatusMessage: (msg: string) => void;
}

type StudioTab = 'hifz' | 'stories' | 'ask_log' | 'printables';

export const ParentTarbiyahStudioSection: React.FC<ParentTarbiyahStudioSectionProps> = ({
  child,
  hasFamilyPlus,
  reciterName = 'Mishary Rashid Alafasy',
  onApproveHifz,
  onRequestUpgrade,
  onStatusMessage,
}) => {
  const [activeTab, setActiveTab] = useState<StudioTab>('hifz');

  // 1. Madrasah Hifz state
  const [assignment, setAssignment] = useState<MadrasahHifzAssignment>(() =>
    getActiveMadrasahAssignmentForChild(child.id)
  );
  const [selectedSurahNum, setSelectedSurahNum] = useState<number>(assignment.surahNumber);
  const [startAyah, setStartAyah] = useState<number>(assignment.startAyah);
  const [endAyah, setEndAyah] = useState<number>(assignment.endAyah);
  const [dueLabel, setDueLabel] = useState<string>(assignment.dueLabel);
  const [bonusStars, setBonusStars] = useState<number>(assignment.bonusStars);
  const [parentNote, setParentNote] = useState<string>(assignment.parentNote);
  const childVoiceAudioRef = useRef<HTMLAudioElement | null>(null);

  // 2. Hero Stories state
  const [heroStories, setHeroStories] = useState<PersonalizedHeroStory[]>(() =>
    loadSavedHeroStories(child.id)
  );
  const [heroModalOpen, setHeroModalOpen] = useState(false);

  // 3. Ask About Islam Log state
  const [askLogs, setAskLogs] = useState<ChildAskedQuestionLog[]>(() =>
    loadChildAskedQuestionsLog(child.id)
  );

  // 4. Printable Kits state
  const [selectedKit, setSelectedKit] = useState<PrintableKitType>('salah_30_day');
  const [kitPreviewUrl, setKitPreviewUrl] = useState<string | null>(null);

  const nextReward = useMemo(
    () => getNextTargetRewardForChild(child.id, child.stars),
    [child.id, child.stars]
  );

  useEffect(() => {
    const latest = getActiveMadrasahAssignmentForChild(child.id);
    setAssignment(latest);
    setSelectedSurahNum(latest.surahNumber);
    setStartAyah(latest.startAyah);
    setEndAyah(latest.endAyah);
    setDueLabel(latest.dueLabel);
    setBonusStars(latest.bonusStars);
    setParentNote(latest.parentNote);
    setHeroStories(loadSavedHeroStories(child.id));
    setAskLogs(loadChildAskedQuestionsLog(child.id));
  }, [child.id]);

  // Generate live personalized printable preview whenever printables tab is active
  useEffect(() => {
    if (activeTab !== 'printables') return;
    const url = renderPersonalizedPrintableKitDataUrl({
      kitType: selectedKit,
      childName: child.name,
      rewardGoal: nextReward?.reward.title,
    });
    setKitPreviewUrl(url);
  }, [activeTab, selectedKit, child.name, nextReward?.reward.title]);

  const currentSurahPreset =
    MADRASAH_JUZ_AMMA_PRESETS.find((s) => s.surahNumber === selectedSurahNum) ||
    MADRASAH_JUZ_AMMA_PRESETS[1];

  const handleAssignHomework = (e: React.FormEvent) => {
    e.preventDefault();
    const created = assignMadrasahHomework({
      childId: child.id,
      surahNumber: currentSurahPreset.surahNumber,
      surahName: currentSurahPreset.surahName,
      startAyah: Math.max(1, Math.min(currentSurahPreset.totalAyahs, startAyah)),
      endAyah: Math.max(startAyah, Math.min(currentSurahPreset.totalAyahs, endAyah)),
      dueLabel,
      bonusStars,
      parentNote,
    });
    setAssignment(created);
    playGentleCelebrationChime('star');
    onStatusMessage(
      `Assigned ${created.surahName} (Ayah ${created.startAyah}–${created.endAyah}) to ${child.name}!`
    );
  };

  const handlePlayChildVoice = () => {
    const url = assignment.submission?.audioDataUrl;
    if (!url) {
      onStatusMessage(
        `${child.name} submitted a live recited check-in (no audio file attached).`
      );
      return;
    }
    audioManager.stopAll();
    if (!childVoiceAudioRef.current) {
      childVoiceAudioRef.current = new Audio(url);
    } else {
      childVoiceAudioRef.current.src = url;
    }
    void childVoiceAudioRef.current.play().catch(() => {});
  };

  const handlePlayQariCompare = () => {
    void audioManager.playAyahRange({
      surahNumber: assignment.surahNumber,
      startAyah: assignment.startAyah,
      endAyah: assignment.endAyah,
      repeatOption: 1,
      reciterName,
      isOnline: typeof navigator !== 'undefined' ? navigator.onLine : true,
    });
  };

  const handleApproveSubmission = () => {
    const approved = approveMadrasahCheckin(assignment.id);
    if (!approved) return;
    setAssignment(approved);
    playGentleCelebrationChime('lesson_complete');
    onApproveHifz(approved);
    onStatusMessage(
      `MashaAllah! Approved ${child.name}’s Hifz check-in and awarded +${approved.bonusStars} ★!`
    );
  };

  const handleDownloadPrintableKit = () => {
    const kitMeta =
      PRINTABLE_KITS_CATALOG.find((k) => k.id === selectedKit) || PRINTABLE_KITS_CATALOG[0];
    if (!kitMeta.freeTier && !hasFamilyPlus) {
      onRequestUpgrade(
        `Unlock all personalized printable screen-free Tarbiyah kits for ${child.name} with Family+!`
      );
      return;
    }

    const url =
      kitPreviewUrl ||
      renderPersonalizedPrintableKitDataUrl({
        kitType: selectedKit,
        childName: child.name,
        rewardGoal: nextReward?.reward.title,
      });
    if (!url) return;

    const link = document.createElement('a');
    link.href = url;
    link.download = `ilmizo-${child.name.toLowerCase().replace(/\s+/g, '-')}-${selectedKit}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    playGentleCelebrationChime('star');
    onStatusMessage(`Saved "${child.name}’s ${kitMeta.title}" printable PNG!`);
  };

  const pendingReviewCount = assignment.status === 'submitted' ? 1 : 0;
  const undiscussedQuestionsCount = askLogs.filter((l) => !l.discussedByParent).length;

  return (
    <section
      aria-label="Family Tarbiyah Plus Studio"
      className="rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-sm overflow-hidden"
    >
      {/* Compact Deep Emerald Studio Banner */}
      <div className="bg-gradient-to-r from-[#0E3F24] via-[#14532D] to-[#1A6539] text-white px-5 py-4 border-b border-[#DFB958]/40">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs font-extrabold text-[#FDE68A]">
              Family+ Tarbiyah Studio · {child.name}
            </p>
            <h2 className="text-base font-extrabold text-white leading-tight">
              Hifz Check-Ins, Hero Stories, Ask Islam & Printable Kits
            </h2>
          </div>
          <div className="w-10 h-10 rounded-2xl bg-[#FDE073]/20 border border-[#FDE073]/40 flex items-center justify-center text-[#FDE073] shrink-0">
            <Sparkles className="w-5 h-5" />
          </div>
        </div>

        {/* Clean 4-Tab Segmented Control */}
        <div
          role="tablist"
          aria-label="Tarbiyah Studio Sections"
          className="mt-3.5 grid grid-cols-2 sm:grid-cols-4 gap-1.5 bg-black/25 p-1 rounded-2xl border border-white/10"
        >
          {[
            {
              id: 'hifz' as const,
              label: pendingReviewCount > 0 ? `Hifz (${pendingReviewCount})` : 'Hifz Homework',
              icon: Mic,
            },
            {
              id: 'stories' as const,
              label: 'Hero Stories',
              icon: Moon,
            },
            {
              id: 'ask_log' as const,
              label:
                undiscussedQuestionsCount > 0
                  ? `Ask Log (${undiscussedQuestionsCount})`
                  : 'Ask Islam Log',
              icon: MessageCircleQuestion,
            },
            {
              id: 'printables' as const,
              label: 'Printable Kits',
              icon: Printer,
            },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`min-h-[42px] px-2.5 rounded-xl text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition whitespace-nowrap ${
                  active
                    ? 'bg-gradient-to-b from-[#FDE073] to-[#F5B935] text-[#112A1E] shadow-xs'
                    : 'text-emerald-100 hover:bg-white/10'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Studio Tab Content */}
      <div className="p-5 space-y-4">
        {/* TAB 1: MADRASAH HIFZ HOMEWORK & CHILD VOICE CHECK-IN */}
        {activeTab === 'hifz' && (
          <div className="space-y-4">
            {/* Review Banner if Child Submitted a Voice Check-In */}
            {assignment.status === 'submitted' && (
              <div className="rounded-2xl bg-amber-50 dark:bg-amber-950/35 border border-amber-300 dark:border-amber-600/50 p-4 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-xs font-extrabold text-amber-800 dark:text-amber-300">
                      New Recitation Check-In from {child.name}!
                    </p>
                    <h3 className="text-sm font-extrabold text-[var(--text-primary)] mt-0.5">
                      {assignment.surahName} · Ayah {assignment.startAyah}–{assignment.endAyah}
                    </h3>
                    <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                      Duration: {assignment.submission?.durationSec || 5}s · Feeling:{' '}
                      {assignment.submission?.selfRating === 'proud'
                        ? 'Proud of recitation'
                        : 'Still practicing'}
                    </p>
                  </div>
                  <span className="text-xs font-extrabold text-[#14532D] dark:text-emerald-300 tabular-nums shrink-0">
                    +{assignment.bonusStars} ★
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={handlePlayChildVoice}
                    className="min-h-[44px] px-3 rounded-xl bg-white dark:bg-slate-800 border border-[var(--border-subtle)] text-[var(--text-primary)] text-xs font-extrabold inline-flex items-center justify-center gap-1.5 active:scale-95 transition"
                  >
                    <Play className="w-3.5 h-3.5 text-[#14532D] dark:text-emerald-300 fill-current" />
                    <span>Play {child.name}’s Voice</span>
                  </button>
                  <button
                    type="button"
                    onClick={handlePlayQariCompare}
                    className="min-h-[44px] px-3 rounded-xl bg-white dark:bg-slate-800 border border-[var(--border-subtle)] text-[var(--text-primary)] text-xs font-extrabold inline-flex items-center justify-center gap-1.5 active:scale-95 transition"
                  >
                    <Volume2 className="w-3.5 h-3.5 text-amber-600 dark:text-amber-300" />
                    <span>Compare Qari Reference</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleApproveSubmission}
                  className="w-full min-h-[48px] rounded-xl bg-gradient-to-r from-[#14532D] to-[#16A34A] text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 shadow-sm active:scale-[0.98] transition"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#FDE047]" />
                  <span>MashaAllah! Approve & Award +{assignment.bonusStars} ★</span>
                </button>
              </div>
            )}

            {/* Current Active Status Summary */}
            <div className="rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-4 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs font-bold text-[var(--text-secondary)]">
                  Active Target · Due {assignment.dueLabel}
                </p>
                <p className="text-sm font-extrabold text-[var(--text-primary)] truncate">
                  {assignment.surahName} (Ayah {assignment.startAyah}–{assignment.endAyah})
                </p>
              </div>
              <span className="text-xs font-extrabold text-[#14532D] dark:text-emerald-300 capitalize shrink-0">
                {assignment.status}
              </span>
            </div>

            {/* Assign New Madrasah Hifz Target Form */}
            <form onSubmit={handleAssignHomework} className="space-y-3">
              <p className="text-xs font-extrabold text-[var(--text-primary)]">
                Set Weekly Madrasah Surah Target for {child.name}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div className="space-y-1">
                  <span className="text-xs font-bold text-[var(--text-secondary)]">Surah</span>
                  <SelectSheetField
                    value={String(selectedSurahNum)}
                    onChange={(val) => {
                      const num = Number(val);
                      setSelectedSurahNum(num);
                      const found = MADRASAH_JUZ_AMMA_PRESETS.find((s) => s.surahNumber === num);
                      setStartAyah(1);
                      setEndAyah(found ? found.totalAyahs : 4);
                    }}
                    title="Select Madrasah Surah Target"
                    subtitle="Choose a Surah for weekly Hifz homework"
                    ariaLabel="Select Madrasah Surah"
                    searchable
                    searchPlaceholder="Search Surah…"
                    options={MADRASAH_JUZ_AMMA_PRESETS.map((s) => ({
                      value: String(s.surahNumber),
                      label: `${s.surahNumber}. ${s.surahName} (${s.totalAyahs} Ayahs)`,
                    }))}
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <label className="block space-y-1">
                    <span className="text-xs font-bold text-[var(--text-secondary)]">From Ayah</span>
                    <input
                      type="number"
                      min={1}
                      max={currentSurahPreset.totalAyahs}
                      value={startAyah}
                      onChange={(e) => setStartAyah(Number(e.target.value))}
                      className="w-full min-h-[44px] rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] px-3 text-xs font-bold text-[var(--text-primary)] tabular-nums"
                    />
                  </label>
                  <label className="block space-y-1">
                    <span className="text-xs font-bold text-[var(--text-secondary)]">To Ayah</span>
                    <input
                      type="number"
                      min={startAyah}
                      max={currentSurahPreset.totalAyahs}
                      value={endAyah}
                      onChange={(e) => setEndAyah(Number(e.target.value))}
                      className="w-full min-h-[44px] rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] px-3 text-xs font-bold text-[var(--text-primary)] tabular-nums"
                    />
                  </label>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <label className="block space-y-1">
                  <span className="text-xs font-bold text-[var(--text-secondary)]">Due Day</span>
                  <input
                    type="text"
                    value={dueLabel}
                    onChange={(e) => setDueLabel(e.target.value)}
                    placeholder="This Friday"
                    className="w-full min-h-[44px] rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] px-3 text-xs font-bold text-[var(--text-primary)]"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs font-bold text-[var(--text-secondary)]">Bonus Stars</span>
                  <input
                    type="number"
                    min={5}
                    max={50}
                    step={5}
                    value={bonusStars}
                    onChange={(e) => setBonusStars(Number(e.target.value))}
                    className="w-full min-h-[44px] rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] px-3 text-xs font-bold text-[var(--text-primary)] tabular-nums"
                  />
                </label>
              </div>

              <label className="block space-y-1">
                <span className="text-xs font-bold text-[var(--text-secondary)]">
                  Encouraging Note for {child.name}
                </span>
                <input
                  type="text"
                  value={parentNote}
                  onChange={(e) => setParentNote(e.target.value)}
                  className="w-full min-h-[44px] rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] px-3 text-xs font-semibold text-[var(--text-primary)]"
                />
              </label>

              <button
                type="submit"
                className="w-full min-h-[48px] rounded-xl bg-[#14532D] text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 active:scale-[0.98] transition"
              >
                <Star className="w-4 h-4 text-[#FDE047] fill-current" />
                <span>Assign Hifz Target to {child.name}</span>
              </button>
            </form>
          </div>
        )}

        {/* TAB 2: PERSONALIZED CHILD-AS-HERO BEDTIME STORIES */}
        {activeTab === 'stories' && (
          <div className="space-y-4">
            <div className="rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/50 p-4 space-y-2">
              <p className="text-xs font-extrabold text-[#14532D] dark:text-emerald-300">
                100% Music-Free · Personalized Islamic Bedtime Stories
              </p>
              <p className="text-xs font-semibold text-[var(--text-secondary)] leading-relaxed">
                Turn today’s parenting moment (fear of the dark, sharing, truthfulness, first fast,
                calming anger) into a cozy 4-chapter bedtime story starring{' '}
                <strong className="text-[var(--text-primary)]">{child.name}</strong> with a Quran
                Ayah and Sunnah bedtime action.
              </p>
              <button
                type="button"
                onClick={() => setHeroModalOpen(true)}
                className="mt-1 w-full min-h-[48px] rounded-xl bg-gradient-to-r from-[#14532D] to-[#16A34A] text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 shadow-sm active:scale-[0.98] transition"
              >
                <Moon className="w-4 h-4 text-[#FDE047]" />
                <span>Create Tonight’s Story Starring {child.name}</span>
              </button>
            </div>

            {heroStories.length > 0 ? (
              <div className="space-y-2">
                <p className="text-xs font-extrabold text-[var(--text-secondary)]">
                  Saved Hero Stories for {child.name} ({heroStories.length})
                </p>
                {heroStories.slice(0, 4).map((st) => (
                  <div
                    key={st.id}
                    className="rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-3.5 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-extrabold text-[var(--text-primary)] truncate">
                        {st.title}
                      </p>
                      <p className="text-xs text-[var(--text-secondary)] truncate">
                        {st.ayahRef} · {st.parentWhisper}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setHeroModalOpen(true)}
                      className="min-h-[40px] px-3 rounded-xl bg-[#14532D] text-white text-xs font-extrabold shrink-0"
                    >
                      Read
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-center font-semibold text-[var(--text-secondary)] py-2">
                No personalized stories saved yet for {child.name}. Tap above to create your first
                free story!
              </p>
            )}
          </div>
        )}

        {/* TAB 3: SAFE KIDS "ASK ABOUT ISLAM" LOG + 2-MINUTE DINNER-TABLE GUIDE */}
        {activeTab === 'ask_log' && (
          <div className="space-y-3">
            <div className="rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-3.5 flex items-start gap-2.5">
              <Heart className="w-4 h-4 text-amber-600 dark:text-amber-300 shrink-0 mt-0.5" />
              <p className="text-xs font-semibold text-[var(--text-secondary)] leading-relaxed">
                Whenever {child.name} explores a question in{' '}
                <strong className="text-[var(--text-primary)]">Ask Mizo About Islam</strong>, it
                appears here with a 2-minute Dinner-Table Talking Tip so you can bond together.
              </p>
            </div>

            {askLogs.length > 0 ? (
              <div className="space-y-2.5">
                {askLogs.slice(0, 8).map((entry) => (
                  <div
                    key={entry.id}
                    className="rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-4 space-y-2.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-amber-700 dark:text-amber-300">
                          {entry.category}
                        </p>
                        <p className="text-sm font-extrabold text-[var(--text-primary)] leading-snug">
                          “{entry.questionText}”
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setAskLogs(toggleAskedQuestionDiscussed(entry.id).filter((l) => l.childId === child.id));
                        }}
                        className={`min-h-[38px] px-3 rounded-xl text-xs font-extrabold shrink-0 transition ${
                          entry.discussedByParent
                            ? 'bg-emerald-100 dark:bg-emerald-900/50 text-[#14532D] dark:text-emerald-200'
                            : 'bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-secondary)]'
                        }`}
                      >
                        {entry.discussedByParent ? 'Discussed ✓' : 'Mark Talked'}
                      </button>
                    </div>

                    <div className="rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200/80 dark:border-amber-700/40 p-3">
                      <p className="text-xs font-extrabold text-amber-900 dark:text-amber-300">
                        2-Minute Dinner-Table Tip:
                      </p>
                      <p className="text-xs font-semibold text-[var(--text-secondary)] mt-0.5 leading-relaxed">
                        {entry.parentDinnerTip}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-[var(--border-strong)] p-5 text-center space-y-1.5">
                <BookOpen className="w-6 h-6 text-[#14532D] dark:text-emerald-300 mx-auto" />
                <p className="text-sm font-extrabold text-[var(--text-primary)]">
                  Waiting for {child.name}’s First Question
                </p>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  Let {child.name} open <strong>Ask Mizo About Islam</strong> in Kids Mode (under
                  Stories or More) to safely explore faith questions!
                </p>
              </div>
            )}
          </div>
        )}

        {/* TAB 4: PERSONALIZED PRINTABLE "SCREEN-FREE" TARBIYAH KITS */}
        {activeTab === 'printables' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {PRINTABLE_KITS_CATALOG.map((kit) => {
                const active = selectedKit === kit.id;
                const locked = !kit.freeTier && !hasFamilyPlus;
                return (
                  <button
                    key={kit.id}
                    type="button"
                    onClick={() => setSelectedKit(kit.id)}
                    className={`min-h-[80px] rounded-2xl p-3 text-left border-2 transition ${
                      active
                        ? 'bg-emerald-50 dark:bg-emerald-950/50 border-[#14532D] dark:border-[#F5B935]'
                        : 'bg-[var(--bg-elevated)] border-[var(--border-subtle)]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1.5">
                      <span className="text-xs font-extrabold text-[var(--text-primary)] leading-tight">
                        {kit.title}
                      </span>
                      {locked ? (
                        <Crown className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                      ) : (
                        <span className="text-[11px] font-extrabold text-[#16A34A] shrink-0">
                          Free
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-[var(--text-secondary)] mt-1 leading-snug">
                      {kit.subtitle}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Live Personalized A4 Preview */}
            {kitPreviewUrl && (
              <div className="rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-3 flex flex-col items-center gap-3">
                <img
                  src={kitPreviewUrl}
                  alt={`Printable preview for ${child.name}`}
                  className="w-full max-w-[300px] rounded-xl border border-[var(--border-subtle)] shadow-sm"
                />
                <p className="text-xs font-semibold text-[var(--text-secondary)] text-center">
                  Personalized with <strong>{child.name}</strong>’s name · Ready for A4 home
                  printing
                </p>
              </div>
            )}

            <button
              type="button"
              onClick={handleDownloadPrintableKit}
              className="w-full min-h-[50px] rounded-2xl bg-gradient-to-r from-[#14532D] to-[#16A34A] text-white text-xs font-extrabold inline-flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition"
            >
              <Download className="w-4 h-4 text-[#FDE047]" />
              <span>
                {PRINTABLE_KITS_CATALOG.find((k) => k.id === selectedKit)?.freeTier || hasFamilyPlus
                  ? `Download ${child.name}’s Printable PNG Kit`
                  : 'Unlock All 3 Printable Kits with Family+'}
              </span>
            </button>
          </div>
        )}
      </div>

      <PersonalizedHeroStoryModal
        open={heroModalOpen}
        onClose={() => {
          setHeroModalOpen(false);
          setHeroStories(loadSavedHeroStories(child.id));
        }}
        child={child}
        hasFamilyPlus={hasFamilyPlus}
        onRequestUpgrade={onRequestUpgrade}
      />
    </section>
  );
};
