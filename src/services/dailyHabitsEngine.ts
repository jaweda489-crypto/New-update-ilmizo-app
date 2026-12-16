import { ALL_114_SURAHS } from '../data/quranData';
import { ISLAMIC_LESSONS, VERIFIED_DUAS } from '../data/islamicContent';
import { AdultRoute, LanguageCode } from '../types/ilmizo';
import { SpecialModuleId } from '../components/adult/SpecialModulesHub';

export type MultilingualText = Partial<Record<LanguageCode, string>> & { en: string };

// ============================================================================
// 1. LOCAL DATE HELPER
// ============================================================================

export function getTodayLocalKey(now: Date = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

// ============================================================================
// 2. GUIDED MORNING & EVENING ADHKAR DECK + DAILY PERSISTENCE
// ============================================================================

export type AdhkarPeriod = 'morning' | 'evening';

export interface GuidedAdhkarItem {
  id: string;
  period: AdhkarPeriod | 'both';
  title: string;
  arabic: string;
  transliteration: string;
  translations: MultilingualText;
  targetCount: number;
  virtue: string;
  source: string;
  audioSurah?: number;
  audioAyah?: number;
  audioGlobalAyah?: number;
  linkedDuaId?: string;
}

export const GUIDED_ADHKAR_ITEMS: GuidedAdhkarItem[] = [
  {
    id: 'adhkar_kursi',
    period: 'both',
    title: 'Ayat al-Kursi',
    arabic:
      'ٱللَّهُ لَآ إِلَـٰهَ إِلَّا هُوَ ٱلْحَىُّ ٱلْقَيُّومُ ۚ لَا تَأْخُذُهُۥ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُۥ مَا فِى ٱلسَّمَـٰوَٰتِ وَمَا فِى ٱلْأَرْضِ ۗ مَن ذَا ٱلَّذِى يَشْفَعُ عِندَهُۥٓ إِلَّا بِإِذْنِهِۦ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَىْءٍ مِّنْ عِلْمِهِۦٓ إِلَّا بِمَا شَآءَ ۚ وَسِعَ كُرْسِيُّهُ ٱلسَّمَـٰوَٰتِ وَٱلْأَرْضَ ۖ وَلَا يَـُٔودُهُۥ حِفْظُهُمَا ۚ وَهُوَ ٱلْعَلِىُّ ٱلْعَظِيمُ',
    transliteration:
      'Allahu la ilaha illa Huwal-Hayyul-Qayyum. La ta’khudhuhu sinatun wa la nawm...',
    translations: {
      en: 'Allah — there is no deity except Him, the Ever-Living, the Sustainer of all existence. Neither drowsiness overtakes Him nor sleep. To Him belongs whatever is in the heavens and whatever is on the earth.',
      hi: 'अल्लाह के सिवा कोई माबूद नहीं, वह हमेशा ज़िंदा और सबका थामने वाला है। न उसे ऊँघ आती है और न नींद।',
      hinglish:
        'Allah ke siwa koi mabood nahi, woh hamesha zinda aur sabko thaamne wala hai. Na use oongh aati hai na neend.',
      ur: 'اللہ کے سوا کوئی معبود نہیں، وہ ہمیشہ زندہ اور سب کو تھامنے والا ہے۔ نہ اسے اونگھ آتی ہے اور نہ نیند۔',
    },
    targetCount: 1,
    virtue: 'Whoever recites it in the morning is protected until evening, and in the evening until morning.',
    source: 'Al-Baqarah 2:255 · Al-Hakim (Sahih)',
    audioSurah: 2,
    audioAyah: 255,
    audioGlobalAyah: 262,
  },
  {
    id: 'adhkar_ikhlas',
    period: 'both',
    title: 'Surah Al-Ikhlas',
    arabic:
      'قُلْ هُوَ ٱللَّهُ أَحَدٌ ۝ ٱللَّهُ ٱلصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُن لَّهُۥ كُفُوًا أَحَدٌ',
    transliteration:
      'Qul Huwallahu Ahad. Allahus-Samad. Lam yalid wa lam yulad. Wa lam yakun lahu kufuwan ahad.',
    translations: {
      en: 'Say, “He is Allah, the One. Allah, the Eternal Refuge. He neither begets nor is born, nor is there to Him any equivalent.”',
      hi: 'कह दो: वह अल्लाह एक है। अल्लाह बेनियाज़ है। न उसने किसी को जना और न वह जना गया, और न कोई उसके बराबर है।',
      hinglish:
        'Kah do: Woh Allah ek hai. Allah beniyaaz hai. Na usne kisi ko jana na woh jana gaya, aur koi uske barabar nahi.',
      ur: 'کہہ دیجیے: وہ اللہ ایک ہے۔ اللہ بے نیاز ہے۔ نہ اس نے کسی کو جنا اور نہ وہ جنا گیا، اور کوئی اس کا ہمسر نہیں۔',
    },
    targetCount: 3,
    virtue: 'Reciting Al-Ikhlas, Al-Falaq, and An-Nas 3 times morning and evening suffices you against every harm.',
    source: 'Sunan Abi Dawud 5082 · Jami` at-Tirmidhi 3575',
    audioSurah: 112,
    audioAyah: 1,
    audioGlobalAyah: 6222,
  },
  {
    id: 'adhkar_falaq',
    period: 'both',
    title: 'Surah Al-Falaq',
    arabic:
      'قُلْ أَعُوذُ بِرَبِّ ٱلْفَلَقِ ۝ مِن شَرِّ مَا خَلَقَ ۝ وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ ۝ وَمِن شَرِّ ٱلنَّفَّـٰثَـٰتِ فِى ٱلْعُقَدِ ۝ وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ',
    transliteration:
      'Qul a’udhu bi Rabbil-falaq. Min sharri ma khalaq. Wa min sharri ghasiqin idha waqab. Wa min sharrin-naffathati fil-’uqad. Wa min sharri hasidin idha hasad.',
    translations: {
      en: 'Say, “I seek refuge in the Lord of daybreak, from the evil of that which He created, and from the evil of darkness when it settles, and from the evil of the blowers in knots, and from the evil of an envier when he envies.”',
      hi: 'कह दो: मैं सुबह के रब की पनाह माँगता हूँ, हर उस चीज़ के शर से जो उसने पैदा की, और हसद करने वाले के शर से जब वह हसद करे।',
      hinglish:
        'Kah do: Main subah ke Rabb ki panaah maangta hoon har us cheez ke sharr se jo Usne paida ki, aur hasad karne wale ke sharr se.',
      ur: 'کہہ دیجیے: میں صبح کے رب کی پناہ مانگتا ہوں، ہر اس چیز کے شر سے جو اس نے پیدا کی، اور حسد کرنے والے کے شر سے۔',
    },
    targetCount: 3,
    virtue: 'Part of the Mu’awwidhat shield for morning and evening protection.',
    source: 'Sunan Abi Dawud 5082 · Sahih',
    audioSurah: 113,
    audioAyah: 1,
    audioGlobalAyah: 6226,
  },
  {
    id: 'adhkar_nas',
    period: 'both',
    title: 'Surah An-Nas',
    arabic:
      'قُلْ أَعُوذُ بِرَبِّ ٱلنَّاسِ ۝ مَلِكِ ٱلنَّاسِ ۝ إِلَـٰهِ ٱلنَّاسِ ۝ مِن شَرِّ ٱلْوَسْوَاسِ ٱلْخَنَّاسِ ۝ ٱلَّذِى يُوَسْوِسُ فِى صُدُورِ ٱلنَّاسِ ۝ مِنَ ٱلْجِنَّةِ وَٱلنَّاسِ',
    transliteration:
      'Qul a’udhu bi Rabbin-nas. Malikin-nas. Ilahin-nas. Min sharril-waswasil-khannas. Alladhi yuwaswisu fi sudurin-nas. Minal-jinnati wan-nas.',
    translations: {
      en: 'Say, “I seek refuge in the Lord of mankind, the Sovereign of mankind, the God of mankind, from the evil of the retreating whisperer who whispers into the breasts of mankind — from among the jinn and mankind.”',
      hi: 'कह दो: मैं लोगों के रब, लोगों के बादशाह, लोगों के माबूद की पनाह माँगता हूँ वसवसा डालने वाले के शर से।',
      hinglish:
        'Kah do: Main logon ke Rabb, logon ke Badshah, logon ke Mabood ki panaah maangta hoon waswasa daalne wale ke sharr se.',
      ur: 'کہہ دیجیے: میں لوگوں کے رب، لوگوں کے بادشاہ، لوگوں کے معبود کی پناہ مانگتا ہوں وسوسہ ڈالنے والے کے شر سے۔',
    },
    targetCount: 3,
    virtue: 'Completes the three protective Surahs for serene heart and mind.',
    source: 'Sunan Abi Dawud 5082 · Sahih',
    audioSurah: 114,
    audioAyah: 1,
    audioGlobalAyah: 6231,
  },
  {
    id: 'adhkar_bismillah_shield',
    period: 'both',
    title: 'Protection in Allah’s Name',
    arabic:
      'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ',
    transliteration:
      'Bismillahil-ladhi la yadurru ma’asmihi shay’un fil-ardi wa la fis-sama’i wa Huwas-Sami’ul-Alim',
    translations: {
      en: 'In the Name of Allah, with Whose Name nothing on earth or in the heavens can cause harm, and He is the All-Hearing, the All-Knowing.',
      hi: 'अल्लाह के नाम के साथ जिसके नाम की बरकत से ज़मीन और आसमान की कोई चीज़ नुक़सान नहीं पहुँचा सकती।',
      hinglish:
        'Allah ke naam ke saath jiske naam ki barkat se zameen aur aasman ki koi cheez nuksaan nahi pahuncha sakti.',
      ur: 'اللہ کے نام کے ساتھ جس کے نام کی برکت سے زمین اور آسمان میں کوئی چیز نقصان نہیں پہنچا سکتی۔',
    },
    targetCount: 3,
    virtue: 'No sudden affliction will strike whoever says this 3 times in the morning and evening.',
    source: 'Sunan Abi Dawud 5088 · Jami` at-Tirmidhi 3388',
    linkedDuaId: 'dua_morning_protection',
  },
  {
    id: 'adhkar_morning_ridha',
    period: 'morning',
    title: 'Contentment with Allah',
    arabic:
      'رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ نَبِيًّا',
    transliteration:
      'Raditu billahi Rabban, wa bil-Islami dinan, wa bi Muhammadin sallallahu ‘alayhi wa sallama Nabiyya',
    translations: {
      en: 'I am pleased with Allah as my Lord, with Islam as my religion, and with Muhammad ﷺ as my Prophet.',
      hi: 'मैं अल्लाह के रब होने, इस्लाम के दीन होने और मुहम्मद ﷺ के नबी होने पर राज़ी हूँ।',
      hinglish:
        'Main Allah ke Rabb hone, Islam ke deen hone aur Muhammad ﷺ ke Nabi hone par raazi hoon.',
      ur: 'میں اللہ کے رب ہونے، اسلام کے دین ہونے اور محمد ﷺ کے نبی ہونے پر راضی ہوں۔',
    },
    targetCount: 3,
    virtue: 'Allah has promised to please on the Day of Resurrection whoever says this 3 times morning and evening.',
    source: 'Sunan Abi Dawud 5072 · Ahmad (Hasan)',
    linkedDuaId: 'dua_morning_gratitude',
  },
  {
    id: 'adhkar_evening_sayyid',
    period: 'evening',
    title: 'Sayyid al-Istighfar (Master Supplication)',
    arabic:
      'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَٰهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَىٰ عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ',
    transliteration:
      'Allahumma Anta Rabbi la ilaha illa Anta, khalaqtani wa ana ‘abduka, wa ana ‘ala ‘ahdika wa wa’dika mastata’tu, a’udhu bika min sharri ma sana’tu, abu’u laka bini’matika ‘alayya wa abu’u bidhanbi faghfir li fa’innahu la yaghfirudh-dhunuba illa Anta.',
    translations: {
      en: 'O Allah, You are my Lord, none has the right to be worshipped except You. You created me and I am Your servant... I acknowledge Your favor upon me and I acknowledge my sin, so forgive me, for none forgives sins except You.',
      hi: 'ऐ अल्लाह! तू मेरा रब है, तेरे सिवा कोई माबूद नहीं। तूने मुझे पैदा किया और मैं तेरा बंदा हूँ... मुझे बख़्श दे क्योंकि तेरे सिवा गुनाह कोई नहीं बख़्श सकता।',
      hinglish:
        'Ai Allah! Tu mera Rabb hai, Tere siwa koi mabood nahi. Mujhe bakhsh de kyunki Tere siwa gunaah koi nahi bakhsh sakta.',
      ur: 'اے اللہ! تو میرا رب ہے، تیرے سوا کوئی معبود نہیں۔ مجھے بخش دے کیونکہ تیرے سوا گناہ کوئی نہیں بخش سکتا۔',
    },
    targetCount: 1,
    virtue: 'Whoever recites it with conviction in the evening and morning receives immense mercy and forgiveness.',
    source: 'Sahih al-Bukhari 6306',
    linkedDuaId: 'dua_morning_protection',
  },
];

export function getAdhkarDeck(period: AdhkarPeriod): GuidedAdhkarItem[] {
  return GUIDED_ADHKAR_ITEMS.filter(
    (item) => item.period === 'both' || item.period === period
  );
}

const ADHKAR_STORAGE_KEY = 'ilmizo_guided_adhkar_progress_v1';

export interface DailyAdhkarProgress {
  dateKey: string;
  morning: Record<string, number>;
  evening: Record<string, number>;
}

export function loadDailyAdhkarProgress(now: Date = new Date()): DailyAdhkarProgress {
  const todayKey = getTodayLocalKey(now);
  const empty: DailyAdhkarProgress = { dateKey: todayKey, morning: {}, evening: {} };
  if (typeof localStorage === 'undefined') return empty;
  try {
    const raw = localStorage.getItem(ADHKAR_STORAGE_KEY);
    if (!raw) return empty;
    const parsed = JSON.parse(raw) as Partial<DailyAdhkarProgress>;
    if (parsed.dateKey !== todayKey) return empty;
    return {
      dateKey: todayKey,
      morning: parsed.morning && typeof parsed.morning === 'object' ? parsed.morning : {},
      evening: parsed.evening && typeof parsed.evening === 'object' ? parsed.evening : {},
    };
  } catch {
    return empty;
  }
}

export function saveDailyAdhkarProgress(progress: DailyAdhkarProgress): void {
  if (typeof localStorage === 'undefined') return;
  try {
    localStorage.setItem(ADHKAR_STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // ignore storage quota errors
  }
}

export function getAdhkarCompletionStats(
  period: AdhkarPeriod,
  progress: DailyAdhkarProgress
): { completedCount: number; totalCount: number; isComplete: boolean } {
  const deck = getAdhkarDeck(period);
  const bucket = progress[period] || {};
  const completedCount = deck.filter((item) => (bucket[item.id] || 0) >= item.targetCount).length;
  return {
    completedCount,
    totalCount: deck.length,
    isComplete: deck.length > 0 && completedCount === deck.length,
  };
}

// ============================================================================
// 3. SMART TIME-OF-DAY BARAKAH RESOLVER (HOME SCREEN)
// ============================================================================

export type SmartMomentId =
  | 'friday_kahf'
  | 'morning_adhkar'
  | 'midday_dhikr'
  | 'evening_adhkar'
  | 'night_mulk';

export interface SmartTimeMoment {
  id: SmartMomentId;
  kicker: string;
  title: string;
  subtitle: string;
  progressLabel?: string;
  primaryLabel: string;
  secondaryLabel: string;
  primaryAction:
    | { type: 'guided_adhkar'; period: AdhkarPeriod }
    | { type: 'play_surah'; surahNumber: number }
    | { type: 'open_surah'; surahNumber: number; ayahNumber: number }
    | { type: 'route'; route: AdultRoute };
  secondaryAction:
    | { type: 'special_module'; moduleId: SpecialModuleId }
    | { type: 'open_surah'; surahNumber: number; ayahNumber: number }
    | { type: 'route'; route: AdultRoute }
    | { type: 'duas_category'; categoryId: string };
}

export function resolveSmartTimeContext(
  now: Date,
  adhkarProgress: DailyAdhkarProgress,
  lastRead: { surahNumber: number; surahName: string; ayahNumber: number }
): SmartTimeMoment {
  const day = now.getDay(); // 5 === Friday
  const mins = now.getHours() * 60 + now.getMinutes();

  if (day === 5 && mins >= 5 * 60 && mins < 19 * 60) {
    return {
      id: 'friday_kahf',
      kicker: 'Jumu’ah Barakah',
      title: 'Surah Al-Kahf & Friday Sunnahs',
      subtitle: 'Illuminates a light between this Friday and the next — play or read in one tap.',
      primaryLabel: 'Play Al-Kahf',
      secondaryLabel: 'Friday Hub',
      primaryAction: { type: 'play_surah', surahNumber: 18 },
      secondaryAction: { type: 'special_module', moduleId: 'friday_hub' },
    };
  }

  if (mins >= 4 * 60 + 30 && mins < 11 * 60 + 30) {
    const stats = getAdhkarCompletionStats('morning', adhkarProgress);
    return {
      id: 'morning_adhkar',
      kicker: 'Morning Sunnah',
      title: 'Morning Adhkar Shield',
      subtitle: stats.isComplete
        ? 'Alhamdulillah — all morning Adhkar completed for today.'
        : 'Start your day with Ayat al-Kursi, the 3 Quls, and prophetic protection.',
      progressLabel: `${stats.completedCount}/${stats.totalCount} done`,
      primaryLabel: stats.isComplete ? 'Review Adhkar' : 'Start Adhkar',
      secondaryLabel: 'Surah Yasin',
      primaryAction: { type: 'guided_adhkar', period: 'morning' },
      secondaryAction: { type: 'open_surah', surahNumber: 36, ayahNumber: 1 },
    };
  }

  if (mins >= 11 * 60 + 30 && mins < 17 * 60) {
    return {
      id: 'midday_dhikr',
      kicker: 'Midday Pause',
      title: 'Two-Minute Dhikr & Quran',
      subtitle: `Reset your heart between Dhuhr & Asr — continue ${lastRead.surahName} ${lastRead.surahNumber}:${lastRead.ayahNumber} or recite 33x Tasbih.`,
      primaryLabel: 'Open Tasbih',
      secondaryLabel: 'Resume Quran',
      primaryAction: { type: 'route', route: 'tasbih' },
      secondaryAction: {
        type: 'open_surah',
        surahNumber: lastRead.surahNumber || 1,
        ayahNumber: lastRead.ayahNumber || 1,
      },
    };
  }

  if (mins >= 17 * 60 && mins < 20 * 60 + 30) {
    const stats = getAdhkarCompletionStats('evening', adhkarProgress);
    return {
      id: 'evening_adhkar',
      kicker: 'Evening Sunnah',
      title: 'Evening Adhkar & Gratitude',
      subtitle: stats.isComplete
        ? 'Alhamdulillah — evening Adhkar completed with peace.'
        : 'Close the afternoon with Sayyid al-Istighfar and protective evening Adhkar.',
      progressLabel: `${stats.completedCount}/${stats.totalCount} done`,
      primaryLabel: stats.isComplete ? 'Review Adhkar' : 'Start Adhkar',
      secondaryLabel: 'Tasbih',
      primaryAction: { type: 'guided_adhkar', period: 'evening' },
      secondaryAction: { type: 'route', route: 'tasbih' },
    };
  }

  return {
    id: 'night_mulk',
    kicker: 'Before Sleep Sunnah',
    title: 'Surah Al-Mulk (Surah 67)',
    subtitle: 'The nightly protector — 30 Ayahs before sleep brings serenity and blessing.',
    primaryLabel: 'Read Al-Mulk',
    secondaryLabel: 'Sleep Duas',
    primaryAction: { type: 'open_surah', surahNumber: 67, ayahNumber: 1 },
    secondaryAction: { type: 'duas_category', categoryId: 'sleep' },
  };
}

// ============================================================================
// 4. GLOBAL QUICK SEARCH ENGINE (114 SURAHS, SURAH:AYAH, DUAS, LESSONS, TOOLS)
// ============================================================================

export type GlobalSearchResultKind = 'ayah_jump' | 'surah' | 'dua' | 'tool' | 'lesson';

export interface GlobalSearchResultItem {
  id: string;
  kind: GlobalSearchResultKind;
  title: string;
  subtitle: string;
  arabic?: string;
  action:
    | { type: 'open_surah'; surahNumber: number; ayahNumber: number }
    | { type: 'open_dua'; duaId: string; queryTitle: string }
    | { type: 'guided_adhkar'; period: AdhkarPeriod }
    | { type: 'route'; route: AdultRoute }
    | { type: 'special_module'; moduleId: SpecialModuleId };
}

interface SearchableTool {
  id: string;
  title: string;
  subtitle: string;
  keywords: string[];
  action: GlobalSearchResultItem['action'];
}

const SEARCHABLE_TOOLS: SearchableTool[] = [
  {
    id: 'tool_morning_adhkar',
    title: 'Guided Morning Adhkar',
    subtitle: 'Daily Sunnah · 6 verified supplications with tap counter',
    keywords: ['morning', 'adhkar', 'azkar', 'subah', 'fajr', 'protection', 'dua'],
    action: { type: 'guided_adhkar', period: 'morning' },
  },
  {
    id: 'tool_evening_adhkar',
    title: 'Guided Evening Adhkar',
    subtitle: 'Daily Sunnah · Evening protection & Sayyid al-Istighfar',
    keywords: ['evening', 'adhkar', 'azkar', 'shaam', 'maghrib', 'asr', 'istighfar'],
    action: { type: 'guided_adhkar', period: 'evening' },
  },
  {
    id: 'tool_friday_hub',
    title: 'Friday (Jummah) Hub',
    subtitle: 'One-tap Surah Al-Kahf, First/Last 10 Ayahs & Salawat',
    keywords: ['friday', 'jummah', 'jumuah', 'kahf', 'salawat', 'durood'],
    action: { type: 'special_module', moduleId: 'friday_hub' },
  },
  {
    id: 'tool_tasbih',
    title: 'Tasbih & Dhikr Counter',
    subtitle: 'Tasbihat Fatima 33-33-34, Istighfar & Salawat presets',
    keywords: ['tasbih', 'tasbeeh', 'dhikr', 'zikr', 'subhanallah', 'alhamdulillah', 'counter'],
    action: { type: 'route', route: 'tasbih' },
  },
  {
    id: 'tool_qibla',
    title: 'Qibla Compass',
    subtitle: 'Live Kaaba direction & distance finder',
    keywords: ['qibla', 'compass', 'kaaba', 'direction', 'makkah'],
    action: { type: 'route', route: 'qibla' },
  },
  {
    id: 'tool_salah',
    title: 'Salah Times & Tracker',
    subtitle: 'Daily 5 prayers, Azan reminders & Wudu guide',
    keywords: ['salah', 'namaz', 'prayer', 'fajr', 'dhuhr', 'asr', 'maghrib', 'isha', 'wudu'],
    action: { type: 'route', route: 'salah' },
  },
  {
    id: 'tool_hifz',
    title: 'Hifz Mastery Studio',
    subtitle: 'Memorization tracker, active recall blur & revision queue',
    keywords: ['hifz', 'memorize', 'memorization', 'revision', 'surah'],
    action: { type: 'route', route: 'hifz' },
  },
  {
    id: 'tool_car_drive',
    title: 'Car Drive Quran Mode',
    subtitle: 'Hands-free oversized Surah player & sleep timer',
    keywords: ['car', 'drive', 'audio', 'listen', 'commute', 'sleep timer'],
    action: { type: 'special_module', moduleId: 'car_drive' },
  },
  {
    id: 'tool_calendar',
    title: 'Islamic Hijri Calendar',
    subtitle: 'Hijri dates, Ramadan & fasting sunnahs',
    keywords: ['calendar', 'hijri', 'ramadan', 'eid', 'fasting', 'date'],
    action: { type: 'route', route: 'calendar' },
  },
  {
    id: 'tool_books',
    title: 'Islamic Books Library',
    subtitle: 'Curated Islamic books & authentic study reads',
    keywords: ['books', 'library', 'read', 'hadith', 'seerah'],
    action: { type: 'route', route: 'books' },
  },
  {
    id: 'tool_reminder_cards',
    title: 'Islamic Reminder Cards',
    subtitle: 'Create shareable Ayah & Dua wallpaper cards',
    keywords: ['cards', 'reminder', 'share', 'quote', 'wallpaper'],
    action: { type: 'special_module', moduleId: 'reminder_cards' },
  },
  {
    id: 'tool_settings',
    title: 'App Settings & Offline Manager',
    subtitle: 'Language, reciter, script style & offline downloads',
    keywords: ['settings', 'offline', 'language', 'theme', 'dark', 'reciter', 'font'],
    action: { type: 'route', route: 'more' },
  },
];

export const GLOBAL_QUICK_CHIPS: GlobalSearchResultItem[] = [
  {
    id: 'chip_kursi',
    kind: 'ayah_jump',
    title: 'Ayat al-Kursi (2:255)',
    subtitle: 'Surah Al-Baqarah · Ayah 255',
    action: { type: 'open_surah', surahNumber: 2, ayahNumber: 255 },
  },
  {
    id: 'chip_kahf',
    kind: 'surah',
    title: 'Surah Al-Kahf',
    subtitle: 'Surah 18 · 110 Ayahs',
    action: { type: 'open_surah', surahNumber: 18, ayahNumber: 1 },
  },
  {
    id: 'chip_mulk',
    kind: 'surah',
    title: 'Surah Al-Mulk',
    subtitle: 'Surah 67 · Before Sleep',
    action: { type: 'open_surah', surahNumber: 67, ayahNumber: 1 },
  },
  {
    id: 'chip_morning',
    kind: 'tool',
    title: 'Morning Adhkar',
    subtitle: 'Guided tap-to-count session',
    action: { type: 'guided_adhkar', period: 'morning' },
  },
  {
    id: 'chip_tasbih',
    kind: 'tool',
    title: 'Tasbih Counter',
    subtitle: '33-33-34 & presets',
    action: { type: 'route', route: 'tasbih' },
  },
  {
    id: 'chip_qibla',
    kind: 'tool',
    title: 'Qibla Compass',
    subtitle: 'Kaaba direction',
    action: { type: 'route', route: 'qibla' },
  },
];

export function runGlobalQuickSearch(
  rawQuery: string,
  language: LanguageCode = 'en'
): {
  ayahJump: GlobalSearchResultItem[];
  surahs: GlobalSearchResultItem[];
  duas: GlobalSearchResultItem[];
  tools: GlobalSearchResultItem[];
  lessons: GlobalSearchResultItem[];
} {
  const q = rawQuery.trim();
  const qLower = q.toLowerCase();
  if (!qLower) {
    return { ayahJump: [], surahs: [], duas: [], tools: [], lessons: [] };
  }

  const ayahJump: GlobalSearchResultItem[] = [];
  const refMatch = q.match(/^(\d{1,3})\s*[:.\-\s]\s*(\d{1,3})$/);
  if (refMatch) {
    const sNum = Number(refMatch[1]);
    const aNum = Number(refMatch[2]);
    const meta = ALL_114_SURAHS.find((s) => s.number === sNum);
    if (meta && aNum >= 1 && aNum <= meta.ayahCount) {
      ayahJump.push({
        id: `jump_${sNum}_${aNum}`,
        kind: 'ayah_jump',
        title: `Jump to ${meta.nameTranslit} ${sNum}:${aNum}`,
        subtitle: `${meta.nameEnglish} · Ayah ${aNum} of ${meta.ayahCount}`,
        arabic: meta.nameArabic,
        action: { type: 'open_surah', surahNumber: sNum, ayahNumber: aNum },
      });
    }
  } else if (qLower.includes('kursi') || qLower.includes('2:255')) {
    ayahJump.push({
      id: 'jump_2_255',
      kind: 'ayah_jump',
      title: 'Ayat al-Kursi · Al-Baqarah 2:255',
      subtitle: 'The Greatest Verse in the Quran',
      arabic: 'آيَةُ الكُرْسِيّ',
      action: { type: 'open_surah', surahNumber: 2, ayahNumber: 255 },
    });
  }

  const surahs: GlobalSearchResultItem[] = ALL_114_SURAHS.filter((s) => {
    const numMatch = String(s.number) === qLower || String(s.number).startsWith(qLower);
    return (
      numMatch ||
      s.nameTranslit.toLowerCase().includes(qLower) ||
      s.nameEnglish.toLowerCase().includes(qLower) ||
      s.nameArabic.includes(q)
    );
  })
    .slice(0, 6)
    .map((s) => ({
      id: `surah_${s.number}`,
      kind: 'surah',
      title: `${s.number}. ${s.nameTranslit}`,
      subtitle: `${s.nameEnglish} · ${s.ayahCount} Ayahs · ${s.revelationType}`,
      arabic: s.nameArabic,
      action: { type: 'open_surah', surahNumber: s.number, ayahNumber: 1 },
    }));

  const duas: GlobalSearchResultItem[] = VERIFIED_DUAS.filter((d) => {
    const localTrans = d.translations[language] || d.translations.en;
    return (
      d.title.toLowerCase().includes(qLower) ||
      d.transliteration.toLowerCase().includes(qLower) ||
      d.translations.en.toLowerCase().includes(qLower) ||
      localTrans.toLowerCase().includes(qLower) ||
      d.category.toLowerCase().includes(qLower)
    );
  })
    .slice(0, 5)
    .map((d) => ({
      id: `dua_${d.id}`,
      kind: 'dua',
      title: d.title,
      subtitle: (d.translations[language] || d.translations.en).slice(0, 88),
      arabic: d.arabic.slice(0, 42),
      action: { type: 'open_dua', duaId: d.id, queryTitle: d.title },
    }));

  const tools: GlobalSearchResultItem[] = SEARCHABLE_TOOLS.filter(
    (tool) =>
      tool.title.toLowerCase().includes(qLower) ||
      tool.subtitle.toLowerCase().includes(qLower) ||
      tool.keywords.some((k) => k.includes(qLower) || qLower.includes(k))
  )
    .slice(0, 5)
    .map((tool) => ({
      id: tool.id,
      kind: 'tool',
      title: tool.title,
      subtitle: tool.subtitle,
      action: tool.action,
    }));

  const lessons: GlobalSearchResultItem[] = ISLAMIC_LESSONS.filter(
    (l) =>
      l.title.toLowerCase().includes(qLower) ||
      l.subtitle.toLowerCase().includes(qLower) ||
      l.category.toLowerCase().includes(qLower)
  )
    .slice(0, 4)
    .map((l) => ({
      id: `lesson_${l.id}`,
      kind: 'lesson',
      title: l.title,
      subtitle: `${l.category} · ${l.durationMin} min read`,
      action: { type: 'route', route: 'lessons' },
    }));

  return { ayahJump, surahs, duas, tools, lessons };
}

const RECENT_SEARCHES_KEY = 'ilmizo_global_recent_searches_v1';

export function loadRecentSearches(): GlobalSearchResultItem[] {
  if (typeof localStorage === 'undefined') return [];
  try {
    const raw = localStorage.getItem(RECENT_SEARCHES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.slice(0, 6) : [];
  } catch {
    return [];
  }
}

export function saveRecentSearch(item: GlobalSearchResultItem): GlobalSearchResultItem[] {
  const existing = loadRecentSearches().filter((x) => x.id !== item.id);
  const next = [item, ...existing].slice(0, 6);
  if (typeof localStorage !== 'undefined') {
    try {
      localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  }
  return next;
}

export function clearRecentSearches(): void {
  if (typeof localStorage === 'undefined') return;
  try {
    localStorage.removeItem(RECENT_SEARCHES_KEY);
  } catch {
    // ignore
  }
}

// ============================================================================
// 5. DAILY QURAN READING GOAL PERSISTENCE
// ============================================================================

export type DailyQuranGoalOption = 10 | 20 | 50;
const DAILY_QURAN_GOAL_KEY = 'ilmizo_daily_quran_goal_v1';

export function loadDailyQuranGoal(): DailyQuranGoalOption {
  if (typeof localStorage === 'undefined') return 10;
  try {
    const raw = Number(localStorage.getItem(DAILY_QURAN_GOAL_KEY));
    if (raw === 10 || raw === 20 || raw === 50) return raw;
    return 10;
  } catch {
    return 10;
  }
}

export function saveDailyQuranGoal(goal: DailyQuranGoalOption): void {
  if (typeof localStorage === 'undefined') return;
  try {
    localStorage.setItem(DAILY_QURAN_GOAL_KEY, String(goal));
  } catch {
    // ignore
  }
}
