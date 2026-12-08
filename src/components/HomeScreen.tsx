import { BookOpen, Settings, Sparkles, Star, Volume2 } from 'lucide-react';
import { ALL_WORDS, THEMES, type ThemePack, type WordId } from '../data/themes';
import type { DifficultyLevel } from '../lib/storage';
import { WordIllustration } from './WordIllustration';

interface HomeScreenProps {
  difficulty: DifficultyLevel;
  stars: number;
  collectedStickers: WordId[];
  onSelectDifficulty: (level: DifficultyLevel) => void;
  onStartTheme: (theme: ThemePack) => void;
  onOpenStickerBook: () => void;
  onOpenSettings: () => void;
  onGreet: () => void;
}

const DIFFICULTY_OPTIONS: {
  id: DifficultyLevel;
  label: string;
  sublabel: string;
  starCount: number;
  cols: number;
  rows: number;
}[] = [
  { id: 'easy', label: '2 × 2', sublabel: '热身', starCount: 1, cols: 2, rows: 2 },
  { id: 'medium', label: '2 × 3', sublabel: '推荐', starCount: 2, cols: 3, rows: 2 },
  { id: 'hard', label: '3 × 4', sublabel: '挑战', starCount: 3, cols: 4, rows: 3 },
];

function MiniCardGridIcon({ cols, rows }: { cols: number; rows: number }) {
  return (
    <div
      className="grid gap-0.5"
      style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
      aria-hidden="true"
    >
      {Array.from({ length: cols * rows }).map((_, idx) => (
        <span key={idx} className="w-2 h-2.5 rounded-[2px] bg-current opacity-85" />
      ))}
    </div>
  );
}

export function HomeScreen({
  difficulty,
  stars,
  collectedStickers,
  onSelectDifficulty,
  onStartTheme,
  onOpenStickerBook,
  onOpenSettings,
  onGreet,
}: HomeScreenProps) {
  const collectedSet = new Set(collectedStickers);

  return (
    <div className="safe-pad h-full w-full flex flex-col max-w-5xl mx-auto">
      {/* Header */}
      <header className="flex items-center justify-between gap-3 py-2 shrink-0">
        <button
          type="button"
          onClick={onGreet}
          className="flex items-center gap-3 rounded-3xl bg-white/90 px-4 py-2.5 shadow-sm border-2 border-amber-200 active:scale-95 transition-transform"
        >
          <span className="w-10 h-10 rounded-2xl bg-amber-400 text-white flex items-center justify-center shadow-inner">
            <Sparkles className="w-6 h-6" />
          </span>
          <div className="text-left leading-tight">
            <div className="text-lg sm:text-xl font-extrabold text-slate-800 tracking-tight flex items-center gap-1.5">
              Peekaboo Flip
              <Volume2 className="w-4 h-4 text-amber-500" />
            </div>
            <div className="text-xs font-semibold text-slate-500">点点翻翻学英语</div>
          </div>
        </button>

        <div className="flex items-center gap-2 sm:gap-3">
          {/* Star Counter */}
          <div className="flex items-center gap-1.5 rounded-full bg-amber-100 border-2 border-amber-300 px-3.5 py-2 shadow-sm">
            <Star className="w-5 h-5 text-amber-500 fill-amber-400" />
            <span className="text-base sm:text-lg font-extrabold text-amber-800">{stars}</span>
          </div>

          {/* Sticker Book */}
          <button
            type="button"
            onClick={onOpenStickerBook}
            className="flex items-center gap-2 rounded-full bg-pink-500 hover:bg-pink-600 active:scale-95 text-white px-4 py-2.5 shadow-md border-b-4 border-pink-700 transition-all cursor-pointer"
          >
            <BookOpen className="w-5 h-5" />
            <span className="text-sm sm:text-base font-extrabold">贴纸册</span>
            <span className="rounded-full bg-white/25 px-2 py-0.5 text-xs font-bold">
              {collectedStickers.length}/{ALL_WORDS.length}
            </span>
          </button>

          {/* Parent Settings */}
          <button
            type="button"
            onClick={onOpenSettings}
            aria-label="家长设置"
            className="w-11 h-11 rounded-full bg-white/85 border-2 border-slate-200 text-slate-500 hover:text-slate-700 flex items-center justify-center active:scale-95 shadow-sm cursor-pointer"
          >
            <Settings className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Difficulty Picker */}
      <section className="flex items-center justify-center gap-2.5 sm:gap-4 py-2 sm:py-3 shrink-0">
        {DIFFICULTY_OPTIONS.map((opt) => {
          const active = difficulty === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => onSelectDifficulty(opt.id)}
              className={`flex items-center gap-2.5 rounded-2xl px-4 py-2 sm:px-5 sm:py-2.5 border-2 transition-all active:scale-95 cursor-pointer ${
                active
                  ? 'bg-indigo-500 text-white border-indigo-600 shadow-md -translate-y-0.5'
                  : 'bg-white/90 text-slate-600 border-slate-200 hover:border-indigo-300 shadow-sm'
              }`}
            >
              <MiniCardGridIcon cols={opt.cols} rows={opt.rows} />
              <div className="text-left leading-tight">
                <div className="text-sm sm:text-base font-extrabold">{opt.label}</div>
                <div className={`text-[11px] font-bold ${active ? 'text-indigo-100' : 'text-slate-400'}`}>
                  {opt.sublabel}
                </div>
              </div>
              <div className="hidden sm:flex items-center gap-0.5">
                {Array.from({ length: opt.starCount }).map((_, idx) => (
                  <Star
                    key={idx}
                    className={`w-3.5 h-3.5 ${
                      active ? 'text-yellow-300 fill-yellow-300' : 'text-amber-400 fill-amber-400'
                    }`}
                  />
                ))}
              </div>
            </button>
          );
        })}
      </section>

      {/* Theme Grid */}
      <main className="flex-1 min-h-0 grid grid-cols-2 gap-3 sm:gap-5 py-2">
        {THEMES.map((theme) => {
          const themeCollected = theme.words.filter((w) => collectedSet.has(w.id)).length;
          return (
            <button
              key={theme.id}
              type="button"
              onClick={() => onStartTheme(theme)}
              className={`group relative flex flex-col items-center justify-center rounded-[2rem] bg-gradient-to-br ${theme.cardBg} border-4 ${theme.cardBorder} shadow-md hover:shadow-lg active:scale-[0.97] transition-all p-3 sm:p-5 overflow-hidden cursor-pointer`}
            >
              {/* Sticker progress badge */}
              <div
                className={`absolute top-3 right-3 sm:top-4 sm:right-4 rounded-full ${theme.badgeBg} text-white px-2.5 py-1 text-xs sm:text-sm font-extrabold shadow-sm`}
              >
                {themeCollected}/{theme.words.length}
              </div>

              <div className="flex-1 flex items-center justify-center min-h-0">
                <WordIllustration
                  wordId={theme.coverWordId}
                  className="w-20 h-20 sm:w-28 sm:h-28 md:w-32 md:h-32 drop-shadow-sm group-hover:scale-105 transition-transform"
                />
              </div>

              <div className="mt-1 sm:mt-2 text-center shrink-0">
                <div className="text-xl sm:text-2xl md:text-3xl font-black text-slate-800 tracking-tight">
                  {theme.titleEn}
                </div>
                <div className="text-xs sm:text-sm font-bold text-slate-500">
                  {theme.titleZh}
                </div>
              </div>
            </button>
          );
        })}
      </main>
    </div>
  );
}
