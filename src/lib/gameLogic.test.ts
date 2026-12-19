import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { ALL_PREK_WORDS, PREK_THEMES } from '../data/prekThemes';
import { deriveZhAudioUrl } from './audio';
import type { CatalogData, K12UnitData } from './vocabLoader';
import {
  calculateStars,
  createDeck,
  createK12MatchDeck,
  createListenQuizOptions,
  pickRewardSticker,
} from './gameLogic';

describe('Pre-K 100-word curriculum and audio assets', () => {
  it('defines 12 themes with 100 unique words and matching MP3 files', () => {
    expect(PREK_THEMES).toHaveLength(12);
    const ids = new Set(ALL_PREK_WORDS.map((w) => w.id));
    expect(ids.size).toBe(100);

    for (const word of ALL_PREK_WORDS) {
      const relativeAudio = word.audioUrl.replace(/^\//, '');
      const fullPath = resolve(process.cwd(), 'public', relativeAudio);
      expect(existsSync(fullPath), `Missing Pre-K audio: ${fullPath}`).toBe(true);

      const zhUrl = deriveZhAudioUrl(word.audioUrl)!;
      const fullZhPath = resolve(process.cwd(), 'public', zhUrl.replace(/^\//, ''));
      expect(existsSync(fullZhPath), `Missing Pre-K zh audio: ${fullZhPath}`).toBe(true);
    }
  });
});

describe('MOE K12 catalog, units, and audio assets', () => {
  it('covers primary, middle, and high stages (Grades 1-12) with valid JSON and MP3 files', () => {
    const catalogPath = resolve(process.cwd(), 'public/vocab/catalog.json');
    expect(existsSync(catalogPath)).toBe(true);

    const catalog = JSON.parse(readFileSync(catalogPath, 'utf-8')) as CatalogData;
    expect(catalog.stages.map((s) => s.id)).toEqual(['primary', 'middle', 'high']);

    const allGrades = catalog.stages.flatMap((s) => s.grades);
    expect(allGrades).toHaveLength(12);

    for (const grade of allGrades) {
      expect(grade.units.length).toBeGreaterThan(0);
      for (const unitMeta of grade.units) {
        const unitPath = resolve(process.cwd(), 'public', unitMeta.file.replace(/^\//, ''));
        expect(existsSync(unitPath), `Missing unit JSON: ${unitPath}`).toBe(true);

        const unitData = JSON.parse(readFileSync(unitPath, 'utf-8')) as K12UnitData;
        expect(unitData.words).toHaveLength(unitMeta.wordCount);

        for (const word of unitData.words) {
          const mp3Path = resolve(process.cwd(), 'public', word.audioUrl.replace(/^\//, ''));
          expect(existsSync(mp3Path), `Missing K12 audio: ${mp3Path}`).toBe(true);

          const zhUrl = deriveZhAudioUrl(word.audioUrl)!;
          const zhMp3Path = resolve(process.cwd(), 'public', zhUrl.replace(/^\//, ''));
          expect(existsSync(zhMp3Path), `Missing K12 zh audio: ${zhMp3Path}`).toBe(true);
        }
      }
    }
  });
});

describe('createDeck & K12 games', () => {
  it('creates exact Pre-K pair counts with unique uids', () => {
    const vehicles = PREK_THEMES[0];
    expect(createDeck(vehicles, 'easy')).toHaveLength(4);
    expect(createDeck(vehicles, 'medium')).toHaveLength(6);
    expect(createDeck(vehicles, 'hard')).toHaveLength(12);

    const deck = createDeck(vehicles, 'medium');
    expect(new Set(deck.map((c) => c.uid)).size).toBe(6);
  });

  it('creates balanced EN-ZH K12 match pairs', () => {
    const unitPath = resolve(process.cwd(), 'public/vocab/units/g7-u1.json');
    const unitData = JSON.parse(readFileSync(unitPath, 'utf-8')) as K12UnitData;

    const deck = createK12MatchDeck(unitData.words, 'medium');
    expect(deck).toHaveLength(12);
    expect(deck.filter((c) => c.side === 'en')).toHaveLength(6);
    expect(deck.filter((c) => c.side === 'zh')).toHaveLength(6);
  });

  it('builds unique quiz options containing the target word', () => {
    const unitPath = resolve(process.cwd(), 'public/vocab/units/g10-u1.json');
    const unitData = JSON.parse(readFileSync(unitPath, 'utf-8')) as K12UnitData;
    const target = unitData.words[0];

    const options = createListenQuizOptions(target, unitData.words, 4);
    expect(options).toHaveLength(4);
    expect(options.some((o) => o.id === target.id)).toBe(true);
    expect(new Set(options.map((o) => o.id)).size).toBe(4);
  });
});

describe('pickRewardSticker & calculateStars', () => {
  it('prefers uncollected stickers in the current theme first', () => {
    const animals = PREK_THEMES.find((t) => t.id === 'animals')!;
    const collected = animals.words.slice(0, 9).map((w) => w.id);
    const reward = pickRewardSticker(animals, collected, () => 0);

    expect(reward.isNew).toBe(true);
    expect(reward.word.id).toBe(animals.words[9].id);
  });

  it('falls back to other themes and returns isNew=false when all 100 are collected', () => {
    const animals = PREK_THEMES.find((t) => t.id === 'animals')!;
    const allIds = ALL_PREK_WORDS.map((w) => w.id);
    const reward = pickRewardSticker(animals, allIds, () => 0);
    expect(reward.isNew).toBe(false);
    expect(calculateStars(3, 3)).toBe(3);
    expect(calculateStars(12, 3)).toBe(2);
  });
});
