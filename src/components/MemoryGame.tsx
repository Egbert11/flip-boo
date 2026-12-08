import { ArrowLeft, Check, Eye, RotateCcw, Star } from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { ThemePack, WordId, WordItem } from '../data/themes';
import { audioEngine, type PhraseKey } from '../lib/audio';
import {
  calculateStars,
  createDeck,
  DIFFICULTY_PAIR_COUNTS,
  pickRewardSticker,
  type MemoryCard,
} from '../lib/gameLogic';
import type { AppSettings, DifficultyLevel } from '../lib/storage';
import { RewardModal } from './RewardModal';
import { WordIllustration } from './WordIllustration';

interface MemoryGameProps {
  theme: ThemePack;
  difficulty: DifficultyLevel;
  settings: AppSettings;
  collectedStickers: WordId[];
  onRoundComplete: (rewardWord: WordItem, starsEarned: number) => void;
  onOpenStickerBook: () => void;
  onBack: () => void;
}

const PRAISE_PHRASES: PhraseKey[] = ['great', 'awesome', 'yay'];

export function MemoryGame({
  theme,
  difficulty,
  settings,
  collectedStickers,
  onRoundComplete,
  onOpenStickerBook,
  onBack,
}: MemoryGameProps) {
  const pairCount = DIFFICULTY_PAIR_COUNTS[difficulty];

  const [cards, setCards] = useState<MemoryCard[]>(() => createDeck(theme, difficulty));
  const [flippedUids, setFlippedUids] = useState<string[]>([]);
  const [isChecking, setIsChecking] = useState(false);
  const [isPreviewing, setIsPreviewing] = useState(settings.previewAtStart);
  const [moves, setMoves] = useState(0);
  const [rewardState, setRewardState] = useState<{
    word: WordItem;
    isNew: boolean;
    starsEarned: number;
  } | null>(null);

  const timersRef = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  }, []);

  const schedule = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timersRef.current.push(id);
    return id;
  }, []);

  // Preload this theme's audio & run opening preview if enabled
  useEffect(() => {
    audioEngine.preloadUrls(theme.words.map((w) => w.audioUrl));
    if (settings.previewAtStart) {
      schedule(() => {
        setIsPreviewing(false);
      }, 1500);
    }
    return () => clearTimers();
  }, [theme, settings.previewAtStart, schedule, clearTimers]);

  const startNewRound = useCallback(() => {
    clearTimers();
    setCards(createDeck(theme, difficulty));
    setFlippedUids([]);
    setIsChecking(false);
    setMoves(0);
    setRewardState(null);
    if (settings.previewAtStart) {
      setIsPreviewing(true);
      schedule(() => {
        setIsPreviewing(false);
      }, 1500);
    } else {
      setIsPreviewing(false);
    }
  }, [theme, difficulty, settings.previewAtStart, clearTimers, schedule]);

  const matchedPairCount = useMemo(
    () => cards.filter((c) => c.isMatched).length / 2,
    [cards],
  );

  const handlePeekHint = () => {
    if (isPreviewing || isChecking || rewardState) return;
    audioEngine.playFlipSfx(settings.sfxEnabled);
    setIsPreviewing(true);
    schedule(() => {
      setIsPreviewing(false);
    }, 1100);
  };

  const handleCardTap = (card: MemoryCard) => {
    void audioEngine.unlock();

    // Tapping an already matched card replays its English pronunciation
    if (card.isMatched) {
      void audioEngine.playVoiceUrl(card.audioUrl, card.word);
      return;
    }

    if (isPreviewing || isChecking || rewardState) return;

    // Tapping the currently single-flipped card replays its word
    if (flippedUids.includes(card.uid)) {
      void audioEngine.playVoiceUrl(card.audioUrl, card.word);
      return;
    }

    audioEngine.playFlipSfx(settings.sfxEnabled);
    void audioEngine.playVoiceUrl(card.audioUrl, card.word);

    const nextFlipped = [...flippedUids, card.uid];
    setFlippedUids(nextFlipped);

    if (nextFlipped.length < 2) {
      return;
    }

    const nextMoves = moves + 1;
    setMoves(nextMoves);
    setIsChecking(true);

    const [firstUid, secondUid] = nextFlipped;
    const firstCard = cards.find((c) => c.uid === firstUid);
    const secondCard = cards.find((c) => c.uid === secondUid);

    if (firstCard && secondCard && firstCard.wordId === secondCard.wordId) {
      // Match!
      schedule(() => {
        audioEngine.playMatchSfx(settings.sfxEnabled);
        if (settings.voiceFeedbackEnabled && matchedPairCount + 1 < pairCount) {
          const phrase = PRAISE_PHRASES[Math.floor(Math.random() * PRAISE_PHRASES.length)];
          schedule(() => {
            void audioEngine.playPhrase(phrase);
          }, 260);
        }

        const updatedCards = cards.map((c) =>
          c.wordId === firstCard.wordId ? { ...c, isMatched: true } : c,
        );
        setCards(updatedCards);
        setFlippedUids([]);
        setIsChecking(false);

        const allDone = updatedCards.every((c) => c.isMatched);
        if (allDone) {
          const starsEarned = calculateStars(nextMoves, pairCount);
          const picked = pickRewardSticker(theme, collectedStickers);
          onRoundComplete(picked.word, starsEarned);
          schedule(() => {
            setRewardState({
              word: picked.word,
              isNew: picked.isNew,
              starsEarned,
            });
          }, 420);
        }
      }, 420);
    } else {
      // Not a match — gentle boop and flip back smoothly
      schedule(() => {
        audioEngine.playSoftBoopSfx(settings.sfxEnabled);
      }, 380);
      schedule(() => {
        setFlippedUids([]);
        setIsChecking(false);
      }, 980);
    }
  };

  const gridClass =
    difficulty === 'easy'
      ? 'grid-cols-2 grid-rows-2 max-w-xl'
      : difficulty === 'medium'
        ? 'grid-cols-2 sm:grid-cols-3 grid-rows-3 sm:grid-rows-2 max-w-3xl'
        : 'grid-cols-3 sm:grid-cols-4 grid-rows-4 sm:grid-rows-3 max-w-4xl';

  return (
    <div className="safe-pad h-full w-full flex flex-col max-w-5xl mx-auto">
      {/* Top Bar */}
      <header className="flex items-center justify-between gap-2 py-2 shrink-0">
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-1.5 rounded-full bg-white px-4 py-2.5 shadow-sm border-2 border-slate-200 text-slate-700 font-extrabold active:scale-95 transition-transform cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="hidden sm:inline">返回</span>
        </button>

        {/* Progress Stars (one per pair) */}
        <div className="flex items-center gap-1.5 sm:gap-2 rounded-full bg-white/90 px-4 py-2 border-2 border-amber-200 shadow-sm">
          {Array.from({ length: pairCount }).map((_, idx) => {
            const lit = idx < matchedPairCount;
            return (
              <Star
                key={idx}
                className={`w-6 h-6 sm:w-7 sm:h-7 transition-all duration-300 ${
                  lit
                    ? 'text-amber-400 fill-amber-400 scale-110'
                    : 'text-slate-200 fill-slate-100'
                }`}
              />
            );
          })}
        </div>

        {/* Helper Actions: Peek + Restart */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handlePeekHint}
            disabled={isPreviewing || isChecking}
            aria-label="偷看提示"
            className="flex items-center gap-1.5 rounded-full bg-amber-400 hover:bg-amber-500 disabled:opacity-50 text-white px-3.5 py-2.5 shadow-sm border-b-3 border-amber-600 font-extrabold text-sm active:scale-95 transition-all cursor-pointer"
          >
            <Eye className="w-5 h-5" />
            <span className="hidden sm:inline">偷看</span>
          </button>

          <button
            type="button"
            onClick={startNewRound}
            aria-label="重来一局"
            className="w-11 h-11 rounded-full bg-white border-2 border-slate-200 text-slate-600 flex items-center justify-center shadow-sm active:scale-95 transition-transform cursor-pointer"
          >
            <RotateCcw className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Preview banner */}
      <div className="h-7 flex items-center justify-center shrink-0">
        {isPreviewing ? (
          <span className="rounded-full bg-indigo-500 text-white px-4 py-0.5 text-xs sm:text-sm font-extrabold animate-pulse">
            记住它们在哪里哦！
          </span>
        ) : (
          <span className="text-xs sm:text-sm font-bold text-slate-400">
            {theme.titleEn} · {theme.titleZh}
          </span>
        )}
      </div>

      {/* Card Grid */}
      <main className="flex-1 min-h-0 flex items-center justify-center py-2">
        <div className={`w-full h-full mx-auto grid gap-3 sm:gap-4 ${gridClass}`}>
          {cards.map((card) => {
            const isFaceUp = isPreviewing || card.isMatched || flippedUids.includes(card.uid);
            return (
              <button
                key={card.uid}
                type="button"
                onClick={() => handleCardTap(card)}
                className="card-perspective w-full h-full min-h-0 focus:outline-none active:scale-[0.97] transition-transform cursor-pointer"
                aria-label={isFaceUp ? card.word : '翻开卡片'}
              >
                <div className={`card-inner ${isFaceUp ? 'is-flipped' : ''}`}>
                  {/* Card Back */}
                  <div
                    className={`card-face card-face-back rounded-3xl bg-gradient-to-br ${theme.cardBg} border-4 border-white shadow-md flex items-center justify-center`}
                  >
                    <div
                      className="w-14 h-14 sm:w-20 sm:h-20 rounded-full flex items-center justify-center bg-white/75 shadow-inner"
                      style={{ color: theme.accent }}
                    >
                      <Star className="w-8 h-8 sm:w-11 sm:h-11 fill-current opacity-85" />
                    </div>
                  </div>

                  {/* Card Front */}
                  <div
                    className={`card-face card-face-front rounded-3xl bg-white border-4 shadow-md flex flex-col items-center justify-center p-2 transition-colors ${
                      card.isMatched ? 'border-emerald-400 bg-emerald-50/40' : 'border-amber-200'
                    }`}
                  >
                    {card.isMatched && (
                      <span className="absolute top-2 right-2 w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-sm">
                        <Check className="w-4 h-4 stroke-[3]" />
                      </span>
                    )}

                    <div className="flex-1 flex items-center justify-center min-h-0 w-full">
                      <WordIllustration
                        wordId={card.wordId}
                        className="w-[70%] h-[70%] max-w-28 max-h-28"
                      />
                    </div>

                    <span className="shrink-0 text-sm sm:text-lg md:text-xl font-black text-slate-800 tracking-tight leading-none pb-1">
                      {card.word}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </main>

      {rewardState && (
        <RewardModal
          rewardWord={rewardState.word}
          isNewSticker={rewardState.isNew}
          starsEarned={rewardState.starsEarned}
          sfxEnabled={settings.sfxEnabled}
          voiceFeedbackEnabled={settings.voiceFeedbackEnabled}
          onPlayAgain={startNewRound}
          onOpenStickerBook={onOpenStickerBook}
          onGoHome={onBack}
        />
      )}
    </div>
  );
}
