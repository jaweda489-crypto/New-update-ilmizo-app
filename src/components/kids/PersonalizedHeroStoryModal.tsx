import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { FlagshipHeaderBackdrop } from '../adult/FlagshipScreenHeader';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Crown,
  Heart,
  Loader2,
  Moon,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { ChildProfile } from '../../types/ilmizo';
import { audioManager, useAudioManager } from '../../services/audioManager';
import { playKidsStudioHumanNarration } from '../../services/realHumanArabicAudioService';
import { playGentleCelebrationChime } from '../../services/celebrationEffects';
import {
  triggerAdventureMilestoneHaptic,
  triggerLightHaptic,
  triggerSelectionHaptic,
} from '../../services/hapticsService';
import {
  buildPersonalizedHeroStory,
  canCreateFreeHeroStory,
  FREE_HERO_STORIES_LIMIT,
  HERO_STORY_THEMES,
  HeroStoryThemeId,
  loadSavedHeroStories,
  PersonalizedHeroStory,
  saveHeroStory,
} from '../../services/tarbiyahPlusEngine';
import { QuestStarsShowerCelebration } from './QuestStarsShowerCelebration';

export interface PersonalizedHeroStoryModalProps {
  open: boolean;
  onClose: () => void;
  child: ChildProfile;
  hasFamilyPlus: boolean;
  onRequestUpgrade?: (reason: string) => void;
  onStoryFinished?: (story: PersonalizedHeroStory) => void;
}

export const PersonalizedHeroStoryModal: React.FC<PersonalizedHeroStoryModalProps> = ({
  open,
  onClose,
  child,
  hasFamilyPlus,
  onRequestUpgrade,
  onStoryFinished,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const audioState = useAudioManager();

  const [selectedTheme, setSelectedTheme] = useState<HeroStoryThemeId>('fear_of_dark');
  const [savedStories, setSavedStories] = useState<PersonalizedHeroStory[]>([]);
  const [activeStory, setActiveStory] = useState<PersonalizedHeroStory | null>(null);
  const [chapterIdx, setChapterIdx] = useState(0);
  const [finishedAwarded, setFinishedAwarded] = useState(false);
  const [showerBurst, setShowerBurst] = useState({ visible: false, id: 0 });
  const [isLoadingStoryVoice, setIsLoadingStoryVoice] = useState(false);
  const [storyVoiceNotice, setStoryVoiceNotice] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    setSavedStories(loadSavedHeroStories(child.id));
    setActiveStory(null);
    setChapterIdx(0);
    setFinishedAwarded(false);
  }, [open, child.id]);

  useEffect(() => {
    if (!open || typeof document === 'undefined') return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        audioManager.stopAll();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
      audioManager.stopAll();
    };
  }, [open, onClose]);

  if (typeof document === 'undefined') return null;

  const quota = canCreateFreeHeroStory(hasFamilyPlus);
  const isSpeaking =
    Boolean(audioState.activeTrackId?.startsWith('hero-story-')) &&
    (audioState.status === 'playing' || audioState.status === 'loading');

  const handleGenerateStory = () => {
    if (!quota.allowed) {
      if (onRequestUpgrade) {
        onRequestUpgrade(
          `Unlock unlimited personalized "${child.name}-as-Hero" bedtime stories with Family+!`
        );
      }
      return;
    }
    void triggerSelectionHaptic();
    playGentleCelebrationChime('star');
    const story = buildPersonalizedHeroStory({
      childId: child.id,
      childName: child.name,
      themeId: selectedTheme,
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
    void triggerLightHaptic();
    setStoryVoiceNotice(null);
    setIsLoadingStoryVoice(true);
    try {
      const res = await playKidsStudioHumanNarration({
        trackId: `hero-story-${activeStory.id}-ch-${chapterIdx}`,
        storyId: `hero-story-${activeStory.id}`,
        pageIndex: chapterIdx,
        text: `${ch.heading}. ${ch.text}`,
        language: 'en',
        voiceStyle: 'storyteller',
        rate: 0.96,
        onStatus: (msg) => setStoryVoiceNotice(msg),
      });
      if (res.ok) {
        setStoryVoiceNotice(null);
      }
    } finally {
      setIsLoadingStoryVoice(false);
    }
  };

  const handleFinishStory = () => {
    if (!activeStory) return;
    audioManager.stopAll();
    if (!finishedAwarded) {
      setFinishedAwarded(true);
      playGentleCelebrationChime('lesson_complete');
      void triggerAdventureMilestoneHaptic();
      setShowerBurst((prev) => ({ visible: true, id: prev.id + 1 }));
      onStoryFinished?.(activeStory);
    }
  };

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          key="personalized-hero-story-modal"
          role="dialog"
          aria-modal="true"
          aria-label={`Personalized Bedtime Stories starring ${child.name}`}
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
          transition={{ duration: prefersReducedMotion ? 0.12 : 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[96] w-screen h-dvh max-h-dvh bg-[var(--bg-app)] text-[var(--text-primary)] flex flex-col overflow-hidden"
        >
          {/* Flagship Emerald Mosque-Arch Storybook Header */}
          <header className="shrink-0 relative overflow-hidden bg-gradient-to-b from-[#072B1B] via-[#0D3F26] to-[#0A321F] text-white rounded-b-[24px] px-4 pt-safe pb-3.5 border-b border-[#DFB958]/40 shadow-[0_8px_22px_rgba(7,32,20,0.22)]">
            <FlagshipHeaderBackdrop />
            <div className="relative z-10 max-w-2xl mx-auto pt-2 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => {
                  audioManager.stopAll();
                  if (activeStory) {
                    setActiveStory(null);
                    setChapterIdx(0);
                  } else {
                    onClose();
                  }
                }}
                aria-label={activeStory ? 'Back to Story Themes' : 'Close Hero Story Studio'}
                className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 border border-[#DFB958]/40 text-[#FDE68A] flex items-center justify-center active:scale-95 transition shrink-0"
              >
                {activeStory ? <ArrowLeft className="w-5 h-5" /> : <X className="w-5 h-5" />}
              </button>

              <div className="text-center min-w-0">
                <p className="text-xs font-bold text-[#FDE68A] truncate">
                  100% Music-Free · Starring {child.name}
                </p>
                <h1 className="text-base font-extrabold text-white truncate">
                  {activeStory ? activeStory.title : 'Child-as-Hero Bedtime Stories'}
                </h1>
              </div>

              <div className="w-11 h-11 rounded-full bg-[#F5B935]/20 border border-[#FDE68A]/45 flex items-center justify-center text-[#FDE68A] shrink-0">
                <Moon className="w-5 h-5" />
              </div>
            </div>
          </header>

          <main className="flex-1 overflow-y-auto px-4 py-5 pb-[calc(2.5rem+env(safe-area-inset-bottom))]">
            <div className="max-w-2xl mx-auto space-y-5">
              {!activeStory ? (
                <>
                  {/* Story Builder Banner */}
                  <div className="rounded-3xl bg-gradient-to-br from-[#0F3D24] via-[#14532D] to-[#1A6338] text-white p-5 border border-[#DFB958]/50 shadow-md space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1">
                        <p className="text-xs font-extrabold text-[#FDE68A]">
                          Personalized Islamic Bedtime Studio
                        </p>
                        <h2 className="text-lg font-extrabold leading-snug">
                          Make {child.name} the Hero of Tonight’s Story
                        </h2>
                        <p className="text-xs text-emerald-100/90 leading-relaxed">
                          Pick a real-life moment from today. Ilmizo weaves {child.name}’s name into a
                          cozy 4-chapter bedtime story with a Quran Ayah & Sunnah takeaway.
                        </p>
                      </div>
                      <div className="w-12 h-12 rounded-2xl bg-[#FDE073]/20 border border-[#FDE073]/40 flex items-center justify-center text-[#FDE073] shrink-0">
                        <Sparkles className="w-6 h-6" />
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-1 text-xs font-bold text-emerald-100">
                      <span>
                        {hasFamilyPlus
                          ? 'Family+ Active · Unlimited Hero Stories'
                          : `${quota.remainingFree} of ${FREE_HERO_STORIES_LIMIT} free personalized stories left`}
                      </span>
                      {!hasFamilyPlus && (
                        <span className="inline-flex items-center gap-1 text-[#FDE68A]">
                          <Crown className="w-3.5 h-3.5" />
                          <span>Family+</span>
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Theme Grid */}
                  <div className="space-y-2.5">
                    <h3 className="text-sm font-extrabold text-[var(--text-primary)]">
                      Choose Today’s Real-Life Theme
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {HERO_STORY_THEMES.map((theme) => {
                        const selected = selectedTheme === theme.id;
                        return (
                          <button
                            key={theme.id}
                            type="button"
                            onClick={() => {
                              void triggerSelectionHaptic();
                              setSelectedTheme(theme.id);
                            }}
                            className={`min-h-[72px] rounded-2xl p-3.5 text-left border-2 transition active:scale-[0.99] ${
                              selected
                                ? 'bg-emerald-50 dark:bg-emerald-950/50 border-[#14532D] dark:border-[#F5B935]'
                                : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] hover:border-emerald-400/60'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-sm font-extrabold text-[var(--text-primary)]">
                                {theme.label}
                              </span>
                              <span className="text-[11px] font-bold text-amber-700 dark:text-amber-300 shrink-0">
                                {theme.category}
                              </span>
                            </div>
                            <p className="text-xs text-[var(--text-secondary)] mt-1 leading-snug">
                              {theme.shortPrompt}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Primary Create CTA */}
                  <button
                    type="button"
                    onClick={handleGenerateStory}
                    className="w-full min-h-[52px] rounded-2xl bg-gradient-to-r from-[#14532D] to-[#16A34A] text-white font-extrabold text-sm shadow-md inline-flex items-center justify-center gap-2 active:scale-[0.98] transition"
                  >
                    <Sparkles className="w-4 h-4 text-[#FDE047]" />
                    <span>
                      {quota.allowed
                        ? `Create Story Starring ${child.name}`
                        : `Unlock Unlimited Stories for ${child.name} (Family+)`}
                    </span>
                  </button>

                  {/* Saved Personalized Stories Bookshelf */}
                  {savedStories.length > 0 && (
                    <div className="space-y-2.5 pt-1">
                      <h3 className="text-sm font-extrabold text-[var(--text-primary)]">
                        {child.name}’s Saved Hero Bookshelf ({savedStories.length})
                      </h3>
                      <div className="space-y-2">
                        {savedStories.slice(0, 6).map((story) => (
                          <button
                            key={story.id}
                            type="button"
                            onClick={() => {
                              void triggerSelectionHaptic();
                              setActiveStory(story);
                              setChapterIdx(0);
                              setFinishedAwarded(false);
                            }}
                            className="w-full min-h-[60px] rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] px-4 py-3 flex items-center justify-between gap-3 text-left hover:border-emerald-500/50 transition"
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-300 flex items-center justify-center shrink-0">
                                <BookOpen className="w-5 h-5" />
                              </div>
                              <div className="min-w-0">
                                <p className="text-sm font-extrabold text-[var(--text-primary)] truncate">
                                  {story.title}
                                </p>
                                <p className="text-xs text-[var(--text-secondary)] truncate">
                                  {story.ayahRef} · 4 Chapters
                                </p>
                              </div>
                            </div>
                            <ArrowRight className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              ) : (
                /* Active 4-Chapter Bedtime Storybook Reader */
                <div className="space-y-4">
                  {/* Chapter Progress Strip */}
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-1.5 flex-1">
                      {activeStory.chapters.map((ch, idx) => (
                        <button
                          key={ch.heading}
                          type="button"
                          onClick={() => {
                            audioManager.stopAll();
                            setChapterIdx(idx);
                          }}
                          aria-label={`Chapter ${idx + 1}`}
                          className={`h-2.5 flex-1 rounded-full transition-colors ${
                            idx === chapterIdx
                              ? 'bg-[#14532D] dark:bg-[#F5B935]'
                              : idx < chapterIdx
                              ? 'bg-[#22C55E]'
                              : 'bg-[var(--border-subtle)]'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-xs font-extrabold text-[var(--text-secondary)] tabular-nums shrink-0">
                      Page {chapterIdx + 1} / {activeStory.chapters.length}
                    </span>
                  </div>

                  {/* Storybook Page Card */}
                  <motion.div
                    key={`${activeStory.id}-${chapterIdx}`}
                    initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.22 }}
                    className="rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-5 sm:p-6 shadow-sm space-y-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-extrabold text-amber-700 dark:text-amber-300">
                        {activeStory.chapters[chapterIdx].heading}
                      </span>
                      <button
                        type="button"
                        disabled={isLoadingStoryVoice}
                        onClick={() => void handleSpeakChapter()}
                        className="min-h-[44px] px-3.5 rounded-2xl bg-[#14532D] text-white text-xs font-extrabold inline-flex items-center gap-1.5 active:scale-95 transition shrink-0 disabled:opacity-70"
                      >
                        {isLoadingStoryVoice ? (
                          <Loader2 className="w-4 h-4 animate-spin text-[#FDE047]" />
                        ) : isSpeaking ? (
                          <VolumeX className="w-4 h-4 text-[#FDE047]" />
                        ) : (
                          <Volume2 className="w-4 h-4 text-[#FDE047]" />
                        )}
                        <span>
                          {isLoadingStoryVoice
                            ? 'Loading...'
                            : isSpeaking
                            ? 'Stop Voice'
                            : 'Studio Storyteller'}
                        </span>
                      </button>
                    </div>

                    {storyVoiceNotice && (
                      <p className="text-xs font-semibold text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/35 border border-amber-200 dark:border-amber-700/40 rounded-xl px-3 py-2">
                        {storyVoiceNotice}
                      </p>
                    )}

                    <p className="text-base sm:text-lg font-semibold leading-relaxed text-[var(--text-primary)]">
                      {activeStory.chapters[chapterIdx].text}
                    </p>
                  </motion.div>

                  {/* Final Chapter Quran Moral + Sunnah Action + Parent Whisper */}
                  {chapterIdx === activeStory.chapters.length - 1 && (
                    <div className="space-y-3">
                      <div className="rounded-3xl bg-gradient-to-br from-[#0F3D24] to-[#165A33] text-white p-5 border border-[#DFB958]/50 space-y-2.5 text-center">
                        <p className="text-xs font-extrabold text-[#FDE68A]">
                          Quran Light · {activeStory.ayahRef}
                        </p>
                        <p
                          dir="rtl"
                          className="font-arabic text-2xl sm:text-3xl font-bold text-white leading-loose"
                        >
                          {activeStory.arabicAyah}
                        </p>
                        <p className="text-xs font-bold text-emerald-100">
                          {activeStory.transliteration}
                        </p>
                        <p className="text-xs text-emerald-50/90">“{activeStory.ayahMeaning}”</p>
                      </div>

                      <div className="rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/50 p-4 space-y-1.5">
                        <p className="text-xs font-extrabold text-[#14532D] dark:text-emerald-300">
                          Tonight’s Sunnah Action for {activeStory.childName}
                        </p>
                        <p className="text-sm font-semibold text-[var(--text-primary)] leading-snug">
                          {activeStory.sunnahAction}
                        </p>
                      </div>

                      <div className="rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-700/40 p-4 space-y-1">
                        <p className="text-xs font-extrabold text-amber-800 dark:text-amber-300 inline-flex items-center gap-1.5">
                          <Heart className="w-3.5 h-3.5" />
                          <span>Mom & Dad Bedtime Whisper</span>
                        </p>
                        <p className="text-xs font-semibold text-[var(--text-secondary)] leading-relaxed">
                          {activeStory.parentWhisper}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Page Navigation Footer */}
                  <div className="flex items-center gap-3 pt-1">
                    <button
                      type="button"
                      disabled={chapterIdx === 0}
                      onClick={() => {
                        audioManager.stopAll();
                        void triggerSelectionHaptic();
                        setChapterIdx((i) => Math.max(0, i - 1));
                      }}
                      className="min-h-[48px] px-4 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-primary)] font-extrabold text-xs disabled:opacity-40 inline-flex items-center gap-1.5"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Previous</span>
                    </button>

                    {chapterIdx < activeStory.chapters.length - 1 ? (
                      <button
                        type="button"
                        onClick={() => {
                          audioManager.stopAll();
                          void triggerSelectionHaptic();
                          setChapterIdx((i) => Math.min(activeStory.chapters.length - 1, i + 1));
                        }}
                        className="flex-1 min-h-[48px] rounded-2xl bg-gradient-to-r from-[#14532D] to-[#16A34A] text-white font-extrabold text-sm shadow-sm inline-flex items-center justify-center gap-1.5 active:scale-[0.98] transition"
                      >
                        <span>Next Page</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={handleFinishStory}
                        className="flex-1 min-h-[48px] rounded-2xl bg-gradient-to-b from-[#FDE073] via-[#F5B935] to-[#E5A31E] text-[#112A1E] font-extrabold text-sm shadow-md inline-flex items-center justify-center gap-1.5 active:scale-[0.98] transition"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>
                          {finishedAwarded ? 'Story Complete! MashaAllah ★' : 'Finish Story & Earn +5 ★'}
                        </span>
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          </main>

          <QuestStarsShowerCelebration
            visible={showerBurst.visible}
            burstId={showerBurst.id}
            intensity="grand"
            overlayOnly
            autoDismissMs={3400}
            onDismiss={() => setShowerBurst((prev) => ({ ...prev, visible: false }))}
          />
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};
