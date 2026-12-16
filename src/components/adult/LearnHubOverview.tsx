import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookMarked,
  BookOpen,
  ChevronRight,
  GraduationCap,
  Heart,
  Play,
  Star,
  TrendingUp,
  Wallet,
} from 'lucide-react';
import { AdultRoute, HifzPlan, QuranVocabWord, RevisionItem } from '../../types/ilmizo';
import { computeVocabCoverageStats } from '../../data/ilmizoTop600Curriculum';
import { ISLAMIC_LESSONS, KIDS_STORIES } from '../../data/islamicContent';
import { SpecialModuleId } from './SpecialModulesHub';
import { BottomSheet } from '../sheets/BottomSheet';
import {
  triggerLightHaptic,
  triggerSelectionHaptic,
} from '../../services/hapticsService';
import { useTranslation } from '../../context/IlmizoContext';
import { getDeepUiCopy } from '../../services/deepUiLocalization';

export interface LearnHubOverviewProps {
  words: QuranVocabWord[];
  masteredVocabIds: string[];
  completedLessonIds: string[];
  hifzPlans: HifzPlan[];
  revisionItems: RevisionItem[];
  bookmarksCount: number;
  notesCount: number;
  studiedNames99Count: number;
  seerahMilestoneCount: number;
  streakDays: number;
  onOpenTop600: () => void;
  onOpenLessonsList: () => void;
  onOpenStories: () => void;
  onOpenHifzStudio: () => void;
  onOpenQuranVocabulary: () => void;
  onOpenRecitationPractice: () => void;
  onOpenSurahMemorization: () => void;
  onContinueJourney: () => void;
  onSelectRoute: (route: AdultRoute) => void;
  onOpenSpecialModule: (moduleId: SpecialModuleId) => void;
  overlapHeader?: boolean;
}

type LearnEmblemId =
  | 'hifz_studio'
  | 'surah_memorization'
  | 'quran_vocabulary'
  | 'recitation_practice'
  | 'islamic_lessons'
  | 'quizzes'
  | 'seerah'
  | 'names99'
  | 'new_muslim'
  | 'friday_hub'
  | 'islamic_stories'
  | 'prophets_tree';

/**
 * Rich multi-tone Emerald & Gold 3D-style SVG emblems matching the flagship Learn visual hierarchy.
 */
const LearnTileEmblem: React.FC<{ id: LearnEmblemId }> = ({ id }) => {
  switch (id) {
    case 'hifz_studio':
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11 drop-shadow-[0_3px_5px_rgba(14,67,40,0.18)]" aria-hidden="true">
          <defs>
            <linearGradient id="lhOpenCover" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1E7A46" />
              <stop offset="100%" stopColor="#0C3B22" />
            </linearGradient>
            <linearGradient id="lhPages" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFFDF5" />
              <stop offset="100%" stopColor="#EFE4C4" />
            </linearGradient>
          </defs>
          <path d="M8 22 C16 17 26 19 32 24 C38 19 48 17 56 22 L59 47 C49 43 38 45 32 50 C26 45 15 43 5 47 Z" fill="url(#lhOpenCover)" stroke="#DFB958" strokeWidth="1.6" />
          <path d="M11 18 C18 14 26 16 32 21 C38 16 46 14 53 18 L55 43 C47 40 38 41 32 46 C26 41 17 40 9 43 Z" fill="url(#lhPages)" stroke="#D4C295" strokeWidth="1" />
          <path d="M32 21 L32 46" stroke="#B69243" strokeWidth="1.6" />
          <path d="M16 25 H27 M16 30 H26 M16 35 H25 M37 25 H48 M38 30 H48 M39 35 H47" stroke="#9C8451" strokeWidth="1.6" strokeLinecap="round" opacity="0.7" />
          <circle cx="32" cy="48" r="2.6" fill="#F5B935" />
        </svg>
      );

    case 'surah_memorization':
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11 drop-shadow-[0_3px_5px_rgba(180,120,18,0.22)]" aria-hidden="true">
          <defs>
            <linearGradient id="lhMedalGold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="50%" stopColor="#F5B935" />
              <stop offset="100%" stopColor="#B45309" />
            </linearGradient>
            <linearGradient id="lhRibbon" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#E5A31E" />
              <stop offset="100%" stopColor="#92400E" />
            </linearGradient>
          </defs>
          <path d="M23 39 L19 57 L28 52 L32 57 L32 41 Z" fill="url(#lhRibbon)" />
          <path d="M41 39 L45 57 L36 52 L32 57 L32 41 Z" fill="#C47D12" />
          <circle cx="32" cy="27" r="16" fill="url(#lhMedalGold)" stroke="#FEF9C3" strokeWidth="1.8" />
          <circle cx="32" cy="27" r="12" fill="none" stroke="#92400E" strokeWidth="1.1" opacity="0.35" />
          <path d="M32 17 L34.9 23.2 L41.6 24 L36.6 28.6 L38 35.2 L32 31.8 L26 35.2 L27.4 28.6 L22.4 24 L29.1 23.2 Z" fill="#FFFBEB" stroke="#B45309" strokeWidth="0.9" />
        </svg>
      );

    case 'quran_vocabulary':
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11 drop-shadow-[0_3px_5px_rgba(14,67,40,0.2)]" aria-hidden="true">
          <defs>
            <linearGradient id="lhBookEm" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1B6E41" />
              <stop offset="100%" stopColor="#092E1B" />
            </linearGradient>
          </defs>
          <rect x="14" y="10" width="36" height="44" rx="5.5" fill="url(#lhBookEm)" stroke="#DFB958" strokeWidth="1.6" />
          <rect x="18" y="14" width="28" height="36" rx="3" fill="none" stroke="#DFB958" strokeWidth="1.1" opacity="0.7" />
          <path d="M18 48 H48 V52 C48 53 47 54 46 54 H18 C16 54 14 52.5 14 51 C14 49.5 16 48 18 48 Z" fill="#F6ECD0" />
          <text
            x="32"
            y="36"
            textAnchor="middle"
            fill="#FDE68A"
            fontSize="14"
            fontWeight="800"
            fontFamily="serif"
          >
            قرآن
          </text>
        </svg>
      );

    case 'recitation_practice':
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11 drop-shadow-[0_3px_5px_rgba(14,67,40,0.18)]" aria-hidden="true">
          <defs>
            <linearGradient id="lhMic" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#228B4E" />
              <stop offset="100%" stopColor="#0C3B22" />
            </linearGradient>
          </defs>
          <rect x="23" y="10" width="18" height="27" rx="9" fill="url(#lhMic)" stroke="#DFB958" strokeWidth="1.3" />
          <path d="M26 18 H38 M26 23 H38 M26 28 H38" stroke="#A7F3D0" strokeWidth="1.4" strokeLinecap="round" opacity="0.65" />
          <path d="M17 30 C17 39 23.7 45 32 45 C40.3 45 47 39 47 30" fill="none" stroke="#14532D" strokeWidth="3.4" strokeLinecap="round" />
          <path d="M32 45 V53 M23 53 H41" stroke="#14532D" strokeWidth="3.4" strokeLinecap="round" />
        </svg>
      );

    case 'islamic_lessons':
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11 drop-shadow-[0_3px_5px_rgba(14,67,40,0.18)]" aria-hidden="true">
          <defs>
            <linearGradient id="lhBookTop" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1E7A46" />
              <stop offset="100%" stopColor="#0B3B21" />
            </linearGradient>
            <linearGradient id="lhBookBot" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#D97706" />
              <stop offset="100%" stopColor="#92400E" />
            </linearGradient>
          </defs>
          {/* Bottom amber book */}
          <path d="M11 36 L34 27 L54 36 L31 46 Z" fill="url(#lhBookBot)" stroke="#FDE68A" strokeWidth="1.1" />
          <path d="M11 36 L31 46 V53 L11 43 Z" fill="#78350F" />
          <path d="M31 46 L54 36 V43 L31 53 Z" fill="#FDF6E2" />
          {/* Top emerald book */}
          <path d="M10 24 L33 14 L53 23 L30 33 Z" fill="url(#lhBookTop)" stroke="#DFB958" strokeWidth="1.2" />
          <path d="M10 24 L30 33 V39 L10 30 Z" fill="#082A1A" />
          <path d="M30 33 L53 23 V29 L30 39 Z" fill="#FFFBEB" />
        </svg>
      );

    case 'quizzes':
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11 drop-shadow-[0_3px_5px_rgba(14,67,40,0.18)]" aria-hidden="true">
          <rect x="15" y="13" width="34" height="41" rx="6" fill="#14532D" />
          <rect x="19" y="18" width="26" height="32" rx="3" fill="#FFFDF6" />
          <rect x="24" y="9" width="16" height="8" rx="3.5" fill="#F5B935" stroke="#92400E" strokeWidth="1.2" />
          <circle cx="32" cy="12.8" r="1.6" fill="#14532D" />
          {/* Checklist rows */}
          <path d="M23 26 L25.2 28.2 L29 24" fill="none" stroke="#16A34A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M32 26 H41" stroke="#475569" strokeWidth="2" strokeLinecap="round" />
          <path d="M23 34 L25.2 36.2 L29 32" fill="none" stroke="#F59E0B" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M32 34 H41" stroke="#475569" strokeWidth="2" strokeLinecap="round" />
          <path d="M23 42 L25.2 44.2 L29 40" fill="none" stroke="#16A34A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M32 42 H39" stroke="#475569" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'seerah':
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11 drop-shadow-[0_3px_5px_rgba(14,67,40,0.18)]" aria-hidden="true">
          <defs>
            <linearGradient id="lhDome" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#228B4E" />
              <stop offset="100%" stopColor="#0C3B22" />
            </linearGradient>
          </defs>
          {/* Left & Right Minarets */}
          <rect x="11" y="25" width="6" height="27" rx="1.5" fill="#EFE4C2" stroke="#B69243" strokeWidth="1" />
          <path d="M11 25 L14 17 L17 25 Z" fill="#1B6E41" />
          <rect x="47" y="25" width="6" height="27" rx="1.5" fill="#EFE4C2" stroke="#B69243" strokeWidth="1" />
          <path d="M47 25 L50 17 L53 25 Z" fill="#1B6E41" />
          {/* Main Dome */}
          <path d="M19 36 C19 24 25 18 32 14 C39 18 45 24 45 36 Z" fill="url(#lhDome)" stroke="#DFB958" strokeWidth="1.2" />
          <circle cx="32" cy="11.5" r="2.2" fill="#F5B935" />
          {/* Mosque Base */}
          <rect x="16" y="36" width="32" height="16" rx="2" fill="#FBF5E4" stroke="#C9A85B" strokeWidth="1.2" />
          <path d="M27 52 V43 C27 40 30 39 32 39 C34 39 37 40 37 43 V52 Z" fill="#14532D" />
          <rect x="20" y="42" width="4" height="5" rx="2" fill="#1B6E41" />
          <rect x="40" y="42" width="4" height="5" rx="2" fill="#1B6E41" />
        </svg>
      );

    case 'names99':
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11 drop-shadow-[0_3px_6px_rgba(180,110,15,0.28)]" aria-hidden="true">
          <defs>
            <linearGradient id="lh99Coin" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="48%" stopColor="#F5B935" />
              <stop offset="100%" stopColor="#B45309" />
            </linearGradient>
            <linearGradient id="lh99Inner" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFFBEB" />
              <stop offset="100%" stopColor="#FDE047" />
            </linearGradient>
          </defs>
          <circle cx="32" cy="32" r="22" fill="url(#lh99Coin)" stroke="#FEF9C3" strokeWidth="1.8" />
          <circle cx="32" cy="32" r="17.5" fill="none" stroke="#92400E" strokeWidth="1.2" opacity="0.4" />
          <text
            x="32"
            y="40.5"
            textAnchor="middle"
            fill="#5C2D05"
            fontSize="23"
            fontWeight="900"
            fontFamily="Georgia, serif"
          >
            99
          </text>
          <circle cx="15" cy="14" r="2" fill="#FDE047" />
          <circle cx="51" cy="16" r="1.7" fill="#F59E0B" />
        </svg>
      );

    case 'new_muslim':
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11 drop-shadow-[0_3px_5px_rgba(14,67,40,0.18)]" aria-hidden="true">
          <defs>
            <linearGradient id="lhPeople" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1F7A46" />
              <stop offset="100%" stopColor="#0C3B22" />
            </linearGradient>
          </defs>
          {/* Left person */}
          <circle cx="17" cy="24" r="5.5" fill="#2A7C4F" />
          <path d="M8 48 C8 38 12 34 17 34 C22 34 26 38 26 48 Z" fill="#1B663D" />
          {/* Right person */}
          <circle cx="47" cy="24" r="5.5" fill="#2A7C4F" />
          <path d="M38 48 C38 38 42 34 47 34 C52 34 56 38 56 48 Z" fill="#1B663D" />
          {/* Center prominent figure */}
          <circle cx="32" cy="21" r="7" fill="url(#lhPeople)" stroke="#FEF3C7" strokeWidth="1.2" />
          <path d="M20 51 C20 39 25 34 32 34 C39 34 44 39 44 51 Z" fill="url(#lhPeople)" stroke="#FEF3C7" strokeWidth="1.2" />
        </svg>
      );

    case 'friday_hub':
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11 drop-shadow-[0_3px_5px_rgba(14,67,40,0.18)]" aria-hidden="true">
          <rect x="11" y="15" width="42" height="38" rx="7" fill="#FFFDF5" stroke="#14532D" strokeWidth="2.2" />
          <path d="M11 22 C11 18 14 15 18 15 H46 C50 15 53 18 53 22 V25 H11 Z" fill="#14532D" />
          <rect x="20" y="10" width="4.5" height="9" rx="2.2" fill="#F5B935" stroke="#14532D" strokeWidth="1" />
          <rect x="39.5" y="10" width="4.5" height="9" rx="2.2" fill="#F5B935" stroke="#14532D" strokeWidth="1" />
          {/* Calendar grid with highlighted Friday gold tile */}
          <rect x="17" y="30" width="7" height="6" rx="1.5" fill="#D5C8A3" />
          <rect x="28.5" y="30" width="7" height="6" rx="1.5" fill="#D5C8A3" />
          <rect x="40" y="30" width="7" height="6" rx="1.5" fill="#F5B935" />
          <rect x="17" y="40" width="7" height="6" rx="1.5" fill="#D5C8A3" />
          <rect x="28.5" y="40" width="7" height="6" rx="1.5" fill="#1B6E41" />
          <rect x="40" y="40" width="7" height="6" rx="1.5" fill="#D5C8A3" />
        </svg>
      );

    case 'islamic_stories':
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11 drop-shadow-[0_3px_5px_rgba(14,67,40,0.2)]" aria-hidden="true">
          <defs>
            <linearGradient id="lhStory" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1B6E41" />
              <stop offset="100%" stopColor="#0A331E" />
            </linearGradient>
          </defs>
          <rect x="12" y="11" width="40" height="42" rx="6" fill="url(#lhStory)" stroke="#DFB958" strokeWidth="2" />
          <rect x="16.5" y="15.5" width="31" height="33" rx="3.5" fill="none" stroke="#FDE68A" strokeWidth="1.2" opacity="0.85" />
          {/* Open glowing story book emblem in center */}
          <path d="M21 26 C25 24 29 25 32 28 C35 25 39 24 43 26 V39 C39 37 35 38 32 40 C29 38 25 37 21 39 Z" fill="#FFFDF5" />
          <path d="M32 28 V40" stroke="#B69243" strokeWidth="1.4" />
          <circle cx="32" cy="21" r="2.2" fill="#F5B935" />
        </svg>
      );

    case 'prophets_tree':
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11 drop-shadow-[0_3px_5px_rgba(14,67,40,0.2)]" aria-hidden="true">
          <defs>
            <linearGradient id="lhCanopy" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4ADE80" />
              <stop offset="45%" stopColor="#16A34A" />
              <stop offset="100%" stopColor="#14532D" />
            </linearGradient>
          </defs>
          {/* Warm wood trunk & roots */}
          <path d="M28 36 L26 53 C26 54 22 55 21 55 H43 C42 55 38 54 38 53 L36 36 Z" fill="#92400E" />
          <path d="M32 36 V53" stroke="#78350F" strokeWidth="2" />
          {/* Lush layered canopy */}
          <circle cx="22" cy="30" r="11" fill="#15803D" />
          <circle cx="42" cy="30" r="11" fill="#15803D" />
          <circle cx="32" cy="20" r="12" fill="url(#lhCanopy)" />
          <circle cx="27" cy="25" r="9" fill="url(#lhCanopy)" />
          <circle cx="37" cy="25" r="9" fill="url(#lhCanopy)" />
          {/* Subtle golden fruits/nodes */}
          <circle cx="26" cy="21" r="1.8" fill="#FDE047" />
          <circle cx="37" cy="18" r="1.8" fill="#FDE047" />
          <circle cx="33" cy="28" r="1.8" fill="#FDE047" />
        </svg>
      );
  }
};

/**
 * Glowing Islamic Golden Lantern SVG for the bottom "Continue Your Learning Journey" banner.
 */
const JourneyLanternEmblem: React.FC = () => (
  <svg viewBox="0 0 64 72" className="w-14 h-14 shrink-0 drop-shadow-[0_4px_12px_rgba(245,185,53,0.45)]" aria-hidden="true">
    <defs>
      <radialGradient id="lanternGlow" cx="50%" cy="55%" r="50%">
        <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.95" />
        <stop offset="55%" stopColor="#F59E0B" stopOpacity="0.45" />
        <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="lanternFrame" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#1B6E41" />
        <stop offset="100%" stopColor="#072718" />
      </linearGradient>
    </defs>
    {/* Ambient warm glow */}
    <circle cx="32" cy="41" r="24" fill="url(#lanternGlow)" />
    {/* Top ring & finial */}
    <circle cx="32" cy="8" r="3.5" fill="none" stroke="#FDE047" strokeWidth="2.2" />
    <path d="M22 22 C24 14 28 12 32 11 C36 12 40 14 42 22 Z" fill="url(#lanternFrame)" stroke="#DFB958" strokeWidth="1.5" />
    {/* Lantern glass body */}
    <path d="M19 22 H45 L42 54 H22 Z" fill="#FEF3C7" stroke="#DFB958" strokeWidth="2" />
    {/* Inner flame glow */}
    <path d="M32 30 C36 35 37 42 32 48 C27 42 28 35 32 30 Z" fill="#F59E0B" />
    <path d="M32 35 C34.5 38 34.5 43 32 46 C29.5 43 29.5 38 32 35 Z" fill="#FFFBEB" />
    {/* Ornate vertical mullions */}
    <path d="M27 22 L28 54 M37 22 L36 54" stroke="#0F3E24" strokeWidth="1.6" />
    {/* Base pedestal */}
    <rect x="18" y="54" width="28" height="5" rx="2.5" fill="url(#lanternFrame)" stroke="#DFB958" strokeWidth="1.3" />
    <rect x="22" y="59" width="20" height="4" rx="2" fill="#0B331F" stroke="#DFB958" strokeWidth="1.1" />
  </svg>
);

export const LearnHubOverview: React.FC<LearnHubOverviewProps> = ({
  words,
  masteredVocabIds,
  completedLessonIds,
  hifzPlans,
  revisionItems,
  bookmarksCount,
  notesCount,
  studiedNames99Count,
  seerahMilestoneCount,
  streakDays,
  onOpenTop600,
  onOpenLessonsList,
  onOpenStories,
  onOpenHifzStudio,
  onOpenQuranVocabulary,
  onOpenRecitationPractice,
  onOpenSurahMemorization,
  onContinueJourney,
  onSelectRoute,
  onOpenSpecialModule,
  overlapHeader = true,
}) => {
  const { language } = useTranslation();
  const ui = useMemo(() => getDeepUiCopy(language), [language]);
  const [seeAllSheet, setSeeAllSheet] = useState<'quran' | 'special' | null>(null);

  const localizedTileLabelMap: Record<LearnEmblemId, string> = {
    hifz_studio: ui.tileHifzStudio,
    surah_memorization: ui.tileSurahMemo,
    quran_vocabulary: ui.tileQuranVocab,
    recitation_practice: ui.tileRecitationPractice,
    islamic_lessons: ui.tileIslamicLessons,
    quizzes: ui.tileQuizzes,
    seerah: ui.tileSeerah,
    names99: ui.tileNames99,
    new_muslim: ui.tileNewMuslim,
    friday_hub: ui.tileFridayHub,
    islamic_stories: ui.tileIslamicStories,
    prophets_tree: ui.tileProphetsTree,
  };

  // Strictly live Top 600 Quran Words stats (never hardcoded)
  const vocabStats = useMemo(
    () => computeVocabCoverageStats(words, masteredVocabIds),
    [words, masteredVocabIds]
  );
  const masteredPctOfDeck = Math.round(
    (vocabStats.masteredCount / Math.max(1, vocabStats.totalWords)) * 100
  );

  const totalMemorizedAyahs = useMemo(
    () => hifzPlans.reduce((sum, p) => sum + (p.memorizedAyahs || 0), 0),
    [hifzPlans]
  );

  const dueRevisionCount = useMemo(
    () => revisionItems.filter((r) => r.dueStatus !== 'upcoming').length,
    [revisionItems]
  );

  const quranLearningTiles: Array<{
    id: LearnEmblemId;
    label: string;
    detail: string;
    onClick: () => void;
  }> = [
    {
      id: 'hifz_studio',
      label: 'Hifz Studio',
      detail: `Shadow-Blur Recall · ${totalMemorizedAyahs} ayahs memorized`,
      onClick: onOpenHifzStudio,
    },
    {
      id: 'surah_memorization',
      label: 'Surah Memorization',
      detail:
        dueRevisionCount > 0
          ? `3-Step Trainer · ${dueRevisionCount} due`
          : '3-Step Repeat, Fill-Blanks & Chain',
      onClick: onOpenSurahMemorization,
    },
    {
      id: 'quran_vocabulary',
      label: 'Quran Vocabulary',
      detail: `Flip Deck & Sprint · ${vocabStats.masteredCount}/${vocabStats.totalWords} words`,
      onClick: onOpenQuranVocabulary,
    },
    {
      id: 'recitation_practice',
      label: 'Recitation Practice',
      detail: '100% Free AI Voice Coach · Hidden Surah',
      onClick: onOpenRecitationPractice,
    },
  ];

  const islamicKnowledgeTiles: Array<{
    id: LearnEmblemId;
    label: string;
    detail: string;
    onClick: () => void;
  }> = [
    {
      id: 'islamic_lessons',
      label: 'Islamic Lessons',
      detail: `${completedLessonIds.length}/${ISLAMIC_LESSONS.length} verified lessons`,
      onClick: onOpenLessonsList,
    },
    {
      id: 'quizzes',
      label: 'Quizzes',
      detail: 'Aqidah, Seerah & Quran checks',
      onClick: () => onSelectRoute('quizzes'),
    },
    {
      id: 'seerah',
      label: 'Seerah',
      detail: `${seerahMilestoneCount} milestones studied`,
      onClick: () => onSelectRoute('seerah'),
    },
    {
      id: 'names99',
      label: '99 Names of Allah',
      detail: `${studiedNames99Count}/99 Asma ul-Husna`,
      onClick: () => onSelectRoute('names99'),
    },
  ];

  const specialLearningTiles: Array<{
    id: LearnEmblemId;
    label: string;
    detail: string;
    onClick: () => void;
  }> = [
    {
      id: 'new_muslim',
      label: 'New Muslim Pathway',
      detail: '7 gentle foundational stages',
      onClick: () => onOpenSpecialModule('new_muslim'),
    },
    {
      id: 'friday_hub',
      label: 'Friday Hub',
      detail: 'Surah Al-Kahf, Salawat & Sunnahs',
      onClick: () => onOpenSpecialModule('friday_hub'),
    },
    {
      id: 'islamic_stories',
      label: 'Islamic Stories',
      detail: `${KIDS_STORIES.length} offline verified stories`,
      onClick: onOpenStories,
    },
    {
      id: 'prophets_tree',
      label: 'Prophets Family Tree',
      detail: '25 Quranic Prophets lineage',
      onClick: () => onOpenSpecialModule('prophets_tree'),
    },
  ];

  const renderSection = (
    ariaLabel: string,
    title: string,
    iconNode: React.ReactNode,
    tiles: Array<{ id: LearnEmblemId; label: string; detail: string; onClick: () => void }>,
    onSeeAll: () => void
  ) => (
    <section aria-label={ariaLabel} className="space-y-2.5">
      <div className="flex items-center justify-between gap-2 px-0.5">
        <div className="flex items-center gap-2 min-w-0">
          {iconNode}
          <h3 className="text-[16px] font-extrabold text-[var(--text-primary)] tracking-tight truncate">
            {title}
          </h3>
        </div>
        <button
          type="button"
          onClick={() => {
            void triggerLightHaptic();
            onSeeAll();
          }}
          className="min-h-[36px] px-1.5 text-xs font-extrabold text-[#14532D] dark:text-[#FDE68A] inline-flex items-center gap-1 hover:opacity-80 active:scale-95 transition shrink-0"
        >
          <span>{ui.seeAllBtn}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="grid grid-cols-4 gap-1.5 sm:gap-3">
        {tiles.map((tile) => {
          const displayLabel = localizedTileLabelMap[tile.id] || tile.label;
          return (
          <button
            key={tile.id}
            type="button"
            onClick={() => {
              void triggerSelectionHaptic();
              tile.onClick();
            }}
            aria-label={`${displayLabel} — ${tile.detail}`}
            className="min-h-[104px] sm:min-h-[116px] rounded-[18px] bg-[var(--bg-surface)] border border-[#EAE0CA] dark:border-[var(--border-subtle)] hover:border-[#DFB958] dark:hover:border-amber-400/50 px-1 py-2.5 shadow-[0_3px_10px_rgba(20,55,35,0.06)] dark:shadow-none flex flex-col items-center justify-between gap-1.5 text-center active:scale-[0.96] transition"
          >
            <div className="w-11 h-11 sm:w-12 sm:h-12 flex items-center justify-center shrink-0">
              <LearnTileEmblem id={tile.id} />
            </div>
            <span className="text-[11px] sm:text-xs font-extrabold tracking-[-0.02em] text-[var(--text-primary)] leading-[1.18] line-clamp-2 w-full">
              {displayLabel}
            </span>
          </button>
          );
        })}
      </div>
    </section>
  );

  return (
    <div className="space-y-4 max-w-4xl mx-auto">
      {/* 1. OVERLAPPING FEATURED LEARNING HERO CARD (Strictly Live User Data) */}
      <section
        aria-label="Featured Top 600 Quran Words"
        className={`${overlapHeader ? '-mt-9' : 'mt-0'} relative z-20`}
      >
        <div className="rounded-[24px] bg-gradient-to-br from-[#FFFDF7] via-[#FAF3E1] to-[#F2E9CF] dark:from-[#0C2B1C] dark:via-[#103824] dark:to-[#0A2518] border border-[#DFB958]/75 dark:border-[#DFB958]/45 shadow-[0_10px_28px_rgba(14,48,30,0.15)] dark:shadow-[0_10px_28px_rgba(0,0,0,0.4)] relative overflow-hidden">
          {/* Right-side seamless glowing Open Quran on Rehal artwork (feathered alpha mask — zero seam) */}
          <div
            aria-hidden="true"
            className="absolute inset-y-0 right-0 w-[56%] pointer-events-none select-none overflow-hidden"
            style={{
              WebkitMaskImage:
                'linear-gradient(to left, rgba(0,0,0,1) 52%, rgba(0,0,0,0.65) 74%, rgba(0,0,0,0) 100%)',
              maskImage:
                'linear-gradient(to left, rgba(0,0,0,1) 52%, rgba(0,0,0,0.65) 74%, rgba(0,0,0,0) 100%)',
            }}
          >
            <img
              src="/assets/illustrations/adult_mosque_banner.webp"
              alt=""
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover object-center opacity-15"
            />
            <img
              src="/assets/illustrations/tile_kids_quran.webp"
              alt=""
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover object-[62%_45%] scale-[1.06] brightness-105"
            />
          </div>

          <div className="relative z-10 p-4 sm:p-5 max-w-[66%] sm:max-w-[62%] space-y-2.5">
            {/* Gold Featured Learning Pill */}
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-gradient-to-b from-[#FDE073] via-[#F5B935] to-[#E5A31E] text-[#112A1E] text-[11px] font-extrabold shadow-xs">
              <Star className="w-3 h-3 fill-[#5C3405] text-[#5C3405] shrink-0" />
              <span>{ui.featuredLearningBadge}</span>
            </div>

            <div>
              <h2 className="text-[19px] sm:text-[21px] font-extrabold tracking-tight text-[#112A1E] dark:text-white leading-tight">
                {language === 'en' ? <>Top 600 Qur&apos;an Words</> : ui.top600Title}
              </h2>
              <p className="text-xs font-bold text-[#364D40] dark:text-emerald-100/90 mt-1 tabular-nums">
                {ui.learnedLabel}: {vocabStats.masteredCount} / {vocabStats.totalWords} &bull;{' '}
                {vocabStats.coveragePct.toFixed(2)}%
              </p>
            </div>

            {/* Live Emerald Progress Bar */}
            <div className="h-2.5 w-full rounded-full bg-[#E2D8BE] dark:bg-black/35 overflow-hidden border border-[#D4C7A6]/60 dark:border-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#14532D] via-[#1B7A43] to-[#22C55E] transition-all duration-500"
                style={{
                  width: `${Math.max(vocabStats.masteredCount > 0 ? 4 : 0, masteredPctOfDeck)}%`,
                }}
              />
            </div>

            {/* Warm Gold Continue Learning CTA */}
            <div className="pt-0.5">
              <button
                type="button"
                onClick={() => {
                  void triggerSelectionHaptic();
                  onOpenTop600();
                }}
                className="min-h-[42px] px-4 rounded-full bg-gradient-to-b from-[#FDE073] via-[#F5B935] to-[#E5A31E] text-[#112A1E] font-extrabold text-xs inline-flex items-center gap-1.5 shadow-[0_4px_14px_rgba(229,163,30,0.38)] active:scale-95 transition whitespace-nowrap"
              >
                <span>{vocabStats.masteredCount > 0 ? ui.continueLearningBtn : ui.startLearningBtn}</span>
                <Play className="w-3.5 h-3.5 fill-[#112A1E] text-[#112A1E]" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. QURAN LEARNING (4-COLUMN SQUARE GRID) */}
      {renderSection(
        'Quran Learning',
        ui.sectionQuranLearning,
        <span className="w-6 h-6 rounded-lg bg-[#E4F2E8] dark:bg-emerald-900/50 border border-[#C6E2CF] dark:border-emerald-700/40 flex items-center justify-center shrink-0">
          <BookOpen className="w-3.5 h-3.5 text-[#14532D] dark:text-emerald-300" />
        </span>,
        quranLearningTiles,
        () => setSeeAllSheet('quran')
      )}

      {/* 3. ISLAMIC KNOWLEDGE (4-COLUMN SQUARE GRID) */}
      {renderSection(
        'Islamic Knowledge',
        ui.sectionIslamicKnowledge,
        <span className="w-6 h-6 rounded-lg bg-[#E4F2E8] dark:bg-emerald-900/50 border border-[#C6E2CF] dark:border-emerald-700/40 flex items-center justify-center shrink-0">
          <GraduationCap className="w-3.5 h-3.5 text-[#14532D] dark:text-emerald-300" />
        </span>,
        islamicKnowledgeTiles,
        onOpenLessonsList
      )}

      {/* 4. SPECIAL LEARNING (4-COLUMN SQUARE GRID) */}
      {renderSection(
        'Special Learning',
        ui.sectionSpecialLearning,
        <span className="w-6 h-6 rounded-lg bg-[#FEF3C7] dark:bg-amber-500/20 border border-[#F5D47A] dark:border-amber-400/30 flex items-center justify-center shrink-0">
          <Star className="w-3.5 h-3.5 fill-[#F59E0B] text-[#14532D] dark:text-amber-300" />
        </span>,
        specialLearningTiles,
        () => setSeeAllSheet('special')
      )}

      {/* 5. CONTINUE YOUR LEARNING JOURNEY — EMERALD LANTERN BANNER */}
      <section aria-label="Continue Your Learning Journey" className="pt-0.5">
        <button
          type="button"
          onClick={() => {
            void triggerSelectionHaptic();
            onContinueJourney();
          }}
          className="w-full rounded-[22px] bg-gradient-to-r from-[#072B1B] via-[#0F4529] to-[#082B1B] text-white border border-[#DFB958]/50 px-3.5 py-2.5 shadow-[0_8px_22px_rgba(7,35,21,0.24)] flex items-center justify-between gap-3 text-left active:scale-[0.98] transition relative overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="absolute -left-6 top-1/2 -translate-y-1/2 w-28 h-28 rounded-full bg-[#F5B935]/15 blur-xl pointer-events-none"
          />
          <div className="relative z-10 flex items-center gap-3 min-w-0">
            <JourneyLanternEmblem />
            <div className="min-w-0">
              <p className="text-[15px] font-extrabold text-white tracking-tight leading-snug truncate">
                {ui.journeyBannerTitle}
              </p>
              <p className="text-xs text-emerald-100/85 mt-0.5 truncate">
                {ui.journeyBannerSub}
              </p>
            </div>
          </div>
          <span className="relative z-10 w-10 h-10 rounded-full bg-gradient-to-b from-[#FDE073] via-[#F5B935] to-[#E5A31E] text-[#112A1E] flex items-center justify-center shrink-0 shadow-[0_3px_10px_rgba(245,185,53,0.4)]">
            <ChevronRight className="w-5 h-5" />
          </span>
        </button>
      </section>

      {/* WORKING "SEE ALL" BOTTOM SHEET FOR QURAN LEARNING & SPECIAL LEARNING */}
      <BottomSheet
        open={seeAllSheet !== null}
        onClose={() => setSeeAllSheet(null)}
        title={seeAllSheet === 'quran' ? ui.allQuranToolsTitle : ui.allSpecialToolsTitle}
        subtitle={
          seeAllSheet === 'quran'
            ? ui.allQuranToolsSub
            : ui.allSpecialToolsSub
        }
      >
        {seeAllSheet === 'quran' ? (
          <div className="space-y-2 pb-2">
            {[
              ...quranLearningTiles,
              {
                id: 'hifz_studio' as LearnEmblemId,
                label: 'Quran Journal & Bookmarks',
                detail: `${bookmarksCount} bookmarks · ${notesCount} reflections`,
                onClick: () => onSelectRoute('quran_journal'),
              },
            ].map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => {
                  void triggerSelectionHaptic();
                  setSeeAllSheet(null);
                  item.onClick();
                }}
                className="w-full min-h-[60px] rounded-2xl bg-[var(--bg-surface)] border border-[#EAE0CA] dark:border-[var(--border-subtle)] px-3.5 py-2.5 flex items-center justify-between gap-3 text-left active:scale-[0.99] transition"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-[#EDF5E4] dark:bg-emerald-900/45 flex items-center justify-center shrink-0">
                    {item.label.includes('Journal') ? (
                      <BookMarked className="w-5 h-5 text-[#14532D] dark:text-emerald-300" />
                    ) : (
                      <LearnTileEmblem id={item.id} />
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-extrabold text-[var(--text-primary)] truncate">
                      {item.label.includes('Journal')
                        ? ui.sidebarQuranJournal
                        : localizedTileLabelMap[item.id] || item.label}
                    </p>
                    <p className="text-xs text-[var(--text-secondary)] truncate">{item.detail}</p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#14532D] dark:text-emerald-300 shrink-0" />
              </button>
            ))}
          </div>
        ) : (
          <div className="space-y-2 pb-2">
            {specialLearningTiles.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  void triggerSelectionHaptic();
                  setSeeAllSheet(null);
                  item.onClick();
                }}
                className="w-full min-h-[60px] rounded-2xl bg-[var(--bg-surface)] border border-[#EAE0CA] dark:border-[var(--border-subtle)] px-3.5 py-2.5 flex items-center justify-between gap-3 text-left active:scale-[0.99] transition"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-[#EDF5E4] dark:bg-emerald-900/45 flex items-center justify-center shrink-0">
                    <LearnTileEmblem id={item.id} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-extrabold text-[var(--text-primary)] truncate">
                      {item.id === 'friday_hub' && language === 'en'
                        ? 'Friday (Jummah) Hub'
                        : localizedTileLabelMap[item.id] || item.label}
                    </p>
                    <p className="text-xs text-[var(--text-secondary)] truncate">{item.detail}</p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#14532D] dark:text-emerald-300 shrink-0" />
              </button>
            ))}

            {[
              {
                label: 'Car Drive Audio Mode',
                detail: 'Hands-free Surah & Dhikr listening presets',
                icon: <Play className="w-5 h-5 text-[#14532D] dark:text-emerald-300" />,
                onClick: () => onOpenSpecialModule('car_drive'),
              },
              {
                label: 'Islamic Reminder Cards',
                detail: 'Shareable Ayah & Hadith reflection cards',
                icon: <Star className="w-5 h-5 text-amber-600 dark:text-amber-300" />,
                onClick: () => onOpenSpecialModule('reminder_cards'),
              },
              {
                label: 'Duas & Adhkar',
                detail: 'Morning, Evening & Prophetic supplications',
                icon: <Heart className="w-5 h-5 text-amber-700 dark:text-amber-300" />,
                onClick: () => onSelectRoute('duas'),
              },
              {
                label: 'Zakat, Sadaqah & Good Deeds',
                detail: 'Nisab calculator, Sadaqah log & Islamic tasks',
                icon: <Wallet className="w-5 h-5 text-[#14532D] dark:text-emerald-300" />,
                onClick: () => onSelectRoute('tasks_expenses'),
              },
              {
                label: 'My Learning Progress',
                detail: `${streakDays}-day streak · Mastery ring & weekly stats`,
                icon: <TrendingUp className="w-5 h-5 text-[#14532D] dark:text-emerald-300" />,
                onClick: () => onSelectRoute('progress'),
              },
            ].map((extra) => (
              <button
                key={extra.label}
                type="button"
                onClick={() => {
                  void triggerSelectionHaptic();
                  setSeeAllSheet(null);
                  extra.onClick();
                }}
                className="w-full min-h-[60px] rounded-2xl bg-[var(--bg-surface)] border border-[#EAE0CA] dark:border-[var(--border-subtle)] px-3.5 py-2.5 flex items-center justify-between gap-3 text-left active:scale-[0.99] transition"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-[#EDF5E4] dark:bg-emerald-900/45 flex items-center justify-center shrink-0">
                    {extra.icon}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-extrabold text-[var(--text-primary)] truncate">
                      {extra.label}
                    </p>
                    <p className="text-xs text-[var(--text-secondary)] truncate">{extra.detail}</p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#14532D] dark:text-emerald-300 shrink-0" />
              </button>
            ))}
          </div>
        )}
      </BottomSheet>
    </div>
  );
};
