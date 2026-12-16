/**
 * Local-First Shared Family Barakah Engine (Adult <-> Kids Bridge)
 *
 * Keeps a single daily Sunnah family habit synchronized between Adult Home and
 * Kids World on-device (100% private, offline-first). When both Parent and Child
 * complete today's shared Sunnah habit, it counts toward the Family Barakah Streak.
 */

export interface FamilySunnahChallenge {
  id: string;
  title: string;
  kidsPrompt: string;
  sunnahTip: string;
  bonusStars: number;
}

export interface FamilyBarakahState {
  adultCheckedDates: string[];
  childCheckedDatesByChildId: Record<string, string[]>;
  completedTogetherDates: string[];
}

export const FAMILY_BARAKAH_STORAGE_KEY = 'ilmizo_family_barakah_v1';
export const FAMILY_BARAKAH_UPDATED_EVENT = 'ilmizo:family-barakah-updated';

const MAX_STORED_DATES = 120;

export const DAILY_FAMILY_SUNNAH_CHALLENGES: readonly FamilySunnahChallenge[] = [
  {
    id: 'maghrib_together',
    title: 'Pray Maghrib Together at Home',
    kidsPrompt: 'Stand beside Mom or Dad and pray Maghrib together!',
    sunnahTip: 'Praying in congregation multiplies reward and fills the home with peace.',
    bonusStars: 15,
  },
  {
    id: 'bismillah_meal',
    title: 'Say Bismillah & Eat Together',
    kidsPrompt: 'Recite Dua Before Eating aloud together before your meal!',
    sunnahTip: 'Eating together from one table brings Barakah into the meal.',
    bonusStars: 15,
  },
  {
    id: 'mulk_before_sleep',
    title: 'Recite 3 Ayahs Together Before Sleep',
    kidsPrompt: 'Listen to or recite Surah Al-Ikhlas & Al-Falaq with Mom or Dad before bed!',
    sunnahTip: 'Ending the night with Quran brings calm protection until Fajr.',
    bonusStars: 15,
  },
  {
    id: 'call_elders',
    title: 'Check In on Grandparents or Elders',
    kidsPrompt: 'Give Salam and share a kind message with your grandparents or elders!',
    sunnahTip: 'Maintaining family ties (Silat al-Rahim) increases Barakah in life.',
    bonusStars: 15,
  },
  {
    id: 'salam_first',
    title: 'Be First to Say Assalamu Alaikum',
    kidsPrompt: 'Say Assalamu Alaikum with a big smile to everyone at home today!',
    sunnahTip: 'Spreading Salam grows love and warmth across the whole household.',
    bonusStars: 15,
  },
  {
    id: 'sadaqah_jar',
    title: 'Drop a Coin in the Family Sadaqah Jar',
    kidsPrompt: 'Put a small charity coin together in your family Sadaqah box!',
    sunnahTip: 'Charity never decreases wealth — even a small coin given regularly is beloved.',
    bonusStars: 15,
  },
  {
    id: 'salawat_together',
    title: 'Send 10 Salawat on the Prophet (ﷺ)',
    kidsPrompt: 'Say Allahumma salli ala Muhammad 10 times together with your family!',
    sunnahTip: 'Whoever sends one Salawat upon the Prophet (ﷺ), Allah sends ten blessings upon them.',
    bonusStars: 15,
  },
  {
    id: 'help_table',
    title: 'Set & Clear the Meal Table Together',
    kidsPrompt: 'Help Mom or Dad set the table and tidy up after eating!',
    sunnahTip: 'The Prophet (ﷺ) served his own family at home with humility and joy.',
    bonusStars: 15,
  },
  {
    id: 'alhamdulillah_circle',
    title: 'Share 1 Blessing You Thank Allah For',
    kidsPrompt: 'Tell your family one thing you said Alhamdulillah for today!',
    sunnahTip: 'Gratitude turns what we already have into abundance.',
    bonusStars: 15,
  },
  {
    id: 'wudu_sunnah',
    title: 'Practice Calm Wudu Without Wasting Water',
    kidsPrompt: 'Make neat Wudu carefully without wasting a single drop of water!',
    sunnahTip: 'Conserving water during Wudu is a beautiful Sunnah of the Prophet (ﷺ).',
    bonusStars: 15,
  },
  {
    id: 'evening_adhkar',
    title: 'Recite Evening Protection Duas Together',
    kidsPrompt: 'Recite Ayat al-Kursi or the 3 Quls with your family this evening!',
    sunnahTip: 'Evening Adhkar wrap the whole home in tranquility and protection.',
    bonusStars: 15,
  },
  {
    id: 'prophet_story',
    title: 'Share One Short Prophet Story Together',
    kidsPrompt: 'Read or listen to 1 Prophet story together and talk about its lesson!',
    sunnahTip: 'Stories of the Prophets plant courage, honesty, and faith in young hearts.',
    bonusStars: 15,
  },
  {
    id: 'dua_for_ummah',
    title: 'Make a Kind Dua for Neighbors & the Ummah',
    kidsPrompt: 'Raise your hands together and make a sweet Dua for your neighbors and friends!',
    sunnahTip: 'The angels say "Ameen, and for you the same" when you pray for others.',
    bonusStars: 15,
  },
  {
    id: 'smile_sunnah',
    title: 'Give a Warm Smile & Kind Compliment',
    kidsPrompt: 'Give a genuine smile and say something kind to someone in your family!',
    sunnahTip: 'Your smile for your brother or sister is counted as charity (Sadaqah).',
    bonusStars: 15,
  },
];

function getStorageSafe(): Storage | null {
  try {
    if (typeof globalThis !== 'undefined' && 'localStorage' in globalThis && globalThis.localStorage) {
      return globalThis.localStorage;
    }
  } catch {
    // ignore storage errors
  }
  return null;
}

function uniqueTrimmedDates(dates: string[]): string[] {
  const dedup = Array.from(
    new Set(dates.filter((d) => typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d)))
  ).sort();
  return dedup.slice(-MAX_STORED_DATES);
}

export function getLocalDateKeyForBarakah(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function parseDateKeyToUtcMidnight(dateKey: string): number | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateKey);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]) - 1;
  const day = Number(match[3]);
  return Date.UTC(year, month, day);
}

function shiftDateKey(dateKey: string, deltaDays: number): string {
  const utc = parseDateKeyToUtcMidnight(dateKey);
  if (utc === null) return dateKey;
  const next = new Date(utc + deltaDays * 86_400_000);
  const y = next.getUTCFullYear();
  const m = String(next.getUTCMonth() + 1).padStart(2, '0');
  const d = String(next.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/**
 * Deterministic daily Sunnah challenge so Adult Home and Kids Mode always match on the same day.
 */
export function getTodaysFamilyChallenge(
  dateKey: string = getLocalDateKeyForBarakah()
): FamilySunnahChallenge {
  const utc = parseDateKeyToUtcMidnight(dateKey);
  const dayNumber = utc !== null ? Math.floor(utc / 86_400_000) : 0;
  const idx =
    ((dayNumber % DAILY_FAMILY_SUNNAH_CHALLENGES.length) + DAILY_FAMILY_SUNNAH_CHALLENGES.length) %
    DAILY_FAMILY_SUNNAH_CHALLENGES.length;
  return DAILY_FAMILY_SUNNAH_CHALLENGES[idx];
}

function createEmptyState(): FamilyBarakahState {
  return {
    adultCheckedDates: [],
    childCheckedDatesByChildId: {},
    completedTogetherDates: [],
  };
}

export function loadFamilyBarakahState(): FamilyBarakahState {
  const storage = getStorageSafe();
  if (!storage) return createEmptyState();
  try {
    const raw = storage.getItem(FAMILY_BARAKAH_STORAGE_KEY);
    if (!raw) return createEmptyState();
    const parsed = JSON.parse(raw) as Partial<FamilyBarakahState>;
    const adultCheckedDates = uniqueTrimmedDates(
      Array.isArray(parsed.adultCheckedDates) ? parsed.adultCheckedDates : []
    );
    const childCheckedDatesByChildId: Record<string, string[]> = {};
    if (parsed.childCheckedDatesByChildId && typeof parsed.childCheckedDatesByChildId === 'object') {
      for (const [childId, list] of Object.entries(parsed.childCheckedDatesByChildId)) {
        if (typeof childId === 'string' && Array.isArray(list)) {
          childCheckedDatesByChildId[childId] = uniqueTrimmedDates(list);
        }
      }
    }
    const completedTogetherDates = uniqueTrimmedDates(
      Array.isArray(parsed.completedTogetherDates) ? parsed.completedTogetherDates : []
    );
    return {
      adultCheckedDates,
      childCheckedDatesByChildId,
      completedTogetherDates,
    };
  } catch {
    return createEmptyState();
  }
}

export function saveFamilyBarakahState(state: FamilyBarakahState): FamilyBarakahState {
  const normalized: FamilyBarakahState = {
    adultCheckedDates: uniqueTrimmedDates(state.adultCheckedDates),
    childCheckedDatesByChildId: Object.fromEntries(
      Object.entries(state.childCheckedDatesByChildId).map(([cid, dates]) => [
        cid,
        uniqueTrimmedDates(dates),
      ])
    ),
    completedTogetherDates: uniqueTrimmedDates(state.completedTogetherDates),
  };

  const storage = getStorageSafe();
  if (storage) {
    try {
      storage.setItem(FAMILY_BARAKAH_STORAGE_KEY, JSON.stringify(normalized));
    } catch {
      // ignore quota errors
    }
  }
  if (typeof window !== 'undefined' && typeof window.dispatchEvent === 'function') {
    window.dispatchEvent(new CustomEvent(FAMILY_BARAKAH_UPDATED_EVENT));
  }
  return normalized;
}

export function isAdultFamilyBarakahDone(state: FamilyBarakahState, dateKey: string): boolean {
  return state.adultCheckedDates.includes(dateKey);
}

export function isChildFamilyBarakahDone(
  state: FamilyBarakahState,
  childId: string,
  dateKey: string
): boolean {
  const list = state.childCheckedDatesByChildId[childId];
  return Array.isArray(list) ? list.includes(dateKey) : false;
}

function anyChildDoneOnDate(state: FamilyBarakahState, dateKey: string): boolean {
  return Object.values(state.childCheckedDatesByChildId).some((dates) => dates.includes(dateKey));
}

function recomputeTogetherDates(state: FamilyBarakahState, dateKey: string): string[] {
  const bothDone =
    state.adultCheckedDates.includes(dateKey) && anyChildDoneOnDate(state, dateKey);
  const existing = state.completedTogetherDates.filter((d) => d !== dateKey);
  if (bothDone) {
    existing.push(dateKey);
  }
  return uniqueTrimmedDates(existing);
}

export function toggleAdultFamilyBarakah(dateKey: string = getLocalDateKeyForBarakah()): {
  state: FamilyBarakahState;
  adultDone: boolean;
  completedTogetherToday: boolean;
  newlyCompletedTogether: boolean;
} {
  const prev = loadFamilyBarakahState();
  const wasTogether = prev.completedTogetherDates.includes(dateKey);
  const currentlyDone = prev.adultCheckedDates.includes(dateKey);
  const nextAdultDates = currentlyDone
    ? prev.adultCheckedDates.filter((d) => d !== dateKey)
    : [...prev.adultCheckedDates, dateKey];

  const draft: FamilyBarakahState = {
    ...prev,
    adultCheckedDates: uniqueTrimmedDates(nextAdultDates),
  };
  draft.completedTogetherDates = recomputeTogetherDates(draft, dateKey);

  const saved = saveFamilyBarakahState(draft);
  const completedTogetherToday = saved.completedTogetherDates.includes(dateKey);
  return {
    state: saved,
    adultDone: !currentlyDone,
    completedTogetherToday,
    newlyCompletedTogether: !wasTogether && completedTogetherToday,
  };
}

export function markChildFamilyBarakahDone(
  childId: string,
  dateKey: string = getLocalDateKeyForBarakah()
): {
  state: FamilyBarakahState;
  completedTogetherToday: boolean;
  newlyCompletedTogether: boolean;
} {
  const prev = loadFamilyBarakahState();
  const wasTogether = prev.completedTogetherDates.includes(dateKey);
  const prevChildDates = prev.childCheckedDatesByChildId[childId] || [];
  const nextChildDates = prevChildDates.includes(dateKey)
    ? prevChildDates
    : [...prevChildDates, dateKey];

  const draft: FamilyBarakahState = {
    ...prev,
    childCheckedDatesByChildId: {
      ...prev.childCheckedDatesByChildId,
      [childId]: uniqueTrimmedDates(nextChildDates),
    },
  };
  draft.completedTogetherDates = recomputeTogetherDates(draft, dateKey);

  const saved = saveFamilyBarakahState(draft);
  const completedTogetherToday = saved.completedTogetherDates.includes(dateKey);
  return {
    state: saved,
    completedTogetherToday,
    newlyCompletedTogether: !wasTogether && completedTogetherToday,
  };
}

/**
 * Counts consecutive days where BOTH parent and child completed the daily Family Barakah challenge.
 * Keeps yesterday's streak alive while today is still in progress.
 */
export function computeFamilyBarakahStreak(
  completedTogetherDates: string[],
  todayDateKey: string = getLocalDateKeyForBarakah()
): number {
  const dateSet = new Set(completedTogetherDates);
  if (dateSet.size === 0) return 0;

  let cursor = todayDateKey;
  if (!dateSet.has(cursor)) {
    const yesterday = shiftDateKey(todayDateKey, -1);
    if (!dateSet.has(yesterday)) {
      return 0;
    }
    cursor = yesterday;
  }

  let streak = 0;
  while (dateSet.has(cursor)) {
    streak += 1;
    cursor = shiftDateKey(cursor, -1);
  }
  return streak;
}

// ---------------------------------------------------------------------------
// Parent -> Kid 1-Tap "Shabash & Dua Card" Live Bridge
// ---------------------------------------------------------------------------

export interface ParentBlessingPreset {
  id: string;
  title: { en: string; hi: string; ur: string; hinglish: string };
  message: { en: string; hi: string; ur: string; hinglish: string };
  duaArabic: string;
  duaMeaning: { en: string; hi: string; ur: string; hinglish: string };
  bonusStars: number;
}

export interface ParentBlessingNote {
  id: string;
  childId: string;
  senderName: string;
  presetId: string;
  title: string;
  message: string;
  duaArabic: string;
  duaMeaning: string;
  bonusStars: number;
  createdAtIso: string;
  seenAtIso?: string;
}

export const PARENT_BLESSING_STORAGE_KEY = 'ilmizo_parent_blessings_v1';
export const PARENT_BLESSING_UPDATED_EVENT = 'ilmizo:parent-blessing-updated';

export const PARENT_BLESSING_PRESETS: readonly ParentBlessingPreset[] = [
  {
    id: 'proud_of_you',
    title: {
      en: 'Shabash! So Proud of You',
      hi: 'शाबाश! हमें तुम पर नाज़ है',
      ur: 'شاباش! ہمیں تم پر فخر ہے',
      hinglish: 'Shabash! Ammi/Abbu Ko Tum Par Naaz Hai',
    },
    message: {
      en: 'MashaAllah! Keep loving Allah and doing your daily Deen steps with a smile.',
      hi: 'माशाअल्लाह! ऐसे ही मुस्कुराते हुए रोज़ाना दीन सीखते रहो।',
      ur: 'ماشاءاللہ! اسی طرح مسکراتے ہوئے روزانہ دین سیکھتے رہو۔',
      hinglish: 'MashaAllah! Aise hi muskurate hue rozana Deen seekhte raho.',
    },
    duaArabic: 'بَارَكَ اللَّهُ فِيكَ وَزَادَكَ عِلْمًا',
    duaMeaning: {
      en: 'May Allah bless you and increase you in knowledge.',
      hi: 'अल्लाह तुम में बरकत दे और तुम्हारा इल्म बढ़ाए।',
      ur: 'اللہ تم میں برکت دے اور تمہارے علم میں اضافہ فرمائے۔',
      hinglish: 'Allah tum mein barakah de aur tumhara ilm badhaye.',
    },
    bonusStars: 5,
  },
  {
    id: 'story_unlocked',
    title: {
      en: 'Bedtime Hero Story Gift!',
      hi: 'आज की हीरो स्टोरी तुम्हारा तोहफ़ा!',
      ur: 'آج کی اسلامی کہانی تمہارا تحفہ!',
      hinglish: 'Aaj Ki Hero Story Tumhara Gift Hai!',
    },
    message: {
      en: 'Because you tried so well today, let’s listen to your favorite Islamic Hero Story tonight!',
      hi: 'आज तुमने बहुत अच्छी कोशिश की, आज रात हम तुम्हारी पसंदीदा इस्लामी कहानी सुनेंगे!',
      ur: 'آج تم نے بہت اچھی کوشش کی، آج رات ہم تمہاری پسندیدہ اسلامی کہانی سنیں گے!',
      hinglish: 'Aaj tumne bahut achhi koshish ki, raat ko tumhari favourite Islamic Hero Story sunenge!',
    },
    duaArabic: 'رَبِّ زِدْنِي عِلْمًا',
    duaMeaning: {
      en: 'My Lord, increase me in beneficial knowledge.',
      hi: 'ऐ मेरे रब, मेरे इल्म में इज़ाफ़ा फ़रमा।',
      ur: 'اے میرے رب، میرے علم میں اضافہ فرما۔',
      hinglish: 'Aye mere Rabb, mere ilm mein izafa farma.',
    },
    bonusStars: 5,
  },
  {
    id: 'hafiz_dua',
    title: {
      en: 'Quran Star Blessing',
      hi: 'क़ुरआन स्टार की दुआ',
      ur: 'قرآن اسٹار کی دعا',
      hinglish: 'Quran Star Ki Special Dua',
    },
    message: {
      en: 'May Allah make the Noble Quran the light of your heart and guide every step you take.',
      hi: 'अल्लाह पाक क़ुरआन को तुम्हारे दिल का नूर बनाए और हर क़दम पर हिदायत दे।',
      ur: 'اللہ پاک قرآن کو تمہارے دل کا نور بنائے اور ہر قدم پر ہدایت دے۔',
      hinglish: 'Allah Pak Quran ko tumhare dil ka noor banaye aur har qadam par hidayat de.',
    },
    duaArabic: 'اللَّهُمَّ اجْعَلِ الْقُرْآنَ رَبِيعَ قَلْبِهِ',
    duaMeaning: {
      en: 'O Allah, make the Quran the spring of their heart.',
      hi: 'ऐ अल्लाह, क़ुरआन को इनके दिल की बहार बना दे।',
      ur: 'اے اللہ، قرآن کو ان کے دل کی بہار بنا دے۔',
      hinglish: 'Aye Allah, Quran ko inke dil ki bahaar bana de.',
    },
    bonusStars: 5,
  },
  {
    id: 'kind_akhlaq',
    title: {
      en: 'Beautiful Akhlaq Award',
      hi: 'बेहतरीन अख़लाक़ का इनाम',
      ur: 'بہترین اخلاق کا انعام',
      hinglish: 'Best Akhlaq & Kindness Award',
    },
    message: {
      en: 'Your kind words, respect, and sweet smile made our whole home happy today!',
      hi: 'तुम्हारी प्यारी बातों, अदब और मुस्कान ने आज पूरे घर को ख़ुश कर दिया!',
      ur: 'تمہاری پیاری باتوں، ادب اور مسکراہٹ نے آج پورے گھر کو خوش کر دیا!',
      hinglish: 'Tumhari pyari baaton, adab aur smile ne aaj pure ghar ko khush kar diya!',
    },
    duaArabic: 'جَزَاكَ اللَّهُ خَيْرًا كَثِيرًا',
    duaMeaning: {
      en: 'May Allah reward you with abundant goodness.',
      hi: 'अल्लाह तुम्हें बहुत बेहतर बदला दे।',
      ur: 'اللہ تمہیں بہت بہترین جزا دے۔',
      hinglish: 'Allah tumhe bahut behtareen badla de.',
    },
    bonusStars: 5,
  },
];

function loadAllParentBlessings(): ParentBlessingNote[] {
  const storage = getStorageSafe();
  if (!storage) return [];
  try {
    const raw = storage.getItem(PARENT_BLESSING_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as ParentBlessingNote[]) : [];
  } catch {
    return [];
  }
}

function saveAllParentBlessings(notes: ParentBlessingNote[]): void {
  const storage = getStorageSafe();
  if (storage) {
    try {
      storage.setItem(PARENT_BLESSING_STORAGE_KEY, JSON.stringify(notes.slice(-30)));
    } catch {
      // ignore quota errors
    }
  }
  if (typeof window !== 'undefined' && typeof window.dispatchEvent === 'function') {
    window.dispatchEvent(new CustomEvent(PARENT_BLESSING_UPDATED_EVENT));
  }
}

export function sendParentBlessingToChild(input: {
  childId: string;
  senderName: string;
  presetId: string;
  title: string;
  message: string;
  duaArabic: string;
  duaMeaning: string;
  bonusStars?: number;
}): ParentBlessingNote {
  const note: ParentBlessingNote = {
    id: `blessing_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    childId: input.childId,
    senderName: (input.senderName || 'Mom / Dad').trim(),
    presetId: input.presetId,
    title: input.title.trim(),
    message: input.message.trim(),
    duaArabic: input.duaArabic.trim(),
    duaMeaning: input.duaMeaning.trim(),
    bonusStars: Math.max(0, Math.min(25, input.bonusStars ?? 5)),
    createdAtIso: new Date().toISOString(),
  };
  const existing = loadAllParentBlessings();
  saveAllParentBlessings([...existing, note]);
  return note;
}

export function getLatestParentBlessingForChild(childId: string): ParentBlessingNote | null {
  const list = loadAllParentBlessings().filter((n) => n.childId === childId);
  if (list.length === 0) return null;
  return list[list.length - 1] || null;
}

export function markParentBlessingSeen(noteId: string): ParentBlessingNote | null {
  const list = loadAllParentBlessings();
  let updatedNote: ParentBlessingNote | null = null;
  const next = list.map((n) => {
    if (n.id === noteId) {
      updatedNote = { ...n, seenAtIso: n.seenAtIso || new Date().toISOString() };
      return updatedNote;
    }
    return n;
  });
  if (updatedNote) {
    saveAllParentBlessings(next);
  }
  return updatedNote;
}

