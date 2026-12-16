import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { ScreenBackButton } from '../pwa/PWAComponents';

interface FlagshipHeaderBackdropProps {
  bannerOpacity?: 'subtle' | 'vibrant';
}

/**
 * Reusable Emerald Mosque Dawn Silhouette + Delicate Gold Pointed Arch backdrop
 * so every inner screen, studio, modal, and hub matches the flagship Home/Quran/Salah aesthetic.
 */
export const FlagshipHeaderBackdrop: React.FC<FlagshipHeaderBackdropProps> = ({
  bannerOpacity = 'subtle',
}) => {
  const isVibrant = bannerOpacity === 'vibrant';
  return (
    <>
      <img
        src="/assets/illustrations/adult_mosque_banner.webp"
        alt=""
        aria-hidden="true"
        loading="eager"
        decoding="async"
        referrerPolicy="no-referrer"
        className={`absolute inset-0 w-full h-full object-cover object-[50%_38%] pointer-events-none select-none ${
          isVibrant ? 'opacity-50 scale-[1.03] brightness-105' : 'opacity-22'
        }`}
      />
      <div
        aria-hidden="true"
        className={`absolute inset-0 pointer-events-none ${
          isVibrant
            ? 'bg-gradient-to-b from-[#062517]/78 via-[#0B3B24]/48 to-[#07291A]/88'
            : 'bg-gradient-to-b from-[#072719]/80 via-[#0B3923]/66 to-[#082A1A]/94'
        }`}
      />
      {/* Delicate Gold Pointed Arch Accent */}
      <svg
        viewBox="0 0 360 120"
        aria-hidden="true"
        className="absolute inset-x-0 top-0 w-full h-28 pointer-events-none opacity-35"
        preserveAspectRatio="none"
      >
        <path
          d="M40 120 C85 88 125 46 180 12 C235 46 275 88 320 120"
          fill="none"
          stroke="#DFB958"
          strokeWidth="1.2"
        />
      </svg>
    </>
  );
};

interface FlagshipScreenHeaderProps {
  title: string;
  subtitle?: string;
  rightSlot?: React.ReactNode;
  showBack?: boolean;
  onBack?: () => void;
  bannerOpacity?: 'subtle' | 'vibrant';
  extraBottomPadding?: boolean;
  children?: React.ReactNode;
}

/**
 * Shared flagship Emerald Mosque-Arch header matching the redesigned Home & Quran screens.
 * Uses subtle dawn mosque artwork, restrained gold pointed arch line, and safe-area top padding.
 */
export const FlagshipScreenHeader: React.FC<FlagshipScreenHeaderProps> = ({
  title,
  subtitle,
  rightSlot,
  showBack = true,
  onBack,
  bannerOpacity = 'subtle',
  extraBottomPadding = false,
  children,
}) => {
  return (
    <header className="relative overflow-hidden bg-gradient-to-b from-[#072B1B] via-[#0D3F26] to-[#0A321F] text-white rounded-b-[28px] shadow-[0_8px_24px_rgba(7,32,20,0.22)] border-b border-[#DFB958]/25">
      <FlagshipHeaderBackdrop bannerOpacity={bannerOpacity} />

      <div
        className={`relative z-10 px-4 pt-safe max-w-5xl mx-auto space-y-3 ${
          extraBottomPadding ? 'pb-12' : 'pb-4'
        }`}
      >
        <div className="flex items-center justify-between gap-2 pt-2">
          <div className="min-w-[44px] flex items-center justify-start shrink-0">
            {showBack &&
              (onBack ? (
                <button
                  type="button"
                  onClick={onBack}
                  aria-label="Go Back"
                  title="Go Back"
                  className="min-w-[44px] min-h-[44px] w-11 h-11 rounded-full bg-white/12 hover:bg-white/20 border border-[#DFB958]/40 text-[#FDE68A] flex items-center justify-center active:scale-95 transition"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
              ) : (
                <ScreenBackButton variant="dark" />
              ))}
          </div>

          <div className="text-center min-w-0 flex-1">
            <h1 className="text-[21px] font-extrabold tracking-tight text-white leading-tight truncate">
              {title}
            </h1>
            {subtitle && (
              <p className="text-xs font-medium text-emerald-100/85 tracking-wide mt-0.5 truncate">
                {subtitle}
              </p>
            )}
          </div>

          <div className="min-w-[44px] flex items-center justify-end shrink-0">
            {rightSlot}
          </div>
        </div>

        {children}
      </div>
    </header>
  );
};
