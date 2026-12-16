/**
 * Adult Flagship Problem-Solvers Engine (Local-First, Privacy-Safe)
 *
 * Solves 4 real-life daily struggles for Muslim adults:
 *  1. Salah Khushu: Word-by-Word Namaz Meaning (English / Hindi / Urdu)
 *  2. Heart Rescue: Mood-to-Quran, Authentic Dua & Calming Dhikr Counter
 *  3. Busy-Day Micro-Wird: 3-Min / 5-Min / 10-Min No-Guilt Daily Quran Sessions
 *  4. Namaz Top-10 Surahs Mastery + Auto Spaced Revision Queue (1d -> 3d -> 7d)
 */

export interface SalahKhushuWord {
  arabic: string;
  translit: string;
  en: string;
  hi: string;
  ur: string;
  /** Optional official Quran.com Word-by-Word Qari MP3 path (e.g. wbw/001_002_001.mp3) */
  wbwWordPath?: string;
}

export interface SalahKhushuSection {
  id: string;
  shortLabel: string;
  title: string;
  whereUsed: string;
  khushuTip: string;
  source: string;
  arabicFull: string;
  words: SalahKhushuWord[];
}

export const SALAH_KHUSHU_SECTIONS: SalahKhushuSection[] = [
  {
    id: 'fatiha',
    shortLabel: 'Al-Fatiha',
    title: 'Surah Al-Fatiha (The Opening)',
    whereUsed: 'Recited in every Rak’ah while standing',
    khushuTip: 'Pause briefly after each Ayah — Allah responds directly to every verse of Al-Fatiha (Sahih Muslim 395).',
    source: 'Quran 1:1-7 · Sahih Muslim 395',
    arabicFull: 'ٱلْحَمْدُ لِلَّهِ رَبِّ ٱلْعَـٰلَمِينَ ۝ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ ۝ مَـٰلِكِ يَوْمِ ٱلدِّينِ ۝ إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ ۝ ٱهْدِنَا ٱلصِّرَٰطَ ٱلْمُسْتَقِيمَ',
    words: [
      { arabic: 'ٱلْحَمْدُ', translit: 'Al-hamdu', en: 'All praise & gratitude', hi: 'तमाम तारीफ़ और शुक्र', ur: 'تمام تعریفیں اور شکر', wbwWordPath: 'wbw/001_002_001.mp3' },
      { arabic: 'لِلَّهِ', translit: 'Lillahi', en: 'belongs to Allah alone', hi: 'अल्लाह ही के लिए है', ur: 'اللہ ہی کے لیے ہے', wbwWordPath: 'wbw/001_002_002.mp3' },
      { arabic: 'رَبِّ', translit: 'Rabbi', en: 'Lord & Sustainer', hi: 'पालने वाले (रब)', ur: 'پروردگار (رب)', wbwWordPath: 'wbw/001_002_003.mp3' },
      { arabic: 'ٱلْعَـٰلَمِينَ', translit: 'Al-‘Alamin', en: 'of all worlds', hi: 'सारे जहानों के', ur: 'تمام جہانوں کے', wbwWordPath: 'wbw/001_002_004.mp3' },
      { arabic: 'ٱلرَّحْمَـٰنِ', translit: 'Ar-Rahman', en: 'The Most Merciful (to all)', hi: 'बेहद मेहरबान', ur: 'بے حد مہربان', wbwWordPath: 'wbw/001_003_001.mp3' },
      { arabic: 'ٱلرَّحِيمِ', translit: 'Ar-Rahim', en: 'The Especially Merciful', hi: 'नहायत रहम वाले', ur: 'نہایت رحم فرمانے والے', wbwWordPath: 'wbw/001_003_002.mp3' },
      { arabic: 'مَـٰلِكِ', translit: 'Maliki', en: 'Master / Sovereign', hi: 'मालिक', ur: 'مالک', wbwWordPath: 'wbw/001_004_001.mp3' },
      { arabic: 'يَوْمِ', translit: 'Yawmi', en: 'of the Day', hi: 'उस दिन के', ur: 'اس دن کے', wbwWordPath: 'wbw/001_004_002.mp3' },
      { arabic: 'ٱلدِّينِ', translit: 'Ad-Din', en: 'of Recompense', hi: 'बदले (जज़ा) के', ur: 'جزا کے', wbwWordPath: 'wbw/001_004_003.mp3' },
      { arabic: 'إِيَّاكَ', translit: 'Iyyaka', en: 'You alone', hi: 'हम सिर्फ़ तेरी ही', ur: 'ہم صرف تیری ہی', wbwWordPath: 'wbw/001_005_001.mp3' },
      { arabic: 'نَعْبُدُ', translit: 'Na’budu', en: 'we worship', hi: 'इबादत करते हैं', ur: 'عبادت کرتے ہیں', wbwWordPath: 'wbw/001_005_002.mp3' },
      { arabic: 'وَإِيَّاكَ', translit: 'Wa iyyaka', en: 'and You alone', hi: 'और तुझ ही से', ur: 'اور تجھ ہی سے', wbwWordPath: 'wbw/001_005_003.mp3' },
      { arabic: 'نَسْتَعِينُ', translit: 'Nasta’in', en: 'we ask for help', hi: 'मदद माँगते हैं', ur: 'مدد مانگتے ہیں', wbwWordPath: 'wbw/001_005_004.mp3' },
      { arabic: 'ٱهْدِنَا', translit: 'Ihdina', en: 'Guide us', hi: 'हमें हिदायत दे', ur: 'ہمیں ہدایت دے', wbwWordPath: 'wbw/001_006_001.mp3' },
      { arabic: 'ٱلصِّرَٰطَ', translit: 'As-Sirata', en: 'to the path', hi: 'उस रास्ते की', ur: 'اس راستے کی', wbwWordPath: 'wbw/001_006_002.mp3' },
      { arabic: 'ٱلْمُسْتَقِيمَ', translit: 'Al-Mustaqim', en: 'that is straight', hi: 'जो सीधा है', ur: 'جو سیدھا ہے', wbwWordPath: 'wbw/001_006_003.mp3' },
    ],
  },
  {
    id: 'sana',
    shortLabel: 'Sana',
    title: 'Opening Supplication (Thana)',
    whereUsed: 'Quietly after Takbiratul Ihram in 1st Rak’ah',
    khushuTip: 'Feel yourself stepping out of work & worries into the royal court of Allah.',
    source: 'Sunan Abi Dawud 775 · Jami` at-Tirmidhi 243',
    arabicFull: 'سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ وَتَبَارَكَ اسْمُكَ وَتَعَالَىٰ جَدُّكَ وَلَا إِلَٰهَ غَيْرُكَ',
    words: [
      { arabic: 'سُبْحَانَكَ', translit: 'Subhanaka', en: 'Glory & perfection be to You', hi: 'तू पाक है', ur: 'تو پاک ہے', wbwWordPath: 'wbw/002_032_002.mp3' },
      { arabic: 'اللَّهُمَّ', translit: 'Allahumma', en: 'O Allah', hi: 'ऐ अल्लाह', ur: 'اے اللہ', wbwWordPath: 'wbw/003_026_002.mp3' },
      { arabic: 'وَبِحَمْدِكَ', translit: 'Wa bi-hamdika', en: 'and with Your praise', hi: 'और तेरी तारीफ़ के साथ', ur: 'اور تیری حمد کے ساتھ' },
      { arabic: 'وَتَبَارَكَ', translit: 'Wa tabaraka', en: 'and blessed is', hi: 'और बरकत वाला है', ur: 'اور برکت والا ہے' },
      { arabic: 'اسْمُكَ', translit: 'Ismuka', en: 'Your Name', hi: 'तेरा नाम', ur: 'تیرا نام' },
      { arabic: 'وَتَعَالَىٰ', translit: 'Wa ta’ala', en: 'and exalted is', hi: 'और बहुत बुलंद है', ur: 'اور بہت بلند ہے' },
      { arabic: 'جَدُّكَ', translit: 'Jadduka', en: 'Your Majesty', hi: 'तेरी शान', ur: 'تیری شان' },
      { arabic: 'وَلَا إِلَٰهَ', translit: 'Wa la ilaha', en: 'and there is no deity worthy of worship', hi: 'और कोई माबूद नहीं', ur: 'اور کوئی معبود نہیں' },
      { arabic: 'غَيْرُكَ', translit: 'Ghayruka', en: 'besides You', hi: 'तेरे सिवा', ur: 'تیرے سوا' },
    ],
  },
  {
    id: 'ruku',
    shortLabel: 'Ruku',
    title: 'Ruku & Rising (Qawmah)',
    whereUsed: 'While bowing and standing upright again',
    khushuTip: 'As your back bows, let go of ego — remind your heart that only Allah is Al-Adhim (The Supreme).',
    source: 'Sahih Muslim 772 · Sahih al-Bukhari 796',
    arabicFull: 'سُبْحَانَ رَبِّيَ الْعَظِيمِ ۝ سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ ۝ رَبَّنَا وَلَكَ الْحَمْدُ',
    words: [
      { arabic: 'سُبْحَانَ', translit: 'Subhana', en: 'Glory & perfection be to', hi: 'पाक है', ur: 'پاک ہے', wbwWordPath: 'wbw/017_001_001.mp3' },
      { arabic: 'رَبِّيَ', translit: 'Rabbiya', en: 'my Lord', hi: 'मेरा रब', ur: 'میرا رب' },
      { arabic: 'الْعَظِيمِ', translit: 'Al-‘Adhim', en: 'The Most Great', hi: 'सबसे अज़ीम (महान)', ur: 'سب سے عظیم', wbwWordPath: 'wbw/056_074_004.mp3' },
      { arabic: 'سَمِعَ اللَّهُ', translit: 'Sami’Allahu', en: 'Allah hears & accepts', hi: 'अल्लाह ने सुन लिया', ur: 'اللہ نے سن لیا' },
      { arabic: 'لِمَنْ حَمِدَهُ', translit: 'Liman hamidah', en: 'whoever praises Him', hi: 'उसको जिसने उसकी तारीफ़ की', ur: 'اس کو جس نے اس کی تعریف کی' },
      { arabic: 'رَبَّنَا', translit: 'Rabbana', en: 'Our Lord', hi: 'ऐ हमारे रब', ur: 'اے ہمارے رب', wbwWordPath: 'wbw/002_201_005.mp3' },
      { arabic: 'وَلَكَ الْحَمْدُ', translit: 'Wa lakal-hamd', en: 'to You belongs all praise', hi: 'तेरे ही लिए तमाम तारीफ़ है', ur: 'تیرے ہی لیے تمام تعریف ہے' },
    ],
  },
  {
    id: 'sujud',
    shortLabel: 'Sujud',
    title: 'Sujud & Sitting Between (Jalsa)',
    whereUsed: 'Prostration on the ground & sitting calmly between',
    khushuTip: 'You are closest to Allah right here — whisper your deepest personal worry in Sujud (Sahih Muslim 482).',
    source: 'Sahih Muslim 482 · Sunan Abi Dawud 850',
    arabicFull: 'سُبْحَانَ رَبِّيَ الْأَعْلَىٰ ۝ رَبِّ اغْفِرْ لِي وَارْحَمْنِي وَاهْدِنِي وَارْزُقْنِي',
    words: [
      { arabic: 'سُبْحَانَ', translit: 'Subhana', en: 'Glory & perfection be to', hi: 'पाक है', ur: 'پاک ہے', wbwWordPath: 'wbw/017_001_001.mp3' },
      { arabic: 'رَبِّيَ', translit: 'Rabbiya', en: 'my Lord', hi: 'मेरा रब', ur: 'میرا رب' },
      { arabic: 'الْأَعْلَىٰ', translit: 'Al-A’la', en: 'The Most High', hi: 'सबसे बुलंद (आला)', ur: 'سب سے بلند', wbwWordPath: 'wbw/087_001_004.mp3' },
      { arabic: 'رَبِّ اغْفِرْ لِي', translit: 'Rabbigh-fir li', en: 'My Lord, forgive me', hi: 'ऐ मेरे रब मुझे माफ़ कर दे', ur: 'اے میرے رب مجھے معاف فرما' },
      { arabic: 'وَارْحَمْنِي', translit: 'War-hamni', en: 'have mercy on me', hi: 'मुझ पर रहम फ़रमा', ur: 'مجھ پر رحم فرما' },
      { arabic: 'وَاهْدِنِي', translit: 'Wah-dini', en: 'guide me', hi: 'मुझे हिदायत दे', ur: 'مجھے ہدایت دے' },
      { arabic: 'وَارْزُقْنِي', translit: 'War-zuqni', en: 'and provide for me', hi: 'और मुझे रिज़्क़ दे', ur: 'اور مجھے رزق عطا فرما' },
    ],
  },
  {
    id: 'tashahhud',
    shortLabel: 'Tashahhud',
    title: 'At-Tahiyyat (Tashahhud)',
    whereUsed: 'Sitting in the 2nd & final Rak’ah',
    khushuTip: 'Remember that every Muslim’s salam in Tashahhud reaches every righteous servant of Allah across the earth.',
    source: 'Sahih al-Bukhari 831 · Sahih Muslim 402',
    arabicFull: 'التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ السَّلَامُ عَلَيْنَا وَعَلَىٰ عِبَادِ اللَّهِ الصَّالِحِينَ',
    words: [
      { arabic: 'التَّحِيَّاتُ', translit: 'At-Tahiyyatu', en: 'All verbal greetings & honors', hi: 'तमाम ज़बानी इबादतें', ur: 'تمام قولی عبادتیں' },
      { arabic: 'لِلَّهِ', translit: 'Lillahi', en: 'belong to Allah', hi: 'अल्लाह के लिए हैं', ur: 'اللہ کے لیے ہیں', wbwWordPath: 'wbw/001_002_002.mp3' },
      { arabic: 'وَالصَّلَوَاتُ', translit: 'Was-salawatu', en: 'and all physical prayers', hi: 'और तमाम बदनी इबादतें', ur: 'اور تمام بدنی عبادتیں' },
      { arabic: 'وَالطَّيِّبَاتُ', translit: 'Wat-tayyibat', en: 'and all pure/charitable deeds', hi: 'और तमाम माली पाकीज़ा नेकियाँ', ur: 'اور تمام مالی پاکیزہ عبادتیں' },
      { arabic: 'السَّلَامُ عَلَيْكَ', translit: 'As-salamu ‘alayka', en: 'Peace be upon you', hi: 'आप पर सलाम हो', ur: 'آپ پر سلام ہو' },
      { arabic: 'أَيُّهَا النَّبِيُّ', translit: 'Ayyuhan-Nabiyyu', en: 'O Prophet ﷺ', hi: 'ऐ नबी ﷺ', ur: 'اے نبی ﷺ' },
      { arabic: 'وَرَحْمَةُ اللَّهِ', translit: 'Wa rahmatullahi', en: 'and the mercy of Allah', hi: 'और अल्लाह की रहमत', ur: 'اور اللہ کی رحمت' },
      { arabic: 'وَبَرَكَاتُهُ', translit: 'Wa barakatuh', en: 'and His blessings', hi: 'और उसकी बरकतें', ur: 'اور اس کی برکتیں' },
      { arabic: 'عِبَادِ اللَّهِ الصَّالِحِينَ', translit: '‘Ibadillahis-salihin', en: 'the righteous servants of Allah', hi: 'अल्लाह के नेक बंदों पर', ur: 'اللہ کے نیک بندوں پر' },
    ],
  },
  {
    id: 'durood',
    shortLabel: 'Durood',
    title: 'Salawat (Durood Ibrahim)',
    whereUsed: 'Final sitting before Salam',
    khushuTip: 'Send Salawat with real love for Prophet Muhammad ﷺ — Allah sends ten blessings back to you for each one.',
    source: 'Sahih al-Bukhari 3370 · Sahih Muslim 406',
    arabicFull: 'اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَىٰ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ',
    words: [
      { arabic: 'اللَّهُمَّ', translit: 'Allahumma', en: 'O Allah', hi: 'ऐ अल्लाह', ur: 'اے اللہ', wbwWordPath: 'wbw/003_026_002.mp3' },
      { arabic: 'صَلِّ عَلَىٰ', translit: 'Salli ‘ala', en: 'send peace & honor upon', hi: 'रहमत नाज़िल फ़रमा', ur: 'رحمت نازل فرما' },
      { arabic: 'مُحَمَّدٍ', translit: 'Muhammadin', en: 'Muhammad ﷺ', hi: 'मुहम्मद ﷺ पर', ur: 'محمد ﷺ پر', wbwWordPath: 'wbw/048_029_001.mp3' },
      { arabic: 'وَعَلَىٰ آلِ', translit: 'Wa ‘ala aali', en: 'and upon the family of', hi: 'और उनकी आल पर', ur: 'اور ان کی آل پر' },
      { arabic: 'كَمَا صَلَّيْتَ', translit: 'Kama sallayta', en: 'just as You honored', hi: 'जैसे तूने रहमत भेजी', ur: 'جیسے تو نے رحمت بھیجی' },
      { arabic: 'إِبْرَاهِيمَ', translit: 'Ibrahima', en: 'Prophet Ibrahim (AS)', hi: 'इब्राहीम (अ.स.) पर', ur: 'ابراہیم (ع) پر', wbwWordPath: 'wbw/002_124_003.mp3' },
      { arabic: 'إِنَّكَ', translit: 'Innaka', en: 'Indeed You are', hi: 'बेशक तू ही है', ur: 'بے شک تو ہی ہے', wbwWordPath: 'wbw/003_008_013.mp3' },
      { arabic: 'حَمِيدٌ', translit: 'Hamidun', en: 'Most Praiseworthy', hi: 'तारीफ़ के लायक़', ur: 'تعریف کے لائق', wbwWordPath: 'wbw/011_073_012.mp3' },
      { arabic: 'مَجِيدٌ', translit: 'Majid', en: 'Most Glorious', hi: 'बड़ी बुज़ुर्गी वाला', ur: 'بڑی بزرگی والا', wbwWordPath: 'wbw/011_073_013.mp3' },
    ],
  },
];

// ---------------------------------------------------------------------------
// #2 Heart Rescue — "How Is Your Heart Today?"
// ---------------------------------------------------------------------------
export interface HeartRescueMood {
  id: 'anxious' | 'rizq' | 'sad' | 'angry' | 'guidance' | 'grateful';
  label: string;
  shortPrompt: string;
  accentBg: string;
  ayah: {
    surahNumber: number;
    ayahNumber: number;
    refLabel: string;
    arabic: string;
    translit: string;
    en: string;
    hi: string;
    ur: string;
  };
  dua: {
    title: string;
    arabic: string;
    translit: string;
    en: string;
    hi: string;
    ur: string;
    source: string;
  };
  dhikr: {
    arabic: string;
    translit: string;
    meaning: string;
    targetCount: number;
    breathCue: string;
  };
}

export const HEART_RESCUE_MOODS: HeartRescueMood[] = [
  {
    id: 'anxious',
    label: 'Anxious / Stressed',
    shortPrompt: 'Racing thoughts & heavy chest',
    accentBg: 'from-[#0E3F24] to-[#14532D]',
    ayah: {
      surahNumber: 13,
      ayahNumber: 28,
      refLabel: 'Surah Ar-Ra’d 13:28',
      arabic: 'أَلَا بِذِكْرِ ٱللَّهِ تَطْمَئِنُّ ٱلْقُلُوبُ',
      translit: 'Ala bi-dhikrillahi tatma’innul-qulub',
      en: 'Unquestionably, by the remembrance of Allah do hearts find true tranquility.',
      hi: 'सुन लो! अल्लाह की याद ही से दिलों को असली सुकून मिलता है।',
      ur: 'خبردار! اللہ کے ذکر ہی سے دلوں کو حقیقی اطمینان ملتا ہے۔',
    },
    dua: {
      title: 'Prophetic Dua for Relief from Anxiety',
      arabic: 'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ',
      translit: 'Allahumma inni a’udhu bika minal-hammi wal-hazan',
      en: 'O Allah, I seek refuge in You from worry and grief.',
      hi: 'ऐ अल्लाह! मैं फ़िक्र और ग़म से तेरी पनाह माँगता हूँ।',
      ur: 'اے اللہ! میں فکر اور غم سے تیری پناہ مانگتا ہوں۔',
      source: 'Sahih al-Bukhari 6369',
    },
    dhikr: {
      arabic: 'حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ',
      translit: 'Hasbunallahu wa ni’mal-wakil',
      meaning: 'Allah is sufficient for us, and He is the best Disposer of affairs.',
      targetCount: 11,
      breathCue: 'Breathe in slowly · Exhale your worries to Allah',
    },
  },
  {
    id: 'rizq',
    label: 'Financial Worry',
    shortPrompt: 'Debt, bills, or career stress',
    accentBg: 'from-[#14532D] to-[#1E6B3E]',
    ayah: {
      surahNumber: 65,
      ayahNumber: 3,
      refLabel: 'Surah At-Talaq 65:3',
      arabic: 'وَمَن يَتَوَكَّلْ عَلَى ٱللَّهِ فَهُوَ حَسْبُهُۥ',
      translit: 'Wa man yatawakkal ‘alallahi fahuwa hasbuh',
      en: 'And whoever relies upon Allah — then He is sufficient for them.',
      hi: 'और जो कोई अल्लाह पर भरोसा करे, तो अल्लाह उसके लिए काफ़ी है।',
      ur: 'اور جو کوئی اللہ پر توکل کرے تو وہ اس کے لیے کافی ہے۔',
    },
    dua: {
      title: 'Dua for Halal Rizq & Relief from Debt',
      arabic: 'اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ وَأَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ',
      translit: 'Allahummak-fini bi-halalika ‘an haramika wa aghnini bi-fadlika ‘amman siwak',
      en: 'O Allah, suffice me with Your lawful provision over the unlawful, and enrich me by Your grace.',
      hi: 'ऐ अल्लाह! मुझे अपने हलाल से काफ़ी कर दे और अपने फ़ज़्ल से ग़नी बना दे।',
      ur: 'اے اللہ! مجھے اپنے حلال سے کافی کر دے اور اپنے فضل سے دوسروں سے بے نیاز فرما۔',
      source: 'Jami` at-Tirmidhi 3563',
    },
    dhikr: {
      arabic: 'أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ',
      translit: 'Astaghfirullaha al-‘Adhim',
      meaning: 'I seek forgiveness from Allah, the Most Great (opens doors of Rizq — Quran 71:10-12).',
      targetCount: 33,
      breathCue: 'Istighfar unlocks ease & barakah in Rizq',
    },
  },
  {
    id: 'sad',
    label: 'Sad or Lonely',
    shortPrompt: 'Heartbreak, loss, or quiet heaviness',
    accentBg: 'from-[#0F3826] to-[#1A593B]',
    ayah: {
      surahNumber: 94,
      ayahNumber: 6,
      refLabel: 'Surah Ash-Sharh 94:6',
      arabic: 'إِنَّ مَعَ ٱلْعُسْرِ يُسْرًا',
      translit: 'Inna ma’al-‘usri yusra',
      en: 'Indeed, with hardship comes ease.',
      hi: 'बेशक हर मुश्किल के साथ आसानी है।',
      ur: 'بے شک ہر مشکل کے ساتھ آسانی ہے۔',
    },
    dua: {
      title: 'Dua of Prophet Yunus (AS) in Distress',
      arabic: 'لَا إِلَٰهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ',
      translit: 'La ilaha illa Anta subhanaka inni kuntu minaz-zalimin',
      en: 'There is no deity except You; exalted are You. Indeed, I have been of the wrongdoers.',
      hi: 'तेरे सिवा कोई माबूद नहीं, तू पाक है, बेशक मैं ही क़सूरवार था।',
      ur: 'تیرے سوا کوئی معبود نہیں، تو پاک ہے، بے شک میں ہی قصوروار تھا۔',
      source: 'Quran 21:87 · Jami` at-Tirmidhi 3505',
    },
    dhikr: {
      arabic: 'يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ',
      translit: 'Ya Hayyu Ya Qayyum bi-rahmatika astaghith',
      meaning: 'O Ever-Living, O Sustainer, in Your mercy I seek relief.',
      targetCount: 11,
      breathCue: 'You are never alone — Allah hears every tear',
    },
  },
  {
    id: 'angry',
    label: 'Angry / Frustrated',
    shortPrompt: 'Cooling down before reacting',
    accentBg: 'from-[#11422A] to-[#1B603C]',
    ayah: {
      surahNumber: 3,
      ayahNumber: 134,
      refLabel: 'Surah Aal-Imran 3:134',
      arabic: 'وَٱلْكَـٰظِمِينَ ٱلْغَيْظَ وَٱلْعَافِينَ عَنِ ٱلنَّاسِ ۗ وَٱللَّهُ يُحِبُّ ٱلْمُحْسِنِينَ',
      translit: 'Wal-kaziminal-ghayza wal-‘afina ‘anin-nas wallahu yuhibbul-muhsinin',
      en: 'Those who restrain anger and pardon people — and Allah loves the doers of good.',
      hi: 'जो ग़ुस्सा पी जाते हैं और लोगों को माफ़ करते हैं, अल्लाह नेक लोगों से मोहब्बत करता है।',
      ur: 'جو غصہ پی جاتے ہیں اور لوگوں کو معاف کرتے ہیں، اللہ احسان کرنے والوں سے محبت کرتا ہے۔',
    },
    dua: {
      title: 'Prophetic Shield Against Anger',
      arabic: 'أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ',
      translit: 'A’udhu billahi minash-shaytanir-rajim',
      en: 'I seek refuge in Allah from Shaytan, the accursed.',
      hi: 'मैं शैतान मरदूद से अल्लाह की पनाह माँगता हूँ।',
      ur: 'میں شیطان مردود سے اللہ کی پناہ مانگتا ہوں۔',
      source: 'Sahih al-Bukhari 6115',
    },
    dhikr: {
      arabic: 'لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ',
      translit: 'La hawla wa la quwwata illa billah',
      meaning: 'There is no power nor strength except through Allah.',
      targetCount: 11,
      breathCue: 'Sit down, take 3 deep breaths & cool your heart',
    },
  },
  {
    id: 'guidance',
    label: 'Need Guidance',
    shortPrompt: 'Big decision or feeling lost',
    accentBg: 'from-[#0D3B23] to-[#165734]',
    ayah: {
      surahNumber: 2,
      ayahNumber: 186,
      refLabel: 'Surah Al-Baqarah 2:186',
      arabic: 'فَإِنِّى قَرِيبٌ ۖ أُجِيبُ دَعْوَةَ ٱلدَّاعِ إِذَا دَعَانِ',
      translit: 'Fa-inni qarib, ujibu da’watad-da’i idha da’an',
      en: 'Indeed I am near. I respond to the call of the supplicant when they call upon Me.',
      hi: 'बेशक मैं बहुत क़रीब हूँ, पुकारने वाले की दुआ क़बूल करता हूँ जब वह मुझे पुकारे।',
      ur: 'بے شک میں قریب ہوں، پکارنے والے کی دعا قبول کرتا ہوں جب وہ مجھے پکارے۔',
    },
    dua: {
      title: 'Quranic Dua for Clarity & Straight Path',
      arabic: 'رَبَّنَا آتِنَا مِنْ لَدُنْكَ رَحْمَةً وَهَيِّئْ لَنَا مِنْ أَمْرِنَا رَشَدًا',
      translit: 'Rabbana atina min ladunka rahmatan wa hayyi’ lana min amrina rashada',
      en: 'Our Lord, grant us mercy from Yourself and prepare for us right guidance in our affair.',
      hi: 'ऐ हमारे रब! हमें अपनी ख़ास रहमत दे और हमारे काम में दुरुस्त राह निकाल दे।',
      ur: 'اے ہمارے رب! ہمیں اپنے پاس سے رحمت عطا فرما اور ہمارے کام میں درست راہ بنا دے۔',
      source: 'Surah Al-Kahf 18:10',
    },
    dhikr: {
      arabic: 'يَا هَادِي اهْدِنِي الصِّرَاطَ الْمُسْتَقِيمَ',
      translit: 'Ya Hadi ihdinis-siratal-mustaqim',
      meaning: 'O Guide, guide me to what is best and straight.',
      targetCount: 11,
      breathCue: 'Trust Allah’s timing — clarity comes with Istikhara & Dua',
    },
  },
  {
    id: 'grateful',
    label: 'Grateful & Peaceful',
    shortPrompt: 'Thanking Allah for today’s blessings',
    accentBg: 'from-[#14532D] to-[#16A34A]',
    ayah: {
      surahNumber: 14,
      ayahNumber: 7,
      refLabel: 'Surah Ibrahim 14:7',
      arabic: 'لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ',
      translit: 'La’in shakartum la-azidannakum',
      en: 'If you are grateful, I will surely increase you in blessings.',
      hi: 'अगर तुम शुक्र अदा करोगे, तो मैं तुम्हें और ज़्यादा दूँगा।',
      ur: 'اگر تم شکر کرو گے تو میں تمہیں ضرور اور زیادہ دوں گا۔',
    },
    dua: {
      title: 'Dua for Gratitude & Worship',
      arabic: 'اللَّهُمَّ أَعِنِّي عَلَىٰ ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ',
      translit: 'Allahumma a’inni ‘ala dhikrika wa shukrika wa husni ‘ibadatik',
      en: 'O Allah, help me to remember You, thank You, and worship You in the best manner.',
      hi: 'ऐ अल्लाह! अपने ज़िक्र, शुक्र और बेहतरीन इबादत में मेरी मदद फ़रमा।',
      ur: 'اے اللہ! اپنے ذکر، شکر اور بہترین عبادت پر میری مدد فرما۔',
      source: 'Sunan Abi Dawud 1522',
    },
    dhikr: {
      arabic: 'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ',
      translit: 'Alhamdulillahi Rabbil-‘Alamin',
      meaning: 'All praise and gratitude belong to Allah, Lord of all worlds.',
      targetCount: 33,
      breathCue: 'Count 3 quiet blessings from today while tapping',
    },
  },
];

// ---------------------------------------------------------------------------
// #3 Busy-Day Micro-Wird (3 Min / 5 Min / 10 Min No-Guilt Daily Consistency)
// ---------------------------------------------------------------------------
export interface MicroWirdPreset {
  id: '3min' | '5min' | '10min';
  minutes: 3 | 5 | 10;
  label: string;
  tagline: string;
  surahNumber: number;
  surahName: string;
  startAyah: number;
  endAyah: number;
  practicalTakeaway: string;
}

export const MICRO_WIRD_PRESETS: MicroWirdPreset[] = [
  {
    id: '3min',
    minutes: 3,
    label: '3 Min · Quick Peace',
    tagline: 'Zero-excuse workday pause',
    surahNumber: 112,
    surahName: 'Surah Al-Ikhlas',
    startAyah: 1,
    endAyah: 4,
    practicalTakeaway: 'Reciting Surah Al-Ikhlas 3 times equals the reward of the entire Quran — anchor your busy day in Tawhid.',
  },
  {
    id: '5min',
    minutes: 5,
    label: '5 Min · Commute Shield',
    tagline: 'Protection & heart reset',
    surahNumber: 2,
    surahName: 'Ayat al-Kursi (Al-Baqarah)',
    startAyah: 255,
    endAyah: 257,
    practicalTakeaway: 'Ayat al-Kursi brings divine protection through work, travel, and sleep — Allah never tires of guarding you.',
  },
  {
    id: '10min',
    minutes: 10,
    label: '10 Min · Nightly Barakah',
    tagline: 'Deep reflection before sleep',
    surahNumber: 67,
    surahName: 'Surah Al-Mulk (Opening)',
    startAyah: 1,
    endAyah: 10,
    practicalTakeaway: 'Surah Al-Mulk reminds us that life’s ups and downs are a purposeful test — recite nightly for protection & peace.',
  },
];

// ---------------------------------------------------------------------------
// #4 Namaz Top-10 Surahs Mastery + Auto Spaced Revision (1d -> 3d -> 7d)
// ---------------------------------------------------------------------------
export interface NamazSurahItem {
  surahNumber: number;
  nameTranslit: string;
  nameArabic: string;
  ayahCount: number;
  roleTip: string;
}

export const NAMAZ_TOP_10_SURAHS: NamazSurahItem[] = [
  { surahNumber: 1, nameTranslit: 'Al-Fatiha', nameArabic: 'الفاتحة', ayahCount: 7, roleTip: 'Essential in every Rak’ah' },
  { surahNumber: 105, nameTranslit: 'Al-Fil', nameArabic: 'الفيل', ayahCount: 5, roleTip: 'Short Salah Surah' },
  { surahNumber: 106, nameTranslit: 'Quraysh', nameArabic: 'قريش', ayahCount: 4, roleTip: 'Gratitude & safety' },
  { surahNumber: 107, nameTranslit: 'Al-Ma’un', nameArabic: 'الماعون', ayahCount: 7, roleTip: 'Mindful Salah & charity' },
  { surahNumber: 108, nameTranslit: 'Al-Kawthar', nameArabic: 'الكوثر', ayahCount: 3, roleTip: 'Shortest Surah' },
  { surahNumber: 109, nameTranslit: 'Al-Kafirun', nameArabic: 'الكافرون', ayahCount: 6, roleTip: 'Sunnah of Fajr & Maghrib' },
  { surahNumber: 110, nameTranslit: 'An-Nasr', nameArabic: 'النصر', ayahCount: 3, roleTip: 'Victory & Istighfar' },
  { surahNumber: 111, nameTranslit: 'Al-Masad', nameArabic: 'المسد', ayahCount: 5, roleTip: 'Short Makkan Surah' },
  { surahNumber: 112, nameTranslit: 'Al-Ikhlas', nameArabic: 'الإخلاص', ayahCount: 4, roleTip: '1/3rd of Quran in reward' },
  { surahNumber: 113, nameTranslit: 'Al-Falaq', nameArabic: 'الفلق', ayahCount: 5, roleTip: 'Morning & night shield' },
  { surahNumber: 114, nameTranslit: 'An-Nas', nameArabic: 'الناس', ayahCount: 6, roleTip: 'Protection of the heart' },
];

export interface NamazSurahMasteryRecord {
  surahNumber: number;
  bestScorePct: number;
  practiceCount: number;
  lastPracticedIso: string;
  nextRevisionIso: string;
  intervalDays: 1 | 3 | 7;
}

export interface MicroWirdLogState {
  completedDates: string[]; // YYYY-MM-DD
  lastPresetId: '3min' | '5min' | '10min';
  totalSessions: number;
}

const KHUSHU_MASTERED_KEY = 'ilmizo_salah_khushu_mastered_v1';
const MICRO_WIRD_KEY = 'ilmizo_micro_wird_log_v1';
const NAMAZ_SURAH_MASTERY_KEY = 'ilmizo_namaz_surah_mastery_v1';

export function getTodayIsoDateKey(now: Date = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function loadSalahKhushuMasteredIds(): string[] {
  if (typeof localStorage === 'undefined') return [];
  try {
    const raw = localStorage.getItem(KHUSHU_MASTERED_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export function toggleSalahKhushuMastered(sectionId: string): string[] {
  const current = loadSalahKhushuMasteredIds();
  const next = current.includes(sectionId)
    ? current.filter((id) => id !== sectionId)
    : [...current, sectionId];
  if (typeof localStorage !== 'undefined') {
    try {
      localStorage.setItem(KHUSHU_MASTERED_KEY, JSON.stringify(next));
    } catch {
      // ignore quota error
    }
  }
  return next;
}

export function loadMicroWirdLog(): MicroWirdLogState {
  const fallback: MicroWirdLogState = {
    completedDates: [],
    lastPresetId: '5min',
    totalSessions: 0,
  };
  if (typeof localStorage === 'undefined') return fallback;
  try {
    const raw = localStorage.getItem(MICRO_WIRD_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return {
      completedDates: Array.isArray(parsed.completedDates) ? parsed.completedDates : [],
      lastPresetId:
        parsed.lastPresetId === '3min' ||
        parsed.lastPresetId === '5min' ||
        parsed.lastPresetId === '10min'
          ? parsed.lastPresetId
          : '5min',
      totalSessions: typeof parsed.totalSessions === 'number' ? parsed.totalSessions : 0,
    };
  } catch {
    return fallback;
  }
}

export function recordMicroWirdCompletion(
  presetId: '3min' | '5min' | '10min',
  now: Date = new Date()
): MicroWirdLogState {
  const state = loadMicroWirdLog();
  const todayKey = getTodayIsoDateKey(now);
  const completedDates = state.completedDates.includes(todayKey)
    ? state.completedDates
    : [todayKey, ...state.completedDates].slice(0, 60);
  const next: MicroWirdLogState = {
    completedDates,
    lastPresetId: presetId,
    totalSessions: state.totalSessions + 1,
  };
  if (typeof localStorage !== 'undefined') {
    try {
      localStorage.setItem(MICRO_WIRD_KEY, JSON.stringify(next));
    } catch {
      // ignore quota error
    }
  }
  return next;
}

export function loadNamazSurahMastery(): Record<number, NamazSurahMasteryRecord> {
  if (typeof localStorage === 'undefined') return {};
  try {
    const raw = localStorage.getItem(NAMAZ_SURAH_MASTERY_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function computeNextRevisionIntervalDays(scorePct: number): 1 | 3 | 7 {
  if (scorePct >= 95) return 7;
  if (scorePct >= 85) return 3;
  return 1;
}

export function markNamazSurahPracticed(
  surahNumber: number,
  scorePct: number,
  now: Date = new Date()
): Record<number, NamazSurahMasteryRecord> {
  const all = loadNamazSurahMastery();
  const clampedScore = Math.max(0, Math.min(100, Math.round(scorePct)));
  const existing = all[surahNumber];
  const intervalDays = computeNextRevisionIntervalDays(clampedScore);
  const nextDate = new Date(now.getTime() + intervalDays * 24 * 60 * 60 * 1000);

  const updated: NamazSurahMasteryRecord = {
    surahNumber,
    bestScorePct: Math.max(existing?.bestScorePct ?? 0, clampedScore),
    practiceCount: (existing?.practiceCount ?? 0) + 1,
    lastPracticedIso: now.toISOString(),
    nextRevisionIso: nextDate.toISOString(),
    intervalDays,
  };

  const nextMap = { ...all, [surahNumber]: updated };
  if (typeof localStorage !== 'undefined') {
    try {
      localStorage.setItem(NAMAZ_SURAH_MASTERY_KEY, JSON.stringify(nextMap));
    } catch {
      // ignore quota error
    }
  }
  return nextMap;
}

export function getDueNamazRevisionSurahs(
  masteryMap: Record<number, NamazSurahMasteryRecord>,
  now: Date = new Date()
): NamazSurahItem[] {
  const nowMs = now.getTime();
  return NAMAZ_TOP_10_SURAHS.filter((item) => {
    const rec = masteryMap[item.surahNumber];
    if (!rec) return false;
    return new Date(rec.nextRevisionIso).getTime() <= nowMs || rec.bestScorePct < 85;
  });
}
