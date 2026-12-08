import {
  Bookmark,
  BookOpen,
  CheckCircle2,
  Gamepad2,
  Headphones,
  Settings,
  Sparkles,
  Star,
  Volume2,
} from 'lucide-react';
import {
  ALL_PREK_WORDS,
  PREK_THEMES,
  type PreKThemePack,
  type PreKWordId,
} from '../data/prekThemes';
import type { DifficultyLevel } from '../lib/storage';
import type { CatalogData, CatalogUnit, K12StageId, StageId } from '../lib/vocabLoader';
import { WordIllustration } from './WordIllustration';

interface HomeScreenProps {
  selectedStage: StageId;
  selectedGradeByStage: Record<K12StageId, string>;
  catalog: CatalogData | null;
  catalogError: string | null;
  difficulty: DifficultyLevel;
  stars: number;
  collectedStickers: PreKWordId[];
  completedUnitIds: string[];
  reviewWordCount: number;
  lockPreKMode: boolean;
  onSelectStage: (stage: StageId) => void;
  onSelectGrade: (stage: K12StageId, gradeId: string) => void;
  onSelectDifficulty: (level: DifficultyLevel) => void;
  onStartPreKTheme: (theme: PreKThemePack) => void;
  onStartK12Unit: (unit: CatalogUnit, mode: 'match' | 'flashcards' | 'quiz') => void;
  onOpenStickerBook: () => void;
  onOpenReviewBook: () => void;
  onOpenSettings: () => void;
  onGreet: () => void;
}

const STAGE_TABS: { id: StageId; label: string }[] = [
  { id: 'prek', label: '幼儿园' },
  { id: 'primary', label: '小学' },
  { id: 'middle', label: '初中' },
  { id: 'high', label: '高中' },
];

const PREK_DIFFICULTY_OPTIONS: {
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

const K12_DIFFICULTY_OPTIONS: { id: DifficultyLevel; label: string }[] = [
  { id: 'easy', label: '4 组配对' },
  { id: 'medium', label: '6 组配对' },
  { id: 'hard', label: '8 组配对' },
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
  selectedStage,
  selectedGradeByStage,
  catalog,
  catalogError,
  difficulty,
  stars,
  collectedStickers,
  completedUnitIds,
  reviewWordCount,
  lockPreKMode,
  onSelectStage,
  onSelectGrade,
  onSelectDifficulty,
  onStartPreKTheme,
  onStartK12Unit,
  onOpenStickerBook,
  onOpenReviewBook,
  onOpenSettings,
  onGreet,
}: HomeScreenProps) {
  const collectedSet = new Set(collectedStickers);
  const completedSet = new Set(completedUnitIds);
  const effectiveStage: StageId = lockPreKMode ? 'prek' : selectedStage;

  const activeK12Stage =
    effectiveStage !== 'prek' && catalog
      ? catalog.stages.find((s) => s.id === effectiveStage) ?? null
      : null;

  const activeGradeId =
    effectiveStage !== 'prek' ? selectedGradeByStage[effectiveStage] : undefined;

  const activeGrade =
    activeK12Stage?.grades.find((g) => g.id === activeGradeId) ??
    activeK12Stage?.grades[0] ??
    null;

  return (
    <div className="safe-pad h-full w-full flex flex-col max-w-5xl mx-auto">
      {/* Header */}
      <header className="flex items-center justify-between gap-2 sm:gap-3 py-1.5 shrink-0">
        <button
          type="button"
          onClick={onGreet}
          className="flex items-center gap-2.5 rounded-3xl bg-white/90 px-3.5 py-2 shadow-sm border-2 border-amber-200 active:scale-95 transition-transform cursor-pointer"
        >
          <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-2xl bg-amber-400 text-white flex items-center justify-center shadow-inner">
            <Sparkles className="w-5 h-5 sm:w-6 sm:h-6" />
          </span>
          <div className="text-left leading-tight">
            <div className="text-base sm:text-xl font-extrabold text-slate-800 tracking-tight flex items-center gap-1">
              Flip-Boo
              <Volume2 className="w-4 h-4 text-amber-500" />
            </div>
            <div className="text-[11px] font-semibold text-slate-500">
              {effectiveStage === 'prek' ? '启蒙 100 词翻翻乐' : '教育部新课标分级词库'}
            </div>
          </div>
        </button>

        <div className="flex items-center gap-2 sm:gap-2.5">
          <div className="flex items-center gap-1 rounded-full bg-amber-100 border-2 border-amber-300 px-3 py-1.5 shadow-sm">
            <Star className="w-4 h-4 sm:w-5 sm:h-5 text-amber-500 fill-amber-400" />
            <span className="text-sm sm:text-base font-extrabold text-amber-800">{stars}</span>
          </div>

          {effectiveStage === 'prek' ? (
            <button
              type="button"
              onClick={onOpenStickerBook}
              className="flex items-center gap-1.5 rounded-full bg-pink-500 hover:bg-pink-600 active:scale-95 text-white px-3.5 py-2 shadow-md border-b-4 border-pink-700 transition-all cursor-pointer"
            >
              <BookOpen className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="text-xs sm:text-sm font-extrabold">贴纸册</span>
              <span className="rounded-full bg-white/25 px-2 py-0.5 text-[11px] font-bold">
                {collectedStickers.length}/{ALL_PREK_WORDS.length}
              </span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onOpenReviewBook}
              className="flex items-center gap-1.5 rounded-full bg-indigo-500 hover:bg-indigo-600 active:scale-95 text-white px-3.5 py-2 shadow-md border-b-4 border-indigo-700 transition-all cursor-pointer"
            >
              <Bookmark className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="text-xs sm:text-sm font-extrabold">生词本</span>
              <span className="rounded-full bg-white/25 px-2 py-0.5 text-[11px] font-bold">
                {reviewWordCount}
              </span>
            </button>
          )}

          <button
            type="button"
            onClick={onOpenSettings}
            aria-label="家长设置"
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/85 border-2 border-slate-200 text-slate-500 hover:text-slate-700 flex items-center justify-center active:scale-95 shadow-sm cursor-pointer"
          >
            <Settings className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Stage Switcher */}
      {!lockPreKMode && (
        <nav
          aria-label="学段切换"
          className="flex items-center justify-center gap-1.5 sm:gap-2 py-1.5 shrink-0"
        >
          <div className="inline-flex rounded-full bg-white/90 p-1 border-2 border-slate-200 shadow-sm">
            {STAGE_TABS.map((tab) => {
              const active = effectiveStage === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onSelectStage(tab.id)}
                  className={`rounded-full px-3.5 sm:px-5 py-1.5 text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
                    active
                      ? 'bg-slate-800 text-white shadow-sm'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </nav>
      )}

      {effectiveStage === 'prek' ? (
        <>
          {/* Pre-K Difficulty Picker */}
          <section className="flex items-center justify-center gap-2 sm:gap-4 py-1.5 shrink-0">
            {PREK_DIFFICULTY_OPTIONS.map((opt) => {
              const active = difficulty === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onSelectDifficulty(opt.id)}
                  className={`flex items-center gap-2 rounded-2xl px-3.5 py-1.5 sm:px-4 sm:py-2 border-2 transition-all active:scale-95 cursor-pointer ${
                    active
                      ? 'bg-indigo-500 text-white border-indigo-600 shadow-md'
                      : 'bg-white/90 text-slate-600 border-slate-200 hover:border-indigo-300 shadow-sm'
                  }`}
                >
                  <MiniCardGridIcon cols={opt.cols} rows={opt.rows} />
                  <div className="text-left leading-tight">
                    <div className="text-xs sm:text-sm font-extrabold">{opt.label}</div>
                    <div className={`text-[10px] font-bold ${active ? 'text-indigo-100' : 'text-slate-400'}`}>
                      {opt.sublabel}
                    </div>
                  </div>
                </button>
              );
            })}
          </section>

          {/* Pre-K 12 Themes Scrollable Grid */}
          <main className="flex-1 min-h-0 overflow-y-auto overscroll-contain py-2 pr-1">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4 pb-4">
              {PREK_THEMES.map((theme) => {
                const themeCollected = theme.words.filter((w) => collectedSet.has(w.id)).length;
                return (
                  <button
                    key={theme.id}
                    type="button"
                    onClick={() => onStartPreKTheme(theme)}
                    className={`group relative flex flex-col items-center justify-center rounded-3xl bg-gradient-to-br ${theme.cardBg} border-3 ${theme.cardBorder} shadow-sm hover:shadow-md active:scale-[0.97] transition-all p-3 sm:p-4 aspect-[4/3.6] cursor-pointer`}
                  >
                    <div
                      className={`absolute top-2.5 right-2.5 rounded-full ${theme.badgeBg} text-white px-2 py-0.5 text-[11px] font-extrabold shadow-sm`}
                    >
                      {themeCollected}/{theme.words.length}
                    </div>

                    <div className="flex-1 flex items-center justify-center min-h-0">
                      <WordIllustration
                        wordId={theme.coverWordId}
                        className="w-16 h-16 sm:w-20 sm:h-20 drop-shadow-sm group-hover:scale-105 transition-transform"
                      />
                    </div>

                    <div className="mt-1 text-center shrink-0">
                      <div className="text-base sm:text-lg font-black text-slate-800 leading-tight">
                        {theme.titleEn}
                      </div>
                      <div className="text-[11px] sm:text-xs font-bold text-slate-500">
                        {theme.titleZh}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </main>
        </>
      ) : (
        /* K12 Grade & Unit Browser */
        <main className="flex-1 min-h-0 flex flex-col py-2 gap-3">
          {catalogError ? (
            <div className="rounded-3xl bg-rose-50 border-2 border-rose-200 p-6 text-center text-rose-600 font-bold">
              {catalogError}
            </div>
          ) : !activeK12Stage ? (
            <div className="flex-1 flex items-center justify-center text-slate-400 font-bold">
              正在加载课标词库...
            </div>
          ) : (
            <>
              <div className="text-center shrink-0">
                <p className="text-xs font-bold text-slate-500">{activeK12Stage.subtitle}</p>
              </div>

              {/* Grade Pills */}
              <div className="flex flex-wrap items-center justify-center gap-2 shrink-0">
                {activeK12Stage.grades.map((grade) => {
                  const active = activeGrade?.id === grade.id;
                  return (
                    <button
                      key={grade.id}
                      type="button"
                      onClick={() => onSelectGrade(activeK12Stage.id, grade.id)}
                      className={`rounded-2xl px-4 py-2 text-sm font-extrabold border-2 transition-all cursor-pointer ${
                        active
                          ? 'bg-indigo-500 text-white border-indigo-600 shadow-sm'
                          : 'bg-white text-slate-600 border-slate-200 hover:border-indigo-300'
                      }`}
                    >
                      {grade.label}
                    </button>
                  );
                })}
              </div>

              {/* K12 Pair Difficulty */}
              <div className="flex items-center justify-center gap-2 shrink-0">
                <span className="text-xs font-bold text-slate-400">翻牌组数：</span>
                {K12_DIFFICULTY_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onSelectDifficulty(opt.id)}
                    className={`rounded-xl px-3 py-1 text-xs font-extrabold border transition-all cursor-pointer ${
                      difficulty === opt.id
                        ? 'bg-amber-400 text-white border-amber-500'
                        : 'bg-white text-slate-500 border-slate-200'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              {/* Units List */}
              <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain space-y-3 pr-1 pb-4">
                {activeGrade?.units.map((unit) => {
                  const isDone = completedSet.has(unit.id);
                  return (
                    <div
                      key={unit.id}
                      className="rounded-3xl bg-white border-2 border-slate-200 p-4 sm:p-5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <h2 className="text-lg font-black text-slate-800">{unit.title}</h2>
                          {isDone && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 text-emerald-700 px-2.5 py-0.5 text-xs font-extrabold">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              已通关
                            </span>
                          )}
                        </div>
                        <p className="text-xs font-bold text-slate-400 mt-1">
                          {activeGrade.label} · 共 {unit.wordCount} 个新课标核心词
                        </p>
                      </div>

                      <div className="grid grid-cols-3 gap-2 sm:flex sm:items-center">
                        <button
                          type="button"
                          onClick={() => onStartK12Unit(unit, 'flashcards')}
                          className="flex items-center justify-center gap-1.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 px-3.5 py-2.5 text-xs sm:text-sm font-extrabold active:scale-95 cursor-pointer"
                        >
                          <BookOpen className="w-4 h-4" />
                          <span>词卡预习</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => onStartK12Unit(unit, 'match')}
                          className="flex items-center justify-center gap-1.5 rounded-2xl bg-indigo-500 hover:bg-indigo-600 text-white px-3.5 py-2.5 text-xs sm:text-sm font-extrabold shadow-sm border-b-3 border-indigo-700 active:scale-95 cursor-pointer"
                        >
                          <Gamepad2 className="w-4 h-4" />
                          <span>英汉翻牌</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => onStartK12Unit(unit, 'quiz')}
                          className="flex items-center justify-center gap-1.5 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white px-3.5 py-2.5 text-xs sm:text-sm font-extrabold shadow-sm border-b-3 border-emerald-700 active:scale-95 cursor-pointer"
                        >
                          <Headphones className="w-4 h-4" />
                          <span>听音选义</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </main>
      )}
    </div>
  );
}
