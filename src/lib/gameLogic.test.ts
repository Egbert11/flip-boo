import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { ALL_WORDS, THEMES } from '../data/themes';
import { calculateStars, createDeck, pickRewardSticker } from './gameLogic';

describe('themes and audio assets', () => {
  it('defines 4 themes with 8 unique words each and matching audio files', () => {
    expect(THEMES).toHaveLength(4);
    const ids = new Set(ALL_WORDS.map((w) => w.id));
    expect(ids.size).toBe(32);

    for (const word of ALL_WORDS) {
      const relativeAudio = word.audioUrl.replace(/^\//, '');
      const fullPath = resolve(process.cwd(), 'public', relativeAudio);
      expect(existsSync(fullPath), `Missing audio file: ${fullPath}`).toBe(true);
    }
  });
});

describe('createDeck', () => {
  it('creates exact pair counts with unique uids for each difficulty', () => {
    const vehicles = THEMES[0];
    expect(createDeck(vehicles, 'easy')).toHaveLength(4);
    expect(createDeck(vehicles, 'medium')).toHaveLength(6);
    expect(createDeck(vehicles, 'hard')).toHaveLength(12);

    const deck = createDeck(vehicles, 'medium');
    const uids = new Set(deck.map((c) => c.uid));
    expect(uids.size).toBe(6);

    const counts = new Map<string, number>();
    for (const card of deck) {
      counts.set(card.wordId, (counts.get(card.wordId) ?? 0) + 1);
    }
    for (const count of counts.values()) {
      expect(count).toBe(2);
    }
  });
});

describe('pickRewardSticker', () => {
  it('prefers uncollected stickers in the current theme first', () => {
    const animals = THEMES.find((t) => t.id === 'animals')!;
    const almostAllAnimals = animals.words.slice(0, 7).map((w) => w.id);
    const reward = pickRewardSticker(animals, almostAllAnimals, () => 0);

    expect(reward.isNew).toBe(true);
    expect(reward.word.id).toBe(animals.words[7].id);
  });

  it('falls back to uncollected stickers from other themes when current theme is full', () => {
    const animals = THEMES.find((t) => t.id === 'animals')!;
    const collected = animals.words.map((w) => w.id);
    const reward = pickRewardSticker(animals, collected, () => 0);

    expect(reward.isNew).toBe(true);
    expect(collected).not.toContain(reward.word.id);
  });

  it('returns a bonus sticker with isNew=false when all stickers are collected', () => {
    const animals = THEMES.find((t) => t.id === 'animals')!;
    const allIds = ALL_WORDS.map((w) => w.id);
    const reward = pickRewardSticker(animals, allIds, () => 0);

    expect(reward.isNew).toBe(false);
    expect(animals.words.map((w) => w.id)).toContain(reward.word.id);
  });
});

describe('calculateStars', () => {
  it('awards 3 stars for efficient runs and at least 2 stars otherwise', () => {
    expect(calculateStars(3, 3)).toBe(3);
    expect(calculateStars(5, 3)).toBe(3);
    expect(calculateStars(12, 3)).toBe(2);
  });
});
