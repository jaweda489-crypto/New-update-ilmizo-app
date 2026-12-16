import React from 'react';
import {
  ArrowRight,
  Bell,
  BellRing,
  BookOpen,
  Check,
  Clock,
  Compass,
  Moon,
  Sun,
  Sunrise,
} from 'lucide-react';
import { PrayerName, PrayerStatus } from '../../types/ilmizo';
import {
  triggerLightHaptic,
  triggerSelectionHaptic,
  triggerSuccessHaptic,
} from '../../services/hapticsService';
import { useTranslation } from '../../context/IlmizoContext';
import { getAppShellLocaleLabels } from '../../services/bookTranslationService';
import { getDeepUiCopy, localizePrayerName } from '../../services/deepUiLocalization';

export interface SalahHubOverviewProps {
  prayerTimings: Record<PrayerName, string>;
  activeSalahPrayers: Record<PrayerName, PrayerStatus>;
  nextPrayer: PrayerName;
  countdownLabel: string;
  isRolloverToTomorrow: boolean;
  loggedTodayCount: number;
  remindersEnabledCount: number;
  isNextPrayerReminderOn: boolean;
  onTogglePrayer: (prayer: PrayerName) => void;
  onOpenSalahTracker: () => void;
  onOpenQibla: () => void;
  onOpenTasbih: () => void;
  onOpenReminders: () => void;
  onQuickNotifyNextPrayer: () => void;
}

const FIVE_PRAYERS: PrayerName[] = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];

/**
 * Formats 24-hour ("04:45", "15:24") or 12-hour strings into crisp 12-hour AM/PM ("4:45 AM", "3:24 PM").
 */
export function formatPrayerTime12h(rawTime: string): string {
  if (!rawTime) return '--:--';
  const cleaned = rawTime.trim();
  if (/(AM|PM)$/i.test(cleaned)) {
    return cleaned.replace(/^0(\d:)/, '$1').toUpperCase();
  }
  const match = cleaned.match(/^(\d{1,2}):(\d{2})/);
  if (!match) return cleaned;
  const h24 = parseInt(match[1], 10);
  const mins = match[2];
  if (Number.isNaN(h24)) return cleaned;
  const suffix = h24 >= 12 ? 'PM' : 'AM';
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h12}:${mins} ${suffix}`;
}

/**
 * Painterly daylight sunlit emerald-dome mosque illustration for the Next Prayer hero card.
 */
const SalahDaylightMosqueArtwork: React.FC = () => (
  <svg
    viewBox="0 0 220 220"
    className="w-full h-full object-cover select-none"
    role="img"
    aria-label="Sunlit emerald dome mosque illustration"
  >
    <defs>
      <linearGradient id="salahSkyGrad" x1="0" y1="0" x2="0.4" y2="1">
        <stop offset="0%" stopColor="#CBE4C6" />
        <stop offset="48%" stopColor="#F5F3D8" />
        <stop offset="100%" stopColor="#DFEAD0" />
      </linearGradient>
      <radialGradient id="salahMorningSun" cx="55%" cy="28%" r="45%">
        <stop offset="0%" stopColor="#FFFDF0" stopOpacity="0.95" />
        <stop offset="60%" stopColor="#F8F1C9" stopOpacity="0.4" />
        <stop offset="100%" stopColor="#F8F1C9" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="salahDomeMain" x1="0.2" y1="0" x2="0.85" y2="1">
        <stop offset="0%" stopColor="#3B8D52" />
        <stop offset="52%" stopColor="#1B6435" />
        <stop offset="100%" stopColor="#0E3E21" />
      </linearGradient>
      <linearGradient id="salahWallCream" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FFFBF0" />
        <stop offset="100%" stopColor="#E9DEC1" />
      </linearGradient>
      <linearGradient id="salahGroundGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#4A8E4B" />
        <stop offset="100%" stopColor="#164A27" />
      </linearGradient>
    </defs>

    {/* Morning pastel sky & sun glow */}
    <rect width="220" height="220" fill="url(#salahSkyGrad)" />
    <circle cx="118" cy="64" r="78" fill="url(#salahMorningSun)" />

    {/* Soft morning clouds */}
    <ellipse cx="48" cy="54" rx="34" ry="12" fill="#FFFFFF" opacity="0.48" />
    <ellipse cx="174" cy="48" rx="32" ry="11" fill="#FFFFFF" opacity="0.42" />

    {/* Distant rolling green hills */}
    <path d="M0 164 Q54 142 114 156 T220 148 V220 H0 Z" fill="#89B57D" opacity="0.65" />

    {/* Left Minaret */}
    <rect x="29" y="76" width="13" height="96" rx="2" fill="url(#salahWallCream)" stroke="#D4C49E" strokeWidth="1" />
    <rect x="26" y="96" width="19" height="5" rx="2" fill="#E3D4AE" />
    <rect x="27" y="122" width="17" height="4" rx="2" fill="#E3D4AE" />
    <path d="M29 76 C29 66 33 60 35.5 55 C38 60 42 66 42 76 Z" fill="url(#salahDomeMain)" />
    <path d="M35.5 55 V46" stroke="#C89B3C" strokeWidth="1.6" strokeLinecap="round" />
    <circle cx="35.5" cy="46" r="1.8" fill="#E5B94C" />

    {/* Right Minaret */}
    <rect x="178" y="76" width="13" height="96" rx="2" fill="url(#salahWallCream)" stroke="#D4C49E" strokeWidth="1" />
    <rect x="175" y="96" width="19" height="5" rx="2" fill="#E3D4AE" />
    <rect x="176" y="122" width="17" height="4" rx="2" fill="#E3D4AE" />
    <path d="M178 76 C178 66 182 60 184.5 55 C187 60 191 66 191 76 Z" fill="url(#salahDomeMain)" />
    <path d="M184.5 55 V46" stroke="#C89B3C" strokeWidth="1.6" strokeLinecap="round" />
    <circle cx="184.5" cy="46" r="1.8" fill="#E5B94C" />

    {/* Side Secondary Domes */}
    <path d="M48 124 C48 106 58 98 68 95 C78 98 88 106 88 124 Z" fill="url(#salahDomeMain)" />
    <path d="M132 124 C132 106 142 98 152 95 C162 98 172 106 172 124 Z" fill="url(#salahDomeMain)" />

    {/* Central Grand Emerald Dome */}
    <path d="M74 116 C74 82 91 66 110 58 C129 66 146 82 146 116 Z" fill="url(#salahDomeMain)" />
    {/* Subtle dome highlight rib */}
    <path d="M98 114 C98 86 103 70 110 61" fill="none" stroke="#6CC282" strokeWidth="2.4" opacity="0.45" />
    {/* Golden spire & crescent finial */}
    <path d="M110 58 V41" stroke="#C89B3C" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M107.5 39 A4.5 4.5 0 1 0 113.5 39 A3.4 3.4 0 1 1 107.5 39 Z" fill="#DFAA37" />

    {/* Mosque Main Facade & Cream Arch Colonnade */}
    <rect x="44" y="122" width="132" height="62" rx="3" fill="url(#salahWallCream)" stroke="#D7C7A2" strokeWidth="1.2" />
    {/* Central Raised Iwan Portal */}
    <rect x="82" y="112" width="56" height="72" rx="3" fill="#FFFDF6" stroke="#D7C7A2" strokeWidth="1.3" />
    {/* Main Central Islamic Pointed Arch */}
    <path d="M95 184 V148 C95 135 103 128 110 124 C117 128 125 135 125 148 V184 Z" fill="#1F5935" />
    <path d="M100 184 V152 C100 142 105 137 110 134 C115 137 120 142 120 152 V184 Z" fill="#FBF3D9" />
    <path d="M105 184 V158 C105 151 107.5 148 110 146 C112.5 148 115 151 115 158 V184 Z" fill="#316A44" opacity="0.85" />

    {/* Side Arches */}
    <path d="M55 184 V152 C55 144 60 140 65 138 C70 140 75 144 75 152 V184 Z" fill="#2A653F" opacity="0.88" />
    <path d="M145 184 V152 C145 144 150 140 155 138 C160 140 165 144 165 152 V184 Z" fill="#2A653F" opacity="0.88" />

    {/* Lush Framed Garden Foliage & Foreground */}
    <circle cx="18" cy="158" r="24" fill="#2C703B" />
    <circle cx="38" cy="170" r="20" fill="#1E582C" />
    <circle cx="204" cy="156" r="24" fill="#2C703B" />
    <circle cx="184" cy="170" r="20" fill="#1E582C" />

    {/* Courtyard Steps & Lush Lawn */}
    <path d="M0 182 Q110 176 220 182 V220 H0 Z" fill="url(#salahGroundGrad)" />
    <path d="M92 184 H128 L142 220 H78 Z" fill="#EDE3C7" opacity="0.92" />
    <path d="M97 192 H123 M93 200 H127 M88 209 H132" stroke="#CFC29E" strokeWidth="1.5" />
  </svg>
);

/**
 * Soft layered sage-emerald mosque illustration for the left side of the Salah Reminder banner.
 */
const SalahReminderMosqueArtwork: React.FC = () => (
  <svg
    viewBox="0 0 132 96"
    className="w-full h-full object-cover select-none"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="remDome" x1="0.2" y1="0" x2="0.8" y2="1">
        <stop offset="0%" stopColor="#3C8D52" />
        <stop offset="100%" stopColor="#124524" />
      </linearGradient>
    </defs>
    {/* Distant faded domes */}
    <path d="M8 76 C8 61 17 53 26 49 C35 53 44 61 44 76 Z" fill="#77B079" opacity="0.45" />
    <path d="M82 76 C82 62 91 55 100 51 C109 55 118 62 118 76 Z" fill="#77B079" opacity="0.45" />
    {/* Left & right slender minarets */}
    <rect x="19" y="34" width="6" height="58" rx="1.5" fill="#256E3D" />
    <path d="M19 34 L22 21 L25 34 Z" fill="#17512B" />
    <rect x="103" y="34" width="6" height="58" rx="1.5" fill="#256E3D" />
    <path d="M103 34 L106 21 L109 34 Z" fill="#17512B" />
    {/* Main emerald dome */}
    <path d="M40 60 C40 37 51 26 64 21 C77 26 88 37 88 60 Z" fill="url(#remDome)" />
    <path d="M64 21 V11" stroke="#1E5F35" strokeWidth="2" strokeLinecap="round" />
    <circle cx="64" cy="11" r="2" fill="#2F7E48" />
    {/* Mosque lower facade */}
    <rect x="26" y="58" width="76" height="38" rx="2" fill="#2D7846" />
    <path d="M55 96 V75 C55 68 59 64 64 62 C69 64 73 68 73 75 V96 Z" fill="#113F21" />
    <path d="M35 96 V79 C35 74 38 71 41 70 C44 71 47 74 47 79 V96 Z" fill="#174C29" />
    <path d="M81 96 V79 C81 74 84 71 87 70 C90 71 93 74 93 79 V96 Z" fill="#174C29" />
    {/* Foreground bushes */}
    <circle cx="11" cy="84" r="14" fill="#1E5C31" />
    <circle cx="116" cy="85" r="13" fill="#2A703F" opacity="0.85" />
  </svg>
);

/**
 * Custom crisp Fajr dome-over-horizon icon matching the screenshot's Fajr tile.
 */
const FajrDomeIcon: React.FC = () => (
  <svg viewBox="0 0 36 36" className="w-7 h-7 text-[#14532D] dark:text-[#FDE68A]" aria-hidden="true">
    <path d="M18 6 V11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <path d="M9 22 C9 15 13 11.5 18 10 C23 11.5 27 15 27 22 Z" fill="currentColor" />
    <path d="M6 23 H30" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M10 27 H26" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.65" />
  </svg>
);

/**
 * Custom crisp emerald Tasbih prayer beads icon matching the screenshot's Tasbih Counter card.
 */
const TasbihBeadsIcon: React.FC = () => (
  <svg viewBox="0 0 40 40" className="w-6 h-6 text-[#14532D] dark:text-[#FDE68A]" aria-hidden="true">
    <circle cx="20" cy="8" r="2.3" fill="currentColor" />
    <circle cx="26.5" cy="10.2" r="2.2" fill="currentColor" />
    <circle cx="30" cy="16" r="2.2" fill="currentColor" />
    <circle cx="29" cy="22.5" r="2.2" fill="currentColor" />
    <circle cx="24" cy="26.8" r="2.2" fill="currentColor" />
    <circle cx="17.5" cy="27.5" r="2.2" fill="currentColor" />
    <circle cx="12" cy="24" r="2.2" fill="currentColor" />
    <circle cx="10.2" cy="17.8" r="2.2" fill="currentColor" />
    <circle cx="13.5" cy="11.5" r="2.2" fill="currentColor" />
    {/* Imam bead & tassel tail */}
    <path d="M17.5 29.5 L14.5 34.5 M18.5 29.5 L18.5 35.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
    <circle cx="12.5" cy="32.5" r="1.7" fill="none" stroke="currentColor" strokeWidth="1.6" />
  </svg>
);

const PrayerScheduleIcon: React.FC<{ prayer: PrayerName }> = ({ prayer }) => {
  switch (prayer) {
    case 'Fajr':
      return <FajrDomeIcon />;
    case 'Dhuhr':
      return <Sun className="w-7 h-7 text-[#EAB308] fill-[#FACC15]" />;
    case 'Asr':
      return <Sun className="w-7 h-7 text-[#D97706]" />;
    case 'Maghrib':
      return <Sunrise className="w-7 h-7 text-[#D97706]" />;
    case 'Isha':
      return <Moon className="w-6 h-6 text-[#D97706] fill-[#FDE047]/45" />;
  }
};

export const SalahHubOverview: React.FC<SalahHubOverviewProps> = ({
  prayerTimings,
  activeSalahPrayers,
  nextPrayer,
  countdownLabel,
  isRolloverToTomorrow,
  loggedTodayCount,
  remindersEnabledCount,
  isNextPrayerReminderOn,
  onTogglePrayer,
  onOpenSalahTracker,
  onOpenQibla,
  onOpenTasbih,
  onOpenReminders,
  onQuickNotifyNextPrayer,
}) => {
  const { language } = useTranslation();
  const shell = getAppShellLocaleLabels(language);
  const ui = getDeepUiCopy(language);
  const nextPrayerTime12 = formatPrayerTime12h(prayerTimings[nextPrayer]);
  const dailyRingRadius = 18;
  const dailyRingCircumference = 2 * Math.PI * dailyRingRadius;
  const dailyRingOffset =
    dailyRingCircumference * (1 - Math.min(5, Math.max(0, loggedTodayCount)) / 5);

  return (
    <div className="space-y-3 sm:space-y-3.5 max-w-4xl mx-auto">
      {/* 1. NEXT PRAYER HERO CARD (Balanced Non-Overlapping 2-Column Layout + Daily Progress Ring) */}
      <section
        aria-label="Next Prayer Summary"
        className="rounded-[24px] bg-[var(--bg-surface)] border border-[#E5E5D8] dark:border-[var(--border-subtle)] p-3 min-[390px]:p-3.5 shadow-[0_6px_22px_rgba(18,52,32,0.08)] dark:shadow-none"
      >
        <div className="grid grid-cols-1 min-[345px]:grid-cols-[minmax(118px,43%)_minmax(0,1fr)] gap-3 sm:gap-4 items-center">
          {/* Left Sunlit Emerald Mosque Illustration — strictly inside its own frame */}
          <div className="w-full max-w-[168px] mx-auto aspect-square rounded-[18px] overflow-hidden border border-[#D8E5CF] dark:border-emerald-900/60 bg-[#E6EFE0] shrink-0">
            <SalahDaylightMosqueArtwork />
          </div>

          {/* Right Prayer Details, Daily Progress Ring & Notify Me CTA */}
          <div className="flex flex-col justify-between gap-2 min-w-0">
            <div className="space-y-1">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-[13px] font-semibold text-[#2E4838] dark:text-emerald-200/85 leading-snug">
                    {shell.nextPrayerLabel}
                    {isRolloverToTomorrow ? ' · +1d' : ''}
                  </p>
                  <h2 className="text-[26px] min-[390px]:text-[28px] font-extrabold tracking-tight text-[#112A1E] dark:text-white leading-none">
                    {localizePrayerName(nextPrayer, language)}
                  </h2>
                </div>

                {/* Live Daily 5/5 Prayer Ring */}
                <button
                  type="button"
                  onClick={() => {
                    void triggerSelectionHaptic();
                    onOpenSalahTracker();
                  }}
                  aria-label={`Daily Salah progress ${loggedTodayCount} of 5 prayers completed`}
                  className="relative w-12 h-12 rounded-full flex items-center justify-center shrink-0 active:scale-95 transition"
                >
                  <svg className="w-12 h-12 -rotate-90" viewBox="0 0 44 44" aria-hidden="true">
                    <circle
                      cx="22"
                      cy="22"
                      r={dailyRingRadius}
                      fill="none"
                      stroke="currentColor"
                      className="text-emerald-900/15 dark:text-emerald-200/20"
                      strokeWidth="4"
                    />
                    <circle
                      cx="22"
                      cy="22"
                      r={dailyRingRadius}
                      fill="none"
                      stroke={loggedTodayCount >= 5 ? '#F59E0B' : '#16A34A'}
                      strokeWidth="4"
                      strokeLinecap="round"
                      strokeDasharray={dailyRingCircumference}
                      strokeDashoffset={dailyRingOffset}
                      className="transition-all duration-500"
                    />
                  </svg>
                  <span className="absolute text-[11px] font-extrabold text-[#112A1E] dark:text-[#FDE68A] tabular-nums">
                    {loggedTodayCount}/5
                  </span>
                </button>
              </div>

              {/* Soft Sage Green Time Display Block */}
              <div className="w-full rounded-[14px] bg-[#D6E9C9] dark:bg-emerald-900/60 border border-[#C3DFB2] dark:border-emerald-700/50 px-2.5 py-2 mt-1.5 text-center">
                <span className="text-[20px] min-[390px]:text-[22px] sm:text-[24px] font-extrabold tracking-tight text-[#112A1E] dark:text-[#FDE68A] tabular-nums leading-none whitespace-nowrap">
                  {nextPrayerTime12}
                </span>
              </div>

              {/* Countdown Row */}
              <p className="text-xs font-bold text-[#273F31] dark:text-emerald-100/90 flex items-center gap-1.5 tabular-nums pt-1 leading-snug">
                <Clock className="w-3.5 h-3.5 text-[#14532D] dark:text-[#FDE68A] shrink-0" />
                <span>{countdownLabel}</span>
              </p>
            </div>

            {/* Notify Me Button (Right-aligned like reference, 44px touch target) */}
            <div className="flex justify-end pt-0.5">
              <button
                type="button"
                onClick={() => {
                  void triggerSelectionHaptic();
                  onQuickNotifyNextPrayer();
                }}
                aria-label={`Set notification for ${nextPrayer}`}
                className={`min-h-[44px] px-3.5 rounded-full border text-xs font-extrabold inline-flex items-center gap-1.5 active:scale-95 transition whitespace-nowrap ${
                  isNextPrayerReminderOn
                    ? 'bg-[#E5F4DC] dark:bg-emerald-900/60 border-[#8CC184] dark:border-emerald-600 text-[#14532D] dark:text-[#FDE68A]'
                    : 'bg-[#F3F8EE] dark:bg-[var(--bg-elevated)] border-[#B8D7AC] dark:border-[var(--border-subtle)] text-[#14532D] dark:text-emerald-200'
                }`}
              >
                {isNextPrayerReminderOn ? (
                  <BellRing className="w-3.5 h-3.5 shrink-0" />
                ) : (
                  <Bell className="w-3.5 h-3.5 shrink-0" />
                )}
                <span>{isNextPrayerReminderOn ? 'Notifying' : 'Notify Me'}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FIVE DAILY PRAYER TIME CARDS (All 5 Visible, Zero Clipping at 375/390/430px) */}
      <section aria-label="Daily Prayer Schedule">
        <div className="grid grid-cols-5 gap-1 min-[390px]:gap-1.5 sm:gap-2.5">
          {FIVE_PRAYERS.map((prayer) => {
            const isNext = prayer === nextPrayer;
            const status = activeSalahPrayers[prayer] || 'pending';
            const isLogged =
              status === 'prayed_on_time' ||
              status === 'prayed' ||
              status === 'qaza' ||
              status === 'excused';
            const time12 = formatPrayerTime12h(prayerTimings[prayer]);

            return (
              <button
                key={prayer}
                type="button"
                onClick={() => {
                  if (isLogged) void triggerLightHaptic();
                  else void triggerSuccessHaptic();
                  onTogglePrayer(prayer);
                }}
                aria-pressed={isLogged}
                aria-label={`${prayer} at ${time12}${isLogged ? ', logged' : ', tap to mark prayed'}`}
                className={`relative min-h-[108px] min-[390px]:min-h-[114px] sm:min-h-[120px] rounded-[20px] min-[390px]:rounded-[22px] px-0.5 min-[420px]:px-1 py-2.5 flex flex-col items-center justify-between text-center border transition active:scale-[0.96] ${
                  isNext
                    ? 'bg-gradient-to-b from-[#E1F3D4] via-[#E7F6DC] to-[#D6ECC5] dark:from-[#123B26] dark:via-[#103320] dark:to-[#0C2919] border-[#96CB88] dark:border-emerald-500/60 shadow-[0_4px_14px_rgba(34,139,78,0.14)]'
                    : 'bg-[var(--bg-surface)] border-[#E6E5D8] dark:border-[var(--border-subtle)] hover:border-[#BFD9B2] shadow-[0_3px_10px_rgba(18,52,32,0.04)] dark:shadow-none'
                }`}
              >
                {/* Logged Check Indicator */}
                {isLogged && (
                  <span
                    aria-hidden="true"
                    className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-[#14532D] text-[#FDE68A] flex items-center justify-center shadow-xs"
                  >
                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                  </span>
                )}

                <div className="w-8 h-8 flex items-center justify-center mt-0.5 shrink-0">
                  <PrayerScheduleIcon prayer={prayer} />
                </div>

                <div className="space-y-0.5 w-full">
                  <p className="text-[11px] min-[390px]:text-[12px] sm:text-[13px] font-extrabold tracking-[-0.02em] text-[#112A1E] dark:text-white leading-tight">
                    {localizePrayerName(prayer, language)}
                  </p>
                  <p className="text-[10.5px] min-[390px]:text-[11px] sm:text-xs font-bold tracking-[-0.03em] text-[#284234] dark:text-emerald-100/90 tabular-nums leading-tight whitespace-nowrap">
                    {time12}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 3. SALAH TRACKER CARD (Complete Title & Subtitle, Aligned View Button) */}
      <section aria-label="Salah Tracker">
        <button
          type="button"
          onClick={() => {
            void triggerSelectionHaptic();
            onOpenSalahTracker();
          }}
          className="w-full min-h-[78px] rounded-[22px] bg-[var(--bg-surface)] border border-[#E5E5D8] dark:border-[var(--border-subtle)] hover:border-[#BFD9B2] px-3.5 min-[390px]:px-4 py-3.5 shadow-[0_4px_14px_rgba(18,52,32,0.06)] dark:shadow-none flex items-center justify-between gap-3 text-left active:scale-[0.99] transition"
        >
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <div className="w-11 h-11 rounded-full bg-[#EAF4E2] dark:bg-emerald-900/50 border border-[#D4E6C8] dark:border-emerald-700/40 text-[#14532D] dark:text-[#FDE68A] flex items-center justify-center shrink-0">
              <BookOpen className="w-5 h-5" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[15px] font-extrabold text-[#112A1E] dark:text-white leading-snug">
                {language === 'en' ? 'Salah Tracker' : ui.sidebarSalahGuides}
              </p>
              <p className="text-xs font-medium text-[#3B5446] dark:text-emerald-100/80 mt-0.5 leading-snug tabular-nums">
                {loggedTodayCount > 0
                  ? `${loggedTodayCount}/5 · ${ui.worshipSalah}`
                  : shell.todaysPrayerTimes}
              </p>
            </div>
          </div>

          <span className="min-h-[44px] px-4 rounded-full bg-gradient-to-b from-[#175B32] to-[#0D3D20] text-white text-xs font-extrabold inline-flex items-center gap-1.5 shrink-0 whitespace-nowrap shadow-[0_3px_10px_rgba(20,83,45,0.28)]">
            <span>{ui.badgeOpen}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </button>
      </section>

      {/* 4. TWO-COLUMN QUICK UTILITIES (Qibla Direction & Tasbih Counter — Zero Truncation) */}
      <section
        aria-label="Qibla and Tasbih Quick Access"
        className="grid grid-cols-1 min-[330px]:grid-cols-2 gap-2.5 sm:gap-3"
      >
        <button
          type="button"
          onClick={() => {
            void triggerSelectionHaptic();
            onOpenQibla();
          }}
          className="min-h-[78px] rounded-[22px] bg-[var(--bg-surface)] border border-[#E5E5D8] dark:border-[var(--border-subtle)] hover:border-[#BFD9B2] px-2.5 min-[390px]:px-3 py-3 shadow-[0_4px_14px_rgba(18,52,32,0.05)] dark:shadow-none flex items-center gap-2 min-[390px]:gap-2.5 text-left active:scale-[0.98] transition"
        >
          <div className="w-9 h-9 min-[390px]:w-10 min-[390px]:h-10 rounded-full bg-[#E5F2DA] dark:bg-emerald-900/50 border border-[#CFE4BF] dark:border-emerald-700/40 text-[#14532D] dark:text-[#FDE68A] flex items-center justify-center shrink-0">
            <Compass className="w-5 h-5" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-[12.5px] min-[390px]:text-[13.5px] sm:text-sm font-extrabold tracking-[-0.015em] text-[#112A1E] dark:text-white leading-tight">
              {language === 'en' ? 'Qibla Direction' : ui.sidebarQiblaCompass}
            </p>
            <p className="text-[11px] min-[390px]:text-[11.5px] font-medium text-[#3B5446] dark:text-emerald-100/80 mt-0.5 leading-snug inline-flex items-center gap-1 flex-wrap">
              <span>{ui.qiblaSubtitle}</span>
              <ArrowRight className="w-3 h-3 text-[#14532D] dark:text-[#FDE68A] shrink-0" />
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => {
            void triggerSelectionHaptic();
            onOpenTasbih();
          }}
          className="min-h-[78px] rounded-[22px] bg-[var(--bg-surface)] border border-[#E5E5D8] dark:border-[var(--border-subtle)] hover:border-[#BFD9B2] px-2.5 min-[390px]:px-3 py-3 shadow-[0_4px_14px_rgba(18,52,32,0.05)] dark:shadow-none flex items-center gap-2 min-[390px]:gap-2.5 text-left active:scale-[0.98] transition"
        >
          <div className="w-9 h-9 min-[390px]:w-10 min-[390px]:h-10 rounded-full bg-[#EAF4E2] dark:bg-emerald-900/50 border border-[#D4E6C8] dark:border-emerald-700/40 flex items-center justify-center shrink-0">
            <TasbihBeadsIcon />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-[12.5px] min-[390px]:text-[13.5px] sm:text-sm font-extrabold tracking-[-0.015em] text-[#112A1E] dark:text-white leading-tight">
              {language === 'en' ? 'Tasbih Counter' : ui.sidebarTasbihCounter}
            </p>
            <p className="text-[11px] min-[390px]:text-[11.5px] font-medium text-[#3B5446] dark:text-emerald-100/80 mt-0.5 leading-snug inline-flex items-center gap-1 flex-wrap">
              <span>{ui.tasbihSubtitle}</span>
              <ArrowRight className="w-3 h-3 text-[#14532D] dark:text-[#FDE68A] shrink-0" />
            </p>
          </div>
        </button>
      </section>

      {/* 5. SALAH REMINDER BANNER (Dedicated Non-Overlapping Mosque Column + Complete Copy & CTA) */}
      <section aria-label="Salah Reminder">
        <div className="rounded-[22px] bg-gradient-to-r from-[#DCEFD0] via-[#D8ECCB] to-[#CCE5BD] dark:from-[#0E3120] dark:via-[#123D27] dark:to-[#0C2B1C] border border-[#B2D7A0] dark:border-emerald-700/50 shadow-[0_4px_14px_rgba(18,52,32,0.07)] px-2.5 min-[420px]:px-3 py-2.5 grid grid-cols-[68px_minmax(0,1fr)] min-[360px]:grid-cols-[68px_minmax(0,1fr)_auto] min-[390px]:grid-cols-[76px_minmax(0,1fr)_auto] min-[420px]:grid-cols-[92px_minmax(0,1fr)_auto] sm:grid-cols-[104px_minmax(0,1fr)_auto] items-center gap-2 min-[420px]:gap-2.5">
          {/* Dedicated Mosque Artwork Area — strictly bounded, zero overlap */}
          <div
            aria-hidden="true"
            className="w-full h-[64px] min-[390px]:h-[72px] rounded-[14px] overflow-hidden flex items-end justify-center pointer-events-none select-none shrink-0"
          >
            <SalahReminderMosqueArtwork />
          </div>

          <div className="min-w-0">
            <p className="text-[13.5px] min-[390px]:text-[14.5px] min-[420px]:text-[15px] font-extrabold text-[#112A1E] dark:text-white leading-snug">
              {language === 'en' ? 'Salah Reminder' : ui.prayerRemindersTitle}
            </p>
            <p className="text-[11px] min-[390px]:text-[11.5px] min-[420px]:text-xs font-medium text-[#2A4936] dark:text-emerald-100/85 mt-0.5 leading-snug tabular-nums">
              {remindersEnabledCount > 0
                ? `${remindersEnabledCount}/5 · ${ui.badgeOn}`
                : ui.prayerRemindersSub}
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              void triggerSelectionHaptic();
              onOpenReminders();
            }}
            className="col-span-2 min-[360px]:col-span-1 justify-self-end min-h-[44px] px-2.5 min-[420px]:px-3.5 rounded-full bg-[#F3FAEE] dark:bg-[#072416] border border-[#96C28A] dark:border-emerald-600/60 text-[#112A1E] dark:text-[#FDE68A] text-[11px] min-[420px]:text-xs font-extrabold inline-flex items-center gap-1.5 shadow-xs active:scale-95 transition shrink-0 whitespace-nowrap"
          >
            <Bell className="w-3.5 h-3.5 shrink-0" />
            <span>{language === 'en' ? 'Set Reminder' : ui.badgeSetup}</span>
          </button>
        </div>
      </section>
    </div>
  );
};
