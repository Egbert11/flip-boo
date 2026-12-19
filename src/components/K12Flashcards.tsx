import { ArrowLeft, Bookmark, ChevronLeft, ChevronRight, Volume2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { audioEngine } from '../lib/audio';
import type { K12WordItem } from '../lib/vocabLoader';

interface K12FlashcardsProps {
  title: string;
  words: K12WordItem[];
  savedWordIds: Set<string>;
  onToggleReviewWord: (word: K12WordItem) => void;
  onBack: () => void;
}

export function K12Flashcards({
  title,
  words,
  savedWordIds,
  onToggleReviewWord,
  onBack,
}: K12FlashcardsProps) {
  const [index, setIndex] = useState(0);
  const [showMeaning, setShowMeaning] = useState(true);
  const current = words[index];

  useEffect(() => {
    audioEngine.preloadBilingualUrls(words.map((w) => w.audioUrl));
  }, [words]);

  if (!current) return null;

  const isSaved = savedWordIds.has(current.id);

  const speakWord = () => {
    void audioEngine
      .unlock()
      .then(() => audioEngine.playBilingualVoice(current.audioUrl, current.word, current.zh));
  };

  const goTo = (nextIdx: number) => {
    const wrapped = (nextIdx + words.length) % words.length;
    setIndex(wrapped);
    const nextWord = words[wrapped];
    if (nextWord) {
      void audioEngine
        .unlock()
        .then(() => audioEngine.playBilingualVoice(nextWord.audioUrl, nextWord.word, nextWord.zh));
    }
  };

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
          <div className="text-xs font-bold text-indigo-500">
            词卡预习 {index + 1} / {words.length}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setShowMeaning((v) => !v)}
          className="rounded-full bg-white border-2 border-slate-200 px-3.5 py-2 text-xs font-extrabold text-slate-600 cursor-pointer"
        >
          {showMeaning ? '隐藏释义' : '显示释义'}
        </button>
      </header>

      <main className="flex-1 min-h-0 flex flex-col items-center justify-center py-4 gap-5">
        <div className="w-full max-w-lg rounded-[2rem] bg-white border-4 border-indigo-200 shadow-lg p-6 sm:p-8 text-center relative">
          <button
            type="button"
            onClick={() => onToggleReviewWord(current)}
            aria-label={isSaved ? '移出生词本' : '加入生词本'}
            className={`absolute top-5 right-5 flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-extrabold border transition-colors cursor-pointer ${
              isSaved
                ? 'bg-amber-100 border-amber-300 text-amber-700'
                : 'bg-slate-50 border-slate-200 text-slate-500 hover:text-slate-700'
            }`}
          >
            <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-amber-400 text-amber-500' : ''}`} />
            <span>{isSaved ? '已在生词本' : '加生词本'}</span>
          </button>

          <button
            type="button"
            onClick={speakWord}
            className="mt-4 inline-flex flex-col items-center group cursor-pointer active:scale-95 transition-transform"
          >
            <span className="text-3xl sm:text-5xl font-black text-slate-800 tracking-tight flex items-center gap-2.5">
              {current.word}
              <span className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center">
                <Volume2 className="w-5 h-5" />
              </span>
            </span>
            <span className="mt-2 text-sm sm:text-base font-semibold text-slate-400">
              {current.phonetic}
            </span>
          </button>

          {showMeaning ? (
            <div className="mt-6 space-y-3 border-t border-slate-100 pt-5">
              <div className="flex items-center justify-center gap-2">
                <span className="rounded-full bg-indigo-100 text-indigo-700 px-2.5 py-0.5 text-xs font-extrabold">
                  {current.pos}
                </span>
                <span className="text-xl sm:text-2xl font-black text-slate-800">
                  {current.zh}
                </span>
              </div>
              <p className="text-sm sm:text-base font-medium text-slate-500 italic">
                “{current.example}”
              </p>
            </div>
          ) : (
            <div className="mt-6 pt-5 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setShowMeaning(true)}
                className="rounded-2xl bg-slate-100 px-5 py-2.5 text-sm font-extrabold text-slate-600 cursor-pointer"
              >
                点击查看中文与例句
              </button>
            </div>
          )}
        </div>

        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => goTo(index - 1)}
            className="flex items-center gap-1 rounded-2xl bg-white border-2 border-slate-200 px-5 py-3 font-extrabold text-slate-700 shadow-sm active:scale-95 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
            <span>上一个</span>
          </button>

          <button
            type="button"
            onClick={speakWord}
            className="rounded-2xl bg-indigo-500 text-white px-6 py-3 font-extrabold shadow-md border-b-4 border-indigo-700 active:scale-95 cursor-pointer flex items-center gap-2"
          >
            <Volume2 className="w-5 h-5" />
            <span>朗读</span>
          </button>

          <button
            type="button"
            onClick={() => goTo(index + 1)}
            className="flex items-center gap-1 rounded-2xl bg-white border-2 border-slate-200 px-5 py-3 font-extrabold text-slate-700 shadow-sm active:scale-95 cursor-pointer"
          >
            <span>下一个</span>
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </main>
    </div>
  );
}
