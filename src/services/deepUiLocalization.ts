/**
 * Deep UI Localization Dictionary for Ilmizo
 * Provides 100% natural, scholarly, idiomatic Urdu (اردو), Hindi (हिन्दी),
 * Hinglish (Roman), Arabic (العربية), and English copy across all primary
 * screens, navigation bars, cards, settings rows, Learn Hub, Worship Hub,
 * AI Voice Coach, Family Barakah, and Parent Hub — with localized fallbacks
 * for all 11 supported app languages.
 */

import { LanguageCode, PrayerName } from '../types/ilmizo';

export interface DeepUiCopy {
  // Navigation & Global Shell
  navLearn: string;
  brandSubtitle: string;
  modeAdult: string;
  modeKids: string;
  modeParent: string;
  soundOn: string;
  soundMuted: string;
  savedOfflineFooter: string;
  chooseLanguageTitle: string;
  chooseLanguageSub: string;
  sidebarGroupCore: string;
  sidebarGroupWorship: string;
  sidebarGroupLearn: string;
  sidebarGroupTools: string;
  sidebarGroupSettings: string;
  sidebarQuranMushaf: string;
  sidebarQuranJournal: string;
  sidebarSalahGuides: string;
  sidebarHifzStudio: string;
  sidebarIslamicLessons: string;
  sidebarIslamicBooks: string;
  sidebarDuasAdhkar: string;
  sidebarNames99: string;
  sidebarSeerahLibrary: string;
  sidebarQuizzesVocab: string;
  sidebarProgressStreaks: string;
  sidebarQiblaCompass: string;
  sidebarTasbihCounter: string;
  sidebarIslamicCalendar: string;
  sidebarTasksSadaqah: string;
  sidebarProfile: string;
  sidebarMoreSettings: string;

  // Worship Hub 4-Tab Bar
  worshipSalah: string;
  worshipQibla: string;
  worshipTasbih: string;
  worshipCalendar: string;

  // Adult Home — Today's Quran & Khatam
  ayahWord: string;
  pagesWord: string;
  khatamComplete: string;
  dailyLabel: string;
  versesWord: string;
  hifzLabel: string;
  ayahsWord: string;
  continueReadingBtn: string;
  newKhatamBtn: string;
  openMushafBtn: string;
  markPagesDonePrefix: string;
  markPagesDoneSuffix: string;
  khatamPlannerTitle: string;
  khatamPlannerSub: string;
  customKhatamTimeline: string;
  daysWord: string;
  pagesPerDayWord: string;
  saveGoalPrefix: string;
  saveGoalSuffix: string;
  guiltFreeTitle: string;
  resetKhatamBtn: string;

  // Adult Home — Islamic Companions
  companionsHeading: string;
  exploreMoreBtn: string;
  companionFridayHub: string;
  companionFridayBadge: string;
  companionCarDrive: string;
  companionReminderCards: string;
  companionNames99: string;
  companionSeerah: string;
  companionProphetsTree: string;

  // Adult Home — AI Voice Coach & Family Barakah
  aiCoachEyebrow: string;
  aiCoachHeading: string;
  aiCoachDescDefault: string;
  aiCoachCtaDefault: string;
  aiCoachPracticePrefix: string;
  aiCoachPracticeSuffix: string;
  familyBarakahEyebrow: string;
  parentPartDone: string;
  markMyPartDone: string;
  parentPartDoneSub: string;
  markMyPartDoneSub: string;
  questShort: string;
  familyGoalDone: string;
  waitingOnChild: string;
  reviewBtn: string;
  openKidsWorldBtn: string;
  childKidsWorldSuffix: string;
  parentHubLabel: string;

  // Learn Hub Overview
  featuredLearningBadge: string;
  top600Title: string;
  learnedLabel: string;
  continueLearningBtn: string;
  startLearningBtn: string;
  seeAllBtn: string;
  sectionQuranLearning: string;
  sectionIslamicKnowledge: string;
  sectionSpecialLearning: string;
  tileHifzStudio: string;
  tileSurahMemo: string;
  tileQuranVocab: string;
  tileRecitationPractice: string;
  tileIslamicLessons: string;
  tileQuizzes: string;
  tileSeerah: string;
  tileNames99: string;
  tileNewMuslim: string;
  tileFridayHub: string;
  tileIslamicStories: string;
  tileProphetsTree: string;
  journeyBannerTitle: string;
  journeyBannerSub: string;
  allQuranToolsTitle: string;
  allQuranToolsSub: string;
  allSpecialToolsTitle: string;
  allSpecialToolsSub: string;

  // Settings — Full Deep Rows & Badges
  dayStreakSuffix: string;
  kidsWorldPill: string;
  themeSub: string;
  scriptTranslationVisible: string;
  scriptTranslationHidden: string;
  hapticsSub: string;
  seniorModeSub: string;
  parentHubRowSub: string;
  kidsWorldRowSub: string;
  reciterSoundTitle: string;
  offlineBackupTitle: string;
  offlineBackupSub: string;
  prayerRemindersTitle: string;
  prayerRemindersSub: string;
  batteryGuardTitle: string;
  batteryGuardSub: string;
  privacyAboutTitle: string;
  privacyAboutSub: string;
  badgeOn: string;
  badgeOff: string;
  badgeMuted: string;
  badgeOpen: string;
  badgeSwitch: string;
  badgeOnDevice: string;
  badgeOptIn: string;
  badgeSetup: string;

  // Major Inner Screen Headers
  duasSubtitle: string;
  names99Subtitle: string;
  seerahTitle: string;
  seerahSubtitle: string;
  quizzesSubtitle: string;
  myProgressTitle: string;
  myProgressSubtitle: string;
  qiblaTitle: string;
  qiblaSubtitle: string;
  tasbihTitle: string;
  tasbihSubtitle: string;
  calendarTitle: string;
  calendarSubtitle: string;
  myProfileTitle: string;
  learnHubTitle: string;
  learnHubSubtitle: string;

  // Parent Hub Gate & Shell
  parentGateBadge: string;
  parentSecurityLabel: string;
  parentTabOverview: string;
  parentTabProfiles: string;
  parentTabSafety: string;
}

const EN_COPY: DeepUiCopy = {
  navLearn: 'Learn',
  brandSubtitle: 'Family Islamic Learning',
  modeAdult: 'Adult',
  modeKids: 'Kids',
  modeParent: 'Parent',
  soundOn: 'Sound On',
  soundMuted: 'Muted',
  savedOfflineFooter: 'Saved on this device · Works offline',
  chooseLanguageTitle: 'Choose Language',
  chooseLanguageSub: 'Update app menus and translations',
  sidebarGroupCore: 'Core',
  sidebarGroupWorship: 'Worship',
  sidebarGroupLearn: 'Learn',
  sidebarGroupTools: 'Tools',
  sidebarGroupSettings: 'Settings',
  sidebarQuranMushaf: 'Quran & Mushaf',
  sidebarQuranJournal: 'My Quran Journal',
  sidebarSalahGuides: 'Salah & Guides',
  sidebarHifzStudio: 'Hifz Studio',
  sidebarIslamicLessons: 'Islamic Lessons',
  sidebarIslamicBooks: 'Islamic Books',
  sidebarDuasAdhkar: 'Duas & Adhkar',
  sidebarNames99: '99 Names of Allah',
  sidebarSeerahLibrary: 'Seerah Library',
  sidebarQuizzesVocab: 'Quizzes & Vocabulary',
  sidebarProgressStreaks: 'Progress & Streaks',
  sidebarQiblaCompass: 'Qibla Compass',
  sidebarTasbihCounter: 'Tasbih Counter',
  sidebarIslamicCalendar: 'Islamic Calendar',
  sidebarTasksSadaqah: 'Tasks & Sadaqah',
  sidebarProfile: 'Profile',
  sidebarMoreSettings: 'More & Settings',

  worshipSalah: 'Salah',
  worshipQibla: 'Qibla',
  worshipTasbih: 'Tasbih',
  worshipCalendar: 'Calendar',

  ayahWord: 'Ayah',
  pagesWord: 'Pages',
  khatamComplete: 'Khatam Complete',
  dailyLabel: 'Daily',
  versesWord: 'verses',
  hifzLabel: 'Hifz',
  ayahsWord: 'ayahs',
  continueReadingBtn: 'Continue Reading',
  newKhatamBtn: 'New Khatam',
  openMushafBtn: 'Open Mushaf',
  markPagesDonePrefix: 'Mark',
  markPagesDoneSuffix: 'p Done',
  khatamPlannerTitle: "Khatam-ul-Qur'an Goal Planner",
  khatamPlannerSub: 'Set a realistic pace — Ilmizo auto-adjusts guilt-free if you ever miss a day.',
  customKhatamTimeline: 'Custom Khatam Timeline',
  daysWord: 'Days',
  pagesPerDayWord: 'pages/day',
  saveGoalPrefix: 'Save',
  saveGoalSuffix: '-Day Goal',
  guiltFreeTitle: 'Guilt-Free Catch-Up:',
  resetKhatamBtn: 'Start Fresh from Page 1',

  companionsHeading: 'Islamic Companions',
  exploreMoreBtn: 'Explore More',
  companionFridayHub: 'Friday Hub',
  companionFridayBadge: 'Friday',
  companionCarDrive: 'Car Drive Mode',
  companionReminderCards: 'Reminder Cards',
  companionNames99: '99 Names',
  companionSeerah: 'Seerah',
  companionProphetsTree: 'Prophets Tree',

  aiCoachEyebrow: '100% Free · AI Voice Coach',
  aiCoachHeading: 'Blind Surah & Tajweed Voice Check',
  aiCoachDescDefault: 'Recite from memory while AI listens for Harakat, Makhraj & mistake-lock.',
  aiCoachCtaDefault: 'Start Free AI Voice Coach',
  aiCoachPracticePrefix: 'Practice',
  aiCoachPracticeSuffix: 'Now',
  familyBarakahEyebrow: "Today's Family Barakah",
  parentPartDone: 'Parent Part Done',
  markMyPartDone: 'Mark My Part Done',
  parentPartDoneSub: 'BarakAllahu feek!',
  markMyPartDoneSub: 'Tap when you do it today',
  questShort: 'Quest',
  familyGoalDone: 'Family goal done',
  waitingOnChild: 'Waiting on child',
  reviewBtn: 'Review',
  openKidsWorldBtn: 'Open Kids World',
  childKidsWorldSuffix: '’s Kids World',
  parentHubLabel: 'Parent Hub',

  featuredLearningBadge: 'Featured Learning',
  top600Title: "Top 600 Qur'an Words",
  learnedLabel: 'Learned',
  continueLearningBtn: 'Continue Learning',
  startLearningBtn: 'Start Learning',
  seeAllBtn: 'See All',
  sectionQuranLearning: 'Quran Learning',
  sectionIslamicKnowledge: 'Islamic Knowledge',
  sectionSpecialLearning: 'Special Learning',
  tileHifzStudio: 'Hifz Studio',
  tileSurahMemo: 'Surah Memorization',
  tileQuranVocab: 'Quran Vocabulary',
  tileRecitationPractice: 'Recitation Practice',
  tileIslamicLessons: 'Islamic Lessons',
  tileQuizzes: 'Quizzes',
  tileSeerah: 'Seerah',
  tileNames99: '99 Names of Allah',
  tileNewMuslim: 'New Muslim Pathway',
  tileFridayHub: 'Friday Hub',
  tileIslamicStories: 'Islamic Stories',
  tileProphetsTree: 'Prophets Family Tree',
  journeyBannerTitle: 'Continue Your Learning Journey',
  journeyBannerSub: 'Knowledge brings you closer to Allah',
  allQuranToolsTitle: 'All Quran Learning Tools',
  allQuranToolsSub: 'Live progress across memorization, vocabulary & journal',
  allSpecialToolsTitle: 'All Special Learning & Growth',
  allSpecialToolsSub: 'Pathways, stories, Duas, Zakat & personal progress',

  dayStreakSuffix: '-day streak',
  kidsWorldPill: 'Kids World',
  themeSub: 'Applies across Adult, Kids & Parent Hub',
  scriptTranslationVisible: 'Translation visible',
  scriptTranslationHidden: 'Translation hidden',
  hapticsSub: 'Tactile feedback on Tasbih & checkoffs',
  seniorModeSub: 'Calm 4-tile large-text Home (Quran, Salah, Duas, Tasbih)',
  parentHubRowSub: 'PIN-protected child profiles, screen time & safety',
  kidsWorldRowSub: '10-min Tarbiyah plan, Noorani Qaida & 49 stories',
  reciterSoundTitle: 'Reciter & Sound',
  offlineBackupTitle: 'Offline Downloads & Backup',
  offlineBackupSub: 'Manage Surahs, audio & encrypted backup files',
  prayerRemindersTitle: 'Prayer Reminders & Status Bar',
  prayerRemindersSub: 'Daily Salah alerts & persistent countdown bar',
  batteryGuardTitle: 'Adhan Battery-Guard Wizard',
  batteryGuardSub: 'Prevent Xiaomi, Samsung, Vivo & Oppo from pausing Fajr alarms',
  privacyAboutTitle: 'Verified Sources & Privacy',
  privacyAboutSub: 'Zero ads · Zero cloud tracking · 100% offline-first',
  badgeOn: 'On',
  badgeOff: 'Off',
  badgeMuted: 'Muted',
  badgeOpen: 'Open',
  badgeSwitch: 'Switch',
  badgeOnDevice: 'On Device',
  badgeOptIn: 'Opt-in',
  badgeSetup: 'Setup',

  duasSubtitle: 'Hisn al-Muslim · Daily Supplications',
  names99Subtitle: 'Asma ul-Husna · Reflect & Memorize',
  seerahTitle: 'Seerah',
  seerahSubtitle: 'Life & Legacy of Prophet Muhammad ﷺ',
  quizzesSubtitle: 'Test • Reflect • Strengthen Knowledge',
  myProgressTitle: 'My Progress',
  myProgressSubtitle: 'Consistency • Streaks • Milestones',
  qiblaTitle: 'Qibla',
  qiblaSubtitle: 'Find Kaaba Direction · Anywhere',
  tasbihTitle: 'Tasbih',
  tasbihSubtitle: 'Count Your Dhikr · Remember Allah',
  calendarTitle: 'Islamic Calendar',
  calendarSubtitle: 'Hijri Lunar Months · Sacred Days',
  myProfileTitle: 'My Profile',
  learnHubTitle: 'Learn',
  learnHubSubtitle: 'Qur’an · Hifz · Seerah · Vocabulary',

  parentGateBadge: 'Child-Safe Parental Gate',
  parentSecurityLabel: 'Security',
  parentTabOverview: 'Overview',
  parentTabProfiles: 'Children',
  parentTabSafety: 'Safety & PIN',
};

const UR_COPY: DeepUiCopy = {
  navLearn: 'سیکھیں',
  brandSubtitle: 'خاندانی اسلامی تعلیم و تربیت',
  modeAdult: 'بڑے',
  modeKids: 'بچے',
  modeParent: 'والدین',
  soundOn: 'آواز آن',
  soundMuted: 'خاموش',
  savedOfflineFooter: 'اسی فون میں محفوظ · آف لائن کام کرتا ہے',
  chooseLanguageTitle: 'زبان منتخب کریں',
  chooseLanguageSub: 'ایپ کے مینو، کتابیں اور تراجم بدلیں',
  sidebarGroupCore: 'بنیادی',
  sidebarGroupWorship: 'عبادات',
  sidebarGroupLearn: 'علم و تربیت',
  sidebarGroupTools: 'روزمرہ سہولیات',
  sidebarGroupSettings: 'ترتیبات',
  sidebarQuranMushaf: 'قرآنِ مجید اور مصحف',
  sidebarQuranJournal: 'میری قرآن ڈائری',
  sidebarSalahGuides: 'نماز اور رہنمائی',
  sidebarHifzStudio: 'حفظ اسٹوڈیو',
  sidebarIslamicLessons: 'اسلامی اسباق',
  sidebarIslamicBooks: 'اسلامی کتب خانہ',
  sidebarDuasAdhkar: 'مسنون دعائیں اور اذکار',
  sidebarNames99: 'اسماء الحسنیٰ (99 نام)',
  sidebarSeerahLibrary: 'سیرتِ نبوی ﷺ',
  sidebarQuizzesVocab: 'کوئز اور قرآنی الفاظ',
  sidebarProgressStreaks: 'میری پیش رفت',
  sidebarQiblaCompass: 'قبلہ نما',
  sidebarTasbihCounter: 'تسبیح کاؤنٹر',
  sidebarIslamicCalendar: 'ہجری کیلنڈر',
  sidebarTasksSadaqah: 'نیکیاں اور صدقہ',
  sidebarProfile: 'پروفائل',
  sidebarMoreSettings: 'مزید اور ترتیبات',

  worshipSalah: 'نماز',
  worshipQibla: 'قبلہ',
  worshipTasbih: 'تسبیح',
  worshipCalendar: 'کیلنڈر',

  ayahWord: 'آیت',
  pagesWord: 'صفحات',
  khatamComplete: 'ختمِ قرآن مکمل',
  dailyLabel: 'روزانہ',
  versesWord: 'آیات',
  hifzLabel: 'حفظ',
  ayahsWord: 'آیات',
  continueReadingBtn: 'تلاوت جاری رکھیں',
  newKhatamBtn: 'نیا ختم شروع کریں',
  openMushafBtn: 'مصحف کھولیں',
  markPagesDonePrefix: 'مکمل کریں',
  markPagesDoneSuffix: 'صفحات',
  khatamPlannerTitle: 'ختمِ قرآن پلانر',
  khatamPlannerSub: 'اپنی آسانی کے مطابق ہدف مقرر کریں — کوئی دن رہ جائے تو پلان خود ایڈجسٹ ہو جاتا ہے۔',
  customKhatamTimeline: 'اپنا ختمِ قرآن دورانیہ',
  daysWord: 'دن',
  pagesPerDayWord: 'صفحات روزانہ',
  saveGoalPrefix: 'محفوظ کریں:',
  saveGoalSuffix: 'دن کا ہدف',
  guiltFreeTitle: 'آسان تلافی:',
  resetKhatamBtn: 'صفحہ 1 سے نیا ختم شروع کریں',

  companionsHeading: 'اسلامی رفقاء و سہولیات',
  exploreMoreBtn: 'مزید دیکھیں',
  companionFridayHub: 'جمعہ ہب',
  companionFridayBadge: 'جمعہ',
  companionCarDrive: 'سفر / کار موڈ',
  companionReminderCards: 'دینی کارڈز',
  companionNames99: '99 نام',
  companionSeerah: 'سیرت ﷺ',
  companionProphetsTree: 'شجرۂ انبیاء',

  aiCoachEyebrow: '100% مفت · AI قراءت کوچ',
  aiCoachHeading: 'غائبانہ تلاوت اور تجوید چیک',
  aiCoachDescDefault: 'زبانی تلاوت کریں — AI حرکات، مخارج اور غلطیوں کی نشاندہی کرے گا۔',
  aiCoachCtaDefault: 'مفت AI قراءت کوچ شروع کریں',
  aiCoachPracticePrefix: 'مشق کریں:',
  aiCoachPracticeSuffix: '',
  familyBarakahEyebrow: 'آج کی خاندانی برکت',
  parentPartDone: 'والدین کا حصہ مکمل',
  markMyPartDone: 'اپنا حصہ مکمل کریں',
  parentPartDoneSub: 'بارک اللہ فیک!',
  markMyPartDoneSub: 'آج عمل کرنے کے بعد ٹیپ کریں',
  questShort: 'مشن',
  familyGoalDone: 'خاندانی ہدف مکمل',
  waitingOnChild: 'بچے کا انتظار ہے',
  reviewBtn: 'جائزہ لیں',
  openKidsWorldBtn: 'بچوں کی دنیا کھولیں',
  childKidsWorldSuffix: ' کی بچوں کی دنیا',
  parentHubLabel: 'والدین ہب',

  featuredLearningBadge: 'خصوصی تعلیمی کورس',
  top600Title: 'قرآن کے اہم 600 الفاظ',
  learnedLabel: 'سیکھے گئے',
  continueLearningBtn: 'سیکھنا جاری رکھیں',
  startLearningBtn: 'سیکھنا شروع کریں',
  seeAllBtn: 'سب دیکھیں',
  sectionQuranLearning: 'قرآن فہمی و حفظ',
  sectionIslamicKnowledge: 'اسلامی معلومات',
  sectionSpecialLearning: 'خصوصی تربیت و وسائل',
  tileHifzStudio: 'حفظ اسٹوڈیو',
  tileSurahMemo: 'سورتوں کا حفظ',
  tileQuranVocab: 'قرآنی الفاظ',
  tileRecitationPractice: 'تلاوت کی مشق',
  tileIslamicLessons: 'اسلامی اسباق',
  tileQuizzes: 'اسلامی کوئز',
  tileSeerah: 'سیرتِ نبوی ﷺ',
  tileNames99: 'اللہ کے 99 نام',
  tileNewMuslim: 'نومسلم رہنمائی',
  tileFridayHub: 'جمعہ ہب',
  tileIslamicStories: 'اسلامی کہانیاں',
  tileProphetsTree: 'شجرۂ انبیاء',
  journeyBannerTitle: 'اپنا علمی سفر جاری رکھیں',
  journeyBannerSub: 'علم آپ کو اللہ کے قریب لاتا ہے',
  allQuranToolsTitle: 'قرآن سیکھنے کے تمام ذرائع',
  allQuranToolsSub: 'حفظ، قرآنی الفاظ اور ذاتی ڈائری کی تازہ پیش رفت',
  allSpecialToolsTitle: 'خصوصی اسباق اور سہولیات',
  allSpecialToolsSub: 'رہنمائی، کہانیاں، دعائیں، زکوٰۃ اور پیش رفت',

  dayStreakSuffix: ' دن کا تسلسل',
  kidsWorldPill: 'بچوں کی دنیا',
  themeSub: 'بڑوں، بچوں اور والدین ہب سب پر لاگو ہوتا ہے',
  scriptTranslationVisible: 'ترجمہ ظاہر ہے',
  scriptTranslationHidden: 'ترجمہ پوشیدہ ہے',
  hapticsSub: 'تسبیح اور اعمال پر ہلکی تھرتھراہٹ',
  seniorModeSub: 'بزرگوں کے لیے سادہ 4 بٹن والا ہوم (قرآن، نماز، دعائیں، تسبیح)',
  parentHubRowSub: 'پن کوڈ سے محفوظ بچوں کے پروفائل اور اسکرین ٹائم',
  kidsWorldRowSub: '10 منٹ تربیت پلان، نورانی قاعدہ اور 49 کہانیاں',
  reciterSoundTitle: 'قاری اور آواز',
  offlineBackupTitle: 'آف لائن ڈاؤن لوڈ اور بیک اپ',
  offlineBackupSub: 'سورتیں، آڈیو اور محفوظ بیک اپ فائلیں سنبھالیں',
  prayerRemindersTitle: 'اوقاتِ نماز کی یاد دہانی',
  prayerRemindersSub: 'روزانہ اذان الرٹ اور نماز کاؤنٹ ڈاؤن بار',
  batteryGuardTitle: 'اذان بیٹری گارڈ سیٹ اپ',
  batteryGuardSub: 'Xiaomi، Samsung، Vivo اور Oppo پر فجر اذان رکنے سے بچائیں',
  privacyAboutTitle: 'مستند حوالہ جات اور رازداری',
  privacyAboutSub: 'کوئی اشتہار نہیں · کوئی ٹریکنگ نہیں · 100% آف لائن',
  badgeOn: 'آن',
  badgeOff: 'آف',
  badgeMuted: 'خاموش',
  badgeOpen: 'کھولیں',
  badgeSwitch: 'تبدیل کریں',
  badgeOnDevice: 'فون میں',
  badgeOptIn: 'اختیاری',
  badgeSetup: 'سیٹ اپ',

  duasSubtitle: 'حصن المسلم · روزمرہ کی مسنون دعائیں',
  names99Subtitle: 'اسماء الحسنیٰ · غور و فکر اور حفظ',
  seerahTitle: 'سیرتِ نبوی ﷺ',
  seerahSubtitle: 'نبی کریم ﷺ کی حیاتِ طیبہ اور اسوۂ حسنہ',
  quizzesSubtitle: 'جانچیں · غور کریں · علم مضبوط بنائیں',
  myProgressTitle: 'میری پیش رفت',
  myProgressSubtitle: 'استقامت · روزانہ تسلسل · سنگِ میل',
  qiblaTitle: 'قبلہ نما',
  qiblaSubtitle: 'ہر جگہ سے کعبہ شریف کی درست سمت',
  tasbihTitle: 'تسبیح',
  tasbihSubtitle: 'ذکرِ الٰہی شمار کریں · دل کو سکون دیں',
  calendarTitle: 'اسلامی کیلنڈر',
  calendarSubtitle: 'ہجری قمری مہینے · بابرکت ایام',
  myProfileTitle: 'میری پروفائل',
  learnHubTitle: 'سیکھیں',
  learnHubSubtitle: 'قرآن · حفظ · سیرت · قرآنی الفاظ',

  parentGateBadge: 'والدین کا محفوظ تالا',
  parentSecurityLabel: 'سکیورٹی',
  parentTabOverview: 'جائزہ',
  parentTabProfiles: 'بچے',
  parentTabSafety: 'حفاظت اور پن',
};

const HI_COPY: DeepUiCopy = {
  navLearn: 'सीखें',
  brandSubtitle: 'पारिवारिक इस्लामी शिक्षा और तरबियत',
  modeAdult: 'बड़े',
  modeKids: 'बच्चे',
  modeParent: 'माता-पिता',
  soundOn: 'आवाज़ चालू',
  soundMuted: 'म्यूट',
  savedOfflineFooter: 'इसी फ़ोन में सेव · ऑफ़लाइन काम करता है',
  chooseLanguageTitle: 'भाषा चुनें',
  chooseLanguageSub: 'ऐप के मेनू, किताबें और अनुवाद बदलें',
  sidebarGroupCore: 'मुख्य',
  sidebarGroupWorship: 'इबादत',
  sidebarGroupLearn: 'इल्म और तरबियत',
  sidebarGroupTools: 'दैनिक सुविधाएं',
  sidebarGroupSettings: 'सेटिंग्स',
  sidebarQuranMushaf: 'क़ुरआन और मुसहफ़',
  sidebarQuranJournal: 'मेरी क़ुरआन डायरी',
  sidebarSalahGuides: 'नमाज़ और गाइड',
  sidebarHifzStudio: 'हिफ़्ज़ स्टूडियो',
  sidebarIslamicLessons: 'इस्लामी सबक़',
  sidebarIslamicBooks: 'इस्लामी किताबें',
  sidebarDuasAdhkar: 'मसनून दुआएं और अज़कार',
  sidebarNames99: 'अल्लाह के 99 नाम',
  sidebarSeerahLibrary: 'सीरत-ए-नबवी ﷺ',
  sidebarQuizzesVocab: 'क्विज़ और क़ुरआनी शब्द',
  sidebarProgressStreaks: 'मेरी प्रगति',
  sidebarQiblaCompass: 'क़िबला कंपास',
  sidebarTasbihCounter: 'तस्बीह काउंटर',
  sidebarIslamicCalendar: 'हिजरी कैलेंडर',
  sidebarTasksSadaqah: 'नेक कार्य और सदक़ा',
  sidebarProfile: 'प्रोफ़ाइल',
  sidebarMoreSettings: 'अधिक और सेटिंग्स',

  worshipSalah: 'नमाज़',
  worshipQibla: 'क़िबला',
  worshipTasbih: 'तस्बीह',
  worshipCalendar: 'कैलेंडर',

  ayahWord: 'आयत',
  pagesWord: 'पृष्ठ',
  khatamComplete: 'ख़त्म-ए-क़ुरआन पूरा',
  dailyLabel: 'दैनिक',
  versesWord: 'आयतें',
  hifzLabel: 'हिफ़्ज़',
  ayahsWord: 'आयतें',
  continueReadingBtn: 'पढ़ना जारी रखें',
  newKhatamBtn: 'नया ख़त्म शुरू करें',
  openMushafBtn: 'मुसहफ़ खोलें',
  markPagesDonePrefix: 'पूरा करें:',
  markPagesDoneSuffix: 'पृष्ठ',
  khatamPlannerTitle: 'ख़त्म-ए-क़ुरआन प्लानर',
  khatamPlannerSub: 'अपनी सुविधा के अनुसार लक्ष्य चुनें — कोई दिन छूट जाए तो प्लान अपने आप संतुलित हो जाता है।',
  customKhatamTimeline: 'अपना ख़त्म समय चुनें',
  daysWord: 'दिन',
  pagesPerDayWord: 'पृष्ठ/दिन',
  saveGoalPrefix: 'सेव करें:',
  saveGoalSuffix: 'दिन का लक्ष्य',
  guiltFreeTitle: 'आसान संतुलन:',
  resetKhatamBtn: 'पृष्ठ 1 से नया ख़त्म शुरू करें',

  companionsHeading: 'इस्लामी साथी और सुविधाएं',
  exploreMoreBtn: 'और देखें',
  companionFridayHub: 'जुमा हब',
  companionFridayBadge: 'जुमा',
  companionCarDrive: 'कार ड्राइव मोड',
  companionReminderCards: 'इस्लामी कार्ड्स',
  companionNames99: '99 नाम',
  companionSeerah: 'सीरत ﷺ',
  companionProphetsTree: 'नबियों का वंशवृक्ष',

  aiCoachEyebrow: '100% मुफ़्त · AI तिलावत कोच',
  aiCoachHeading: 'ज़बानी तिलावत और तजवीद जांच',
  aiCoachDescDefault: 'याद से तिलावत करें — AI हरकात, मख़ारिज और ग़लतियों को तुरंत पहचानेगा।',
  aiCoachCtaDefault: 'मुफ़्त AI तिलावत कोच शुरू करें',
  aiCoachPracticePrefix: 'अभ्यास करें:',
  aiCoachPracticeSuffix: '',
  familyBarakahEyebrow: 'आज की पारिवारिक बरकत',
  parentPartDone: 'माता-पिता का हिस्सा पूरा',
  markMyPartDone: 'अपना हिस्सा पूरा करें',
  parentPartDoneSub: 'बारकल्लाहु फ़ीक!',
  markMyPartDoneSub: 'आज पूरा करने के बाद टैप करें',
  questShort: 'मिशन',
  familyGoalDone: 'पारिवारिक लक्ष्य पूरा',
  waitingOnChild: 'बच्चे का इंतज़ार',
  reviewBtn: 'देखें',
  openKidsWorldBtn: 'किड्स वर्ल्ड खोलें',
  childKidsWorldSuffix: ' का किड्स वर्ल्ड',
  parentHubLabel: 'पैरेंट हब',

  featuredLearningBadge: 'विशेष शिक्षा कोर्स',
  top600Title: 'क़ुरआन के प्रमुख 600 शब्द',
  learnedLabel: 'सीखे गए',
  continueLearningBtn: 'सीखना जारी रखें',
  startLearningBtn: 'सीखना शुरू करें',
  seeAllBtn: 'सभी देखें',
  sectionQuranLearning: 'क़ुरआन शिक्षा और हिफ़्ज़',
  sectionIslamicKnowledge: 'इस्लामी ज्ञान',
  sectionSpecialLearning: 'विशेष शिक्षा और कहानियां',
  tileHifzStudio: 'हिफ़्ज़ स्टूडियो',
  tileSurahMemo: 'सूरह याद करें',
  tileQuranVocab: 'क़ुरआनी शब्दावली',
  tileRecitationPractice: 'तिलावत अभ्यास',
  tileIslamicLessons: 'इस्लामी सबक़',
  tileQuizzes: 'इस्लामी क्विज़',
  tileSeerah: 'सीरत-ए-नबवी ﷺ',
  tileNames99: 'अल्लाह के 99 नाम',
  tileNewMuslim: 'नव-मुस्लिम मार्गदर्शन',
  tileFridayHub: 'जुमा हब',
  tileIslamicStories: 'इस्लामी कहानियां',
  tileProphetsTree: 'नबियों का वंशवृक्ष',
  journeyBannerTitle: 'अपनी सीखने की यात्रा जारी रखें',
  journeyBannerSub: 'इल्म आपको अल्लाह के क़रीब लाता है',
  allQuranToolsTitle: 'क़ुरआन सीखने के सभी साधन',
  allQuranToolsSub: 'हिफ़्ज़, शब्दावली और डायरी की लाइव प्रगति',
  allSpecialToolsTitle: 'विशेष शिक्षा और सुविधाएं',
  allSpecialToolsSub: 'मार्गदर्शन, कहानियां, दुआएं, ज़कात और प्रगति',

  dayStreakSuffix: '-दिन की स्ट्रीक',
  kidsWorldPill: 'किड्स वर्ल्ड',
  themeSub: 'बड़ों, बच्चों और पैरेंट हब सभी पर लागू',
  scriptTranslationVisible: 'अनुवाद दिख रहा है',
  scriptTranslationHidden: 'अनुवाद छिपा है',
  hapticsSub: 'तस्बीह और चेकऑफ़ पर हल्का कंपन',
  seniorModeSub: 'बुज़ुर्गों के लिए सरल 4-बटन होम (क़ुरआन, नमाज़, दुआएं, तस्बीह)',
  parentHubRowSub: 'पिन-सुरक्षित बच्चों की प्रोफ़ाइल और स्क्रीन समय',
  kidsWorldRowSub: '10-मिनट तरबियत प्लान, नूरानी क़ायदा और 49 कहानियां',
  reciterSoundTitle: 'क़ारी और आवाज़',
  offlineBackupTitle: 'ऑफ़लाइन डाउनलोड और बैकअप',
  offlineBackupSub: 'सूरह, ऑडियो और सुरक्षित बैकअप फ़ाइलें संभालें',
  prayerRemindersTitle: 'नमाज़ रिमाइंडर और स्टेटस बार',
  prayerRemindersSub: 'दैनिक अज़ान अलर्ट और काउंटडाउन बार',
  batteryGuardTitle: 'अज़ान बैटरी-गार्ड सेटअप',
  batteryGuardSub: 'Xiaomi, Samsung, Vivo और Oppo में फ़ज्र अलार्म रुकने से बचाएं',
  privacyAboutTitle: 'प्रामाणिक स्रोत और गोपनीयता',
  privacyAboutSub: 'बिना विज्ञापन · बिना ट्रैकिंग · 100% ऑफ़लाइन',
  badgeOn: 'चालू',
  badgeOff: 'बंद',
  badgeMuted: 'म्यूट',
  badgeOpen: 'खोलें',
  badgeSwitch: 'बदलें',
  badgeOnDevice: 'फ़ोन में',
  badgeOptIn: 'वैकल्पिक',
  badgeSetup: 'सेटअप',

  duasSubtitle: 'हिस्नुल मुस्लिम · रोज़ाना की मसनून दुआएं',
  names99Subtitle: 'अस्माउल हुस्ना · चिंतन और याद करें',
  seerahTitle: 'सीरत-ए-नबवी ﷺ',
  seerahSubtitle: 'पैग़ंबर मुहम्मद ﷺ का जीवन और आदर्श',
  quizzesSubtitle: 'जांचें • चिंतन करें • ज्ञान बढ़ाएं',
  myProgressTitle: 'मेरी प्रगति',
  myProgressSubtitle: 'नियमितता • स्ट्रीक • उपलब्धियां',
  qiblaTitle: 'क़िबला',
  qiblaSubtitle: 'कहीं से भी काबा की सही दिशा जानें',
  tasbihTitle: 'तस्बीह',
  tasbihSubtitle: 'अपना ज़िक्र गिनें · अल्लाह को याद करें',
  calendarTitle: 'इस्लामी कैलेंडर',
  calendarSubtitle: 'हिजरी महीने · मुबारक दिन',
  myProfileTitle: 'मेरी प्रोफ़ाइल',
  learnHubTitle: 'सीखें',
  learnHubSubtitle: 'क़ुरआन · हिफ़्ज़ · सीरत · शब्दावली',

  parentGateBadge: 'सुरक्षित पैरेंटल लॉक',
  parentSecurityLabel: 'सुरक्षा',
  parentTabOverview: 'सारांश',
  parentTabProfiles: 'बच्चे',
  parentTabSafety: 'सुरक्षा और पिन',
};

const HINGLISH_COPY: DeepUiCopy = {
  navLearn: 'Seekhein',
  brandSubtitle: 'Family Islamic Tarbiyah',
  modeAdult: 'Adult',
  modeKids: 'Kids',
  modeParent: 'Parent',
  soundOn: 'Sound On',
  soundMuted: 'Muted',
  savedOfflineFooter: 'Phone mein saved · Offline chalta hai',
  chooseLanguageTitle: 'Language Chunein',
  chooseLanguageSub: 'App menus, kitabein aur translations badlein',
  sidebarGroupCore: 'Core',
  sidebarGroupWorship: 'Ibadah',
  sidebarGroupLearn: 'Ilm & Tarbiyah',
  sidebarGroupTools: 'Tools',
  sidebarGroupSettings: 'Settings',
  sidebarQuranMushaf: 'Quran & Mushaf',
  sidebarQuranJournal: 'Meri Quran Diary',
  sidebarSalahGuides: 'Namaz & Guides',
  sidebarHifzStudio: 'Hifz Studio',
  sidebarIslamicLessons: 'Islamic Sabaq',
  sidebarIslamicBooks: 'Islamic Kitabein',
  sidebarDuasAdhkar: 'Duas & Adhkar',
  sidebarNames99: 'Allah ke 99 Naam',
  sidebarSeerahLibrary: 'Seerah Library',
  sidebarQuizzesVocab: 'Quizzes & Alfaaz',
  sidebarProgressStreaks: 'Meri Progress',
  sidebarQiblaCompass: 'Qibla Compass',
  sidebarTasbihCounter: 'Tasbih Counter',
  sidebarIslamicCalendar: 'Hijri Calendar',
  sidebarTasksSadaqah: 'Tasks & Sadaqah',
  sidebarProfile: 'Profile',
  sidebarMoreSettings: 'More & Settings',

  worshipSalah: 'Namaz',
  worshipQibla: 'Qibla',
  worshipTasbih: 'Tasbih',
  worshipCalendar: 'Calendar',

  ayahWord: 'Ayah',
  pagesWord: 'Pages',
  khatamComplete: 'Khatam Mukammal',
  dailyLabel: 'Rozana',
  versesWord: 'ayatein',
  hifzLabel: 'Hifz',
  ayahsWord: 'ayatein',
  continueReadingBtn: 'Padhna Jaari Rakhein',
  newKhatamBtn: 'Naya Khatam',
  openMushafBtn: 'Mushaf Kholein',
  markPagesDonePrefix: 'Done:',
  markPagesDoneSuffix: 'p',
  khatamPlannerTitle: "Khatam-ul-Qur'an Goal Planner",
  khatamPlannerSub: 'Apne hisaab se target set karein — koi din miss ho jaye toh plan khud adjust ho jata hai.',
  customKhatamTimeline: 'Apna Khatam Time',
  daysWord: 'Din',
  pagesPerDayWord: 'pages/din',
  saveGoalPrefix: 'Save:',
  saveGoalSuffix: 'Din ka Target',
  guiltFreeTitle: 'Aasaan Catch-Up:',
  resetKhatamBtn: 'Page 1 se Naya Khatam Shuru Karein',

  companionsHeading: 'Islamic Saathi',
  exploreMoreBtn: 'Aur Dekhein',
  companionFridayHub: 'Jummah Hub',
  companionFridayBadge: 'Jummah',
  companionCarDrive: 'Car Drive Mode',
  companionReminderCards: 'Reminder Cards',
  companionNames99: '99 Naam',
  companionSeerah: 'Seerah ﷺ',
  companionProphetsTree: 'Ambiya Tree',

  aiCoachEyebrow: '100% Free · AI Voice Coach',
  aiCoachHeading: 'Zabaani Tilawat & Tajweed Check',
  aiCoachDescDefault: 'Yaad se padhein — AI Harakat, Makhraj aur ghaltiyon par turant guide karega.',
  aiCoachCtaDefault: 'Free AI Voice Coach Shuru Karein',
  aiCoachPracticePrefix: 'Practice:',
  aiCoachPracticeSuffix: '',
  familyBarakahEyebrow: 'Aaj Ki Family Barakah',
  parentPartDone: 'Parent Hissa Done',
  markMyPartDone: 'Mera Hissa Done Karein',
  parentPartDoneSub: 'BarakAllahu feek!',
  markMyPartDoneSub: 'Aaj karne ke baad tap karein',
  questShort: 'Quest',
  familyGoalDone: 'Family goal poora',
  waitingOnChild: 'Bachche ka intezar',
  reviewBtn: 'Dekhein',
  openKidsWorldBtn: 'Kids World Kholein',
  childKidsWorldSuffix: ' ka Kids World',
  parentHubLabel: 'Parent Hub',

  featuredLearningBadge: 'Khaas Learning',
  top600Title: "Top 600 Qur'an Alfaaz",
  learnedLabel: 'Seekhe',
  continueLearningBtn: 'Seekhna Jaari Rakhein',
  startLearningBtn: 'Seekhna Shuru Karein',
  seeAllBtn: 'Sab Dekhein',
  sectionQuranLearning: 'Quran Seekhein',
  sectionIslamicKnowledge: 'Islamic Ilm',
  sectionSpecialLearning: 'Khaas Modules',
  tileHifzStudio: 'Hifz Studio',
  tileSurahMemo: 'Surah Hifz',
  tileQuranVocab: 'Quran Alfaaz',
  tileRecitationPractice: 'Tilawat Practice',
  tileIslamicLessons: 'Islamic Sabaq',
  tileQuizzes: 'Quizzes',
  tileSeerah: 'Seerah ﷺ',
  tileNames99: 'Allah ke 99 Naam',
  tileNewMuslim: 'New Muslim Guide',
  tileFridayHub: 'Jummah Hub',
  tileIslamicStories: 'Islamic Kahaniyan',
  tileProphetsTree: 'Ambiya ka Shajrah',
  journeyBannerTitle: 'Apna Ilmi Safar Jaari Rakhein',
  journeyBannerSub: 'Ilm aapko Allah ke qareeb laata hai',
  allQuranToolsTitle: 'Saare Quran Learning Tools',
  allQuranToolsSub: 'Hifz, alfaaz aur journal ki live progress',
  allSpecialToolsTitle: 'Khaas Modules aur Tarbiyah',
  allSpecialToolsSub: 'Pathways, kahaniyan, Duas, Zakat aur progress',

  dayStreakSuffix: '-din ki streak',
  kidsWorldPill: 'Kids World',
  themeSub: 'Adult, Kids aur Parent Hub sab par laagu',
  scriptTranslationVisible: 'Tarjuma dikh raha hai',
  scriptTranslationHidden: 'Tarjuma chhupa hai',
  hapticsSub: 'Tasbih aur checkoff par halka vibration',
  seniorModeSub: 'Buzurgon ke liye aasaan 4-button Home (Quran, Namaz, Duas, Tasbih)',
  parentHubRowSub: 'PIN-safe bachchon ke profiles aur screen time',
  kidsWorldRowSub: '10-min Tarbiyah plan, Noorani Qaida aur 49 kahaniyan',
  reciterSoundTitle: 'Qari aur Awaaz',
  offlineBackupTitle: 'Offline Downloads aur Backup',
  offlineBackupSub: 'Surahs, audio aur safe backup files manage karein',
  prayerRemindersTitle: 'Namaz Reminders & Status Bar',
  prayerRemindersSub: 'Rozana Azan alerts aur countdown bar',
  batteryGuardTitle: 'Azan Battery-Guard Setup',
  batteryGuardSub: 'Xiaomi, Samsung, Vivo aur Oppo par Fajr alarm rukne se bachayein',
  privacyAboutTitle: 'Authentic Sources & Privacy',
  privacyAboutSub: 'Zero ads · Zero tracking · 100% offline-first',
  badgeOn: 'On',
  badgeOff: 'Off',
  badgeMuted: 'Muted',
  badgeOpen: 'Kholein',
  badgeSwitch: 'Badlein',
  badgeOnDevice: 'Phone mein',
  badgeOptIn: 'Optional',
  badgeSetup: 'Setup',

  duasSubtitle: 'Hisn al-Muslim · Rozana ki Masnoon Duas',
  names99Subtitle: 'Asma ul-Husna · Tadabbur aur Hifz',
  seerahTitle: 'Seerah ﷺ',
  seerahSubtitle: 'Nabi Kareem ﷺ ki Zindagi aur Sunnat',
  quizzesSubtitle: 'Test • Soch • Ilm Mazboot Karein',
  myProgressTitle: 'Meri Progress',
  myProgressSubtitle: 'Istiqamat • Streaks • Milestones',
  qiblaTitle: 'Qibla',
  qiblaSubtitle: 'Kahin se bhi Kaaba ki sahi disha',
  tasbihTitle: 'Tasbih',
  tasbihSubtitle: 'Apna Dhikr ginein · Allah ko yaad karein',
  calendarTitle: 'Islamic Calendar',
  calendarSubtitle: 'Hijri Maheene · Mubarak Din',
  myProfileTitle: 'Meri Profile',
  learnHubTitle: 'Seekhein',
  learnHubSubtitle: 'Quran · Hifz · Seerah · Alfaaz',

  parentGateBadge: 'Safe Parental Lock',
  parentSecurityLabel: 'Security',
  parentTabOverview: 'Overview',
  parentTabProfiles: 'Bachche',
  parentTabSafety: 'Safety & PIN',
};

const AR_COPY: DeepUiCopy = {
  ...EN_COPY,
  navLearn: 'تعلّم',
  brandSubtitle: 'التعلم الإسلامي للأسرة',
  modeAdult: 'الكبار',
  modeKids: 'الأطفال',
  modeParent: 'الوالدان',
  soundOn: 'الصوت مفعل',
  soundMuted: 'صامت',
  savedOfflineFooter: 'محفوظ على جهازك · يعمل بدون إنترنت',
  chooseLanguageTitle: 'اختر اللغة',
  chooseLanguageSub: 'تغيير قوائم التطبيق والكتب والترجمات',
  worshipSalah: 'الصلاة',
  worshipQibla: 'القبلة',
  worshipTasbih: 'التسبيح',
  worshipCalendar: 'التقويم',
  ayahWord: 'آية',
  pagesWord: 'صفحات',
  khatamComplete: 'اكتملت الختمة',
  dailyLabel: 'اليومي',
  versesWord: 'آيات',
  hifzLabel: 'الحفظ',
  ayahsWord: 'آية',
  continueReadingBtn: 'متابعة التلاوة',
  newKhatamBtn: 'ختمة جديدة',
  openMushafBtn: 'افتح المصحف',
  markPagesDonePrefix: 'إتمام',
  markPagesDoneSuffix: 'ص',
  companionsHeading: 'رفقاء المسلم',
  exploreMoreBtn: 'استكشف المزيد',
  companionFridayHub: 'يوم الجمعة',
  companionFridayBadge: 'الجمعة',
  companionCarDrive: 'وضع القيادة',
  companionReminderCards: 'بطاقات تذكير',
  companionNames99: 'أسماء الله',
  companionSeerah: 'السيرة ﷺ',
  companionProphetsTree: 'شجرة الأنبياء',
  aiCoachEyebrow: 'مجاني 100% · مدرب التلاوة الذكي',
  aiCoachHeading: 'مراجعة الحفظ والتجويد بالصوت',
  aiCoachDescDefault: 'اتلُ غيباً وسيستمع المدرب للحركات والمخارج وينبهك للأخطاء.',
  aiCoachCtaDefault: 'ابدأ مدرب التلاوة المجاني',
  aiCoachPracticePrefix: 'تدرّب على',
  aiCoachPracticeSuffix: 'الآن',
  familyBarakahEyebrow: 'بركة الأسرة اليوم',
  parentPartDone: 'أتممت نصيبي',
  markMyPartDone: 'تحديد إنجازي اليوم',
  parentPartDoneSub: 'بارك الله فيك!',
  markMyPartDoneSub: 'اضغط بعد الإنجاز اليوم',
  openKidsWorldBtn: 'عالم الأطفال',
  parentHubLabel: 'ركن الوالدين',
  featuredLearningBadge: 'تعلم مميز',
  top600Title: 'أهم 600 كلمة في القرآن',
  learnedLabel: 'المتعلم',
  continueLearningBtn: 'متابعة التعلم',
  startLearningBtn: 'ابدأ التعلم',
  seeAllBtn: 'عرض الكل',
  sectionQuranLearning: 'تعلم القرآن',
  sectionIslamicKnowledge: 'المعرفة الإسلامية',
  sectionSpecialLearning: 'برامج خاصة',
  journeyBannerTitle: 'واصل رحلة طلب العلم',
  journeyBannerSub: 'العلم يقرّبك إلى الله تعالى',
  dayStreakSuffix: ' يوم متواصل',
  kidsWorldPill: 'عالم الأطفال',
  seerahTitle: 'السيرة النبوية ﷺ',
  seerahSubtitle: 'حياة النبي محمد ﷺ وسنته',
  myProgressTitle: 'تقدمي',
  qiblaTitle: 'القبلة',
  qiblaSubtitle: 'تحديد اتجاه الكعبة من أي مكان',
  tasbihTitle: 'التسبيح',
  tasbihSubtitle: 'اذكر الله وسبّح بحمده',
  calendarTitle: 'التقويم الهجري',
  calendarSubtitle: 'الأشهر القمرية والأيام المباركة',
  myProfileTitle: 'ملفي الشخصي',
  learnHubTitle: 'تعلّم',
  parentGateBadge: 'بوابة الوالدين الآمنة',
  parentTabOverview: 'نظرة عامة',
  parentTabProfiles: 'الأطفال',
  parentTabSafety: 'الأمان والرمز',
};

const PRAYER_NAMES_BY_LANG: Partial<Record<LanguageCode, Record<PrayerName, string>>> = {
  ur: {
    Fajr: 'فجر',
    Dhuhr: 'ظہر',
    Asr: 'عصر',
    Maghrib: 'مغرب',
    Isha: 'عشاء',
  },
  hi: {
    Fajr: 'फ़ज्र',
    Dhuhr: 'ज़ुहर',
    Asr: 'अस्र',
    Maghrib: 'मग़रिब',
    Isha: 'इशा',
  },
  ar: {
    Fajr: 'الفجر',
    Dhuhr: 'الظهر',
    Asr: 'العصر',
    Maghrib: 'المغرب',
    Isha: 'العشاء',
  },
  fa: {
    Fajr: 'صبح',
    Dhuhr: 'ظهر',
    Asr: 'عصر',
    Maghrib: 'مغرب',
    Isha: 'عشاء',
  },
  bn: {
    Fajr: 'ফজর',
    Dhuhr: 'যোহর',
    Asr: 'আসর',
    Maghrib: 'মাগরিব',
    Isha: 'এশা',
  },
  tr: {
    Fajr: 'İmsak',
    Dhuhr: 'Öğle',
    Asr: 'İkindi',
    Maghrib: 'Akşam',
    Isha: 'Yatsı',
  },
  id: {
    Fajr: 'Subuh',
    Dhuhr: 'Dzuhur',
    Asr: 'Ashar',
    Maghrib: 'Maghrib',
    Isha: 'Isya',
  },
};

export function localizePrayerName(name: PrayerName, lang: LanguageCode): string {
  return PRAYER_NAMES_BY_LANG[lang]?.[name] || name;
}

const DEEP_UI_MAP: Partial<Record<LanguageCode, DeepUiCopy>> = {
  en: EN_COPY,
  ur: UR_COPY,
  hi: HI_COPY,
  hinglish: HINGLISH_COPY,
  ar: AR_COPY,
  tr: {
    ...EN_COPY,
    navLearn: 'Öğren',
    worshipSalah: 'Namaz',
    worshipQibla: 'Kıble',
    worshipTasbih: 'Tesbih',
    worshipCalendar: 'Takvim',
    companionsHeading: 'İslami Rehberler',
    exploreMoreBtn: 'Daha Fazla',
    continueReadingBtn: 'Okumaya Devam',
    qiblaTitle: 'Kıble',
    tasbihTitle: 'Tesbih',
    calendarTitle: 'Hicri Takvim',
    myProfileTitle: 'Profilim',
    learnHubTitle: 'Öğren',
  },
  id: {
    ...EN_COPY,
    navLearn: 'Belajar',
    worshipSalah: 'Sholat',
    worshipQibla: 'Kiblat',
    worshipTasbih: 'Tasbih',
    worshipCalendar: 'Kalender',
    companionsHeading: 'Pendamping Islami',
    exploreMoreBtn: 'Jelajahi',
    continueReadingBtn: 'Lanjut Baca',
    qiblaTitle: 'Kiblat',
    tasbihTitle: 'Tasbih',
    calendarTitle: 'Kalender Hijriah',
    myProfileTitle: 'Profil Saya',
    learnHubTitle: 'Belajar',
  },
  bn: {
    ...EN_COPY,
    navLearn: 'শিখুন',
    worshipSalah: 'নামাজ',
    worshipQibla: 'কিবলা',
    worshipTasbih: 'তাসবীহ',
    worshipCalendar: 'ক্যালেন্ডার',
    companionsHeading: 'ইসলামিক সঙ্গী',
    exploreMoreBtn: 'আরও দেখুন',
    continueReadingBtn: 'পড়া চালিয়ে যান',
    qiblaTitle: 'কিবলা',
    tasbihTitle: 'তাসবীহ',
    calendarTitle: 'ইসলামিক ক্যালেন্ডার',
    myProfileTitle: 'আমার প্রোফাইল',
    learnHubTitle: 'শিখুন',
  },
  fa: {
    ...AR_COPY,
    navLearn: 'یادگیری',
    worshipSalah: 'نماز',
    worshipQibla: 'قبله',
    worshipTasbih: 'تسبیح',
    worshipCalendar: 'تقویم',
    continueReadingBtn: 'ادامه تلاوت',
    qiblaTitle: 'قبله‌نما',
    tasbihTitle: 'تسبیح',
    calendarTitle: 'تقویم هجری',
    myProfileTitle: 'پروفایل من',
    learnHubTitle: 'یادگیری',
  },
  fr: {
    ...EN_COPY,
    navLearn: 'Apprendre',
    worshipSalah: 'Prière',
    worshipQibla: 'Qibla',
    worshipTasbih: 'Tasbih',
    worshipCalendar: 'Calendrier',
    companionsHeading: 'Compagnons Islamiques',
    exploreMoreBtn: 'Explorer',
    continueReadingBtn: 'Continuer',
    qiblaTitle: 'Qibla',
    tasbihTitle: 'Tasbih',
    calendarTitle: 'Calendrier Hégirien',
    myProfileTitle: 'Mon Profil',
    learnHubTitle: 'Apprendre',
  },
  es: {
    ...EN_COPY,
    navLearn: 'Aprender',
    worshipSalah: 'Oración',
    worshipQibla: 'Qibla',
    worshipTasbih: 'Tasbih',
    worshipCalendar: 'Calendario',
    companionsHeading: 'Compañeros Islámicos',
    exploreMoreBtn: 'Explorar',
    continueReadingBtn: 'Continuar',
    qiblaTitle: 'Qibla',
    tasbihTitle: 'Tasbih',
    calendarTitle: 'Calendario Islámico',
    myProfileTitle: 'Mi Perfil',
    learnHubTitle: 'Aprender',
  },
};

export function getDeepUiCopy(lang: LanguageCode): DeepUiCopy {
  return DEEP_UI_MAP[lang] || EN_COPY;
}
