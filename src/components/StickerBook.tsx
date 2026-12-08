import { ArrowLeft, Lock, Volume2 } from 'lucide-react';
import { THEMES, type WordId, type WordItem } from '../data/themes';
import { WordIllustration } from './WordIllustration';

interface StickerBookProps {
  collectedStickers: WordId[];
  activeBounceId: WordId | null;
  onTapSticker: (word: WordItem) => void;
  onBack: () => void;
}

export function StickerBook({
  collectedStickers,
  activeBounceId,
  onTapSticker,
  onBack,
}: StickerBookProps) {
  const collectedSet = new Set(collectedStickers);
  const totalCount = THEMES.reduce((sum, t) => sum + t.words.length, 0);

  return (
    <div className="safe-pad h-full w-full flex flex-col max-w-5xl mx-auto">
      {/* Header */}
      <header className="flex items-center justify-between gap-3 py-2 shrink-0">
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-2 rounded-full bg-white px-4 py-2.5 shadow-sm border-2 border-slate-200 text-slate-700 font-extrabold active:scale-95 transition-transform cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>返回</span>
        </button>

        <div className="text-center">
          <h1 className="text-xl sm:text-2xl font-black text-slate-800">我的贴纸册</h1>
          <p className="text-xs sm:text-sm font-bold text-pink-500">
            点一点亮起来的贴纸会说话哦！ ({collectedStickers.length}/{totalCount})
          </p>
        </div>

        <div className="w-20" />
      </header>

      {/* Scrollable sticker album */}
      <main className="flex-1 min-h-0 overflow-y-auto overscroll-contain space-y-5 py-3 pr-1">
        {THEMES.map((theme) => {
          const count = theme.words.filter((w) => collectedSet.has(w.id)).length;
          return (
            <section
              key={theme.id}
              className={`rounded-3xl bg-gradient-to-br ${theme.cardBg} border-3 ${theme.cardBorder} p-4 sm:p-5 shadow-sm`}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-baseline gap-2">
                  <h2 className="text-lg sm:text-xl font-black text-slate-800">{theme.titleEn}</h2>
                  <span className="text-sm font-bold text-slate-500">{theme.titleZh}</span>
                </div>
                <span className={`rounded-full ${theme.badgeBg} text-white px-3 py-0.5 text-xs font-extrabold`}>
                  {count}/{theme.words.length}
                </span>
              </div>

              <div className="grid grid-cols-4 sm:grid-cols-8 gap-2.5 sm:gap-3">
                {theme.words.map((word) => {
                  const unlocked = collectedSet.has(word.id);
                  const bouncing = activeBounceId === word.id;
                  return (
                    <button
                      key={word.id}
                      type="button"
                      disabled={!unlocked}
                      onClick={() => unlocked && onTapSticker(word)}
                      className={`relative flex flex-col items-center justify-center rounded-2xl p-2 aspect-square border-2 transition-all ${
                        unlocked
                          ? 'bg-white border-white shadow-md active:scale-95 cursor-pointer'
                          : 'bg-white/45 border-dashed border-slate-300 opacity-60 cursor-default'
                      } ${bouncing ? 'scale-110 ring-4 ring-amber-400' : ''}`}
                    >
                      <div className={unlocked ? '' : 'grayscale brightness-0 opacity-25'}>
                        <WordIllustration wordId={word.id} className="w-12 h-12 sm:w-14 sm:h-14" />
                      </div>
                      {unlocked ? (
                        <span className="mt-1 text-[11px] sm:text-xs font-extrabold text-slate-700 truncate max-w-full flex items-center gap-0.5">
                          {word.word}
                          <Volume2 className="w-2.5 h-2.5 text-slate-400 shrink-0" />
                        </span>
                      ) : (
                        <Lock className="w-3.5 h-3.5 text-slate-400 mt-1" />
                      )}
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}
      </main>
    </div>
  );
}
