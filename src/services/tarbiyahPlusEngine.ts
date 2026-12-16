/**
 * Ilmizo Tarbiyah Plus Engine (Local-First)
 *
 * Powers four high-demand family & kids Tarbiyah capabilities:
 * 1. Personalized "Child-as-Hero" Bedtime Stories (8 parenting themes, 100% music-free)
 * 2. Safe Kids "Ask About Islam" Closed Q&A Companion + Parent Dinner-Table Guide
 * 3. Madrasah Hifz Homework Tracker + Child Recitation Voice Check-in
 * 4. Auto-Generated Personalized Printable "Screen-Free" Tarbiyah Kits (Canvas PNG)
 */

export const FREE_HERO_STORIES_LIMIT = 2;

export type HeroStoryThemeId =
  | 'fear_of_dark'
  | 'sharing_kindness'
  | 'truthfulness'
  | 'first_fasting'
  | 'anger_patience'
  | 'loving_parents'
  | 'waking_fajr'
  | 'school_identity';

export interface HeroStoryTheme {
  id: HeroStoryThemeId;
  label: string;
  shortPrompt: string;
  category: 'Bedtime Peace' | 'Akhlaq' | 'Worship' | 'Confidence';
  arabicAyah: string;
  transliteration: string;
  ayahRef: string;
  ayahMeaning: string;
  sunnahAction: string;
  parentWhisper: string;
}

export interface PersonalizedHeroStory {
  id: string;
  childId: string;
  childName: string;
  themeId: HeroStoryThemeId;
  title: string;
  subtitle: string;
  createdAtIso: string;
  chapters: Array<{
    heading: string;
    text: string;
  }>;
  arabicAyah: string;
  transliteration: string;
  ayahRef: string;
  ayahMeaning: string;
  sunnahAction: string;
  parentWhisper: string;
}

export const HERO_STORY_THEMES: HeroStoryTheme[] = [
  {
    id: 'fear_of_dark',
    label: 'Brave in the Dark',
    shortPrompt: 'When nighttime shadows feel scary at bedtime',
    category: 'Bedtime Peace',
    arabicAyah: 'أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ',
    transliteration: 'Ala bi-dhikrillahi tatma’innul-qulub',
    ayahRef: 'Surah Ar-Ra’d 13:28',
    ayahMeaning: 'Surely, in the remembrance of Allah do hearts find peace.',
    sunnahAction: 'Cup your hands, recite Surah Al-Ikhlas, Al-Falaq & An-Nas, and blow gently before sleep.',
    parentWhisper: 'Remind your child tonight: Allah never sleeps, and His mercy wraps our whole room like a warm blanket.',
  },
  {
    id: 'sharing_kindness',
    label: 'Joy of Sharing Toys',
    shortPrompt: 'When sharing with a sibling or friend feels hard',
    category: 'Akhlaq',
    arabicAyah: 'وَيُؤْثِرُونَ عَلَىٰ أَنفُسِهِمْ',
    transliteration: 'Wa yu’thiruna ‘ala anfusihim',
    ayahRef: 'Surah Al-Hashr 59:9',
    ayahMeaning: 'They happily give preference to others over themselves.',
    sunnahAction: 'Share one favorite toy or snack with a smile tomorrow and say Bismillah together.',
    parentWhisper: 'Praise the effort, not perfection: "I noticed how brave your heart was when you took turns today."',
  },
  {
    id: 'truthfulness',
    label: 'Courage to Tell the Truth',
    shortPrompt: 'Choosing honesty even after making a mistake',
    category: 'Akhlaq',
    arabicAyah: 'يَا أَيُّهَا الَّذِينَ آمَنُوا اتَّقُوا اللَّهَ وَكُونُوا مَعَ الصَّادِقِينَ',
    transliteration: 'Ya ayyuhal-ladhina amanut-taqullaha wa kunu ma’as-sadiqin',
    ayahRef: 'Surah At-Tawbah 9:119',
    ayahMeaning: 'Be mindful of Allah and always stand with the truthful.',
    sunnahAction: 'Say "I will tell the truth even when it feels tiny-bit scary" — just like Prophet Muhammad ﷺ, Al-Amin.',
    parentWhisper: 'When your child admits a mistake honestly, hug them first so honesty always feels safe in your home.',
  },
  {
    id: 'first_fasting',
    label: 'My Special Ramadan Fast',
    shortPrompt: 'Feeling proud & patient during a child’s first fast',
    category: 'Worship',
    arabicAyah: 'يَا أَيُّهَا الَّذِينَ آمَنُوا كُتِبَ عَلَيْكُمُ الصِّيَامُ',
    transliteration: 'Ya ayyuhal-ladhina amanu kutiba ‘alaykumus-siyam',
    ayahRef: 'Surah Al-Baqarah 2:183',
    ayahMeaning: 'Fasting was gifted to you so your hearts grow strong and close to Allah.',
    sunnahAction: 'Make a sweet Dua right before breaking the fast with a date and water.',
    parentWhisper: 'Celebrate half-day "birdie fasts" for younger children so Ramadan feels filled with love, never pressure.',
  },
  {
    id: 'anger_patience',
    label: 'Cooling Down Angry Sparks',
    shortPrompt: 'Calming big feelings using the Prophet’s ﷺ Sunnah',
    category: 'Akhlaq',
    arabicAyah: 'وَالْكَاظِمِينَ الْغَيْظَ وَالْعَافِينَ عَنِ النَّاسِ',
    transliteration: 'Wal-kaziminal-ghayza wal-‘afina ‘anin-nas',
    ayahRef: 'Surah Ali ‘Imran 3:134',
    ayahMeaning: 'Allah loves those who hold back anger and forgive people kindly.',
    sunnahAction: 'Say "A’udhu billahi minash-shaytanir-rajim", sit down, take 3 deep breaths, and sip cool water.',
    parentWhisper: 'Model the Sunnah pause out loud when you feel frustrated — kids learn calm by watching Mom & Dad.',
  },
  {
    id: 'loving_parents',
    label: 'Helping Mom & Dad with Love',
    shortPrompt: 'Spreading Barakah at home with kind words & helping hands',
    category: 'Akhlaq',
    arabicAyah: 'رَّبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا',
    transliteration: 'Rabbir-hamhuma kama rabbayani saghira',
    ayahRef: 'Surah Al-Isra 17:24',
    ayahMeaning: 'My Lord, shower mercy on my parents just as they cared for me when I was small.',
    sunnahAction: 'Whisper this Dua for Mom and Dad after Salah and help tidy one corner of the house.',
    parentWhisper: 'Tell your child one specific thing you love about their helpful heart before turning off the light.',
  },
  {
    id: 'waking_fajr',
    label: 'Early Bird of Fajr Light',
    shortPrompt: 'Loving early mornings and praying beside family',
    category: 'Worship',
    arabicAyah: 'إِنَّ قُرْآنَ الْفَجْرِ كَانَ مَشْهُودًا',
    transliteration: 'Inna Qur’anal-Fajri kana mashhuda',
    ayahRef: 'Surah Al-Isra 17:78',
    ayahMeaning: 'Truly, the recitation of Fajr is witnessed by the angels of dawn.',
    sunnahAction: 'Lay out your tiny prayer mat at night and say Alhamdulillah as soon as you open your eyes.',
    parentWhisper: 'Keep Fajr cozy on weekends with warm milk or dates afterward so early mornings become a cherished memory.',
  },
  {
    id: 'school_identity',
    label: 'Proud Young Muslim at School',
    shortPrompt: 'Answering friends’ questions about Islam with kindness',
    category: 'Confidence',
    arabicAyah: 'وَمَنْ أَحْسَنُ قَوْلًا مِّمَّن دَعَا إِلَى اللَّهِ وَعَمِلَ صَالِحًا',
    transliteration: 'Wa man ahsanu qawlan mimman da’a ilallahi wa ‘amila saliha',
    ayahRef: 'Surah Fussilat 41:33',
    ayahMeaning: 'Who speaks more beautifully than one who shares goodness and acts with kindness?',
    sunnahAction: 'Greet classmates with a warm smile and feel proud saying Bismillah before your lunchbox.',
    parentWhisper: 'Role-play friendly answers with your child at home so curiosity from friends feels exciting, never awkward.',
  },
];

const HERO_STORIES_KEY = 'ilmizo_hero_stories_v1';

export function buildPersonalizedHeroStory(params: {
  childId: string;
  childName: string;
  themeId: HeroStoryThemeId;
  favoriteHelper?: string;
}): PersonalizedHeroStory {
  const safeName = params.childName.trim() || 'Ayaan';
  const theme = HERO_STORY_THEMES.find((t) => t.id === params.themeId) || HERO_STORY_THEMES[0];
  const helper = params.favoriteHelper?.trim() || 'Mizo the Lantern Owl';

  const storyTemplates: Record<
    HeroStoryThemeId,
    { title: string; subtitle: string; chapters: Array<{ heading: string; text: string }> }
  > = {
    fear_of_dark: {
      title: `${safeName} and the Lantern of Peace`,
      subtitle: `A cozy bedtime story for ${safeName}`,
      chapters: [
        {
          heading: '1. The Quiet Evening Window',
          text: `The golden sun tucked itself behind the hills, and silver stars blinked awake above ${safeName}’s bedroom window. As the hallway lamp dimmed, the shadow of the bookshelf looked tall like a giant giraffe, and ${safeName} pulled the quilt up to their chin.`,
        },
        {
          heading: '2. A Gentle Reminder from the Heart',
          text: `Just then, ${safeName} remembered what Mom and Dad taught alongside ${helper}: darkness is never empty or scary—Allah created the soft night as a peaceful blanket so birds, trees, and children like ${safeName} can rest safely.`,
        },
        {
          heading: '3. The Three Shield Surahs',
          text: `${safeName} sat up with a brave smile, cupped both little hands together, and softly recited Surah Al-Ikhlas, Surah Al-Falaq, and Surah An-Nas. With every gentle whisper of Allah’s name, the room felt brighter, warmer, and calmer.`,
        },
        {
          heading: '4. Peaceful Dreams Under Allah’s Care',
          text: `Lying back on the pillow, ${safeName} whispered, "Bismika Allahumma amutu wa ahya." The shadows simply looked like cozy toys again, and ${safeName} drifted into sweet dreams knowing Allah’s angels watch over trusting hearts.`,
        },
      ],
    },
    sharing_kindness: {
      title: `${safeName}’s Golden Toy Chest`,
      subtitle: `How ${safeName} discovered the secret of Barakah`,
      chapters: [
        {
          heading: '1. The Shiny New Builder Set',
          text: `${safeName} was building the tallest masjid tower ever made with bright green and gold blocks. Right when the dome was almost ready, a little guest peeked in and asked, "Can I help build too?"`,
        },
        {
          heading: '2. The Tiny Tug Inside',
          text: `At first, ${safeName} held the extra blocks tightly. "What if my tower gets bumped?" ${safeName} thought. Then ${safeName} remembered ${helper}’s secret: when you share for Allah’s sake, joy doesn’t shrink—it doubles!`,
        },
        {
          heading: '3. Two Builders, One Bright Smile',
          text: `${safeName} took a deep breath, handed over the shining golden dome block, and said, "Bismillah! Let’s place the top together!" Both of them laughed as the masjid tower stood even steadier than before.`,
        },
        {
          heading: '4. A Heart Full of Barakah',
          text: `That night, ${safeName} felt a warm sparkle inside that no toy alone could ever give. Allah loves generous hearts, and ${safeName} had become a true Sunnah sharing champion.`,
        },
      ],
    },
    truthfulness: {
      title: `${safeName} and the Brave Truth`,
      subtitle: `Walking in the footsteps of Al-Amin ﷺ`,
      chapters: [
        {
          heading: '1. The Tipped Teacup Surprise',
          text: `While reaching for a storybook on the living room table, ${safeName}’s elbow accidentally nudged a small cup of water—splash! A shiny puddle spread right across the table mat.`,
        },
        {
          heading: '2. The Crossroads of Courage',
          text: `For one quick second, ${safeName} thought about walking quietly to another room. Then ${safeName} remembered Prophet Muhammad ﷺ, whom everyone called Al-Amin—the Trustworthy One—because he always spoke the truth.`,
        },
        {
          heading: '3. Honest Words Shine Bright',
          text: `${safeName} grabbed a towel, walked straight to Mom and Dad, and said gently, "I accidentally spilled the cup while getting my book. I’m sorry—can I help wipe it up?"`,
        },
        {
          heading: '4. The Proudest Hug of the Day',
          text: `Instead of being upset, Mom and Dad gave ${safeName} the biggest hug. "Thank you for being brave and truthful, ${safeName}!" That night, ${safeName}’s heart felt light as a cloud.`,
        },
      ],
    },
    first_fasting: {
      title: `${safeName}’s Shining Ramadan Star`,
      subtitle: `Patience, mercy, and the sweetest Iftar`,
      chapters: [
        {
          heading: '1. Lanterns Before Dawn',
          text: `The kitchen glowed softly before sunrise as ${safeName} joined the family for Suhoor. Eating warm toast and drinking cool water while the stars were still outside felt like a magical family adventure!`,
        },
        {
          heading: '2. When Tummy Rumbles Whisper',
          text: `By afternoon, ${safeName}’s tummy gave a little rumble. Instead of grumbling, ${safeName} remembered how fasting teaches us to feel kindness for anyone who is hungry—and ${safeName} helped set out dates and water cups for everyone.`,
        },
        {
          heading: '3. Listening for the Maghrib Call',
          text: `As the sky painted itself warm peach and gold, ${safeName} raised both hands and made a special Dua for Mom, Dad, grandparents, and children all around the world.`,
        },
        {
          heading: '4. The Sweetest Date Ever',
          text: `When the Maghrib Adhan echoed, ${safeName} whispered "Bismillah" and tasted the sweetest date ever! Allah rewards every patient moment, and ${safeName} beamed like a bright Ramadan crescent.`,
        },
      ],
    },
    anger_patience: {
      title: `${safeName} Tames the Grumpy Cloud`,
      subtitle: `The Prophet’s ﷺ cool-down superpower`,
      chapters: [
        {
          heading: '1. When Things Didn’t Go as Planned',
          text: `${safeName}’s carefully painted crescent moon smudged right across the paper! Hot, prickly frustration bubbled up like a stormy cloud inside ${safeName}’s chest.`,
        },
        {
          heading: '2. The Sunnah Pause Button',
          text: `Before shouting or crumpling the page, ${safeName} remembered the Prophet’s ﷺ superpower for strong heroes: real strength isn’t being the loudest—it’s staying calm when upset!`,
        },
        {
          heading: '3. Sit, Breathe, and Sip Cool Water',
          text: `${safeName} whispered, "A’udhu billahi minash-shaytanir-rajim," sat down gently on the rug, took three slow breaths, and took a cool sip of water. Right away, the stormy cloud shrank into a tiny puff.`,
        },
        {
          heading: '4. Turning a Smudge into a Starry Sky',
          text: `With calm eyes, ${safeName} turned the smudge into a glowing night sky full of twinkling stars! Allah loves gentle, patient hearts—and ${safeName} had mastered the coolest superpower of all.`,
        },
      ],
    },
    loving_parents: {
      title: `${safeName}’s Secret Barakah Mission`,
      subtitle: `Spreading sunshine for Mom and Dad`,
      chapters: [
        {
          heading: '1. Noticing Tired Smiles',
          text: `After a busy day of cooking, working, and caring for everyone, ${safeName} noticed Mom and Dad sitting down for a quiet breath. ${safeName} wondered, "How can I earn huge rewards from Allah right now?"`,
        },
        {
          heading: '2. The Quiet Helping Hands',
          text: `Without even being asked, ${safeName} neatly lined up the shoes by the doorway, stacked the storybooks on the shelf, and brought two cool glasses of water with a cheerful "Assalamu Alaikum!"`,
        },
        {
          heading: '3. A Whispered Dua',
          text: `Then ${safeName} hugged Mom and Dad and recited the Quran’s beautiful prayer: "Rabbir-hamhuma kama rabbayani saghira."`,
        },
        {
          heading: '4. Jannah’s Sweetest Door',
          text: `Mom and Dad’s eyes sparkled with happiness. ${safeName} learned that serving parents with love and gentle words fills the whole house with Allah’s Barakah.`,
        },
      ],
    },
    waking_fajr: {
      title: `${safeName} and the Dawn Angels`,
      subtitle: `Discovering the peaceful magic of Fajr`,
      chapters: [
        {
          heading: '1. Preparing Before Sleep',
          text: `Before climbing into bed, ${safeName} neatly folded a small emerald prayer mat beside the chair and made a happy intention: "Ya Allah, help me wake up fresh and cheerful!"`,
        },
        {
          heading: '2. The Soft Blue Morning Sky',
          text: `When morning arrived, the world outside was hush-quiet, and little sparrows began singing SubhanAllah on the windowsill. ${safeName} stretched wide and said, "Alhamdulillah!"`,
        },
        {
          heading: '3. Standing Shoulder to Shoulder',
          text: `Cool wudu droplets woke up ${safeName}’s sleepy cheeks. Standing beside Mom and Dad on the prayer mat felt peaceful and strong, knowing the dawn angels witness every sweet verse recited.`,
        },
        {
          heading: '4. Ready for a Blessed Day',
          text: `Starting the day by thanking Allah filled ${safeName}’s whole morning with energy, kindness, and bright focus.`,
        },
      ],
    },
    school_identity: {
      title: `${safeName}’s Bright Salam at School`,
      subtitle: `Sharing Islam with confidence and warmth`,
      chapters: [
        {
          heading: '1. Lunchbox Curiosity',
          text: `At lunchtime, ${safeName} opened a lunchbox packed with dates and warm flatbread, whispered "Bismillah," and smiled. A classmate sitting nearby asked curiously, "Hey ${safeName}, what did you just say?"`,
        },
        {
          heading: '2. A Proud, Friendly Heart',
          text: `${safeName} felt a tiny flutter at first, then smiled warmly: "I said Bismillah! It means I thank Allah and start in His name before eating."`,
        },
        {
          heading: '3. Kindness Speaks Loudest',
          text: `The friend grinned and said, "Whoa, that’s really nice!" ${safeName} even shared an extra sweet date, showing the gentle Akhlaq of Prophet Muhammad ﷺ without needing big speeches.`,
        },
        {
          heading: '4. Shining Like a Lantern',
          text: `Walking home that afternoon, ${safeName} felt proud to be a young Muslim—knowing that kindness, honesty, and a warm smile are the brightest light anyone can carry.`,
        },
      ],
    },
  };

  const tpl = storyTemplates[theme.id];
  return {
    id: `hero_story_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
    childId: params.childId,
    childName: safeName,
    themeId: theme.id,
    title: tpl.title,
    subtitle: tpl.subtitle,
    createdAtIso: new Date().toISOString(),
    chapters: tpl.chapters,
    arabicAyah: theme.arabicAyah,
    transliteration: theme.transliteration,
    ayahRef: theme.ayahRef,
    ayahMeaning: theme.ayahMeaning,
    sunnahAction: theme.sunnahAction,
    parentWhisper: theme.parentWhisper,
  };
}

export function loadSavedHeroStories(childId?: string): PersonalizedHeroStory[] {
  if (typeof localStorage === 'undefined') return [];
  try {
    const raw = localStorage.getItem(HERO_STORIES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as PersonalizedHeroStory[];
    if (!Array.isArray(parsed)) return [];
    return childId ? parsed.filter((s) => s.childId === childId) : parsed;
  } catch {
    return [];
  }
}

export function saveHeroStory(story: PersonalizedHeroStory): PersonalizedHeroStory[] {
  const existing = loadSavedHeroStories();
  const next = [story, ...existing.filter((s) => s.id !== story.id)].slice(0, 30);
  if (typeof localStorage !== 'undefined') {
    try {
      localStorage.setItem(HERO_STORIES_KEY, JSON.stringify(next));
    } catch {
      // ignore storage quota errors
    }
  }
  return next;
}

export function canCreateFreeHeroStory(hasFamilyPlus: boolean): {
  allowed: boolean;
  usedCount: number;
  remainingFree: number;
} {
  const usedCount = loadSavedHeroStories().length;
  if (hasFamilyPlus) {
    return { allowed: true, usedCount, remainingFree: Infinity };
  }
  const remainingFree = Math.max(0, FREE_HERO_STORIES_LIMIT - usedCount);
  return { allowed: remainingFree > 0, usedCount, remainingFree };
}

// ============================================================================
// 2. SAFE KIDS "ASK ABOUT ISLAM" COMPANION + PARENT DINNER-TABLE GUIDE
// ============================================================================

export type KidsAskCategory =
  | 'Allah & Faith'
  | 'Quran & Prophets'
  | 'Salah & Worship'
  | 'Jannah & Angels'
  | 'Daily Akhlaq';

export type KidsAgeTier = '3-5' | '6-8' | '9-12';

export interface KidsIslamicQAItem {
  id: string;
  category: KidsAskCategory;
  question: string;
  keywords: string[];
  answersByAge: Record<KidsAgeTier, string>;
  quranOrHadithRef: string;
  sunnahTakeaway: string;
  parentDinnerTip: string;
}

export interface ChildAskedQuestionLog {
  id: string;
  childId: string;
  childName: string;
  qaId: string;
  questionText: string;
  category: KidsAskCategory;
  parentDinnerTip: string;
  askedAtIso: string;
  discussedByParent: boolean;
}

export const SAFE_KIDS_ISLAMIC_QA: KidsIslamicQAItem[] = [
  {
    id: 'qa_see_allah',
    category: 'Allah & Faith',
    question: 'Why can’t we see Allah right now?',
    keywords: ['see', 'allah', 'eyes', 'look', 'invisible', 'where'],
    answersByAge: {
      '3-5': 'Just like we can’t see the breeze or Mom’s love, we can feel them! Allah is even greater—our eyes right now are too tiny to see His bright beauty, but in Jannah believers will see Him and be so happy!',
      '6-8': 'Allah is greater and brighter than anything in this world—even looking at the sun hurts our eyes! In this life, we recognize Allah through His amazing creations like stars, oceans, and our hearts. The best prize of Jannah is seeing Allah!',
      '9-12': 'Allah is Al-Batin and Al-Azim—beyond human sight in this worldly life so faith comes from sincere reflection and love. Even Prophet Musa (AS) couldn’t endure seeing Allah’s unveiled majesty on Earth, yet Allah promised believers the greatest joy of Jannah: looking upon His Noble Face.',
    },
    quranOrHadithRef: 'Surah Al-An’am 6:103 & Sahih Muslim (Seeing Allah in Jannah)',
    sunnahTakeaway: 'Look at one beautiful thing Allah made today (a cloud, flower, or bird) and say SubhanAllah!',
    parentDinnerTip: 'Try a 1-minute game at dinner: name 3 real things we can’t see with our eyes (air, love, kindness) and talk about how we feel Allah’s mercy every day.',
  },
  {
    id: 'qa_animals_jannah',
    category: 'Jannah & Angels',
    question: 'Will there be animals and pets in Jannah?',
    keywords: ['animal', 'animals', 'cat', 'dog', 'pet', 'birds', 'jannah', 'heaven'],
    answersByAge: {
      '3-5': 'YES! Jannah has anything that makes your heart smile—colorful birds, gentle horses with wings, and lovely animals! Allah loves when we are gentle to animals here too.',
      '6-8': 'Yes! The Quran tells us Jannah has whatever our hearts wish for, including beautiful birds and creatures. Being kind to a thirsty cat or tiny bird here on Earth earns huge rewards from Allah!',
      '9-12': 'In Jannah, Allah grants believers whatever delights their hearts (Surah Az-Zukhruf 43:71), and authentic narrations mention birds and winged steeds in Paradise. Showing mercy to animals in this world is itself a path to Allah’s forgiveness.',
    },
    quranOrHadithRef: 'Surah Az-Zukhruf 43:71 & Sahih al-Bukhari (Kindness to Animals)',
    sunnahTakeaway: 'Put out a tiny bowl of clean water for birds or be extra gentle with a pet today.',
    parentDinnerTip: 'Ask your child what animal they’d love to visit in Jannah, and share the Prophetic story of the person forgiven for giving water to a thirsty animal.',
  },
  {
    id: 'qa_pray_five_times',
    category: 'Salah & Worship',
    question: 'Why do Muslims pray 5 times every day?',
    keywords: ['pray', 'salah', 'namaz', 'five', '5', 'times', 'why'],
    answersByAge: {
      '3-5': 'Just like our tummy needs breakfast, lunch, and dinner, our heart loves saying hello to Allah 5 times a day so it stays shiny and happy!',
      '6-8': 'Salah is our 5 daily VIP meetings with Allah! It’s like recharging your heart’s battery from sunrise to bedtime so we never forget how much Allah loves and helps us.',
      '9-12': 'The five daily prayers were gifted directly to Prophet Muhammad ﷺ during Al-Isra wal-Mi’raj. They anchor our whole day—pausing stress, renewing gratitude, and keeping our character aligned with Allah’s guidance.',
    },
    quranOrHadithRef: 'Surah Ta-Ha 20:14 — "Establish Salah for My remembrance"',
    sunnahTakeaway: 'Before your next Salah, whisper: "Yay, it’s time to talk to Allah!"',
    parentDinnerTip: 'Use the "Heart Battery" analogy at dinner—ask your child which of the 5 prayers feels coziest to them and pray one Sunnah/Fard prayer side-by-side tonight.',
  },
  {
    id: 'qa_allah_hear_everyone',
    category: 'Allah & Faith',
    question: 'How can Allah hear millions of people’s Duas at the same time?',
    keywords: ['hear', 'dua', 'everyone', 'same time', 'listen', 'whisper'],
    answersByAge: {
      '3-5': 'Allah is As-Sami’—the All-Hearing! He can even hear a tiny ant walking on a rock at night, and He hears your smallest whisper right away!',
      '6-8': 'Human ears get confused when too many people talk at once, but Allah isn’t like humans! One of Allah’s 99 Names is As-Sami’ (The All-Hearing)—He listens to every heart in every language at the exact same moment without ever getting tired.',
      '9-12': 'Allah’s hearing has no biological limits. As-Sami’ hears every spoken prayer and even the silent thoughts inside our chests simultaneously (Surah Qaf 50:16), answering each person with perfect wisdom.',
    },
    quranOrHadithRef: 'Surah Al-Baqarah 2:186 — "Indeed, I am near; I respond to the call of the caller"',
    sunnahTakeaway: 'Make a tiny secret whisper Dua in your heart right now—Allah already heard it!',
    parentDinnerTip: 'Share a real personal story from your own life where Allah answered a Dua in an unexpected, loving way.',
  },
  {
    id: 'qa_who_are_angels',
    category: 'Jannah & Angels',
    question: 'Who are the Angels and what do they do?',
    keywords: ['angel', 'angels', 'jibril', 'malaikah', 'wings', 'write'],
    answersByAge: {
      '3-5': 'Angels are special helpers made of bright light! They never get grumpy, they love obeying Allah, and two kind angels stay with you to write down your smiles and good deeds!',
      '6-8': 'Allah created Angels (Mala’ikah) from light (Nur). Angel Jibril (AS) brought the Quran to Prophet Muhammad ﷺ, Angel Mika’il brings rain and provision, and two noble angels record our good deeds!',
      '9-12': 'Angels are honored creations made of light who obey Allah flawlessly. Beyond Jibril (revelation) and Mika’il (sustenance), the Kiraman Katibin record our deeds—and the angel on our right happily writes each good deed multiplied 10 times or more!',
    },
    quranOrHadithRef: 'Surah Al-Infitar 82:10–11 & Sahih Muslim (Angels created from Light)',
    sunnahTakeaway: 'Give the angel on your right shoulder a happy task today—say SubhanAllah 3 times!',
    parentDinnerTip: 'Make it joyful, never fearful: emphasize that the right-side angel eagerly writes good deeds x10, while the left-side angel waits hopefully for us to say Astaghfirullah.',
  },
  {
    id: 'qa_forget_bismillah',
    category: 'Daily Akhlaq',
    question: 'What if I forget to say Bismillah before eating?',
    keywords: ['bismillah', 'forget', 'eat', 'food', 'eating', 'forgot'],
    answersByAge: {
      '3-5': 'No worries! As soon as you remember, just say "Bismillahi awwalahu wa akhirahu" (In Allah’s name at the start and the end!) and keep smiling!',
      '6-8': 'Prophet Muhammad ﷺ gave us a clever rescue Dua! Whenever you remember mid-meal, simply say: "Bismillahi fi awwalihi wa akhirihi" — In the name of Allah at its beginning and its end.',
      '9-12': 'Islam is full of mercy! The Sunnah teaches that if we forget Bismillah at the start of a meal, saying "Bismillahi fi awwalihi wa akhirihi" restores the Barakah of the entire meal.',
    },
    quranOrHadithRef: 'Sunan Abi Dawud 3767 — Authentic Sunnah of Prophet Muhammad ﷺ',
    sunnahTakeaway: 'Practice saying "Bismillahi fi awwalihi wa akhirihi" twice so it’s ready anytime!',
    parentDinnerTip: 'Practice the "rescue Bismillah" playfully together at your next meal—even let your child gently remind Mom or Dad if they forget!',
  },
  {
    id: 'qa_why_quran_arabic',
    category: 'Quran & Prophets',
    question: 'Why is the Quran in Arabic if we speak other languages?',
    keywords: ['arabic', 'quran', 'language', 'english', 'urdu', 'hindi', 'understand'],
    answersByAge: {
      '3-5': 'Allah chose beautiful Arabic so Muslims in every country—India, Egypt, America, or Japan—can recite the exact same sweet words together like one big family!',
      '6-8': 'Keeping the Quran in its original Arabic protects every single letter from ever changing over 1,400 years, AND it lets Muslims across the whole world pray together in one shared language! We also read translations to understand its meaning.',
      '9-12': 'Arabic is extraordinarily rich and preserved letter-for-letter since revelation. Reading translations helps us reflect on guidance, while preserving the original Arabic unites the entire global Ummah in one unchanged Book.',
    },
    quranOrHadithRef: 'Surah Yusuf 12:2 & Surah Al-Hijr 15:9 (Preservation of the Quran)',
    sunnahTakeaway: 'Learn the meaning of 1 Arabic word from Surah Al-Fatihah today!',
    parentDinnerTip: 'Celebrate your child’s Arabic progress even if they only know a few letters—remind them Prophet Muhammad ﷺ said someone who tries hard while learning gets DOUBLE the reward!',
  },
  {
    id: 'qa_fasting_ramadan',
    category: 'Salah & Worship',
    question: 'Why do Muslims fast during Ramadan?',
    keywords: ['fast', 'fasting', 'ramadan', 'roza', 'hungry', 'water'],
    answersByAge: {
      '3-5': 'Ramadan is Allah’s special kindness month! Grown-ups fast to thank Allah for yummy food, remember to share with hungry people, and fill the house with Quran and lantern joy!',
      '6-8': 'Fasting builds a strong, patient heart (Taqwa). It reminds us how lucky we are to have clean food and water, inspires us to give charity (Sadaqah), and brings the whole family together for Suhoor and Iftar.',
      '9-12': 'Fasting trains self-control over body and tongue—helping us guard our words, increase empathy for those in need, and devote extra time to Quran and Dua during the blessed nights of Ramadan.',
    },
    quranOrHadithRef: 'Surah Al-Baqarah 2:183–185',
    sunnahTakeaway: 'Pick one small charity deed (like putting coins in a Sadaqah jar) to help someone in need.',
    parentDinnerTip: 'Talk about how Ramadan isn’t just about skipping food—it’s a "Kindness & Quran Bootcamp" for our words, eyes, and hands too.',
  },
  {
    id: 'qa_makes_allah_happy',
    category: 'Daily Akhlaq',
    question: 'What small things make Allah super happy with kids?',
    keywords: ['happy', 'love', 'allah', 'good deed', 'smile', 'reward'],
    answersByAge: {
      '3-5': 'Giving a big smile, listening to Mom and Dad, saying Bismillah, sharing a toy, and saying sorry gently—all of these make Allah super happy!',
      '6-8': 'Prophet Muhammad ﷺ taught us that even smiling at someone is Sadaqah (charity)! Telling the truth, loving parents, praying on time, and picking up litter from a path all bring Allah’s love.',
      '9-12': 'Allah loves consistent small deeds done sincerely—honoring parents, speaking truthfully, helping someone quietly, guarding Salah, and seeking beneficial knowledge.',
    },
    quranOrHadithRef: 'Jami’ at-Tirmidhi 1956 — "Your smile for your brother is charity"',
    sunnahTakeaway: 'Give 3 genuine smiles to family members today for free Sadaqah rewards!',
    parentDinnerTip: 'Start a quick "Good Deed Highlight" at dinner where everyone—parents included—shares one small deed they did today for Allah’s sake.',
  },
  {
    id: 'qa_prophets_favorite_story',
    category: 'Quran & Prophets',
    question: 'Who was Prophet Muhammad ﷺ as a child?',
    keywords: ['prophet', 'muhammad', 'child', 'boy', 'story', 'kind'],
    answersByAge: {
      '3-5': 'Prophet Muhammad ﷺ was the kindest, gentlest boy ever! Even when he was small, he never told a lie, loved helping his grandfather and uncle, and was always sweet to animals and friends.',
      '6-8': 'Prophet Muhammad ﷺ grew up as an orphan cared for with great love by his grandfather Abdul-Muttalib and uncle Abu Talib. Everyone in Makkah trusted him so much they nicknamed him As-Sadiq (The Truthful) and Al-Amin (The Trustworthy)!',
      '9-12': 'Growing up an orphan shaped Prophet Muhammad’s ﷺ extraordinary empathy. As a youth he shepherded sheep with patience, rejected idols, stood up for fairness in the Hilf al-Fudul pact, and earned the city’s universal trust as Al-Amin.',
    },
    quranOrHadithRef: 'Surah Al-Qalam 68:4 — "Indeed, you are of a great moral character"',
    sunnahTakeaway: 'Send Salawat right now: "Allahumma salli ‘ala Muhammad!"',
    parentDinnerTip: 'Ask your child: "If Prophet Muhammad ﷺ visited our house for dinner tonight, what would you show him first?" Kids give the sweetest answers!',
  },
  {
    id: 'qa_bad_dream',
    category: 'Allah & Faith',
    question: 'What should I do if I have a scary dream at night?',
    keywords: ['dream', 'nightmare', 'scary', 'scared', 'sleep', 'monster'],
    answersByAge: {
      '3-5': 'Say "A’udhu billahi minash-shaytanir-rajim," gently puff to your left side 3 times, roll over to your other side, and ask Allah to protect you—bad dreams can NEVER hurt you!',
      '6-8': 'Prophet Muhammad ﷺ taught us a 3-step bedtime shield: seek refuge in Allah ("A’udhu billah..."), puff lightly to your left 3 times, turn over to your other side, and don’t retell the scary dream—Allah immediately protects you!',
      '9-12': 'In Sahih Muslim, Prophet Muhammad ﷺ reassured us that bad dreams have zero power to harm anyone. Seek refuge in Allah from Shaytan, lightly blow left three times, change sleeping sides, and remember Ayat al-Kursi.',
    },
    quranOrHadithRef: 'Sahih Muslim 2261 — Sunnah Protection After a Bad Dream',
    sunnahTakeaway: 'Recite Ayat al-Kursi (or Al-Ikhlas, Al-Falaq & An-Nas) tonight for an angel guard until morning!',
    parentDinnerTip: 'Teach the 3-step Sunnah response during daytime when your child is relaxed, so they feel empowered if they ever wake up at night.',
  },
  {
    id: 'qa_halal_food',
    category: 'Daily Akhlaq',
    question: 'Why do Muslims eat Halal food?',
    keywords: ['halal', 'haram', 'pork', 'food', 'meat', 'eat'],
    answersByAge: {
      '3-5': 'Halal means clean, good, and blessed by Allah! Allah loves our tummies and hearts so much that He chose pure, healthy foods for us and asked us to say Bismillah.',
      '6-8': 'Halal means pure, kind, and allowed by Allah. Eating Halal shows gratitude to Allah, ensures animals are treated with mercy, and keeps our body and heart healthy and blessed!',
      '9-12': 'Halal & Tayyib (lawful and wholesome) is about spiritual mindfulness, compassion toward animals, and obeying Allah’s wisdom in what nourishes our body and soul.',
    },
    quranOrHadithRef: 'Surah Al-Baqarah 2:168 — "Eat of what is lawful (Halal) and good (Tayyib)"',
    sunnahTakeaway: 'Next time you enjoy a snack, thank Allah with Alhamdulillah for pure, wholesome food!',
    parentDinnerTip: 'Frame Halal around abundance and gratitude ("Look at all the delicious Halal foods Allah blessed us with!") rather than just a list of "no’s."',
  },
];

const ASK_LOG_KEY = 'ilmizo_kids_ask_log_v1';

export function getAgeTierFromAge(age: number): KidsAgeTier {
  if (age <= 5) return '3-5';
  if (age <= 8) return '6-8';
  return '9-12';
}

export function searchSafeKidsQA(query: string, category?: KidsAskCategory | 'All'): KidsIslamicQAItem[] {
  const clean = query.trim().toLowerCase();
  const base =
    category && category !== 'All'
      ? SAFE_KIDS_ISLAMIC_QA.filter((item) => item.category === category)
      : SAFE_KIDS_ISLAMIC_QA;
  if (!clean) return base;

  const words = clean.split(/\s+/).filter((w) => w.length >= 2);
  const scored = base
    .map((item) => {
      const hay = `${item.question} ${item.keywords.join(' ')} ${item.category}`.toLowerCase();
      let score = 0;
      if (hay.includes(clean)) score += 10;
      for (const w of words) {
        if (item.keywords.some((k) => k.includes(w) || w.includes(k))) score += 4;
        if (item.question.toLowerCase().includes(w)) score += 3;
      }
      return { item, score };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score);

  return scored.map((s) => s.item);
}

export function loadChildAskedQuestionsLog(childId?: string): ChildAskedQuestionLog[] {
  if (typeof localStorage === 'undefined') return [];
  try {
    const raw = localStorage.getItem(ASK_LOG_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as ChildAskedQuestionLog[];
    if (!Array.isArray(parsed)) return [];
    return childId ? parsed.filter((entry) => entry.childId === childId) : parsed;
  } catch {
    return [];
  }
}

export function recordChildAskedQuestion(params: {
  childId: string;
  childName: string;
  qa: KidsIslamicQAItem;
  customPrompt?: string;
}): ChildAskedQuestionLog[] {
  const existing = loadChildAskedQuestionsLog();
  const entry: ChildAskedQuestionLog = {
    id: `ask_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
    childId: params.childId,
    childName: params.childName,
    qaId: params.qa.id,
    questionText: params.customPrompt?.trim() || params.qa.question,
    category: params.qa.category,
    parentDinnerTip: params.qa.parentDinnerTip,
    askedAtIso: new Date().toISOString(),
    discussedByParent: false,
  };
  // Deduplicate immediate repeat of same qaId for same child at top
  const deduped = existing.filter(
    (e, idx) => !(idx === 0 && e.childId === params.childId && e.qaId === params.qa.id)
  );
  const next = [entry, ...deduped].slice(0, 40);
  if (typeof localStorage !== 'undefined') {
    try {
      localStorage.setItem(ASK_LOG_KEY, JSON.stringify(next));
    } catch {
      // ignore quota errors
    }
  }
  return next;
}

export function toggleAskedQuestionDiscussed(logId: string): ChildAskedQuestionLog[] {
  const existing = loadChildAskedQuestionsLog();
  const next = existing.map((e) =>
    e.id === logId ? { ...e, discussedByParent: !e.discussedByParent } : e
  );
  if (typeof localStorage !== 'undefined') {
    try {
      localStorage.setItem(ASK_LOG_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  }
  return next;
}

// ============================================================================
// 3. MADRASAH HIFZ HOMEWORK TRACKER + CHILD VOICE CHECK-IN
// ============================================================================

export type MadrasahHomeworkStatus = 'assigned' | 'submitted' | 'approved';

export interface MadrasahHifzAssignment {
  id: string;
  childId: string;
  surahNumber: number;
  surahName: string;
  startAyah: number;
  endAyah: number;
  dueLabel: string;
  bonusStars: number;
  parentNote: string;
  status: MadrasahHomeworkStatus;
  assignedAtIso: string;
  submission?: {
    submittedAtIso: string;
    durationSec: number;
    audioDataUrl?: string;
    selfRating: 'proud' | 'practicing';
    childNote?: string;
  };
  approvedAtIso?: string;
}

const MADRASAH_HIFZ_KEY = 'ilmizo_madrasah_hifz_v1';

export const MADRASAH_JUZ_AMMA_PRESETS: Array<{
  surahNumber: number;
  surahName: string;
  totalAyahs: number;
}> = [
  { surahNumber: 1, surahName: 'Surah Al-Fatihah', totalAyahs: 7 },
  { surahNumber: 112, surahName: 'Surah Al-Ikhlas', totalAyahs: 4 },
  { surahNumber: 113, surahName: 'Surah Al-Falaq', totalAyahs: 5 },
  { surahNumber: 114, surahName: 'Surah An-Nas', totalAyahs: 6 },
  { surahNumber: 108, surahName: 'Surah Al-Kawthar', totalAyahs: 3 },
  { surahNumber: 110, surahName: 'Surah An-Nasr', totalAyahs: 3 },
  { surahNumber: 103, surahName: 'Surah Al-Asr', totalAyahs: 3 },
  { surahNumber: 107, surahName: 'Surah Al-Ma’un', totalAyahs: 7 },
  { surahNumber: 106, surahName: 'Surah Quraysh', totalAyahs: 4 },
  { surahNumber: 105, surahName: 'Surah Al-Fil', totalAyahs: 5 },
  { surahNumber: 97, surahName: 'Surah Al-Qadr', totalAyahs: 5 },
  { surahNumber: 94, surahName: 'Surah Ash-Sharh', totalAyahs: 8 },
  { surahNumber: 93, surahName: 'Surah Ad-Duha', totalAyahs: 11 },
];

export function loadAllMadrasahAssignments(): MadrasahHifzAssignment[] {
  if (typeof localStorage === 'undefined') return [];
  try {
    const raw = localStorage.getItem(MADRASAH_HIFZ_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as MadrasahHifzAssignment[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function persistMadrasahAssignments(list: MadrasahHifzAssignment[]): void {
  if (typeof localStorage === 'undefined') return;
  try {
    localStorage.setItem(MADRASAH_HIFZ_KEY, JSON.stringify(list));
  } catch {
    // If audioDataUrl exceeds quota, gracefully strip oldest audio payloads and retry
    const trimmed = list.map((item, idx) =>
      idx > 2 && item.submission?.audioDataUrl
        ? { ...item, submission: { ...item.submission, audioDataUrl: undefined } }
        : item
    );
    try {
      localStorage.setItem(MADRASAH_HIFZ_KEY, JSON.stringify(trimmed));
    } catch {
      // ignore
    }
  }
}

export function getActiveMadrasahAssignmentForChild(
  childId: string
): MadrasahHifzAssignment {
  const all = loadAllMadrasahAssignments().filter((a) => a.childId === childId);
  const pending = all.find((a) => a.status !== 'approved');
  if (pending) return pending;
  if (all.length > 0) return all[0];

  // Friendly default starter homework so both Kids & Parent Hub feel immediately alive
  return {
    id: `hifz_default_${childId}`,
    childId,
    surahNumber: 112,
    surahName: 'Surah Al-Ikhlas',
    startAyah: 1,
    endAyah: 4,
    dueLabel: 'This Friday',
    bonusStars: 15,
    parentNote: 'Listen with Qari Alafasy 3 times, then record your sweet voice for Mom & Dad!',
    status: 'assigned',
    assignedAtIso: new Date().toISOString(),
  };
}

export function assignMadrasahHomework(params: {
  childId: string;
  surahNumber: number;
  surahName: string;
  startAyah: number;
  endAyah: number;
  dueLabel: string;
  bonusStars: number;
  parentNote: string;
}): MadrasahHifzAssignment {
  const safeStart = Math.max(1, Math.floor(params.startAyah));
  const safeEnd = Math.max(safeStart, Math.floor(params.endAyah));
  const assignment: MadrasahHifzAssignment = {
    id: `hifz_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
    childId: params.childId,
    surahNumber: params.surahNumber,
    surahName: params.surahName,
    startAyah: safeStart,
    endAyah: safeEnd,
    dueLabel: params.dueLabel.trim() || 'This Friday',
    bonusStars: Math.max(5, Math.min(50, Math.round(params.bonusStars || 15))),
    parentNote:
      params.parentNote.trim() ||
      'Recite clearly with Tajweed and send your recording to Mom & Dad!',
    status: 'assigned',
    assignedAtIso: new Date().toISOString(),
  };

  const existing = loadAllMadrasahAssignments().filter(
    (a) => !(a.childId === params.childId && a.status === 'assigned')
  );
  persistMadrasahAssignments([assignment, ...existing].slice(0, 20));
  return assignment;
}

export function submitMadrasahVoiceCheckin(params: {
  assignment: MadrasahHifzAssignment;
  durationSec: number;
  audioDataUrl?: string;
  selfRating: 'proud' | 'practicing';
  childNote?: string;
}): MadrasahHifzAssignment {
  const updated: MadrasahHifzAssignment = {
    ...params.assignment,
    status: 'submitted',
    submission: {
      submittedAtIso: new Date().toISOString(),
      durationSec: Math.max(1, Math.round(params.durationSec)),
      audioDataUrl: params.audioDataUrl,
      selfRating: params.selfRating,
      childNote: params.childNote?.trim() || undefined,
    },
  };
  const existing = loadAllMadrasahAssignments().filter((a) => a.id !== updated.id);
  persistMadrasahAssignments([updated, ...existing].slice(0, 20));
  return updated;
}

export function approveMadrasahCheckin(assignmentId: string): MadrasahHifzAssignment | null {
  const all = loadAllMadrasahAssignments();
  let approvedItem: MadrasahHifzAssignment | null = null;
  const next = all.map((item) => {
    if (item.id !== assignmentId) return item;
    approvedItem = {
      ...item,
      status: 'approved',
      approvedAtIso: new Date().toISOString(),
    };
    return approvedItem;
  });
  if (approvedItem) {
    persistMadrasahAssignments(next);
  }
  return approvedItem;
}

// ============================================================================
// 4. AUTO-GENERATED PERSONALIZED PRINTABLE "SCREEN-FREE" TARBIYAH KITS
// ============================================================================

export type PrintableKitType = 'salah_30_day' | 'arabic_tracing' | 'good_deeds_poster';

export interface PrintableKitMeta {
  id: PrintableKitType;
  title: string;
  subtitle: string;
  freeTier: boolean;
  pageNote: string;
}

export const PRINTABLE_KITS_CATALOG: PrintableKitMeta[] = [
  {
    id: 'salah_30_day',
    title: '30-Day Salah Sticker Chart',
    subtitle: '5 daily prayer bubbles × 30 days + star tally box',
    freeTier: true,
    pageNote: 'Print A4 · Put on bedroom wall or fridge',
  },
  {
    id: 'arabic_tracing',
    title: 'Noorani Qaida Tracing Sheet',
    subtitle: 'Large dotted Arabic letters (Alif to Ya) + pronunciation guide',
    freeTier: false,
    pageNote: 'Print A4 · Pencil & crayon tracing practice',
  },
  {
    id: 'good_deeds_poster',
    title: '21-Day Sunnah Kindness Poster',
    subtitle: '21 screen-free daily Sunnah deeds + family reward goal',
    freeTier: false,
    pageNote: 'Print A4 · Color each badge after completing',
  },
];

const ARABIC_TRACING_LETTERS: Array<{ ar: string; name: string }> = [
  { ar: 'ا', name: 'Alif' },
  { ar: 'ب', name: 'Ba' },
  { ar: 'ت', name: 'Ta' },
  { ar: 'ث', name: 'Tha' },
  { ar: 'ج', name: 'Jeem' },
  { ar: 'ح', name: 'Ha' },
  { ar: 'خ', name: 'Kha' },
  { ar: 'د', name: 'Dal' },
  { ar: 'ذ', name: 'Dhal' },
  { ar: 'ر', name: 'Ra' },
  { ar: 'ز', name: 'Zay' },
  { ar: 'س', name: 'Seen' },
  { ar: 'ش', name: 'Sheen' },
  { ar: 'ص', name: 'Sad' },
  { ar: 'ض', name: 'Dad' },
  { ar: 'ط', name: 'Ta' },
  { ar: 'ظ', name: 'Za' },
  { ar: 'ع', name: 'Ayn' },
  { ar: 'غ', name: 'Ghayn' },
  { ar: 'ف', name: 'Fa' },
  { ar: 'ق', name: 'Qaf' },
  { ar: 'ك', name: 'Kaf' },
  { ar: 'ل', name: 'Lam' },
  { ar: 'م', name: 'Meem' },
  { ar: 'ن', name: 'Noon' },
  { ar: 'ه', name: 'Ha' },
  { ar: 'و', name: 'Waw' },
  { ar: 'ي', name: 'Ya' },
];

const SUNNAH_21_DEEDS = [
  'Say Bismillah',
  'Smile at Family',
  'Help Tidy Toys',
  'Pray on Time',
  'Dua for Parents',
  'Share a Snack',
  'Speak Truthfully',
  'Read 3 Ayahs',
  'Say Salam First',
  'Give Sadaqah',
  'Feed a Bird',
  'Drink Sitting',
  'Say Alhamdulillah',
  'Hug Mom & Dad',
  'Be Patient',
  'Clean Wudu',
  'Sleep on Right',
  'Learn 1 Dua',
  'Kind to Sibling',
  'Say JazakAllah',
  'Jumuah Sunnah',
];

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

/**
 * Renders a crisp high-resolution A4-proportioned printable PNG Data URL
 * personalized with the child's name, ready for direct download or home printing.
 */
export function renderPersonalizedPrintableKitDataUrl(params: {
  kitType: PrintableKitType;
  childName: string;
  rewardGoal?: string;
}): string | null {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  const W = 1200;
  const H = 1680;
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const safeName = params.childName.trim() || 'Ayaan';

  // Crisp printable ivory-white A4 sheet with Deep Emerald & Gold border
  ctx.fillStyle = '#FFFDF8';
  ctx.fillRect(0, 0, W, H);

  ctx.strokeStyle = '#14532D';
  ctx.lineWidth = 10;
  drawRoundedRect(ctx, 32, 32, W - 64, H - 64, 34);
  ctx.stroke();

  ctx.strokeStyle = '#D97706';
  ctx.lineWidth = 3;
  drawRoundedRect(ctx, 48, 48, W - 96, H - 96, 26);
  ctx.stroke();

  // Emerald storybook top header banner
  const grad = ctx.createLinearGradient(72, 72, W - 72, 240);
  grad.addColorStop(0, '#0E3F24');
  grad.addColorStop(1, '#166534');
  ctx.fillStyle = grad;
  drawRoundedRect(ctx, 72, 72, W - 144, 175, 24);
  ctx.fill();

  ctx.fillStyle = '#FDE68A';
  ctx.font = 'bold 24px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('ILMIZO KIDS TARBIYAH · SCREEN-FREE PRINTABLE KIT', W / 2, 118);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 46px sans-serif';
  const mainTitle =
    params.kitType === 'salah_30_day'
      ? `${safeName}’s 30-Day Salah Sticker Chart`
      : params.kitType === 'arabic_tracing'
      ? `${safeName}’s Arabic Letter Tracing Sheet`
      : `${safeName}’s 21-Day Sunnah Kindness Poster`;
  ctx.fillText(mainTitle, W / 2, 176);

  ctx.fillStyle = '#DCFCE7';
  ctx.font = '600 22px sans-serif';
  const sub =
    params.kitType === 'salah_30_day'
      ? 'Color a circle or place a star sticker after every prayer!'
      : params.kitType === 'arabic_tracing'
      ? 'Trace each Arabic letter carefully from right to left and say its name aloud!'
      : 'Color each golden medal when you complete a real-world Sunnah deed!';
  ctx.fillText(sub, W / 2, 218);

  if (params.kitType === 'salah_30_day') {
    const prayers = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];
    // Two balanced columns: Days 1–15 on left, Days 16–30 on right
    const renderColumn = (startDay: number, offsetX: number) => {
      ctx.fillStyle = '#14532D';
      ctx.font = 'bold 20px sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('Day', offsetX + 8, 298);
      ctx.textAlign = 'center';
      prayers.forEach((p, idx) => {
        ctx.fillText(p, offsetX + 110 + idx * 80, 298);
      });

      for (let row = 0; row < 15; row++) {
        const day = startDay + row;
        const y = 324 + row * 78;
        ctx.fillStyle = row % 2 === 0 ? '#F4FAF5' : '#FFFFFF';
        drawRoundedRect(ctx, offsetX, y, 496, 64, 14);
        ctx.fill();
        ctx.strokeStyle = '#D1FAE5';
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.fillStyle = '#14532D';
        ctx.font = 'bold 22px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(`Day ${day}`, offsetX + 14, y + 40);

        for (let c = 0; c < 5; c++) {
          ctx.beginPath();
          ctx.arc(offsetX + 110 + c * 80, y + 32, 20, 0, Math.PI * 2);
          ctx.fillStyle = '#FFFFFF';
          ctx.fill();
          ctx.strokeStyle = '#16A34A';
          ctx.lineWidth = 2.5;
          ctx.stroke();
        }
      }
    };

    renderColumn(1, 82);
    renderColumn(16, 622);
  } else if (params.kitType === 'arabic_tracing') {
    // 4 columns × 7 rows = 28 Arabic letters (Alif -> Ya)
    const cols = 4;
    const cellW = 248;
    const cellH = 166;
    const startX = 84;
    const startY = 278;

    ARABIC_TRACING_LETTERS.forEach((item, idx) => {
      const col = cols - 1 - (idx % cols); // Right-to-left Arabic order
      const row = Math.floor(idx / cols);
      const x = startX + col * (cellW + 14);
      const y = startY + row * (cellH + 14);

      ctx.fillStyle = '#FFFFFF';
      drawRoundedRect(ctx, x, y, cellW, cellH, 18);
      ctx.fill();
      ctx.strokeStyle = '#A7F3D0';
      ctx.lineWidth = 2.5;
      ctx.stroke();

      // Dotted baseline guide
      ctx.save();
      ctx.setLineDash([7, 7]);
      ctx.strokeStyle = '#CBD5E1';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x + 18, y + 116);
      ctx.lineTo(x + cellW - 18, y + 116);
      ctx.stroke();
      ctx.restore();

      // Solid model letter on right + faint traceable ghost letter on left
      ctx.textAlign = 'center';
      ctx.fillStyle = '#14532D';
      ctx.font = 'bold 64px serif';
      ctx.fillText(item.ar, x + cellW - 58, y + 96);

      ctx.fillStyle = '#CBD5E1';
      ctx.font = 'bold 64px serif';
      ctx.fillText(item.ar, x + 64, y + 96);

      ctx.fillStyle = '#B45309';
      ctx.font = 'bold 20px sans-serif';
      ctx.fillText(item.name, x + cellW / 2, y + 148);
    });
  } else {
    // 21-Day Sunnah Kindness Poster: 3 columns × 7 rows of medal badges
    const cols = 3;
    const cellW = 330;
    const cellH = 162;
    const startX = 84;
    const startY = 282;

    SUNNAH_21_DEEDS.forEach((deed, idx) => {
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      const x = startX + col * (cellW + 21);
      const y = startY + row * (cellH + 16);

      ctx.fillStyle = row % 2 === 0 ? '#FEFCE8' : '#F0FDF4';
      drawRoundedRect(ctx, x, y, cellW, cellH, 22);
      ctx.fill();
      ctx.strokeStyle = '#F59E0B';
      ctx.lineWidth = 2.5;
      ctx.stroke();

      // Circle for coloring/sticker
      ctx.beginPath();
      ctx.arc(x + 56, y + cellH / 2, 34, 0, Math.PI * 2);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      ctx.strokeStyle = '#14532D';
      ctx.lineWidth = 3;
      ctx.stroke();

      ctx.fillStyle = '#14532D';
      ctx.font = 'bold 24px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`${idx + 1}`, x + 56, y + cellH / 2 + 8);

      ctx.textAlign = 'left';
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 24px sans-serif';
      ctx.fillText(deed, x + 106, y + cellH / 2 - 4);

      ctx.fillStyle = '#64748B';
      ctx.font = '600 17px sans-serif';
      ctx.fillText('Color badge when done ★', x + 106, y + cellH / 2 + 26);
    });
  }

  // Footer reward & parent signature strip
  ctx.fillStyle = '#FEF3C7';
  drawRoundedRect(ctx, 82, H - 154, W - 164, 78, 18);
  ctx.fill();
  ctx.strokeStyle = '#F59E0B';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  ctx.textAlign = 'left';
  ctx.fillStyle = '#92400E';
  ctx.font = 'bold 24px sans-serif';
  const rewardText = params.rewardGoal?.trim()
    ? `Family Celebration Reward: ${params.rewardGoal.trim()}`
    : `Family Reward Goal: ____________________________`;
  ctx.fillText(rewardText, 112, H - 107);

  ctx.textAlign = 'right';
  ctx.fillStyle = '#14532D';
  ctx.font = 'bold 22px sans-serif';
  ctx.fillText('Mom / Dad Sign: ____________', W - 112, H - 107);

  return canvas.toDataURL('image/png');
}
