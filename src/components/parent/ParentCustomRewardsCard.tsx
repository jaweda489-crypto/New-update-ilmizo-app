import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Gift,
  IceCream,
  MapPin,
  Plus,
  Sparkles,
  Star,
  Trash2,
  Trees,
  Utensils,
} from 'lucide-react';
import { ChildProfile } from '../../types/ilmizo';
import {
  createParentReward,
  declineRewardRequest,
  deleteParentReward,
  fulfillParentReward,
  loadParentRewardsForChild,
  MAX_REWARD_STARS,
  MIN_REWARD_STARS,
  PARENT_REWARD_PRESETS,
  ParentCustomReward,
  RewardIconKey,
} from '../../services/parentRewardsEngine';
import { triggerLightHaptic, triggerSuccessHaptic } from '../../services/hapticsService';
import { playGentleCelebrationChime } from '../../services/celebrationEffects';

interface ParentCustomRewardsCardProps {
  child: ChildProfile;
  onFulfillReward: (reward: ParentCustomReward) => void;
  onStatusMessage?: (msg: string) => void;
}

export const RewardCategoryIcon: React.FC<{ iconKey: RewardIconKey; className?: string }> = ({
  iconKey,
  className = 'w-4 h-4',
}) => {
  switch (iconKey) {
    case 'ice_cream':
      return <IceCream className={className} />;
    case 'park':
      return <Trees className={className} />;
    case 'book':
      return <BookOpen className={className} />;
    case 'dinner':
      return <Utensils className={className} />;
    case 'outing':
      return <MapPin className={className} />;
    default:
      return <Gift className={className} />;
  }
};

const ICON_OPTIONS: Array<{ key: RewardIconKey; label: string }> = [
  { key: 'ice_cream', label: 'Treat' },
  { key: 'park', label: 'Park' },
  { key: 'book', label: 'Book' },
  { key: 'dinner', label: 'Meal' },
  { key: 'outing', label: 'Outing' },
  { key: 'gift', label: 'Gift' },
];

export const ParentCustomRewardsCard: React.FC<ParentCustomRewardsCardProps> = ({
  child,
  onFulfillReward,
  onStatusMessage,
}) => {
  const [rewards, setRewards] = useState<ParentCustomReward[]>(() =>
    loadParentRewardsForChild(child.id)
  );
  const [title, setTitle] = useState('');
  const [starCost, setStarCost] = useState(40);
  const [iconKey, setIconKey] = useState<RewardIconKey>('ice_cream');
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    setRewards(loadParentRewardsForChild(child.id));
    setFormError(null);
  }, [child.id]);

  const requestedRewards = rewards.filter((r) => r.status === 'requested');
  const activeRewards = rewards.filter((r) => r.status === 'active');
  const fulfilledCount = rewards.filter((r) => r.status === 'fulfilled').length;

  const handleAddReward = (e: React.FormEvent) => {
    e.preventDefault();
    const res = createParentReward({
      childId: child.id,
      title,
      iconKey,
      starCost,
    });
    if (!res.ok) {
      setFormError(res.error || 'Could not add reward.');
      return;
    }
    setRewards(res.rewards);
    setTitle('');
    setFormError(null);
    void triggerSuccessHaptic();
    onStatusMessage?.(`Added family reward "${res.reward?.title}" for ${child.name}!`);
  };

  const handleQuickPreset = (preset: { title: string; iconKey: RewardIconKey; starCost: number }) => {
    const alreadyExists = activeRewards.some(
      (r) => r.title.toLowerCase() === preset.title.toLowerCase()
    );
    if (alreadyExists) {
      setTitle(preset.title);
      setStarCost(preset.starCost);
      setIconKey(preset.iconKey);
      return;
    }
    const res = createParentReward({
      childId: child.id,
      title: preset.title,
      iconKey: preset.iconKey,
      starCost: preset.starCost,
    });
    if (res.ok) {
      setRewards(res.rewards);
      setFormError(null);
      void triggerSuccessHaptic();
      onStatusMessage?.(`Added "${preset.title}" (${preset.starCost} ★) for ${child.name}!`);
    }
  };

  const handleApproveClaim = (reward: ParentCustomReward) => {
    const res = fulfillParentReward({ rewardId: reward.id, childId: child.id });
    if (res.ok && res.reward) {
      setRewards(res.rewards);
      onFulfillReward(res.reward);
      playGentleCelebrationChime('star');
      void triggerSuccessHaptic();
      onStatusMessage?.(
        `MashaAllah! Gave "${reward.title}" to ${child.name} (-${reward.starCost} ★).`
      );
    }
  };

  const handleDeclineClaim = (reward: ParentCustomReward) => {
    void triggerLightHaptic();
    setRewards(declineRewardRequest({ rewardId: reward.id, childId: child.id }));
    onStatusMessage?.(`Returned "${reward.title}" to active goals (no stars deducted).`);
  };

  const handleDelete = (reward: ParentCustomReward) => {
    void triggerLightHaptic();
    setRewards(deleteParentReward(reward.id, child.id));
  };

  return (
    <section
      aria-label="Family Custom Rewards Store"
      className="rounded-3xl bg-[var(--bg-surface)] p-5 sm:p-6 shadow-xs border border-[var(--border-subtle)] space-y-4"
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="space-y-0.5">
          <p className="text-xs font-bold text-amber-800 dark:text-amber-300 tabular-nums">
            Real-World Family Motivation · {child.stars} ★ Available · {fulfilledCount} Given
          </p>
          <h2 className="text-base font-extrabold text-[var(--text-primary)]">
            {child.name}’s Family Rewards Store
          </h2>
          <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
            Set real-world rewards (like Ice Cream Night or Park Trip) that {child.name} unlocks by
            completing daily Islamic quests and earning stars.
          </p>
        </div>
        <div className="w-10 h-10 rounded-2xl bg-amber-100 dark:bg-amber-500/20 text-amber-800 dark:text-amber-300 flex items-center justify-center shrink-0">
          <Gift className="w-5 h-5" />
        </div>
      </div>

      {/* Pending Child Reward Claims */}
      {requestedRewards.length > 0 && (
        <div className="rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-600/50 p-4 space-y-3">
          <p className="text-xs font-extrabold text-amber-950 dark:text-amber-200 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
            <span>
              {child.name} requested {requestedRewards.length} reward
              {requestedRewards.length > 1 ? 's' : ''}!
            </span>
          </p>
          <div className="space-y-2">
            {requestedRewards.map((reward) => (
              <div
                key={reward.id}
                className="rounded-xl bg-[var(--bg-surface)] border border-amber-200 dark:border-amber-700/40 p-3 flex flex-wrap items-center justify-between gap-2.5"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-amber-100 dark:bg-amber-500/20 text-amber-800 dark:text-amber-300 flex items-center justify-center shrink-0">
                    <RewardCategoryIcon iconKey={reward.iconKey} className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-extrabold text-[var(--text-primary)]">
                      {reward.title}
                    </p>
                    <p className="text-xs font-semibold text-[var(--text-secondary)] tabular-nums">
                      Cost: {reward.starCost} ★ · {child.name} has {child.stars} ★
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleDeclineClaim(reward)}
                    className="min-h-[40px] px-3 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-xs font-bold text-[var(--text-secondary)] active:scale-95 transition"
                  >
                    Not Yet
                  </button>
                  <button
                    type="button"
                    onClick={() => handleApproveClaim(reward)}
                    className="min-h-[40px] px-3.5 rounded-xl bg-[#14532D] hover:bg-emerald-800 text-white text-xs font-extrabold inline-flex items-center gap-1.5 active:scale-95 transition"
                  >
                    <CheckCircle2 className="w-4 h-4 text-amber-300" />
                    <span>Mark Given</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Active Rewards List */}
      {activeRewards.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {activeRewards.map((reward) => {
            const pct = Math.min(100, Math.round((child.stars / reward.starCost) * 100));
            const ready = child.stars >= reward.starCost;
            return (
              <div
                key={reward.id}
                className="rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-3.5 space-y-2.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-emerald-100 dark:bg-emerald-900/50 text-[#14532D] dark:text-amber-300 flex items-center justify-center shrink-0">
                      <RewardCategoryIcon iconKey={reward.iconKey} className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-extrabold text-[var(--text-primary)] leading-snug">
                        {reward.title}
                      </p>
                      <p className="text-xs font-bold text-[#14532D] dark:text-emerald-300 tabular-nums">
                        {Math.min(child.stars, reward.starCost)} / {reward.starCost} ★{' '}
                        {ready ? '· Ready to claim!' : `· ${reward.starCost - child.stars} ★ left`}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDelete(reward)}
                    aria-label={`Delete reward ${reward.title}`}
                    className="min-w-[36px] min-h-[36px] rounded-xl text-[var(--text-muted)] hover:text-rose-600 dark:hover:text-rose-400 flex items-center justify-center transition"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <div className="h-2 rounded-full bg-[var(--bg-surface)] overflow-hidden border border-[var(--border-subtle)]">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      ready ? 'bg-[#22C55E]' : 'bg-[#F59E0B]'
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-3.5 text-xs text-[var(--text-secondary)]">
          No family rewards set for {child.name} yet. Tap a quick idea below or create your own!
        </div>
      )}

      {/* 1-Tap Family Reward Presets */}
      <div className="space-y-2">
        <p className="text-xs font-bold text-[var(--text-secondary)]">Quick 1-Tap Ideas</p>
        <div className="flex flex-wrap gap-2">
          {PARENT_REWARD_PRESETS.map((preset) => (
            <button
              key={preset.title}
              type="button"
              onClick={() => handleQuickPreset(preset)}
              className="min-h-[40px] px-3 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] hover:border-[#14532D] dark:hover:border-amber-400 text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5 active:scale-95 transition"
            >
              <Plus className="w-3.5 h-3.5 text-[#14532D] dark:text-amber-300" />
              <span>{preset.title}</span>
              <span className="text-[var(--text-muted)] tabular-nums">{preset.starCost}★</span>
            </button>
          ))}
        </div>
      </div>

      {/* Custom Reward Form */}
      <form
        onSubmit={handleAddReward}
        className="rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-4 space-y-3"
      >
        <p className="text-xs font-extrabold text-[var(--text-primary)]">
          Create Custom Family Reward
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">
              Reward Name
            </label>
            <input
              type="text"
              maxLength={60}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Friday Ice Cream Night or Lego Set"
              className="w-full min-h-[44px] rounded-xl ilmizo-input px-3.5 text-xs font-semibold"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">
              Stars Needed ({MIN_REWARD_STARS}–{MAX_REWARD_STARS})
            </label>
            <div className="relative">
              <input
                type="number"
                min={MIN_REWARD_STARS}
                max={MAX_REWARD_STARS}
                step={5}
                value={starCost}
                onChange={(e) => setStarCost(Number(e.target.value))}
                className="w-full min-h-[44px] rounded-xl ilmizo-input pl-3.5 pr-8 text-xs font-extrabold tabular-nums"
              />
              <Star className="w-4 h-4 text-amber-500 fill-amber-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Category Icon Picker */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 flex-wrap">
            {ICON_OPTIONS.map((opt) => (
              <button
                key={opt.key}
                type="button"
                onClick={() => setIconKey(opt.key)}
                className={`min-h-[38px] px-2.5 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 transition ${
                  iconKey === opt.key
                    ? 'bg-[#14532D] border-[#14532D] text-white'
                    : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-secondary)]'
                }`}
              >
                <RewardCategoryIcon iconKey={opt.key} className="w-3.5 h-3.5" />
                <span>{opt.label}</span>
              </button>
            ))}
          </div>

          <button
            type="submit"
            className="min-h-[44px] px-4 rounded-xl bg-[#14532D] hover:bg-emerald-800 text-white text-xs font-extrabold inline-flex items-center gap-1.5 active:scale-95 transition shrink-0"
          >
            <Plus className="w-4 h-4 text-amber-300" />
            <span>Add Reward</span>
          </button>
        </div>

        {formError && (
          <p className="text-xs font-bold text-rose-600 dark:text-rose-400">{formError}</p>
        )}
      </form>
    </section>
  );
};
