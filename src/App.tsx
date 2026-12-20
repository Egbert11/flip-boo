import { useEffect, useMemo, useState } from 'react';
import { HomeScreen } from './components/HomeScreen';
import { K12Flashcards } from './components/K12Flashcards';
import { K12ListenQuiz } from './components/K12ListenQuiz';
import { K12MatchGame } from './components/K12MatchGame';
import { MemoryGame } from './components/MemoryGame';
import { ParentSettingsModal } from './components/ParentSettingsModal';
import { ReviewBook } from './components/ReviewBook';
import { StickerBook } from './components/StickerBook';
import type { PreKThemePack, PreKWordId, PreKWordItem } from './data/prekThemes';
import { audioEngine } from './lib/audio';
import {
  loadProgress,
  resetProgressStorage,
  saveProgress,
  type AppSettings,
  type DifficultyLevel,
  type PlayerProgress,
} from './lib/storage';
import {
  fetchCatalog,
  fetchUnit,
  type CatalogData,
  type CatalogUnit,
  type K12StageId,
  type K12WordItem,
  type StageId,
} from './lib/vocabLoader';

type Screen =
  | { name: 'home' }
  | { name: 'prek-game'; theme: PreKThemePack }
  | { name: 'stickers' }
  | { name: 'review' }
  | {
      name: 'k12-study';
      mode: 'match' | 'flashcards' | 'quiz';
      unitId: string | null;
      title: string;
      words: K12WordItem[];
      returnTo: 'home' | 'review';
    };

export default function App() {
  const [progress, setProgress] = useState<PlayerProgress>(() => loadProgress());
  const [screen, setScreen] = useState<Screen>({ name: 'home' });
  const [catalog, setCatalog] = useState<CatalogData | null>(null);
  const [catalogError, setCatalogError] = useState<string | null>(null);
  const [loadingUnit, setLoadingUnit] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [activeStickerId, setActiveStickerId] = useState<PreKWordId | null>(null);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  useEffect(() => {
    fetchCatalog()
      .then((data) => setCatalog(data))
      .catch((err: unknown) => {
        setCatalogError(err instanceof Error ? err.message : '课程目录加载失败');
      });
  }, []);

  const reviewWordIds = useMemo(
    () => new Set(progress.reviewWords.map((w) => w.id)),
    [progress.reviewWords],
  );

  const handleGreet = () => {
    void audioEngine.unlock(false);
    void audioEngine.playPhrase('lets_play');
  };

  const handleSelectStage = (stage: StageId) => {
    void audioEngine.unlock();
    audioEngine.playFlipSfx(progress.settings.sfxEnabled);
    setProgress((prev) => ({ ...prev, selectedStage: stage }));
  };

  const handleSelectGrade = (stage: K12StageId, gradeId: string) => {
    void audioEngine.unlock();
    audioEngine.playFlipSfx(progress.settings.sfxEnabled);
    setProgress((prev) => ({
      ...prev,
      selectedGradeByStage: {
        ...prev.selectedGradeByStage,
        [stage]: gradeId,
      },
    }));
  };

  const handleSelectDifficulty = (level: DifficultyLevel) => {
    void audioEngine.unlock();
    audioEngine.playFlipSfx(progress.settings.sfxEnabled);
    setProgress((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        defaultDifficulty: level,
      },
    }));
  };

  const handleStartPreKTheme = (theme: PreKThemePack) => {
    void audioEngine.unlock();
    audioEngine.playFlipSfx(progress.settings.sfxEnabled);
    setScreen({ name: 'prek-game', theme });
  };

  const handleStartK12Unit = async (
    unit: CatalogUnit,
    mode: 'match' | 'flashcards' | 'quiz',
  ) => {
    void audioEngine.unlock();
    audioEngine.playFlipSfx(progress.settings.sfxEnabled);
    setLoadingUnit(true);
    try {
      const data = await fetchUnit(unit.file);
      setScreen({
        name: 'k12-study',
        mode,
        unitId: unit.id,
        title: data.title,
        words: data.words,
        returnTo: 'home',
      });
    } catch (err: unknown) {
      setCatalogError(err instanceof Error ? err.message : '单元词库加载失败');
    } finally {
      setLoadingUnit(false);
    }
  };

  const handlePreKRoundComplete = (rewardWord: PreKWordItem, starsEarned: number) => {
    setProgress((prev) => {
      const hasSticker = prev.collectedStickers.includes(rewardWord.id);
      return {
        ...prev,
        stars: prev.stars + starsEarned,
        roundsPlayed: prev.roundsPlayed + 1,
        collectedStickers: hasSticker
          ? prev.collectedStickers
          : [...prev.collectedStickers, rewardWord.id],
      };
    });
  };

  const handleK12Complete = (unitId: string | null, starsEarned: number) => {
    setProgress((prev) => {
      const completedUnitIds =
        unitId && !prev.completedUnitIds.includes(unitId)
          ? [...prev.completedUnitIds, unitId]
          : prev.completedUnitIds;
      return {
        ...prev,
        stars: prev.stars + starsEarned,
        roundsPlayed: prev.roundsPlayed + 1,
        completedUnitIds,
      };
    });
  };

  const addReviewWord = (word: K12WordItem) => {
    setProgress((prev) => {
      if (prev.reviewWords.some((w) => w.id === word.id)) return prev;
      return { ...prev, reviewWords: [word, ...prev.reviewWords] };
    });
  };

  const toggleReviewWord = (word: K12WordItem) => {
    setProgress((prev) => {
      const exists = prev.reviewWords.some((w) => w.id === word.id);
      return {
        ...prev,
        reviewWords: exists
          ? prev.reviewWords.filter((w) => w.id !== word.id)
          : [word, ...prev.reviewWords],
      };
    });
  };

  const removeReviewWord = (wordId: string) => {
    setProgress((prev) => ({
      ...prev,
      reviewWords: prev.reviewWords.filter((w) => w.id !== wordId),
    }));
  };

  const handleTapSticker = (word: PreKWordItem) => {
    void audioEngine.unlock(false);
    void audioEngine.playBilingualVoice(word.audioUrl, word.word, word.zh);
    setActiveStickerId(word.id);
    window.setTimeout(() => {
      setActiveStickerId((current) => (current === word.id ? null : current));
    }, 550);
  };

  const handleUpdateSettings = (next: AppSettings) => {
    setProgress((prev) => ({
      ...prev,
      selectedStage: next.lockPreKMode ? 'prek' : prev.selectedStage,
      settings: next,
    }));
  };

  const handleResetProgress = () => {
    setProgress(resetProgressStorage());
  };

  return (
    <div
      className={
        screen.name === 'home' ? 'min-h-dvh w-full' : 'h-dvh w-full overflow-hidden'
      }
    >
      {screen.name === 'home' && (
        <HomeScreen
          selectedStage={progress.selectedStage}
          selectedGradeByStage={progress.selectedGradeByStage}
          catalog={catalog}
          catalogError={catalogError}
          difficulty={progress.settings.defaultDifficulty}
          stars={progress.stars}
          collectedStickers={progress.collectedStickers}
          completedUnitIds={progress.completedUnitIds}
          reviewWordCount={progress.reviewWords.length}
          lockPreKMode={progress.settings.lockPreKMode}
          onSelectStage={handleSelectStage}
          onSelectGrade={handleSelectGrade}
          onSelectDifficulty={handleSelectDifficulty}
          onStartPreKTheme={handleStartPreKTheme}
          onStartK12Unit={handleStartK12Unit}
          onOpenStickerBook={() => {
            void audioEngine.unlock();
            setScreen({ name: 'stickers' });
          }}
          onOpenReviewBook={() => {
            void audioEngine.unlock();
            setScreen({ name: 'review' });
          }}
          onOpenSettings={() => setShowSettings(true)}
          onGreet={handleGreet}
        />
      )}

      {screen.name === 'prek-game' && (
        <MemoryGame
          key={screen.theme.id}
          theme={screen.theme}
          difficulty={progress.settings.defaultDifficulty}
          settings={progress.settings}
          collectedStickers={progress.collectedStickers}
          onRoundComplete={handlePreKRoundComplete}
          onOpenStickerBook={() => setScreen({ name: 'stickers' })}
          onBack={() => setScreen({ name: 'home' })}
        />
      )}

      {screen.name === 'stickers' && (
        <StickerBook
          collectedStickers={progress.collectedStickers}
          activeBounceId={activeStickerId}
          onTapSticker={handleTapSticker}
          onBack={() => setScreen({ name: 'home' })}
        />
      )}

      {screen.name === 'review' && (
        <ReviewBook
          words={progress.reviewWords}
          onRemoveWord={removeReviewWord}
          onStartFlashcards={() =>
            setScreen({
              name: 'k12-study',
              mode: 'flashcards',
              unitId: null,
              title: '生词本复习',
              words: progress.reviewWords,
              returnTo: 'review',
            })
          }
          onStartMatch={() =>
            setScreen({
              name: 'k12-study',
              mode: 'match',
              unitId: null,
              title: '生词本翻牌',
              words: progress.reviewWords,
              returnTo: 'review',
            })
          }
          onStartListenQuiz={() =>
            setScreen({
              name: 'k12-study',
              mode: 'quiz',
              unitId: null,
              title: '生词本听音',
              words: progress.reviewWords,
              returnTo: 'review',
            })
          }
          onBack={() => setScreen({ name: 'home' })}
        />
      )}

      {screen.name === 'k12-study' && screen.mode === 'match' && (
        <K12MatchGame
          title={screen.title}
          words={screen.words}
          difficulty={progress.settings.defaultDifficulty}
          settings={progress.settings}
          onComplete={(earned) => handleK12Complete(screen.unitId, earned)}
          onBack={() =>
            setScreen(screen.returnTo === 'review' ? { name: 'review' } : { name: 'home' })
          }
        />
      )}

      {screen.name === 'k12-study' && screen.mode === 'flashcards' && (
        <K12Flashcards
          title={screen.title}
          words={screen.words}
          savedWordIds={reviewWordIds}
          onToggleReviewWord={toggleReviewWord}
          onBack={() =>
            setScreen(screen.returnTo === 'review' ? { name: 'review' } : { name: 'home' })
          }
        />
      )}

      {screen.name === 'k12-study' && screen.mode === 'quiz' && (
        <K12ListenQuiz
          title={screen.title}
          words={screen.words}
          settings={progress.settings}
          onMistake={addReviewWord}
          onComplete={(earned) => handleK12Complete(screen.unitId, earned)}
          onBack={() =>
            setScreen(screen.returnTo === 'review' ? { name: 'review' } : { name: 'home' })
          }
        />
      )}

      {loadingUnit && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/30 backdrop-blur-xs">
          <div className="rounded-3xl bg-white px-6 py-4 font-extrabold text-slate-700 shadow-lg">
            正在打开单元词库...
          </div>
        </div>
      )}

      {showSettings && (
        <ParentSettingsModal
          settings={progress.settings}
          onUpdateSettings={handleUpdateSettings}
          onResetProgress={handleResetProgress}
          onClose={() => setShowSettings(false)}
        />
      )}
    </div>
  );
}
