import type {
  ArabicWorldId,
  ArabicWorldImageKey,
  WordObjectKind,
} from '../../../data/arabicWordAdventureData';

export const ARABIC_ADVENTURE_HERO_IMAGE =
  '/assets/illustrations/arabic_world_hero_banner.webp';

export const ARABIC_WORLD_IMAGE_MAP: Record<ArabicWorldImageKey, string> = {
  hero: '/assets/illustrations/arabic_world_hero_banner.webp',
  first_words: '/assets/illustrations/arabic_env_first_words.webp',
  fruits_orchard: '/assets/illustrations/arabic_env_fruits_orchard.webp',
  animals_park: '/assets/illustrations/arabic_env_animals_park.webp',
  family_home: '/assets/illustrations/arabic_env_family_home.webp',
  nature_masjid: '/assets/illustrations/arabic_env_nature_masjid.webp',
};

/**
 * 48 genuine Pixar-style miniature 3D WebP renders covering:
 * - My First Words (100% 3D)
 * - Nature & Weather (100% 3D)
 * - Masjid & Islamic Words (100% 3D)
 * - Around My Home, School & Learning, Animals World, Fruits & Food, and Quran Vocabulary.
 */
export const ARABIC_3D_OBJECT_IMAGE_MAP: Partial<Record<WordObjectKind, string>> = {
  // Starter & School Objects
  book: '/assets/arabic-3d-objects/obj_book.webp',
  notebook: '/assets/arabic-3d-objects/obj_book.webp',
  paper: '/assets/arabic-3d-objects/obj_book.webp',
  pen: '/assets/arabic-3d-objects/obj_pen.webp',
  bag: '/assets/arabic-3d-objects/obj_bag.webp',
  board: '/assets/arabic-3d-objects/obj_board.webp',
  desk: '/assets/arabic-3d-objects/obj_desk.webp',
  ruler: '/assets/arabic-3d-objects/obj_ruler.webp',

  // Home & Everyday Objects
  house: '/assets/arabic-3d-objects/obj_house.webp',
  school: '/assets/arabic-3d-objects/obj_house.webp',
  door: '/assets/arabic-3d-objects/obj_door.webp',
  chair: '/assets/arabic-3d-objects/obj_chair.webp',
  bed: '/assets/arabic-3d-objects/obj_bed.webp',
  table: '/assets/arabic-3d-objects/obj_table.webp',
  window: '/assets/arabic-3d-objects/obj_window.webp',
  key: '/assets/arabic-3d-objects/obj_key.webp',
  clock: '/assets/arabic-3d-objects/obj_clock.webp',
  cup: '/assets/arabic-3d-objects/obj_cup.webp',
  pillow: '/assets/arabic-3d-objects/obj_pillow.webp',

  // Nature & Weather (100% 3D)
  water: '/assets/arabic-3d-objects/obj_water.webp',
  rain: '/assets/arabic-3d-objects/obj_water.webp',
  wudu: '/assets/arabic-3d-objects/obj_water.webp',
  sun: '/assets/arabic-3d-objects/obj_sun.webp',
  day: '/assets/arabic-3d-objects/obj_sun.webp',
  light: '/assets/arabic-3d-objects/obj_sun.webp',
  moon: '/assets/arabic-3d-objects/obj_moon.webp',
  crescent: '/assets/arabic-3d-objects/obj_moon.webp',
  night: '/assets/arabic-3d-objects/obj_moon.webp',
  star: '/assets/arabic-3d-objects/obj_star.webp',
  tree: '/assets/arabic-3d-objects/obj_tree.webp',
  garden: '/assets/arabic-3d-objects/obj_tree.webp',
  flower: '/assets/arabic-3d-objects/obj_flower.webp',
  mountain: '/assets/arabic-3d-objects/obj_mountain.webp',
  earth: '/assets/arabic-3d-objects/obj_mountain.webp',
  cloud: '/assets/arabic-3d-objects/obj_cloud.webp',
  sky: '/assets/arabic-3d-objects/obj_cloud.webp',
  river: '/assets/arabic-3d-objects/obj_river.webp',
  sea: '/assets/arabic-3d-objects/obj_sea.webp',
  wind: '/assets/arabic-3d-objects/obj_wind.webp',
  road: '/assets/arabic-3d-objects/obj_road.webp',

  // Animals World
  cat: '/assets/arabic-3d-objects/obj_cat.webp',
  lion: '/assets/arabic-3d-objects/obj_lion.webp',
  elephant: '/assets/arabic-3d-objects/obj_elephant.webp',
  bird: '/assets/arabic-3d-objects/obj_bird.webp',
  fish: '/assets/arabic-3d-objects/obj_fish.webp',
  camel: '/assets/arabic-3d-objects/obj_camel.webp',
  bee: '/assets/arabic-3d-objects/obj_bee.webp',
  butterfly: '/assets/arabic-3d-objects/obj_butterfly.webp',

  // Fruits & Food
  apple: '/assets/arabic-3d-objects/obj_apple.webp',
  banana: '/assets/arabic-3d-objects/obj_banana.webp',
  dates: '/assets/arabic-3d-objects/obj_dates.webp',
  grapes: '/assets/arabic-3d-objects/obj_grapes.webp',

  // Masjid, Islamic & Quran Vocabulary (100% 3D for Masjid World)
  masjid: '/assets/arabic-3d-objects/obj_masjid.webp',
  minaret: '/assets/arabic-3d-objects/obj_masjid.webp',
  quran: '/assets/arabic-3d-objects/obj_quran.webp',
  knowledge: '/assets/arabic-3d-objects/obj_quran.webp',
  lantern: '/assets/arabic-3d-objects/obj_lantern.webp',
  lamp: '/assets/arabic-3d-objects/obj_lantern.webp',
  kaaba: '/assets/arabic-3d-objects/obj_kaaba.webp',
  prayer_mat: '/assets/arabic-3d-objects/obj_prayer_mat.webp',
  carpet: '/assets/arabic-3d-objects/obj_prayer_mat.webp',
  tasbih: '/assets/arabic-3d-objects/obj_tasbih.webp',
  salah: '/assets/arabic-3d-objects/obj_salah.webp',
  dua: '/assets/arabic-3d-objects/obj_dua.webp',
  mercy: '/assets/arabic-3d-objects/obj_dua.webp',
  blessing: '/assets/arabic-3d-objects/obj_tasbih.webp',
};

/**
 * Signature 3D object used to represent each of the 10 worlds on the Duolingo-style Adventure Path.
 */
export const WORLD_FEATURED_3D_OBJECT: Record<ArabicWorldId, WordObjectKind> = {
  my_first_words: 'book',
  animals_world: 'lion',
  fruits_food: 'apple',
  my_family: 'house',
  my_body: 'star',
  around_home: 'chair',
  school_learning: 'bag',
  nature_weather: 'tree',
  masjid_islamic: 'prayer_mat',
  quran_vocab: 'quran',
};

export function getArabicWorldImageUrl(key: ArabicWorldImageKey): string {
  return ARABIC_WORLD_IMAGE_MAP[key] || ARABIC_ADVENTURE_HERO_IMAGE;
}

export function getArabic3DObjectImageUrl(kind: WordObjectKind): string | null {
  return ARABIC_3D_OBJECT_IMAGE_MAP[kind] || null;
}
