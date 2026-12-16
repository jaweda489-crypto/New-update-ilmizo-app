import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Circle,
  Flame,
  Gift,
  Heart,
  HeartHandshake,
  Mic,
  Send,
  ShieldCheck,
  Sparkles,
  Star,
} from 'lucide-react';
import { AppMode, ChildProfile, UserProfile } from '../../types/ilmizo';
import { loadWeakAyahRecords, WeakAyahRecord } from '../../services/aiVoiceRecitationCoach';
import {
  computeFamilyBarakahStreak,
  FAMILY_BARAKAH_UPDATED_EVENT,
  getLatestParentBlessingForChild,
  getLocalDateKeyForBarakah,
  getTodaysFamilyChallenge,
  isAdultFamilyBarakahDone,
  isChildFamilyBarakahDone,
  loadFamilyBarakahState,
  PARENT_BLESSING_PRESETS,
  PARENT_BLESSING_UPDATED_EVENT,
  ParentBlessingNote,
  ParentBlessingPreset,
  sendParentBlessingToChild,
  toggleAdultFamilyBarakah,
} from '../../services/familyBarakahEngine';
import { loadAllParentRewards } from '../../services/parentRewardsEngine';
import {
  triggerLightHaptic,
  triggerSelectionHaptic,
  triggerSuccessHaptic,
} from '../../services/hapticsService';
import { playGentleCelebrationChime } from '../../services/celebrationEffects';
import { getDeepUiCopy } from '../../services/deepUiLocalization';
import { BottomSheet } from '../sheets/BottomSheet';

export interface AdultFamilyAndAiCoachSectionProps {
  user: UserProfile;
  activeChild?: ChildProfile;
  childrenProfiles?: ChildProfile[];
  onOpenAiVoiceCoach: (surahNumber?: number) => void;
  onSelectMode: (mode: AppMode) => void;
  onToast?: (msg: string) => void;
}

export const AdultFamilyAndAiCoachSection: React.FC<AdultFamilyAndAiCoachSectionProps> = ({
  user,
  activeChild,
  childrenProfiles = [],
  onOpenAiVoiceCoach,
  onSelectMode,
  onToast,
}) => {
  const todayKey = useMemo(() => getLocalDateKeyForBarakah(), []);
  const todaysChallenge = useMemo(() => getTodaysFamilyChallenge(todayKey), [todayKey]);
  const ui = useMemo(() => getDeepUiCopy(user.language), [user.language]);

  const [weakAyahs, setWeakAyahs] = useState<WeakAyahRecord[]>(() => loadWeakAyahRecords());
  const [barakahState, setBarakahState] = useState(() => loadFamilyBarakahState());
  const [pendingRewardClaimsCount, setPendingRewardClaimsCount] = useState<number>(() =>
    loadAllParentRewards().filter((r) => r.status === 'requested').length
  );
  const [blessingSheetOpen, setBlessingSheetOpen] = useState<boolean>(false);
  const [selectedSender, setSelectedSender] = useState<string>('Mom & Dad');
  const [latestBlessing, setLatestBlessing] = useState<ParentBlessingNote | null>(() =>
    activeChild ? getLatestParentBlessingForChild(activeChild.id) : null
  );

  useEffect(() => {
    const refreshLiveData = () => {
      setWeakAyahs(loadWeakAyahRecords());
      setBarakahState(loadFamilyBarakahState());
      setPendingRewardClaimsCount(
        loadAllParentRewards().filter((r) => r.status === 'requested').length
      );
      setLatestBlessing(activeChild ? getLatestParentBlessingForChild(activeChild.id) : null);
    };

    window.addEventListener(FAMILY_BARAKAH_UPDATED_EVENT, refreshLiveData);
    window.addEventListener(PARENT_BLESSING_UPDATED_EVENT, refreshLiveData);
    window.addEventListener('ilmizo:recitation-studio-visibility', refreshLiveData);
    window.addEventListener('storage', refreshLiveData);
    return () => {
      window.removeEventListener(FAMILY_BARAKAH_UPDATED_EVENT, refreshLiveData);
      window.removeEventListener(PARENT_BLESSING_UPDATED_EVENT, refreshLiveData);
      window.removeEventListener('ilmizo:recitation-studio-visibility', refreshLiveData);
      window.removeEventListener('storage', refreshLiveData);
    };
  }, [activeChild]);

  const resolveBlessingText = (obj: { en: string; hi: string; ur: string; hinglish: string }) => {
    if (user.language === 'ur') return obj.ur;
    if (user.language === 'hi') return obj.hi;
    if (user.language === 'hinglish') return obj.hinglish;
    return obj.en;
  };

  const handleSendBlessingPreset = (preset: ParentBlessingPreset) => {
    if (!activeChild) return;
    const saved = sendParentBlessingToChild({
      childId: activeChild.id,
      senderName: selectedSender,
      presetId: preset.id,
      title: resolveBlessingText(preset.title),
      message: resolveBlessingText(preset.message),
      duaArabic: preset.duaArabic,
      duaMeaning: resolveBlessingText(preset.duaMeaning),
      bonusStars: preset.bonusStars,
    });
    setLatestBlessing(saved);
    setBlessingSheetOpen(false);
    void triggerSuccessHaptic();
    playGentleCelebrationChime('star');
    onToast?.(`Sent Shabash & Dua Card to ${activeChild.name} (+${preset.bonusStars} ★ waiting in Kids Mode)!`);
  };

  const topWeakAyah = weakAyahs[0];
  const adultDoneToday = isAdultFamilyBarakahDone(barakahState, todayKey);
  const childDoneToday = activeChild
    ? isChildFamilyBarakahDone(barakahState, activeChild.id, todayKey)
    : false;
  const familyStreak = computeFamilyBarakahStreak(barakahState.completedTogetherDates, todayKey);

  const pendingGoodDeedsCount = useMemo(() => {
    const allChildren = childrenProfiles.length > 0 ? childrenProfiles : activeChild ? [activeChild] : [];
    return allChildren.reduce(
      (sum, child) => sum + child.goodDeeds.filter((d) => !d.parentConfirmed).length,
      0
    );
  }, [childrenProfiles, activeChild]);

  const totalParentAlerts = pendingGoodDeedsCount + pendingRewardClaimsCount;

  const childQuestCompletedCount = useMemo(() => {
    if (!activeChild) return 0;
    return Object.values(activeChild.questStepsCompleted).filter(Boolean).length;
  }, [activeChild]);

  const handleToggleAdultChallenge = () => {
    const result = toggleAdultFamilyBarakah(todayKey);
    setBarakahState(result.state);
    if (result.newlyCompletedTogether) {
      void triggerSuccessHaptic();
      playGentleCelebrationChime('lesson_complete');
      onToast?.('MashaAllah! Both you and your child completed today’s Family Barakah Sunnah!');
    } else if (result.adultDone) {
      void triggerSelectionHaptic();
      playGentleCelebrationChime('star');
      onToast?.(
        activeChild
          ? `Your part is done! Invite ${activeChild.name} to finish together in Kids Mode.`
          : 'Your part of today’s Family Barakah Sunnah is marked done!'
      );
    } else {
      void triggerLightHaptic();
    }
  };

  return (
    <section aria-label="AI Voice Coach and Family Barakah" className="space-y-3">
      {/* 1. COMPACT 1-ROW FREE AI VOICE RECITATION COACH BAR */}
      <div className="rounded-[22px] bg-gradient-to-br from-[#0F3826] via-[#14532D] to-[#114226] text-white border border-[#DFB958]/45 shadow-[0_6px_18px_rgba(12,48,30,0.18)] px-3.5 py-3 flex items-center justify-between gap-2.5">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-300/25 to-emerald-400/20 border border-amber-300/40 flex items-center justify-center shrink-0">
            <Mic className="w-4 h-4 text-amber-200" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-extrabold text-amber-200 truncate">
              {user.language === 'en' ? '100% Free · AI Voice Coach' : ui.aiCoachEyebrow}
            </p>
            <h2 className="text-xs sm:text-sm font-extrabold text-white leading-tight truncate">
              {topWeakAyah
                ? `${topWeakAyah.surahName} (${topWeakAyah.surahNumber}:${topWeakAyah.ayahNumber})`
                : ui.aiCoachHeading}
            </h2>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            void triggerSelectionHaptic();
            onOpenAiVoiceCoach(topWeakAyah?.surahNumber || user.lastRead.surahNumber || 1);
          }}
          className="min-h-[42px] px-3.5 rounded-full bg-gradient-to-b from-[#FCE18A] to-[#EAB308] hover:brightness-105 text-[#0F291E] text-xs font-extrabold inline-flex items-center justify-center gap-1.5 shadow-xs active:scale-95 transition whitespace-nowrap shrink-0"
        >
          <Mic className="w-3.5 h-3.5 shrink-0" />
          <span>{user.language === 'en' ? 'Start' : ui.aiCoachPracticePrefix}</span>
        </button>
      </div>

      {/* 2. COMPACT TODAY'S FAMILY BARAKAH BRIDGE (ADULT <-> KIDS LIVE SYNC) */}
      <div className="rounded-[24px] bg-[var(--bg-surface)] border border-[#E6DAC0] dark:border-emerald-800/70 shadow-[0_6px_16px_rgba(20,55,35,0.06)] dark:shadow-none p-3.5 space-y-2.5">
        {/* Compact Header Row */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-emerald-100 dark:bg-emerald-900/50 text-[#14532D] dark:text-amber-300 flex items-center justify-center shrink-0">
              <HeartHandshake className="w-4 h-4" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-extrabold text-[#14532D] dark:text-amber-300 truncate">
                {user.language === 'en' ? <>Today&apos;s Family Barakah</> : ui.familyBarakahEyebrow}
              </p>
              <h3 className="text-[13px] sm:text-sm font-extrabold text-[var(--text-primary)] leading-tight truncate">
                {todaysChallenge.title}
              </h3>
            </div>
          </div>

          {familyStreak > 0 && (
            <div className="shrink-0 inline-flex items-center gap-1 text-xs font-extrabold text-amber-700 dark:text-amber-300 tabular-nums">
              <Flame className="w-3.5 h-3.5 text-amber-500 shrink-0" aria-hidden="true" />
              <span>{familyStreak}d</span>
            </div>
          )}
        </div>

        {/* Compact Side-by-Side Parent + Child Row (Always 2 Columns!) */}
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={handleToggleAdultChallenge}
            aria-pressed={adultDoneToday}
            className={`min-h-[46px] px-2.5 py-2 rounded-2xl border text-left flex items-center justify-between gap-1.5 transition active:scale-[0.98] ${
              adultDoneToday
                ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500/60 text-[#14532D] dark:text-emerald-100'
                : 'bg-[var(--bg-surface-2)] border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[#14532D]/40'
            }`}
          >
            <div className="min-w-0">
              <p className="text-[11px] font-extrabold leading-tight truncate">
                {adultDoneToday ? ui.parentPartDone : ui.markMyPartDone}
              </p>
              <p className="text-[11px] text-[var(--text-secondary)] truncate">
                {adultDoneToday ? ui.parentPartDoneSub : ui.markMyPartDoneSub}
              </p>
            </div>
            {adultDoneToday ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            ) : (
              <Circle className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
            )}
          </button>

          {activeChild && (
            <div className="min-h-[46px] px-2.5 py-2 rounded-2xl bg-[var(--bg-surface-2)] border border-[var(--border-subtle)] flex items-center justify-between gap-1.5">
              <div className="min-w-0">
                <p className="text-[11px] font-extrabold text-[var(--text-primary)] truncate">
                  {activeChild.name}: {childQuestCompletedCount}/5
                </p>
                <p className="text-[11px] text-[var(--text-secondary)] flex items-center gap-1 tabular-nums truncate">
                  <Star className="w-3 h-3 fill-amber-400 text-amber-500 shrink-0" />
                  <span className="font-bold text-amber-700 dark:text-amber-300">{activeChild.stars}</span>
                  <span aria-hidden="true">·</span>
                  <span className="truncate">
                    {childDoneToday ? ui.familyGoalDone : ui.waitingOnChild}
                  </span>
                </p>
              </div>
              {childDoneToday ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
              ) : (
                <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0" />
              )}
            </div>
          )}
        </div>

        {/* Compact Parent Alert + Shabash Dua Trigger Row */}
        {activeChild && (
          <button
            type="button"
            onClick={() => {
              void triggerSelectionHaptic();
              setBlessingSheetOpen(true);
            }}
            className="w-full min-h-[42px] px-3 py-2 rounded-2xl bg-gradient-to-r from-[#FFFDF5] via-[#FEF5D6] to-[#FBE7A8] dark:from-amber-500/18 dark:to-amber-600/12 border border-[#DFB958]/75 text-[#14281D] dark:text-[#FDE68A] text-xs font-extrabold flex items-center justify-between gap-2 active:scale-[0.98] transition"
          >
            <span className="inline-flex items-center gap-1.5 min-w-0">
              <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500/20 shrink-0" />
              <span className="truncate">
                {user.language === 'ur'
                  ? `${activeChild.name} کو شاباش اور دعا بھیجیں`
                  : user.language === 'hi'
                  ? `${activeChild.name} को शाबाश और दुआ भेजें`
                  : user.language === 'hinglish'
                  ? `${activeChild.name} Ko Shabash & Dua Bhejein`
                  : `Send Shabash & Dua to ${activeChild.name}`}
              </span>
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] font-extrabold text-[#14532D] dark:text-amber-200 shrink-0">
              <span>{latestBlessing && !latestBlessing.seenAtIso ? 'Sent ✓' : '+5 ★'}</span>
              <Send className="w-3 h-3 shrink-0" />
            </span>
          </button>
        )}

        {/* Calm Family Quick Switch Row (Surfaces Parent Alerts badge cleanly without extra box!) */}
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => {
              void triggerSelectionHaptic();
              onSelectMode('kids');
            }}
            className="min-h-[42px] px-3 rounded-full bg-[#14532D] hover:brightness-110 text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 active:scale-[0.98] transition"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-300 shrink-0" />
            <span className="truncate">
              {activeChild
                ? `${activeChild.name}${ui.childKidsWorldSuffix}`
                : ui.openKidsWorldBtn}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              void triggerSelectionHaptic();
              onSelectMode('parent');
            }}
            className={`min-h-[42px] px-3 rounded-full border text-xs font-extrabold inline-flex items-center justify-center gap-1.5 active:scale-[0.98] transition tabular-nums ${
              totalParentAlerts > 0
                ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-400/70 text-amber-950 dark:text-amber-200'
                : 'bg-[var(--bg-surface-2)] hover:bg-emerald-50 dark:hover:bg-emerald-950/50 border-[var(--border-subtle)] text-[var(--text-primary)]'
            }`}
          >
            {totalParentAlerts > 0 ? (
              <Gift className="w-3.5 h-3.5 text-amber-600 dark:text-amber-300 shrink-0" />
            ) : (
              <ShieldCheck className="w-3.5 h-3.5 text-[#14532D] dark:text-emerald-300 shrink-0" />
            )}
            <span className="truncate">
              {totalParentAlerts > 0
                ? `${ui.parentHubLabel} (${totalParentAlerts})`
                : ui.parentHubLabel}
            </span>
          </button>
        </div>
      </div>

      {/* Parent -> Kid Shabash & Dua Blessing Picker BottomSheet */}
      {activeChild && (
        <BottomSheet
          open={blessingSheetOpen}
          onClose={() => setBlessingSheetOpen(false)}
          title={
            user.language === 'ur'
              ? `${activeChild.name} کے لیے شاباش اور دعا`
              : user.language === 'hi'
              ? `${activeChild.name} के लिए शाबाश और दुआ`
              : `Send Shabash & Dua to ${activeChild.name}`
          }
          subtitle={
            user.language === 'ur'
              ? 'یہ پیغام فوراً کڈز ورلڈ میں نظر آئے گا'
              : user.language === 'hi'
              ? 'यह दुआ कार्ड तुरंत किड्स वर्ल्ड में दिखेगा'
              : 'Appears live as a loving celebration banner in Kids World (+5 Bonus Stars)'
          }
        >
          <div className="space-y-3.5">
            <div className="flex items-center gap-2 flex-wrap">
              {['Mom & Dad', 'Ammi / Mom', 'Abbu / Dad'].map((sender) => {
                const picked = selectedSender === sender;
                return (
                  <button
                    key={sender}
                    type="button"
                    onClick={() => {
                      void triggerSelectionHaptic();
                      setSelectedSender(sender);
                    }}
                    className={`min-h-[40px] px-3.5 rounded-full text-xs font-extrabold border transition ${
                      picked
                        ? 'bg-[#14532D] text-[#FDE68A] border-[#DFB958]'
                        : 'bg-[var(--bg-elevated)] text-[var(--text-primary)] border-[var(--border-subtle)]'
                    }`}
                  >
                    {sender}
                  </button>
                );
              })}
            </div>

            <div className="space-y-2.5">
              {PARENT_BLESSING_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => handleSendBlessingPreset(preset)}
                  className="w-full rounded-2xl bg-[var(--bg-elevated)] hover:border-[#14532D]/50 border border-[var(--border-subtle)] p-3.5 text-left space-y-1.5 active:scale-[0.98] transition"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold text-[#14532D] dark:text-[#FDE68A]">
                      {resolveBlessingText(preset.title)}
                    </span>
                    <span className="text-[11px] font-extrabold text-amber-700 dark:text-amber-300 tabular-nums shrink-0">
                      +{preset.bonusStars} ★
                    </span>
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] leading-snug">
                    {resolveBlessingText(preset.message)}
                  </p>
                  <p dir="rtl" className="font-arabic text-base font-bold text-[#0F3826] dark:text-emerald-200 text-right">
                    {preset.duaArabic}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </BottomSheet>
      )}
    </section>
  );
};
