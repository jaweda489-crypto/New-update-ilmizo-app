import React, { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  Heart,
  Lightbulb,
  RotateCw,
  Shuffle,
  Sparkles,
  Star,
  Volume2,
} from 'lucide-react';
import { AsmaArtStyle, EnrichedAsmaCard } from '../../data/asmaUlHusna3DDeck';
import {
  triggerLightHaptic,
  triggerSelectionHaptic,
  triggerSuccessHaptic,
} from '../../services/hapticsService';

export interface AsmaCollectorCardProps {
  card: EnrichedAsmaCard;
  variant: 'kids' | 'adult';
  artStyle: AsmaArtStyle;
  localizedMeaning: string;
  isLearned: boolean;
  learnedCount: number;
  isTodaySpotlight?: boolean;
  onPrev: () => void;
  onNext: () => void;
  onRandom: () => void;
  onJumpToToday?: () => void;
  onPlayAudio: (card: EnrichedAsmaCard) => void;
  onMarkLearned: (card: EnrichedAsmaCard) => void;
  onToast?: (msg: string) => void;
}

export const AsmaCollectorCard: React.FC<AsmaCollectorCardProps> = ({
  card,
  variant,
  artStyle,
  localizedMeaning,
  isLearned,
  learnedCount,
  isTodaySpotlight = false,
  onPrev,
  onNext,
  onRandom,
  onJumpToToday,
  onPlayAudio,
  onMarkLearned,
  onToast,
}) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);
  const [savingPng, setSavingPng] = useState(false);
  const swipeStartRef = useRef<{ x: number; y: number } | null>(null);

  const artworkSrc = artStyle === 'kids' ? card.collector.kidsArt : card.collector.adultArt;
  const paddedNumber = String(card.number).padStart(2, '0');

  useEffect(() => {
    setIsFlipped(false);
    setImgFailed(false);
  }, [card.number, artStyle]);

  const handleToggleFlip = () => {
    void triggerSelectionHaptic();
    setIsFlipped((prev) => !prev);
  };

  const handleCopyDua = async (e: React.MouseEvent) => {
    e.stopPropagation();
    const text = `${card.transliteration} (${card.arabic}) — ${card.meaning}\nDua: ${card.collector.personalDua}\nReference: ${card.collector.quranRef}`;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        void triggerLightHaptic();
        onToast?.(`Copied ${card.transliteration} Dua`);
      }
    } catch {
      onToast?.('Unable to copy right now');
    }
  };

  const handleDownloadCardPng = async () => {
    if (savingPng) return;
    setSavingPng(true);
    try {
      const canvas = document.createElement('canvas');
      const W = 900;
      const H = 1260;
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Canvas unavailable');

      // Outer white card rim + deep emerald frame + ivory parchment interior
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = '#14532D';
      ctx.lineWidth = 18;
      ctx.strokeRect(24, 24, W - 48, H - 48);

      ctx.fillStyle = '#FAF6EC';
      ctx.fillRect(42, 42, W - 84, H - 84);
      ctx.strokeStyle = '#C99B32';
      ctx.lineWidth = 4;
      ctx.strokeRect(54, 54, W - 108, H - 108);

      // Number circle
      ctx.beginPath();
      ctx.arc(W / 2, 112, 28, 0, Math.PI * 2);
      ctx.fillStyle = '#14532D';
      ctx.fill();
      ctx.fillStyle = '#FDE68A';
      ctx.font = 'bold 24px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(paddedNumber, W / 2, 113);

      // Arabic calligraphy
      ctx.fillStyle = '#14532D';
      ctx.font = 'bold 72px serif';
      ctx.fillText(card.arabic, W / 2, 204);

      // Transliteration & Meaning
      ctx.fillStyle = '#14532D';
      ctx.font = '800 32px sans-serif';
      ctx.fillText(card.transliteration.toUpperCase(), W / 2, 274);

      ctx.fillStyle = '#B47B19';
      ctx.font = 'bold 21px sans-serif';
      ctx.fillText(`✦  ${card.meaning.toUpperCase()}  ✦`, W / 2, 314);

      // Load 3D artwork cleanly
      const img = new Image();
      img.crossOrigin = 'anonymous';
      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = () => reject(new Error('Image load failed'));
        img.src = artworkSrc;
      });

      const imgX = 78;
      const imgY = 348;
      const imgW = W - 156;
      const imgH = 540;
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(imgX, imgY, imgW, imgH, 24);
      ctx.clip();
      const scale = Math.max(imgW / img.width, imgH / img.height);
      const drawW = img.width * scale;
      const drawH = img.height * scale;
      ctx.drawImage(img, imgX + (imgW - drawW) / 2, imgY + (imgH - drawH) / 2, drawW, drawH);
      ctx.restore();

      ctx.strokeStyle = '#14532D';
      ctx.lineWidth = 3;
      ctx.setLineDash([10, 7]);
      ctx.beginPath();
      ctx.roundRect(imgX, imgY, imgW, imgH, 24);
      ctx.stroke();
      ctx.setLineDash([]);

      // Reflection Boxes
      const drawWrappedText = (
        text: string,
        x: number,
        y: number,
        maxW: number,
        lineHeight: number
      ) => {
        const words = text.split(/\s+/);
        let line = '';
        let curY = y;
        for (const w of words) {
          const test = line ? `${line} ${w}` : w;
          if (ctx.measureText(test).width > maxW && line) {
            ctx.fillText(line, x, curY);
            line = w;
            curY += lineHeight;
          } else {
            line = test;
          }
        }
        if (line) ctx.fillText(line, x, curY);
      };

      const boxY = 918;
      const boxH = 200;
      const boxW = (imgW - 18) / 2;

      ctx.fillStyle = '#FFFDF8';
      ctx.strokeStyle = '#D4AF37';
      ctx.lineWidth = 2.5;
      ctx.setLineDash([7, 6]);
      ctx.beginPath();
      ctx.roundRect(imgX, boxY, boxW, boxH, 18);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.roundRect(imgX + boxW + 18, boxY, boxW, boxH, 18);
      ctx.fill();
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.textAlign = 'left';
      ctx.fillStyle = '#14532D';
      ctx.font = '800 18px sans-serif';
      ctx.fillText("LET'S THINK!", imgX + 20, boxY + 34);
      ctx.fillText('EXAMPLE', imgX + boxW + 38, boxY + 34);

      ctx.fillStyle = '#1F2937';
      ctx.font = '600 20px sans-serif';
      drawWrappedText(card.collector.letsThink, imgX + 20, boxY + 68, boxW - 40, 28);
      drawWrappedText(card.collector.example, imgX + boxW + 38, boxY + 68, boxW - 40, 28);

      // Bottom emerald ribbon
      ctx.fillStyle = '#14532D';
      ctx.fillRect(58, H - 118, W - 116, 56);
      ctx.fillStyle = '#FDE68A';
      ctx.textAlign = 'center';
      ctx.font = 'bold 19px sans-serif';
      ctx.fillText('✦  1 NAME A DAY, A HEART FOR ALLAH EVERY DAY!  ✦', W / 2, H - 89);

      const url = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = `ilmizo-asma-${paddedNumber}-${card.transliteration.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.png`;
      link.href = url;
      link.click();
      void triggerSuccessHaptic();
      onToast?.(`Saved ${card.transliteration} collector card!`);
    } catch {
      onToast?.('Could not export card image on this browser');
    } finally {
      setSavingPng(false);
    }
  };

  return (
    <div className="space-y-3.5 max-w-xl mx-auto">
      {/* Quiet Editorial Progress & Daily Spotlight Strip */}
      <div className="flex items-center justify-between gap-2 px-1 text-xs">
        <p className="font-bold text-[var(--text-secondary)] tabular-nums">
          Name {card.number} of 99 ·{' '}
          <span className="text-[#14532D] dark:text-amber-300">
            {learnedCount} / 99 {variant === 'kids' ? 'Learned' : 'Studied'}
          </span>
        </p>
        <div className="flex items-center gap-2">
          {!isTodaySpotlight && onJumpToToday && (
            <button
              type="button"
              onClick={() => {
                void triggerSelectionHaptic();
                onJumpToToday();
              }}
              className="text-xs font-extrabold text-[#14532D] dark:text-amber-300 hover:underline min-h-[32px] px-1"
            >
              Today’s Name
            </button>
          )}
          {isTodaySpotlight && (
            <span className="text-xs font-extrabold text-amber-700 dark:text-amber-300">
              ✦ Today’s Name
            </span>
          )}
        </div>
      </div>

      {/* 3D Perspective Interactive Collector Flashcard */}
      <div
        className="relative w-full select-none"
        style={{ perspective: '1400px' }}
        onTouchStart={(e) => {
          const touch = e.touches[0];
          if (touch) swipeStartRef.current = { x: touch.clientX, y: touch.clientY };
        }}
        onTouchEnd={(e) => {
          const start = swipeStartRef.current;
          swipeStartRef.current = null;
          const touch = e.changedTouches[0];
          if (!start || !touch) return;
          const dx = touch.clientX - start.x;
          const dy = touch.clientY - start.y;
          if (Math.abs(dx) >= 56 && Math.abs(dx) > Math.abs(dy) * 1.5) {
            void triggerLightHaptic();
            if (dx < 0) onNext();
            else onPrev();
          }
        }}
      >
        <div
          className="relative w-full transition-transform duration-500 motion-reduce:duration-150"
          style={{
            transformStyle: 'preserve-3d',
            transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
          }}
        >
          {/* ======================== FRONT FACE ======================== */}
          <div
            onClick={handleToggleFlip}
            role="button"
            tabIndex={0}
            aria-label={`${card.transliteration} flashcard front. Tap to flip for Quranic verse and Dua.`}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleToggleFlip();
              }
            }}
            className="w-full rounded-[28px] bg-white dark:bg-[#071D13] p-2 shadow-[0_14px_34px_rgba(12,45,28,0.14)] dark:shadow-[0_14px_34px_rgba(0,0,0,0.45)] cursor-pointer"
            style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
          >
            {/* Outer Deep Emerald Collector Frame */}
            <div className="rounded-[22px] border-[3px] border-[#14532D] dark:border-[#D4AF37]/65 bg-[#FAF6EC] dark:bg-[#0C291C] p-1.5">
              {/* Inner Antique Gold Hairline Frame */}
              <div className="rounded-[17px] border border-[#D4AF37]/80 dark:border-amber-400/35 overflow-hidden flex flex-col">
                <div className="px-3.5 pt-4 pb-3 space-y-3 text-center">
                  {/* Number Seal + Arabic Calligraphy + Transliteration + Meaning */}
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 rounded-full bg-[#14532D] dark:bg-[#D4AF37] text-[#FDE68A] dark:text-[#0B261A] flex items-center justify-center text-xs font-extrabold tabular-nums shadow-2xs mb-1.5">
                      {paddedNumber}
                    </div>
                    <p
                      dir="rtl"
                      className="font-arabic text-4xl sm:text-5xl font-bold text-[#14532D] dark:text-[#FDE68A] leading-[1.4] tracking-normal"
                    >
                      {card.arabic}
                    </p>
                    <h2 className="text-lg sm:text-xl font-extrabold uppercase tracking-wide text-[#14532D] dark:text-white mt-0.5">
                      {card.transliteration}
                    </h2>
                    <p className="text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.09em] text-[#B47B19] dark:text-amber-300 mt-0.5">
                      ✦ {card.meaning} ✦
                    </p>
                    {localizedMeaning &&
                      localizedMeaning.toLowerCase() !== card.meaning.toLowerCase() && (
                        <p className="text-xs font-medium text-[#3F5D4E] dark:text-emerald-200/85 mt-0.5">
                          {localizedMeaning}
                        </p>
                      )}
                  </div>

                  {/* 4:3 Meaning-Matched 3D Artwork Frame */}
                  <div className="relative aspect-[4/3] w-full rounded-2xl border border-dashed border-[#14532D]/50 dark:border-amber-400/40 overflow-hidden bg-gradient-to-br from-[#0F3D26] via-[#174F33] to-[#1E6340] shadow-xs">
                    {!imgFailed ? (
                      <img
                        src={artworkSrc}
                        alt={`${card.transliteration} — ${card.collector.sceneCaption}`}
                        loading="eager"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        onError={() => setImgFailed(true)}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center text-amber-100 space-y-1.5">
                        <Sparkles className="w-8 h-8 text-amber-300" />
                        <p className="text-sm font-extrabold">{card.transliteration}</p>
                        <p className="text-xs opacity-85">{card.collector.sceneCaption}</p>
                      </div>
                    )}

                    {/* Subtle Learned Indicator (Top Right) */}
                    {isLearned && (
                      <div className="absolute top-2.5 right-2.5 h-8 px-2.5 rounded-full bg-[#14532D]/90 border border-[#FDE68A]/70 text-[#FDE68A] inline-flex items-center gap-1 text-[11px] font-extrabold backdrop-blur-xs">
                        <Check className="w-3.5 h-3.5" />
                        <span>{variant === 'kids' ? 'Learned' : 'Studied'}</span>
                      </div>
                    )}

                    {/* Direct Pronunciation Speaker Button (Bottom Right, >=44px touch target) */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        void triggerLightHaptic();
                        onPlayAudio(card);
                      }}
                      aria-label={`Listen to pronunciation of ${card.transliteration}`}
                      className="absolute bottom-2.5 right-2.5 min-w-[44px] min-h-[44px] w-11 h-11 rounded-full bg-[#14532D]/90 hover:bg-[#14532D] border border-[#FDE68A]/75 text-[#FDE68A] flex items-center justify-center shadow-md backdrop-blur-xs active:scale-95 transition"
                    >
                      <Volume2 className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Side-by-Side Dashed Gold Reflection Boxes (Reference Collector Signature) */}
                  <div className="grid grid-cols-2 gap-2 text-left">
                    <div className="rounded-xl border border-dashed border-[#D4AF37]/85 dark:border-amber-400/35 bg-[#FFFDF8] dark:bg-[#081F15]/85 p-2.5 sm:p-3 space-y-1">
                      <p className="text-[11px] font-extrabold uppercase tracking-wide text-[#14532D] dark:text-amber-300 flex items-center gap-1">
                        <Lightbulb className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                        <span>Let’s Think!</span>
                      </p>
                      <p className="text-xs font-semibold text-[#1C2C24] dark:text-emerald-50/95 leading-snug">
                        {card.collector.letsThink}
                      </p>
                    </div>
                    <div className="rounded-xl border border-dashed border-[#D4AF37]/85 dark:border-amber-400/35 bg-[#FFFDF8] dark:bg-[#081F15]/85 p-2.5 sm:p-3 space-y-1">
                      <p className="text-[11px] font-extrabold uppercase tracking-wide text-[#14532D] dark:text-amber-300 flex items-center gap-1">
                        <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-400 shrink-0" />
                        <span>Example</span>
                      </p>
                      <p className="text-xs font-semibold text-[#1C2C24] dark:text-emerald-50/95 leading-snug">
                        {card.collector.example}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Ornamental Bottom Emerald Ribbon with Centered Crest */}
                <div className="relative pt-3">
                  <div
                    aria-hidden="true"
                    className="absolute top-0 left-1/2 -translate-x-1/2 w-7 h-7 rounded-full bg-[#14532D] border-2 border-[#D4AF37] text-[#FDE68A] flex items-center justify-center text-[11px] font-extrabold shadow-xs z-10"
                  >
                    ✦
                  </div>
                  <div className="bg-[#14532D] dark:bg-[#071E14] border-t border-dashed border-[#D4AF37]/75 px-3 py-2.5 text-center">
                    <p className="text-[11px] font-extrabold tracking-[0.06em] uppercase text-[#FDE68A]">
                      ✦ 1 Name a Day, a Heart for Allah Every Day! ✦
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ======================== BACK FACE (3D FLIP) ======================== */}
          <div
            onClick={handleToggleFlip}
            role="button"
            tabIndex={0}
            aria-label={`${card.transliteration} flashcard back with Quranic verse and Dua. Tap to flip back.`}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleToggleFlip();
              }
            }}
            className="absolute inset-0 w-full rounded-[28px] bg-white dark:bg-[#071D13] p-2 shadow-[0_14px_34px_rgba(12,45,28,0.14)] dark:shadow-[0_14px_34px_rgba(0,0,0,0.45)] cursor-pointer"
            style={{
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
            }}
          >
            <div className="h-full rounded-[22px] border-[3px] border-[#14532D] dark:border-[#D4AF37]/65 bg-[#FAF6EC] dark:bg-[#0C291C] p-1.5">
              <div className="h-full rounded-[17px] border border-[#D4AF37]/80 dark:border-amber-400/35 overflow-hidden flex flex-col justify-between">
                <div className="px-4 pt-4 pb-3 space-y-3 overflow-y-auto">
                  {/* Back Face Header */}
                  <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#D4AF37]/35">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="w-8 h-8 rounded-full bg-[#14532D] dark:bg-[#D4AF37] text-[#FDE68A] dark:text-[#0B261A] flex items-center justify-center text-xs font-extrabold tabular-nums shrink-0">
                        {paddedNumber}
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-extrabold text-[#14532D] dark:text-white truncate">
                          {card.transliteration} ·{' '}
                          <span className="font-arabic text-base">{card.arabic}</span>
                        </p>
                        <p className="text-[11px] font-bold text-[#B47B19] dark:text-amber-300 truncate">
                          {card.meaning}
                        </p>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1 text-[11px] font-extrabold text-[#14532D] dark:text-emerald-200 shrink-0">
                      <RotateCw className="w-3.5 h-3.5" />
                      <span>Front</span>
                    </span>
                  </div>

                  {/* Quranic Connection */}
                  <div className="rounded-2xl border border-[#D4AF37]/50 dark:border-amber-400/25 bg-[#FFFDF8] dark:bg-[#081F15]/90 p-3.5 space-y-1.5 text-left">
                    <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#14532D] dark:text-amber-300 flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>Quran & Hadith Link · {card.collector.quranRef}</span>
                    </p>
                    <p className="text-xs sm:text-sm font-medium text-[#1C2C24] dark:text-emerald-50 leading-relaxed">
                      {card.collector.quranSummary}
                    </p>
                  </div>

                  {/* Personal Dua Calling Upon Allah By This Name */}
                  <div className="rounded-2xl border border-emerald-900/15 dark:border-emerald-700/40 bg-emerald-50/75 dark:bg-emerald-950/55 p-3.5 space-y-2 text-left">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#14532D] dark:text-amber-300 flex items-center gap-1.5">
                        <Heart className="w-3.5 h-3.5 text-emerald-700 dark:text-amber-300" />
                        <span>Call Upon Allah</span>
                      </p>
                      <button
                        type="button"
                        onClick={handleCopyDua}
                        className="min-h-[32px] px-2.5 rounded-lg bg-white/80 dark:bg-white/10 border border-emerald-900/15 dark:border-white/15 text-[11px] font-bold text-[#14532D] dark:text-amber-200 inline-flex items-center gap-1 active:scale-95 transition"
                      >
                        <Copy className="w-3 h-3" />
                        <span>Copy Dua</span>
                      </button>
                    </div>
                    <p className="text-xs sm:text-sm font-bold italic text-[#123B24] dark:text-emerald-50 leading-relaxed">
                      “{card.collector.personalDua}”
                    </p>
                  </div>

                  {/* Kids Heart Mission OR Adult Deeper Tadabbur */}
                  <div className="rounded-2xl border border-dashed border-[#D4AF37]/75 dark:border-amber-400/35 bg-[#FFFDF8] dark:bg-[#081F15]/80 p-3.5 space-y-1 text-left">
                    <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#B47B19] dark:text-amber-300">
                      {variant === 'kids' ? 'Today’s Heart Mission' : 'Deeper Tadabbur Reflection'}
                    </p>
                    <p className="text-xs sm:text-sm font-medium text-[#1C2C24] dark:text-emerald-50/90 leading-relaxed">
                      {variant === 'kids' ? card.collector.kidsAction : card.reflection}
                    </p>
                  </div>

                  {/* Primary Mastery CTA on Card Back */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      void triggerSuccessHaptic();
                      onPlayAudio(card);
                      onMarkLearned(card);
                    }}
                    className="w-full min-h-[48px] rounded-2xl bg-[#14532D] hover:bg-emerald-800 text-[#FDE68A] font-extrabold text-sm flex items-center justify-center gap-2 shadow-md active:scale-[0.98] transition"
                  >
                    {variant === 'kids' ? (
                      <>
                        <Star className="w-4 h-4 fill-amber-300 text-amber-300" />
                        <span>
                          {isLearned
                            ? 'Learned! Listen Again'
                            : 'Listen & Earn +2 Stars'}
                        </span>
                      </>
                    ) : (
                      <>
                        <Check className="w-4 h-4" />
                        <span>
                          {isLearned
                            ? 'Studied · Listen Again'
                            : 'Listen & Mark Studied'}
                        </span>
                      </>
                    )}
                  </button>
                </div>

                {/* Matching Bottom Emerald Ribbon */}
                <div className="bg-[#14532D] dark:bg-[#071E14] border-t border-dashed border-[#D4AF37]/75 px-3 py-2 text-center">
                  <p className="text-[11px] font-extrabold tracking-[0.06em] uppercase text-[#FDE68A]">
                    ✦ {card.verification.reference} · Authentic Registry ✦
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tap to Flip & Save Card Utility Line */}
      <div className="flex items-center justify-between gap-2 px-1">
        <button
          type="button"
          onClick={handleToggleFlip}
          className="min-h-[40px] px-3 rounded-xl text-xs font-extrabold text-[#14532D] dark:text-amber-300 hover:bg-emerald-950/5 dark:hover:bg-white/5 inline-flex items-center gap-1.5 transition"
        >
          <RotateCw className="w-3.5 h-3.5" />
          <span>{isFlipped ? 'Flip to 3D Scene Front' : 'Tap Card to Flip · Verse & Dua'}</span>
        </button>

        <button
          type="button"
          onClick={() => void handleDownloadCardPng()}
          disabled={savingPng}
          className="min-h-[40px] px-3 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs font-bold text-[var(--text-primary)] hover:border-[#14532D]/40 inline-flex items-center gap-1.5 active:scale-95 transition disabled:opacity-60"
        >
          <Download className="w-3.5 h-3.5 text-[#14532D] dark:text-amber-300" />
          <span>{savingPng ? 'Saving…' : 'Save Card'}</span>
        </button>
      </div>

      {/* Thumb-Zone Navigation Controls Bar (>=44px touch targets) */}
      <div className="flex items-center justify-center gap-3 pt-0.5">
        <button
          type="button"
          onClick={() => {
            void triggerSelectionHaptic();
            onRandom();
          }}
          className="min-w-[44px] min-h-[44px] w-11 h-11 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] flex items-center justify-center active:scale-95 transition"
          title="Random Name"
          aria-label="Jump to random Name of Allah"
        >
          <Shuffle className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={() => {
            void triggerLightHaptic();
            onPrev();
          }}
          className="min-w-[48px] min-h-[48px] w-12 h-12 rounded-full bg-[#14532D] text-white flex items-center justify-center shadow-sm active:scale-95 transition"
          title="Previous Name"
          aria-label="Previous Name"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button
          type="button"
          onClick={() => {
            void triggerSuccessHaptic();
            onPlayAudio(card);
            onMarkLearned(card);
          }}
          className="min-h-[52px] px-5 rounded-full bg-gradient-to-b from-[#176136] to-[#14532D] text-[#FDE68A] border border-[#D4AF37]/60 flex items-center justify-center gap-2 text-xs font-extrabold shadow-md active:scale-95 transition"
          title="Listen & Mark Learned"
        >
          <Volume2 className="w-4 h-4" />
          <span>{variant === 'kids' && !isLearned ? 'Listen (+2 ★)' : 'Listen & Mark'}</span>
        </button>

        <button
          type="button"
          onClick={() => {
            void triggerLightHaptic();
            onNext();
          }}
          className="min-w-[48px] min-h-[48px] w-12 h-12 rounded-full bg-[#14532D] text-white flex items-center justify-center shadow-sm active:scale-95 transition"
          title="Next Name"
          aria-label="Next Name"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        <button
          type="button"
          onClick={handleToggleFlip}
          className="min-w-[44px] min-h-[44px] w-11 h-11 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[#14532D] dark:text-amber-300 flex items-center justify-center active:scale-95 transition"
          title="Flip Card"
          aria-label="Flip flashcard"
        >
          <RotateCw className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
