import {
  PREK_THEMES,
  type PreKThemePack,
  type PreKWordId,
  type PreKWordItem,
} from '../data/prekThemes';
import type { DifficultyLevel } from './storage';
import type { K12WordItem } from './vocabLoader';

export interface MemoryCard {
  uid: string;
  wordId: PreKWordId;
  word: string;
  zh: string;
  audioUrl: string;
  accentColor: string;
  isMatched: boolean;
}

export interface K12MatchCard {
  uid: string;
  wordId: string;
  side: 'en' | 'zh';
  word: string;
  phonetic: string;
  pos: string;
  zh: string;
  audioUrl: string;
  isMatched: boolean;
}

export const DIFFICULTY_PAIR_COUNTS: Record<DifficultyLevel, number> = {
  easy: 2, // 4 cards (2x2)
  medium: 3, // 6 cards (2x3)
  hard: 6, // 12 cards (3x4)
};

export const K12_PAIR_COUNTS: Record<DifficultyLevel, number> = {
  easy: 4, // 8 cards (2x4)
  medium: 6, // 12 cards (3x4)
  hard: 8, // 16 cards (4x4)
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
  theme: PreKThemePack,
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

export function createK12MatchDeck(
  words: readonly K12WordItem[],
  level: DifficultyLevel,
  rng: () => number = Math.random,
): K12MatchCard[] {
  const pairCount = Math.min(K12_PAIR_COUNTS[level], words.length);
  const chosenWords = shuffleArray(words, rng).slice(0, pairCount);

  const cards: K12MatchCard[] = [];
  for (const item of chosenWords) {
    cards.push({
      uid: `${item.id}-en`,
      wordId: item.id,
      side: 'en',
      word: item.word,
      phonetic: item.phonetic,
      pos: item.pos,
      zh: item.zh,
      audioUrl: item.audioUrl,
      isMatched: false,
    });
    cards.push({
      uid: `${item.id}-zh`,
      wordId: item.id,
      side: 'zh',
      word: item.word,
      phonetic: item.phonetic,
      pos: item.pos,
      zh: item.zh,
      audioUrl: item.audioUrl,
      isMatched: false,
    });
  }

  return shuffleArray(cards, rng);
}

export function createListenQuizOptions(
  target: K12WordItem,
  pool: readonly K12WordItem[],
  optionCount = 4,
  rng: () => number = Math.random,
): K12WordItem[] {
  const distractors = shuffleArray(
    pool.filter((item) => item.id !== target.id),
    rng,
  ).slice(0, Math.max(0, optionCount - 1));
  return shuffleArray([target, ...distractors], rng);
}

export function pickRewardSticker(
  theme: PreKThemePack,
  collectedStickers: readonly PreKWordId[],
  rng: () => number = Math.random,
): { word: PreKWordItem; isNew: boolean } {
  const collectedSet = new Set(collectedStickers);
  const uncollectedInTheme = theme.words.filter((w) => !collectedSet.has(w.id));
  if (uncollectedInTheme.length > 0) {
    const picked = uncollectedInTheme[Math.floor(rng() * uncollectedInTheme.length)];
    return { word: picked, isNew: true };
  }

  const allUncollected = PREK_THEMES.flatMap((t) => t.words).filter(
    (w) => !collectedSet.has(w.id),
  );
  if (allUncollected.length > 0) {
    const picked = allUncollected[Math.floor(rng() * allUncollected.length)];
    return { word: picked, isNew: true };
  }

  const bonus = theme.words[Math.floor(rng() * theme.words.length)];
  return { word: bonus, isNew: false };
}

/**
 * Always awards at least 2 stars so learners stay encouraged.
 */
export function calculateStars(moves: number, pairCount: number): number {
  if (moves <= pairCount + 2) return 3;
  return 2;
}
