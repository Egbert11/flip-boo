import confetti from 'canvas-confetti';
import { ArrowLeft, Check, Eye, Home, RotateCcw, Star, Volume2 } from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { audioEngine, type PhraseKey } from '../lib/audio';
import {
  calculateStars,
  createK12MatchDeck,
  K12_PAIR_COUNTS,
  type K12MatchCard,
} from '../lib/gameLogic';
import type { AppSettings, DifficultyLevel } from '../lib/storage';
import type { K12WordItem } from '../lib/vocabLoader';

interface K12MatchGameProps {
  title: string;
  words: K12WordItem[];
  difficulty: DifficultyLevel;
  settings: AppSettings;
  onComplete: (starsEarned: number) => void;
  onBack: () => void;
}

const PRAISE_PHRASES: PhraseKey[] = ['great', 'awesome', 'yay'];

export function K12MatchGame({
  title,
  words,
  difficulty,
  settings,
  onComplete,
  onBack,
}: K12MatchGameProps) {
  const actualPairCount = Math.min(K12_PAIR_COUNTS[difficulty], words.length);
  const [cards, setCards] = useState<K12MatchCard[]>(() =>
    createK12MatchDeck(words, difficulty),
  );
  const [flippedUids, setFlippedUids] = useState<string[]>([]);
  const [isChecking, setIsChecking] = useState(false);
  const [isPreviewing, setIsPreviewing] = useState(settings.previewAtStart);
  const [moves, setMoves] = useState(0);
  const [finishedStars, setFinishedStars] = useState<number | null>(null);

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

  useEffect(() => {
    audioEngine.preloadBilingualUrls(words.map((w) => w.audioUrl));
    if (settings.previewAtStart) {
      schedule(() => setIsPreviewing(false), 1800);
    }
    return () => clearTimers();
  }, [words, settings.previewAtStart, schedule, clearTimers]);

  const startNewRound = useCallback(() => {
    clearTimers();
    setCards(createK12MatchDeck(words, difficulty));
    setFlippedUids([]);
    setIsChecking(false);
    setMoves(0);
    setFinishedStars(null);
    if (settings.previewAtStart) {
      setIsPreviewing(true);
      schedule(() => setIsPreviewing(false), 1800);
    } else {
      setIsPreviewing(false);
    }
  }, [words, difficulty, settings.previewAtStart, clearTimers, schedule]);

  const matchedPairCount = useMemo(
    () => cards.filter((c) => c.isMatched).length / 2,
    [cards],
  );

  const handlePeekHint = () => {
    if (isPreviewing || isChecking || finishedStars !== null) return;
    audioEngine.playFlipSfx(settings.sfxEnabled);
    setIsPreviewing(true);
    schedule(() => setIsPreviewing(false), 1200);
  };

  const handleCardTap = (card: K12MatchCard) => {
    void audioEngine.unlock(card.side === 'zh' && !card.isMatched);

    if (card.isMatched) {
      void audioEngine.playBilingualVoice(card.audioUrl, card.word, card.zh);
      return;
    }

    if (isPreviewing || isChecking || finishedStars !== null) return;

    if (flippedUids.includes(card.uid)) {
      if (card.side === 'en') {
        void audioEngine.playVoiceUrl(card.audioUrl, card.word);
      }
      return;
    }

    audioEngine.playFlipSfx(settings.sfxEnabled);
    if (card.side === 'en') {
      void audioEngine.playVoiceUrl(card.audioUrl, card.word);
    }

    const nextFlipped = [...flippedUids, card.uid];
    setFlippedUids(nextFlipped);

    if (nextFlipped.length < 2) return;

    const nextMoves = moves + 1;
    setMoves(nextMoves);
    setIsChecking(true);

    const [firstUid, secondUid] = nextFlipped;
    const firstCard = cards.find((c) => c.uid === firstUid);
    const secondCard = cards.find((c) => c.uid === secondUid);

    if (
      firstCard &&
      secondCard &&
      firstCard.wordId === secondCard.wordId &&
      firstCard.side !== secondCard.side
    ) {
      schedule(() => {
        audioEngine.playMatchSfx(settings.sfxEnabled);
        void audioEngine.playBilingualVoice(firstCard.audioUrl, firstCard.word, firstCard.zh);
        if (settings.voiceFeedbackEnabled && matchedPairCount + 1 < actualPairCount) {
          const phrase = PRAISE_PHRASES[Math.floor(Math.random() * PRAISE_PHRASES.length)];
          schedule(() => void audioEngine.playPhrase(phrase), 1700);
        }

        const updated = cards.map((c) =>
          c.wordId === firstCard.wordId ? { ...c, isMatched: true } : c,
        );
        setCards(updated);
        setFlippedUids([]);
        setIsChecking(false);

        if (updated.every((c) => c.isMatched)) {
          const starsEarned = calculateStars(nextMoves, actualPairCount);
          onComplete(starsEarned);
          schedule(() => {
            audioEngine.playFanfareSfx(settings.sfxEnabled);
            confetti({ particleCount: 80, spread: 85, origin: { y: 0.55 } });
            setFinishedStars(starsEarned);
          }, 420);
        }
      }, 360);
    } else {
      schedule(() => audioEngine.playSoftBoopSfx(settings.sfxEnabled), 380);
      schedule(() => {
        setFlippedUids([]);
        setIsChecking(false);
      }, 950);
    }
  };

  const gridClass =
    actualPairCount <= 4
      ? 'grid-cols-2 sm:grid-cols-4 grid-rows-4 sm:grid-rows-2 max-w-4xl'
      : actualPairCount <= 6
        ? 'grid-cols-3 sm:grid-cols-4 grid-rows-4 sm:grid-rows-3 max-w-4xl'
        : 'grid-cols-4 grid-rows-4 max-w-4xl';

  return (
    <div className="safe-pad h-full w-full flex flex-col max-w-5xl mx-auto">
      <header className="flex items-center justify-between gap-2 py-2 shrink-0">
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-1.5 rounded-full bg-white px-4 py-2.5 shadow-sm border-2 border-slate-200 text-slate-700 font-extrabold active:scale-95 transition-transform cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="hidden sm:inline">返回</span>
        </button>

        <div className="flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 border-2 border-indigo-200 shadow-sm">
          <span className="text-xs sm:text-sm font-black text-indigo-600">
            英汉配对 {matchedPairCount}/{actualPairCount}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handlePeekHint}
            disabled={isPreviewing || isChecking}
            className="flex items-center gap-1.5 rounded-full bg-amber-400 hover:bg-amber-500 disabled:opacity-50 text-white px-3.5 py-2.5 shadow-sm font-extrabold text-sm active:scale-95 transition-all cursor-pointer"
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

      <div className="h-7 flex items-center justify-center shrink-0">
        {isPreviewing ? (
          <span className="rounded-full bg-indigo-500 text-white px-4 py-0.5 text-xs sm:text-sm font-extrabold animate-pulse">
            快速记住英文和中文位置！
          </span>
        ) : (
          <span className="text-xs sm:text-sm font-bold text-slate-500 truncate">{title}</span>
        )}
      </div>

      <main className="flex-1 min-h-0 flex items-center justify-center py-2">
        <div className={`w-full h-full mx-auto grid gap-2.5 sm:gap-3.5 ${gridClass}`}>
          {cards.map((card) => {
            const isFaceUp = isPreviewing || card.isMatched || flippedUids.includes(card.uid);
            const isEn = card.side === 'en';
            return (
              <button
                key={card.uid}
                type="button"
                onClick={() => handleCardTap(card)}
                className="card-perspective w-full h-full min-h-0 focus:outline-none active:scale-[0.97] transition-transform cursor-pointer"
              >
                <div className={`card-inner ${isFaceUp ? 'is-flipped' : ''}`}>
                  {/* Card Back */}
                  <div
                    className={`card-face card-face-back rounded-2xl sm:rounded-3xl border-4 border-white shadow-md flex flex-col items-center justify-center ${
                      isEn
                        ? 'bg-gradient-to-br from-indigo-100 to-sky-100 text-indigo-600'
                        : 'bg-gradient-to-br from-amber-100 to-orange-100 text-amber-600'
                    }`}
                  >
                    <span className="text-xl sm:text-2xl font-black">
                      {isEn ? 'EN' : '中'}
                    </span>
                  </div>

                  {/* Card Front */}
                  <div
                    className={`card-face card-face-front rounded-2xl sm:rounded-3xl bg-white border-4 shadow-md flex flex-col items-center justify-center p-2 text-center ${
                      card.isMatched
                        ? 'border-emerald-400 bg-emerald-50/40'
                        : isEn
                          ? 'border-indigo-200'
                          : 'border-amber-200'
                    }`}
                  >
                    {card.isMatched && (
                      <span className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </span>
                    )}

                    {isEn ? (
                      <>
                        <span className="text-sm sm:text-lg md:text-xl font-black text-slate-800 break-words leading-tight flex items-center gap-1">
                          {card.word}
                          <Volume2 className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                        </span>
                        <span className="mt-1 text-[11px] sm:text-xs font-semibold text-slate-400">
                          {card.phonetic}
                        </span>
                      </>
                    ) : (
                      <>
                        <span className="rounded-full bg-amber-100 text-amber-700 px-2 py-0.5 text-[10px] sm:text-xs font-bold mb-1">
                          {card.pos}
                        </span>
                        <span className="text-xs sm:text-base md:text-lg font-extrabold text-slate-700 leading-snug">
                          {card.zh}
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </main>

      {finishedStars !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4">
          <div className="w-full max-w-sm rounded-[2rem] bg-white border-4 border-indigo-200 shadow-2xl p-6 text-center animate-pop-in">
            <div className="flex items-center justify-center gap-2 mb-3">
              {Array.from({ length: finishedStars }).map((_, idx) => (
                <Star
                  key={idx}
                  className="w-10 h-10 text-amber-400 fill-amber-400 animate-bounce"
                  style={{ animationDelay: `${idx * 100}ms` }}
                />
              ))}
            </div>
            <h2 className="text-2xl font-black text-slate-800 mb-1">配对通关！</h2>
            <p className="text-sm font-bold text-slate-500 mb-6">
              共翻牌 {moves} 次，获得 {finishedStars} 颗星
            </p>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={onBack}
                className="flex items-center justify-center gap-1.5 rounded-2xl bg-slate-100 text-slate-700 py-3 font-extrabold cursor-pointer"
              >
                <Home className="w-5 h-5" />
                <span>返回列表</span>
              </button>
              <button
                type="button"
                onClick={startNewRound}
                className="flex items-center justify-center gap-1.5 rounded-2xl bg-indigo-500 text-white py-3 font-extrabold shadow-md border-b-4 border-indigo-700 cursor-pointer"
              >
                <RotateCcw className="w-5 h-5" />
                <span>再玩一轮</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
