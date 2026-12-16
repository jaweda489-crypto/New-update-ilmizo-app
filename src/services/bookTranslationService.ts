/**
 * Multi-Language Islamic Books Translation & Caching Service
 * Supports all 11 Ilmizo app languages from SUPPORTED_LANGUAGES:
 * en, hi, hinglish, ar, ur, tr, id, bn, fa, fr, es
 */

import { LanguageCode } from '../types/ilmizo';
import { LanguageOption, SUPPORTED_LANGUAGES } from './translationService';
import { IslamicBookChapter, IslamicBookItem } from '../data/islamicBooksCatalog';

const BOOK_TRANSLATION_CACHE_KEY = 'ilmizo_book_translations_v1';

export interface TranslatedBookOverview {
  title: string;
  summary: string;
  sourceLabel: string;
  chapterTitles: string[];
  cachedAtIso: string;
  fromBuiltIn?: boolean;
}

export interface TranslatedBookChapter {
  bookTitle: string;
  title: string;
  quoteRef: string;
  paragraphs: string[];
  keyTakeaway: string;
  cachedAtIso: string;
  fromBuiltIn?: boolean;
}

export interface BookReaderUiLabels {
  libraryTitle: string;
  librarySubtitle: string;
  readingLanguage: string;
  chooseLanguageTitle: string;
  chooseLanguageHint: string;
  searchPlaceholder: string;
  allTab: string;
  savedTab: string;
  continueReading: string;
  recommendedStart: string;
  openBook: string;
  readChapter: string;
  chaptersHeading: string;
  keyReflection: string;
  personalNote: string;
  notePlaceholder: string;
  shareQuote: string;
  markComplete: string;
  completed: string;
  previous: string;
  next: string;
  completeAndNext: string;
  saveBook: string;
  savedBook: string;
  translatingLabel: string;
  translationRetry: string;
  translationFallbackNotice: string;
  backToBooks: string;
  backToBook: string;
}

export const BOOK_READER_UI_LABELS: Record<LanguageCode, BookReaderUiLabels> = {
  en: {
    libraryTitle: 'Islamic Books',
    librarySubtitle: 'Authentic classics in all 11 languages',
    readingLanguage: 'Language',
    chooseLanguageTitle: 'Choose Reading Language',
    chooseLanguageHint: 'Every book and chapter adapts to your selected language and saves offline.',
    searchPlaceholder: 'Search books, authors, or topics...',
    allTab: 'All',
    savedTab: 'Saved',
    continueReading: 'Continue Reading',
    recommendedStart: 'Recommended Start',
    openBook: 'Open Book',
    readChapter: 'Read Chapter',
    chaptersHeading: 'Chapters',
    keyReflection: 'Key Reflection',
    personalNote: 'Private Reflection Note',
    notePlaceholder: 'Write a personal takeaway or reminder from this book...',
    shareQuote: 'Share Quote',
    markComplete: 'Mark Complete',
    completed: 'Completed',
    previous: 'Previous',
    next: 'Next',
    completeAndNext: 'Complete & Next',
    saveBook: 'Save',
    savedBook: 'Saved',
    translatingLabel: 'Preparing book in your language...',
    translationRetry: 'Retry Translation',
    translationFallbackNotice: 'Showing English edition right now. Tap retry when connected to translate & save offline.',
    backToBooks: 'Books',
    backToBook: 'Chapters',
  },
  hi: {
    libraryTitle: 'इस्लामी किताबें',
    librarySubtitle: 'सभी 11 भाषाओं में प्रामाणिक किताबें',
    readingLanguage: 'भाषा',
    chooseLanguageTitle: 'पढ़ने की भाषा चुनें',
    chooseLanguageHint: 'हर किताब और अध्याय आपकी चुनी हुई भाषा में खुलता है और ऑफ़लाइन सेव रहता है।',
    searchPlaceholder: 'किताब, लेखक या विषय खोजें...',
    allTab: 'सभी',
    savedTab: 'सेव्ड',
    continueReading: 'पढ़ना जारी रखें',
    recommendedStart: 'शुरुआत के लिए खास',
    openBook: 'किताब खोलें',
    readChapter: 'अध्याय पढ़ें',
    chaptersHeading: 'अध्याय',
    keyReflection: 'मुख्य सीख',
    personalNote: 'अपना निजी नोट',
    notePlaceholder: 'इस किताब से मिली कोई खास बात या याददाश्त लिखें...',
    shareQuote: 'कोट्स शेयर करें',
    markComplete: 'पूरा हुआ',
    completed: 'पूरा हो गया',
    previous: 'पिछला',
    next: 'अगला',
    completeAndNext: 'पूरा करें और आगे बढ़ें',
    saveBook: 'सेव करें',
    savedBook: 'सेव्ड',
    translatingLabel: 'किताब आपकी भाषा में तैयार हो रही है...',
    translationRetry: 'दोबारा कोशिश करें',
    translationFallbackNotice: 'अभी अंग्रेज़ी संस्करण दिख रहा है। अनुवाद के लिए दोबारा कोशिश करें।',
    backToBooks: 'किताबें',
    backToBook: 'अध्याय',
  },
  hinglish: {
    libraryTitle: 'Islamic Books',
    librarySubtitle: 'Authentic kitabein sabhi 11 languages mein',
    readingLanguage: 'Language',
    chooseLanguageTitle: 'Padhne Ki Language Chunein',
    chooseLanguageHint: 'Har kitab aur chapter aapki pasand ki language mein milega aur offline save ho jayega.',
    searchPlaceholder: 'Kitab, author ya topic search karein...',
    allTab: 'Sabhi',
    savedTab: 'Saved',
    continueReading: 'Padhna Jaari Rakhein',
    recommendedStart: 'Shuru Karne Ke Liye',
    openBook: 'Kitab Kholein',
    readChapter: 'Chapter Padhein',
    chaptersHeading: 'Chapters',
    keyReflection: 'Aham Sabaq',
    personalNote: 'Apna Personal Note',
    notePlaceholder: 'Is kitab se mila koi khaas sabaq ya yaad-dihani likhein...',
    shareQuote: 'Quote Share Karein',
    markComplete: 'Complete Karein',
    completed: 'Completed',
    previous: 'Pichla',
    next: 'Agla',
    completeAndNext: 'Complete & Agla',
    saveBook: 'Save',
    savedBook: 'Saved',
    translatingLabel: 'Kitab aapki language mein taiyaar ho rahi hai...',
    translationRetry: 'Dobara Koshish Karein',
    translationFallbackNotice: 'Abhi English text dikh raha hai. Internet milne par Retry tap karke offline save kar lein.',
    backToBooks: 'Kitabein',
    backToBook: 'Chapters',
  },
  ur: {
    libraryTitle: 'اسلامی کتب خانہ',
    librarySubtitle: 'تمام 11 زبانوں میں مستند اسلامی کتابیں',
    readingLanguage: 'زبان',
    chooseLanguageTitle: 'مطالعہ کی زبان منتخب کریں',
    chooseLanguageHint: 'ہر کتاب اور باب آپ کی منتخب زبان میں کھلے گا اور آف لائن محفوظ رہے گا۔',
    searchPlaceholder: 'کتاب، مصنف یا موضوع تلاش کریں...',
    allTab: 'تمام',
    savedTab: 'محفوظ شدہ',
    continueReading: 'مطالعہ جاری رکھیں',
    recommendedStart: 'آغاز کے لیے بہترین',
    openBook: 'کتاب کھولیں',
    readChapter: 'باب پڑھیں',
    chaptersHeading: 'ابواب',
    keyReflection: 'اہم سبق',
    personalNote: 'ذاتی نوٹ',
    notePlaceholder: 'اس کتاب سے حاصل ہونے والا اہم سبق یہاں لکھیں...',
    shareQuote: 'اقتباس شیئر کریں',
    markComplete: 'مکمل کریں',
    completed: 'مکمل شدہ',
    previous: 'پچھلا',
    next: 'اگلا',
    completeAndNext: 'مکمل اور اگلا',
    saveBook: 'محفوظ کریں',
    savedBook: 'محفوظ شدہ',
    translatingLabel: 'کتاب آپ کی زبان میں تیار ہو رہی ہے...',
    translationRetry: 'دوبارہ کوشش کریں',
    translationFallbackNotice: 'اس وقت انگریزی متن دکھایا جا رہا ہے۔ ترجمہ محفوظ کرنے کے لیے دوبارہ کوشش کریں۔',
    backToBooks: 'کتب',
    backToBook: 'ابواب',
  },
  ar: {
    libraryTitle: 'المكتبة الإسلامية',
    librarySubtitle: 'كتب إسلامية موثوقة بجميع اللغات الـ11',
    readingLanguage: 'اللغة',
    chooseLanguageTitle: 'اختر لغة القراءة',
    chooseLanguageHint: 'كل كتاب وفصل يتوفر بلغتك المختارة ويُحفظ للقراءة دون إنترنت.',
    searchPlaceholder: 'ابحث عن كتاب أو مؤلف أو موضوع...',
    allTab: 'الكل',
    savedTab: 'المحفوظات',
    continueReading: 'متابعة القراءة',
    recommendedStart: 'بداية مقترحة',
    openBook: 'افتح الكتاب',
    readChapter: 'اقرأ الفصل',
    chaptersHeading: 'الفصول',
    keyReflection: 'فائدة وتدبر',
    personalNote: 'ملاحظتك الخاصة',
    notePlaceholder: 'اكتب فائدة أو خاطرة من هذا الكتاب...',
    shareQuote: 'مشاركة الاقتباس',
    markComplete: 'إتمام الفصل',
    completed: 'مكتمل',
    previous: 'السابق',
    next: 'التالي',
    completeAndNext: 'إتمام والتالي',
    saveBook: 'حفظ',
    savedBook: 'محفوظ',
    translatingLabel: 'جاري تجهيز الكتاب بلغتك...',
    translationRetry: 'إعادة المحاولة',
    translationFallbackNotice: 'يُعرض النص الأصلي حالياً. اضغط إعادة المحاولة للترجمة والحفظ دون إنترنت.',
    backToBooks: 'الكتب',
    backToBook: 'الفصول',
  },
  tr: {
    libraryTitle: 'İslami Kitaplar',
    librarySubtitle: 'Tüm 11 dilde seçkin İslami eserler',
    readingLanguage: 'Dil',
    chooseLanguageTitle: 'Okuma Dilini Seçin',
    chooseLanguageHint: 'Her kitap ve bölüm seçtiğiniz dilde hazırlanır ve çevrimdışı kaydedilir.',
    searchPlaceholder: 'Kitap, yazar veya konu arayın...',
    allTab: 'Tümü',
    savedTab: 'Kayıtlı',
    continueReading: 'Okumaya Devam Et',
    recommendedStart: 'Önerilen Başlangıç',
    openBook: 'Kitabı Aç',
    readChapter: 'Bölümü Oku',
    chaptersHeading: 'Bölümler',
    keyReflection: 'Temel Ders',
    personalNote: 'Kişisel Not',
    notePlaceholder: 'Bu kitaptan aldığınız önemli bir notu yazın...',
    shareQuote: 'Alıntıyı Paylaş',
    markComplete: 'Tamamlandı',
    completed: 'Tamamlandı',
    previous: 'Önceki',
    next: 'Sonraki',
    completeAndNext: 'Tamamla ve İlerle',
    saveBook: 'Kaydet',
    savedBook: 'Kayıtlı',
    translatingLabel: 'Kitap dilinizde hazırlanıyor...',
    translationRetry: 'Tekrar Dene',
    translationFallbackNotice: 'Şu anda İngilizce sürüm gösteriliyor. Çevirmek için tekrar deneyin.',
    backToBooks: 'Kitaplar',
    backToBook: 'Bölümler',
  },
  id: {
    libraryTitle: 'Buku Islami',
    librarySubtitle: 'Karya klasik autentik dalam 11 bahasa',
    readingLanguage: 'Bahasa',
    chooseLanguageTitle: 'Pilih Bahasa Bacaan',
    chooseLanguageHint: 'Setiap buku dan bab menyesuaikan bahasa pilihan Anda dan tersimpan offline.',
    searchPlaceholder: 'Cari buku, penulis, atau topik...',
    allTab: 'Semua',
    savedTab: 'Tersimpan',
    continueReading: 'Lanjutkan Membaca',
    recommendedStart: 'Pilihan Awal',
    openBook: 'Buka Buku',
    readChapter: 'Baca Bab',
    chaptersHeading: 'Daftar Bab',
    keyReflection: 'Hikmah Utama',
    personalNote: 'Catatan Pribadi',
    notePlaceholder: 'Tulis hikmah atau pengingat pribadi dari buku ini...',
    shareQuote: 'Bagikan Kutipan',
    markComplete: 'Selesai',
    completed: 'Selesai',
    previous: 'Sebelumnya',
    next: 'Berikutnya',
    completeAndNext: 'Selesai & Lanjut',
    saveBook: 'Simpan',
    savedBook: 'Tersimpan',
    translatingLabel: 'Menyiapkan buku dalam bahasa Anda...',
    translationRetry: 'Coba Lagi',
    translationFallbackNotice: 'Menampilkan edisi bahasa Inggris saat ini. Ketuk Coba Lagi untuk menerjemahkan.',
    backToBooks: 'Buku',
    backToBook: 'Bab',
  },
  bn: {
    libraryTitle: 'ইসলামিক বই',
    librarySubtitle: 'সব ১১টি ভাষায় নির্ভরযোগ্য ইসলামিক বই',
    readingLanguage: 'ভাষা',
    chooseLanguageTitle: 'পড়ার ভাষা নির্বাচন করুন',
    chooseLanguageHint: 'প্রতিটি বই ও অধ্যায় আপনার নির্বাচিত ভাষায় পড়া যাবে এবং অফলাইনে সংরক্ষিত থাকবে।',
    searchPlaceholder: 'বই, লেখক বা বিষয় খুঁজুন...',
    allTab: 'সব',
    savedTab: 'সংরক্ষিত',
    continueReading: 'পড়া চালিয়ে যান',
    recommendedStart: 'শুরুর জন্য সেরা',
    openBook: 'বই খুলুন',
    readChapter: 'অধ্যায় পড়ুন',
    chaptersHeading: 'অধ্যায়সমূহ',
    keyReflection: 'মূল শিক্ষা',
    personalNote: 'ব্যক্তিগত নোট',
    notePlaceholder: 'এই বই থেকে শেখা কোনো গুরুত্বপূর্ণ কথা লিখুন...',
    shareQuote: 'উক্তি শেয়ার করুন',
    markComplete: 'সম্পন্ন করুন',
    completed: 'সম্পন্ন',
    previous: 'পূর্ববর্তী',
    next: 'পরবর্তী',
    completeAndNext: 'সম্পন্ন ও পরবর্তী',
    saveBook: 'সংরক্ষণ',
    savedBook: 'সংরক্ষিত',
    translatingLabel: 'আপনার ভাষায় বই প্রস্তুত হচ্ছে...',
    translationRetry: 'আবার চেষ্টা করুন',
    translationFallbackNotice: 'বর্তমানে ইংরেজি সংস্করণ দেখানো হচ্ছে। অনুবাদের জন্য আবার চেষ্টা করুন।',
    backToBooks: 'বই',
    backToBook: 'অধ্যায়',
  },
  fa: {
    libraryTitle: 'کتابخانه اسلامی',
    librarySubtitle: 'کتاب‌های اصیل اسلامی به تمام ۱۱ زبان',
    readingLanguage: 'زبان',
    chooseLanguageTitle: 'انتخاب زبان مطالعه',
    chooseLanguageHint: 'همه کتاب‌ها و فصل‌ها به زبان انتخابی شما آماده شده و آفلاین ذخیره می‌شوند.',
    searchPlaceholder: 'جستجوی کتاب، نویسنده یا موضوع...',
    allTab: 'همه',
    savedTab: 'ذخیره‌شده',
    continueReading: 'ادامه مطالعه',
    recommendedStart: 'پیشنهاد شروع',
    openBook: 'باز کردن کتاب',
    readChapter: 'خواندن فصل',
    chaptersHeading: 'فصل‌ها',
    keyReflection: 'نکته کلیدی',
    personalNote: 'یادداشت شخصی',
    notePlaceholder: 'نکته یا یادآوری مهمی از این کتاب بنویسید...',
    shareQuote: 'اشتراک نقل‌قول',
    markComplete: 'تکمیل شد',
    completed: 'تکمیل‌شده',
    previous: 'قبلی',
    next: 'بعدی',
    completeAndNext: 'تکمیل و بعدی',
    saveBook: 'ذخیره',
    savedBook: 'ذخیره‌شده',
    translatingLabel: 'در حال آماده‌سازی کتاب به زبان شما...',
    translationRetry: 'تلاش مجدد',
    translationFallbackNotice: 'نسخه انگلیسی نمایش داده می‌شود. برای ترجمه دوباره تلاش کنید.',
    backToBooks: 'کتاب‌ها',
    backToBook: 'فصل‌ها',
  },
  fr: {
    libraryTitle: 'Livres Islamiques',
    librarySubtitle: 'Classiques authentiques en 11 langues',
    readingLanguage: 'Langue',
    chooseLanguageTitle: 'Choisir la langue de lecture',
    chooseLanguageHint: 'Chaque livre et chapitre s’adapte à votre langue et reste enregistré hors ligne.',
    searchPlaceholder: 'Rechercher un livre, auteur ou thème...',
    allTab: 'Tous',
    savedTab: 'Favoris',
    continueReading: 'Reprendre la lecture',
    recommendedStart: 'Lecture conseillée',
    openBook: 'Ouvrir le livre',
    readChapter: 'Lire le chapitre',
    chaptersHeading: 'Chapitres',
    keyReflection: 'Leçon clé',
    personalNote: 'Note personnelle',
    notePlaceholder: 'Écrivez une réflexion personnelle tirée de ce livre...',
    shareQuote: 'Partager la citation',
    markComplete: 'Terminer',
    completed: 'Terminé',
    previous: 'Précédent',
    next: 'Suivant',
    completeAndNext: 'Terminer & Suivant',
    saveBook: 'Enregistrer',
    savedBook: 'Enregistré',
    translatingLabel: 'Préparation du livre dans votre langue...',
    translationRetry: 'Réessayer',
    translationFallbackNotice: 'Affichage en anglais pour le moment. Réessayez pour traduire et enregistrer.',
    backToBooks: 'Livres',
    backToBook: 'Chapitres',
  },
  es: {
    libraryTitle: 'Libros Islámicos',
    librarySubtitle: 'Clásicos auténticos en los 11 idiomas',
    readingLanguage: 'Idioma',
    chooseLanguageTitle: 'Elegir idioma de lectura',
    chooseLanguageHint: 'Cada libro y capítulo se adapta a tu idioma elegido y se guarda sin conexión.',
    searchPlaceholder: 'Buscar libros, autores o temas...',
    allTab: 'Todos',
    savedTab: 'Guardados',
    continueReading: 'Seguir leyendo',
    recommendedStart: 'Lectura recomendada',
    openBook: 'Abrir libro',
    readChapter: 'Leer capítulo',
    chaptersHeading: 'Capítulos',
    keyReflection: 'Reflexión clave',
    personalNote: 'Nota personal',
    notePlaceholder: 'Escribe una enseñanza o recordatorio personal de este libro...',
    shareQuote: 'Compartir cita',
    markComplete: 'Completar',
    completed: 'Completado',
    previous: 'Anterior',
    next: 'Siguiente',
    completeAndNext: 'Completar y siguiente',
    saveBook: 'Guardar',
    savedBook: 'Guardado',
    translatingLabel: 'Preparando el libro en tu idioma...',
    translationRetry: 'Reintentar',
    translationFallbackNotice: 'Mostrando la edición en inglés por ahora. Pulsa Reintentar para traducir.',
    backToBooks: 'Libros',
    backToBook: 'Capítulos',
  },
};

export function getBookLanguageOption(code: LanguageCode): LanguageOption {
  return SUPPORTED_LANGUAGES.find((l) => l.code === code) || SUPPORTED_LANGUAGES[0];
}

export function getBookUiLabels(code: LanguageCode): BookReaderUiLabels {
  return BOOK_READER_UI_LABELS[code] || BOOK_READER_UI_LABELS.en;
}

/**
 * Built-in offline overviews for the 3 featured biographies & history classics
 * in Hinglish, Urdu, Hindi, and Arabic so switching is instant even offline.
 */
const BUILT_IN_BOOK_OVERVIEWS: Record<
  string,
  Partial<Record<LanguageCode, Omit<TranslatedBookOverview, 'cachedAtIso' | 'fromBuiltIn'>>>
> = {
  'sword-of-allah-khalid': {
    hinglish: {
      title: 'Sword of Allah: Khalid Bin Al-Waleed (RA)',
      summary:
        'A.I. Akram ki mashhoor tareekhi kitab jo Islam ke azeem sipah-salar Hazrat Khalid bin Waleed (RA) ki zindagi, 100+ jangon mein na-qabil-e-shikast hikmat-e-amali aur be-misal aajizi par mabni hai.',
      sourceLabel: 'A.I. Akram · Tareekhi Sawaneh-e-Hayat',
      chapterTitles: [
        'Makkah ke Shuruati Din aur Qubool-e-Islam',
        'Jang-e-Mutah aur "Sayfullah" (Allah ki Talwar) ka Laqab',
        'Fatah-e-Makkah, Hunayn aur Fitna-e-Irtidad ka Khatma',
        'Iraq ki Tez-Raftaar Muhim aur Jang-e-Zaat-us-Salasil',
        'Be-Aab Registan ka Safar aur Azeem Jang-e-Yarmouk',
        'Aajizi ki Intiha: Sipah-Salari se Alaihdagi aur Aakhri Paigham',
      ],
    },
    ur: {
      title: 'سیف اللہ: حضرت خالد بن ولید رضی اللہ عنہ',
      summary:
        'اے آئی اکرم کی شہرہ آفاق سوانح حیات جو اسلام کے عظیم ترین سپہ سالار حضرت خالد بن ولید رضی اللہ عنہ کی عسکری ذہانت، سو سے زائد معرکوں اور بے مثال عاجزی کو بیان کرتی ہے۔',
      sourceLabel: 'اے آئی اکرم · تاریخی سوانح حیات',
      chapterTitles: [
        'مکہ کے ابتدائی ایام اور قبولِ اسلام کا موڑ',
        'غزوہ مؤتہ اور سیف اللہ (اللہ کی تلوار) کا لقب',
        'فتح مکہ، حنین اور فتنہ ارتداد کا خاتمہ',
        'عراق کی برق رفتار مہم اور جنگِ ذات السلاسل',
        'بے آب صحرا کا عبور اور عظیم معرکہ یرموک',
        'عاجزی کی معراج: سپہ سالاری سے معزولی اور آخری وصیت',
      ],
    },
    hi: {
      title: 'अल्लाह की तलवार: हज़रत ख़ालिद बिन वलीद (रज़ि.)',
      summary:
        'ए.आई. अकरम की प्रसिद्ध जीवनी जो इस्लाम के अजेय सेनापति हज़रत ख़ालिद बिन वलीद (रज़ि.) की युद्ध-कला, 100 से अधिक युद्धों की रणनीतियों और अद्वितीय विनम्रता को दर्शाती है।',
      sourceLabel: 'ए.आई. अकरम · ऐतिहासिक जीवनी',
      chapterTitles: [
        'मक्का के शुरुआती वर्ष और इस्लाम स्वीकार करने का मोड़',
        'मूता का युद्ध और "सैफ़ुल्लाह" (अल्लाह की तलवार) की उपाधि',
        'मक्का की विजय, हुनैन और रिद्दा युद्ध',
        'इराक़ का तेज़ अभियान और ज़ात-उस-सलासिल का युद्ध',
        'जलहीन मरुस्थल की यात्रा और यर्मूक का महायुद्ध',
        'विनम्रता की पराकाष्ठा: पद त्याग और अंतिम विरासत',
      ],
    },
    ar: {
      title: 'سيف الله المسلول: خالد بن الوليد رضي الله عنه',
      summary:
        'دراسة تاريخية وسيرة شاملة لأعظم قادة التاريخ الإسلامي، الصحابي الجليل خالد بن الوليد رضي الله عنه، وعبقريته العسكرية وتواضعه الفريد.',
      sourceLabel: 'أ. إ. أكرم · سيرة تاريخية وعسكرية',
      chapterTitles: [
        'النشأة في مكة ونقطة التحول إلى الإسلام',
        'غزوة مؤتة ولقب سيف الله المسلول',
        'فتح مكة وحنين وحروب الردة',
        'حملة العراق الخاطفة ومعركة ذات السلاسل',
        'عبور الصحراء المقفرة ومعركة اليرموك الخالدة',
        'قمة التواضع: العزل عن القيادة والوصية الأخيرة',
      ],
    },
  },
  'tareekh-se-sabaq-israr': {
    hinglish: {
      title: 'Tareekh Se Sabaq',
      summary:
        'Dr. Israr Ahmed ki fikr-angez kitab jo do Muslim qaumon ke maazi, haal aur mustaqbil par Quran ki roshni mein gahri soch aur tafakkur pesh karti hai.',
      sourceLabel: 'Dr. Israr Ahmed · Maazi, Haal aur Mustaqbil par Tafakkur',
      chapterTitles: [
        'Quran mein Tareekh ki Ahmiyat aur Qaumon ke Urooj-o-Zawal ka Qanoon',
        'Do Muslim Qaumein: Maazi ki Azmat aur Faisla-Kun Mor',
        'Zawal ki Asal Wajuhat: Quran se Doori aur Aapsi Inteshar',
        'Haal ka Bohran: Zehn ki Ghulami aur Shanakht ki Kashmakash',
        'Tajdeed-o-Ihya ka Rasta: Quranic Shaoor aur Tazkiyah ki Wapsi',
        'Mustaqbil ki Umeed: Aaj ke Naujawan aur Gharane ki Zimmedari',
      ],
    },
    ur: {
      title: 'تاریخ سے سبق',
      summary:
        'ڈاکٹر اسرار احمد کی فکر انگیز تصنیف جو دو مسلم قوموں کے ماضی، حال اور مستقبل پر قرآن کی روشنی میں گہری سوچ اور تفکر پیش کرتی ہے۔',
      sourceLabel: 'ڈاکٹر اسرار احمد · ماضی، حال اور مستقبل پر تفکر',
      chapterTitles: [
        'قرآن میں تاریخ کی اہمیت اور قوموں کے عروج و زوال کا قانون',
        'دو مسلم قومیں: ماضی کی عظمت اور فیصلہ کن موڑ',
        'زوال کے اصل اسباب: قرآن سے دوری اور باہمی انتشار',
        'دورِ حاضر کا بحران: فکری غلامی اور شناخت کی کشمکش',
        'احیائے امت کا لائحہ عمل: قرآنی شعور اور تزکیہ نفس',
        'مستقبل کی امید: آج کے نوجوان اور خاندان کی ذمہ داری',
      ],
    },
    hi: {
      title: 'तारीख़ से सबक़ (इतिहास से सीख)',
      summary:
        'डॉ. इसरार अहमद की विचारोत्तेजक पुस्तक जो दो मुस्लिम क़ौमों के अतीत, वर्तमान और भविष्य पर क़ुरआन की रोशनी में गहरा चिंतन प्रस्तुत करती है।',
      sourceLabel: 'डॉ. इसरार अहमद · अतीत, वर्तमान और भविष्य पर चिंतन',
      chapterTitles: [
        'क़ुरआन में इतिहास का महत्व और राष्ट्रों के उत्थान-पतन का नियम',
        'दो मुस्लिम क़ौमें: अतीत का गौरव और निर्णायक मोड़',
        'पतन की असली जड़ें: क़ुरआन से दूरी और आपसी विभाजन',
        'वर्तमान का संकट: बौद्धिक चुनौती और पहचान का प्रश्न',
        'पुनर्जागरण का मार्ग: क़ुरआनी चेतना और आत्म-शुद्धि',
        'भविष्य की आशा: आज के युवाओं और परिवारों की ज़िम्मेदारी',
      ],
    },
    ar: {
      title: 'دروس من التاريخ الإسلامي',
      summary:
        'قراءة فكرية عميقة للدكتور إسرار أحمد حول ماضي وحاضر ومستقبل الأمة الإسلامية في ضوء سنن القرآن الكريم في نهوض الأمم وسقوطها.',
      sourceLabel: 'د. إسرار أحمد · تأملات في التاريخ والنهضة',
      chapterTitles: [
        'سنن الله في الأمم ومكانة التاريخ في القرآن',
        'قراءة في ماضي الأمة ومفاتيح العزة والتمكين',
        'جذور التراجع: هجر القرآن والانقسام الداخلي',
        'أزمة الحاضر وصراع الهوية الفكرية',
        'خارطة النهضة: العودة إلى الوعي القرآني والتزكية',
        'نظرة إلى المستقبل: الأمل والمسؤولية العملية',
      ],
    },
  },
  'seerat-e-umar-sallabi': {
    hinglish: {
      title: 'Seerat-e-Umar Ibn Al-Khattab (RA)',
      summary:
        'Dr. Ali Muhammad As-Sallabi ki mustanad kitab jo Islam ke doosre Khalifah Hazrat Umar Farooq (RA) ki zindagi, insaf-pasandi, riyasati nizam aur virasat ko tafseel se bayan karti hai.',
      sourceLabel: 'Dr. Ali Muhammad As-Sallabi · Doosre Khalifah ki Sawaneh',
      chapterTitles: [
        'Sakht Mukhalifat se Al-Faruq Banne ka Safar',
        'Madinah mein Nabi ﷺ ke Rafeeq aur Azeem Mashir',
        'Ameer-ul-Momineen ki Khilafat aur Khauf-e-Khuda',
        'Raat ke Gasht, Bayt-ul-Maal aur Adl-e-Farooqi ke Idare',
        'Fatah-e-Bayt-ul-Maqdis aur Ahd-Nama-e-Umar (RA)',
        'Aam-ur-Ramadah (Qaht ka Saal), Shahadat aur La-Zawal Virasat',
      ],
    },
    ur: {
      title: 'سیرتِ عمر بن خطاب رضی اللہ عنہ',
      summary:
        'ڈاکٹر علی محمد الصلابی کی مستند کتاب جو اسلام کے دوسرے خلیفہ راشد امیر المومنین حضرت عمر فاروق رضی اللہ عنہ کی حیات، عدل و انصاف اور عظیم ریاستی نظام کو بیان کرتی ہے۔',
      sourceLabel: 'ڈاکٹر علی محمد الصلابی · خلیفہ ثانی کی سوانح حیات',
      chapterTitles: [
        'شدید مخالفت سے الفاروق بننے کا ایمان افروز سفر',
        'مدینہ منورہ میں رفاقتِ نبوی ﷺ اور بصیرت افروز مشورے',
        'منصبِ خلافت اور اللہ کے حضور جواب دہی کا خوف',
        'راتوں کے گشت، بیت المال اور عدلِ فاروقی کے ادارے',
        'فتحِ بیت المقدس اور تاریخی عہد نامہ عمری',
        'عام الرمادہ (قحط سالی)، شہادت اور لازوال وراثت',
      ],
    },
    hi: {
      title: 'सीरत-ए-उमर इब्न अल-ख़त्ताब (रज़ि.)',
      summary:
        'डॉ. अली मुहम्मद अस-सल्लाबी की प्रामाणिक जीवनी जो इस्लाम के दूसरे ख़लीफ़ा हज़रत उमर फ़ारूक़ (रज़ि.) के जीवन, न्याय-व्यवस्था और अमर विरासत का विस्तृत वर्णन करती है।',
      sourceLabel: 'डॉ. अली मुहम्मद अस-सल्लाबी · दूसरे ख़लीफ़ा की जीवनी',
      chapterTitles: [
        'कट्टर विरोध से "अल-फ़ारूक़" बनने की यात्रा',
        'मदीना में नबी ﷺ के साथी और दूरदर्शी सलाहकार',
        'अमीरुल मोमिनीन की ख़िलाफ़त और जवाबदेही का भय',
        'रात्रि गश्त, बैतुल-माल और संस्थागत न्याय व्यवस्था',
        'यरूशलेम (बैतुल-मक़दिस) की विजय और उमर का शांति समझौता',
        'अकाल का वर्ष (रमादा), शहादत और अमर विरासत',
      ],
    },
    ar: {
      title: 'سيرة أمير المؤمنين عمر بن الخطاب رضي الله عنه',
      summary:
        'دراسة تاريخية شاملة للدكتور علي محمد الصلابي عن حياة الخليفة الراشد الثاني عمر بن الخطاب رضي الله عنه، وعدله ومؤسسات دولته وإرثه الخالد.',
      sourceLabel: 'د. علي محمد الصلابي · سيرة الخليفة الراشد الثاني',
      chapterTitles: [
        'من الشدة في الجاهلية إلى إسلام الفاروق',
        'صحبة النبي ﷺ والمشورة في المدينة المنورة',
        'تولي الخلافة واستشعار عظم المسؤولية أمام الله',
        'العسس الليلي وبناء مؤسسات العدل وبيت المال',
        'فتح بيت المقدس والعهدة العمرية الخالدة',
        'عام الرمادة والاستشهاد والإرث الإنساني الخالد',
      ],
    },
  },
};

interface TranslationCacheStore {
  overviews: Record<string, TranslatedBookOverview>;
  chapters: Record<string, TranslatedBookChapter>;
}

function loadTranslationCache(): TranslationCacheStore {
  if (typeof localStorage === 'undefined') {
    return { overviews: {}, chapters: {} };
  }
  try {
    const raw = localStorage.getItem(BOOK_TRANSLATION_CACHE_KEY);
    if (!raw) return { overviews: {}, chapters: {} };
    const parsed = JSON.parse(raw) as Partial<TranslationCacheStore>;
    return {
      overviews: parsed.overviews && typeof parsed.overviews === 'object' ? parsed.overviews : {},
      chapters: parsed.chapters && typeof parsed.chapters === 'object' ? parsed.chapters : {},
    };
  } catch {
    return { overviews: {}, chapters: {} };
  }
}

function persistTranslationCache(store: TranslationCacheStore): void {
  if (typeof localStorage === 'undefined') return;
  try {
    localStorage.setItem(BOOK_TRANSLATION_CACHE_KEY, JSON.stringify(store));
  } catch {
    // Ignore storage quota overflow cleanly
  }
}

export function getCachedBookOverview(
  bookId: string,
  language: LanguageCode
): TranslatedBookOverview | null {
  if (language === 'en') return null;
  const cache = loadTranslationCache();
  const key = `${bookId}:${language}`;
  if (cache.overviews[key]) {
    return cache.overviews[key];
  }
  const builtIn = BUILT_IN_BOOK_OVERVIEWS[bookId]?.[language];
  if (builtIn) {
    return {
      ...builtIn,
      cachedAtIso: '2026-01-01T00:00:00.000Z',
      fromBuiltIn: true,
    };
  }
  return null;
}

export interface AppShellLocaleLabels {
  settingsTitle: string;
  settingsSubtitle: string;
  accountGroup: string;
  editProfileTitle: string;
  editProfileSub: string;
  myProgressTitle: string;
  myProgressSub: string;
  personalizePlanTitle: string;
  personalizePlanSub: string;
  appearanceGroup: string;
  themeLabel: string;
  languageTitle: string;
  languageSub: string;
  languageSheetTitle: string;
  scriptFontTitle: string;
  hapticsTitle: string;
  seniorModeTitle: string;
  familyGroup: string;
  offlineGroup: string;
  notificationsGroup: string;
  privacyGroup: string;
  languageChangedToast: string;
  // Adult Home short labels
  greetingLine: string;
  nextPrayerLabel: string;
  todaysPrayerTimes: string;
  kidsBtn: string;
  todaysQuranBadge: string;
  shortcutQibla: string;
  shortcutTasbih: string;
  shortcutTop600: string;
  shortcutBooks: string;
}

export const APP_SHELL_LOCALE_LABELS: Record<LanguageCode, AppShellLocaleLabels> = {
  en: {
    settingsTitle: 'More & Settings',
    settingsSubtitle: 'Personalize · Offline · Family',
    accountGroup: 'Account',
    editProfileTitle: 'Edit Profile & Location',
    editProfileSub: 'Name, city, prayer region & preferences',
    myProgressTitle: 'My Learning Progress',
    myProgressSub: 'Streaks, lessons completed & Hifz milestones',
    personalizePlanTitle: 'Personalize 7-Day Plan',
    personalizePlanSub: 'Update daily goals and reading focus',
    appearanceGroup: 'Appearance',
    themeLabel: 'Theme',
    languageTitle: 'Language',
    languageSub: 'Menus, books, stories & translations',
    languageSheetTitle: 'Language & Translation',
    scriptFontTitle: 'Arabic Script & Font Size',
    hapticsTitle: 'Haptics & Motion',
    seniorModeTitle: 'Senior / Simple Mode',
    familyGroup: 'Family',
    offlineGroup: 'Offline & Storage',
    notificationsGroup: 'Notifications',
    privacyGroup: 'Privacy & About',
    languageChangedToast: 'Language changed to',
    greetingLine: 'Assalamu Alaikum,',
    nextPrayerLabel: 'Next Prayer',
    todaysPrayerTimes: "Today's Prayer Times",
    kidsBtn: 'Kids',
    todaysQuranBadge: "Today's Qur'an",
    shortcutQibla: 'Qibla',
    shortcutTasbih: 'Tasbih',
    shortcutTop600: 'Top 600',
    shortcutBooks: 'Books',
  },
  hi: {
    settingsTitle: 'अधिक और सेटिंग्स',
    settingsSubtitle: 'व्यक्तिगत · ऑफ़लाइन · परिवार',
    accountGroup: 'खाता',
    editProfileTitle: 'प्रोफ़ाइल और स्थान बदलें',
    editProfileSub: 'नाम, शहर, नमाज़ क्षेत्र और प्राथमिकताएं',
    myProgressTitle: 'मेरी सीखने की प्रगति',
    myProgressSub: 'स्ट्रीक, पूरे पाठ और हिफ़्ज़ लक्ष्य',
    personalizePlanTitle: '7-दिवसीय योजना बदलें',
    personalizePlanSub: 'दैनिक लक्ष्य और पढ़ने का समय अपडेट करें',
    appearanceGroup: 'रूप और भाषा',
    themeLabel: 'थीम',
    languageTitle: 'भाषा',
    languageSub: 'मेनू, किताबें, कहानियां और अनुवाद',
    languageSheetTitle: 'भाषा और अनुवाद चुनें',
    scriptFontTitle: 'अरबी लिपि और फ़ॉन्ट आकार',
    hapticsTitle: 'हैप्टिक्स और एनीमेशन',
    seniorModeTitle: 'सरल / सीनियर मोड',
    familyGroup: 'परिवार',
    offlineGroup: 'ऑफ़लाइन और स्टोरेज',
    notificationsGroup: 'सूचनाएं और अज़ान',
    privacyGroup: 'गोपनीयता और जानकारी',
    languageChangedToast: 'भाषा बदल दी गई:',
    greetingLine: 'अस्सलामु अलैकुम,',
    nextPrayerLabel: 'अगली नमाज़',
    todaysPrayerTimes: 'आज के नमाज़ का समय',
    kidsBtn: 'बच्चे',
    todaysQuranBadge: 'आज का क़ुरआन',
    shortcutQibla: 'क़िबला',
    shortcutTasbih: 'तस्बीह',
    shortcutTop600: 'टॉप 600',
    shortcutBooks: 'किताबें',
  },
  hinglish: {
    settingsTitle: 'More & Settings',
    settingsSubtitle: 'Personalize · Offline · Family',
    accountGroup: 'Account',
    editProfileTitle: 'Profile & Shehar Badlein',
    editProfileSub: 'Naam, city, namaz time aur settings',
    myProgressTitle: 'Meri Learning Progress',
    myProgressSub: 'Streaks, lessons aur Hifz milestones',
    personalizePlanTitle: '7-Din Ka Plan Update Karein',
    personalizePlanSub: 'Rozana target aur reading focus badlein',
    appearanceGroup: 'Theme aur Language',
    themeLabel: 'Theme',
    languageTitle: 'Language (Zuban)',
    languageSub: 'Menus, kitabein, stories aur translations',
    languageSheetTitle: 'Language Chunein',
    scriptFontTitle: 'Arabic Script aur Font Size',
    hapticsTitle: 'Haptics aur Motion',
    seniorModeTitle: 'Simple / Senior Mode',
    familyGroup: 'Family aur Bachche',
    offlineGroup: 'Offline aur Storage',
    notificationsGroup: 'Azan aur Notifications',
    privacyGroup: 'Privacy aur Jaankari',
    languageChangedToast: 'Language change ho gayi:',
    greetingLine: 'Assalamu Alaikum,',
    nextPrayerLabel: 'Agli Namaz',
    todaysPrayerTimes: 'Aaj Ke Namaz Waqt',
    kidsBtn: 'Kids',
    todaysQuranBadge: "Aaj Ka Qur'an",
    shortcutQibla: 'Qibla',
    shortcutTasbih: 'Tasbih',
    shortcutTop600: 'Top 600',
    shortcutBooks: 'Kitabein',
  },
  ur: {
    settingsTitle: 'مزید اور ترتیبات',
    settingsSubtitle: 'ذاتی ترتیبات · آف لائن · خاندان',
    accountGroup: 'اکاؤنٹ',
    editProfileTitle: 'پروفائل اور شہر تبدیل کریں',
    editProfileSub: 'نام، شہر، اوقاتِ نماز اور ترجیحات',
    myProgressTitle: 'میری تعلیمی پیش رفت',
    myProgressSub: 'تسلسل، مکمل اسباق اور حفظ',
    personalizePlanTitle: '7 روزہ پلان تبدیل کریں',
    personalizePlanSub: 'روزانہ اہداف اور مطالعہ اپ ڈیٹ کریں',
    appearanceGroup: 'ظاہری شکل اور زبان',
    themeLabel: 'تھیم',
    languageTitle: 'زبان',
    languageSub: 'مینو، کتابیں، کہانیاں اور تراجم',
    languageSheetTitle: 'زبان اور ترجمہ منتخب کریں',
    scriptFontTitle: 'عربی رسم الخط اور فونٹ سائز',
    hapticsTitle: 'ہپٹکس اور حرکت',
    seniorModeTitle: 'سادہ / سینئر موڈ',
    familyGroup: 'خاندان',
    offlineGroup: 'آف لائن اور اسٹوریج',
    notificationsGroup: 'اطلاعات اور اذان',
    privacyGroup: 'رازداری اور تعارف',
    languageChangedToast: 'زبان تبدیل ہو گئی:',
    greetingLine: 'السلام علیکم،',
    nextPrayerLabel: 'اگلی نماز',
    todaysPrayerTimes: 'آج کے اوقاتِ نماز',
    kidsBtn: 'بچے',
    todaysQuranBadge: 'آج کا قرآن',
    shortcutQibla: 'قبلہ',
    shortcutTasbih: 'تسبیح',
    shortcutTop600: 'ٹاپ 600',
    shortcutBooks: 'کتب',
  },
  ar: {
    settingsTitle: 'المزيد والإعدادات',
    settingsSubtitle: 'تخصيص · بدون إنترنت · العائلة',
    accountGroup: 'الحساب',
    editProfileTitle: 'تعديل الملف والموقع',
    editProfileSub: 'الاسم، المدينة، ومواقيت الصلاة',
    myProgressTitle: 'تقدمي في التعلم',
    myProgressSub: 'السلاسل، الدروس المكتملة والحفظ',
    personalizePlanTitle: 'تخصيص خطة 7 أيام',
    personalizePlanSub: 'تحديث الأهداف اليومية والتركيز',
    appearanceGroup: 'المظهر واللغة',
    themeLabel: 'السمة',
    languageTitle: 'اللغة',
    languageSub: 'القوائم والكتب والقصص والترجمات',
    languageSheetTitle: 'اختر اللغة والترجمة',
    scriptFontTitle: 'الخط العربي وحجم النص',
    hapticsTitle: 'الاهتزاز والحركة',
    seniorModeTitle: 'الوضع البسيط / لكبار السن',
    familyGroup: 'العائلة',
    offlineGroup: 'التنزيلات والتخزين',
    notificationsGroup: 'التنبيهات والأذان',
    privacyGroup: 'الخصوصية وحول التطبيق',
    languageChangedToast: 'تم تغيير اللغة إلى:',
    greetingLine: 'السلام عليكم،',
    nextPrayerLabel: 'الصلاة القادمة',
    todaysPrayerTimes: 'مواقيت صلاة اليوم',
    kidsBtn: 'الأطفال',
    todaysQuranBadge: 'قرآن اليوم',
    shortcutQibla: 'القبلة',
    shortcutTasbih: 'التسبيح',
    shortcutTop600: 'أهم 600',
    shortcutBooks: 'الكتب',
  },
  tr: {
    settingsTitle: 'Diğer ve Ayarlar',
    settingsSubtitle: 'Kişiselleştir · Çevrimdışı · Aile',
    accountGroup: 'Hesap',
    editProfileTitle: 'Profil ve Konum',
    editProfileSub: 'İsim, şehir ve namaz vakitleri',
    myProgressTitle: 'Öğrenme İlerlemem',
    myProgressSub: 'Seriler, tamamlanan dersler ve ezber',
    personalizePlanTitle: '7 Günlük Planı Güncelle',
    personalizePlanSub: 'Günlük hedefleri ve okumayı düzenle',
    appearanceGroup: 'Görünüm ve Dil',
    themeLabel: 'Tema',
    languageTitle: 'Dil',
    languageSub: 'Menüler, kitaplar, hikayeler ve çeviriler',
    languageSheetTitle: 'Dil Seçin',
    scriptFontTitle: 'Arapça Yazı ve Boyut',
    hapticsTitle: 'Titreşim ve Hareket',
    seniorModeTitle: 'Sade / Büyük Yazı Modu',
    familyGroup: 'Aile',
    offlineGroup: 'Çevrimdışı ve Depolama',
    notificationsGroup: 'Bildirimler ve Ezan',
    privacyGroup: 'Gizlilik ve Hakkında',
    languageChangedToast: 'Dil değiştirildi:',
    greetingLine: 'Esselamu Aleykum,',
    nextPrayerLabel: 'Sonraki Namaz',
    todaysPrayerTimes: 'Bugünkü Namaz Vakitleri',
    kidsBtn: 'Çocuklar',
    todaysQuranBadge: 'Bugünün Kur’anı',
    shortcutQibla: 'Kıble',
    shortcutTasbih: 'Tesbih',
    shortcutTop600: 'İlk 600',
    shortcutBooks: 'Kitaplar',
  },
  id: {
    settingsTitle: 'Lainnya & Pengaturan',
    settingsSubtitle: 'Personalisasi · Offline · Keluarga',
    accountGroup: 'Akun',
    editProfileTitle: 'Edit Profil & Lokasi',
    editProfileSub: 'Nama, kota, jadwal sholat & preferensi',
    myProgressTitle: 'Progres Belajar Saya',
    myProgressSub: 'Streak, pelajaran selesai & hafalan',
    personalizePlanTitle: 'Atur Rencana 7 Hari',
    personalizePlanSub: 'Perbarui target harian dan fokus bacaan',
    appearanceGroup: 'Tampilan & Bahasa',
    themeLabel: 'Tema',
    languageTitle: 'Bahasa',
    languageSub: 'Menu, buku, kisah & terjemahan',
    languageSheetTitle: 'Pilih Bahasa',
    scriptFontTitle: 'Mushaf & Ukuran Huruf',
    hapticsTitle: 'Getar & Animasi',
    seniorModeTitle: 'Mode Sederhana / Lansia',
    familyGroup: 'Keluarga',
    offlineGroup: 'Offline & Penyimpanan',
    notificationsGroup: 'Notifikasi & Adzan',
    privacyGroup: 'Privasi & Tentang',
    languageChangedToast: 'Bahasa diubah ke:',
    greetingLine: 'Assalamu Alaikum,',
    nextPrayerLabel: 'Sholat Berikutnya',
    todaysPrayerTimes: 'Jadwal Sholat Hari Ini',
    kidsBtn: 'Anak',
    todaysQuranBadge: 'Al-Qur’an Hari Ini',
    shortcutQibla: 'Kiblat',
    shortcutTasbih: 'Tasbih',
    shortcutTop600: 'Top 600',
    shortcutBooks: 'Buku',
  },
  bn: {
    settingsTitle: 'আরও এবং সেটিংস',
    settingsSubtitle: 'ব্যক্তিগত · অফলাইন · পরিবার',
    accountGroup: 'অ্যাকাউন্ট',
    editProfileTitle: 'প্রোফাইল ও অবস্থান পরিবর্তন',
    editProfileSub: 'নাম, শহর ও নামাজের সময়সূচী',
    myProgressTitle: 'আমার শেখার অগ্রগতি',
    myProgressSub: 'স্ট্রিক, সম্পন্ন পাঠ ও হিফজ',
    personalizePlanTitle: '৭ দিনের পরিকল্পনা আপডেট',
    personalizePlanSub: 'দৈনিক লক্ষ্য ও পড়ার সময় পরিবর্তন',
    appearanceGroup: 'থিম ও ভাষা',
    themeLabel: 'থিম',
    languageTitle: 'ভাষা',
    languageSub: 'মেনু, বই, গল্প এবং অনুবাদ',
    languageSheetTitle: 'ভাষা নির্বাচন করুন',
    scriptFontTitle: 'আরবি লিপি ও ফন্টের আকার',
    hapticsTitle: 'হ্যাপটিকস ও অ্যানিমেশন',
    seniorModeTitle: 'সহজ / সিনিয়র মোড',
    familyGroup: 'পরিবার',
    offlineGroup: 'অফলাইন ও স্টোরেজ',
    notificationsGroup: 'নোটিফিকেশন ও আজান',
    privacyGroup: 'গোপনীয়তা ও তথ্য',
    languageChangedToast: 'ভাষা পরিবর্তন হয়েছে:',
    greetingLine: 'আসসালামু আলাইকুম,',
    nextPrayerLabel: 'পরবর্তী নামাজ',
    todaysPrayerTimes: 'আজকের নামাজের সময়',
    kidsBtn: 'শিশু',
    todaysQuranBadge: 'আজকের কুরআন',
    shortcutQibla: 'কিবলা',
    shortcutTasbih: 'তাসবীহ',
    shortcutTop600: 'টপ ৬০০',
    shortcutBooks: 'বই',
  },
  fa: {
    settingsTitle: 'بیشتر و تنظیمات',
    settingsSubtitle: 'شخصی‌سازی · آفلاین · خانواده',
    accountGroup: 'حساب کاربری',
    editProfileTitle: 'ویرایش پروفایل و شهر',
    editProfileSub: 'نام، شهر و اوقات شرعی',
    myProgressTitle: 'پیشرفت یادگیری من',
    myProgressSub: 'روند روزانه، درس‌ها و حفظ',
    personalizePlanTitle: 'تنظیم برنامه ۷ روزه',
    personalizePlanSub: 'به‌روزرسانی اهداف روزانه',
    appearanceGroup: 'ظاهر و زبان',
    themeLabel: 'پوسته',
    languageTitle: 'زبان',
    languageSub: 'منوها، کتاب‌ها، داستان‌ها و ترجمه‌ها',
    languageSheetTitle: 'انتخاب زبان',
    scriptFontTitle: 'خط عربی و اندازه متن',
    hapticsTitle: 'لرزش و انیمیشن',
    seniorModeTitle: 'حالت ساده / سالمندان',
    familyGroup: 'خانواده',
    offlineGroup: 'آفلاین و حافظه',
    notificationsGroup: 'اعلان‌ها و اذان',
    privacyGroup: 'حریم خصوصی و درباره ما',
    languageChangedToast: 'زبان تغییر یافت به:',
    greetingLine: 'السلام علیکم،',
    nextPrayerLabel: 'نماز بعدی',
    todaysPrayerTimes: 'اوقات شرعی امروز',
    kidsBtn: 'کودکان',
    todaysQuranBadge: 'قرآن امروز',
    shortcutQibla: 'قبله',
    shortcutTasbih: 'تسبیح',
    shortcutTop600: '۶۰۰ واژه',
    shortcutBooks: 'کتاب‌ها',
  },
  fr: {
    settingsTitle: 'Plus & Paramètres',
    settingsSubtitle: 'Personnaliser · Hors ligne · Famille',
    accountGroup: 'Compte',
    editProfileTitle: 'Profil & Ville',
    editProfileSub: 'Nom, ville et horaires de prière',
    myProgressTitle: 'Ma progression',
    myProgressSub: 'Séries, leçons terminées & Hifz',
    personalizePlanTitle: 'Plan sur 7 jours',
    personalizePlanSub: 'Modifier vos objectifs quotidiens',
    appearanceGroup: 'Apparence & Langue',
    themeLabel: 'Thème',
    languageTitle: 'Langue',
    languageSub: 'Menus, livres, histoires & traductions',
    languageSheetTitle: 'Choisir la langue',
    scriptFontTitle: 'Calligraphie & Taille',
    hapticsTitle: 'Vibrations & Animations',
    seniorModeTitle: 'Mode Simple / Senior',
    familyGroup: 'Famille',
    offlineGroup: 'Hors ligne & Stockage',
    notificationsGroup: 'Notifications & Adhan',
    privacyGroup: 'Confidentialité & À propos',
    languageChangedToast: 'Langue changée en :',
    greetingLine: 'Assalamu Alaikum,',
    nextPrayerLabel: 'Prochaine Prière',
    todaysPrayerTimes: 'Horaires du jour',
    kidsBtn: 'Enfants',
    todaysQuranBadge: 'Coran du jour',
    shortcutQibla: 'Qibla',
    shortcutTasbih: 'Tasbih',
    shortcutTop600: 'Top 600',
    shortcutBooks: 'Livres',
  },
  es: {
    settingsTitle: 'Más y Ajustes',
    settingsSubtitle: 'Personalizar · Sin conexión · Familia',
    accountGroup: 'Cuenta',
    editProfileTitle: 'Editar perfil y ciudad',
    editProfileSub: 'Nombre, ciudad y horarios de oración',
    myProgressTitle: 'Mi progreso',
    myProgressSub: 'Rachas, lecciones y Hifz',
    personalizePlanTitle: 'Plan de 7 días',
    personalizePlanSub: 'Actualizar metas diarias de lectura',
    appearanceGroup: 'Apariencia e Idioma',
    themeLabel: 'Tema',
    languageTitle: 'Idioma',
    languageSub: 'Menús, libros, historias y traducciones',
    languageSheetTitle: 'Elegir idioma',
    scriptFontTitle: 'Escritura árabe y tamaño',
    hapticsTitle: 'Háptica y movimiento',
    seniorModeTitle: 'Modo Simple / Mayor',
    familyGroup: 'Familia',
    offlineGroup: 'Sin conexión y datos',
    notificationsGroup: 'Notificaciones y Adhan',
    privacyGroup: 'Privacidad y Acerca de',
    languageChangedToast: 'Idioma cambiado a:',
    greetingLine: 'Assalamu Alaikum,',
    nextPrayerLabel: 'Próxima Oración',
    todaysPrayerTimes: 'Horarios de hoy',
    kidsBtn: 'Niños',
    todaysQuranBadge: 'Corán de hoy',
    shortcutQibla: 'Qibla',
    shortcutTasbih: 'Tasbih',
    shortcutTop600: 'Top 600',
    shortcutBooks: 'Libros',
  },
};

export function getAppShellLocaleLabels(code: LanguageCode): AppShellLocaleLabels {
  return APP_SHELL_LOCALE_LABELS[code] || APP_SHELL_LOCALE_LABELS.en;
}

/**
 * Built-in instant offline Chapter 1 translations for the 3 featured books
 * in Urdu, Hindi, Hinglish, and Arabic so users experience zero-wait multilingual reading.
 */
const BUILT_IN_BOOK_CHAPTERS: Record<
  string,
  Partial<Record<LanguageCode, Omit<TranslatedBookChapter, 'cachedAtIso' | 'fromBuiltIn'>>>
> = {
  'sword-of-allah-khalid:ch-1': {
    ur: {
      bookTitle: 'سیف اللہ: حضرت خالد بن ولید رضی اللہ عنہ',
      title: 'مکہ کے ابتدائی ایام اور قبولِ اسلام کا موڑ',
      quoteRef: 'ولید بن ولید کا حضرت خالد کے نام خط · 8 ہجری (سیرت ابن ہشام)',
      paragraphs: [
        'مکہ کے معزز قبیلے بنو مخزوم میں پیدا ہونے والے خالد بن ولید بچپن ہی سے گھڑ سواری، شمشیر زنی اور صحرائی قیادت کے ماہر تھے۔ اسلام قبول کرنے سے پہلے ان کی عسکری بصیرت نے غزوہ احد کا رخ پلٹ دیا تھا، مگر ان کا سچا دل اندر ہی اندر یہ سوچ رہا تھا کہ حق کا یہ پیغام ہر رکاوٹ کے باوجود کیوں پھیلتا جا رہا ہے۔',
        'صلح حدیبیہ کے بعد جب ان کے بھائی ولید کا خط ملا جس میں نبی کریم ﷺ کا ان کے بارے میں دریافت کرنا درج تھا، تو خالد 8 ہجری میں مدینہ منورہ کی جانب روانہ ہو گئے۔ راستے میں ان کی ملاقات عمرو بن العاص اور عثمان بن طلحہ رضی اللہ عنہما سے ہوئی جو اسی مبارک مقصد کے لیے جا رہے تھے۔',
        'جب خالد نے رسول اللہ ﷺ کے دستِ مبارک پر بیعت کی اور اپنے ماضی کی مخالفت کے بارے میں پوچھا تو آپ ﷺ نے شفقت سے فرمایا: "اسلام اپنے سے پہلے کے تمام گناہوں کو مٹا دیتا ہے۔" اس دن کے بعد خالد کی ساری شجاعت صرف اللہ کی راہ کے لیے وقف ہو گئی۔',
      ],
      keyTakeaway:
        'کبھی کسی کے بارے میں ناامید نہ ہوں — جب سچائی اخلاص کے ساتھ دل میں اترتی ہے تو سب سے سخت دل بھی اللہ کا سب سے بڑا محافظ بن جاتا ہے۔',
    },
    hi: {
      bookTitle: 'अल्लाह की तलवार: हज़रत ख़ालिद बिन वलीद (रज़ि.)',
      title: 'मक्का के शुरुआती वर्ष और इस्लाम स्वीकार करने का मोड़',
      quoteRef: 'वलीद बिन वलीद का ख़ालिद के नाम पत्र · 8 हिजरी (सीरत इब्न हिशाम)',
      paragraphs: [
        'मक्का के प्रतिष्ठित बनू मख़ज़ूम क़बीले में जन्मे ख़ालिद बिन वलीद बचपन से ही घुड़सवारी, तलवारबाज़ी और नेतृत्व में निपुण थे। इस्लाम स्वीकार करने से पहले उनकी युद्ध-बुद्धि ने उहुद के मैदान में बड़ा असर डाला था, लेकिन उनका ईमानदार दिल भीतर ही भीतर सोच रहा था कि सत्य का यह संदेश हर बाधा के बावजूद क्यों बढ़ता जा रहा है।',
        'हुदैबिया की संधि के बाद जब उन्हें अपने भाई वलीद का पत्र मिला कि पैग़ंबर ﷺ ने उनके बारे में पूछा है, तो वे 8 हिजरी में मदीना की ओर निकल पड़े। रास्ते में उनकी भेंट अम्र बिन अल-आस और उस्मान बिन तल्हा (रज़ि.) से हुई जो उसी नेक इरादे से जा रहे थे।',
        'जब ख़ालिद ने अल्लाह के रसूल ﷺ के हाथ पर इस्लाम क़बूल किया और अपने पिछले विरोध के बारे में पूछा, तो नबी ﷺ ने स्नेह से फ़रमाया: "इस्लाम अपने से पहले की हर बात को मिटा देता है।" उस दिन के बाद ख़ालिद का पूरा साहस केवल अल्लाह के मार्ग के लिए समर्पित हो गया।',
      ],
      keyTakeaway:
        'कभी किसी के बारे में निराश न हों — जब सत्य सच्चे दिल में उतरता है, तो सबसे कठोर हृदय भी अल्लाह का सबसे निष्ठावान सेवक बन जाता है।',
    },
    hinglish: {
      bookTitle: 'Sword of Allah: Khalid Bin Al-Waleed (RA)',
      title: 'Makkah ke Shuruati Din aur Qubool-e-Islam',
      quoteRef: 'Walid bin Walid ka Khalid ke naam khat · 8 Hijri (Sirah Ibn Hisham)',
      paragraphs: [
        'Makkah ke mashhoor qabeele Banu Makhzum mein paida hone wale Khalid bin Waleed bachpan se hi ghud-sawari, talwar-baazi aur jangi qayadat ke maahir the. Islam qubool karne se pehle unki tez jangi soch ne Uhud ka rukh mod diya tha, lekin andar hi andar unka sachcha dil soch raha tha ki haq ka yeh paigham har rukawat ke bawajood kyun badhta ja raha hai.',
        'Sulh-e-Hudaybiyyah ke baad jab unke bhai Walid ka khat mila jisme Nabi ﷺ ka unke baare mein poochna likha tha, toh Khalid 8 Hijri mein Madinah ki taraf chal pade. Raaste mein unki mulaqat Amr ibn al-As aur Uthman ibn Talhah (RA) se hui jo isi maqsad se ja rahe the.',
        'Jab Khalid ne Rasoolullah ﷺ ke haath par Islam qubool kiya aur apni purani mukhalifat ke baare mein poocha, toh Nabi ﷺ ne narmi se farmaya: "Islam apne se pehle ki har cheez mita deta hai." Us din ke baad Khalid ki poori bahaduri sirf Allah ki raah ke liye ho gayi.',
      ],
      keyTakeaway:
        'Kabhi kisi se na-umeed na hon — jab sachai khuloos ke saath dil mein utarti hai, toh sabse sakht dil bhi Allah ka sabse bada sipahi ban jata hai.',
    },
    ar: {
      bookTitle: 'سيف الله المسلول: خالد بن الوليد رضي الله عنه',
      title: 'النشأة في مكة ونقطة التحول إلى الإسلام',
      quoteRef: 'رسالة الوليد بن الوليد إلى خالد · السنة 8 هـ (سيرة ابن هشام)',
      paragraphs: [
        'وُلد خالد بن الوليد في بني مخزوم بمكة ونشأ متقناً للفروسية والقتال والقيادة. ورغم أنه قاد فرسان قريش يوم أحد قبل إسلامه، إلا أن قلبه الصادق ظل يتأمل سر انتشار رسالة الحق رغم كل العوائق.',
        'وبعد صلح الحديبية، وصلته رسالة مؤثرة من أخيه الوليد يخبره فيها بسؤال النبي ﷺ عنه، فانطلق نحو المدينة في السنة الثامنة للهجرة، والتقى في طريقه بعمرو بن العاص وعثمان بن طلحة رضي الله عنهما وهما يقصدان الهدف نفسه.',
        'وحين وضع يده في يد رسول الله ﷺ وسأله عما مضى من عداوته، طمأنه النبي ﷺ بقوله: «إن الإسلام يَجُبُّ ما كان قبله». ومنذ تلك اللحظة صارت شجاعة خالد كلها خالصةً في سبيل الله.',
      ],
      keyTakeaway:
        'لا تيأس من هداية أحد أبداً؛ فقد يصبح أشد الناس خصومةً أعظمَ خادم للحق حين يلامس الإخلاص قلبه.',
    },
  },
  'tareekh-se-sabaq-israr:ch-1': {
    ur: {
      bookTitle: 'تاریخ سے سبق',
      title: 'قرآن میں تاریخ کی اہمیت اور قوموں کے عروج و زوال کا قانون',
      quoteRef: 'سورۃ آل عمران 3:137 · قرآنی فلسفہ تاریخ',
      paragraphs: [
        'ڈاکٹر اسرار احمد اس کتاب کا آغاز ایک بنیادی قرآنی اصول سے کرتے ہیں: انسانی تاریخ محض اتفاقات کا مجموعہ نہیں۔ اللہ تعالیٰ قوموں کے عروج و زوال کو اٹل اخلاقی اور روحانی قوانین کے تحت چلاتا ہے جنہیں قرآن "سنۃ اللہ" کہتا ہے۔',
        'قرآن بار بار اہلِ ایمان کو دعوت دیتا ہے کہ زمین میں چلو پھرو، پچھلی اقوام کے حالات کا مطالعہ کرو اور گہرا تفکر کرو کہ وحی سے سرفراز قومیں کس طرح قیادت کے منصب پر فائز ہوئیں — اور جب غرور، ناانصافی اور غفلت پیدا ہوئی تو زوال کیسے آیا۔',
        'تاریخ کو صرف اسلاف پر فخر کرنے کے لیے پڑھنا حقیقت سے فرار ہے؛ تاریخ کو اپنی کمزوریوں کی تشخیص اور اصلاح کے لیے پڑھنا عبادت اور حکمت ہے۔',
      ],
      keyTakeaway:
        'اسلامی تاریخ کو صرف ماضی کے فخر کے لیے نہیں بلکہ آج اپنے کردار اور معاشرے کی اصلاح کے آئینے کے طور پر پڑھیں۔',
    },
    hi: {
      bookTitle: 'तारीख़ से सबक़ (इतिहास से सीख)',
      title: 'क़ुरआन में इतिहास का महत्व और राष्ट्रों के उत्थान-पतन का नियम',
      quoteRef: 'सूरह आल-इमरान 3:137 · क़ुरआनी इतिहास दर्शन',
      paragraphs: [
        'डॉ. इसरार अहमद इस पुस्तक की शुरुआत एक बुनियादी क़ुरआनी सिद्धांत से करते हैं: इतिहास कभी संयोगों की श्रृंखला नहीं होता। अल्लाह सभ्यताओं के उत्थान और पतन को निश्चित नैतिक और आध्यात्मिक नियमों (सुन्नतुल्लाह) के तहत चलाता है।',
        'क़ुरआन बार-बार ईमान वालों को आमंत्रित करता है कि धरती में घूमो, पिछली क़ौमों का अध्ययन करो और गहरा चिंतन (तफ़क्कुर) करो कि सच्चाई पर चलने वाले समुदाय कैसे ऊंचाई पर पहुंचे और घमंड व अन्याय आने पर क्यों कमजोर हुए।',
        'इतिहास को केवल पूर्वजों पर गर्व करने के लिए पढ़ना पलायन है; इतिहास को अपनी कमियां सुधारने के लिए पढ़ना सच्ची बुद्धिमत्ता है।',
      ],
      keyTakeaway:
        'इस्लामी इतिहास को केवल पुरानी यादों के लिए नहीं, बल्कि आज अपने चरित्र और समाज को बेहतर बनाने के आईने की तरह पढ़ें।',
    },
    hinglish: {
      bookTitle: 'Tareekh Se Sabaq',
      title: 'Quran mein Tareekh ki Ahmiyat aur Qaumon ke Urooj-o-Zawal ka Qanoon',
      quoteRef: 'Surah Ali Imran 3:137 · Quranic Philosophy of History',
      paragraphs: [
        'Tareekh Se Sabaq mein Dr. Israr Ahmed ek buniyadi Quranic usool se shuruat karte hain: tareekh kabhi ittefaqat ka khel nahi hoti. Allah qaumon ke urooj aur zawal ko pukhta akhlaqi aur roohani qanoon (Sunnatullah) ke tehat chalata hai.',
        'Quran baar-baar iman walon ko dawat deta hai ki zameen mein chalo-phiro, pichli qaumon ko padho aur gahra tafakkur karo ki kaise sachai aur insaf par chalne wali qaumein aage badhin — aur ghaflat aur na-insafi aane par kaise peeche reh gayin.',
        'Tareekh sirf apne buzurgon par fakhr karne ke liye padhna kaafi nahi; tareekh apni kamiyon ko samajhne aur aaj khud ko sudharne ke liye padhna asli hikmat hai.',
      ],
      keyTakeaway:
        'Islamic tareekh sirf maazi ki kahani samajh kar nahi, balki aaj apne kirdar aur qaum ki islah ke aaine ki tarah padhein.',
    },
    ar: {
      bookTitle: 'دروس من التاريخ الإسلامي',
      title: 'سنن الله في الأمم ومكانة التاريخ في القرآن',
      quoteRef: 'سورة آل عمران 3:137 · فلسفة التاريخ في القرآن',
      paragraphs: [
        'يفتتح الدكتور إسرار أحمد كتابه بقاعدة قرآنية راسخة: التاريخ ليس سلسلة مصادفات عشوائية، بل يخضع لسنن إلهية أخلاقية وروحية ثابتة تحكم صعود الحضارات وسقوطها.',
        'يدعو القرآن المؤمنين مراراً إلى السير في الأرض والتفكر العميق في أسباب نهضة الأمم السابقة، وكيف يبدأ التراجع حين يتسلل الغرور والظلم والغفلة إلى القلوب.',
        'قراءة التاريخ لمجرد التغني بالماضي هروب من الواقع، أما قراءته لتشخيص العلل وإصلاح الحاضر فهي حكمة وعبادة.',
      ],
      keyTakeaway:
        'اقرأ التاريخ الإسلامي كمرآةٍ لإصلاح نفسك ومجتمعك اليوم، لا لمجرد التفاخر بالماضي.',
    },
  },
  'seerat-e-umar-sallabi:ch-1': {
    ur: {
      bookTitle: 'سیرتِ عمر بن خطاب رضی اللہ عنہ',
      title: 'شدید مخالفت سے الفاروق بننے کا ایمان افروز سفر',
      quoteRef: 'جامع ترمذی 3681 (صحیح) · نبی کریم ﷺ کی دعا',
      paragraphs: [
        'رسول اللہ ﷺ نے ہاتھ اٹھا کر دعا فرمائی: "اے اللہ! ان دونوں میں سے جو شخص تجھے زیادہ محبوب ہو اس کے ذریعے اسلام کو عزت عطا فرما: ابو جہل یا عمر بن خطاب۔" اور اللہ کے نزدیک زیادہ محبوب حضرت عمر رضی اللہ عنہ تھے۔',
        'ڈاکٹر علی الصلابی وہ ایمان افروز منظر بیان کرتے ہیں جب عمر غصے میں نکلے، مگر اپنی بہن فاطمہ کے گھر سورۃ طٰہٰ کی ابتدائی آیات سن کر ٹھہر گئے: "بے شک میں ہی اللہ ہوں، میرے سوا کوئی معبود نہیں، پس میری عبادت کرو اور میری یاد کے لیے نماز قائم کرو۔" کلامِ الٰہی کی عظمت نے ان کا دل فوراً موم کر دیا۔',
        'کچھ ہی لمحوں بعد عمر سیدھے دارِ ارقم پہنچے اور کلمہ شہادت پڑھ لیا۔ حضرت عبداللہ بن مسعود رضی اللہ عنہ فرماتے ہیں: "جس دن عمر ایمان لائے، اسی دن سے ہم عزت اور قوت والے ہو گئے۔" اس دن مسلمانوں نے کعبہ میں کھل کر نماز ادا کی اور عمر کو "الفاروق" کا لقب ملا۔',
      ],
      keyTakeaway:
        'اخلاص سے کی گئی دعا اور قرآن کی ایک آیت کی طاقت کو کبھی کم نہ سمجھیں — یہ انسان کا پورا دل بدل سکتی ہے۔',
    },
    hi: {
      bookTitle: 'सीरत-ए-उमर इब्न अल-ख़त्ताब (रज़ि.)',
      title: 'कट्टर विरोध से "अल-फ़ारूक़" बनने की यात्रा',
      quoteRef: 'जामे तिरमिज़ी 3681 (सहीह) · नबी ﷺ की दुआ',
      paragraphs: [
        'अल्लाह के रसूल ﷺ ने हाथ उठाकर दुआ की: "ऐ अल्लाह! इन दोनों में से जो तुझे अधिक प्रिय हो, उसके द्वारा इस्लाम को शक्ति दे: अबू जहल या उमर बिन ख़त्ताब।" और अल्लाह को सबसे अधिक प्रिय हज़रत उमर (रज़ि.) थे।',
        'डॉ. अली अस-सल्लाबी उस अद्भुत दिन का वर्णन करते हैं जब उमर क्रोध में निकले थे, लेकिन अपनी बहन फ़ातिमा के घर सूरह ताहा की शुरुआती आयतें सुनकर ठहर गए। क़ुरआन के शब्दों की महिमा ने उसी पल उनका दिल पिघला दिया।',
        'कुछ ही पलों बाद उमर सीधे दारुल-अरक़म पहुंचे और शहादत पढ़कर इस्लाम स्वीकार किया। अब्दुल्लाह बिन मसऊद (रज़ि.) कहते हैं: "जिस दिन उमर ने इस्लाम क़बूल किया, उसी दिन से हम सम्मान और शक्ति के साथ खड़े हुए।" उसी दिन उन्हें "अल-फ़ारूक़" (सत्य और असत्य में अंतर करने वाला) की उपाधि मिली।',
      ],
      keyTakeaway:
        'सच्ची दुआ और क़ुरआन की एक आयत की शक्ति को कभी कम न समझें — वह किसी भी इंसान का हृदय पूरी तरह बदल सकती है।',
    },
    hinglish: {
      bookTitle: 'Seerat-e-Umar Ibn Al-Khattab (RA)',
      title: 'Sakht Mukhalifat se Al-Faruq Banne ka Safar',
      quoteRef: 'Jami at-Tirmidhi 3681 (Sahih) · Nabi ﷺ ki Dua',
      paragraphs: [
        'Rasoolullah ﷺ ne haath utha kar dua farmayi: "Ae Allah! In dono mein se jo tujhe zyada pasand ho uske zariye Islam ko izzat aur quwwat de: Abu Jahl ya Umar ibn al-Khattab." Aur Allah ko zyada pasand Hazrat Umar (RA) the.',
        'Dr. Ali As-Sallabi us iman-afroz din ka zikr karte hain jab Umar gusse mein nikle the, lekin apni behan Fatimah ke ghar Surah Taha ki shuruati ayatein sun kar ruk gaye. Allah ke kalam ki azmat ne wahin unka dil pighla diya.',
        'Thodi hi der mein Umar seedhe Dar-ul-Arqam pahunche aur Shahadah padh kar Islam qubool kiya. Abdullah ibn Masud (RA) farmate hain: "Jis din Umar ne Islam qubool kiya, usi din se hum izzat aur taqat wale ho gaye." Us din musalmanon ne Kaabah mein khul kar namaz padhi aur Umar ko Al-Faruq ka laqab mila.',
      ],
      keyTakeaway:
        'Sacchi Dua aur Quran ki ek ayat ki taqat ko kabhi kam mat samjho — yeh kisi bhi insaan ka dil poori tarah badal sakti hai.',
    },
    ar: {
      bookTitle: 'سيرة أمير المؤمنين عمر بن الخطاب رضي الله عنه',
      title: 'من الشدة في الجاهلية إلى إسلام الفاروق',
      quoteRef: 'جامع الترمذي 3681 (صحيح) · دعاء النبي ﷺ',
      paragraphs: [
        'رفع رسول الله ﷺ يديه ودعا قائلاً: «اللهم أعز الإسلام بأحب هذين الرجلين إليك: بأبي جهل أو بعمر بن الخطاب»، فكان أحبهما إلى الله عمر رضي الله عنه.',
        'يروي الدكتور علي الصلابي المشهد المهيب حين خرج عمر غاضباً، فسمع أوائل سورة طه تُتلى في بيت أخته فاطمة، فاهتز قلبه لجلال كلام الله ورقّ للإيمان من فوره.',
        'وما هي إلا لحظات حتى توجه إلى دار الأرقم وأعلن الشهادة، فقال عبد الله بن مسعود رضي الله عنه: «ما زلنا أعزة منذ أسلم عمر»، وصلّى المسلمون عند الكعبة جهرةً ولُقّب بالفاروق.',
      ],
      keyTakeaway:
        'لا تستهن أبداً بأثر الدعاء الصادق وآية واحدة من القرآن في تغيير القلوب وهدايتها.',
    },
  },
};

export function getCachedBookChapter(
  bookId: string,
  chapterId: string,
  language: LanguageCode
): TranslatedBookChapter | null {
  if (language === 'en') return null;
  const cache = loadTranslationCache();
  const key = `${bookId}:${chapterId}:${language}`;
  if (cache.chapters[key]) {
    return cache.chapters[key];
  }
  const builtIn = BUILT_IN_BOOK_CHAPTERS[`${bookId}:${chapterId}`]?.[language];
  if (builtIn) {
    return {
      ...builtIn,
      cachedAtIso: '2026-01-01T00:00:00.000Z',
      fromBuiltIn: true,
    };
  }
  return null;
}

export function saveCachedBookOverview(
  bookId: string,
  language: LanguageCode,
  overview: TranslatedBookOverview
): void {
  const cache = loadTranslationCache();
  cache.overviews[`${bookId}:${language}`] = overview;
  persistTranslationCache(cache);
}

export function saveCachedBookChapter(
  bookId: string,
  chapterId: string,
  language: LanguageCode,
  chapter: TranslatedBookChapter
): void {
  const cache = loadTranslationCache();
  cache.chapters[`${bookId}:${chapterId}:${language}`] = chapter;
  persistTranslationCache(cache);
}

/**
 * Translates a book overview into any of the 11 app languages via the server-side Gemini endpoint
 * and persists the result locally for offline reading.
 */
export async function translateBookOverview(
  book: IslamicBookItem,
  targetLanguage: LanguageCode
): Promise<{ ok: true; data: TranslatedBookOverview } | { ok: false; error: string }> {
  if (targetLanguage === 'en') {
    return {
      ok: true,
      data: {
        title: book.title,
        summary: book.summary,
        sourceLabel: book.sourceLabel,
        chapterTitles: book.chapters.map((c) => c.title),
        cachedAtIso: new Date().toISOString(),
      },
    };
  }

  const cached = getCachedBookOverview(book.id, targetLanguage);
  if (cached) {
    return { ok: true, data: cached };
  }

  try {
    const res = await fetch('/api/ai/translate-book-content', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        mode: 'book_overview',
        bookId: book.id,
        targetLanguage,
        title: book.title,
        summary: book.summary,
        sourceLabel: book.sourceLabel,
        chapterTitles: book.chapters.map((c) => c.title),
      }),
    });

    const payload = (await res.json()) as {
      ok?: boolean;
      error?: string;
      overview?: {
        title: string;
        summary: string;
        sourceLabel: string;
        chapterTitles: string[];
      };
    };

    if (!res.ok || !payload.ok || !payload.overview) {
      return {
        ok: false,
        error: payload.error || 'Could not translate book overview right now.',
      };
    }

    const entry: TranslatedBookOverview = {
      title: payload.overview.title || book.title,
      summary: payload.overview.summary || book.summary,
      sourceLabel: payload.overview.sourceLabel || book.sourceLabel,
      chapterTitles:
        Array.isArray(payload.overview.chapterTitles) &&
        payload.overview.chapterTitles.length === book.chapters.length
          ? payload.overview.chapterTitles
          : book.chapters.map((c) => c.title),
      cachedAtIso: new Date().toISOString(),
    };
    saveCachedBookOverview(book.id, targetLanguage, entry);
    return { ok: true, data: entry };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Network error while translating book.',
    };
  }
}

/**
 * Translates an entire book chapter into any of the 11 app languages via the server-side Gemini endpoint
 * (preserving the sacred Arabic epigraph untouched) and saves it to offline cache.
 */
export async function translateBookChapter(
  book: IslamicBookItem,
  chapter: IslamicBookChapter,
  targetLanguage: LanguageCode
): Promise<{ ok: true; data: TranslatedBookChapter } | { ok: false; error: string }> {
  if (targetLanguage === 'en') {
    return {
      ok: true,
      data: {
        bookTitle: book.title,
        title: chapter.title,
        quoteRef: chapter.quoteRef,
        paragraphs: chapter.paragraphs,
        keyTakeaway: chapter.keyTakeaway,
        cachedAtIso: new Date().toISOString(),
      },
    };
  }

  const cached = getCachedBookChapter(book.id, chapter.id, targetLanguage);
  if (cached) {
    return { ok: true, data: cached };
  }

  try {
    const res = await fetch('/api/ai/translate-book-content', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        mode: 'chapter',
        bookId: book.id,
        chapterId: chapter.id,
        targetLanguage,
        bookTitle: book.title,
        chapterTitle: chapter.title,
        quoteRef: chapter.quoteRef,
        paragraphs: chapter.paragraphs,
        keyTakeaway: chapter.keyTakeaway,
      }),
    });

    const payload = (await res.json()) as {
      ok?: boolean;
      error?: string;
      chapter?: {
        bookTitle: string;
        title: string;
        quoteRef: string;
        paragraphs: string[];
        keyTakeaway: string;
      };
    };

    if (!res.ok || !payload.ok || !payload.chapter) {
      return {
        ok: false,
        error: payload.error || 'Could not translate this chapter right now.',
      };
    }

    const entry: TranslatedBookChapter = {
      bookTitle: payload.chapter.bookTitle || book.title,
      title: payload.chapter.title || chapter.title,
      quoteRef: payload.chapter.quoteRef || chapter.quoteRef,
      paragraphs:
        Array.isArray(payload.chapter.paragraphs) && payload.chapter.paragraphs.length > 0
          ? payload.chapter.paragraphs
          : chapter.paragraphs,
      keyTakeaway: payload.chapter.keyTakeaway || chapter.keyTakeaway,
      cachedAtIso: new Date().toISOString(),
    };
    saveCachedBookChapter(book.id, chapter.id, targetLanguage, entry);
    return { ok: true, data: entry };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Network error while translating chapter.',
    };
  }
}
