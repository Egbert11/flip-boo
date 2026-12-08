import confetti from 'canvas-confetti';
import { ArrowLeft, CheckCircle2, Home, RotateCcw, Star, Volume2 } from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { audioEngine } from '../lib/audio';
import { createListenQuizOptions, shuffleArray } from '../lib/gameLogic';
import type { AppSettings } from '../lib/storage';
import type { K12WordItem } from '../lib/vocabLoader';

interface K12ListenQuizProps {
  title: string;
  words: K12WordItem[];
  settings: AppSettings;
  onMistake: (word: K12WordItem) => void;
  onComplete: (starsEarned: number) => void;
  onBack: () => void;
}

export function K12ListenQuiz({
  title,
  words,
  settings,
  onMistake,
  onComplete,
  onBack,
}: K12ListenQuizProps) {
  const [queue, setQueue] = useState<K12WordItem[]>(() => shuffleArray(words));
  const [idx, setIdx] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);

  const timerRef = useRef<number | null>(null);
  const current = queue[idx];

  const options = useMemo(
    () => (current ? createListenQuizOptions(current, words, 4) : []),
    [current, words],
  );

  useEffect(() => {
    audioEngine.preloadUrls(words.map((w) => w.audioUrl));
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, [words]);

  useEffect(() => {
    if (current && !finished) {
      void audioEngine.playVoiceUrl(current.audioUrl, current.word);
    }
  }, [current, finished]);

  const restart = useCallback(() => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    setQueue(shuffleArray(words));
    setIdx(0);
    setSelectedId(null);
    setCorrectCount(0);
    setFinished(false);
  }, [words]);

  const handleChoose = (choice: K12WordItem) => {
    if (!current || selectedId !== null || finished) return;
    void audioEngine.unlock();
    setSelectedId(choice.id);

    const isCorrect = choice.id === current.id;
    const nextCorrect = isCorrect ? correctCount + 1 : correctCount;

    if (isCorrect) {
      setCorrectCount(nextCorrect);
      audioEngine.playMatchSfx(settings.sfxEnabled);
    } else {
      audioEngine.playSoftBoopSfx(settings.sfxEnabled);
      onMistake(current);
    }

    timerRef.current = window.setTimeout(() => {
      if (idx + 1 >= queue.length) {
        const stars = nextCorrect >= Math.ceil(queue.length * 0.75) ? 3 : 2;
        onComplete(stars);
        audioEngine.playFanfareSfx(settings.sfxEnabled);
        confetti({ particleCount: 70, spread: 80, origin: { y: 0.55 } });
        setFinished(true);
      } else {
        setIdx((v) => v + 1);
        setSelectedId(null);
      }
    }, 900);
  };

  if (!current) return null;

  const starsEarned = correctCount >= Math.ceil(queue.length * 0.75) ? 3 : 2;

  return (
    <div className="safe-pad h-full w-full flex flex-col max-w-3xl mx-auto">
      <header className="flex items-center justify-between gap-2 py-2 shrink-0">
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-1.5 rounded-full bg-white px-4 py-2.5 shadow-sm border-2 border-slate-200 text-slate-700 font-extrabold active:scale-95 cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>返回</span>
        </button>

        <div className="text-center">
          <div className="text-sm sm:text-base font-black text-slate-800 truncate">{title}</div>
          <div className="text-xs font-bold text-emerald-600">
            听音选义 {Math.min(idx + 1, queue.length)} / {queue.length}
          </div>
        </div>

        <button
          type="button"
          onClick={restart}
          aria-label="重新开始"
          className="w-11 h-11 rounded-full bg-white border-2 border-slate-200 text-slate-600 flex items-center justify-center shadow-sm cursor-pointer"
        >
          <RotateCcw className="w-5 h-5" />
        </button>
      </header>

      <main className="flex-1 min-h-0 flex flex-col items-center justify-center gap-6 py-4">
        <button
          type="button"
          onClick={() => void audioEngine.unlock().then(() => audioEngine.playVoiceUrl(current.audioUrl, current.word))}
          className="w-40 h-40 rounded-[2rem] bg-gradient-to-br from-emerald-400 to-teal-500 text-white shadow-xl border-4 border-emerald-200 flex flex-col items-center justify-center active:scale-95 transition-transform cursor-pointer"
        >
          <Volume2 className="w-16 h-16" />
          <span className="mt-2 text-base font-black">点击重听</span>
        </button>

        <div className="text-sm font-bold text-slate-400">
          {selectedId ? `${current.word} ${current.phonetic}` : '听一听，选出正确的中文意思'}
        </div>

        <div className="w-full max-w-xl grid grid-cols-1 sm:grid-cols-2 gap-3">
          {options.map((opt) => {
            const isPicked = selectedId === opt.id;
            const isRight = opt.id === current.id;
            let style = 'bg-white border-slate-200 text-slate-700 hover:border-indigo-300';
            if (selectedId !== null) {
              if (isRight) {
                style = 'bg-emerald-50 border-emerald-400 text-emerald-800';
              } else if (isPicked) {
                style = 'bg-rose-50 border-rose-400 text-rose-700';
              } else {
                style = 'bg-white/60 border-slate-200 text-slate-400';
              }
            }

            return (
              <button
                key={opt.id}
                type="button"
                disabled={selectedId !== null}
                onClick={() => handleChoose(opt)}
                className={`rounded-2xl border-3 p-4 text-left font-extrabold shadow-sm transition-all active:scale-98 flex items-center justify-between cursor-pointer ${style}`}
              >
                <div>
                  <span className="text-xs font-bold opacity-70 mr-1.5">{opt.pos}</span>
                  <span className="text-base sm:text-lg">{opt.zh}</span>
                </div>
                {selectedId !== null && isRight && (
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                )}
              </button>
            );
          })}
        </div>
      </main>

      {finished && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4">
          <div className="w-full max-w-sm rounded-[2rem] bg-white border-4 border-emerald-200 shadow-2xl p-6 text-center animate-pop-in">
            <div className="flex items-center justify-center gap-2 mb-3">
              {Array.from({ length: starsEarned }).map((_, i) => (
                <Star key={i} className="w-10 h-10 text-amber-400 fill-amber-400 animate-bounce" />
              ))}
            </div>
            <h2 className="text-2xl font-black text-slate-800 mb-1">听音挑战完成！</h2>
            <p className="text-sm font-bold text-slate-500 mb-6">
              答对 {correctCount} / {queue.length} 题，答错的词已自动收入生词本
            </p>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={onBack}
                className="flex items-center justify-center gap-1.5 rounded-2xl bg-slate-100 text-slate-700 py-3 font-extrabold cursor-pointer"
              >
                <Home className="w-5 h-5" />
                <span>返回</span>
              </button>
              <button
                type="button"
                onClick={restart}
                className="flex items-center justify-center gap-1.5 rounded-2xl bg-emerald-500 text-white py-3 font-extrabold shadow-md border-b-4 border-emerald-700 cursor-pointer"
              >
                <RotateCcw className="w-5 h-5" />
                <span>再练一次</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
