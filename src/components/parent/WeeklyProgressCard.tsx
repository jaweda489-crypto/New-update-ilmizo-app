import React, { useMemo, useState } from 'react';
import { Check, Copy, Download, Gift, ImageDown, Share2, ShieldCheck } from 'lucide-react';
import { ChildProfile } from '../../types/ilmizo';
import {
  buildWeeklyTarbiyahReport,
  generateWeeklyProgressCardSvg,
} from '../../services/dailyTarbiyahPlanEngine';
import {
  getNextTargetRewardForChild,
  renderWeeklyReportCardPngBlob,
} from '../../services/parentRewardsEngine';
import { triggerLightHaptic, triggerSuccessHaptic } from '../../services/hapticsService';

interface WeeklyProgressCardProps {
  child: ChildProfile;
  onStatusMessage?: (msg: string) => void;
}

export const WeeklyProgressCard: React.FC<WeeklyProgressCardProps> = ({
  child,
  onStatusMessage,
}) => {
  const [copied, setCopied] = useState(false);
  const [exportingPng, setExportingPng] = useState(false);

  const report = useMemo(() => buildWeeklyTarbiyahReport(child), [child]);
  const nextReward = useMemo(
    () => getNextTargetRewardForChild(child.id, child.stars),
    [child.id, child.stars]
  );

  const supportsNativeShare =
    typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  const safeSlug = child.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'child';

  const handleNativeShare = async () => {
    if (!supportsNativeShare) {
      await handleCopyWhatsAppText();
      return;
    }
    try {
      void triggerLightHaptic();
      const pngBlob = await renderWeeklyReportCardPngBlob(
        report,
        nextReward ? { title: nextReward.reward.title, starCost: nextReward.reward.starCost } : null
      );

      if (pngBlob && typeof File !== 'undefined') {
        const pngFile = new File([pngBlob], `ilmizo-weekly-report-${safeSlug}.png`, {
          type: 'image/png',
        });
        const navWithFiles = navigator as Navigator & {
          canShare?: (data: ShareData) => boolean;
        };
        if (typeof navWithFiles.canShare === 'function' && navWithFiles.canShare({ files: [pngFile] })) {
          await navigator.share({
            title: `Ilmizo Weekly Tarbiyah — ${child.name}`,
            text: report.whatsappShareText,
            files: [pngFile],
          });
          void triggerSuccessHaptic();
          onStatusMessage?.(`Shared ${child.name}’s PNG Weekly Report Card!`);
          return;
        }
      }

      await navigator.share({
        title: `Ilmizo Weekly Tarbiyah — ${child.name}`,
        text: report.whatsappShareText,
      });
      void triggerSuccessHaptic();
      onStatusMessage?.(`Shared ${child.name}’s voluntary weekly summary!`);
    } catch {
      // User dismissed share sheet — no error needed
    }
  };

  const handleCopyWhatsAppText = async () => {
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(report.whatsappShareText);
      }
      setCopied(true);
      void triggerSuccessHaptic();
      onStatusMessage?.(`Copied ${child.name}’s WhatsApp progress summary!`);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      onStatusMessage?.('Clipboard unavailable — you can download the PNG Report Card instead.');
    }
  };

  const handleDownloadCardPng = async () => {
    setExportingPng(true);
    try {
      const pngBlob = await renderWeeklyReportCardPngBlob(
        report,
        nextReward ? { title: nextReward.reward.title, starCost: nextReward.reward.starCost } : null
      );
      if (pngBlob) {
        const url = URL.createObjectURL(pngBlob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `ilmizo-tarbiyah-report-${safeSlug}.png`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.setTimeout(() => URL.revokeObjectURL(url), 1000);
        void triggerSuccessHaptic();
        onStatusMessage?.(`Saved ${child.name}’s PNG Report Card for WhatsApp & Gallery!`);
        return;
      }
      // Graceful fallback to SVG if canvas unavailable
      const svg = generateWeeklyProgressCardSvg(report);
      const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `ilmizo-weekly-report-${safeSlug}.svg`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      void triggerSuccessHaptic();
      onStatusMessage?.(`Downloaded ${child.name}’s Weekly Tarbiyah Card!`);
    } finally {
      setExportingPng(false);
    }
  };

  return (
    <div className="rounded-3xl bg-gradient-to-br from-[#0F3826] via-[#14532D] to-[#0B2E1E] text-white p-5 shadow-sm border border-amber-300/35 space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <p className="text-[11px] font-bold text-amber-300 tabular-nums">
            Shareable Weekly Report Card ·{' '}
            {report.hasActivityThisWeek
              ? `${report.streakDays} active day(s) · ~${report.weeklyMinutesEstimate} min`
              : 'Waiting for first activity'}
          </p>
          <h3 className="text-base font-extrabold mt-0.5">{report.headline}</h3>
        </div>
        <Share2 className="w-5 h-5 text-amber-300 shrink-0" />
      </div>

      {!report.hasActivityThisWeek ? (
        <div className="rounded-2xl bg-white/10 border border-white/15 p-4 text-xs text-emerald-100 leading-relaxed space-y-1">
          <p className="font-extrabold text-amber-200">Honest Empty State — Ready When You Are</p>
          <p>
            Once {child.name} completes a 10-Min Guided Quest, Qaida lesson, storybook, or daily
            Dua, real numbers will appear here so you can save or share a proud PNG report card on
            WhatsApp.
          </p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <div className="rounded-2xl bg-white/10 p-3">
              <p className="text-lg font-extrabold text-amber-300 tabular-nums">
                {report.qaidaCompletedCount}/{report.qaidaTotalCount}
              </p>
              <p className="text-[11px] font-bold text-emerald-100 mt-0.5">Qaida Lessons</p>
            </div>
            <div className="rounded-2xl bg-white/10 p-3">
              <p className="text-lg font-extrabold text-amber-300 tabular-nums">
                {report.storiesCompletedCount}/{report.storiesTotalCount}
              </p>
              <p className="text-[11px] font-bold text-emerald-100 mt-0.5">Storybooks</p>
            </div>
            <div className="rounded-2xl bg-white/10 p-3">
              <p className="text-lg font-extrabold text-amber-300 tabular-nums">
                {report.duasMasteredCount}
              </p>
              <p className="text-[11px] font-bold text-emerald-100 mt-0.5">
                Duas · {report.goodDeedsCount} Deeds
              </p>
            </div>
            <div className="rounded-2xl bg-white/10 p-3">
              <p className="text-lg font-extrabold text-amber-300 tabular-nums">
                {report.starsEarned} ★
              </p>
              <p className="text-[11px] font-bold text-emerald-100 mt-0.5">Total Stars</p>
            </div>
          </div>

          {nextReward && (
            <div className="rounded-2xl bg-amber-400/15 border border-amber-300/35 px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 font-extrabold text-amber-200 min-w-0">
                <Gift className="w-4 h-4 shrink-0" />
                <span className="truncate">Next Reward: {nextReward.reward.title}</span>
              </span>
              <span className="font-extrabold text-white tabular-nums shrink-0">
                {Math.min(child.stars, nextReward.reward.starCost)}/{nextReward.reward.starCost} ★
              </span>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-2 pt-1">
            {supportsNativeShare && (
              <button
                type="button"
                onClick={() => void handleNativeShare()}
                className="flex-1 min-w-[140px] min-h-[48px] px-4 py-2.5 rounded-xl bg-[#22C55E] hover:bg-emerald-400 text-emerald-950 text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition"
              >
                <Share2 className="w-4 h-4" />
                <span>Share PNG Card</span>
              </button>
            )}
            <button
              type="button"
              disabled={exportingPng}
              onClick={() => void handleDownloadCardPng()}
              className="flex-1 min-w-[140px] min-h-[48px] px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-emerald-950 text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition disabled:opacity-60"
            >
              {exportingPng ? <Download className="w-4 h-4" /> : <ImageDown className="w-4 h-4" />}
              <span>{exportingPng ? 'Generating PNG...' : 'Save PNG Report'}</span>
            </button>
            <button
              type="button"
              onClick={() => void handleCopyWhatsAppText()}
              className="flex-1 min-w-[140px] min-h-[48px] px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'Copied for WhatsApp!' : 'Copy WhatsApp Text'}</span>
            </button>
          </div>
        </>
      )}

      <p className="text-[11px] text-emerald-100/80 flex items-center gap-1.5 pt-1 border-t border-white/10">
        <ShieldCheck className="w-3.5 h-3.5 text-amber-300 shrink-0" />
        <span>
          Parent-only voluntary PNG share · Includes only first name & summary counts · Zero
          tracking.
        </span>
      </p>
    </div>
  );
};
