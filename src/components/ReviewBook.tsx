import { ArrowLeft, BookOpen, Gamepad2, Headphones, Trash2, Volume2 } from 'lucide-react';
import { audioEngine } from '../lib/audio';
import type { K12WordItem } from '../lib/vocabLoader';

interface ReviewBookProps {
  words: K12WordItem[];
  onRemoveWord: (wordId: string) => void;
  onStartFlashcards: () => void;
  onStartMatch: () => void;
  onStartListenQuiz: () => void;
  onBack: () => void;
}

export function ReviewBook({
  words,
  onRemoveWord,
  onStartFlashcards,
  onStartMatch,
  onStartListenQuiz,
  onBack,
}: ReviewBookProps) {
  return (
    <div className="safe-pad h-full w-full flex flex-col max-w-4xl mx-auto">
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
          <h1 className="text-xl sm:text-2xl font-black text-slate-800">我的生词本</h1>
          <p className="text-xs font-bold text-indigo-500">共收藏 {words.length} 个待巩固词汇</p>
        </div>

        <div className="w-20" />
      </header>

      {words.length > 0 && (
        <div className="flex flex-wrap items-center justify-center gap-2.5 py-2 shrink-0">
          <button
            type="button"
            onClick={onStartFlashcards}
            className="flex items-center gap-1.5 rounded-2xl bg-white border-2 border-indigo-200 text-indigo-700 px-4 py-2 text-sm font-extrabold shadow-sm cursor-pointer"
          >
            <BookOpen className="w-4 h-4" />
            <span>词卡复习</span>
          </button>

          <button
            type="button"
            disabled={words.length < 2}
            onClick={onStartMatch}
            className="flex items-center gap-1.5 rounded-2xl bg-indigo-500 disabled:opacity-45 text-white px-4 py-2 text-sm font-extrabold shadow-sm cursor-pointer"
          >
            <Gamepad2 className="w-4 h-4" />
            <span>生词翻牌</span>
          </button>

          <button
            type="button"
            disabled={words.length < 4}
            onClick={onStartListenQuiz}
            className="flex items-center gap-1.5 rounded-2xl bg-emerald-500 disabled:opacity-45 text-white px-4 py-2 text-sm font-extrabold shadow-sm cursor-pointer"
          >
            <Headphones className="w-4 h-4" />
            <span>听音巩固</span>
          </button>
        </div>
      )}

      <main className="flex-1 min-h-0 overflow-y-auto overscroll-contain py-2 space-y-2.5 pr-1">
        {words.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center text-slate-400 px-6">
            <BookOpen className="w-14 h-14 mb-3 opacity-40" />
            <p className="text-base font-extrabold text-slate-500">生词本还是空的</p>
            <p className="text-xs font-semibold mt-1">
              在词卡预习里点「加生词本」，或听音选义答错的单词会自动收录到这里
            </p>
          </div>
        ) : (
          words.map((word) => (
            <div
              key={word.id}
              className="flex items-center justify-between gap-3 rounded-2xl bg-white border-2 border-slate-200 px-4 py-3 shadow-sm"
            >
              <button
                type="button"
                onClick={() =>
                  void audioEngine
                    .unlock()
                    .then(() => audioEngine.playBilingualVoice(word.audioUrl, word.word, word.zh))
                }
                className="flex-1 text-left cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <span className="text-lg font-black text-slate-800">{word.word}</span>
                  <span className="text-xs font-semibold text-slate-400">{word.phonetic}</span>
                  <Volume2 className="w-4 h-4 text-indigo-400" />
                </div>
                <div className="text-sm font-bold text-slate-600 mt-0.5">
                  <span className="text-xs text-indigo-500 mr-1.5">{word.pos}</span>
                  {word.zh}
                </div>
              </button>

              <button
                type="button"
                onClick={() => onRemoveWord(word.id)}
                aria-label="已掌握并移出"
                className="rounded-xl bg-slate-100 hover:bg-rose-50 text-slate-500 hover:text-rose-500 px-3 py-2 text-xs font-extrabold flex items-center gap-1 cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
                <span>已掌握</span>
              </button>
            </div>
          ))
        )}
      </main>
    </div>
  );
}
