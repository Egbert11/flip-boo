import { THEMES, type ThemePack, type WordId, type WordItem } from '../data/themes';
import type { DifficultyLevel } from './storage';

export interface MemoryCard {
  uid: string;
  wordId: WordId;
  word: string;
  zh: string;
  audioUrl: string;
  accentColor: string;
  isMatched: boolean;
}

export const DIFFICULTY_PAIR_COUNTS: Record<DifficultyLevel, number> = {
  easy: 2, // 4 cards (2x2)
  medium: 3, // 6 cards (2x3)
  hard: 6, // 12 cards (3x4)
};

export function shuffleArray<T>(items: readonly T[], rng: () => number = Math.random): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function createDeck(
  theme: ThemePack,
  level: DifficultyLevel,
  rng: () => number = Math.random,
): MemoryCard[] {
  const pairCount = Math.min(DIFFICULTY_PAIR_COUNTS[level], theme.words.length);
  const chosenWords = shuffleArray(theme.words, rng).slice(0, pairCount);

  const cards: MemoryCard[] = [];
  for (const item of chosenWords) {
    for (let copyIndex = 0; copyIndex < 2; copyIndex++) {
      cards.push({
        uid: `${item.id}-${copyIndex}`,
        wordId: item.id,
        word: item.word,
        zh: item.zh,
        audioUrl: item.audioUrl,
        accentColor: item.accentColor,
        isMatched: false,
      });
    }
  }

  return shuffleArray(cards, rng);
}

export function pickRewardSticker(
  theme: ThemePack,
  collectedStickers: readonly WordId[],
  rng: () => number = Math.random,
): { word: WordItem; isNew: boolean } {
  const collectedSet = new Set(collectedStickers);
  const uncollectedInTheme = theme.words.filter((w) => !collectedSet.has(w.id));
  if (uncollectedInTheme.length > 0) {
    const picked = uncollectedInTheme[Math.floor(rng() * uncollectedInTheme.length)];
    return { word: picked, isNew: true };
  }

  const allUncollected = THEMES.flatMap((t) => t.words).filter((w) => !collectedSet.has(w.id));
  if (allUncollected.length > 0) {
    const picked = allUncollected[Math.floor(rng() * allUncollected.length)];
    return { word: picked, isNew: true };
  }

  const bonus = theme.words[Math.floor(rng() * theme.words.length)];
  return { word: bonus, isNew: false };
}

/**
 * Always awards at least 2 stars so young children stay encouraged.
 */
export function calculateStars(moves: number, pairCount: number): number {
  if (moves <= pairCount + 2) return 3;
  return 2;
}
