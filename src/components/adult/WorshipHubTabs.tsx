import React from 'react';
import { CalendarDays, Clock, Compass, Sparkles } from 'lucide-react';
import { AdultRoute } from '../../types/ilmizo';
import { triggerSelectionHaptic } from '../../services/hapticsService';
import { useTranslation } from '../../context/IlmizoContext';
import { getDeepUiCopy } from '../../services/deepUiLocalization';

export type WorshipHubRoute = 'salah' | 'qibla' | 'tasbih' | 'calendar';

interface WorshipHubTabsProps {
  activeRoute: WorshipHubRoute;
  onSelectRoute: (route: AdultRoute) => void;
  variant?: 'dark' | 'surface';
}

const WORSHIP_TABS: Array<{
  id: WorshipHubRoute;
  label: string;
  icon: React.FC<{ className?: string }>;
}> = [
  { id: 'salah', label: 'Salah', icon: Clock },
  { id: 'qibla', label: 'Qibla', icon: Compass },
  { id: 'tasbih', label: 'Tasbih', icon: Sparkles },
  { id: 'calendar', label: 'Calendar', icon: CalendarDays },
];

/**
 * Shared 4-tab Worship Hub Switcher mounted across Salah, Qibla, Tasbih, and Calendar
 * so all daily worship utilities stay 1 tap apart.
 */
export const WorshipHubTabs: React.FC<WorshipHubTabsProps> = ({
  activeRoute,
  onSelectRoute,
  variant = 'dark',
}) => {
  const { language } = useTranslation();
  const ui = getDeepUiCopy(language);
  const isDark = variant === 'dark';

  const getLocalizedLabel = (id: WorshipHubRoute, fallback: string) => {
    switch (id) {
      case 'salah':
        return ui.worshipSalah;
      case 'qibla':
        return ui.worshipQibla;
      case 'tasbih':
        return ui.worshipTasbih;
      case 'calendar':
        return ui.worshipCalendar;
      default:
        return fallback;
    }
  };

  return (
    <div
      role="tablist"
      aria-label="Worship Hub Navigation"
      className={`grid grid-cols-4 gap-1 p-1 rounded-full ${
        isDark
          ? 'bg-[#051E13]/80 border border-[#DFB958]/25 shadow-inner'
          : 'bg-[var(--bg-elevated)] border border-[var(--border-subtle)]'
      }`}
    >
      {WORSHIP_TABS.map((item) => {
        const Icon = item.icon;
        const active = item.id === activeRoute;
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => {
              if (!active) {
                void triggerSelectionHaptic();
                onSelectRoute(item.id);
              }
            }}
            className={`min-h-[40px] px-1 min-[390px]:px-2 py-1.5 rounded-full text-[11.5px] min-[390px]:text-xs font-extrabold inline-flex items-center justify-center gap-1 min-[390px]:gap-1.5 transition active:scale-95 whitespace-nowrap ${
              active
                ? isDark
                  ? 'bg-gradient-to-b from-[#FDE073] via-[#F5B935] to-[#E5A31E] text-[#112A1E] shadow-[0_3px_10px_rgba(245,185,53,0.35)]'
                  : 'bg-[#14532D] text-[#FEF3C7] shadow-xs'
                : isDark
                ? 'text-emerald-100/90 hover:text-white hover:bg-white/10'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            <Icon className="w-3.5 h-3.5 shrink-0" />
            <span>{getLocalizedLabel(item.id, item.label)}</span>
          </button>
        );
      })}
    </div>
  );
};
