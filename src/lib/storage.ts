import type { PreKWordId } from '../data/prekThemes';
import type { K12StageId, K12WordItem, StageId } from './vocabLoader';

export type DifficultyLevel = 'easy' | 'medium' | 'hard';

export interface AppSettings {
  sfxEnabled: boolean;
  voiceFeedbackEnabled: boolean;
  previewAtStart: boolean;
  defaultDifficulty: DifficultyLevel;
  lockPreKMode: boolean;
}

export interface PlayerProgress {
  collectedStickers: PreKWordId[];
  stars: number;
  roundsPlayed: number;
  selectedStage: StageId;
  selectedGradeByStage: Record<K12StageId, string>;
  completedUnitIds: string[];
  reviewWords: K12WordItem[];
  settings: AppSettings;
}

const STORAGE_KEY = 'peekaboo_words_progress_v1';

export const DEFAULT_PROGRESS: PlayerProgress = {
  collectedStickers: [],
  stars: 0,
  roundsPlayed: 0,
  selectedStage: 'prek',
  selectedGradeByStage: {
    primary: 'grade-1',
    middle: 'grade-7',
    high: 'grade-10',
  },
  completedUnitIds: [],
  reviewWords: [],
  settings: {
    sfxEnabled: true,
    voiceFeedbackEnabled: true,
    previewAtStart: true,
    defaultDifficulty: 'medium',
    lockPreKMode: false,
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
      selectedStage: parsed.selectedStage ?? 'prek',
      selectedGradeByStage: {
        ...DEFAULT_PROGRESS.selectedGradeByStage,
        ...(parsed.selectedGradeByStage ?? {}),
      },
      completedUnitIds: Array.isArray(parsed.completedUnitIds)
        ? parsed.completedUnitIds
        : [],
      reviewWords: Array.isArray(parsed.reviewWords) ? parsed.reviewWords : [],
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
    // Ignore storage quota errors
  }
}

export function resetProgressStorage(): PlayerProgress {
  const fresh = structuredClone(DEFAULT_PROGRESS);
  saveProgress(fresh);
  return fresh;
}
