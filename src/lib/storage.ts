import type { WordId } from '../data/themes';

export type DifficultyLevel = 'easy' | 'medium' | 'hard';

export interface AppSettings {
  sfxEnabled: boolean;
  voiceFeedbackEnabled: boolean;
  previewAtStart: boolean;
  defaultDifficulty: DifficultyLevel;
}

export interface PlayerProgress {
  collectedStickers: WordId[];
  stars: number;
  roundsPlayed: number;
  settings: AppSettings;
}

const STORAGE_KEY = 'peekaboo_words_progress_v1';

export const DEFAULT_PROGRESS: PlayerProgress = {
  collectedStickers: [],
  stars: 0,
  roundsPlayed: 0,
  settings: {
    sfxEnabled: true,
    voiceFeedbackEnabled: true,
    previewAtStart: true,
    defaultDifficulty: 'medium',
  },
};

export function loadProgress(): PlayerProgress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_PROGRESS);
    const parsed = JSON.parse(raw) as Partial<PlayerProgress>;
    return {
      collectedStickers: Array.isArray(parsed.collectedStickers)
        ? parsed.collectedStickers
        : [],
      stars: typeof parsed.stars === 'number' ? parsed.stars : 0,
      roundsPlayed: typeof parsed.roundsPlayed === 'number' ? parsed.roundsPlayed : 0,
      settings: {
        ...DEFAULT_PROGRESS.settings,
        ...(parsed.settings ?? {}),
      },
    };
  } catch {
    return structuredClone(DEFAULT_PROGRESS);
  }
}

export function saveProgress(progress: PlayerProgress): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors in private browsing mode
  }
}

export function resetProgressStorage(): PlayerProgress {
  const fresh = structuredClone(DEFAULT_PROGRESS);
  saveProgress(fresh);
  return fresh;
}
