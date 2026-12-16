/**
 * Curated Offline Islamic Books Library ("Ilmizo Kutubkhana")
 * 16 Authentic Classical & Essential Islamic Books across 6 Categories
 * with offline-readable chapters, Arabic Ayah/Hadith epigraphs, and practical life takeaways.
 */

export type IslamicBookCategory =
  | 'Hadith'
  | 'Seerah'
  | 'Tazkiyah'
  | 'Fiqh & Salah'
  | 'Duas & Adhkar'
  | 'Family & Tarbiyah';

export const ISLAMIC_BOOK_CATEGORIES: IslamicBookCategory[] = [
  'Hadith',
  'Seerah',
  'Tazkiyah',
  'Fiqh & Salah',
  'Duas & Adhkar',
  'Family & Tarbiyah',
];

export interface IslamicBookChapter {
  id: string;
  number: number;
  title: string;
  arabicQuote: string;
  quoteRef: string;
  paragraphs: string[];
  keyTakeaway: string;
}

export interface IslamicBookPalette {
  coverFrom: string;
  coverTo: string;
  spine: string;
  accent: string;
}

export interface IslamicBookItem {
  id: string;
  title: string;
  arabicTitle: string;
  author: string;
  category: IslamicBookCategory;
  readingTimeMin: number;
  level: 'Essential' | 'Foundational' | 'Deep Study';
  sourceLabel: string;
  summary: string;
  palette: IslamicBookPalette;
  chapters: IslamicBookChapter[];
  featured?: boolean;
  searchKeywords?: string[];
}

export const ISLAMIC_BOOKS_CATALOG: IslamicBookItem[] = [
  {
    id: 'sword-of-allah-khalid',
    title: 'Sword of Allah: Khalid Bin Al-Waleed (RA)',
    arabicTitle: 'سيف الله خالد بن الوليد',
    author: 'A.I. Akram',
    category: 'Seerah',
    readingTimeMin: 38,
    level: 'Deep Study',
    sourceLabel: 'A Biographical Study of One of the Greatest Military Generals in History',
    summary:
      'The complete biographical masterpiece chronicling Khalid ibn al-Walid (RA) — unbeaten in over 100 battles, honored by the Prophet ﷺ as Sayfullah (The Sword of Allah), and renowned equally for tactical brilliance and breathtaking humility.',
    featured: true,
    searchKeywords: ['khalid', 'waleed', 'walid', 'sword of allah', 'sayfullah', 'akram', 'yarmouk', 'mutah', 'general', 'sahaba'],
    palette: {
      coverFrom: '#1C1917',
      coverTo: '#09090B',
      spine: '#040405',
      accent: '#F5C451',
    },
    chapters: [
      {
        id: 'ch-1',
        number: 1,
        title: 'Early Years in Makkah & Turning Point to Islam',
        arabicQuote: 'مَا كَانَ مِثْلُكَ يَجْهَلُ الْإِسْلَامَ وَلَوْ جَعَلْتَ نِكَايَتَكَ وَجِدَّكَ مَعَ الْمُسْلِمِينَ كَانَ خَيْرًا لَكَ',
        quoteRef: 'Letter of Al-Walid ibn al-Walid to Khalid · 8 AH (Sirah Ibn Hisham)',
        paragraphs: [
          'Born into the noble clan of Banu Makhzum in Makkah, Khalid ibn al-Walid grew up mastering horsemanship, swordsmanship, and desert leadership. Before embracing Islam, his sharp tactical instincts turned the tide at Uhud — yet deep inside, his honest heart began questioning why a message of truth kept growing despite every obstacle.',
          'Following the Treaty of Hudaybiyyah and a moving letter from his brother Al-Walid quoting the Prophet ﷺ asking about Khalid, he rode out toward Madinah in 8 AH. Along the road he met ‘Amr ibn al-‘As and ‘Uthman ibn Talhah heading for the very same purpose.',
          'When Khalid placed his hand in the hand of the Messenger of Allah ﷺ and asked whether Islam wiped away his past hostility, the Prophet ﷺ gently assured him: "Islam erases everything that came before it." From that day forward, every ounce of Khalid’s courage belonged solely to Allah.',
        ],
        keyTakeaway:
          'Never write anyone off — the fiercest heart can become Allah’s most devoted servant when truth enters it with sincerity.',
      },
      {
        id: 'ch-2',
        number: 2,
        title: 'Battle of Mu’tah — Earning the Title "Sayfullah"',
        arabicQuote: 'ثُمَّ أَخَذَ الرَّايَةَ سَيْفٌ مِنْ سُيُوفِ اللَّهِ حَتَّى فَتَحَ اللَّهُ عَلَيْهِمْ',
        quoteRef: 'Sahih al-Bukhari 4262 · Battle of Mu’tah (8 AH)',
        paragraphs: [
          'Barely months after embracing Islam, Khalid marched north with 3,000 Muslims to Mu’tah in southern Syria, where an overwhelming Byzantine-allied host awaited them. One after another, the three appointed commanders — Zayd ibn Harithah, Ja‘far ibn Abi Talib, and ‘Abdullah ibn Rawahah (RA) — attained martyrdom while holding the banner high.',
          'With the Muslim ranks in danger of annihilation, the soldiers handed the standard to Khalid. Fighting with astonishing intensity, nine swords shattered in his hand that day until only a broad Yemeni blade remained. Yet brute bravery alone was not his genius — discipline and strategy were.',
          'Overnight, Khalid completely reshuffled the army’s wings, brought rear units forward kicking up massive desert dust clouds, and convinced the enemy that fresh reinforcements had arrived from Madinah. At dawn he executed one of history’s most celebrated fighting withdrawals, bringing the Muslim army safely home. In Madinah, the Prophet ﷺ wept for the martyrs and announced that a "Sword among the Swords of Allah" had taken the banner.',
        ],
        keyTakeaway:
          'True courage combines fearless resolve with calm, intelligent strategy that protects the lives entrusted to you.',
      },
      {
        id: 'ch-3',
        number: 3,
        title: 'Conquest of Makkah, Hunayn & Preserving Unity',
        arabicQuote: 'وَقُلْ جَاءَ الْحَقُّ وَزَهَقَ الْبَاطِلُ إِنَّ الْبَاطِلَ كَانَ زَهُوقًا',
        quoteRef: 'Surah Al-Isra 17:81 · Conquest of Makkah (8 AH)',
        paragraphs: [
          'During the peaceful Conquest of Makkah in Ramadan 8 AH, Khalid commanded the southern column entering the sacred city under strict prophetic instruction to avoid bloodshed unless attacked. Soon after, he stood steadfast alongside the Prophet ﷺ at Hunayn and later led missions calling tribes to Tawheed.',
          'After the passing of the Messenger of Allah ﷺ, a storm of apostasy and false prophets threatened to fracture Arabia. Khalifah Abu Bakr as-Siddiq (RA) dispatched Khalid as the spearhead of unity. Across Buzakhah and the fierce Battle of Yamamah against Musaylimah, Khalid rallied wavering ranks with the rallying cry "Ya Muhammadah!" and secured the survival of the nascent Islamic state.',
          'Through every crisis, A.I. Akram highlights how Khalid’s speed of decision and personal presence at the hardest point of the field transformed hesitation into unshakable morale.',
        ],
        keyTakeaway:
          'When times of confusion test the community, steady leadership, loyalty to truth, and refusal to panic preserve unity.',
      },
      {
        id: 'ch-4',
        number: 4,
        title: 'The Lightning Campaign of Iraq & Battle of Chains',
        arabicQuote: 'كَم مِّن فِئَةٍ قَلِيلَةٍ غَلَبَتْ فِئَةً كَثِيرَةً بِإِذْنِ اللَّهِ وَاللَّهُ مَعَ الصَّابِرِينَ',
        quoteRef: 'Surah Al-Baqarah 2:249 · Campaigns of Lower Iraq (12 AH)',
        paragraphs: [
          'Ordered by Abu Bakr (RA) to secure the Euphrates frontier against the mighty Sassanid Persian Empire, Khalid marched into Iraq with roughly 18,000 men. Before striking, he wrote to the Persian governor Hormuz offering the classic Islamic terms of peace and justice, reminding him that he brought men "who love the Hereafter as much as you love worldly luxury."',
          'At the Battle of Chains (Dhat as-Salasil), Khalid outmaneuvered Hormuz by forcing the heavily armored Persians to march in desert heat before engaging them on ground of his choosing. Victory followed victory at River (Madhar), Walajah — where Khalid executed a double-envelopment maneuver centuries before modern military academies studied it — Ullays, and the peaceful treaty of Al-Hira.',
          'Within fifteen months, Khalid secured all of southern Iraq while protecting local farmers and townspeople from plunder, proving that discipline and justice won hearts as decisively as valor won fields.',
        ],
        keyTakeaway:
          'Preparation, speed, and moral discipline toward non-combatants turn small resources into extraordinary impact.',
      },
      {
        id: 'ch-5',
        number: 5,
        title: 'March Across the Waterless Desert & Battle of Yarmouk',
        arabicQuote: 'إِن يَنصُرْكُمُ اللَّهُ فَلَا غَالِبَ لَكُمْ',
        quoteRef: 'Surah Ali ‘Imran 3:160 · Battle of Yarmouk (15 AH)',
        paragraphs: [
          'When Byzantine Emperor Heraclius mobilized vast armies to crush the Muslim corps in Syria, Abu Bakr (RA) sent an urgent dispatch to Khalid: "Leave Iraq and rescue your brothers in Sham." Taking the standard roads would take weeks; Khalid chose the impossible — a direct eighteen-day crossing across the trackless, waterless Samawah desert.',
          'Using an ingenious system of water-laden camels guided by Rafi‘ ibn ‘Umayrah, Khalid emerged behind Byzantine lines at Bosra and Damascus like lightning from a clear sky. He united the four separate Muslim corps into one cohesive force along the dramatic ravines of the Yarmouk River.',
          'Over six grueling days of the Battle of Yarmouk, Khalid created the legendary Mobile Guard — an elite cavalry reserve that plugged every threatened gap and finally split the Byzantine cavalry from its infantry on the sixth day. It stood as one of the most decisive strategic victories in world history.',
        ],
        keyTakeaway:
          'Bold thinking combined with teamwork transforms separate efforts into an unstoppable unified force.',
      },
      {
        id: 'ch-6',
        number: 6,
        title: 'Ultimate Humility: Relieved of Command & Final Legacy',
        arabicQuote: 'إِنِّي لَا أُقَاتِلُ لِعُمَرَ وَإِنَّمَا أُقَاتِلُ لِرَبِّ عُمَرَ',
        quoteRef: 'Words of Khalid ibn al-Walid (RA) · At-Tabari & Ibn Kathir',
        paragraphs: [
          'Perhaps the greatest victory of Khalid ibn al-Walid’s life did not happen with a sword — it happened over his own ego. When Khalifah ‘Umar ibn al-Khattab (RA) feared people were attributing victory to Khalid rather than to Allah alone, he reassigned supreme command to Abu ‘Ubaydah ibn al-Jarrah (RA).',
          'A lesser general might have rebelled or retired in bitterness. Khalid immediately saluted Abu ‘Ubaydah, handed over the seal of command without a single word of protest, and fought on the front lines as an ordinary soldier, declaring: "I do not fight for ‘Umar; I fight for the Lord of ‘Umar!"',
          'Years later in Homs (21 AH), the undefeated general lay on his bed with over a hundred battle scars across his body, weeping gently because he longed for martyrdom. His wife comforted him: "You are Sayfullah — and the Sword of Allah could never be broken by an enemy’s hand." He left behind nothing of worldly wealth except his horse, his armor, and an immortal lesson in sincerity.',
        ],
        keyTakeaway:
          'Serve Allah for His pleasure alone — not for titles, praise, or rank. Humility at the peak of success is true greatness.',
      },
    ],
  },
  {
    id: 'tareekh-se-sabaq-israr',
    title: 'Tareekh Se Sabaq',
    arabicTitle: 'دروس من التاريخ الإسلامي',
    author: 'Dr. Israr Ahmed',
    category: 'Tazkiyah',
    readingTimeMin: 32,
    level: 'Deep Study',
    sourceLabel: 'Do Muslim Qaumon Ke Maazi, Haal Aur Mustaqbil Par Ek Soch Aur Tafakkur',
    summary:
      'Dr. Israr Ahmed’s thought-provoking historical reflection analyzing the past glory, present crisis, and future revival of Muslim nations through the Quranic laws of history (Sunnatullah).',
    featured: true,
    searchKeywords: ['tareekh', 'tarikh', 'sabaq', 'israr', 'dr israr ahmed', 'history', 'ummah', 'qaum', 'maazi', 'haal', 'mustaqbil', 'tafakkur'],
    palette: {
      coverFrom: '#3B2314',
      coverTo: '#160C06',
      spine: '#0E0703',
      accent: '#F2C166',
    },
    chapters: [
      {
        id: 'ch-1',
        number: 1,
        title: 'Why History Matters in the Quran (Sunnatullah in Nations)',
        arabicQuote: 'قَدْ خَلَتْ مِن قَبْلِكُمْ سُنَنٌ فَسِيرُوا فِي الْأَرْضِ فَانظُرُوا',
        quoteRef: 'Surah Ali ‘Imran 3:137 · Quranic Philosophy of History',
        paragraphs: [
          'In Tareekh Se Sabaq, Dr. Israr Ahmed opens with a foundational Quranic principle: history is never a random sequence of accidents. Allah governs the rise and decline of civilizations through consistent moral and spiritual laws called Sunnatullah.',
          'The Quran repeatedly invites believers to travel the earth, study earlier peoples, and reflect deeply (tafakkur) on why communities blessed with revelation rose to moral leadership — and why those same communities lost their standing when arrogance, injustice, and heedlessness crept in.',
          'Reading history merely to boast about ancestors is a form of escapism; reading history to diagnose our own weaknesses and correct our course is an act of worship and wisdom.',
        ],
        keyTakeaway:
          'Do not read Islamic history merely for nostalgia — read it as a mirror to reform your character and community today.',
      },
      {
        id: 'ch-2',
        number: 2,
        title: 'Two Great Muslim Peoples — Past Glory & Turning Points',
        arabicQuote: 'إِنَّ اللَّهَ لَا يُغَيِّرُ مَا بِقَوْمٍ حَتَّىٰ يُغَيِّرُوا مَا بِأَنفُسِهِمْ',
        quoteRef: 'Surah Ar-Ra‘d 13:11 · Rise of Early & Later Muslim Civilizations',
        paragraphs: [
          'Dr. Israr Ahmed examines two pivotal chapters of Muslim collective history — the formative Arab-Islamic awakening ignited directly by the Prophet ﷺ and the Rightly Guided Caliphs, and the later great Muslim empires and South Asian / Turkic Muslim legacies that carried the torch of Islam for centuries.',
          'Whenever Muslim peoples held firmly to the Book of Allah, valued justice above tribal privilege, and married spiritual devotion with intellectual vigor, they transformed desert towns into centers of learning, mercy, and global dignity.',
          'Their true power was never sheer numbers or wealth; it was conviction (Yaqeen), sacrificial brotherhood, and accountability before Allah.',
        ],
        keyTakeaway:
          'Outer honor follows inner strength: when faith, justice, and unity stand firm, Allah opens doors no material power can shut.',
      },
      {
        id: 'ch-3',
        number: 3,
        title: 'The Roots of Decline: Leaving the Quran & Internal Division',
        arabicQuote: 'وَلَا تَنَازَعُوا فَتَفْشَلُوا وَتَذْهَبَ رِيحُكُمْ وَاصْبِرُوا',
        quoteRef: 'Surah Al-Anfal 8:46 · Warning Against Internal Fracturing',
        paragraphs: [
          'With unflinching honesty, Dr. Israr Ahmed traces how decline began long before external armies arrived. Luxury replaced simplicity among rulers, hereditary power eclipsed consultation (Shura), and the living message of the Quran was gradually reduced to ceremonial recitation without contemplation or implementation.',
          'Sectarian quarrels and petty factionalism drained the Ummah’s creative energy. Just as the Quran warned in Surah Al-Anfal, internal dispute caused their collective strength and aura (rihukum) to evaporate.',
          'Recognizing these internal causes frees Muslims from helplessly blaming only outside forces and restores agency back into our own hands.',
        ],
        keyTakeaway:
          'External weakness is almost always a symptom of internal disconnection from the Quran and broken brotherhood.',
      },
      {
        id: 'ch-4',
        number: 4,
        title: 'The Colonial Shock & Modern Crisis of Identity',
        arabicQuote: 'وَلَا تَهِنُوا وَلَا تَحْزَنُوا وَأَنتُمُ الْأَعْلَوْنَ إِن كُنتُم مُّؤْمِنِينَ',
        quoteRef: 'Surah Ali ‘Imran 3:139 · Preserving Dignity & Faith',
        paragraphs: [
          'Examining the modern era ("Haal"), Dr. Israr Ahmed describes the profound psychological shock caused by colonial domination and modern secular materialism. Many Muslims split into two unhealthy extremes: blind imitation of Western lifestyles with an inferiority complex, or defensive isolation that refused beneficial modern knowledge.',
          'He urges believers to study both revelation and modern realities with balanced confidence — adopting useful science and organization without surrendering Tawheed, modesty, family values, or Akhirah consciousness.',
          'True intellectual independence begins when a Muslim understands Islam deeply enough to love it with both heart and mind.',
        ],
        keyTakeaway:
          'Stand tall in your Islamic identity: embrace beneficial knowledge without losing your spiritual compass or moral dignity.',
      },
      {
        id: 'ch-5',
        number: 5,
        title: 'The Blueprint of Revival: Returning to Quranic Consciousness',
        arabicQuote: 'كِتَابٌ أَنزَلْنَاهُ إِلَيْكَ مُبَارَكٌ لِّيَدَّبَّرُوا آيَاتِهِ',
        quoteRef: 'Surah Sad 38:29 · Tadabbur & Spiritual Renewal',
        paragraphs: [
          'How does a fallen community rise again? Dr. Israr Ahmed insists there are no political shortcuts without moral and spiritual renewal first. The starting point is rebuilding a direct, daily, understanding relationship with the Noble Quran — reading it, reflecting on its meaning, and living its ethics.',
          'Next comes Tazkiyah (purifying personal character from dishonesty, envy, and greed) and building disciplined, compassionate communities that embody Islam in business, family life, and social service.',
          'When individuals become walking examples of truthfulness and mercy, society naturally begins to transform from the roots upward.',
        ],
        keyTakeaway:
          'Revival starts in your own heart and home: read the Quran with understanding and let its honesty govern your daily dealings.',
      },
      {
        id: 'ch-6',
        number: 6,
        title: 'Looking to the Future: Hope, Responsibility & Action',
        arabicQuote: 'وَالْعَاقِبَةُ لِلْمُتَّقِينَ',
        quoteRef: 'Surah Al-A‘raf 7:128 · The Future Belongs to the God-Conscious',
        paragraphs: [
          'Despite the sobering lessons of history, Tareekh Se Sabaq closes on a resonant note of Quranic optimism. Allah’s promise remains unbroken: the ultimate good outcome belongs to those who combine Taqwa (God-consciousness), patience, excellence, and persistent effort.',
          'Every generation is tested with its own chapter. Today’s Muslim youth and parents can honor history not by lamenting the past, but by raising educated, spiritually grounded children, mastering beneficial professions, and serving humanity with integrity.',
          'History remembers those who lit a candle during dark hours and trusted Allah with the dawn.',
        ],
        keyTakeaway:
          'Turn concern for the Ummah into constructive daily action — excellence in worship, character, learning, and family Tarbiyah.',
      },
    ],
  },
  {
    id: 'seerat-e-umar-sallabi',
    title: 'Seerat-e-Umar Ibn Al-Khattab (RA)',
    arabicTitle: 'سيرة عمر بن الخطاب رضي الله عنه',
    author: 'Dr. Ali Muhammad As-Sallabi',
    category: 'Seerah',
    readingTimeMin: 40,
    level: 'Deep Study',
    sourceLabel: 'The Life & Legacy of the Second Caliph of Islam',
    summary:
      'Dr. Ali Muhammad As-Sallabi’s acclaimed biography of Amir al-Mu’minin ‘Umar ibn al-Khattab (RA) — tracing his transformation into Al-Faruq, his fearless justice, night patrols, institutional governance, and immortal legacy.',
    featured: true,
    searchKeywords: ['umar', 'omar', 'khattab', 'farooq', 'faruq', 'seerat', 'sirat', 'sallabi', 'caliph', 'khalifah', 'jerusalem', 'justice', 'roman'],
    palette: {
      coverFrom: '#4A3423',
      coverTo: '#1A110A',
      spine: '#100A06',
      accent: '#F5C451',
    },
    chapters: [
      {
        id: 'ch-1',
        number: 1,
        title: 'From Fierce Opponent to Al-Faruq (The Criterion)',
        arabicQuote: 'اللَّهُمَّ أَعِزَّ الْإِسْلَامَ بِأَحَبِّ هَذَيْنِ الرَّجُلَيْنِ إِلَيْكَ بِأَبِي جَهْلٍ أَوْ بِعُمَرَ بْنِ الْخَطَّابِ',
        quoteRef: 'Jami‘ at-Tirmidhi 3681 (Sahih) · Dua of the Prophet ﷺ',
        paragraphs: [
          'The Messenger of Allah ﷺ raised his hands and prayed: "O Allah, strengthen Islam with whichever of these two men is more beloved to You: Abu Jahl or ‘Umar ibn al-Khattab." And the more beloved to Allah was ‘Umar (RA).',
          'Dr. Ali As-Sallabi vividly recounts the dramatic day ‘Umar marched out in anger, only to hear the opening verses of Surah Taha recited softly inside his sister Fatimah’s home: "Indeed, I am Allah. There is no deity except Me, so worship Me and establish prayer for My remembrance." The majesty of Allah’s words melted his heart on the spot.',
          'Moments later, ‘Umar walked straight to Dar al-Arqam and declared the Shahadah. ‘Abdullah ibn Mas‘ud (RA) recalled: "We remained honored and strong from the very day ‘Umar accepted Islam." That day the believers walked openly to the Ka‘bah and prayed without fear, earning ‘Umar the title Al-Faruq — the one who separated truth from falsehood.',
        ],
        keyTakeaway:
          'Never underestimate the power of sincere Dua and a single verse of the Quran to transform a human heart completely.',
      },
      {
        id: 'ch-2',
        number: 2,
        title: 'Companion, Advisor & Pillar in Madinah',
        arabicQuote: 'لَوْ كَانَ بَعْدِي نَبِيٌّ لَكَانَ عُمَرَ بْنَ الْخَطَّابِ',
        quoteRef: 'Jami‘ at-Tirmidhi 3686 (Hasan) · Virtue of ‘Umar (RA)',
        paragraphs: [
          'While others migrated secretly to Madinah, ‘Umar performed Tawaf at the Ka‘bah in broad daylight and announced his departure openly before the Quraysh, embodying moral fearlessness rooted in reliance upon Allah.',
          'In Madinah, he became one of the Prophet ﷺ’s closest counselors alongside Abu Bakr (RA). Remarkably, several verses of the Noble Quran were revealed in harmony with ‘Umar’s spiritual intuition — including taking Maqam Ibrahim as a place of prayer and the prohibition of intoxicants.',
          'Yet alongside his towering strength stood deep tenderness: he wept easily while reading the Quran, competed gently with Abu Bakr in secret charity, and stood like a rock beside Abu Bakr during the sorrowful day of the Prophet ﷺ’s passing.',
        ],
        keyTakeaway:
          'True Islamic strength pairs unshakable courage for truth with a soft, humble heart that trembles before Allah’s words.',
      },
      {
        id: 'ch-3',
        number: 3,
        title: 'Amir al-Mu’minin & His Fear of Accountability',
        arabicQuote: 'لَوْ عَثَرَتْ بَغْلَةٌ بِالْعِرَاقِ لَسَأَلَنِي اللَّهُ عَنْهَا لِمَ لَمْ تُسَوِّ لَهَا الطَّرِيقَ يَا عُمَرُ',
        quoteRef: 'Hilyat al-Awliya & As-Sallabi · Accountability of Leadership',
        paragraphs: [
          'When Abu Bakr as-Siddiq (RA) passed away in 13 AH, the burden of leading the Muslim Ummah fell upon ‘Umar. Far from celebrating authority, he trembled at its weight, famously saying: "If a single mule were to stumble on a road in Iraq, I fear Allah would ask me on the Day of Judgment: Why did you not pave the road for it, O ‘Umar?"',
          'He lived in a patched garment, ate simple bread and olive oil, and slept peacefully beneath a palm tree without palace guards — prompting a visiting Persian envoy to exclaim in awe: "You ruled with justice, so you felt safe, and therefore you slept in peace!"',
          'He instructed every citizen openly from the pulpit: "If you see crookedness in me, straighten it!" Leadership in ‘Umar’s school was pure trusteeship (Amanah), never personal privilege.',
        ],
        keyTakeaway:
          'Every position of authority — in a home, workplace, or community — is a trust before Allah, not a crown for the ego.',
      },
      {
        id: 'ch-4',
        number: 4,
        title: 'Night Patrols & Institutional Justice',
        arabicQuote: 'إِنَّ اللَّهَ يَأْمُرُ بِالْعَدْلِ وَالْإِحْسَانِ',
        quoteRef: 'Surah An-Nahl 16:90 · Foundations of ‘Umar’s State',
        paragraphs: [
          'Dr. As-Sallabi details the remarkable institutions ‘Umar pioneered: an independent judiciary separating judges from governors, the Bayt al-Mal (public treasury) providing stipends for orphans, widows, and the elderly — Muslim and non-Muslim alike — official records (Diwan), postal networks, planned cities like Kufa and Basra, and the Hijri Islamic calendar.',
          'Still, ‘Umar never relied on reports alone. He patrolled the dark alleys of Madinah on foot at night to discover hidden suffering. One night he found a hungry mother boiling stones in water to soothe her crying children to sleep; weeping, ‘Umar personally carried sacks of flour on his own back from the storehouse and cooked their meal until the children laughed and fell asleep full.',
          'When his governor’s son struck an ordinary Egyptian citizen, ‘Umar summoned both to Madinah, handed the citizen the whip for equal justice, and uttered the timeless charter of human dignity: "Since when have you enslaved people when their mothers bore them free?"',
        ],
        keyTakeaway:
          'Real compassion checks on those who suffer in silence and defends the dignity of the weakest without favoritism.',
      },
      {
        id: 'ch-5',
        number: 5,
        title: 'The Liberation of Jerusalem & The Covenant of ‘Umar',
        arabicQuote: 'إِنَّا كُنَّا أَذَلَّ قَوْمٍ فَأَعَزَّنَا اللَّهُ بِالْإِسْلَامِ',
        quoteRef: 'Al-Mustadrak (Sahih) · ‘Umar Entering Jerusalem (15 AH)',
        paragraphs: [
          'When the people of Jerusalem (Al-Quds) agreed to surrender the city peacefully on condition that Khalifah ‘Umar himself come to receive the keys, ‘Umar traveled all the way from Madinah with a single servant and a single camel — taking turns riding and walking so justice applied even between ruler and attendant.',
          'It happened to be his servant’s turn to ride as they approached the city gates while ‘Umar walked barefoot leading the camel through muddy ground. When Abu ‘Ubaydah worried how the dignitaries might react, ‘Umar replied with immortal clarity: "We were the humblest of peoples, and Allah honored us with Islam. If we ever seek honor through anything other than Islam, Allah will humiliate us."',
          'Inside Jerusalem, he signed Al-‘Uhdah al-‘Umariyyah (The Covenant of ‘Umar), guaranteeing security of life, property, churches, and freedom of worship to its inhabitants — and even refused to pray inside the Church of the Holy Sepulchre lest future generations turn it into a mosque.',
        ],
        keyTakeaway:
          'Honor comes from humility and faithfulness to Islam’s principles — never from pomp, arrogance, or trampling others’ rights.',
      },
      {
        id: 'ch-6',
        number: 6,
        title: 'Year of Famine, Martyrdom & Eternal Legacy',
        arabicQuote: 'حَاسِبُوا أَنْفُسَكُمْ قَبْلَ أَنْ تُحَاسَبُوا',
        quoteRef: 'Wisdom of ‘Umar ibn al-Khattab (RA) · At-Tirmidhi & Ibn Abi Shaybah',
        paragraphs: [
          'During the devastating Year of Famine (‘Am ar-Ramadah, 18 AH), ‘Umar vowed not to taste meat, butter, or fine food until the poorest citizen of Arabia had eaten their fill. His stomach grumbled aloud as he said to it: "Grumble or do not grumble — by Allah, you shall not taste ghee until the people are fed!"',
          'In Dhul-Hijjah 23 AH, while leading the believers in Fajr prayer inside Masjid an-Nabawi, ‘Umar was fatally stabbed by Abu Lu’lu’ah. Even in his final agony, his first concern was whether the Muslims had completed their Salah, and his second was asking ‘A’ishah (RA) humbly for permission to be buried beside his two beloved companions, the Prophet ﷺ and Abu Bakr (RA).',
          'Dr. As-Sallabi concludes that ‘Umar’s ten-year caliphate remains an unmatched blueprint of mercy, accountability, and moral courage for every age.',
        ],
        keyTakeaway:
          'Hold yourself accountable every evening before Allah holds you accountable — that habit builds a life of lasting barakah.',
      },
    ],
  },
  {
    id: 'forty-hadith-nawawi',
    title: '40 Hadith of Imam An-Nawawi',
    arabicTitle: 'الأربعون النووية',
    author: 'Imam Yahya ibn Sharaf an-Nawawi',
    category: 'Hadith',
    readingTimeMin: 18,
    level: 'Essential',
    sourceLabel: 'Sahih al-Bukhari & Sahih Muslim Selections',
    summary:
      'The foundational forty prophetic narrations summarizing faith, sincerity, worship, manners, and everyday Muslim character.',
    palette: {
      coverFrom: '#0F4A2C',
      coverTo: '#062415',
      spine: '#04180E',
      accent: '#F5C451',
    },
    chapters: [
      {
        id: 'ch-1',
        number: 1,
        title: 'Hadith 1 — Actions Are Judged by Intentions',
        arabicQuote: 'إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى',
        quoteRef: 'Sahih al-Bukhari 1 · Sahih Muslim 1907',
        paragraphs: [
          'Every outward deed — whether praying two rakahs, earning a halal income, or smiling at family — rises or falls in reward according to the sincerity hidden inside the heart. Imam ash-Shafi‘i remarked that this single narration encompasses a third of all sacred knowledge.',
          'Before beginning work, study, or household chores, pause for three seconds and whisper silently: "O Allah, I do this seeking Your pleasure and to serve those You placed in my care." Ordinary daily routines instantly turn into continuous worship.',
        ],
        keyTakeaway: 'Renew your intention before each major task today — sincerity transforms routine into ibadah.',
      },
      {
        id: 'ch-2',
        number: 2,
        title: 'Hadith 2 — Islam, Iman, and Ihsan (Hadith of Jibril)',
        arabicQuote: 'أَنْ تَعْبُدَ اللَّهَ كَأَنَّكَ تَرَاهُ، فَإِنْ لَمْ تَكُنْ تَرَاهُ فَإِنَّهُ يَرَاكَ',
        quoteRef: 'Sahih Muslim 8',
        paragraphs: [
          'Angel Jibril appeared before the Companions in pure white garments to teach the three layers of religion: Islam (outward pillars of worship), Iman (inward certainty in Allah, His angels, books, messengers, Last Day, and Qadr), and Ihsan (spiritual excellence).',
          'Ihsan means worshipping and living with full awareness that Allah sees you in every room, every scroll, and every quiet decision. It frees a believer from performing for people and anchors peace in Allah’s gaze.',
        ],
        keyTakeaway: 'Practice Ihsan in one private moment today by remembering: "Allah is with me and sees me."',
      },
      {
        id: 'ch-3',
        number: 3,
        title: 'Hadith 6 — Protecting the Heart Through Pure Halal',
        arabicQuote: 'أَلَا وَإِنَّ فِي الْجَسَدِ مُضْغَةً إِذَا صَلَحَتْ صَلَحَ الْجَسَدُ كُلُّهُ',
        quoteRef: 'Sahih al-Bukhari 52 · Sahih Muslim 1599',
        paragraphs: [
          'The Prophet ﷺ taught that the lawful is clear and the unlawful is clear, while doubtful grey areas sit in between. Stepping back from doubtful matters protects both your religion and your honor.',
          'At the center of the body rests a single piece of flesh — the heart. When the heart is nourished by honesty, remembrance, and halal sustenance, the eyes, tongue, and hands naturally follow in uprightness.',
        ],
        keyTakeaway: 'Guard your heart first: avoiding one doubtful habit brings clarity to every prayer.',
      },
      {
        id: 'ch-4',
        number: 4,
        title: 'Hadith 12 & 16 — Calm Focus & Controlling Anger',
        arabicQuote: 'لَا تَغْضَبْ',
        quoteRef: 'Sahih al-Bukhari 6116 · Jami‘ at-Tirmidhi 2317',
        paragraphs: [
          'Part of the beauty of a person’s Islam is leaving alone what does not concern them — endless gossip, comparison, and noisy online arguments that drain the soul without adding benefit in Dunya or Akhirah.',
          'When a man asked the Prophet ﷺ for brief, life-saving counsel, he replied simply: "Do not become angry" — repeating it three times. Restraining a sharp word for five seconds saves relationships and earns immense reward.',
        ],
        keyTakeaway: 'When provoked today, pause, say "A‘udhu billahi minash-shaytanir-rajim", and respond with calm dignity.',
      },
    ],
  },
  {
    id: 'riyad-as-salihin',
    title: 'Riyad as-Salihin',
    arabicTitle: 'رياض الصالحين',
    author: 'Imam Yahya ibn Sharaf an-Nawawi',
    category: 'Hadith',
    readingTimeMin: 16,
    level: 'Essential',
    sourceLabel: 'Gardens of the Righteous (Authenticated Selection)',
    summary:
      'Timeless chapters on sincerity, repentance, patience, truthfulness, and mercy gathered from Quranic verses and authentic Hadith.',
    palette: {
      coverFrom: '#164E63',
      coverTo: '#082F49',
      spine: '#051E30',
      accent: '#FDE68A',
    },
    chapters: [
      {
        id: 'ch-1',
        number: 1,
        title: 'The Door of Sincere Repentance (Tawbah)',
        arabicQuote: 'وَتُوبُوا إِلَى اللَّهِ جَمِيعًا أَيُّهَ الْمُؤْمِنُونَ لَعَلَّكُمْ تُفْلِحُونَ',
        quoteRef: 'Surah An-Nur 24:31 · Sahih Muslim 2702',
        paragraphs: [
          'No believer is free from slips, yet the beloved of Allah are those who return quickly. The Prophet ﷺ — despite being forgiven — sought Allah’s forgiveness more than seventy times each day.',
          'Scholars explain three gentle pillars of Tawbah: stopping the mistake, feeling genuine regret in the heart, and resolving sincerely not to return (plus restoring rights if another person was wronged).',
        ],
        keyTakeaway: 'Never let guilt push you away from Allah; let it bring you straight back to Istighfar.',
      },
      {
        id: 'ch-2',
        number: 2,
        title: 'Patience (Sabr) as Illuminating Light',
        arabicQuote: 'وَالصَّبْرُ ضِيَاءٌ',
        quoteRef: 'Sahih Muslim 223',
        paragraphs: [
          'Sabr does not mean passive helplessness — it means holding steady with grace at the very first moment of a trial, staying firm in daily Salah, and resisting temptation when no one is watching.',
          'The Prophet ﷺ amazed his Companions by describing the believer’s affair: if ease arrives, they show gratitude and it is good for them; if hardship arrives, they show patience and it is also good for them.',
        ],
        keyTakeaway: 'True patience shines brightest in the first five minutes after unexpected bad news.',
      },
      {
        id: 'ch-3',
        number: 3,
        title: 'Good Character Weighs Heaviest on the Scale',
        arabicQuote: 'أَكْمَلُ الْمُؤْمِنِينَ إِيمَانًا أَحْسَنُهُمْ خُلُقًا',
        quoteRef: 'Sunan Abi Dawud 4682 · Tirmidhi 1162',
        paragraphs: [
          'Worship is never separated from how we treat our spouse, parents, coworkers, and children. A believer can reach the spiritual rank of the one who fasts all day and prays all night simply through consistent good manners.',
          'Gentle speech, keeping promises, overlooking minor flaws, and smiling warmly are daily acts of Sadaqah that cost nothing yet illuminate the entire home.',
        ],
        keyTakeaway: 'Your finest character belongs first to the people living under your own roof.',
      },
    ],
  },
  {
    id: 'sealed-nectar',
    title: 'Ar-Raheeq Al-Makhtum',
    arabicTitle: 'الرحيق المختوم',
    author: 'Safiur Rahman Mubarakpuri',
    category: 'Seerah',
    readingTimeMin: 20,
    level: 'Essential',
    sourceLabel: 'The Sealed Nectar · Award-Winning Seerah',
    summary:
      'A vivid, deeply moving biography of Prophet Muhammad ﷺ from noble birth in Makkah to the mercy-filled triumph of Islam.',
    palette: {
      coverFrom: '#5C1B28',
      coverTo: '#2E0C14',
      spine: '#1F070D',
      accent: '#F6C761',
    },
    chapters: [
      {
        id: 'ch-1',
        number: 1,
        title: 'Al-Amin: Trustworthiness Before Prophethood',
        arabicQuote: 'وَإِنَّكَ لَعَلَىٰ خُلُقٍ عَظِيمٍ',
        quoteRef: 'Surah Al-Qalam 68:4',
        paragraphs: [
          'Long before the first verse descended in Cave Hira, the people of Makkah already knew Muhammad ﷺ as As-Sadiq Al-Amin — the Truthful and Trustworthy. Even those who later opposed his message continued entrusting their valuables to him.',
          'When the tribes nearly went to war over placing the Black Stone during the rebuilding of the Ka‘bah, his wise solution — placing the stone on a cloak lifted together by every tribal leader — united hearts without bloodshed.',
        ],
        keyTakeaway: 'Personal integrity is the strongest dawah; let people trust your word before anything else.',
      },
      {
        id: 'ch-2',
        number: 2,
        title: 'Cave Hira & Khadijah’s Unshakable Comfort',
        arabicQuote: 'اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ',
        quoteRef: 'Surah Al-‘Alaq 96:1',
        paragraphs: [
          'In the stillness of Ramadan inside Cave Hira, Angel Jibril embraced the Prophet ﷺ and delivered the opening command of Islam: "Read in the name of your Lord who created." Trembling from the weight of revelation, he hurried home saying, "Cover me!"',
          'Sayyidah Khadijah (RA) wrapped him in warmth and reassured him with immortal words: "Never! By Allah, Allah will never disgrace you — you uphold family ties, carry the burdens of the weak, honor guests, and stand for truth."',
        ],
        keyTakeaway: 'Be a source of calm reassurance for your family in moments of fear or uncertainty.',
      },
      {
        id: 'ch-3',
        number: 3,
        title: 'The Hijrah & Trust in Cave Thawr',
        arabicQuote: 'لَا تَحْزَنْ إِنَّ اللَّهَ مَعَنَا',
        quoteRef: 'Surah At-Tawbah 9:40',
        paragraphs: [
          'Planning the migration to Madinah combined meticulous preparation — trusted guides, supplies, and quiet routes — with complete reliance on Allah. When pursuers stood right at the mouth of Cave Thawr, Abu Bakr (RA) whispered in worry.',
          'The Prophet ﷺ answered calmly: "What do you think of two when Allah is the third? Do not grieve; indeed Allah is with us." That serenity built the first sanctuary of brotherhood in Madinah.',
        ],
        keyTakeaway: 'Prepare wisely with every practical step, then release anxiety into complete Tawakkul.',
      },
      {
        id: 'ch-4',
        number: 4,
        title: 'Conquest of Makkah — Mercy Over Revenge',
        arabicQuote: 'لَا تَثْرِيبَ عَلَيْكُمُ الْيَوْمَ ۖ فَاذْهَبُوا فَأَنْتُمْ الطُّلَقَاءُ',
        quoteRef: 'Seerah Ibn Hisham · Surah Yusuf 12:92',
        paragraphs: [
          'After years of persecution, boycott, and exile, the Prophet ﷺ re-entered Makkah with ten thousand believers — his head bowed so low in humility toward Allah that his beard nearly touched his saddle.',
          'Standing before those who had harmed him and his Companions, he declared general amnesty: "No blame will there be upon you today. Go, for you are free." Hearts opened across Arabia through sheer prophetic mercy.',
        ],
        keyTakeaway: 'Forgiving when you hold the power to retaliate is the highest mark of prophetic strength.',
      },
    ],
  },
  {
    id: 'hisn-al-muslim',
    title: 'Hisn al-Muslim (Fortress)',
    arabicTitle: 'حصن المسلم',
    author: 'Sa‘id ibn Ali ibn Wahf al-Qahtani',
    category: 'Duas & Adhkar',
    readingTimeMin: 14,
    level: 'Essential',
    sourceLabel: 'Authentic Prophetic Remembrances',
    summary:
      'The world’s most loved pocket companion of authentic Sunnah Duas and daily Adhkar shielding the believer from dawn to sleep.',
    palette: {
      coverFrom: '#1B4332',
      coverTo: '#081C15',
      spine: '#040F0B',
      accent: '#E9C46A',
    },
    chapters: [
      {
        id: 'ch-1',
        number: 1,
        title: 'Morning & Evening Shields of Protection',
        arabicQuote: 'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ',
        quoteRef: 'Sunan Abi Dawud 5088 · Tirmidhi 3388',
        paragraphs: [
          'Before checking messages or news each morning, spend three peaceful minutes reciting Ayat al-Kursi, the Three Quls (Al-Ikhlas, Al-Falaq, An-Nas) three times, and Sayyidul Istighfar.',
          'These prophetic remembrances act like spiritual armor — guarding your mind from anxiety, your home from restlessness, and your day from unseen harm.',
        ],
        keyTakeaway: 'Anchor your morning and Maghrib with 3 minutes of Adhkar before touching social feeds.',
      },
      {
        id: 'ch-2',
        number: 2,
        title: 'Duas for Heavy Distress & Financial Worry',
        arabicQuote: 'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ',
        quoteRef: 'Sahih al-Bukhari 6369',
        paragraphs: [
          'The Prophet ﷺ taught a comprehensive morning and evening supplication seeking refuge from worry, grief, weakness, laziness, cowardice, miserliness, overwhelming debt, and being overpowered by people.',
          'When fear or tight finances press on the chest, whisper this Dua slowly with presence — pairing heartfelt reliance with calm, steady effort.',
        ],
        keyTakeaway: 'Turn every anxious thought immediately into a 10-second spoken Dua.',
      },
      {
        id: 'ch-3',
        number: 3,
        title: 'Entering Home, Leaving & Peaceful Sleep',
        arabicQuote: 'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا',
        quoteRef: 'Sahih al-Bukhari 6324 · Sahih Muslim 2018',
        paragraphs: [
          'Greeting your family with "Assalamu Alaikum" and mentioning Allah’s name when entering your home invites serenity and pushes away Shaytan’s agitation.',
          'At bedtime, dusting the bed, reciting Ayat al-Kursi, and praising Allah with SubhanAllah (33), Alhamdulillah (33), and Allahu Akbar (34) transforms sleep itself into guarded rest.',
        ],
        keyTakeaway: 'End tonight with Wudu, Ayat al-Kursi, and Tasbih Fatimah instead of late-night scrolling.',
      },
    ],
  },
  {
    id: 'stories-of-prophets',
    title: 'Stories of the Prophets',
    arabicTitle: 'قصص الأنبياء',
    author: 'Imam Ismail ibn Kathir',
    category: 'Seerah',
    readingTimeMin: 18,
    level: 'Foundational',
    sourceLabel: 'Qasas al-Anbiya · Quranic Narratives',
    summary:
      'Inspiring Quranic journeys of Prophets Ibrahim, Yusuf, Musa, and Yunus (AS) — rich with courage, patience, and reliance on Allah.',
    palette: {
      coverFrom: '#7C2D12',
      coverTo: '#431407',
      spine: '#2B0C04',
      accent: '#FCD34D',
    },
    chapters: [
      {
        id: 'ch-1',
        number: 1,
        title: 'Prophet Ibrahim (AS) — Coolness Inside the Fire',
        arabicQuote: 'حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ',
        quoteRef: 'Surah Al-Anbiya 21:69 · Sahih al-Bukhari 4563',
        paragraphs: [
          'When Prophet Ibrahim (AS) stood alone for Tawheed against an entire empire and was cast into a blazing fire, his heart remained calm upon one phrase: "Allah is sufficient for us, and He is the best Disposer of affairs."',
          'Allah commanded the very nature of fire: "O fire, be coolness and safety upon Ibrahim." What looks impossible to human eyes turns gentle by a single command of Al-Qadir.',
        ],
        keyTakeaway: 'When standing alone for what is right, remember: Allah can turn any fire into peace.',
      },
      {
        id: 'ch-2',
        number: 2,
        title: 'Prophet Yusuf (AS) — From the Dark Well to Honor',
        arabicQuote: 'إِنَّهُ مَن يَتَّقِ وَيَصْبِرْ فَإِنَّ اللَّهَ لَا يُضِيعُ أَجْرَ الْمُحْسِنِينَ',
        quoteRef: 'Surah Yusuf 12:90',
        paragraphs: [
          'Betrayed into a well, sold into servitude, and unjustly imprisoned despite his innocence, Prophet Yusuf (AS) never lost his gentleness, dignity, or trust in Allah’s hidden wisdom.',
          'Years later, standing in authority before his remorseful brothers, he chose forgiveness and reminded them of life’s golden law: whoever remains God-conscious and patient will never see their goodness wasted.',
        ],
        keyTakeaway: 'Hidden delays are often Allah’s preparation — stay upright even when unseen.',
      },
      {
        id: 'ch-3',
        number: 3,
        title: 'Prophet Yunus (AS) — The Dua of the Deep Darkness',
        arabicQuote: 'لَّا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ',
        quoteRef: 'Surah Al-Anbiya 21:87–88',
        paragraphs: [
          'Surrounded by three layers of darkness — night, the deep sea, and the belly of the whale — Prophet Yunus (AS) did not despair. He called out with Tawheed, praise, and humble admission of error.',
          'Allah answered immediately and promised every believer until the Day of Judgment: "And thus do We save the believers." No pit is ever too deep for sincere remembrance.',
        ],
        keyTakeaway: 'Repeat the Dua of Yunus (AS) whenever life feels suffocating or stuck.',
      },
    ],
  },
  {
    id: 'dont-be-sad',
    title: 'Don’t Be Sad (La Tahzan)',
    arabicTitle: 'لا تحزن',
    author: 'Dr. Aaidh al-Qarni',
    category: 'Tazkiyah',
    readingTimeMin: 15,
    level: 'Essential',
    sourceLabel: 'Islamic Emotional Resilience & Hope',
    summary:
      'Warm, comforting reflections from Quran and Sunnah for overcoming anxiety, overthinking, regret, and heavy days with gratitude.',
    palette: {
      coverFrom: '#1E3A5F',
      coverTo: '#0F1E36',
      spine: '#091324',
      accent: '#FBBF24',
    },
    chapters: [
      {
        id: 'ch-1',
        number: 1,
        title: 'Live Within the Borders of Today',
        arabicQuote: 'لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا',
        quoteRef: 'Surah Al-Baqarah 2:286',
        paragraphs: [
          'Half of human exhaustion comes from carrying yesterday’s closed regrets alongside tomorrow’s imagined fears. Yesterday has already passed into Allah’s mercy, and tomorrow has not yet arrived.',
          'Focus your whole heart on today’s five prayers, today’s honest work, and one kind word. When you live faithfully inside today’s window, peace returns immediately.',
        ],
        keyTakeaway: 'Release yesterday with Istighfar, entrust tomorrow to Allah, and give your best to today.',
      },
      {
        id: 'ch-2',
        number: 2,
        title: 'Count the Blessings Already in Your Hands',
        arabicQuote: 'لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ',
        quoteRef: 'Surah Ibrahim 14:7',
        paragraphs: [
          'Sadness narrows our vision onto the one door that stayed closed while hiding a hundred open mercies: eyesight, breath, faith, clean water, a safe roof, and loved ones.',
          'Gratitude is not denial of pain — it is refusing to let one hardship blind you to Allah’s countless quiet favors surrounding you right now.',
        ],
        keyTakeaway: 'Name three ordinary blessings right now and say "Alhamdulillah" from the heart.',
      },
      {
        id: 'ch-3',
        number: 3,
        title: 'With Every Hardship Are Two Eases',
        arabicQuote: 'فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ۝ إِنَّ مَعَ الْعُسْرِ يُسْرًا',
        quoteRef: 'Surah Ash-Sharh 94:5–6',
        paragraphs: [
          'Notice the exact Quranic wording: ease does not merely come after hardship — Allah says it comes right alongside hardship. And linguistically, one single hardship can never overpower two promised eases.',
          'Every dark night fades into Fajr. Keep praying, keep walking gently, and trust that relief is already on its way.',
        ],
        keyTakeaway: 'Hardship is seasonal, never permanent — look for the quiet ease Allah placed beside it.',
      },
    ],
  },
  {
    id: 'purification-of-heart',
    title: 'Purification of the Heart',
    arabicTitle: 'تزكية النفس',
    author: 'Classical Treasury · Al-Ghazali & Ibn al-Qayyim',
    category: 'Tazkiyah',
    readingTimeMin: 17,
    level: 'Deep Study',
    sourceLabel: 'Ihya ‘Ulum ad-Din & Madarij as-Salikin Gems',
    summary:
      'A practical spiritual clinic diagnosing hidden heart illnesses — envy, pride, heedlessness — and healing them with remembrance.',
    palette: {
      coverFrom: '#3B1D5E',
      coverTo: '#1E0D33',
      spine: '#120721',
      accent: '#FDE047',
    },
    chapters: [
      {
        id: 'ch-1',
        number: 1,
        title: 'Curing Envy (Hasad) With Dua for Others',
        arabicQuote: 'وَلَا تَتَمَنَّوْا مَا فَضَّلَ اللَّهُ بِهِ بَعْضَكُمْ عَلَىٰ بَعْضٍ',
        quoteRef: 'Surah An-Nisa 4:32 · Sahih Muslim 2733',
        paragraphs: [
          'Social media silently feeds comparison and envy until a believer feels empty despite their own blessings. Imam al-Ghazali taught a striking cure: whenever envy whispers about someone’s success, immediately make sincere Dua asking Allah to bless them even more.',
          'The angels respond: "Ameen, and for you the same." Envy melts instantly when replaced with Barakah and contentment.',
        ],
        keyTakeaway: 'When you see someone blessed today, say "Allahumma barik" and watch your heart lighten.',
      },
      {
        id: 'ch-2',
        number: 2,
        title: 'Softening a Distracted, Tired Heart',
        arabicQuote: 'أَلَمْ يَأْنِ لِلَّذِينَ آمَنُوا أَن تَخْشَعَ قُلُوبُهُمْ لِذِكْرِ اللَّهِ',
        quoteRef: 'Surah Al-Hadid 57:16',
        paragraphs: [
          'Just as iron gathers rust when left exposed, the heart grows dull from constant noise, rushed prayers, and heedlessness. Its polish is three gentle habits: slow Quran recitation with reflection, quiet charity no one knows about, and remembering the fleeting nature of this world.',
          'Even five quiet minutes in the last part of the night or after Fajr can wash away weeks of spiritual fatigue.',
        ],
        keyTakeaway: 'Give one secret act of kindness today that only Allah knows about.',
      },
      {
        id: 'ch-3',
        number: 3,
        title: 'Humility (Tawadu‘) Elevates the Believer',
        arabicQuote: 'وَمَا تَوَاضَعَ أَحَدٌ لِلَّهِ إِلَّا رَفَعَهُ اللَّهُ',
        quoteRef: 'Sahih Muslim 2588',
        paragraphs: [
          'True humility is not thinking poorly of yourself; it is accepting truth regardless of who speaks it and never looking down upon any human being.',
          'Greet elders and service workers warmly, admit mistakes without excuses, and remember that every talent you possess is a trust lent by Allah.',
        ],
        keyTakeaway: 'Greet someone today with extra warmth and humility purely for Allah’s sake.',
      },
    ],
  },
  {
    id: 'prophets-prayer-described',
    title: 'The Prophet’s Prayer Guide',
    arabicTitle: 'صفة صلاة النبي ﷺ',
    author: 'Classical Sunnah Salah Compendium',
    category: 'Fiqh & Salah',
    readingTimeMin: 16,
    level: 'Essential',
    sourceLabel: 'Authenticated Sunnah Descriptions of Salah',
    summary:
      'Step-by-step clarity on praying with prophetic serenity, unhurried Ruku and Sujood, and deep Khushu from Takbir to Salam.',
    palette: {
      coverFrom: '#0E5240',
      coverTo: '#062B22',
      spine: '#041C16',
      accent: '#F5B935',
    },
    chapters: [
      {
        id: 'ch-1',
        number: 1,
        title: 'Takbirat al-Ihram — Leaving the World Behind',
        arabicQuote: 'اللَّهُ أَكْبَرُ',
        quoteRef: 'Sahih al-Bukhari 757',
        paragraphs: [
          'Raising your hands and saying "Allahu Akbar" is a declaration: Allah is greater than my unfinished emails, my phone notifications, my bills, and my worries.',
          'Keep your gaze gently toward the spot of Sujood, fold your hands with stillness, and recite Al-Fatiha one verse at a time — pausing briefly after each Ayah just as the Prophet ﷺ did, remembering that Allah responds to every line.',
        ],
        keyTakeaway: 'Pause one full second between each Ayah of Al-Fatiha in your next prayer.',
      },
      {
        id: 'ch-2',
        number: 2,
        title: 'Tuma’ninah — Tranquility in Ruku and Sujood',
        arabicQuote: 'أَقْرَبُ مَا يَكُونُ الْعَبْدُ مِنْ رَبِّهِ وَهُوَ سَاجِدٌ فَأَكْثِرُوا الدُّعَاءَ',
        quoteRef: 'Sahih Muslim 482',
        paragraphs: [
          'Rushing through Salah like a pecking bird robs the heart of sweetness. Tuma’ninah means allowing every bone and joint to settle calmly in Ruku, rising upright, and resting peacefully in Sujood.',
          'In Sujood, your forehead touches the earth while your heart rises closest to Allah. After saying "Subhana Rabbiyal-A‘la", pour out your deepest Duas.',
        ],
        keyTakeaway: 'Hold your next Sujood five seconds longer and make one heartfelt personal Dua.',
      },
      {
        id: 'ch-3',
        number: 3,
        title: 'Post-Salah Adhkar That Seal the Prayer',
        arabicQuote: 'أَسْتَغْفِرُ اللَّهَ (ثَلَاثًا) اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ',
        quoteRef: 'Sahih Muslim 591',
        paragraphs: [
          'Avoid jumping straight off the prayer mat into your phone. Sit for ninety peaceful seconds after Salam: say "Astaghfirullah" three times, recite Ayat al-Kursi, and count 33 SubhanAllah, 33 Alhamdulillah, and 33 Allahu Akbar on your fingers.',
          'The Prophet ﷺ taught that whoever recites Ayat al-Kursi after every obligatory Salah has nothing standing between them and Paradise except death.',
        ],
        keyTakeaway: 'Stay seated on your prayer mat for 90 seconds after Salam for Ayat al-Kursi and Tasbih.',
      },
    ],
  },
  {
    id: 'adab-al-mufrad',
    title: 'Al-Adab al-Mufrad',
    arabicTitle: 'الأدب المفرد',
    author: 'Imam Muhammad ibn Ismail al-Bukhari',
    category: 'Hadith',
    readingTimeMin: 14,
    level: 'Foundational',
    sourceLabel: 'Imam al-Bukhari’s Book of Islamic Manners',
    summary:
      'Imam al-Bukhari’s dedicated masterpiece on honoring parents, nurturing neighbors, gentle speech, and everyday Islamic etiquette.',
    palette: {
      coverFrom: '#2F4F2F',
      coverTo: '#162916',
      spine: '#0D1A0D',
      accent: '#F5C451',
    },
    chapters: [
      {
        id: 'ch-1',
        number: 1,
        title: 'Paradise Lies Beneath Honoring Parents',
        arabicQuote: 'وَقُل رَّبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا',
        quoteRef: 'Surah Al-Isra 17:24 · Al-Adab al-Mufrad 1',
        paragraphs: [
          'Imam al-Bukhari opens his entire book of manners with dutifulness to parents (Birr al-Walidayn). Lowering the wing of humility, never raising your voice, and checking on them before they ask opens doors of Barakah in life and sustenance.',
          'Even after parents pass away, honoring them continues through daily Dua, giving charity on their behalf, and staying kind to their friends and relatives.',
        ],
        keyTakeaway: 'Call, hug, or make a special Dua for your parents right after reading this page.',
      },
      {
        id: 'ch-2',
        number: 2,
        title: 'Kindness to Neighbors & Gentle Hospitality',
        arabicQuote: 'مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيُكْرِمْ جَارَهُ',
        quoteRef: 'Sahih al-Bukhari 6018 · Al-Adab al-Mufrad 101',
        paragraphs: [
          'Angel Jibril emphasized the rights of neighbors so frequently that the Prophet ﷺ thought neighbors might even be granted a share in inheritance.',
          'Sharing a warm plate of food, keeping noise respectful, and greeting neighbors sincerely builds the compassionate community Islam envisions.',
        ],
        keyTakeaway: 'Share a warm gesture, smile, or treat with a neighbor this week.',
      },
      {
        id: 'ch-3',
        number: 3,
        title: 'A Good Word Is Charity',
        arabicQuote: 'وَالْكَلِمَةُ الطَّيِّبَةُ صَدَقَةٌ',
        quoteRef: 'Sahih al-Bukhari 2989',
        paragraphs: [
          'Words build homes or fracture them. Saying "JazakAllahu Khayran", thanking someone genuinely, and speaking warmly about absent friends protects your tongue and elevates your rank.',
          'Before repeating any criticism or rumor, apply three filters: Is it true? Is it kind? Is it necessary?',
        ],
        keyTakeaway: 'Offer one sincere compliment or "JazakAllahu Khayran" today.',
      },
    ],
  },
  {
    id: 'kitab-at-tawheed',
    title: 'Essentials of Tawheed',
    arabicTitle: 'أصول التوحيد والإيمان',
    author: 'Classical Aqidah Primer',
    category: 'Fiqh & Salah',
    readingTimeMin: 15,
    level: 'Foundational',
    sourceLabel: 'Quranic Pillars of Pure Monotheism',
    summary:
      'Clear, uplifting lessons on knowing Allah through His Beautiful Names, trusting Him alone, and balancing hope with reverence.',
    palette: {
      coverFrom: '#0F3D3E',
      coverTo: '#061F20',
      spine: '#041415',
      accent: '#FDE68A',
    },
    chapters: [
      {
        id: 'ch-1',
        number: 1,
        title: 'Living La ilaha illallah With Heart & Action',
        arabicQuote: 'فَاعْلَمْ أَنَّهُ لَا إِلَٰهَ إِلَّا اللَّهُ',
        quoteRef: 'Surah Muhammad 47:19',
        paragraphs: [
          'Tawheed is far more than acknowledging Allah created the universe — it is turning your ultimate love, fear, reliance, and worship solely to Him so that no person, trend, or status controls your heart.',
          'When Allah is truly the Greatest in your life, worldly fears shrink down to their proper size.',
        ],
        keyTakeaway: 'True freedom begins the moment your heart relies on Allah alone.',
      },
      {
        id: 'ch-2',
        number: 2,
        title: 'Balancing Hope (Raja’) and Reverence (Khawf)',
        arabicQuote: 'يَدْعُونَنَا رَغَبًا وَرَهَبًا',
        quoteRef: 'Surah Al-Anbiya 21:90',
        paragraphs: [
          'Classical scholars likened the believer’s journey to a bird: love of Allah is its head, while hope in His infinite mercy and awe of His justice are its two balanced wings.',
          'Hope keeps you from despair when you stumble, and reverence keeps you humble and cautious when things go smoothly.',
        ],
        keyTakeaway: 'Walk toward Allah with both wings: deep hope in Ar-Rahman and mindful awe of Al-Malik.',
      },
      {
        id: 'ch-3',
        number: 3,
        title: 'Knowing Allah Through Al-Wadud & Al-Latif',
        arabicQuote: 'وَهُوَ الْغَفُورُ الْوَدُودُ',
        quoteRef: 'Surah Al-Buruj 85:14',
        paragraphs: [
          'Al-Wadud means the Most Loving — the One who initiates love for His servants before they even turn to Him. Al-Latif means the Subtly Kind — the One who arranges hidden mercies behind detours you did not understand at the time.',
          'Calling upon Allah by His Beautiful Names brings intimacy and warmth into every Dua.',
        ],
        keyTakeaway: 'Begin your next Dua by calling upon Ya Wadud (Most Loving) and Ya Latif (Subtly Kind).',
      },
    ],
  },
  {
    id: 'raising-righteous-children',
    title: 'Tarbiyatul Awlad (Parenting)',
    arabicTitle: 'تربية الأولاد في الإسلام',
    author: 'Islamic Family & Tarbiyah Guide',
    category: 'Family & Tarbiyah',
    readingTimeMin: 16,
    level: 'Essential',
    sourceLabel: 'Prophetic Mercy & Parenting Wisdom',
    summary:
      'Practical prophetic parenting principles for nurturing confident, kind, Salah-loving Muslim children in the modern digital age.',
    palette: {
      coverFrom: '#1D5B3A',
      coverTo: '#0D301E',
      spine: '#081E12',
      accent: '#FBBF24',
    },
    chapters: [
      {
        id: 'ch-1',
        number: 1,
        title: 'Prophetic Mercy & Warm Affection First',
        arabicQuote: 'مَنْ لَا يَرْحَمُ لَا يُرْحَمُ',
        quoteRef: 'Sahih al-Bukhari 5997',
        paragraphs: [
          'The Prophet ﷺ hugged and kissed his grandsons Hasan and Husayn openly, lengthened his Sujood when a child climbed onto his back, and listened attentively to young boys and girls.',
          'Children absorb Islam first through how safe and loved they feel around practicing parents. Warmth and gentle praise open young hearts far deeper than harsh scolding ever can.',
        ],
        keyTakeaway: 'Before correcting a child’s habit, connect with warmth, eye contact, and kindness.',
      },
      {
        id: 'ch-2',
        number: 2,
        title: 'Making Salah & Quran Joyful Daily Habits',
        arabicQuote: 'رَبِّ اجْعَلْنِي مُقِيمَ الصَّلَاةِ وَمِن ذُرِّيَّتِي',
        quoteRef: 'Surah Ibrahim 14:40',
        paragraphs: [
          'Invite children to stand beside you on their own little prayer mat, celebrate small milestones with encouraging stars or bedtime Prophet stories, and keep Quran sessions short, sweet, and consistent.',
          'Most powerfully, never underestimate a parent’s daily Dua — Prophet Ibrahim’s (AS) prayer for righteous offspring was answered across generations.',
        ],
        keyTakeaway: 'Pray one congregation prayer or read one short Prophet story together with your child tonight.',
      },
      {
        id: 'ch-3',
        number: 3,
        title: 'Guiding Screen Time With Calm Boundaries',
        arabicQuote: 'كُلُّكُمْ رَاعٍ وَكُلُّكُمْ مَسْئُولٌ عَنْ رَعِيَّتِهِ',
        quoteRef: 'Sahih al-Bukhari 893',
        paragraphs: [
          'Instead of endless battles over phones, create clear, joyful family rhythms: screen-free meals, a brief daily Deen quest before play, and parents modeling phone-free Salah times.',
          'When kids see parents pause their own phones for Azan, they learn reverence for Allah without needing a single lecture.',
        ],
        keyTakeaway: 'Model the exact calm phone habits you wish your children to carry into adulthood.',
      },
    ],
  },
  {
    id: 'tafsir-juz-amma-gems',
    title: 'Tafsir Ibn Kathir — Juz Amma',
    arabicTitle: 'تفسير ابن كثير — جزء عم',
    author: 'Imam Ismail ibn Kathir (Concise Gems)',
    category: 'Tazkiyah',
    readingTimeMin: 18,
    level: 'Essential',
    sourceLabel: 'Classic Tafsir Reflections on Daily Surahs',
    summary:
      'Heart-opening explanations of Al-Fatiha, Al-Ikhlas, Al-Asr, and Ash-Sharh so the Surahs you recite in Salah come alive.',
    palette: {
      coverFrom: '#0F4C3A',
      coverTo: '#07271E',
      spine: '#041A14',
      accent: '#FDE047',
    },
    chapters: [
      {
        id: 'ch-1',
        number: 1,
        title: 'Surah Al-Fatiha — The Dialogue With Your Lord',
        arabicQuote: 'إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ',
        quoteRef: 'Surah Al-Fatiha 1:5 · Sahih Muslim 395',
        paragraphs: [
          'In a famous Hadith Qudsi, Allah reveals that Surah Al-Fatiha is a live conversation divided between Him and His servant. When you say "Alhamdulillahi Rabbil-‘Alamin", Allah responds: "My servant has praised Me."',
          '"You alone we worship, and You alone we ask for help" is the axis of the entire Quran — worship without Allah’s help becomes pride, and asking for help without worship becomes heedlessness.',
        ],
        keyTakeaway: 'Recite Al-Fatiha knowing Allah Himself responds to each verse you speak.',
      },
      {
        id: 'ch-2',
        number: 2,
        title: 'Surah Al-Asr — The 4-Part Formula for Life',
        arabicQuote: 'وَالْعَصْرِ ۝ إِنَّ الْإِنسَانَ لَفِي خُسْرٍ',
        quoteRef: 'Surah Al-Asr 103:1–3',
        paragraphs: [
          'Allah swears by Time itself — our most precious, non-renewable treasure. Every person loses their capital of time except those who combine four pillars: authentic faith, righteous deeds, encouraging one another toward truth, and encouraging one another toward patience.',
          'Imam ash-Shafi‘i noted that if people pondered this three-verse Surah alone, it would suffice as guidance.',
        ],
        keyTakeaway: 'Invest 10 minutes of your time today in faith, good action, or encouraging someone in kindness.',
      },
      {
        id: 'ch-3',
        number: 3,
        title: 'Surah Al-Ikhlas — Pure Certainty in As-Samad',
        arabicQuote: 'قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ',
        quoteRef: 'Surah Al-Ikhlas 112:1–4 · Sahih al-Bukhari 5013',
        paragraphs: [
          'Equivalent to one-third of the Quran in meaning, Surah Al-Ikhlas introduces Allah as As-Samad — the Eternal Refuge upon whom every single creature depends, while He depends on none.',
          'Loving this Surah and reciting it sincerely in Salah and daily Adhkar anchors pure Tawheed in the soul.',
        ],
        keyTakeaway: 'Whenever you feel needy or overwhelmed, call upon Allah As-Samad — the Eternal Refuge.',
      },
    ],
  },
  {
    id: 'disease-and-cure',
    title: 'The Disease & The Cure',
    arabicTitle: 'الداء والدواء',
    author: 'Imam Ibn Qayyim al-Jawziyyah',
    category: 'Tazkiyah',
    readingTimeMin: 15,
    level: 'Deep Study',
    sourceLabel: 'Al-Jawab al-Kafi · Spiritual Healing',
    summary:
      'Imam Ibn al-Qayyim’s beloved masterpiece on the power of persistent Dua, breaking stubborn bad habits, and tasting the sweetness of Iman.',
    palette: {
      coverFrom: '#4A1D3D',
      coverTo: '#240B1D',
      spine: '#160612',
      accent: '#F5C451',
    },
    chapters: [
      {
        id: 'ch-1',
        number: 1,
        title: 'Dua Is the Strongest Shield Against Calamity',
        arabicQuote: 'ادْعُونِي أَسْتَجِبْ لَكُمْ',
        quoteRef: 'Surah Ghafir 40:60 · Tirmidhi 2139',
        paragraphs: [
          'Imam Ibn al-Qayyim teaches that Dua and affliction wrestle in the heavens: a sincere, persistent Dua can repel an impending trial, soften it, or transform it into enduring strength.',
          'Never abandon Dua thinking "I already asked and nothing changed." The one who keeps knocking on a generous King’s door is assured of an opening.',
        ],
        keyTakeaway: 'Never give up on a sincere Dua — persistence itself is beloved worship.',
      },
      {
        id: 'ch-2',
        number: 2,
        title: 'Replacing Bad Habits With Higher Sweetness',
        arabicQuote: 'وَمَن يَتَّقِ اللَّهَ يَجْعَل لَّهُ مَخْرَجًا',
        quoteRef: 'Surah At-Talaq 65:2',
        paragraphs: [
          'A human heart never stays empty. Trying to quit a harmful habit purely by willpower fails unless you fill that space with something warmer and more fulfilling: Quran audio, purposeful friendship, and honest remembrance.',
          'Whoever leaves something displeasing purely for Allah’s sake will inevitably be gifted something far sweeter in its place.',
        ],
        keyTakeaway: 'Replace one draining digital habit with a 3-minute Quran or Dhikr ritual.',
      },
      {
        id: 'ch-3',
        number: 3,
        title: 'The Quiet Radiance of Daily Istighfar',
        arabicQuote: 'فَقُلْتُ اسْتَغْفِرُوا رَبَّكُمْ إِنَّهُ كَانَ غَفَّارًا',
        quoteRef: 'Surah Nuh 71:10–12',
        paragraphs: [
          'Istighfar washes away inner heaviness and invites unexpected relief, provision, and clarity of mind. It reminds the soul that Allah’s mercy always outruns our shortcomings.',
          'Whisper "Astaghfirullaha wa atubu ilayh" while walking, driving, or resting.',
        ],
        keyTakeaway: 'Make 25 calm repetitions of Istighfar part of your commute or evening wind-down.',
      },
    ],
  },
  {
    id: 'reclaim-your-heart',
    title: 'Reclaim Your Heart',
    arabicTitle: 'استعد قلبك لله',
    author: 'Spiritual Reflections on Attachment & Peace',
    category: 'Tazkiyah',
    readingTimeMin: 14,
    level: 'Foundational',
    sourceLabel: 'Quranic Reflections on Dunya & Akhirah',
    summary:
      'Gentle modern reflections on detaching your peace from temporary worldly highs and anchoring your heart in Allah’s lasting love.',
    palette: {
      coverFrom: '#0F4F5C',
      coverTo: '#07272E',
      spine: '#04191E',
      accent: '#FDE68A',
    },
    chapters: [
      {
        id: 'ch-1',
        number: 1,
        title: 'Keep the Dunya in Your Hand, Not Your Heart',
        arabicQuote: 'أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ',
        quoteRef: 'Surah Ar-Ra‘d 13:28',
        paragraphs: [
          'A boat sails beautifully when water stays outside the hull, yet sinks the moment water floods inside. Similarly, work, wealth, and blessings serve you well when held in your hand — but drown your peace when they take over the throne of your heart.',
          'Only Allah was meant to fill the center of the human heart; everything else is a temporary gift to be enjoyed with gratitude and held lightly.',
        ],
        keyTakeaway: 'Hold worldly blessings with gratitude in your hands, and keep Allah alone in your heart.',
      },
      {
        id: 'ch-2',
        number: 2,
        title: 'When Broken Plans Become Allah’s Rescue',
        arabicQuote: 'وَعَسَىٰ أَن تَكْرَهُوا شَيْئًا وَهُوَ خَيْرٌ لَّكُمْ',
        quoteRef: 'Surah Al-Baqarah 2:216',
        paragraphs: [
          'Sometimes a closed opportunity or painful detour is not rejection — it is Allah’s quiet protection steering you away from harm you could not see.',
          'Trust Al-Hakim (the All-Wise): looking back a year from now, you will thank Him even for the doors He gently closed.',
        ],
        keyTakeaway: 'Say "Alhamdulillahi ‘ala kulli hal" over one closed door you have been grieving.',
      },
      {
        id: 'ch-3',
        number: 3,
        title: 'Showing Up Imperfectly Still Matters',
        arabicQuote: 'أَحَبُّ الْأَعْمَالِ إِلَى اللَّهِ أَدْوَمُهَا وَإِنْ قَلَّ',
        quoteRef: 'Sahih al-Bukhari 6464',
        paragraphs: [
          'Shaytan loves all-or-nothing perfectionism: whispering that if you cannot read a whole Juz, don’t open the Quran at all. Yet the Prophet ﷺ taught that the deeds most beloved to Allah are the consistent ones — even if small.',
          'Five sincere minutes with Allah every day outlasts a once-a-year burst of burnout.',
        ],
        keyTakeaway: 'Choose small daily consistency over occasional perfection.',
      },
    ],
  },
  {
    id: 'fiqh-ramadan-zakat',
    title: 'Fiqh of Fasting & Zakat',
    arabicTitle: 'فقه الصيام والزكاة',
    author: 'Practical Worship Handbook',
    category: 'Fiqh & Salah',
    readingTimeMin: 14,
    level: 'Foundational',
    sourceLabel: 'Consensus Pillars of Sawm & Zakat',
    summary:
      'Clear, practical answers on fasting etiquettes, Laylatul Qadr, Zakat calculation basics, and the multiplying power of Sadaqah.',
    palette: {
      coverFrom: '#1C4E3A',
      coverTo: '#0A251B',
      spine: '#061811',
      accent: '#FCD34D',
    },
    chapters: [
      {
        id: 'ch-1',
        number: 1,
        title: 'The True Purpose of Fasting — Taqwa',
        arabicQuote: 'كُتِبَ عَلَيْكُمُ الصِّيَامُ كَمَا كُتِبَ عَلَى الَّذِينَ مِن قَبْلِكُمْ لَعَلَّكُمْ تَتَّقُونَ',
        quoteRef: 'Surah Al-Baqarah 2:183',
        paragraphs: [
          'Fasting trains the soul to say "no" to permissible food and drink for Allah’s sake — building the inner muscle to say "no" to anger, backbiting, and harmful distractions all year long.',
          'Sunnah fasting on Mondays, Thursdays, and the three White Days (13th, 14th, 15th of each Hijri month) keeps the spirit of Ramadan alive across all twelve months.',
        ],
        keyTakeaway: 'Fast not only with the stomach, but also with calm eyes, gentle words, and mindful scrolling.',
      },
      {
        id: 'ch-2',
        number: 2,
        title: 'Zakat & Sadaqah — Purifying Wealth',
        arabicQuote: 'مَا نَقَصَتْ صَدَقَةٌ مِنْ مَالٍ',
        quoteRef: 'Sahih Muslim 2588',
        paragraphs: [
          'Zakat (2.5% annually on eligible savings held above Nisab for one lunar year) purifies wealth and protects the dignity of neighbors in need.',
          'Beyond obligatory Zakat, even a small recurring charity — feeding someone, helping a student, or sharing clean water — extinguishes sins just as water extinguishes fire.',
        ],
        keyTakeaway: 'Charity never decreases wealth; it multiplies Barakah in ways numbers cannot measure.',
      },
      {
        id: 'ch-3',
        number: 3,
        title: 'Seeking Laylatul Qadr With Sincere Heart',
        arabicQuote: 'اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي',
        quoteRef: 'Sunan Ibn Majah 3850 · Surah Al-Qadr 97:3',
        paragraphs: [
          'Better than a thousand months — over eighty-three years of worship — Laylatul Qadr is sought in the odd nights of Ramadan’s last ten days through quiet prayer, Quran, charity, and the tender Dua for complete pardon.',
          'Sayyidah ‘Aishah (RA) asked what to recite on that night, and the Prophet ﷺ taught: "O Allah, You are Most Pardoning and love to pardon, so pardon me."',
        ],
        keyTakeaway: 'Memorize and whisper the Dua of ‘Afw whenever seeking fresh spiritual renewal.',
      },
    ],
  },
  {
    id: 'lives-of-sahabah',
    title: 'Lives of the Sahabah',
    arabicTitle: 'حياة الصحابة',
    author: 'Inspirational Biographies of the Companions',
    category: 'Seerah',
    readingTimeMin: 16,
    level: 'Foundational',
    sourceLabel: 'Authenticated Accounts of the Companions (RA)',
    summary:
      'Courageous, heartwarming snapshots of Abu Bakr, Umar, Khadijah, and Bilal (RA) showing how faith transforms everyday people into legends.',
    palette: {
      coverFrom: '#6D3B16',
      coverTo: '#381C08',
      spine: '#241104',
      accent: '#FDE68A',
    },
    chapters: [
      {
        id: 'ch-1',
        number: 1,
        title: 'Abu Bakr As-Siddiq (RA) — Unhesitating Belief',
        arabicQuote: 'وَلَوْ كُنْتُ مُتَّخِذًا خَلِيلًا لَاتَّخَذْتُ أَبَا بَكْرٍ خَلِيلًا',
        quoteRef: 'Sahih al-Bukhari 3656',
        paragraphs: [
          'When people mocked the miracle of Al-Isra wal-Mi‘raj, Abu Bakr (RA) answered without blinking: "If he ﷺ said it, then it is the truth." For that pure certainty he earned the title As-Siddiq.',
          'Even as Caliph, he secretly walked before dawn to help a blind elderly woman with her chores — seeking no applause except Allah’s pleasure.',
        ],
        keyTakeaway: 'True leadership shines in quiet unseen service to those who cannot repay you.',
      },
      {
        id: 'ch-2',
        number: 2,
        title: 'Umar ibn al-Khattab (RA) — Fearless Justice & Mercy',
        arabicQuote: 'مَتَى اسْتَعْبَدْتُمُ النَّاسَ وَقَدْ وَلَدَتْهُمْ أُمَّهَاتُهُمْ أَحْرَارًا',
        quoteRef: 'Classical Historical Account of Al-Faruq (RA)',
        paragraphs: [
          'Walking the streets of Madinah at night to check on struggling families, Umar (RA) once carried a heavy sack of flour on his own shoulders to cook a meal for hungry children while refusing to let his assistant lift it.',
          '"Who will carry my burden on the Day of Judgment?" he asked with tears in his eyes. Strength paired with tenderness defined his legacy.',
        ],
        keyTakeaway: 'Pair firmness in justice with deep tenderness toward the vulnerable.',
      },
      {
        id: 'ch-3',
        number: 3,
        title: 'Bilal ibn Rabah (RA) — The Voice of Steadfastness',
        arabicQuote: 'أَحَدٌ أَحَدٌ',
        quoteRef: 'Sahih al-Bukhari 1149 · Seerah Accounts',
        paragraphs: [
          'Pinned beneath scorching desert boulders for declaring faith in One God, Bilal (RA) repeated two unwavering words: "Ahad, Ahad — One, One."',
          'Allah elevated that very voice to become the first Mu’adhdhin of Islam, calling the Adhan from atop the Ka‘bah itself, and the Prophet ﷺ heard the sound of Bilal’s footsteps in Paradise for his constant Wudu and two rakahs.',
        ],
        keyTakeaway: 'What you endure patiently for Allah’s sake becomes the very crown of your honor.',
      },
    ],
  },
  {
    id: 'prophetic-duas-daily-barakah',
    title: 'Quranic Duas (Rabbana 40)',
    arabicTitle: 'أدعية ربنا من القرآن',
    author: 'Compiled from the Noble Quran',
    category: 'Duas & Adhkar',
    readingTimeMin: 12,
    level: 'Essential',
    sourceLabel: 'Direct Supplications Revealed in the Quran',
    summary:
      'The most comprehensive "Rabbana" supplications taught directly by Allah in the Noble Quran for guidance, family joy, and mercy.',
    palette: {
      coverFrom: '#134E4A',
      coverTo: '#062624',
      spine: '#041817',
      accent: '#F5C451',
    },
    chapters: [
      {
        id: 'ch-1',
        number: 1,
        title: 'The Most Comprehensive Dua (Rabbana Atina)',
        arabicQuote: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
        quoteRef: 'Surah Al-Baqarah 2:201 · Sahih al-Bukhari 6389',
        paragraphs: [
          'Anas ibn Malik (RA) reported that this was the single most frequent supplication of the Prophet ﷺ. In one brief verse it gathers every good of this world — health, halal livelihood, loving family, beneficial knowledge — alongside Paradise and protection in the Hereafter.',
          'Recite it between the corners of the Ka‘bah, during Sujood, and whenever you want one complete prayer covering your entire life.',
        ],
        keyTakeaway: 'Make Rabbana Atina your signature daily Dua for balanced Dunya and Akhirah.',
      },
      {
        id: 'ch-2',
        number: 2,
        title: 'Dua for a Peaceful, Righteous Home',
        arabicQuote: 'رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ',
        quoteRef: 'Surah Al-Furqan 25:74',
        paragraphs: [
          'Allah describes the honored servants of Ar-Rahman as people who constantly pray for their spouses and children to be "the coolness of their eyes" — bringing serenity, love, and shared obedience to Allah.',
          'Pair this verse with kindness at home and watch the atmosphere of your household soften.',
        ],
        keyTakeaway: 'Whisper Surah Al-Furqan 25:74 after every Maghrib for your family’s peace and unity.',
      },
      {
        id: 'ch-3',
        number: 3,
        title: 'Dua for Steadfast Hearts & Knowledge',
        arabicQuote: 'رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِن لَّدُنكَ رَحْمَةً',
        quoteRef: 'Surah Ali ‘Imran 3:8 · Surah Taha 20:114',
        paragraphs: [
          'In an era of rapid distractions and shifting opinions, asking Allah to keep our hearts steady upon guidance — paired with "Rabbi zidni ‘ilma (My Lord, increase me in knowledge)" — keeps the believer grounded and humble.',
          'Guidance is a daily gift from Al-Hadi; treasure it and ask for its permanence every single day.',
        ],
        keyTakeaway: 'Ask Allah daily for both steady faith and beneficial knowledge that softens the heart.',
      },
    ],
  },
  {
    id: 'prophetic-home-happy-family',
    title: 'The Prophetic Home & Happy Family',
    arabicTitle: 'البيت النبوي السعيد',
    author: 'Compiled from Sahih Sunnah & Classical Adab',
    category: 'Family & Tarbiyah',
    readingTimeMin: 15,
    level: 'Essential',
    sourceLabel: 'Sahih al-Bukhari & Sahih Muslim · Family Etiquette',
    summary:
      'Practical Prophetic wisdom for building a tranquil Muslim home filled with mercy (Rahmah), respectful speech, gratitude, and shared barakah.',
    palette: {
      coverFrom: '#1B5E3A',
      coverTo: '#0B2F1D',
      spine: '#072013',
      accent: '#E9C46A',
    },
    chapters: [
      {
        id: 'ch-1',
        number: 1,
        title: 'Best of You Are Best to Their Family',
        arabicQuote: 'خَيْرُكُمْ خَيْرُكُمْ لِأَهْلِهِ وَأَنَا خَيْرُكُمْ لِأَهْلِي',
        quoteRef: 'Jami‘ at-Tirmidhi 3895 (Sahih)',
        paragraphs: [
          'True character is not measured by how polite we are in public, but by the gentleness, patience, and warmth we show behind closed doors to our spouse, parents, and children. The Prophet ﷺ served his household, mended his garments, and entered his home with a smile and Salam.',
          'When kindness governs the home, children grow up associating Islam with safety and affection rather than harshness.',
        ],
        keyTakeaway: 'Greet your family with a warm Salam and one sincere word of appreciation today.',
      },
      {
        id: 'ch-2',
        number: 2,
        title: 'Honoring Parents — The Gate to Jannah',
        arabicQuote: 'وَقَضَىٰ رَبُّكَ أَلَّا تَعْبُدُوا إِلَّا إِيَّاهُ وَبِالْوَالِدَيْنِ إِحْسَانًا',
        quoteRef: 'Surah Al-Isra 17:23 · Sahih al-Bukhari 5971',
        paragraphs: [
          'Allah placed excellence toward parents immediately next to worshipping Him alone. Even a sigh of impatience ("uff") is forbidden, whereas lowering the wing of humility and making Dua for them opens lifelong barakah in rizq and peace of heart.',
          'A phone call, a gentle tone, and listening patiently to elderly parents are among the heaviest deeds on the Scale.',
        ],
        keyTakeaway: 'Call or sit beside your parents today, listen with full attention, and make Dua for them.',
      },
      {
        id: 'ch-3',
        number: 3,
        title: 'Making the Home Alive with Quran & Mercy',
        arabicQuote: 'لَا تَجْعَلُوا بُيُوتَكُمْ مَقَابِرَ إِنَّ الشَّيْطَانَ يَنْفِرُ مِنَ الْبَيْتِ الَّذِي تُقْرَأُ فِيهِ سُورَةُ الْبَقَرَةِ',
        quoteRef: 'Sahih Muslim 780',
        paragraphs: [
          'A home where Quran is recited aloud, voluntary prayers are offered, and family members gather around simple meals with Bismillah becomes a sanctuary of sakinah (tranquility).',
          'Even five minutes of family Surah reading or a shared bedtime story fills the walls of a home with light and barakah.',
        ],
        keyTakeaway: 'Read a few verses of Quran aloud at home today so your house stays illuminated with peace.',
      },
    ],
  },
];

