import { useEffect, useState } from 'react';
import { HomeScreen } from './components/HomeScreen';
import { MemoryGame } from './components/MemoryGame';
import { ParentSettingsModal } from './components/ParentSettingsModal';
import { StickerBook } from './components/StickerBook';
import type { ThemePack, WordId, WordItem } from './data/themes';
import { audioEngine } from './lib/audio';
import {
  loadProgress,
  resetProgressStorage,
  saveProgress,
  type AppSettings,
  type DifficultyLevel,
  type PlayerProgress,
} from './lib/storage';

type Screen =
  | { name: 'home' }
  | { name: 'game'; theme: ThemePack }
  | { name: 'stickers' };

export default function App() {
  const [progress, setProgress] = useState<PlayerProgress>(() => loadProgress());
  const [screen, setScreen] = useState<Screen>({ name: 'home' });
  const [showSettings, setShowSettings] = useState(false);
  const [activeStickerId, setActiveStickerId] = useState<WordId | null>(null);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const handleGreet = () => {
    void audioEngine.unlock().then(() => audioEngine.playPhrase('lets_play'));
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

  const handleStartTheme = (theme: ThemePack) => {
    void audioEngine.unlock();
    audioEngine.playFlipSfx(progress.settings.sfxEnabled);
    setScreen({ name: 'game', theme });
  };

  const handleOpenStickerBook = () => {
    void audioEngine.unlock();
    audioEngine.playFlipSfx(progress.settings.sfxEnabled);
    setScreen({ name: 'stickers' });
  };

  const handleRoundComplete = (rewardWord: WordItem, starsEarned: number) => {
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

  const handleTapSticker = (word: WordItem) => {
    void audioEngine.unlock();
    void audioEngine.playVoiceUrl(word.audioUrl, word.word);
    setActiveStickerId(word.id);
    window.setTimeout(() => {
      setActiveStickerId((current) => (current === word.id ? null : current));
    }, 550);
  };

  const handleUpdateSettings = (next: AppSettings) => {
    setProgress((prev) => ({ ...prev, settings: next }));
  };

  const handleResetProgress = () => {
    setProgress(resetProgressStorage());
  };

  return (
    <div className="h-full w-full overflow-hidden">
      {screen.name === 'home' && (
        <HomeScreen
          difficulty={progress.settings.defaultDifficulty}
          stars={progress.stars}
          collectedStickers={progress.collectedStickers}
          onSelectDifficulty={handleSelectDifficulty}
          onStartTheme={handleStartTheme}
          onOpenStickerBook={handleOpenStickerBook}
          onOpenSettings={() => setShowSettings(true)}
          onGreet={handleGreet}
        />
      )}

      {screen.name === 'game' && (
        <MemoryGame
          key={screen.theme.id}
          theme={screen.theme}
          difficulty={progress.settings.defaultDifficulty}
          settings={progress.settings}
          collectedStickers={progress.collectedStickers}
          onRoundComplete={handleRoundComplete}
          onOpenStickerBook={handleOpenStickerBook}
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
