import { WeeklyTarbiyahReport } from './dailyTarbiyahPlanEngine';

export type RewardIconKey = 'ice_cream' | 'park' | 'book' | 'dinner' | 'gift' | 'outing';

export type ParentRewardStatus = 'active' | 'requested' | 'fulfilled';

export interface ParentCustomReward {
  id: string;
  childId: string;
  title: string;
  iconKey: RewardIconKey;
  starCost: number;
  status: ParentRewardStatus;
  requestedAtIso?: string;
  fulfilledAtIso?: string;
  createdAtIso: string;
}

export interface RewardPresetTemplate {
  title: string;
  iconKey: RewardIconKey;
  starCost: number;
}

export const PARENT_REWARDS_STORAGE_KEY = 'ilmizo_parent_rewards_v1';
export const MIN_REWARD_STARS = 10;
export const MAX_REWARD_STARS = 500;
const MAX_REWARDS_STORED = 60;

export const PARENT_REWARD_PRESETS: RewardPresetTemplate[] = [
  { title: 'Ice Cream Treat', iconKey: 'ice_cream', starCost: 40 },
  { title: 'Choose Family Dinner', iconKey: 'dinner', starCost: 50 },
  { title: 'Extra Park Outing', iconKey: 'park', starCost: 60 },
  { title: 'New Islamic Storybook', iconKey: 'book', starCost: 100 },
];

const VALID_ICON_KEYS = new Set<RewardIconKey>([
  'ice_cream',
  'park',
  'book',
  'dinner',
  'gift',
  'outing',
]);

function getStorageSafe(): Storage | null {
  try {
    if (typeof globalThis !== 'undefined' && 'localStorage' in globalThis && globalThis.localStorage) {
      return globalThis.localStorage;
    }
  } catch {
    // ignore storage access issues
  }
  return null;
}

function saveAllRewards(records: ParentCustomReward[]): ParentCustomReward[] {
  const trimmed = records.slice(0, MAX_REWARDS_STORED);
  const storage = getStorageSafe();
  if (storage) {
    try {
      storage.setItem(PARENT_REWARDS_STORAGE_KEY, JSON.stringify(trimmed));
    } catch {
      // ignore quota errors
    }
  }
  return trimmed;
}

export function loadAllParentRewards(): ParentCustomReward[] {
  const storage = getStorageSafe();
  if (!storage) return [];
  try {
    const raw = storage.getItem(PARENT_REWARDS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    const valid: ParentCustomReward[] = [];
    for (const item of parsed) {
      if (!item || typeof item !== 'object') continue;
      const r = item as Partial<ParentCustomReward>;
      if (
        typeof r.id === 'string' &&
        typeof r.childId === 'string' &&
        typeof r.title === 'string' &&
        r.title.trim().length > 0 &&
        typeof r.starCost === 'number' &&
        Number.isFinite(r.starCost)
      ) {
        const iconKey: RewardIconKey =
          typeof r.iconKey === 'string' && VALID_ICON_KEYS.has(r.iconKey as RewardIconKey)
            ? (r.iconKey as RewardIconKey)
            : 'gift';
        const status: ParentRewardStatus =
          r.status === 'requested' || r.status === 'fulfilled' ? r.status : 'active';
        valid.push({
          id: r.id,
          childId: r.childId,
          title: r.title.trim().slice(0, 60),
          iconKey,
          starCost: Math.max(MIN_REWARD_STARS, Math.min(MAX_REWARD_STARS, Math.round(r.starCost))),
          status,
          requestedAtIso: typeof r.requestedAtIso === 'string' ? r.requestedAtIso : undefined,
          fulfilledAtIso: typeof r.fulfilledAtIso === 'string' ? r.fulfilledAtIso : undefined,
          createdAtIso:
            typeof r.createdAtIso === 'string' ? r.createdAtIso : new Date().toISOString(),
        });
      }
    }
    return valid;
  } catch {
    return [];
  }
}

export function loadParentRewardsForChild(childId: string): ParentCustomReward[] {
  return loadAllParentRewards().filter((r) => r.childId === childId);
}

export function createParentReward(params: {
  childId: string;
  title: string;
  iconKey?: RewardIconKey;
  starCost: number;
}): { ok: boolean; reward?: ParentCustomReward; rewards: ParentCustomReward[]; error?: string } {
  const all = loadAllParentRewards();
  const title = params.title.trim().slice(0, 60);
  if (title.length < 2) {
    return {
      ok: false,
      rewards: all.filter((r) => r.childId === params.childId),
      error: 'Please enter a reward name (at least 2 characters).',
    };
  }

  const parsedCost = Math.round(Number(params.starCost));
  if (!Number.isFinite(parsedCost) || parsedCost < MIN_REWARD_STARS || parsedCost > MAX_REWARD_STARS) {
    return {
      ok: false,
      rewards: all.filter((r) => r.childId === params.childId),
      error: `Star goal must be between ${MIN_REWARD_STARS} and ${MAX_REWARD_STARS} stars.`,
    };
  }

  const iconKey: RewardIconKey =
    params.iconKey && VALID_ICON_KEYS.has(params.iconKey) ? params.iconKey : 'gift';

  const reward: ParentCustomReward = {
    id: `rew_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    childId: params.childId,
    title,
    iconKey,
    starCost: parsedCost,
    status: 'active',
    createdAtIso: new Date().toISOString(),
  };

  const nextAll = saveAllRewards([reward, ...all]);
  return {
    ok: true,
    reward,
    rewards: nextAll.filter((r) => r.childId === params.childId),
  };
}

export function requestRewardRedemption(params: {
  rewardId: string;
  childId: string;
  childStars: number;
}): { ok: boolean; rewards: ParentCustomReward[]; error?: string } {
  const all = loadAllParentRewards();
  const idx = all.findIndex((r) => r.id === params.rewardId && r.childId === params.childId);
  if (idx < 0) {
    return {
      ok: false,
      rewards: all.filter((r) => r.childId === params.childId),
      error: 'Reward not found.',
    };
  }

  const target = all[idx];
  if (target.status !== 'active') {
    return {
      ok: false,
      rewards: all.filter((r) => r.childId === params.childId),
      error: 'This reward has already been requested or given.',
    };
  }

  if (params.childStars < target.starCost) {
    return {
      ok: false,
      rewards: all.filter((r) => r.childId === params.childId),
      error: `Need ${target.starCost - params.childStars} more stars to claim "${target.title}".`,
    };
  }

  all[idx] = {
    ...target,
    status: 'requested',
    requestedAtIso: new Date().toISOString(),
  };

  const saved = saveAllRewards(all);
  return { ok: true, rewards: saved.filter((r) => r.childId === params.childId) };
}

export function fulfillParentReward(params: {
  rewardId: string;
  childId: string;
}): { ok: boolean; reward?: ParentCustomReward; rewards: ParentCustomReward[] } {
  const all = loadAllParentRewards();
  const idx = all.findIndex((r) => r.id === params.rewardId && r.childId === params.childId);
  if (idx < 0) {
    return { ok: false, rewards: all.filter((r) => r.childId === params.childId) };
  }

  const updated: ParentCustomReward = {
    ...all[idx],
    status: 'fulfilled',
    fulfilledAtIso: new Date().toISOString(),
  };
  all[idx] = updated;
  const saved = saveAllRewards(all);
  return {
    ok: true,
    reward: updated,
    rewards: saved.filter((r) => r.childId === params.childId),
  };
}

export function declineRewardRequest(params: {
  rewardId: string;
  childId: string;
}): ParentCustomReward[] {
  const all = loadAllParentRewards();
  const idx = all.findIndex((r) => r.id === params.rewardId && r.childId === params.childId);
  if (idx >= 0 && all[idx].status === 'requested') {
    all[idx] = {
      ...all[idx],
      status: 'active',
      requestedAtIso: undefined,
    };
  }
  const saved = saveAllRewards(all);
  return saved.filter((r) => r.childId === params.childId);
}

export function deleteParentReward(rewardId: string, childId: string): ParentCustomReward[] {
  const nextAll = saveAllRewards(loadAllParentRewards().filter((r) => r.id !== rewardId));
  return nextAll.filter((r) => r.childId === childId);
}

export function getNextTargetRewardForChild(
  childId: string,
  currentStars: number
): {
  reward: ParentCustomReward;
  starsRemaining: number;
  progressPct: number;
  isReadyToClaim: boolean;
} | null {
  const childRewards = loadParentRewardsForChild(childId);
  const pendingClaim = childRewards.find((r) => r.status === 'requested');
  if (pendingClaim) {
    return {
      reward: pendingClaim,
      starsRemaining: 0,
      progressPct: 100,
      isReadyToClaim: false,
    };
  }

  const active = childRewards
    .filter((r) => r.status === 'active')
    .sort((a, b) => a.starCost - b.starCost);

  if (active.length === 0) return null;

  const target = active[0];
  const starsRemaining = Math.max(0, target.starCost - currentStars);
  const progressPct = Math.min(100, Math.max(0, Math.round((currentStars / target.starCost) * 100)));

  return {
    reward: target,
    starsRemaining,
    progressPct,
    isReadyToClaim: starsRemaining === 0,
  };
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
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
export async function renderWeeklyReportCardPngBlob(
  report: WeeklyTarbiyahReport,
  nextReward?: { title: string; starCost: number } | null
): Promise<Blob | null> {
  if (typeof document === 'undefined') return null;

  const width = 1200;
  const height = 760;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  // Deep Emerald gradient background
  const bg = ctx.createLinearGradient(0, 0, width, height);
  bg.addColorStop(0, '#072B1B');
  bg.addColorStop(0.55, '#114A2B');
  bg.addColorStop(1, '#092F1D');
  ctx.fillStyle = bg;
  drawRoundedRect(ctx, 0, 0, width, height, 42);
  ctx.fill();

  // Warm gold outer hairline border
  ctx.strokeStyle = 'rgba(245, 185, 53, 0.55)';
  ctx.lineWidth = 3;
  drawRoundedRect(ctx, 28, 28, width - 56, height - 56, 30);
  ctx.stroke();

  // Subtle decorative golden crescent top-right
  ctx.save();
  ctx.fillStyle = 'rgba(253, 224, 115, 0.14)';
  ctx.beginPath();
  ctx.arc(1055, 130, 62, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#0D3E24';
  ctx.beginPath();
  ctx.arc(1078, 118, 52, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Kicker text
  ctx.fillStyle = '#FCD34D';
  ctx.font = '800 20px system-ui, -apple-system, sans-serif';
  ctx.fillText('ILMIZO FAMILY TARBIYAH  ·  WEEKLY PROGRESS REPORT', 68, 92);

  // Main headline
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 52px system-ui, -apple-system, sans-serif';
  ctx.fillText(`MashaAllah, ${report.childName}!`, 68, 162);

  // Subtitle
  ctx.fillStyle = '#D1FAE5';
  ctx.font = '600 23px system-ui, -apple-system, sans-serif';
  const subText = report.hasActivityThisWeek
    ? `${report.streakDays} active day(s)  ·  ~${report.weeklyMinutesEstimate} minutes of calm Islamic learning`
    : 'Ready to begin this week’s 10-minute daily Islamic Tarbiyah journey';
  ctx.fillText(subText, 68, 206);

  // 4 Stat Tiles
  const tiles = [
    {
      value: `${report.qaidaCompletedCount}/${report.qaidaTotalCount}`,
      title: 'Noorani Qaida',
      sub: 'Lessons Mastered',
    },
    {
      value: `${report.storiesCompletedCount}/${report.storiesTotalCount}`,
      title: 'Storybooks',
      sub: 'Stories Finished',
    },
    {
      value: `${report.duasMasteredCount}`,
      title: 'Sunnah Duas',
      sub: `& ${report.goodDeedsCount} Good Deeds`,
    },
    {
      value: `${report.starsEarned} ★`,
      title: 'Total Stars',
      sub: `${report.streakDays}-Day Streak`,
    },
  ];

  const cardW = 248;
  const cardH = 186;
  const gap = 24;
  const startX = 68;
  const startY = 256;

  tiles.forEach((tile, idx) => {
    const x = startX + idx * (cardW + gap);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
    drawRoundedRect(ctx, x, startY, cardW, cardH, 24);
    ctx.fill();
    ctx.strokeStyle = 'rgba(253, 230, 138, 0.22)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = '#FCD34D';
    ctx.font = '800 46px system-ui, -apple-system, sans-serif';
    ctx.fillText(tile.value, x + 24, startY + 72);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 22px system-ui, -apple-system, sans-serif';
    ctx.fillText(tile.title, x + 24, startY + 118);

    ctx.fillStyle = '#A7F3D0';
    ctx.font = '600 18px system-ui, -apple-system, sans-serif';
    ctx.fillText(tile.sub, x + 24, startY + 150);
  });

  // Next Family Reward Milestone Strip (if configured)
  if (nextReward) {
    ctx.fillStyle = 'rgba(245, 185, 53, 0.16)';
    drawRoundedRect(ctx, 68, 474, width - 136, 86, 22);
    ctx.fill();
    ctx.strokeStyle = 'rgba(253, 224, 115, 0.45)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = '#FDE68A';
    ctx.font = '800 20px system-ui, -apple-system, sans-serif';
    ctx.fillText('NEXT FAMILY REWARD GOAL', 98, 510);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 24px system-ui, -apple-system, sans-serif';
    const progressLabel = `${nextReward.title}  (${Math.min(report.starsEarned, nextReward.starCost)} / ${nextReward.starCost} ★)`;
    ctx.fillText(progressLabel, 98, 544);
  }

  // Warm ivory footer banner
  const footerY = nextReward ? 592 : 536;
  ctx.fillStyle = '#FAF6EC';
  drawRoundedRect(ctx, 68, footerY, width - 136, 108, 24);
  ctx.fill();

  ctx.fillStyle = '#14532D';
  ctx.font = '800 24px system-ui, -apple-system, sans-serif';
  ctx.fillText('Ilmizo — Ad-Free, Offline-First Islamic Learning for Muslim Families', 98, footerY + 46);

  ctx.fillStyle = '#475569';
  ctx.font = '600 19px system-ui, -apple-system, sans-serif';
  ctx.fillText('Generated privately on-device · First name only · Zero child tracking · Zero ads', 98, footerY + 82);

  return new Promise<Blob | null>((resolve) => {
    canvas.toBlob((blob) => resolve(blob), 'image/png', 0.96);
  });
}
