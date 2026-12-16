import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Lock,
  Sparkles,
  Trash2,
  Volume2,
  X,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ARABIC_ADVENTURE_WORDS,
  ARABIC_LEARNING_WORLDS,
  getLocalizedWordMeaning,
  type ArabicAdventureWord,
  type ArabicWorldId,
} from '../../../data/arabicWordAdventureData';
import type { LanguageCode } from '../../../types/ilmizo';
import {
  clearPlacedStickers,
  loadArabicAdventureState,
  removePlacedSticker,
  upsertPlacedSticker,
} from '../../../services/arabicWordAdventureStore';
import { playStudioArabicPhraseWithoutRobotTts } from '../../../services/realHumanArabicAudioService';
import { triggerLightHaptic, triggerSelectionHaptic } from '../../../services/hapticsService';
import { playTactileObjectSound } from './tactileObjectSound';
import { WordObjectArtwork } from './WordObjectViewer';
import { ARABIC_WORLD_IMAGE_MAP } from './arabicAdventureMedia';

interface ArabicStickerAlbumViewProps {
  childId: string;
  childAge: number;
  language: LanguageCode;
  isAudioMuted: boolean;
  onBack: () => void;
  onStartLessonForWorld: (worldId: ArabicWorldId) => void;
}

export const ArabicStickerAlbumView: React.FC<ArabicStickerAlbumViewProps> = ({
  childId,
  childAge,
  language,
  isAudioMuted,
  onBack,
  onStartLessonForWorld,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [albumTab, setAlbumTab] = useState<'book' | 'scene'>('book');
  const [worldFilter, setWorldFilter] = useState<ArabicWorldId | 'all'>('all');
  const [selectedWordIdForPlacement, setSelectedWordIdForPlacement] = useState<string | null>(
    null
  );
  const [bouncingWordId, setBouncingWordId] = useState<string | null>(null);
  const [statusNote, setStatusNote] = useState<string | null>(null);
  const [nonce, setNonce] = useState(0);
  const sceneRef = useRef<HTMLDivElement | null>(null);

  const adventureState = useMemo(
    () => loadArabicAdventureState(childId, childAge),
    [childId, childAge, nonce]
  );

  const masteredWords = useMemo(
    () =>
      ARABIC_ADVENTURE_WORDS.filter((w) =>
        Boolean(adventureState.wordsById[w.id]?.mastered)
      ),
    [adventureState.wordsById]
  );

  const visibleBookWords = useMemo(() => {
    const base =
      worldFilter === 'all'
        ? ARABIC_ADVENTURE_WORDS
        : ARABIC_ADVENTURE_WORDS.filter((w) => w.worldId === worldFilter);
    // Show unlocked stickers first so the child sees their shining collection immediately
    return [...base].sort((a, b) => {
      const am = adventureState.wordsById[a.id]?.mastered ? 1 : 0;
      const bm = adventureState.wordsById[b.id]?.mastered ? 1 : 0;
      return bm - am;
    });
  }, [worldFilter, adventureState.wordsById]);

  const placedStickers = adventureState.placedStickers || [];

  const handleHearSticker = async (word: ArabicAdventureWord) => {
    void triggerLightHaptic();
    playTactileObjectSound(word.objectKind, isAudioMuted);
    setBouncingWordId(word.id);
    window.setTimeout(() => setBouncingWordId(null), 550);

    if (isAudioMuted) {
      setStatusNote('Sound is muted in Kids Mode.');
      return;
    }
    setStatusNote(null);
    await playStudioArabicPhraseWithoutRobotTts({
      trackId: `arabic-sticker-${word.id}`,
      arabicText: word.arabic,
      rate: 0.95,
      label: word.meanings.en,
    });
  };

  const handleSceneTap = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!selectedWordIdForPlacement || !sceneRef.current) return;
    const rect = sceneRef.current.getBoundingClientRect();
    const xPct = ((e.clientX - rect.left) / rect.width) * 100;
    const yPct = ((e.clientY - rect.top) / rect.height) * 100;
    upsertPlacedSticker(childId, selectedWordIdForPlacement, xPct, yPct, childAge);
    const word = ARABIC_ADVENTURE_WORDS.find((w) => w.id === selectedWordIdForPlacement);
    setSelectedWordIdForPlacement(null);
    setNonce((n) => n + 1);
    if (word) {
      void handleHearSticker(word);
      setStatusNote(`Placed ${word.meanings.en} (${word.arabic}) in your Dream Masjid Garden!`);
    }
  };

  const handleQuickAddStickerToScene = (word: ArabicAdventureWord) => {
    void triggerSelectionHaptic();
    const existing = placedStickers.find((s) => s.wordId === word.id);
    if (existing) {
      setSelectedWordIdForPlacement(word.id);
      setStatusNote(`Tap anywhere on the scene to move ${word.meanings.en}.`);
      return;
    }
    // Auto-place cleanly into an open spot on the scene
    const idx = placedStickers.length;
    const xPct = 18 + ((idx * 23) % 66);
    const yPct = 28 + ((idx * 19) % 52);
    upsertPlacedSticker(childId, word.id, xPct, yPct, childAge);
    setNonce((n) => n + 1);
    void handleHearSticker(word);
    setStatusNote(`Added ${word.meanings.en} sticker! Tap it to hear Arabic or move it.`);
  };

  return (
    <div className="min-h-full pb-24 px-4 pt-3 max-w-3xl mx-auto space-y-4">
      {/* Compact Header */}
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="min-h-[44px] px-3.5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-primary)] text-xs font-semibold inline-flex items-center gap-1.5 active:scale-95 transition whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Adventure Path</span>
        </button>

        <div className="text-right min-w-0">
          <h1 className="text-base font-bold text-[var(--text-primary)] truncate">
            My Arabic Sticker Book
          </h1>
          <p className="text-xs font-medium text-[var(--text-secondary)] tabular-nums">
            {masteredWords.length} / {ARABIC_ADVENTURE_WORDS.length} 3D Stickers Unlocked
          </p>
        </div>
      </div>

      {/* Clean Segmented Tabs */}
      <div className="grid grid-cols-2 gap-1.5 p-1 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
        <button
          type="button"
          onClick={() => {
            void triggerSelectionHaptic();
            setAlbumTab('book');
          }}
          className={`min-h-[44px] rounded-xl text-xs font-bold transition whitespace-nowrap ${
            albumTab === 'book'
              ? 'bg-[#14532D] text-amber-200 shadow-xs'
              : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
          }`}
        >
          Sticker Album ({masteredWords.length})
        </button>
        <button
          type="button"
          onClick={() => {
            void triggerSelectionHaptic();
            setAlbumTab('scene');
          }}
          className={`min-h-[44px] rounded-xl text-xs font-bold transition whitespace-nowrap ${
            albumTab === 'scene'
              ? 'bg-[#14532D] text-amber-200 shadow-xs'
              : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
          }`}
        >
          Dream Masjid Scene ({placedStickers.length})
        </button>
      </div>

      {statusNote && (
        <p className="text-xs font-semibold text-[#14532D] dark:text-amber-200 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-700/60 rounded-2xl px-3.5 py-2.5 text-center">
          {statusNote}
        </p>
      )}

      {/* TAB 1: STICKER BOOK */}
      {albumTab === 'book' && (
        <div className="space-y-4">
          {/* Horizontal World Filter Buttons */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            <button
              type="button"
              onClick={() => setWorldFilter('all')}
              className={`min-h-[40px] px-3.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 border transition ${
                worldFilter === 'all'
                  ? 'bg-[#14532D] text-amber-200 border-[#14532D]'
                  : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
              }`}
            >
              All Worlds
            </button>
            {ARABIC_LEARNING_WORLDS.map((w) => (
              <button
                key={w.id}
                type="button"
                onClick={() => setWorldFilter(w.id)}
                className={`min-h-[40px] px-3.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 border transition ${
                  worldFilter === w.id
                    ? 'bg-[#14532D] text-amber-200 border-[#14532D]'
                    : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
                }`}
              >
                {w.title}
              </button>
            ))}
          </div>

          {masteredWords.length === 0 && (
            <div className="rounded-[24px] bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-6 text-center space-y-3">
              <div className="w-12 h-12 mx-auto rounded-2xl bg-amber-100 dark:bg-amber-900/40 text-amber-600 dark:text-amber-300 flex items-center justify-center">
                <Sparkles className="w-6 h-6" />
              </div>
              <h2 className="text-base font-bold text-[var(--text-primary)]">
                Unlock Your First 3D Sticker!
              </h2>
              <p className="text-xs text-[var(--text-secondary)] max-w-sm mx-auto leading-relaxed">
                Every Arabic word you learn unlocks its shiny 3D sticker here. Tap any unlocked sticker to hear its Arabic name or place it in your Dream Masjid Scene.
              </p>
              <button
                type="button"
                onClick={() => onStartLessonForWorld('my_first_words')}
                className="min-h-[46px] px-5 rounded-2xl bg-[#14532D] text-white text-xs font-bold shadow-sm active:scale-95 transition"
              >
                Start First Words Lesson
              </button>
            </div>
          )}

          {/* Sticker Grid */}
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
            {visibleBookWords.map((word) => {
              const unlocked = Boolean(adventureState.wordsById[word.id]?.mastered);
              const isBouncing = bouncingWordId === word.id;
              return (
                <motion.button
                  key={word.id}
                  type="button"
                  animate={
                    isBouncing && !prefersReducedMotion
                      ? { scale: [1, 1.08, 0.96, 1] }
                      : { scale: 1 }
                  }
                  transition={{ duration: 0.35 }}
                  onClick={() => {
                    if (unlocked) {
                      void handleHearSticker(word);
                    } else {
                      setStatusNote(
                        `Learn “${word.meanings.en}” (${word.arabic}) to unlock this 3D sticker!`
                      );
                      onStartLessonForWorld(word.worldId);
                    }
                  }}
                  className={`relative rounded-[22px] p-2.5 flex flex-col items-center text-center gap-1.5 border transition active:scale-95 ${
                    unlocked
                      ? 'bg-[#FAF8F2] dark:bg-[#113124] border-[#E5C672] dark:border-amber-400/50 shadow-[0_6px_16px_rgba(20,60,36,0.08)]'
                      : 'bg-[var(--bg-elevated)] border-[var(--border-subtle)] opacity-75'
                  }`}
                >
                  <div className="relative">
                    <div
                      className={`rounded-2xl p-1 ${
                        unlocked ? 'bg-[#FAF8F2]' : 'grayscale opacity-35'
                      }`}
                    >
                      <WordObjectArtwork
                        kind={word.objectKind}
                        alt={word.meanings.en}
                        size="sm"
                      />
                    </div>
                    {unlocked ? (
                      <span
                        aria-hidden="true"
                        className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-[#14532D] text-amber-300 flex items-center justify-center shadow-xs"
                      >
                        <Volume2 className="w-3 h-3" />
                      </span>
                    ) : (
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 flex items-center justify-center"
                      >
                        <span className="w-7 h-7 rounded-full bg-black/45 text-white flex items-center justify-center">
                          <Lock className="w-3.5 h-3.5" />
                        </span>
                      </span>
                    )}
                  </div>

                  <p
                    dir="rtl"
                    lang="ar"
                    className={`font-arabic text-base font-bold leading-snug ${
                      unlocked
                        ? 'text-[#14532D] dark:text-amber-200'
                        : 'text-[var(--text-secondary)]'
                    }`}
                  >
                    {word.arabic}
                  </p>
                  <p className="text-[11px] font-semibold text-[var(--text-secondary)] truncate w-full">
                    {getLocalizedWordMeaning(word, language)}
                  </p>
                </motion.button>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: INTERACTIVE DREAM MASJID STICKER BOARD */}
      {albumTab === 'scene' && (
        <div className="space-y-4">
          {/* Interactive Scene Canvas */}
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold text-[var(--text-secondary)]">
                {selectedWordIdForPlacement
                  ? 'Tap anywhere on the garden to place your sticker!'
                  : 'Tap a sticker below to add it, or tap a placed sticker to hear Arabic.'}
              </p>
              {placedStickers.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    clearPlacedStickers(childId, childAge);
                    setSelectedWordIdForPlacement(null);
                    setNonce((n) => n + 1);
                  }}
                  className="min-h-[36px] px-2.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs font-semibold text-[var(--text-secondary)] inline-flex items-center gap-1 shrink-0"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              )}
            </div>

            <div
              ref={sceneRef}
              onClick={handleSceneTap}
              className={`relative h-[300px] sm:h-[340px] w-full rounded-[28px] overflow-hidden border-2 transition ${
                selectedWordIdForPlacement
                  ? 'border-amber-400 cursor-crosshair'
                  : 'border-[#E5D4A8] dark:border-emerald-700/60'
              } bg-[#0D3824] shadow-[0_12px_30px_rgba(12,48,28,0.14)]`}
            >
              <img
                src={ARABIC_WORLD_IMAGE_MAP.nature_masjid}
                alt="Dream Masjid Garden Scene"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover select-none pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#082417]/40 via-transparent to-transparent pointer-events-none"
              />

              {/* Placed 3D Stickers */}
              {placedStickers.map((item) => {
                const word = ARABIC_ADVENTURE_WORDS.find((w) => w.id === item.wordId);
                if (!word) return null;
                const isSelected = selectedWordIdForPlacement === word.id;
                return (
                  <div
                    key={item.wordId}
                    style={{
                      left: `${item.xPct}%`,
                      top: `${item.yPct}%`,
                      transform: 'translate(-50%, -50%)',
                    }}
                    className="absolute z-10 group"
                  >
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        void handleHearSticker(word);
                        setSelectedWordIdForPlacement((prev) =>
                          prev === word.id ? null : word.id
                        );
                        setStatusNote(
                          `${word.arabic} — ${getLocalizedWordMeaning(word, language)}. Tap scene to move it.`
                        );
                      }}
                      className={`relative rounded-2xl bg-[#FAF8F2] p-1 border-2 shadow-lg transition active:scale-95 ${
                        isSelected
                          ? 'border-amber-400 ring-4 ring-amber-300/40 scale-105'
                          : 'border-white'
                      }`}
                    >
                      <WordObjectArtwork
                        kind={word.objectKind}
                        alt={word.meanings.en}
                        size="xs"
                      />
                    </button>
                    <button
                      type="button"
                      aria-label={`Remove ${word.meanings.en} from scene`}
                      onClick={(e) => {
                        e.stopPropagation();
                        removePlacedSticker(childId, word.id, childAge);
                        if (selectedWordIdForPlacement === word.id) {
                          setSelectedWordIdForPlacement(null);
                        }
                        setNonce((n) => n + 1);
                      }}
                      className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-rose-600 text-white flex items-center justify-center shadow-sm"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                );
              })}

              {placedStickers.length === 0 && (
                <div className="absolute inset-0 flex items-center justify-center p-4 pointer-events-none">
                  <div className="rounded-2xl bg-[#072617]/80 backdrop-blur-xs text-white px-4 py-3 text-center max-w-xs border border-amber-300/35">
                    <p className="text-xs font-bold text-amber-200">
                      Your Dream Masjid Garden
                    </p>
                    <p className="text-xs text-emerald-50/90 mt-1">
                      Tap any unlocked sticker below to decorate your scene!
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Unlocked Sticker Tray */}
          <div className="rounded-[24px] bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-4 space-y-3">
            <p className="text-xs font-bold text-[var(--text-primary)]">
              Your Unlocked Stickers ({masteredWords.length})
            </p>
            {masteredWords.length === 0 ? (
              <div className="text-center py-4 space-y-2">
                <p className="text-xs text-[var(--text-secondary)]">
                  Master your first Arabic word to collect stickers for your garden!
                </p>
                <button
                  type="button"
                  onClick={() => onStartLessonForWorld('my_first_words')}
                  className="min-h-[42px] px-4 rounded-xl bg-[#14532D] text-white text-xs font-bold"
                >
                  Learn First Word
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2.5 overflow-x-auto pb-1">
                {masteredWords.map((word) => {
                  const isPlaced = placedStickers.some((s) => s.wordId === word.id);
                  return (
                    <button
                      key={word.id}
                      type="button"
                      onClick={() => handleQuickAddStickerToScene(word)}
                      className={`shrink-0 rounded-2xl p-2 border flex flex-col items-center gap-1 min-w-[76px] active:scale-95 transition ${
                        isPlaced
                          ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-400'
                          : 'bg-[#FAF8F2] dark:bg-[#113124] border-[var(--border-subtle)]'
                      }`}
                    >
                      <WordObjectArtwork
                        kind={word.objectKind}
                        alt={word.meanings.en}
                        size="xs"
                      />
                      <span className="text-[11px] font-semibold text-[var(--text-primary)] truncate max-w-[68px]">
                        {getLocalizedWordMeaning(word, language)}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
