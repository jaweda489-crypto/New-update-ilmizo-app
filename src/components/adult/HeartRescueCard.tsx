import React, { useState } from 'react';
import { BookOpen, CheckCircle2, Heart, RotateCcw, Share2, Sparkles, Volume2 } from 'lucide-react';
import {
  HEART_RESCUE_MOODS,
  HeartRescueMood,
} from '../../services/adultProblemSolversEngine';
import { audioManager } from '../../services/audioManager';
import { playHeartRescueHumanDuaAudio } from '../../services/realHumanArabicAudioService';
import { playGentleCelebrationChime } from '../../services/celebrationEffects';
import {
  triggerLightHaptic,
  triggerSelectionHaptic,
  triggerSuccessHaptic,
} from '../../services/hapticsService';
import { IslamicStatusCardPayload } from '../../services/statusCardShareService';
import { StatusCardShareModal } from '../shared/StatusCardShareModal';
import { LanguageCode } from '../../types/ilmizo';

interface HeartRescueCardProps {
  language: LanguageCode;
  reciterName?: string;
  onOpenSurahAyah?: (surahNumber: number, ayahNumber: number) => void;
  onToast?: (msg: string) => void;
}

export const HeartRescueCard: React.FC<HeartRescueCardProps> = ({
  language,
  reciterName = 'Mishary Rashid Alafasy',
  onOpenSurahAyah,
  onToast,
}) => {
  const [selectedMoodId, setSelectedMoodId] = useState<HeartRescueMood['id'] | null>(null);
  const [dhikrCount, setDhikrCount] = useState<number>(0);
  const [sharePayload, setSharePayload] = useState<IslamicStatusCardPayload | null>(null);

  const activeMood = selectedMoodId
    ? HEART_RESCUE_MOODS.find((m) => m.id === selectedMoodId) || null
    : null;

  const resolveLang = (obj: { en: string; hi: string; ur: string }) =>
    language === 'ur' ? obj.ur : language === 'hi' ? obj.hi : obj.en;

  const handleSelectMood = (mood: HeartRescueMood) => {
    void triggerSelectionHaptic();
    if (selectedMoodId === mood.id) {
      setSelectedMoodId(null);
      return;
    }
    setSelectedMoodId(mood.id);
    setDhikrCount(0);
  };

  const handlePlayComfortAyah = (mood: HeartRescueMood) => {
    void triggerLightHaptic();
    void audioManager.playAyahRange({
      surahNumber: mood.ayah.surahNumber,
      startAyah: mood.ayah.ayahNumber,
      endAyah: mood.ayah.ayahNumber,
      repeatOption: 1,
      reciterName,
      isOnline: typeof navigator === 'undefined' ? true : navigator.onLine,
    });
    onToast?.(`Playing ${mood.ayah.refLabel} (${reciterName})`);
  };

  const handlePlayMoodDua = (mood: HeartRescueMood) => {
    void triggerLightHaptic();
    void playHeartRescueHumanDuaAudio({
      mood,
      rate: 0.92,
      onStatus: onToast,
    });
  };

  const handleTapDhikr = (mood: HeartRescueMood) => {
    const next = Math.min(mood.dhikr.targetCount, dhikrCount + 1);
    setDhikrCount(next);
    if (next >= mood.dhikr.targetCount) {
      void triggerSuccessHaptic();
      playGentleCelebrationChime('star');
      onToast?.('Alhamdulillah! May Allah fill your heart with sakina (peace).');
    } else {
      void triggerLightHaptic();
    }
  };

  const ringRadius = 20;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const target = activeMood?.dhikr.targetCount || 11;
  const ringOffset = ringCircumference * (1 - Math.min(target, dhikrCount) / target);
  const isDhikrComplete = activeMood ? dhikrCount >= activeMood.dhikr.targetCount : false;

  return (
    <section
      aria-label="Heart Rescue Mood to Quran and Dua"
      className="rounded-[24px] bg-[var(--bg-surface)] border border-[#E5DAC2] dark:border-[var(--border-subtle)] p-4 shadow-[0_6px_22px_rgba(18,52,32,0.07)] dark:shadow-none space-y-3.5"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold text-[#14532D] dark:text-[#FDE68A]">
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500/20 shrink-0" />
            <span>Heart Rescue · Instant Spiritual Calm</span>
          </div>
          <h2 className="text-base font-extrabold text-[var(--text-primary)] leading-tight mt-0.5">
            How Is Your Heart Today?
          </h2>
          <p className="text-xs text-[var(--text-secondary)] mt-0.5 leading-snug">
            Tap your feeling for 1 comforting Ayah, 1 authentic Dua &amp; a calming Dhikr counter.
          </p>
        </div>
        {activeMood && (
          <button
            type="button"
            onClick={() => {
              void triggerLightHaptic();
              setSelectedMoodId(null);
            }}
            className="min-h-[36px] px-2.5 rounded-full bg-[var(--bg-subtle)] text-[var(--text-secondary)] text-xs font-extrabold shrink-0"
          >
            Hide
          </button>
        )}
      </div>

      {/* 6 Mood Quick-Selection Tiles */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
        {HEART_RESCUE_MOODS.map((mood) => {
          const isSelected = selectedMoodId === mood.id;
          return (
            <button
              key={mood.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => handleSelectMood(mood)}
              className={`min-h-[54px] rounded-2xl px-3 py-2.5 text-left border transition active:scale-[0.98] ${
                isSelected
                  ? 'bg-[#14532D] border-[#F5B921] text-white shadow-sm'
                  : 'bg-[var(--bg-elevated)] border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-emerald-500/40'
              }`}
            >
              <p
                className={`text-xs font-extrabold leading-tight ${
                  isSelected ? 'text-[#FDE68A]' : 'text-[var(--text-primary)]'
                }`}
              >
                {mood.label}
              </p>
              <p
                className={`text-[11px] mt-0.5 leading-snug ${
                  isSelected ? 'text-emerald-100/90' : 'text-[var(--text-secondary)]'
                }`}
              >
                {mood.shortPrompt}
              </p>
            </button>
          );
        })}
      </div>

      {/* Expanded Sanctuary Prescription Card */}
      {activeMood && (
        <div className="rounded-3xl bg-gradient-to-b from-[#0E3F24] via-[#14532D] to-[#0B2E1B] text-white border border-[#DFB958]/50 p-4 space-y-3.5 shadow-md">
          {/* 1. Comforting Quranic Ayah */}
          <div className="rounded-2xl bg-white/8 border border-white/12 p-3.5 space-y-2">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <span className="text-[11px] font-extrabold text-[#FDE68A] inline-flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Quran Comfort · {activeMood.ayah.refLabel}</span>
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => handlePlayComfortAyah(activeMood)}
                  className="min-h-[36px] px-3 rounded-full bg-[#F5B935] text-[#112A1E] text-[11px] font-extrabold inline-flex items-center gap-1 active:scale-95 transition"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>Play Qari</span>
                </button>
                {onOpenSurahAyah && (
                  <button
                    type="button"
                    onClick={() =>
                      onOpenSurahAyah(activeMood.ayah.surahNumber, activeMood.ayah.ayahNumber)
                    }
                    className="min-h-[36px] px-3 rounded-full bg-white/12 text-white text-[11px] font-extrabold inline-flex items-center gap-1 active:scale-95 transition"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Read</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    void triggerSelectionHaptic();
                    setSharePayload({
                      badge: `HEART RESCUE · ${activeMood.label.toUpperCase()}`,
                      title: `Quran Comfort for ${activeMood.label}`,
                      arabic: activeMood.ayah.arabic,
                      translit: activeMood.ayah.translit,
                      body: resolveLang(activeMood.ayah),
                      source: `${activeMood.ayah.refLabel} · ${activeMood.dua.source}`,
                      fileNameSlug: `heart-rescue-${activeMood.id}`,
                    });
                  }}
                  aria-label="Share Heart Rescue Ayah as Status Card"
                  className="min-h-[36px] px-3 rounded-full bg-white/15 border border-[#FDE68A]/45 text-[#FDE68A] text-[11px] font-extrabold inline-flex items-center gap-1 active:scale-95 transition"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Status Card</span>
                </button>
              </div>
            </div>
            <p dir="rtl" className="font-arabic text-2xl font-bold text-white leading-[1.95] text-right">
              {activeMood.ayah.arabic}
            </p>
            <p className="text-xs font-semibold text-emerald-100/90 italic">
              {activeMood.ayah.translit}
            </p>
            <p className="text-xs font-medium text-white/95 leading-relaxed">
              {resolveLang(activeMood.ayah)}
            </p>
          </div>

          {/* 2. Authentic Masnoon Dua */}
          <div className="rounded-2xl bg-white/8 border border-white/12 p-3.5 space-y-2">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <span className="text-[11px] font-extrabold text-[#FDE68A]">
                {activeMood.dua.title}
              </span>
              <button
                type="button"
                onClick={() => handlePlayMoodDua(activeMood)}
                className="min-h-[36px] px-3 rounded-full bg-white/14 hover:bg-white/20 text-[#FDE68A] text-[11px] font-extrabold inline-flex items-center gap-1 active:scale-95 transition"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>Listen Dua</span>
              </button>
            </div>
            <p dir="rtl" className="font-arabic text-2xl font-bold text-white leading-[1.9] text-right">
              {activeMood.dua.arabic}
            </p>
            <p className="text-xs font-semibold text-emerald-100/90 italic">
              {activeMood.dua.translit}
            </p>
            <p className="text-xs text-white/95 leading-relaxed">
              {resolveLang(activeMood.dua)}
            </p>
            <p className="text-[11px] text-emerald-200/80 font-bold">{activeMood.dua.source}</p>
          </div>

          {/* 3. Calming Dhikr Breathing Counter */}
          <div className="rounded-2xl bg-black/25 border border-[#DFB958]/40 p-3.5 flex items-center justify-between gap-3">
            <div className="min-w-0 flex-1 space-y-1">
              <p className="text-[11px] font-extrabold text-[#FDE68A]">
                Calming Dhikr · {activeMood.dhikr.breathCue}
              </p>
              <p dir="rtl" className="font-arabic text-xl font-bold text-white leading-snug text-right">
                {activeMood.dhikr.arabic}
              </p>
              <p className="text-xs font-bold text-emerald-100">{activeMood.dhikr.translit}</p>
              <p className="text-[11px] text-emerald-200/85">{activeMood.dhikr.meaning}</p>
            </div>

            <div className="flex flex-col items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => handleTapDhikr(activeMood)}
                aria-label={`Tap calming dhikr counter, ${dhikrCount} of ${activeMood.dhikr.targetCount}`}
                className="relative w-14 h-14 rounded-full bg-white/10 border border-[#FDE68A]/50 flex items-center justify-center active:scale-90 transition"
              >
                <svg className="w-14 h-14 -rotate-90" viewBox="0 0 48 48" aria-hidden="true">
                  <circle
                    cx="24"
                    cy="24"
                    r={ringRadius}
                    fill="none"
                    stroke="rgba(255,255,255,0.2)"
                    strokeWidth="4"
                  />
                  <circle
                    cx="24"
                    cy="24"
                    r={ringRadius}
                    fill="none"
                    stroke={isDhikrComplete ? '#4ADE80' : '#FDE047'}
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeDasharray={ringCircumference}
                    strokeDashoffset={ringOffset}
                    className="transition-all duration-200"
                  />
                </svg>
                <span className="absolute text-xs font-black text-[#FDE68A] tabular-nums">
                  {isDhikrComplete ? <CheckCircle2 className="w-5 h-5 text-emerald-300" /> : `${dhikrCount}/${target}`}
                </span>
              </button>
              {dhikrCount > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    void triggerLightHaptic();
                    setDhikrCount(0);
                  }}
                  aria-label="Reset calming dhikr counter"
                  className="text-[11px] font-bold text-emerald-200/85 inline-flex items-center gap-1 min-h-[28px] px-1.5"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Reset</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      <StatusCardShareModal
        payload={sharePayload}
        onClose={() => setSharePayload(null)}
        onToast={onToast}
      />
    </section>
  );
};
