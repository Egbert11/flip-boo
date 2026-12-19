import confetti from 'canvas-confetti';
import { BookOpen, Gift, Home, RotateCcw, Sparkles, Star, Volume2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { PreKWordItem } from '../data/prekThemes';
import { audioEngine } from '../lib/audio';
import { WordIllustration } from './WordIllustration';

interface RewardModalProps {
  rewardWord: PreKWordItem;
  isNewSticker: boolean;
  starsEarned: number;
  sfxEnabled: boolean;
  voiceFeedbackEnabled: boolean;
  onPlayAgain: () => void;
  onOpenStickerBook: () => void;
  onGoHome: () => void;
}

export function RewardModal({
  rewardWord,
  isNewSticker,
  starsEarned,
  sfxEnabled,
  voiceFeedbackEnabled,
  onPlayAgain,
  onOpenStickerBook,
  onGoHome,
}: RewardModalProps) {
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    audioEngine.playFanfareSfx(sfxEnabled);
    confetti({
      particleCount: 70,
      spread: 80,
      origin: { y: 0.55 },
    });
  }, [sfxEnabled]);

  const handleOpenGift = () => {
    void audioEngine.unlock(false);
    if (opened) {
      void audioEngine.playBilingualVoice(rewardWord.audioUrl, rewardWord.word, rewardWord.zh);
      return;
    }
    setOpened(true);
    audioEngine.playMatchSfx(sfxEnabled);
    confetti({
      particleCount: 90,
      spread: 100,
      origin: { y: 0.5 },
    });
    if (voiceFeedbackEnabled) {
      void audioEngine.playPhraseThenBilingual(
        'new_sticker',
        rewardWord.audioUrl,
        rewardWord.word,
        rewardWord.zh,
      );
    } else {
      void audioEngine.playBilingualVoice(rewardWord.audioUrl, rewardWord.word, rewardWord.zh);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4">
      <div className="w-full max-w-md rounded-[2.25rem] bg-white border-4 border-amber-300 shadow-2xl p-6 sm:p-8 text-center animate-pop-in">
        <div className="flex items-center justify-center gap-2 mb-3">
          {Array.from({ length: starsEarned }).map((_, idx) => (
            <Star
              key={idx}
              className="w-10 h-10 text-amber-400 fill-amber-400 drop-shadow-sm animate-bounce"
              style={{ animationDelay: `${idx * 120}ms` }}
            />
          ))}
        </div>

        {!opened ? (
          <>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-800 mb-2">太棒啦！</h2>
            <p className="text-sm sm:text-base font-bold text-slate-500 mb-6">
              点一下礼物盒，拆开你的小贴纸！
            </p>

            <button
              type="button"
              onClick={handleOpenGift}
              className="mx-auto w-44 h-44 rounded-3xl bg-gradient-to-br from-pink-400 to-rose-500 border-4 border-pink-200 shadow-xl flex flex-col items-center justify-center text-white animate-soft-wiggle active:scale-95 transition-transform cursor-pointer"
            >
              <Gift className="w-24 h-24 stroke-[2]" />
              <span className="mt-1 text-base font-black tracking-wide">点我拆开</span>
            </button>
          </>
        ) : (
          <>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-pink-100 text-pink-600 px-3.5 py-1 text-xs font-extrabold mb-3">
              <Sparkles className="w-4 h-4" />
              {isNewSticker ? '解锁新贴纸！' : '获得重复惊喜贴纸！'}
            </div>

            <button
              type="button"
              onClick={() => {
                void audioEngine.unlock(false);
                void audioEngine.playBilingualVoice(
                  rewardWord.audioUrl,
                  rewardWord.word,
                  rewardWord.zh,
                );
              }}
              className="mx-auto w-44 h-44 rounded-3xl bg-gradient-to-b from-amber-50 to-white border-4 border-amber-300 shadow-lg flex flex-col items-center justify-center p-3 animate-pop-in active:scale-95 transition-transform cursor-pointer"
            >
              <WordIllustration wordId={rewardWord.id} className="w-28 h-28" />
              <span className="mt-1 text-xl font-black text-slate-800 flex items-center gap-1.5">
                {rewardWord.word}
                <Volume2 className="w-4 h-4 text-amber-500" />
              </span>
            </button>

            <div className="mt-6 grid grid-cols-3 gap-2.5">
              <button
                type="button"
                onClick={onGoHome}
                className="flex flex-col items-center justify-center gap-1 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 py-3 font-extrabold text-xs sm:text-sm active:scale-95 transition-transform cursor-pointer"
              >
                <Home className="w-6 h-6" />
                <span>主页</span>
              </button>

              <button
                type="button"
                onClick={onOpenStickerBook}
                className="flex flex-col items-center justify-center gap-1 rounded-2xl bg-pink-100 hover:bg-pink-200 text-pink-700 py-3 font-extrabold text-xs sm:text-sm active:scale-95 transition-transform cursor-pointer"
              >
                <BookOpen className="w-6 h-6" />
                <span>贴纸册</span>
              </button>

              <button
                type="button"
                onClick={onPlayAgain}
                className="flex flex-col items-center justify-center gap-1 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white py-3 font-extrabold text-xs sm:text-sm shadow-md border-b-4 border-emerald-700 active:scale-95 transition-transform cursor-pointer"
              >
                <RotateCcw className="w-6 h-6" />
                <span>再玩一次</span>
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
