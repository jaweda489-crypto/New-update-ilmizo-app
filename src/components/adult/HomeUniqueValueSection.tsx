import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Heart,
  RotateCcw,
  Share2,
  Sparkles,
  Volume2,
} from 'lucide-react';
import {
  HEART_RESCUE_MOODS,
  HeartRescueMood,
  loadSalahKhushuMasteredIds,
  SALAH_KHUSHU_SECTIONS,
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
import { BottomSheet } from '../sheets/BottomSheet';
import { SalahKhushuExplorerCard } from './SalahKhushuExplorerCard';
import { LanguageCode } from '../../types/ilmizo';

export interface HomeUniqueValueSectionProps {
  language: LanguageCode;
  reciterName?: string;
  onOpenSurahAyah?: (surahNumber: number, ayahNumber: number) => void;
  onToast?: (msg: string) => void;
}

interface CompactHomeCopy {
  moodTitle: string;
  moodMeta: string;
  moodSheetSub: string;
  amalLabel: string;
  playQari: string;
  readSurah: string;
  statusCard: string;
  listenDua: string;
  calmingDhikr: string;
  resetBtn: string;
  khushuLabel: string;
  dayPrefix: string;
  startBtn: string;
  reviewBtn: string;
  khushuSheetTitle: string;
  khushuSheetSub: string;
}

const MOOD_LOCALIZED_LABELS: Record<
  HeartRescueMood['id'],
  { en: string; hi: string; ur: string; hinglish: string; ar: string }
> = {
  anxious: {
    en: 'Anxious',
    hi: 'तनाव',
    ur: 'پریشان',
    hinglish: 'Tension',
    ar: 'قلق',
  },
  rizq: {
    en: 'Rizq & Work',
    hi: 'रिज़्क़',
    ur: 'رزق',
    hinglish: 'Rizq Fikr',
    ar: 'الرزق',
  },
  sad: {
    en: 'Heavy Heart',
    hi: 'उदास दिल',
    ur: 'اداس دل',
    hinglish: 'Udaas',
    ar: 'حزن',
  },
  angry: {
    en: 'Anger',
    hi: 'ग़ुस्सा',
    ur: 'غصہ',
    hinglish: 'Gussa',
    ar: 'غضب',
  },
  guidance: {
    en: 'Guidance',
    hi: 'सही रास्ता',
    ur: 'ہدایت',
    hinglish: 'Faisla',
    ar: 'هداية',
  },
  grateful: {
    en: 'Grateful',
    hi: 'शुक्र',
    ur: 'شکر',
    hinglish: 'Shukr',
    ar: 'شكر',
  },
};

const MOOD_PRACTICAL_AMAL: Record<
  HeartRescueMood['id'],
  { en: string; hi: string; ur: string; hinglish: string }
> = {
  anxious: {
    en: '2-Min Amal: Make cool Wudu, place your right hand on your chest, recite the Ayah slowly, and hand your worry to Allah.',
    hi: '2-मिनट अमल: ताज़ा वुज़ू करें, दायाँ हाथ सीने पर रखें, आयत धीरे पढ़ें और अपनी फ़िक्र अल्लाह को सौंप दें।',
    ur: '2 منٹ کا عمل: تازہ وضو کریں، دایاں ہاتھ سینے پر رکھیں، آیت آہستہ پڑھیں اور اپنی فکر اللہ کے سپرد کریں۔',
    hinglish: '2-Min Amal: Taaza Wudu karein, right hand seene par rakh kar Ayah aaram se padhein aur fikr Allah ko saunp dein.',
  },
  rizq: {
    en: '2-Min Amal: Give even a small coin in charity today and recite Astaghfirullah 33 times with complete trust.',
    hi: '2-मिनट अमल: आज थोड़ा सा भी सदक़ा निकालें और पूरे भरोसे से 33 बार अस्तग़फ़िरुल्लाह पढ़ें।',
    ur: '2 منٹ کا عمل: آج تھوڑا سا صدقہ نکالیں اور پورے توکل کے ساتھ 33 مرتبہ استغفراللہ پڑھیں۔',
    hinglish: '2-Min Amal: Aaj chhota sa bhi Sadaqah nikaalein aur poore bharose se 33 baar Astaghfirullah padhein.',
  },
  sad: {
    en: '2-Min Amal: Pray 2 quiet Rak’ahs of Salah and make a long Sujud — tell Allah everything inside your heart.',
    hi: '2-मिनट अमल: 2 रकअत नफ़्ल सुकून से पढ़ें और लंबे सजदे में अल्लाह से अपने दिल का हर दर्द कह दें।',
    ur: '2 منٹ کا عمل: 2 رکعت نفل سکون سے پڑھیں اور لمبے سجدے میں اپنے دل کا سارا حال اللہ سے کہہ دیں۔',
    hinglish: '2-Min Amal: 2 rakaat Nafl sukoon se padhein aur lambe Sajde mein apni saari baat Allah se keh dein.',
  },
  angry: {
    en: '2-Min Amal: Pause 10 seconds before replying, sit down, drink water, and recite A’udhu billah calmly.',
    hi: '2-मिनट अमल: जवाब देने से पहले 10 सेकंड रुकें, बैठ जाएँ, पानी पिएँ और अऊज़ु बिल्लाह कहें।',
    ur: '2 منٹ کا عمل: جواب دینے سے پہلے 10 سیکنڈ رکیں، بیٹھ جائیں، پانی پئیں اور اعوذ باللہ پڑھیں۔',
    hinglish: '2-Min Amal: Reply karne se pehle 10 second ruk jayein, baith jayein, paani piyein aur A’udhu billah kahein.',
  },
  guidance: {
    en: '2-Min Amal: Write down your choices, pray 2 Rak’ahs of Istikhara tonight, and seek wise counsel.',
    hi: '2-मिनट अमल: अपने विकल्प लिखें, आज रात 2 रकअत इस्तिख़ारा पढ़ें और किसी समझदार से मशवरा करें।',
    ur: '2 منٹ کا عمل: اپنے راستے لکھیں، آج رات 2 رکعت استخارہ پڑھیں اور کسی نیک سمجھدار شخص سے مشورہ کریں۔',
    hinglish: '2-Min Amal: Apne options likhein, aaj raat 2 rakaat Istikhara padhein aur kisi nek samajhdar se mashwara lein.',
  },
  grateful: {
    en: '2-Min Amal: Name 3 blessings from today and send a warm Salam or Dua message to your parents or family.',
    hi: '2-मिनट अमल: आज की 3 नेमतें याद करें और माँ-बाप या परिवार को प्यार भरा सलाम और दुआ भेजें।',
    ur: '2 منٹ کا عمل: آج کی 3 نعمتیں یاد کریں اور والدین یا گھر والوں کو محبت بھرا سلام اور دعا بھیجیں۔',
    hinglish: '2-Min Amal: Aaj ki 3 nematein yaad karein aur Ammi-Abbu ya family ko pyaar bhara Salam aur Dua bhejein.',
  },
};

function getCompactCopy(language: LanguageCode): CompactHomeCopy {
  if (language === 'ur') {
    return {
      moodTitle: 'اس وقت دل کیسا ہے؟',
      moodMeta: '60 سیکنڈ سکون',
      moodSheetSub: 'فوری قرآن آیت، مسنون دعا اور 2 منٹ کا عملی قدم',
      amalLabel: 'آج کا 2 منٹ کا عمل',
      playQari: 'تلاوت سنیں',
      readSurah: 'سورت پڑھیں',
      statusCard: 'اسٹیٹس کارڈ',
      listenDua: 'دعا سنیں',
      calmingDhikr: 'پُرسکون ذکر',
      resetBtn: 'دوبارہ',
      khushuLabel: '7 روزہ نماز خشوع',
      dayPrefix: 'دن',
      startBtn: '2 منٹ',
      reviewBtn: 'دہرائیں',
      khushuSheetTitle: 'نماز خشوع · لفظ بہ لفظ مطلب',
      khushuSheetSub: 'کسی بھی عربی لفظ پر ٹیپ کریں — آہستہ انسانی آواز اور مطلب سنیں',
    };
  }
  if (language === 'hi') {
    return {
      moodTitle: 'अभी दिल कैसा महसूस कर रहा है?',
      moodMeta: '60-सेकंड सुकून',
      moodSheetSub: '1 क़ुरआन आयत, 1 मसनून दुआ और 2-मिनट का अमली क़दम',
      amalLabel: 'आज का 2-मिनट अमल',
      playQari: 'क़ारी सुनें',
      readSurah: 'सूरह पढ़ें',
      statusCard: 'स्टेटस कार्ड',
      listenDua: 'दुआ सुनें',
      calmingDhikr: 'सुकून ज़िक्र',
      resetBtn: 'रीसेट',
      khushuLabel: '7-दिन नमाज़ ख़ुशू',
      dayPrefix: 'दिन',
      startBtn: '2 मिनट',
      reviewBtn: 'दोहराएँ',
      khushuSheetTitle: 'नमाज़ ख़ुशू · लफ़्ज़-ब-लफ़्ज़ मतलब',
      khushuSheetSub: 'किसी भी अरबी लफ़्ज़ पर टैप करें — धीमी असली आवाज़ और मतलब सुनें',
    };
  }
  if (language === 'hinglish') {
    return {
      moodTitle: 'Abhi Kaisa Feel Ho Raha Hai?',
      moodMeta: '60-sec sukoon',
      moodSheetSub: '1 Quran Ayah, 1 Masnoon Dua aur aaj ka 2-min amal',
      amalLabel: 'Aaj Ka 2-Min Amal',
      playQari: 'Qari Sunein',
      readSurah: 'Padhein',
      statusCard: 'Status Card',
      listenDua: 'Dua Sunein',
      calmingDhikr: 'Sukoon Dhikr',
      resetBtn: 'Reset',
      khushuLabel: '7-Day Salah Khushu',
      dayPrefix: 'Day',
      startBtn: '2-Min',
      reviewBtn: 'Review',
      khushuSheetTitle: 'Namaz Khushu · Lafz-ba-Lafz Matlab',
      khushuSheetSub: 'Kisi bhi Arabic lafz par tap karein — slow human audio ke saath',
    };
  }
  if (language === 'ar') {
    return {
      moodTitle: 'كيف يشعر قلبك الآن؟',
      moodMeta: 'سكينة في ٦٠ ثانية',
      moodSheetSub: 'آية مطمئنة ودعاء نبوي وخطوة عملية',
      amalLabel: 'خطوة عملية اليوم',
      playQari: 'استمع للقارئ',
      readSurah: 'اقرأ السورة',
      statusCard: 'مشاركة',
      listenDua: 'استمع للدعاء',
      calmingDhikr: 'ذكر للطمأنينة',
      resetBtn: 'إعادة',
      khushuLabel: 'رحلة خشوع الصلاة (٧ أيام)',
      dayPrefix: 'يوم',
      startBtn: 'دقيقتان',
      reviewBtn: 'مراجعة',
      khushuSheetTitle: 'خشوع الصلاة · كلمة بكلمة',
      khushuSheetSub: 'اضغط على أي كلمة عربية للاستماع ومعرفة معناها',
    };
  }
  return {
    moodTitle: 'How Is Your Heart Right Now?',
    moodMeta: '60-sec calm',
    moodSheetSub: '1 Quran Ayah, 1 Prophetic Dua & today’s 2-min practical Amal',
    amalLabel: 'Today’s 2-Min Practical Amal',
    playQari: 'Play Qari',
    readSurah: 'Read',
    statusCard: 'Status Card',
    listenDua: 'Listen Dua',
    calmingDhikr: 'Calming Dhikr',
    resetBtn: 'Reset',
    khushuLabel: '7-Day Salah Khushu',
    dayPrefix: 'Day',
    startBtn: '2-Min',
    reviewBtn: 'Review',
    khushuSheetTitle: 'Salah Khushu · Word-by-Word Meaning',
    khushuSheetSub: 'Tap any Arabic word to reveal its meaning and hear slow human recitation',
  };
}

export const HomeUniqueValueSection: React.FC<HomeUniqueValueSectionProps> = ({
  language,
  reciterName = 'Mishary Rashid Alafasy',
  onOpenSurahAyah,
  onToast,
}) => {
  const copy = useMemo(() => getCompactCopy(language), [language]);
  const [activeMoodId, setActiveMoodId] = useState<HeartRescueMood['id'] | null>(null);
  const [dhikrCount, setDhikrCount] = useState<number>(0);
  const [sharePayload, setSharePayload] = useState<IslamicStatusCardPayload | null>(null);

  const [masteredIds, setMasteredIds] = useState<string[]>(() => loadSalahKhushuMasteredIds());
  const [khushuSheetSectionId, setKhushuSheetSectionId] = useState<string | null>(null);
  const [khushuSheetOpen, setKhushuSheetOpen] = useState<boolean>(false);

  const activeMood = activeMoodId
    ? HEART_RESCUE_MOODS.find((m) => m.id === activeMoodId) || null
    : null;

  const resolveMoodLabel = (mood: HeartRescueMood): string => {
    const map = MOOD_LOCALIZED_LABELS[mood.id];
    if (language === 'ur') return map.ur;
    if (language === 'hi') return map.hi;
    if (language === 'hinglish') return map.hinglish;
    if (language === 'ar') return map.ar;
    return map.en;
  };

  const resolveMoodAmal = (mood: HeartRescueMood): string => {
    const map = MOOD_PRACTICAL_AMAL[mood.id];
    if (language === 'ur') return map.ur;
    if (language === 'hi') return map.hi;
    if (language === 'hinglish') return map.hinglish;
    return map.en;
  };

  const resolveLangObj = (obj: { en: string; hi: string; ur: string }): string =>
    language === 'ur' ? obj.ur : language === 'hi' ? obj.hi : obj.en;

  const handleOpenMoodSheet = (mood: HeartRescueMood) => {
    void triggerSelectionHaptic();
    setActiveMoodId(mood.id);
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

  const nextKhushuIndex = useMemo(() => {
    const idx = SALAH_KHUSHU_SECTIONS.findIndex((s) => !masteredIds.includes(s.id));
    return idx >= 0 ? idx : 0;
  }, [masteredIds]);

  const nextKhushuSection = SALAH_KHUSHU_SECTIONS[nextKhushuIndex] || SALAH_KHUSHU_SECTIONS[0];
  const sampleWord = nextKhushuSection.words[0];
  const allSixMastered = masteredIds.length >= SALAH_KHUSHU_SECTIONS.length;

  const ringRadius = 20;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const dhikrTarget = activeMood?.dhikr.targetCount || 11;
  const ringOffset = ringCircumference * (1 - Math.min(dhikrTarget, dhikrCount) / dhikrTarget);
  const isDhikrComplete = activeMood ? dhikrCount >= activeMood.dhikr.targetCount : false;

  const openKhushuForSection = (sectionId: string | null) => {
    void triggerSelectionHaptic();
    setKhushuSheetSectionId(sectionId);
    setKhushuSheetOpen(true);
  };

  return (
    <>
      {/* SINGLE COMPACT UNIFIED CARD: HEART FIRST AID + 7-DAY SALAH KHUSHU (~155px total!) */}
      <section
        aria-label="Spiritual First Aid and 7-Day Salah Khushu"
        className="rounded-[24px] bg-gradient-to-br from-[#FFFFFF] via-[#FFFDF7] to-[#FAF1DC] dark:from-[#0E281D] dark:via-[#0C2219] dark:to-[#112F22] border-[1.5px] border-[#DFB958]/70 dark:border-amber-400/35 px-3.5 py-3 shadow-[0_6px_18px_rgba(20,55,35,0.07)] dark:shadow-none space-y-2.5"
      >
        {/* Strip 1: Single-Row Mood Selector */}
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-[13px] font-extrabold text-[#0F291E] dark:text-white inline-flex items-center gap-1.5 leading-tight">
              <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500/20 shrink-0" aria-hidden="true" />
              <span>{copy.moodTitle}</span>
            </h2>
            <span className="text-[11px] font-bold text-[#14532D]/80 dark:text-[#FDE68A]/85 whitespace-nowrap shrink-0">
              {copy.moodMeta}
            </span>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
            {HEART_RESCUE_MOODS.map((mood) => (
              <button
                key={mood.id}
                type="button"
                onClick={() => handleOpenMoodSheet(mood)}
                className="min-h-[42px] px-3 rounded-full bg-white/95 dark:bg-[#102B20] border border-[#E5DAC2] dark:border-amber-400/25 hover:border-[#14532D] text-xs font-extrabold text-[#112A1E] dark:text-emerald-50 whitespace-nowrap shrink-0 active:scale-95 transition shadow-2xs"
              >
                {resolveMoodLabel(mood)}
              </button>
            ))}
          </div>
        </div>

        {/* Hairline Divider */}
        <div aria-hidden="true" className="h-px bg-[#E8DEC8]/80 dark:bg-amber-400/15" />

        {/* Strip 2: Compact 1-Row 7-Day Salah Khushu Launcher */}
        <div className="flex items-center justify-between gap-2.5">
          <button
            type="button"
            onClick={() => openKhushuForSection(nextKhushuSection.id)}
            className="min-w-0 flex-1 text-left flex items-center gap-2.5 active:opacity-80 transition"
          >
            <div className="w-9 h-9 rounded-xl bg-[#0F4B2E] border border-[#DFB958]/60 text-[#FDE68A] flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-extrabold text-[#14532D] dark:text-[#FDE68A] truncate tabular-nums">
                {copy.khushuLabel} · {masteredIds.length}/{SALAH_KHUSHU_SECTIONS.length}
              </p>
              <p className="text-xs font-extrabold text-[#0F291E] dark:text-white truncate">
                {copy.dayPrefix} {nextKhushuIndex + 1}: {nextKhushuSection.shortLabel}
                {sampleWord ? (
                  <span className="font-semibold text-[var(--text-secondary)]">
                    {' '}
                    · “{resolveLangObj(sampleWord)}”
                  </span>
                ) : null}
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => openKhushuForSection(nextKhushuSection.id)}
            className="min-h-[42px] px-3.5 rounded-full bg-gradient-to-b from-[#176A39] to-[#0D3F23] text-[#FEF3C7] text-xs font-extrabold inline-flex items-center gap-1 shadow-xs active:scale-95 transition whitespace-nowrap shrink-0"
          >
            <span>{allSixMastered ? copy.reviewBtn : copy.startBtn}</span>
            <ArrowRight className="w-3.5 h-3.5 shrink-0" />
          </button>
        </div>
      </section>

      {/* 60-Second Spiritual First Aid BottomSheet (Zero Home Scroll Bloat!) */}
      <BottomSheet
        open={Boolean(activeMood)}
        onClose={() => setActiveMoodId(null)}
        title={activeMood ? resolveMoodLabel(activeMood) : copy.moodTitle}
        subtitle={copy.moodSheetSub}
      >
        {activeMood && (
          <div className="space-y-3">
            {/* Quick switch mood strip inside sheet */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
              {HEART_RESCUE_MOODS.map((m) => {
                const picked = m.id === activeMood.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => handleOpenMoodSheet(m)}
                    className={`min-h-[38px] px-3 rounded-full text-xs font-extrabold whitespace-nowrap border shrink-0 transition ${
                      picked
                        ? 'bg-[#14532D] text-[#FDE68A] border-[#DFB958]'
                        : 'bg-[var(--bg-elevated)] text-[var(--text-primary)] border-[var(--border-subtle)]'
                    }`}
                  >
                    {resolveMoodLabel(m)}
                  </button>
                );
              })}
            </div>

            <div className="rounded-[22px] bg-gradient-to-b from-[#0E3F24] via-[#14532D] to-[#0B2E1B] text-white border border-[#DFB958]/55 p-3.5 space-y-3 shadow-md">
              {/* 1. Quranic Ayah */}
              <div className="rounded-2xl bg-white/8 border border-white/12 p-3 space-y-2">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="text-[11px] font-extrabold text-[#FDE68A] inline-flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 shrink-0" />
                    <span>{activeMood.ayah.refLabel}</span>
                  </span>
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <button
                      type="button"
                      onClick={() => handlePlayComfortAyah(activeMood)}
                      className="min-h-[38px] px-3 rounded-full bg-gradient-to-b from-[#FCE18A] to-[#EAB308] text-[#112A1E] text-[11px] font-extrabold inline-flex items-center gap-1 active:scale-95 transition"
                    >
                      <Volume2 className="w-3.5 h-3.5 shrink-0" />
                      <span>{copy.playQari}</span>
                    </button>
                    {onOpenSurahAyah && (
                      <button
                        type="button"
                        onClick={() => {
                          setActiveMoodId(null);
                          onOpenSurahAyah(activeMood.ayah.surahNumber, activeMood.ayah.ayahNumber);
                        }}
                        className="min-h-[38px] px-3 rounded-full bg-white/12 text-white text-[11px] font-extrabold inline-flex items-center gap-1 active:scale-95 transition"
                      >
                        <BookOpen className="w-3.5 h-3.5 shrink-0" />
                        <span>{copy.readSurah}</span>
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
                          body: resolveLangObj(activeMood.ayah),
                          source: `${activeMood.ayah.refLabel} · ${activeMood.dua.source}`,
                          fileNameSlug: `heart-rescue-${activeMood.id}`,
                        });
                      }}
                      className="min-h-[38px] px-3 rounded-full bg-white/15 border border-[#FDE68A]/45 text-[#FDE68A] text-[11px] font-extrabold inline-flex items-center gap-1 active:scale-95 transition"
                    >
                      <Share2 className="w-3.5 h-3.5 shrink-0" />
                      <span>{copy.statusCard}</span>
                    </button>
                  </div>
                </div>
                <p dir="rtl" className="font-arabic text-2xl font-bold text-white leading-[1.9] text-right">
                  {activeMood.ayah.arabic}
                </p>
                <p className="text-xs font-semibold text-emerald-100/90 italic">
                  {activeMood.ayah.translit}
                </p>
                <p className="text-xs font-medium text-white/95 leading-relaxed">
                  {resolveLangObj(activeMood.ayah)}
                </p>
              </div>

              {/* 2. Authentic Prophetic Dua */}
              <div className="rounded-2xl bg-white/8 border border-white/12 p-3 space-y-2">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="text-[11px] font-extrabold text-[#FDE68A]">
                    {activeMood.dua.title}
                  </span>
                  <button
                    type="button"
                    onClick={() => handlePlayMoodDua(activeMood)}
                    className="min-h-[38px] px-3 rounded-full bg-white/14 hover:bg-white/20 text-[#FDE68A] text-[11px] font-extrabold inline-flex items-center gap-1 active:scale-95 transition"
                  >
                    <Volume2 className="w-3.5 h-3.5 shrink-0" />
                    <span>{copy.listenDua}</span>
                  </button>
                </div>
                <p dir="rtl" className="font-arabic text-xl font-bold text-white leading-[1.85] text-right">
                  {activeMood.dua.arabic}
                </p>
                <p className="text-xs font-semibold text-emerald-100/90 italic">
                  {activeMood.dua.translit}
                </p>
                <p className="text-xs text-white/95 leading-relaxed">
                  {resolveLangObj(activeMood.dua)}
                </p>
                <p className="text-[11px] text-emerald-200/80 font-bold">{activeMood.dua.source}</p>
              </div>

              {/* 3. Today's 2-Min Practical Amal */}
              <div className="rounded-2xl bg-amber-400/12 border border-[#DFB958]/45 p-3 space-y-1">
                <p className="text-[11px] font-extrabold text-[#FDE68A]">{copy.amalLabel}</p>
                <p className="text-xs font-semibold text-white/95 leading-relaxed">
                  {resolveMoodAmal(activeMood)}
                </p>
              </div>

              {/* 4. Calming Dhikr Counter */}
              <div className="rounded-2xl bg-black/25 border border-[#DFB958]/40 p-3 flex items-center justify-between gap-3">
                <div className="min-w-0 flex-1 space-y-0.5">
                  <p className="text-[11px] font-extrabold text-[#FDE68A]">
                    {copy.calmingDhikr} · {activeMood.dhikr.breathCue}
                  </p>
                  <p dir="rtl" className="font-arabic text-xl font-bold text-white leading-snug text-right">
                    {activeMood.dhikr.arabic}
                  </p>
                  <p className="text-xs font-bold text-emerald-100">{activeMood.dhikr.translit}</p>
                </div>

                <div className="flex flex-col items-center gap-1 shrink-0">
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
                      {isDhikrComplete ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-300" />
                      ) : (
                        `${dhikrCount}/${dhikrTarget}`
                      )}
                    </span>
                  </button>
                  {dhikrCount > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        void triggerLightHaptic();
                        setDhikrCount(0);
                      }}
                      className="text-[11px] font-bold text-emerald-200/85 inline-flex items-center gap-1 min-h-[28px] px-1.5"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>{copy.resetBtn}</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </BottomSheet>

      {/* Interactive Word-by-Word Salah Khushu BottomSheet */}
      <BottomSheet
        open={khushuSheetOpen}
        onClose={() => setKhushuSheetOpen(false)}
        title={copy.khushuSheetTitle}
        subtitle={copy.khushuSheetSub}
      >
        <SalahKhushuExplorerCard
          key={khushuSheetSectionId || 'all'}
          language={language}
          reciterName={reciterName}
          initialSectionId={khushuSheetSectionId}
          onMasteryChange={(nextIds) => setMasteredIds(nextIds)}
          onToast={onToast}
        />
      </BottomSheet>

      <StatusCardShareModal
        payload={sharePayload}
        onClose={() => setSharePayload(null)}
        onToast={onToast}
      />
    </>
  );
};
